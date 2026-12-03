/* Progressive enhancement: full HTML remains available at every URL. */
(function(){
 'use strict';
 var routes=window.KPD_ROUTES, content=document.getElementById('page-content');
 if(!routes||!content||!window.history||!history.pushState||!window.URL||!Element.prototype.closest)return;
 var current=routeKey(new URL(location.href));
 if(!current)return;
 function routeKey(url){
  if(url.origin!==location.origin)return null;
  var key=url.pathname.replace(/\/index\.html$/,'/').replace(/\.html$/,'');
  if(key!=='/')key=key.replace(/\/+$/,'');
  return Object.prototype.hasOwnProperty.call(routes,key)?key:null;
 }
 function setMeta(selector,value){var node=document.head.querySelector(selector);if(node)node.content=value;}
 function highlight(url,key){
  document.querySelectorAll('.nav a').forEach(function(a){var dest=new URL(a.href);var active=routeKey(dest)===key && (key!=='/'||dest.hash===((url.hash==='#important'||url.hash==='#support')?url.hash:''));if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 }
 function scrollToDestination(url,restore){
  if(typeof restore==='number'){window.scrollTo(0,restore);return;}
  if(url.hash){var target=document.getElementById(decodeURIComponent(url.hash.slice(1)));if(target){target.scrollIntoView({block:'start',behavior:'auto'});return;}}
  window.scrollTo({top:0,left:0,behavior:'auto'});
 }
 function render(url,key,restore){
  if(key!==current){
   var data=routes[key];content.innerHTML=data.html;current=key;
   document.title=data.title;setMeta('meta[name="description"]',data.description);var socialTitle=key==='/'?"Кубическая Партия Демократов":data.title,socialDescription=key==='/'?"Гражданская инициатива по созданию политической партии майнкрафтеров. Информация о проекте и его деятельности.":data.description;setMeta('meta[property="og:title"]',socialTitle);setMeta('meta[property="og:description"]',socialDescription);setMeta('meta[name="twitter:title"]',socialTitle);setMeta('meta[name="twitter:description"]',socialDescription);setMeta('meta[property="og:type"]',data.ogType);setMeta('meta[property="og:url"]',data.canonical);
   document.querySelector('link[rel="canonical"]').href=data.canonical;
   var ld=document.querySelector('script[type="application/ld+json"]');if(ld)ld.textContent=data.jsonld;
   if(window.initKpdRegions)window.initKpdRegions();
  }
  highlight(url,key);
  var menu=document.querySelector('.mobile-menu');if(menu)menu.removeAttribute('open');
  var title=content.querySelector('h1');if(title){title.setAttribute('tabindex','-1');try{title.focus({preventScroll:true});}catch(e){title.focus();}}
  scrollToDestination(url,restore);
 }
 try{history.scrollRestoration='manual';history.replaceState({kpd:true,y:window.scrollY},'',current+location.search+location.hash);}catch(e){return;}
 var scrollTimer;
 window.addEventListener('scroll',function(){clearTimeout(scrollTimer);scrollTimer=setTimeout(function(){try{history.replaceState({kpd:true,y:window.scrollY},'',location.href);}catch(e){}},120);},{passive:true});
 document.addEventListener('click',function(e){
  if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  var a=e.target.closest('a[href]');if(!a||a.hasAttribute('download')||(a.target&&a.target!=='_self')||a.getAttribute('href').charAt(0)==='#')return;
  var url=new URL(a.href,location.href),key=routeKey(url);if(!key)return;
  url.pathname=key;
  try{clearTimeout(scrollTimer);history.replaceState({kpd:true,y:window.scrollY},'',location.href);if(url.href!==location.href)history.pushState({kpd:true,y:0},'',url.href);}catch(err){return;}
  e.preventDefault();render(url,key);
 });
 window.addEventListener('popstate',function(e){clearTimeout(scrollTimer);var url=new URL(location.href),key=routeKey(url);if(key)render(url,key,e.state&&typeof e.state.y==='number'?e.state.y:undefined);else location.reload();});
 highlight(new URL(location.href),current);
})();
