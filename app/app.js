(function(){
 var T=[
  ['/app/','Home','<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>'],
  ['/app/explore/','Explore','<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>'],
  ['/app/tools/','Tools','<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M12 3v18"/>'],
  ['/app/trip/','My Trip','<path d="M3 17c2 2 4 2 6 0s4-2 6 0 4 2 6 0"/><path d="M5 14l1-5h12l1 5"/><path d="M12 9V4l4 2"/>'],
  ['/app/derek/','Derek','<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>']
 ];
 var TOOLS=/^\/(virgin-voyages-(deck-plans|which-cabin|cost|upgrade-bid|quiz|deals|lock-it-in|cancellation-policy|travel-insurance|costco|dining-reservations|shore-things)|bar-tab-calculator|where-is-virgin-voyages-ship|which-virgin-voyages-ship|[a-z]+-lady-cabins)$/;
 var DEREK=/^\/(about|lgbtq|hotel-perks|cruises|adriatic|book-travel|virgin-voyages-military|virgin-voyages-group-cruise|sisters-at-sea-group)$/;
 var p=location.pathname.replace(/\/+$/,'')||'/',inApp=p.indexOf('/app')===0,de=document.documentElement;
 de.classList.add(inApp?'ae-shell':'ae-site');
 var cur=inApp?(p+'/'):(TOOLS.test(p)?'/app/tools/':DEREK.test(p)?'/app/derek/':'/app/explore/');
 function build(){
  if(document.getElementById('ae-app-tabs'))return;
  var n=document.createElement('nav');n.id='ae-app-tabs';n.setAttribute('aria-label','App');
  T.forEach(function(t){var a=document.createElement('a');a.href=t[0];if(cur===t[0])a.setAttribute('aria-current','page');
   a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+t[2]+'</svg><span>'+t[1]+'</span>';n.appendChild(a)});
  document.body.appendChild(n);
  if(!inApp){var t=document.createElement('div');t.id='ae-app-top';
   t.innerHTML='<button type="button" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>Back</button><a href="/app/"><img src="/app/img/logo.png" alt="At Ease Travel Co."></a>';
   t.querySelector('button').onclick=function(){if(history.length>1&&document.referrer&&document.referrer.indexOf(location.origin)===0)history.back();else location.href=cur};
   document.body.appendChild(t)}
 }
 if(document.body)build();else document.addEventListener('DOMContentLoaded',build);
 if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).then(function(g){g.update()}).catch(function(){});var _r=!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',function(){if(!_r){_r=1;location.reload()}});
})();
