(function(){
 var T=[
  ['/','Home','<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>'],
  ['/virgin-voyages','Virgin','<path d="M3 17c2 2 4 2 6 0s4-2 6 0 4 2 6 0"/><path d="M5 14l1-5h12l1 5"/><path d="M12 9V4l4 2"/>'],
  ['/virgin-voyages-deck-plans','Deck Plans','<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M12 3v18"/>'],
  ['/bar-tab-calculator','Bar Tab','<path d="M6 3h12l-1 7a5 5 0 01-10 0z"/><path d="M12 15v6M8 21h8"/>'],
  ['https://secure.foratravel.com/intake/at-ease-travel-co-llc/A9cLq7FbVk','Plan with Derek','<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',1]
 ];
 function build(){
  if(document.getElementById('ae-app-tabs'))return;
  var p=(location.pathname.replace(/\/+$/,'')||'/'),n=document.createElement('nav');
  n.id='ae-app-tabs';n.setAttribute('aria-label','App');
  T.forEach(function(t){var a=document.createElement('a');a.href=t[0];
   if(t[3]){a.className='ae-cta';a.target='_blank';a.rel='noopener'}
   else if(p===t[0])a.setAttribute('aria-current','page');
   a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+t[2]+'</svg><span>'+t[1]+'</span>';n.appendChild(a)});
  document.body.appendChild(n);
 }
 if(document.body)build();else document.addEventListener('DOMContentLoaded',build);
 if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(function(){});
})();
