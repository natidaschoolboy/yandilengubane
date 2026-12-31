'use strict';
document.documentElement.classList.replace('no-js','js');
document.querySelectorAll('[data-year]').forEach(n=>n.textContent=new Date().getFullYear());
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');
function closeMenu(){if(!menu||!nav)return;nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});}
const filters=[...document.querySelectorAll('[data-filter]')],cards=[...document.querySelectorAll('[data-category]')];
filters.forEach(btn=>btn.addEventListener('click',()=>{const f=btn.dataset.filter;filters.forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));let n=0;cards.forEach(c=>{c.hidden=f!=='All'&&c.dataset.category!==f;if(!c.hidden)n++});const status=document.querySelector('#filter-status');if(status)status.textContent=n+' projects shown';}));
document.querySelectorAll('[data-print]').forEach(b=>b.addEventListener('click',()=>window.print()));
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const target=document.getElementById(b.dataset.copy),status=b.nextElementSibling;if(!target)return;try{if(!navigator.clipboard)throw new Error('Clipboard unavailable');await navigator.clipboard.writeText(target.textContent.trim());status.textContent='Biography copied.';}catch{const range=document.createRange();range.selectNodeContents(target);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);status.textContent='Biography selected. Copy it using your device’s copy command.';}}));
