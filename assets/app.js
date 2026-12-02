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
/* simulation: «شوف وش يشوف عميلك» (maps / ChatGPT), data injected by build.py */
var demo=$('#demo'),dj=$('#sim-data');
if(demo&&dj){
  var D={};try{JSON.parse(dj.textContent).forEach(function(s){D[s.slug]=s})}catch(err){D=null}
  if(D){
  var cur='clinics',tab='ai',played={},T=[],seen=false;
  var later=function(f,t){T.push(setTimeout(f,t))},stop=function(){T.forEach(clearTimeout);T=[]};
  var chips=$$('.chipb',demo),tabs=$$('[role=tab]',demo),pm=$('#p-maps'),pa=$('#p-ai'),dev=$('.device',demo);
  var esc=function(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML};
  var fill=function(){var s=D[cur];
    $('[data-k=maps_q]',pm).textContent=s.maps_q;
    $('[data-k=maps_res]',pm).innerHTML=s.names.map(function(n,i){return '<li class="r"><span class="pn">'+(i+1)+'</span><span class="nm"><b class="blur" aria-hidden="true">'+esc(n)+'</b><span class="sr">اسم مموّه</span><small>'+esc(s.maps_cat)+'</small></span></li>'}).join('');
    $('[data-k=ai_q]',pa).textContent=s.ai_q;
    $('[data-k=ai_a]',pa).textContent=s.ai_a;
    $('[data-k=ai_res]',pa).innerHTML=s.names.map(function(n,i){return '<li class="r"><b class="mark"><span class="blur" aria-hidden="true">'+esc(n)+'</span><span class="sr">اسم مموّه</span></b>: '+esc(s.reasons[i])+'</li>'}).join('');
    $$('.slinks a',demo).forEach(function(a){a.classList.toggle('on',a.dataset.s===cur)});};
  var final=function(p){$$('.r',p).forEach(function(r){r.classList.add('show')});var b=$('.bub',p),a=$('.ans',p),sq=$('.sq',p);if(b)b.classList.add('show');if(a)a.classList.add('show');p.classList.remove('is-typing');if(sq)sq.classList.remove('typingq');var q=$('[data-k=maps_q]',p);if(q)q.textContent=D[cur].maps_q};
  var reset=function(p){$$('.r',p).forEach(function(r){r.classList.remove('show')});var b=$('.bub',p),a=$('.ans',p);if(b)b.classList.remove('show');if(a)a.classList.remove('show')};
  var play=function(){stop();var p=tab==='maps'?pm:pa,key=cur+tab,fast=played[key];played[key]=1;
    if(reduce){final(p);return}
    reset(p);var rs=$$('.r',p);
    if(tab==='maps'){var el=$('[data-k=maps_q]',pm),txt=D[cur].maps_q,sq=$('.sq',pm);
      if(fast){el.textContent=txt;rs.forEach(function(r,i){later(function(){r.classList.add('show')},80+i*90)});return}
      el.textContent='';sq.classList.add('typingq');
      for(var i=1;i<=txt.length;i++)(function(i){later(function(){el.textContent=txt.slice(0,i)},180+i*55)})(i);
      var t0=180+txt.length*55+350;
      later(function(){sq.classList.remove('typingq')},t0);
      rs.forEach(function(r,i){later(function(){r.classList.add('show')},t0+i*260)});
    }else{var b=$('.bub',pa),a=$('.ans',pa);
      later(function(){b.classList.add('show')},fast?0:150);
      var t1=fast?250:700;later(function(){pa.classList.add('is-typing')},t1);
      var t2=t1+(fast?450:1300);later(function(){pa.classList.remove('is-typing');a.classList.add('show')},t2);
      rs.forEach(function(r,i){later(function(){r.classList.add('show')},t2+250+i*300)});}
  };
  var show=function(t,focus){stop();final(tab==='maps'?pm:pa);tab=t;
    tabs.forEach(function(b){var on=b.getAttribute('aria-controls')===(t==='maps'?'p-maps':'p-ai');b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1;if(on&&focus)b.focus()});
    pm.classList.toggle('off',t!=='maps');pa.classList.toggle('off',t==='maps');
    if(t==='maps'){pa.setAttribute('aria-hidden','true');pm.removeAttribute('aria-hidden')}else{pm.setAttribute('aria-hidden','true');pa.removeAttribute('aria-hidden')}
    if(seen)play();};
  tabs.forEach(function(b,k){b.addEventListener('click',function(){if((k?'ai':'maps')!==tab)show(k?'ai':'maps')});
    b.addEventListener('keydown',function(e){var n=null;if(e.key==='ArrowLeft'||e.key==='ArrowRight')n=k?0:1;if(e.key==='Home')n=0;if(e.key==='End')n=1;if(n!==null){e.preventDefault();show(n?'ai':'maps',true)}})});
  chips.forEach(function(c){c.addEventListener('click',function(){if(c.dataset.s===cur)return;stop();cur=c.dataset.s;
    chips.forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false')});fill();final(pm);final(pa);if(seen)play()})});
  show('ai');
  if(reduce||!('IntersectionObserver' in window)){seen=true;final(pm);final(pa)}
  else{reset(tab==='maps'?pm:pa);new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting&&!seen){seen=true;o.disconnect();play()}})},{threshold:.35}).observe(dev)}
  }
}
/* compare cards: one card + switch on small screens */
var seg=$('.seg');
if(seg){var sb=$$('button',seg),pc={bad:$('#pc-bad'),good:$('#pc-good')};
  var setp=function(k){sb.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.p===k?'true':'false')});pc.bad.classList.toggle('hid',k!=='bad');pc.good.classList.toggle('hid',k!=='good')};
  sb.forEach(function(b){b.addEventListener('click',function(){setp(b.dataset.p)})});setp('bad');}
/* how we work: progress line fills while scrolling */
var s3=$('#steps3');
if(s3&&!reduce){var tick=false,upd=function(){tick=false;var r=s3.getBoundingClientRect(),vh=window.innerHeight;var p=(vh*.85-r.top)/(r.height+vh*.35);s3.style.setProperty('--p',Math.max(0,Math.min(1,p)).toFixed(3))};
  window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();}
/* close mobile menu on link click / Esc */
var mn=$('.mnav');if(mn){document.addEventListener('keydown',function(e){if(e.key==='Escape')mn.removeAttribute('open')});}
/* mobile sticky CTA: hide while the form is on screen */
var mc=$('.mcta'),rq=$('#request'),hc=$('.hero .ctas');
if(mc&&rq&&'IntersectionObserver' in window){var vis={};var upd=function(){mc.classList.toggle('hide',!!(vis.f||vis.h||vis.d))};
  new IntersectionObserver(function(es){vis.f=es[0].isIntersecting;upd()}).observe(rq);
  if(hc){vis.h=true;upd();new IntersectionObserver(function(es){vis.h=es[0].isIntersecting;upd()}).observe(hc)}
  var dy=$('#demo .you');if(dy){new IntersectionObserver(function(es){vis.d=es[0].isIntersecting;upd()}).observe(dy)}}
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
