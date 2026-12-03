'use strict';
(() => {
 const $=id=>document.getElementById(id), toggle=$('menuToggle'), nav=$('mainNav');
 if(toggle&&nav){ const close=()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation')};toggle.addEventListener('click',()=>{let open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});}
 if($('year')) $('year').textContent=new Date().getFullYear();
 const openWhatsApp=message=>location.assign('https://wa.me/919313267377?text='+encodeURIComponent(message));
 document.querySelectorAll('.whatsapp-form').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();let lines=['Hello Sahil Stationery Mart!',form.dataset.topic];for(const [key,val] of new FormData(form))if(String(val).trim())lines.push(key+': '+String(val).trim());openWhatsApp(lines.join('\n'));}));
 const old=$('inquiryForm');if(old)old.addEventListener('submit',e=>{e.preventDefault();const fields=[['Name','customerName'],['Phone','customerPhone'],['Request','orderDetails']];openWhatsApp(['Hello Sahil Stationery Mart!',...fields.filter(([,id])=>$(id).value.trim()).map(([label,id])=>label+': '+$(id).value.trim())].join('\n'));});
})();
