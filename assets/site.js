window.initKpdRegions = function(){ const input=document.getElementById('region-search');
 if(!input || input.dataset.bound)return; input.dataset.bound="1";
 const items=Array.from(document.querySelectorAll('.region-item'));
 const normalize=s=>s.toLocaleLowerCase('ru').replace(/ё/g,'е').trim();
 function filterRegions(){const q=normalize(input.value);let count=0;items.forEach(item=>{const show=normalize(item.textContent).includes(q);item.hidden=!show;if(show)count++;});document.getElementById('region-count').textContent=`Показано: ${count} из ${items.length}`;document.getElementById('no-regions').hidden=count!==0;}
 input.addEventListener('input',filterRegions);document.getElementById('clear-search').addEventListener('click',()=>{input.value='';filterRegions();input.focus();});
 // Вставьте действительную ссылку на Яндекс Форму, когда она будет предоставлена.
 const branchFormUrl = '';
 const formButton=document.getElementById('branch-form');
 if(branchFormUrl){formButton.disabled=false;document.getElementById('branch-form-note').hidden=true;formButton.addEventListener('click',()=>window.open(branchFormUrl,'_blank','noopener,noreferrer'));}
};
window.initKpdRegions();

(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const balls=[{el:document.getElementById('dvd-logo'),x:10,y:20,vx:73,vy:58,hue:0},{el:document.getElementById('dvd-logo-2'),x:0,y:0,vx:-65,vy:-78,hue:155}];
 const bounds=b=>({x:Math.max(0,innerWidth-b.el.offsetWidth),y:Math.max(0,innerHeight-b.el.offsetHeight)});
 const clamp=(v,max)=>Math.max(0,Math.min(max,v));
 function color(b){b.hue=(b.hue+67)%360;b.el.style.filter=`hue-rotate(${b.hue}deg) drop-shadow(0 0 8px #caff8055)`;}
 function walls(b){const m=bounds(b);let hit=false; if(b.x<0||(b.x<=0&&b.vx<0)){b.x=0;b.vx=Math.abs(b.vx);hit=true;}else if(b.x>m.x||(b.x>=m.x&&b.vx>0)){b.x=m.x;b.vx=-Math.abs(b.vx);hit=true;}if(b.y<0||(b.y<=0&&b.vy<0)){b.y=0;b.vy=Math.abs(b.vy);hit=true;}else if(b.y>m.y||(b.y>=m.y&&b.vy>0)){b.y=m.y;b.vy=-Math.abs(b.vy);hit=true;}if(hit)color(b);}
 function collide(a,b){
  const aw=a.el.offsetWidth,ah=a.el.offsetHeight,bw=b.el.offsetWidth,bh=b.el.offsetHeight;
  if(!aw||!bw)return;
  const dx=(b.x+bw/2)-(a.x+aw/2),dy=(b.y+bh/2)-(a.y+ah/2),ox=(aw+bw)/2-Math.abs(dx),oy=(ah+bh)/2-Math.abs(dy);
  if(ox<=0||oy<=0)return;
  const axis=ox<oy?'x':'y',sign=(axis==='x'?dx:dy)>=0?1:-1,overlap=axis==='x'?ox:oy,v=axis==='x'?'vx':'vy';
  const ma=bounds(a)[axis],mb=bounds(b)[axis];
  a[axis]=clamp(a[axis]-sign*(overlap/2+.1),ma);b[axis]=clamp(b[axis]+sign*(overlap/2+.1),mb);
  const remaining=overlap-Math.abs((axis==='x'?dx:dy)-((b[axis]+(axis==='x'?bw:bh)/2)-(a[axis]+(axis==='x'?aw:ah)/2)));
  if(remaining>0){b[axis]=clamp(b[axis]+sign*(remaining+.1),mb);a[axis]=clamp(a[axis]-sign*(remaining+.1),ma);}
  if((b[v]-a[v])*sign<0){[a[v],b[v]]=[b[v],a[v]];color(a);color(b);}
 }
 function paint(b){b.el.style.transform=`translate3d(${b.x}px,${b.y}px,0)`;}
 function init(){const m=bounds(balls[1]);balls[1].x=m.x*.86;balls[1].y=m.y*.83;balls[1].el.style.filter='hue-rotate(155deg) drop-shadow(0 0 8px #caff8055)';balls.forEach(paint);}
 init(); let last=0;
 function frame(t){const dt=last?Math.min((t-last)/1000,.04):0;last=t;if(!reduce.matches&&!matchMedia('(max-width:760px)').matches){balls.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt;walls(b);});collide(...balls);balls.forEach(paint);}requestAnimationFrame(frame);}
 requestAnimationFrame(frame);
 window.addEventListener('resize',()=>{balls.forEach(b=>{const m=bounds(b);b.x=clamp(b.x,m.x);b.y=clamp(b.y,m.y);paint(b);});});
})();

(()=>{const b=document.getElementById('back-to-top');function update(){b.hidden=window.scrollY<240;}window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);b.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));update();})();
(function(){var menu=document.querySelector('.mobile-menu');if(!menu)return;menu.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('a'))menu.removeAttribute('open');});window.addEventListener('pageshow',function(){menu.removeAttribute('open');});})();

/* Shuffle the ticker on each full page load; keep its animation during SPA navigation. */
(function(){var track=document.querySelector('.ticker-track');if(!track)return;var groups=track.querySelectorAll('.ticker-group');if(groups.length!==2)return;var group=groups[0],items=Array.prototype.slice.call(group.children);for(var i=items.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),tmp=items[i];items[i]=items[j];items[j]=tmp;}items.forEach(function(item){group.appendChild(item);});groups[1].innerHTML=group.innerHTML;function size(){var width=group.getBoundingClientRect().width;if(width)track.style.animationDuration=Math.max(12,width/90)+'s';}size();window.addEventListener('resize',size);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(size);})();
(function(){var menu=document.querySelector('.mobile-menu');if(!menu)return;document.addEventListener('click',function(e){if(menu.open&&!menu.contains(e.target))menu.removeAttribute('open');});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.open){menu.removeAttribute('open');menu.querySelector('summary').focus();}});})();
