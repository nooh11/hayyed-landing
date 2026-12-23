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
/* simulation: «بعين عميلك» (maps / ChatGPT), data injected by build.py */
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
/* ===== 2026-12-07: services (websites: sample-site switcher · automation: live board) ===== */
var ws=$('#wstage'),wdj=$('#web-data');
if(ws&&wdj){var W=null;try{W={};JSON.parse(wdj.textContent).forEach(function(d){W[d.slug]=d})}catch(err){W=null}
  if(W){var wch=$$('.chipb',ws),wdv=$('.devs',ws);
    var setw=function(k){var d=W[k];if(!d||ws.dataset.theme===k)return;
      wch.forEach(function(c){c.setAttribute('aria-pressed',c.dataset.s===k?'true':'false')});
      var apply=function(){ws.dataset.theme=k;
        $$('[data-w]',ws).forEach(function(el){var v=d[el.dataset.w];if(v!=null)el.textContent=v});
        if(wdv)wdv.setAttribute('aria-label','مثال توضيحي: موقع '+d.chip+' على لابتوب وجوال، بأسماء افتراضية');};
      if(reduce){apply();return}
      ws.classList.add('fade');setTimeout(function(){apply();ws.classList.remove('fade')},230);};
    wch.forEach(function(c){c.addEventListener('click',function(){setw(c.dataset.s)})});
    setTimeout(function(){$$('img[loading=lazy]',ws).forEach(function(im){im.loading='eager'})},1200);}}
var bw=$('#board-wrap'),bdj=$('#auto-data');
if(bw&&bdj){var AD=null;try{AD=JSON.parse(bdj.textContent)}catch(err){AD=null}
  if(AD){var AS={};AD.demos.forEach(function(d){AS[d.slug]=d});
  var bcur='clinic',bi=0,btm=null,bvis=false,brow=null,bcnt={},paused=false;
  var board=$('#board'),elist=$('.ev-list',bw),trs=$('.sh-rows',bw),bcap=$('.ex-cap',bw),brep=$('[data-k=rep]',bw),bch=$$('.chipb',bw),bp=$('.bd-pause',bw),kb={};
  $$('.kpis [data-c]',bw).forEach(function(li){kb[li.dataset.c]=$('b',li)});
  var es=function(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML};
  var setK=function(k,v,anim){var b=kb[k];if(!b)return;b.textContent=v;if(anim){b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}};
  var trim=function(box,max,fromEnd){while(box.children.length>max){box.removeChild(fromEnd?box.lastElementChild:box.firstElementChild)}};
  var addEv=function(ev,anim){
    var li=document.createElement('li');li.className='ev k-'+ev.k+(anim?' new':'');
    li.innerHTML='<span class="ev-ic">'+AD.ic[ev.k]+'</span><div class="ev-tx"><b>'+es(ev.t)+'</b><span>'+es(ev.d)+'</span></div><div class="ev-st"><em class="'+(ev.ok?'ok':'nw')+'">'+es(ev.st)+'</em><time></time></div>';
    elist.insertBefore(li,elist.firstChild);trim(elist,5,true);
    $$('.ev',elist).forEach(function(x,i){var t=$('time',x);if(t)t.textContent=AD.times[Math.min(i,AD.times.length-1)]});
    (ev.c||[]).forEach(function(k){bcnt[k]=(bcnt[k]||0)+1;setK(k,bcnt[k],anim)});
    if(ev.row){var tr=document.createElement('tr');if(anim)tr.className='new';
      tr.innerHTML='<td><b class="blur">'+es(ev.row[0])+'</b></td><td>'+es(ev.row[1])+'</td><td><em>'+es(ev.row[2])+'</em></td>';
      trs.appendChild(tr);brow=tr;trim(trs,3,false)}
    if(ev.set&&brow){var em=$('em',brow);if(em){em.textContent=ev.set;if(anim){brow.classList.remove('new');void brow.offsetWidth;brow.classList.add('new')}}}
  };
  var full=function(d){elist.innerHTML='';trs.innerHTML='';brow=null;var sn=(d.seed||[]).length;bcnt=d.base?{in:d.base.in,auto:d.base.auto,bell:d.base.bell,row:d.base.row}:{in:sn,auto:0,bell:0,row:sn};
    (d.seed||[]).forEach(function(r){var tr=document.createElement('tr');tr.innerHTML='<td><b class="blur">'+es(r[0])+'</b></td><td>'+es(r[1])+'</td><td><em>'+es(r[2])+'</em></td>';trs.appendChild(tr)});
    d.ev.forEach(function(ev){addEv(ev,false)});
    for(var k in bcnt)setK(k,bcnt[k],false);
    bcap.textContent=d.ex;var fl=$('.aflow',bw);if(fl&&d.flow)fl.innerHTML=d.flow.map(function(t){return '<li>'+es(t)+'</li>'}).join('');if(brep)brep.textContent=d.rep;bi=0;};
  var tick=function(){var d=AS[bcur];addEv(d.ev[bi%d.ev.length],true);bi++;btm=setTimeout(tick,2600)};
  var bgo=function(){if(reduce||paused||btm||!bvis)return;btm=setTimeout(tick,1200)};
  var bhalt=function(){clearTimeout(btm);btm=null};
  var bset=function(k){if(!AS[k])return;bhalt();bcur=k;
    bch.forEach(function(c){c.setAttribute('aria-pressed',c.dataset.s===k?'true':'false')});
    full(AS[k]);if(!reduce){board.classList.remove('swap');void board.offsetWidth;board.classList.add('swap')}bgo();};
  bch.forEach(function(c){c.addEventListener('click',function(){if(c.dataset.s!==bcur)bset(c.dataset.s)})});
  $$('.ex-play').forEach(function(b){b.addEventListener('click',function(){bset(b.dataset.s);board.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})})});
  if(bp){if(reduce)bp.hidden=true;bp.addEventListener('click',function(){paused=!paused;bp.setAttribute('aria-pressed',paused?'true':'false');bp.textContent=paused?(AD.pause||[])[1]||'شغّل الحركة':(AD.pause||[])[0]||'أوقف الحركة';if(paused)bhalt();else bgo()})}
  full(AS[bcur]);
  if(!reduce&&'IntersectionObserver' in window){new IntersectionObserver(function(en){en.forEach(function(e){bvis=e.isIntersecting;if(bvis)bgo();else bhalt()})},{threshold:.3}).observe(board)}
  }}
/* round 2: header line on scroll; menus close on outside click and Esc */
var tp=$('.top');if(tp){var tsc=function(){tp.classList.toggle('scrolled',window.scrollY>8)};tsc();window.addEventListener('scroll',tsc,{passive:true})}
$$('details.dd,details.mnav').forEach(function(d){
  var shut=function(){d.open=false};
  document.addEventListener('click',function(e){if(d.open&&!d.contains(e.target))shut()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&d.open){shut();var sm=$('summary',d);if(sm)sm.focus()}});
  $$('a',d).forEach(function(a){a.addEventListener('click',shut)});
  d.addEventListener('toggle',function(){if(d.open)$$('details.dd,details.mnav').forEach(function(o){if(o!==d)o.open=false})});
});
/* mobile sticky CTA: hide while the form is on screen */
var mc=$('.mcta'),rq=$('#request'),hc=$('.hhero .ctas')||$('.lhero .ctas')||$('.phero .ctas')||$('.nf .ctas');
/* r3: the sticky button starts hidden (class in HTML) and shows only once the first-screen button has scrolled away
   upward, never while it is on screen or still below; it hides again over the form and the demo's own button */
if(mc&&(rq||hc)&&'IntersectionObserver' in window){var vis={};var upd=function(){mc.classList.toggle('hide',!!(vis.f||vis.h||vis.d))};
  if(rq){new IntersectionObserver(function(es){vis.f=es[0].isIntersecting;upd()}).observe(rq)}
  if(hc){vis.h=true;upd();new IntersectionObserver(function(es){var e=es[0];vis.h=e.isIntersecting||e.boundingClientRect.top>0;upd()},{rootMargin:'-72px 0px 0px 0px'}).observe(hc)}
  var dy=$('#demo .you');if(dy){new IntersectionObserver(function(es){vis.d=es[0].isIntersecting;upd()}).observe(dy)}}
else if(mc){mc.classList.remove('hide')}
/* form */
var form=$('#lead-form');
if(form){
  var box=form.closest('.formbox'),EP=form.dataset.endpoint,WA=form.dataset.wa;
  var norm=function(v){var n=(v||'').replace(/[٠-٩]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'.indexOf(c)}).replace(/[۰-۹]/g,function(c){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(c)}).replace(/\D/g,'');
    if(n.indexOf('00966')===0)n=n.slice(5);else if(n.indexOf('966')===0)n=n.slice(3);if(n.charAt(0)==='0')n=n.slice(1);return /^5\d{8}$/.test(n)?'0'+n:null};
  var val=function(id){var el=document.getElementById(id);return el?el.value.trim():''};
  var mark=function(id,ok){var el=document.getElementById(id),f=el.closest('.fld');f.classList.toggle('bad',!ok);if(ok)el.removeAttribute('aria-invalid');else el.setAttribute('aria-invalid','true');return ok};
  $$('input,select,textarea',form).forEach(function(i){i.addEventListener('input',function(){mark(i.id,true);var f=i.closest('.fld');if(f)f.classList.remove('bad')});i.addEventListener('focus',function(){window.__hyForm=1})});
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var name=val('f-name').slice(0,80),office=val('f-office').slice(0,120),city=val('f-city').slice(0,60),sector=val('f-sector'),url=val('f-url').slice(0,300),phone=norm(val('f-phone'));
    var ok=[mark('f-name',!!name),mark('f-phone',!!phone),mark('f-office',!!office),mark('f-sector',!!sector),mark('f-city',!!city)];
    if(ok.indexOf(false)>-1){var bad=form.querySelector('[aria-invalid]');if(bad)bad.focus();return}
    if(!EP){ /* private preview: the form never reaches the live lead system */
      $('#done-title').textContent='نسخة معاينة';$('#done-msg').textContent='النموذج في هذه النسخة لا يرسل شيئاً. في الموقع الحي يصلنا الطلب مباشرة.';
      $('#wa-again').style.display='none';box.classList.add('sent');$('#done-title').focus();return}
    var btn=$('#send-btn'),txt=$('#send-txt');btn.disabled=true;txt.textContent=form.dataset.sending;
    var fd=new FormData();
    fd.append('name',name);fd.append('phone',phone);fd.append('office',office);fd.append('city',city);fd.append('sector',sector);fd.append('areas',sector);fd.append('site_url',url);fd.append('source','hayyed.com/v2');
    fd.append('website',document.getElementById('f-hp').value);
    fd.append('kind',form.dataset.kind||'check');var nt=document.getElementById('f-notes');if(nt)fd.append('notes',nt.value.trim().slice(0,300));
    var ctl=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ctl)ctl.abort()},15000);
    var fail=function(){
      var full=(form.dataset.failIntro||'السلام عليكم، أرغب في الفحص المجاني.')+'\nالاسم: '+name+'\nالجوال: '+phone+'\nاسم النشاط: '+office+'\nالقطاع: '+sector+'\nالمدينة: '+city+(url?'\nالرابط: '+url:'');
      $('#wa-again').href='https://wa.me/'+WA+'?text='+encodeURIComponent(full);
      $('#done-title').textContent=form.dataset.failT;
      $('#done-msg').textContent=form.dataset.failM;
      $('#wa-again-t').textContent=form.dataset.failB;
      box.classList.add('sent');$('#done-title').focus();};
    fetch(EP,{method:'POST',body:fd,signal:ctl?ctl.signal:undefined}).then(function(r){return r.ok?r.json():Promise.reject(r.status)}).then(function(j){
      if(!j||!j.ok)throw 0;
      $('#done-title').textContent=form.dataset.okT;
      $('#done-msg').textContent=form.dataset.okM;
      $('#wa-again').href='https://wa.me/'+WA+'?text='+encodeURIComponent(form.dataset.okWa.replace('{name}',name).replace('{office}',office));
      $('#wa-again-t').textContent=form.dataset.okB;
      try{if(window.gtag)window.gtag('event','generate_lead',{page_path:location.pathname,form:form.dataset.kind||''})}catch(x){}
      form.reset();box.classList.add('sent');$('#done-title').focus();
    }).catch(fail).finally(function(){clearTimeout(tm);btn.disabled=false;txt.textContent=form.dataset.btn});
  });
}
})();

/* 2026-12-09 «بعين عميلك»: one answer, several assistants. Each assistant may name the same businesses in a different order. */
(function(){var demo=document.getElementById('demo');if(!demo)return;var bs=[].slice.call(demo.querySelectorAll('.eng'));if(!bs.length)return;
  var cur=0,cap=demo.querySelector('[data-k=ai_cap]'),ol=demo.querySelector('[data-k=ai_res]');
  var mark=function(i){bs.forEach(function(x,k){x.setAttribute('aria-pressed',k===i?'true':'false')});if(cap)cap.textContent=bs[i].getAttribute('data-cap')};
  bs.forEach(function(b,i){b.addEventListener('click',function(){if(i===cur)return;var li=ol?[].slice.call(ol.children):[];var n=li.length;mark(i);
    if(n>1){var step=((i-cur)%n+n)%n;ol.classList.add('swap');setTimeout(function(){for(var s=0;s<step;s++)ol.appendChild(ol.firstElementChild);ol.classList.remove('swap')},180)}cur=i})});
  demo.addEventListener('click',function(e){var t=e.target.closest?e.target.closest('[data-s]'):null;if(t&&!t.classList.contains('eng')){cur=0;mark(0)}});
})();
