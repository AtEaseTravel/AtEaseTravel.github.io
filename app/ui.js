(function(){
var K='aeApp.v1',S;try{S=JSON.parse(localStorage.getItem(K)||'{}')}catch(_){S={}}
S.trip=S.trip||null;S.cabins=S.cabins||[];S.log=S.log||[];S.done=S.done||{};
function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(_){}}
var SHIPS={scarlet:'Scarlet Lady',valiant:'Valiant Lady',resilient:'Resilient Lady',brilliant:'Brilliant Lady'};
function days(d){var t=new Date(d+'T12:00:00'),n=new Date();n.setHours(12,0,0,0);return Math.round((t-n)/864e5)}
function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fmt(d){try{return new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}catch(_){return d}}
function dp(ship,cabin){return '/virgin-voyages-deck-plans?ship='+ship+(cabin?'&cabin='+encodeURIComponent(cabin):'')+'#aedp-find'}
window.AE={S:S,save:save,SHIPS:SHIPS,days:days,esc:esc,fmt:fmt,dp:dp,
 open:function(id){var e=document.getElementById(id);e.classList.add('on');var f=e.querySelector('input,select');if(f&&id==='sh-trip'&&S.trip){e.querySelector('[name=ship]').value=S.trip.ship;e.querySelector('[name=date]').value=S.trip.date;e.querySelector('[name=cabin]').value=S.trip.cabin||''}},
 close:function(id){document.getElementById(id).classList.remove('on')},
 share:function(){var t=S.trip;if(!t)return;var n=days(t.date),txt=n>0?n+' days until '+SHIPS[t.ship]+'.':SHIPS[t.ship]+' sails '+fmt(t.date)+'.';
  if(navigator.share)navigator.share({title:'At Ease Travel Co.',text:txt,url:location.origin+'/app/'}).catch(function(){});else{try{navigator.clipboard.writeText(txt)}catch(_){}}}
};
document.addEventListener('click',function(e){var s=e.target.closest('.sheet');if(s&&e.target===s)s.classList.remove('on')});
document.querySelectorAll('[data-greet]').forEach(function(el){var h=new Date().getHours();el.textContent=h<12?'Good morning':h<17?'Good afternoon':'Good evening'});
})();
