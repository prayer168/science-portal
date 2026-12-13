'use strict';
const screens=Array.from(document.querySelectorAll('.screen'));let current=0;const shell=document.querySelector('.app');
function fitScreen() {
    const screen = screens[current];
    if (screen.dataset.layout === 'scroll') return;
    const fit = screen.querySelector('.fit');
    const view = document.querySelector('#viewport');
    fit.style.transform = 'translate(-50%, -50%) scale(1)';
    const scale = Math.min(1, (view.clientHeight - 16) / fit.scrollHeight, (view.clientWidth - 16) / fit.offsetWidth);
    fit.style.transform = `translate(-50%, -50%) scale(${Math.max(.1, scale)})`;
}
function go(id,update=true){let i=typeof id==='number'?id:screens.findIndex(s=>s.id===id);if(i<0)i=0;current=Math.min(screens.length-1,Math.max(0,i));screens.forEach((s,j)=>{s.classList.toggle('active',j===current);s.setAttribute('aria-hidden',String(j!==current));if('inert'in s)s.inert=j!==current});const s=screens[current];document.querySelectorAll('#nav button').forEach(b=>{const active=b.dataset.go===s.dataset.group;b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});document.getElementById('page-prev').disabled=current===0;document.getElementById('page-next').disabled=current===screens.length-1;document.getElementById('page-status').textContent=`${current+1} / ${screens.length}`;document.getElementById('progress-bar').style.width=`${(current+1)/screens.length*100}%`;if(update)history.replaceState(null,'','#'+s.id);requestAnimationFrame(fitScreen)}
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.go)));document.getElementById('page-prev').onclick=()=>go(current-1);document.getElementById('page-next').onclick=()=>go(current+1);document.getElementById('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch(e){alert('此瀏覽器無法進入全螢幕，仍可使用完整視窗瀏覽。')}};document.addEventListener('fullscreenchange',()=>{let b=document.getElementById('fullscreen');let active=!!document.fullscreenElement;b.setAttribute('aria-label',active?'結束全螢幕':'進入全螢幕');b.querySelector('span').textContent=active?'結束全螢幕':'全螢幕';fitScreen()});addEventListener('resize',fitScreen);addEventListener('hashchange',()=>go(location.hash.slice(1),false));document.querySelectorAll('button,select').forEach(b=>b.addEventListener('click',()=>setTimeout(fitScreen,0)));go(location.hash.slice(1)||'home',false);
