'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const elements={};function elem(id){return elements[id] ||= {id,value:'',textContent:'',className:'',handlers:{},children:[],addEventListener(k,f){this.handlers[k]=f},querySelector(){return elem('particles')},querySelectorAll(){return this.children},replaceChildren(...x){this.children=x},setAttribute(k,v){this[k]=v},style:{}}}
let ctx={document:{getElementById:elem,createElement:()=>({style:{}})},console};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'../interactive.js'),'utf8'),ctx);
for(const [id,v] of Object.entries({water:'50',amount:'1',stirs:'20',material:'salt'}))elem(id).value=v;
elem('check-fair').handlers.click();assert.match(elem('fair-feedback').textContent,/公平：/);
elem('water').value='100';elem('check-fair').handlers.click();assert.match(elem('fair-feedback').textContent,/不公平/);
elem('show-model').handlers.click();assert.equal(elem('beaker').className,'beaker salt');assert.equal(elem('particles').children.length,15);assert.match(elem('model-feedback').textContent,/並非肉眼可見/);
elem('material').value='starch';elem('show-model').handlers.click();assert.equal(elem('beaker').className,'beaker starch');assert.match(elem('model-feedback').textContent,/懸浮/);
for(const [group,key,msg] of [['observe-choices','taste','不可以品嚐'],['observe-choices','grain','可觀察'],['challenge-choices','filter','不完全'],['challenge-choices','taste','不可品嚐']]){let button={dataset:{value:key},setAttribute(k,v){this[k]=v},closest(){return this}};elem(group).children=[button];elem(group).handlers.click({target:button});let target=group==='observe-choices'?'observe-feedback':'challenge-feedback';assert.ok(elem(target).textContent.includes(msg));assert.equal(button['aria-pressed'],'true')}
console.log('PASS 模擬 DOM 事件：公平條件、兩種模型及四項選擇回饋；真實瀏覽器尚須驗證。');
