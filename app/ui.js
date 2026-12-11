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
 open:function(id){setTimeout(function(){document.dispatchEvent(new Event('ae-open'))},0);var e=document.getElementById(id);e.classList.add('on');var f=e.querySelector('input,select');if(f&&id==='sh-trip'&&S.trip){e.querySelector('[name=ship]').value=S.trip.ship;e.querySelector('[name=date]').value=S.trip.date;e.querySelector('[name=cabin]').value=S.trip.cabin||''}},
 close:function(id){document.getElementById(id).classList.remove('on')},
 share:function(){var t=S.trip;if(!t)return;var n=days(t.date),txt=n>0?n+' days until '+SHIPS[t.ship]+'.':SHIPS[t.ship]+' sails '+fmt(t.date)+'.';
  if(navigator.share)navigator.share({title:'At Ease Travel Co.',text:txt,url:location.origin+'/app/'}).catch(function(){});else{try{navigator.clipboard.writeText(txt)}catch(_){}}}
};
document.addEventListener('click',function(e){var s=e.target.closest('.sheet');if(s&&e.target===s)s.classList.remove('on')});
document.querySelectorAll('[data-greet]').forEach(function(el){var h=new Date().getHours();el.textContent=h<12?'Good morning':h<17?'Good afternoon':'Good evening'});
})();
(function(){
var DB=null;
var ROCK=['Early VIP boarding','RockStar Agents on call 24/7',"Richard’s Rooftop, the suite sundeck and bar",'Early booking for dining and Shore Things (dining opens 120 days before sailing on suite bookings made on or after Oct 7, 2025)','Curated in-room bar, first round on Virgin','No Ship Eats delivery fee','VIP area at The Beach Club at Bimini'];
var MEGA=['A dedicated Mega RockStar Agent','Bottomless in-room bar','Daily bar tab around the ship, reasonable limits apply','Daily Thermal Suite access','Private transfer or parking at embarkation, where available','Work from Sea Wi-Fi','Complimentary laundry'];
function tier(k){if(/^S(G|P|F|M)$/.test(k))return 'Mega RockStar';if(k[0]=='S')return 'RockStar';if(k[0]=='T')return 'Sea Terrace';if(k[0]=='V')return 'Sea View';return 'Insider'}
function photo(k){var m={IN:'IN',I1:'I1',I4:'I4',VW:'VW',V1:'V1',TX:'TX',SS:'SS',SB:'SB',SG:'SG',SM:'SM'};if(m[k])return '/app/img/cat-'+k+'.jpg';if(k[0]=='T')return '/app/img/cat-TR.jpg';if(/^SC/.test(k))return '/app/img/cat-SC.jpg';if(/^SA/.test(k))return '/app/img/cat-SA.jpg';return null}
AE.norm=function(s){return String(s||'').toUpperCase().replace(/[^0-9AZM]/g,'')};
AE.loadCabins=function(){if(!DB)DB=fetch('/app/cabins.json').then(function(r){return r.json()});return DB};
AE.lookup=function(ship,raw){return AE.loadCabins().then(function(d){var n=AE.norm(raw),S=d.ships[ship];if(!n||!S)return{n:n,hit:null,opts:[]};
 function mk(num){var k=S.c[num];if(!k)return null;var t=tier(k);return{num:num,k:k,name:d.cats[k]||k,tier:t,deck:+num.slice(0,-4),side:{A:'Port side (A)',Z:'Starboard side (Z)',M:'Inside (M)'}[num.slice(-1)]||'',notes:S.w[num]||[],photo:photo(k),perks:t=='RockStar'?ROCK:t=='Mega RockStar'?ROCK.concat(MEGA):null,mega:t=='Mega RockStar'}}
 var hit=mk(n);if(hit)return{n:n,hit:hit,opts:[]};
 var opts=/^\d+$/.test(n)?['A','Z','M'].map(function(x){return mk(n+x)}).filter(Boolean):[];return{n:n,hit:null,opts:opts}})};
AE.MEGA_N=MEGA.length;
})();
