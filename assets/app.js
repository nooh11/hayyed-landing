(function(){
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
/* tilt (desktop mouse only) */
if(fine&&!reduce){$$('[data-tilt]').forEach(function(el){
  el.addEventListener('mousemove',function(e){var r=el.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    el.style.transform='perspective(900px) rotateX('+(-y*7)+'deg) rotateY('+(x*9)+'deg)';});
  el.addEventListener('mouseleave',function(){el.style.transform='';});});
  var st=$('#stage');
  if(st){window.addEventListener('mousemove',function(e){var x=e.clientX/window.innerWidth-.5,y=e.clientY/window.innerHeight-.5;
    $$('.fc',st).forEach(function(c){var d=+c.dataset.depth||20;c.style.transform='translate('+(-x*d)+'px,'+(-y*d)+'px)';});});}
}
/* globe: three.js is loaded only after the page, on wide screens */
var cv=$('#globe');
if(cv&&window.innerWidth>=820&&!(navigator.connection&&navigator.connection.saveData)){
  var go=function(){
    var s=document.createElement('script');s.src=cv.dataset.three;s.onload=function(){
      var g=document.createElement('script');g.src=cv.dataset.globe;document.body.appendChild(g);};
    document.body.appendChild(s);};
  window.addEventListener('load',function(){(window.requestIdleCallback||function(f){setTimeout(f,300)})(go)});
}
/* chat demo */
var demo=$('#demo');
if(demo){
  var m=['#m1','#m2','#m3'].map(function(i){return $(i)}),ty=$('#ty'),steps=$$('.s2');
  var on=function(n){steps.forEach(function(s){s.classList.toggle('on',+s.dataset.s===n)})};
  var T=[],later=function(f,t){T.push(setTimeout(f,t))};
  var play=function(){T.forEach(clearTimeout);T=[];m.forEach(function(x){x.classList.remove('show')});ty.style.display='none';on(0);
    if(reduce){m.forEach(function(x){x.classList.add('show')});steps.forEach(function(s){s.classList.add('on')});return}
    later(function(){m[0].classList.add('show');on(1)},300);
    later(function(){ty.style.display='flex';on(2)},2000);
    later(function(){ty.style.display='none';m[1].classList.add('show');on(3)},4200);
    later(function(){on(4)},7200);
    later(function(){m[2].classList.add('show')},8200);};
  var rp=$('#replay');if(rp)rp.addEventListener('click',play);
  if('IntersectionObserver' in window){var done=false;new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!done){done=true;play()}})},{threshold:.35}).observe(demo)}else play();
}
/* close mobile menu on link click / Esc */
var mn=$('.mnav');if(mn){document.addEventListener('keydown',function(e){if(e.key==='Escape')mn.removeAttribute('open')});}
/* mobile sticky CTA: hide while the form is on screen */
var mc=$('.mcta'),rq=$('#request');
if(mc&&rq&&'IntersectionObserver' in window){new IntersectionObserver(function(es){mc.classList.toggle('hide',es[0].isIntersecting)}).observe(rq)}
/* form */
var form=$('#lead-form');
if(form){
  var box=form.closest('.formbox'),EP=form.dataset.endpoint,WA=form.dataset.wa;
  var norm=function(v){var n=(v||'').replace(/[٠-٩]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'.indexOf(c)}).replace(/[۰-۹]/g,function(c){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(c)}).replace(/\D/g,'');
    if(n.indexOf('00966')===0)n=n.slice(5);else if(n.indexOf('966')===0)n=n.slice(3);if(n.charAt(0)==='0')n=n.slice(1);return /^5\d{8}$/.test(n)?'0'+n:null};
  var val=function(id){return document.getElementById(id).value.trim()};
  var mark=function(id,ok){var el=document.getElementById(id),f=el.closest('.fld');f.classList.toggle('bad',!ok);if(ok)el.removeAttribute('aria-invalid');else el.setAttribute('aria-invalid','true');return ok};
  $$('input,select',form).forEach(function(i){i.addEventListener('input',function(){mark(i.id,true);var f=i.closest('.fld');if(f)f.classList.remove('bad')});i.addEventListener('focus',function(){window.__hyForm=1})});
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var name=val('f-name').slice(0,80),office=val('f-office').slice(0,120),city=val('f-city').slice(0,60),sector=val('f-sector'),url=val('f-url').slice(0,300),phone=norm(val('f-phone'));
    var ok=[mark('f-name',!!name),mark('f-phone',!!phone),mark('f-office',!!office),mark('f-sector',!!sector),mark('f-city',!!city)];
    if(ok.indexOf(false)>-1){var bad=form.querySelector('[aria-invalid]');if(bad)bad.focus();return}
    var btn=$('#send-btn'),txt=$('#send-txt');btn.disabled=true;txt.textContent='جاري الإرسال…';
    var fd=new FormData();
    fd.append('name',name);fd.append('phone',phone);fd.append('office',office);fd.append('city',city);fd.append('sector',sector);fd.append('areas',sector);fd.append('site_url',url);fd.append('source','hayyed.com/v2');
    fd.append('website',document.getElementById('f-hp').value);
    var ctl=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ctl)ctl.abort()},15000);
    var fail=function(){
      var full='السلام عليكم، أبغى فحص الظهور المجاني.\n\nالاسم: '+name+'\nالجوال: '+phone+'\nاسم النشاط: '+office+'\nالقطاع: '+sector+'\nالمدينة: '+city+(url?'\nالموقع أو الخرائط: '+url:'');
      $('#wa-again').href='https://wa.me/'+WA+'?text='+encodeURIComponent(full);
      $('#done-title').textContent='ما قدرنا نرسل الطلب';
      $('#done-msg').textContent='صار خلل في الاتصال. أرسل بياناتك على الواتساب مباشرة وبنرد عليك.';
      $('#wa-again').textContent='أرسلها على الواتساب';
      box.classList.add('sent');$('#done-title').focus();};
    fetch(EP,{method:'POST',body:fd,signal:ctl?ctl.signal:undefined}).then(function(r){return r.ok?r.json():Promise.reject(r.status)}).then(function(j){
      if(!j||!j.ok)throw 0;
      $('#done-title').textContent='وصلنا طلبك';
      $('#done-msg').textContent='بنجهّز فحص ظهور نشاطك ونرسله لك على الواتساب في الرقم اللي كتبته.';
      $('#wa-again').href='https://wa.me/'+WA+'?text='+encodeURIComponent('السلام عليكم، أنا '+name+' من '+office+'. أرسلت طلب فحص الظهور من الموقع.');
      $('#wa-again').textContent='تبي تكلمنا الحين؟ واتساب';
      form.reset();box.classList.add('sent');$('#done-title').focus();
    }).catch(fail).finally(function(){clearTimeout(tm);btn.disabled=false;txt.textContent='اطلب الفحص المجاني'});
  });
}
})();
