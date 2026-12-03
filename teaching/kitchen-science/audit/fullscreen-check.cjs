'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),css=fs.readFileSync(path.join(root,'fullscreen.css'),'utf8'),js=fs.readFileSync(path.join(root,'fullscreen.js'),'utf8');
for(const id of ['home','journey','slides','observe','fair','model','challenge','downloads','sources'])assert.match(html,new RegExp(`id="${id}"`));
for(const id of ['page-prev','page-next','fullscreen','check-fair','show-model','slide-count'])assert.ok(html.includes(`id="${id}"`));
assert.match(css,/html,body\{[^}]*overflow:hidden/);assert.match(css,/prefers-reduced-motion:reduce/);assert.match(js,/requestFullscreen/);assert.match(js,/fitScreen/);assert.match(js,/aria-hidden/);assert.match(js,/page-prev/);assert.match(js,/page-next/);
console.log('PASS 九個畫面、導覽按鈕、全螢幕、縮放、減少動態與互動控制（程式結構檢查）。');
