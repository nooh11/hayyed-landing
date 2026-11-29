(function(){
var c=document.getElementById('globe');if(!c||!window.THREE)return;
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var R;try{R=new THREE.WebGLRenderer({canvas:c,alpha:true,antialias:true})}catch(e){return}
var fb=document.querySelector('.globe-fb');if(fb)fb.style.display='none';
var S=new THREE.Scene(),C=new THREE.PerspectiveCamera(40,1,.1,100);C.position.z=6.2;
function size(){var w=c.clientWidth,h=c.clientHeight;R.setPixelRatio(Math.min(2,window.devicePixelRatio));R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()}
size();window.addEventListener('resize',size);
var g=new THREE.Group();S.add(g);
var n=2200,pos=new Float32Array(n*3),col=new Float32Array(n*3),phi=Math.PI*(3-Math.sqrt(5));
for(var i=0;i<n;i++){var y=1-(i/(n-1))*2,r=Math.sqrt(1-y*y),t=phi*i;pos[i*3]=Math.cos(t)*r*2;pos[i*3+1]=y*2;pos[i*3+2]=Math.sin(t)*r*2;
 var hot=Math.random()<.06;col[i*3]=hot?.93:.55;col[i*3+1]=hot?.38:.53;col[i*3+2]=hot?0:.5}
var geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('color',new THREE.BufferAttribute(col,3));
g.add(new THREE.Points(geo,new THREE.PointsMaterial({size:.028,vertexColors:true,transparent:true,opacity:.9})));
var rg=new THREE.Group();g.add(rg);
var ring=new THREE.Mesh(new THREE.TorusGeometry(2.7,.006,8,200),new THREE.MeshBasicMaterial({color:0xEE6200,transparent:true,opacity:.55}));ring.rotation.x=Math.PI/2.3;rg.add(ring);
var moons=[];for(var k=0;k<5;k++){var m=new THREE.Mesh(new THREE.SphereGeometry(k==0?.09:.06,16,16),new THREE.MeshBasicMaterial({color:k==0?0xff8a3d:0xF7F4EF}));rg.add(m);moons.push(m)}
var mx=0,my=0;window.addEventListener('mousemove',function(e){mx=e.clientX/window.innerWidth-.5;my=e.clientY/window.innerHeight-.5});
var ax=new THREE.Vector3(1,0,0),t0=performance.now(),vis=true;
if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(c);
function frame(){var t=(performance.now()-t0)/1000;
 if(!reduce){g.rotation.y+=.0025;g.rotation.x+=((my*.35)-g.rotation.x)*.04;g.rotation.z+=((-mx*.25)-g.rotation.z)*.04}
 moons.forEach(function(m,k){var a=(reduce?0:t*.35)+k*1.2566;m.position.set(Math.cos(a)*2.7,0,Math.sin(a)*2.7);m.position.applyAxisAngle(ax,Math.PI/2.3-Math.PI/2)});
 R.render(S,C)}
if(reduce){frame();window.addEventListener('resize',frame)}
else(function loop(){if(vis&&!document.hidden)frame();requestAnimationFrame(loop)})();
})();
