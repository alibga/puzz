(function(){
'use strict';
function lsGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function lsSet(k,v){try{localStorage.setItem(k,v);}catch(e){}}
var yr=document.getElementById('yr'); if(yr) yr.textContent=new Date().getFullYear();
var tb=document.getElementById('themeBtn');
if(tb){
  var sync=function(){var d=document.documentElement.getAttribute('data-theme')==='dark';
    tb.setAttribute('aria-label',d?'Switch to day mode':'Switch to night mode');
    var l=document.getElementById('themeLbl'); if(l)l.textContent=d?'Day':'Night';
    var m=document.querySelector('meta[name="theme-color"]'); if(m)m.setAttribute('content',d?'#0d1117':'#f7f4ee');};
  tb.addEventListener('click',function(){var d=document.documentElement.getAttribute('data-theme')==='dark';
    var n=d?'light':'dark';document.documentElement.setAttribute('data-theme',n);lsSet('deadoku.theme',n);sync();});
  sync();
}
/* Daily card (link version for home + daily page). Keep in sync with dailyPick() in app.js:
   pool = Volume 1 cases 1..18, Volume 2 cases 101..120, Volume 3 (Luna) cases 201..220, golden-ratio step by UTC day. */
var el=document.getElementById('dailyCard');
if(el && el.dataset.daily==='link'){
  var pool=[],i; for(i=1;i<=18;i++)pool.push(i); for(i=1;i<=20;i++)pool.push(100+i); for(i=1;i<=20;i++)pool.push(200+i);
  var gcd=function(a,c){return c?gcd(c,a%c):a;};
  var N=pool.length,d=new Date(),day=Math.floor(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())/86400000);
  var step=Math.max(1,Math.round(N*0.618)); while(gcd(step,N)!==1)step++;
  var id=pool[(day*step+37)%N];
  var label=id>200?'Cat Case #'+(id-200):(id>100?'Xmas Case #'+(id-100):'Case #'+id);
  var href=id>200?'/play/?vol=3&case='+(id-200):(id>100?'/play/?vol=2&case='+(id-100):'/play/?case='+id);
  var raw=lsGet(id>200?'deadoku.l.'+(id-200):'deadoku.c.'+id),stat='Not played yet',done=false;
  if(raw){try{var o=JSON.parse(raw); if(o.s){done=true;stat='Solved ✓';} else if(o.t>0)stat='In progress';}catch(e){}}
  var ds=d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',timeZone:'UTC'});
  el.innerHTML='<div><span class="d-kick">Daily murder puzzle · '+ds+'</span><h2 id="daily-h">Today’s Case: '+label+'</h2>'+
    '<p>Everyone gets the same case today; a new one arrives at 00:00 UTC.</p>'+
    '<span class="d-stat'+(done?' done':'')+'">'+stat+'</span></div>'+
    '<a class="btn primary" href="'+href+'">'+(done?'Play again':'Play today’s case')+'</a>';
}
})();
