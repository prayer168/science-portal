'use strict';
const ScienceLab = Object.freeze({
 isFair: ({water, amount, stirs}) => Number(water)===50 && Number(amount)===1 && Number(stirs)===20,
 observation: value => ({grain:'可以！顆粒粗細與外觀是可觀察的特徵，請記錄實際看到的差異。',taste:'不可以品嚐實驗材料，請改用眼睛或放大鏡觀察。',guess:'猜測可以提出，但要和實際觀察分開記錄。'})[value] || '請選擇一個選項。',
 comparison: value => value === 'salt' ? '適量食鹽通常溶解於水中；均勻分散的示意點並非肉眼可見。透明不代表純水。' : value === 'starch' ? '太白粉在冷水中通常形成混濁懸浮液，顆粒可能逐漸沉降。請以實際觀察為準。' : '請選擇材料。',
 challenge: value => ({filter:'合適。水使適量食鹽溶解；過濾截留部分不溶顆粒，教師的預製蒸發樣本可顯示殘留。回收可能不完全。','filter-only':'直接倒乾粉不容易可靠分離。想想兩種材料在水中的差異，再試一次。',taste:'不可品嚐實驗材料。請使用安全的觀察與操作方法。'})[value] || '請選擇一個方法。'
});
if (typeof module !== 'undefined') module.exports=ScienceLab;
if (typeof document !== 'undefined') {
 const $=id=>document.getElementById(id);
 function choices(id,feedback,fn){$(id).addEventListener('click',e=>{const b=e.target.closest('button[data-value]');if(!b)return;$(id).querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$(feedback).textContent=fn(b.dataset.value);});}
 choices('observe-choices','observe-feedback',ScienceLab.observation);choices('challenge-choices','challenge-feedback',ScienceLab.challenge);
 $('check-fair').addEventListener('click',()=>{const v={water:$('water').value,amount:$('amount').value,stirs:$('stirs').value};$('fair-feedback').textContent=ScienceLab.isFair(v)?'公平：除了材料種類外，列出的水量、材料量、攪拌、靜置與水溫條件一致。':'目前不公平：請檢查水量、材料量與攪拌圈數是否都與 A 杯相同。';});
 $('show-model').addEventListener('click',()=>{const v=$('material').value;$('beaker').className='beaker '+v;$('model-label').textContent=v==='salt'?'食鹽溶解示意':'太白粉懸浮示意';$('model-feedback').textContent=ScienceLab.comparison(v);const p=$('beaker').querySelector('.particles');p.replaceChildren(...Array.from({length:15},(_,i)=>{const d=document.createElement('i');d.style.left=(8+(i*31)%80)+'%';d.style.top=(8+(i*47)%75)+'%';return d;}));});
}
