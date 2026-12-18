(function(){
 const menu=document.querySelector('[data-menu]'),nav=document.querySelector('[data-nav]');
 if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));}
 const service=new URLSearchParams(window.location.search).get('service');
 const serviceNames={weight:'Weight management',laser:'Laser hair reduction',beauty:'Hair & beauty',men:'Men’s grooming',physio:'Physiotherapy',dermatology:'Dermatology'};
 if(service){document.querySelectorAll('select[name="service"]').forEach(s=>{const match=[...s.options].find(o=>o.value.toLowerCase()===(serviceNames[service]||service).toLowerCase());if(match)s.value=match.value;});}
 document.querySelectorAll('[data-whatsapp-form]').forEach(form=>form.addEventListener('submit',ev=>{
  ev.preventDefault();if(!form.reportValidity())return;
  const data=new FormData(form);const name=(data.get('name')||'').toString().trim(),phone=(data.get('phone')||'').toString().trim(),category=data.get('service')||'General consultation',time=(data.get('time')||'').toString().trim(),note=(data.get('message')||'').toString().trim();
  const msg=['Hello Ample, I would like to request a consultation.',`Name: ${name}`,phone?`Phone: ${phone}`:'',`Interested in: ${category}`,time?`Preferred day/time: ${time}`:'',note?`Message: ${note}`:''].filter(Boolean).join('\n');
  window.open('https://wa.me/918800103944?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer');
 }));
})();
