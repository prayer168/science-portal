'use strict';
const assert=require('node:assert/strict');const lab=require('../interactive.js');let n=0;function test(name,fn){try{fn();console.log('PASS',name);n++}catch(e){console.error('FAIL',name,e.message);process.exitCode=1}}
test('公平條件全部相同時通過',()=>assert.equal(lab.isFair({water:50,amount:1,stirs:20}),true));
for(const [k,values] of Object.entries({water:[0,49,51,100],amount:[0,2],stirs:[0,19,21]})){for(const value of values)test(`${k}=${value} 改變即不公平`,()=>assert.equal(lab.isFair({...{water:50,amount:1,stirs:20},[k]:value}),false))}
test('字串數值可由選單正確轉換',()=>assert.equal(lab.isFair({water:'50',amount:'1',stirs:'20'}),true));
test('觀察與猜測區分',()=>assert.match(lab.observation('guess'),/猜測/));
test('禁止品嚐未知材料',()=>assert.match(lab.observation('taste'),/不可以品嚐/));
test('溶解模型不聲稱肉眼看見微粒',()=>assert.match(lab.comparison('salt'),/並非肉眼可見/));
test('懸浮模型明示可能沉降和實測優先',()=>assert.match(lab.comparison('starch'),/可能逐漸沉降.*實際觀察/));
test('過濾和蒸發說明限度',()=>assert.match(lab.challenge('filter'),/部分不溶顆粒.*不完全/));
test('乾粉直接濾不保證分離',()=>assert.match(lab.challenge('filter-only'),/不容易可靠分離/));
test('未知互動值提供保守提示',()=>assert.match(lab.challenge('invalid'),/請選擇/));
if(!process.exitCode)console.log(`通過 ${n} 項邏輯測試；本測試不取代瀏覽器互動或視覺檢查。`);
