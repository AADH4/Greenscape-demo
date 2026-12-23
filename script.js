const nav = document.querySelector('#nav');
const toggle = document.querySelector('.mobile-toggle');
function closeMenu() {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded','false');
  toggle.setAttribute('aria-label','Open navigation');
}
toggle.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();toggle.focus();}
});
const filters=[...document.querySelectorAll('[data-filter]')];
const gallery=[...document.querySelectorAll('[data-category]')];
filters.forEach(button=>button.addEventListener('click',()=>{
  const category=button.dataset.filter;
  filters.forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
  gallery.forEach(card=>card.hidden=category!=='all'&&card.dataset.category!==category);
  document.querySelector('#gallery-status').textContent=gallery.filter(card=>!card.hidden).length+' ideas shown.';
}));
const select=document.querySelector('#green-service');
document.querySelectorAll('[data-service]').forEach(b=>b.addEventListener('click',()=>{
  select.value=b.dataset.service;
  document.querySelector('#quote').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  select.focus({preventScroll:true});
}));
const form=document.querySelector('#quote-form');
const submit=document.querySelector('#quote-submit');
const status=document.querySelector('#quote-status');
function preview(){
  if(!form.reportValidity())return;
  status.textContent='Demo complete! Your sample request for '+select.value.toLowerCase()+' is ready. No message was sent.';
  status.hidden=false;
}
submit.disabled=false;
submit.addEventListener('click',preview);
form.addEventListener('submit',e=>{e.preventDefault();preview();});
form.addEventListener('input',()=>{status.hidden=true;});
