/* Google Analytics (G-S7NP1G8YF3، أُضيف 2026-12-21 بطلب نوح) + عدّاد زيارات مجهول بلا كوكيز: مصدر الزيارة، نوع الجهاز، المنطقة الزمنية، مدة البقاء، عمق التمرير، ضغطات واتساب، بدء النموذج. ويرسل لـ GA حدثين: whatsapp_click وgenerate_lead (2026-12-23). تفاصيل في صفحة الخصوصية. لاستثناء جهازك افتح الموقع مرة بـ ?me=1 */
(function(){try{
var E="https://n8n.158-101-230-99.sslip.io/webhook/hayyed-hit";
var q=new URLSearchParams(location.search);
try{if(q.get("me")==="1")localStorage.setItem("hy_me","1");if(localStorage.getItem("hy_me"))return}catch(e){}
var GA="G-S7NP1G8YF3";window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};window.gtag("js",new Date());window.gtag("config",GA);var g=document.createElement("script");g.async=true;g.src="https://www.googletagmanager.com/gtag/js?id="+GA;document.head.appendChild(g);
var n=0;try{if(!localStorage.getItem("hy_v")){localStorage.setItem("hy_v","1");n=1}}catch(e){}
var r="";try{r=document.referrer?new URL(document.referrer).hostname:""}catch(e){}
var u=(q.get("utm_source")||q.get("src")||"").slice(0,30);
var tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
var sid=Math.random().toString(36).slice(2,10);
function post(o){o.sid=sid;try{fetch(E,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(o),keepalive:true}).catch(function(){})}catch(e){}}
post({t:"v",n:n,r:r,u:u,tz:tz.slice(0,40),w:window.innerWidth,m:/Mobi|Android|iPhone/i.test(navigator.userAgent)?1:0});
var vis=0,last=document.hidden?0:Date.now(),maxS=0,cw=0,cf=0,sent=-1;
function tick(){if(last){var t=Date.now();vis+=t-last;last=t}}
function end(){tick();var s=Math.min(Math.round(vis/1000),1800);if(s===sent)return;sent=s;post({t:"e",s:s,p:Math.min(maxS,100),cw:cw,cf:cf})}
document.addEventListener("visibilitychange",function(){if(document.hidden){end();last=0}else{last=Date.now()}});
window.addEventListener("pagehide",end);
function sc(){var h=document.documentElement.scrollHeight-window.innerHeight;var p=h>0?Math.round(window.scrollY/h*100):100;if(p>maxS)maxS=p}
window.addEventListener("scroll",sc,{passive:true});sc();
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a");if(a&&/wa\.me|api\.whatsapp/.test(a.href)){cw=1;try{window.gtag("event","whatsapp_click",{page_path:location.pathname})}catch(x){}}},true);
document.addEventListener("focusin",function(e){if(e.target&&/^f-/.test(e.target.id||""))cf=1});
}catch(e){}})();
