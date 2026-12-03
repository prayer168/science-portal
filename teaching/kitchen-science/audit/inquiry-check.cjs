'use strict';
const assert=require('node:assert/strict'),lab=require('../interactive.js');let pass=0;function test(name,f){try{f();console.log('PASS',name);pass++}catch(e){console.error('FAIL',name,e);process.exitCode=1}}
const base={water:50,amount:1,stirs:20};
for(const [name,other,expected] of [['相同數值',base,true],['字串數值',{water:'50',amount:'1',stirs:'20'},true],['水量 49',{...base,water:49},false],['水量 51',{...base,water:51},false],['材料 2',{...base,amount:2},false],['攪拌 19',{...base,stirs:19},false],['攪拌 21',{...base,stirs:21},false],['空值',{...base,water:''},false],['負值',{...base,amount:-1},false],['無限大',{...base,water:Infinity},false],['無效數字',{...base,water:'x'},false]])test('公平比較 '+name,()=>assert.equal(lab.isFair({a:base,b:other}),expected));
test('同為100 mL也公平',()=>assert.equal(lab.isFair({a:{...base,water:100},b:{...base,water:100}}),true));test('列出所有不同條件',()=>assert.deepEqual(lab.compare(base,{water:100,amount:2,stirs:10}),['water','amount','stirs']));
for(const [v,want] of [[[],'valid'],[['water'],'valid'],[['water','stir','filter','evap'],'complete'],[['filter'],'invalid'],[['water','filter'],'invalid'],[['water','stir','filter','evap','water'],'invalid']])test('步驟 '+JSON.stringify(v),()=>assert.equal(lab.sequence(v),want));
for(const m of ['salt','sugar','starch'])for(const t of ['start','mix','rest'])test('模型 '+m+' '+t,()=>assert.equal(typeof lab.model(m,t),'string'));
test('太白粉靜置有可能而非必然沉降',()=>assert.match(lab.model('starch','rest'),/可能沉降/));test('鹽糖示意非肉眼所見',()=>assert.match(lab.model('salt','mix'),/不是肉眼可見/));test('無效模型輸入',()=>assert.equal(lab.model('unknown','rest'),null));
if(!process.exitCode)console.log(`通過 ${pass} 項互動科學規則與邊界測試。`);
