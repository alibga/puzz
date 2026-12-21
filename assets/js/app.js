(function(){
'use strict';

/* ---------------------------------------------------------------- config */
var AMAZON_URL    = 'https://www.amazon.com/dp/B0HPDJ585H';   // <<< Volume 1 - put your real ASIN here
var AMAZON_URL_V2 = 'https://www.amazon.com/dp/B0HSCGCDNW';   // <<< Volume 2 - leave EMPTY to show "Coming soon"
var AMAZON_URL_V3 = 'https://www.amazon.com/dp/B0HTH9P8M8';   // <<< Volume 3 (Where is Luna?) - EMPTY = every Volume 3 order button shows "Coming soon". Paste the Amazon link here when the book is live.
var REVIEW_URL_V1 = 'https://www.amazon.com/review/create-review?asin=B0HPDJ585H'; // <<< Volume 1 - "Leave a review on Amazon" button
var REVIEW_URL_V2 = 'https://www.amazon.com/review/create-review?asin=B0HSCGCDNW'; // <<< Volume 2 - "Leave a review on Amazon" button
var REVIEW_URL_V3 = 'https://www.amazon.com/review/create-review?asin=B0HTH9P8M8'; // <<< Volume 3 (Where is Luna?) - "Leave a review on Amazon" button
var NAME_LIST  = ['Marcus','Elena','Walter','Daniel','Fiona','Antonio','Jake','Margaret','Kenji','Priya','Victor','Nora'];
function hue(i){return 'var(--s'+(i+1)+')';}
var KN = ['@0','@1','@2','@3','@4','@5','@6','@7'];
var LS_KEY = 'deadoku.case0.v1';
function keyFor(id){ return id === 0 ? LS_KEY : (id > V3BASE ? 'deadoku.l.' + (id - V3BASE) : 'deadoku.c.' + id); }

/* original generator data kept for flavour text */
const FLAVOR = { 'living room': ["Quiet evening, loud ending. The TV was still on.", "Nobody heard a thing, which is exactly what everyone in the house is saying.", "He was told not to sit on the good sofa. Nobody said anything about the floor.", "The rental deposit is the least of his problems.", "The host promised a night to remember. He will not be remembering it.", "Every guest brought a gift. One brought a motive.", "The movie was a thriller. The evening turned out to be a documentary.", "Someone turned the volume up, and nobody wants to say why.", "The armchair was empty. That was the first sign something was wrong.", "He came for the snacks and stayed for the investigation.", "The coffee was still warm, which is more than can be said for him.", "A cozy night in, now with extra suspects.", "Not even the cat saw it, and the cat sees everything.", "The party was dull until somebody made it unforgettable.", "Five stars for the hosting, zero stars for the guest list.", "It was a dark and stormy night, and the lights were definitely off.", "He said he would be right back. He was right there the whole time.", "The living room has lived better days.", "Somebody stole the spotlight, and the final scene.", "The doorbell rang once. The guest list had been complete for an hour.", "A very still audience for a very loud night.", "Everyone swears they were somewhere else. The floor disagrees.", "The neighbors reported noise, then complained about the quiet.", "House rules: shoes off, secrets in. Someone broke both.", "He was the life of the party. Past tense.", "No sign of a struggle, only of poor planning.", "The remote was missing, which upset everybody almost as much as the body.", "A perfectly good evening, ruined by a perfectly good alibi.", "The guests brought snacks. One of them brought a plan.", "Moral of the story: never doze off at your own party.", "Dessert was served. Justice is still on its way.", "He promised a quick visit. The visit was quick."],
  'dining room': ["Dinner was served at eight. The victim missed dessert, permanently.", "The soup went cold, and so did the guest of honor.", "Someone wanted the last slice of pie badly enough to commit murder.", "Everyone insists they were only passing through the dining room.", "The chef is innocent. The cutlery is under review.", "Seating plan: eight suspects, one empty chair, one very still guest.", "He asked for seconds. He got something else entirely.", "The tablecloth was spotless, which is the suspicious part.", "Grace was said, then a lot of people stopped saying anything.", "Dinner theater was not on the menu, but here we are.", "The main course was interrupted by a main event.", "Nobody touched the salad. Someone touched the victim.", "The wine was fine. The company was fatal.", "A formal dinner with an informal ending.", "He came to the table hungry for answers.", "The napkins were folded neatly, unlike the evening."],
  'study': ["He knew too much, and the study had far too many hiding places.", "A quiet study, a loud argument, and one very still detective.", "Every book on the shelf is innocent. The people are another matter.", "The last chapter he read ended with him.", "The desk lamp was still on. The detective was not.", "He closed the case. The case closed back.", "Too many secrets, not enough shelves.", "Silence is golden. This silence was merely suspicious.", "He finally found the missing page. It was not worth it.", "The manuscript is unpublished. So, for now, is the killer.", "Even the bookshelf is keeping quiet.", "A locked-room mystery, minus the lock.", "The armchair is empty, the desk is tidy, and the detective is not.", "He was close to the truth. Someone was closer to him.", "Nobody reads the fine print until it becomes a clue.", "Case notes everywhere, and now one more case."] };
const FLAVOR_BAG = {};   // each line is used once before any line repeats
function pickFlavor(house) { const k = house.rooms[house.victimRoom].name, src = FLAVOR[k] ? k : 'living room'; if (!FLAVOR_BAG[src] || !FLAVOR_BAG[src].length) FLAVOR_BAG[src] = shuffle(FLAVOR[src].slice()); return FLAVOR_BAG[src].pop(); }

/* ---------- pages ---------- */

const DETECTIVE_MEMOS = [
 "They say you never forget your first crime scene. Personally, I just try not to step on the clues. Watch your shoes, rookie.",
 "The coffee was still lukewarm on the desk. Murderers always seem to interrupt the most important moments of the day.",
 "Eight suspects, eight alibis, and not a single shred of shame among them. Let the logic do the interrogating.",
 "Rule number one of homicide: whoever looks the most innocent usually spent all afternoon rehearsing their face in the mirror.",
 "Footprints on the rug, muddy boots by the door, and an empty teapot. Trust the grid, rookie; people lie, floor plans don't.",
 "The grandfather clock stopped right at the strike of eight. Looks like someone’s time ran out a little early.",
 "A locked room is only an impossible puzzle until you remember that people do very stupid things in very tight spaces.",
 "I asked the suspects where they were standing. Half of them pointed at each other, and the other half stared at the floor.",
 "Never trust someone who claims they were 'just watering the fern' at two in the morning. Check the grid.",
 "The victim's diary was left wide open on page forty-two. Too bad it ended mid-sentence with an exclamation mark.",
 "Every suspect swears they heard nothing. Funny how eight pairs of ears go deaf the second the revolver fires.",
 "A good detective looks for fingerprints; a great detective looks for the one person whose story doesn't fit on the map.",
 "The cat knocked over a vase in the hallway. It’s the only reliable witness in this whole godforsaken house.",
 "Someone had time to tidy up the sofa cushions before the police arrived. Murder is messy, but guilt has neat habits.",
 "The tea was Earl Grey. The poison, however, was definitely homemade. Pay attention to who was hovering near the kettle.",
 "I’ve seen guilty faces before, but this parlor looks like a police lineup of nervous church choir singers.",
 "Don't let their tidy little alibis fool you. Look at the corners, count the paces, and corner the rat.",
 "The victim was writing a will. Clearly, someone in this family took the draft a bit too personally.",
 "It’s always the quiet ones standing in the shadows. Find the square nobody wanted to mention, and you’ll find blood.",
 "A rainy Tuesday night and an unexpected inheritance. If that’s not an invitation for murder, I don't know what is.",
 "Two glasses on the counter, but only one coat left on the rack. Someone left in a very sudden hurry.",
 "They told me the lights went out for only ten seconds. Ten seconds is nine seconds too long in a room full of heirs.",
 "I’ve spent twenty years on the force, and I’ve never seen a corpse look as surprised as this one. Solve it quick.",
 "The victim kept a locked drawer in the desk. The key was found in a pocket that didn't belong to him.",
 "The killer thinks they're playing chess with us. Fortunately for us, they only know how to play checkers.",
 "An open window on a freezing night? Either our murderer likes fresh air, or they wanted us looking outside.",
 "A broken pearl necklace rolled across three different rooms. Trace the trail and see who was trying to run.",
 "They claim it was an accident. People don't accidentally fall onto a fire poker twice in a row.",
 "The victim was despised by all eight of them. The real mystery is why they waited until tonight to do it.",
 "Look closely at the bathroom tiles. Wet socks leave very distinct tracks when someone is sneaking in the dark.",
 "The phonograph was still spinning at the end of the record. Static in the air, murder on the floor.",
 "Someone’s story has a gaping hole right in the center of the dining room. Fill in the blank and make the collar.",
 "The victim’s glasses were crushed on the floor. That means our killer was standing uncomfortably close.",
 "There’s mud on the welcome mat, but every pair of shoes in the closet is polished dry. Somebody is barefoot and nervous.",
 "A half-smoked cigar in an ashtray. Nobody in the house smokes, which means our killer brought their own vices.",
 "Check the line of sight from the bedroom door. You can’t claim you didn't see anything with a view like that.",
 "The victim had three enemies, five jealous cousins, and one very suspicious butler. Pick your favorite puzzle.",
 "I hate cases with too many antique bookshelves. Dust always settles everywhere except where the killer hid the knife.",
 "Someone rearranged the chairs around the dining table. Murderers are terrible interior decorators.",
 "The dog didn't bark once all evening. Our killer wasn't a prowler; they were invited in for dinner.",
 "The scent of cheap cologne still lingers in the hallway. Let’s see whose collar smells like lavender and panic.",
 "The victim had one hand buried deep in their jacket pocket, gripping a torn receipt. Follow the paper trail.",
 "Eight polite smiles in the drawing room. One of them has murder under their fingernails. Start deducing.",
 "The fireplace was roaring, but the victim’s coffee was stone cold. Check the timelines, detective.",
 "The suspect claimed they were reading by the window. Too bad the curtains were drawn tight and pinned shut.",
 "A torn piece of fabric caught on the wardrobe hinge. Check the suspect portraits and see who's missing a button.",
 "The victim took their secrets to the grave, but luckily for us, the furniture stayed right where it belongs.",
 "Someone stepped around the bloodstain with remarkable precision. That’s not shock; that’s someone minding their shoes.",
 "A chess game sat unfinished in the corner: white queen takes black king. Life imitates parlor games.",
 "Never ask a suspect what they saw; ask them where their feet were planted when the screaming started.",
 "The pantry door was locked from the inside. Either we have a ghost on our hands, or someone is lying about their keys.",
 "The victim’s pocket watch had a dent exactly matching the bronze candlestick. Connect the dots.",
 "Everyone had a motive, but only one person had the geometry in their favor. Let the grid speak.",
 "The maid said she dropped a teacup in shock. I think she dropped it to cover the sound of footsteps.",
 "Someone tried to mop the kitchen floor in a hurry. You can still smell the bleach behind the stove.",
 "A draft came through the keyhole, carrying the smell of cordite. Someone was lurking in the adjoining room.",
 "The victim died with a pen in hand. They were halfway through signing away the family fortune.",
 "Look for the person who answered my questions too quickly. Innocent people hesitate; killers have an itinerary.",
 "A solitary muddy footprint by the bookshelf. One step is all it takes to ruin a perfectly planned crime.",
 "The final bell has rung, the doors are barred, and the suspect list is closed. Find the killer before dawn, detective."
];


/* Case #0: a fixed, hand-picked case (generated by the engine, stored as data so it is identical for everyone) */
var CASE0 = {"house":0,"victim":{"r":7,"c":7,"tr":7,"tc":8,"hor":true},"pos":[[6,0],[5,4],[4,1],[8,5],[3,8],[0,2],[1,3],[2,6]],"keys":["@0 was directly south of the bedroom fern.","@1 was in column E.","@2 was directly north of the round dining table.","@3 was directly east of the monstera.","@4 was directly north of the victim.","@5 was immediately west of the wardrobe.","@6 was in the same row as the fridge.","@7 was somewhere northwest of @4.","@1 was somewhere northeast of @0."]};
var CASE0_NAMES = ['Marcus','Elena','Kenji','Walter','Fiona','Antonio','Margaret','Priya'];
var CASE0_FLAVOR = 'Quiet evening, loud ending. The TV was still on.';
var CASE0_MEMO = DETECTIVE_MEMOS[0];

/* ---------------------------------------------------------------- art sizes (images live in CSS) */
var ART = {"bed2g":{"ar":1.01},"bed2b":{"ar":0.913},"bed1":{"ar":0.547},"tub":{"ar":1.78},"toilet":{"ar":0.613},"vanity":{"ar":1.097},"counter":{"ar":1.596},"fridge":{"ar":0.679},"washer":{"ar":0.917},"tableR":{"ar":1.003},"tableS":{"ar":1.223},"sideboard":{"ar":1.392},"shelfA":{"ar":1.066},"shelfB":{"ar":1.168},"shelfC":{"ar":0.986},"monstera":{"ar":0.98},"monstera2":{"ar":0.924},"fern":{"ar":1.14},"chairRed":{"ar":1.035},"chairYel":{"ar":0.976},"chairOra":{"ar":1.08},"coffeeA":{"ar":1.038},"coffeeC":{"ar":0.973},"tv":{"ar":1.659},"fire":{"ar":1.232},"fire2":{"ar":1.033},"wardrobe":{"ar":1.147},"wardrobe2":{"ar":0.874},"desk":{"ar":1.236},"rugP":{"ar":1.504},"rugR":{"ar":1.088},"stove":{"ar":0.852},"victim":{"ar":0.662}};

/* ---------------------------------------------------------------- tiny helpers */
function $(id){return document.getElementById(id);}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function fmt(sec){var m=Math.floor(sec/60),s=sec%60;return (m<10?'0':'')+m+':'+(s<10?'0':'')+s;}
function cellName(r,c){return COLS[c]+(r+1);}
function bind(t){ return t.replace(/ of the /g,' of\u00a0the ').replace(/(\S+) (\S+)$/,'$1\u00a0$2'); }
function lsGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function lsSet(k,v){try{localStorage.setItem(k,v);}catch(e){}}
function ready(fn){if(document.readyState!=='loading')fn();else document.addEventListener('DOMContentLoaded',fn);}
var toastT=0;
function toast(msg){var t=$('toast');if(!t)return;t.textContent=msg;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('on');},2600);}

/* ---------------------------------------------------------------- map drawing (from the book generator, screen-sized) */
var PAD = 8, ROOMFS = 12, ROOMMAX = null;
var FF_CANVAS = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
var _mctx = document.createElement('canvas').getContext('2d');
function labelWidth(txt, fs){ _mctx.font = '700 ' + fs + 'px ' + FF_CANVAS; var u = txt.toUpperCase(); return _mctx.measureText(u).width + 0.3*u.length + 1; }
var FLOOR_TEX = { 'f-wood':1, 'f-wood2':1, 'f-tile':.5, 'f-check':.5, 'f-carpet':1 };
function box(cls, x, y, w, hh, extra){
  var d = document.createElement('div'); d.className = cls;
  d.style.cssText = 'left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+hh+'px;' + (extra||''); return d;
}
function labelPlan(house, victim, CELL) {
  const fs = ROOMFS, th = fs*1.25, T = Math.max(2, Math.round(CELL*0.075)), S = CELL*N, H2 = T/2, out = []; ROOMMAX = ROOMMAX || {};
  const walls = [[-1000,-1000,H2,S+1000],[S-H2,-1000,S+1000,S+1000],[-1000,-1000,S+1000,H2],[-1000,S-H2,S+1000,S+1000]];
  house.rooms.forEach((rm, id) => {
    let result = null;
    const cands = []; for (let f = ROOMFS; f >= Math.min(ROOMFS, 8) - 1e-9; f -= 0.5) { cands.push([f,1]); if (/ /.test(rm.name)) cands.push([f,2]); }
    for (const [f, nl] of cands) { const fs = f, th = fs*1.25*nl;   // try one line, then two lines, then a smaller font, until the label fits the room with real clearance
    const lines = nl === 2 ? rm.name.split(' ') : [rm.name]; const tw = Math.max(...lines.map(w => labelWidth(w, fs))) + 3; let minC=N,maxC=-1,minR=N,maxR=-1; const hard = [], soft = [], vict = [];
    for (let r=0;r<N;r++) for (let c=0;c<N;c++) { const rect = [c*CELL, r*CELL, (c+1)*CELL, (r+1)*CELL];
      if (ROOM[r][c] === id) { minC=Math.min(minC,c); maxC=Math.max(maxC,c); minR=Math.min(minR,r); maxR=Math.max(maxR,r); if (BLOCKED[r][c]) hard.push(rect); }
      else hard.push([rect[0]-H2, rect[1]-H2, rect[2]+H2, rect[3]+H2]); }
    [[victim.c,victim.r],[victim.tc,victim.tr]].forEach(([c,r]) => { if (ROOM[r] && ROOM[r][c] === id) vict.push([c*CELL, r*CELL, (c+1)*CELL, (r+1)*CELL]); });
    (house.rugs||[]).forEach(g => { const [c0,r0,w,hh]=g.cells; if (ROOM[r0][c0] === id) soft.push([c0*CELL, r0*CELL, (c0+w)*CELL, (r0+hh)*CELL]); });
    const clr = (x,y,list) => { let m = 1e9; for (const o of list) { const d = Math.hypot(Math.max(o[0]-(x+tw), x-o[2], 0), Math.max(o[1]-(y+th), y-o[3], 0)); if (d < m) { m = d; if (m <= 0) return 0; } } return m; };
    const search = list => { let best = null;
      for (let y = minR*CELL; y <= (maxR+1)*CELL - th; y += 2) for (let x = minC*CELL; x <= (maxC+1)*CELL - tw; x += 2) { const m = Math.min(clr(x,y,list), PAD*1.5);
        if (!best || m > best.m + 0.01 || (Math.abs(m-best.m) <= 0.01 && (y < best.y - 0.5 || (Math.abs(y-best.y) <= 0.5 && x < best.x)))) best = { x, y, m }; }
      return best; };
    const key = house.id+'|'+id+'|'+CELL+'|'+fs+'|'+FF_CANVAS; if (ROOMMAX[key] === undefined) { const b0 = search(hard.concat(walls)); ROOMMAX[key] = b0 ? b0.m : 0; }
    const need = Math.max(0, Math.min(PAD, ROOMMAX[key] - 1.5));
    let best = search(hard.concat(walls, vict, soft)); if (!best || best.m < PAD) { const b2 = search(hard.concat(walls, vict)); if (b2 && (!best || b2.m > best.m)) best = b2; }
    if (best && (!result || best.m > result.m + 0.01)) result = { name: rm.name, lines, x: best.x, y: best.y + (th-fs*nl)/2, m: best.m, need, fs, tw, nl };
    if (result && result.m >= Math.min(PAD, 8)) break; }
    if (result) out.push(result);
  });
  // one label size for the whole plan (the smallest that any room needs, the room text stays inside every room): consistent text, always inside its room
  if (out.length > 1) { const uf = Math.min(...out.map(L => L.fs || ROOMFS));
    out.forEach(L => { const f0 = L.fs || ROOMFS; if (f0 <= uf) return; const ntw = Math.max(...L.lines.map(w => labelWidth(w, uf))) + 3; L.x += (L.tw - ntw)/2; L.y += (f0 - uf) * (L.nl || 1) / 2; L.fs = uf; }); }
  return out;
}

var LP_CACHE = {};
function drawMap(el, house, victim, CELL){
  el.innerHTML = ''; el.style.width = el.style.height = (CELL*N) + 'px';
  if (house.img){ el.style.backgroundImage = 'url("'+house.img+'")'; el.style.backgroundSize = '100% 100%'; return; }
  el.style.backgroundImage = '';
  var T = Math.max(2, Math.round(CELL*0.075)), W = N*CELL, r, c;
  for (r=0;r<N;r++) for (c=0;c<N;c++){
    var fl = house.rooms[ROOM[r][c]].floor, sz = CELL*FLOOR_TEX[fl];
    el.appendChild(box('cell '+fl, c*CELL, r*CELL, CELL, CELL, 'background-size:'+sz+'px '+sz+'px;'));
  }
  (house.rugs||[]).forEach(function(g){ var a=g.cells; el.appendChild(box('art art-'+g.art, a[0]*CELL, a[1]*CELL, a[2]*CELL, a[3]*CELL)); });
  for (r=0;r<=N;r++) for (c=0;c<N;c++){
    var outer = r===0 || r===N, a = r>0 ? ROOM[r-1][c] : -1, b = r<N ? ROOM[r][c] : -1;
    if (!outer && a===b) continue;
    var y = r===0 ? 0 : r===N ? W-T : r*CELL - T/2, x0 = Math.max(0, c*CELL - T/2), x1 = Math.min(W, (c+1)*CELL + T/2);
    if (!outer && doorBetween(house, c,r-1,c,r)) { el.appendChild(box('door', c*CELL+CELL*0.1, r*CELL-T*0.4, CELL*0.8, T*0.8)); continue; }
    el.appendChild(box('wall', x0, y, x1-x0, T));
  }
  for (c=0;c<=N;c++) for (r=0;r<N;r++){
    var outer2 = c===0 || c===N, a2 = c>0 ? ROOM[r][c-1] : -1, b2 = c<N ? ROOM[r][c] : -1;
    if (!outer2 && a2===b2) continue;
    var x = c===0 ? 0 : c===N ? W-T : c*CELL - T/2, y0 = Math.max(0, r*CELL - T/2), y1 = Math.min(W, (r+1)*CELL + T/2);
    if (!outer2 && doorBetween(house, c-1,r,c,r)) { el.appendChild(box('door', c*CELL-T*0.4, r*CELL+CELL*0.1, T*0.8, CELL*0.8)); continue; }
    el.appendChild(box('wall', x, y0, T, y1-y0));
  }
  house.furn.forEach(function(f){
    var a=f.cells, ar = ART[f.art].ar, fa = a[2]/a[3], fill = Math.max(fa/ar, ar/fa) <= 1.4;
    el.appendChild(box('art' + (fill ? '' : ' fit') + ' art-'+f.art, a[0]*CELL, a[1]*CELL, a[2]*CELL, a[3]*CELL));
  });
  var vx = victim.c*CELL, vy = victim.r*CELL;
  el.appendChild(victim.hor ? box('victim art-victim', vx+CELL*0.5, vy-CELL*0.5, CELL, 2*CELL, 'transform:rotate(-90deg);') : box('victim art-victim', vx, vy, CELL, 2*CELL));
  var key = house.id+'|'+CELL;
  var plan = LP_CACHE[key] || (LP_CACHE[key] = labelPlan(house, victim, CELL));
  plan.forEach(function(L){ var t = box('room-label', L.x, L.y, 0, 0, 'font-size:'+(L.fs||ROOMFS)+'px;width:auto;height:auto;'); t.innerHTML = (L.lines || [L.name]).join('<br>'); el.appendChild(t); });
}

/* ---------------------------------------------------------------- state */
var S = null;            // current case + player state
var cells = [];          // 81 grid cell elements
var mapCell = 0;         // current map CELL px
var caseCounter = 0;
var timerId = 0;

function isBlocked(r,c){
  if (BLOCKED[r][c]) return true;
  var v = S.victim; return (r===v.r && c===v.c) || (r===v.tr && c===v.tc);
}
function blankGrid(){ return Array.apply(null,Array(9)).map(function(){return Array(9).fill(0);}); }
function activateHouse(cs){
  setHouse(HOUSES[cs.house]);
  var v = cs.victim; VL = { name:'victim', victim:true, cells: v.hor ? [v.c,v.r,2,1] : [v.c,v.r,1,2] };
}

/* rebuild clue objects (with their checking functions) from a stored snapshot */
function caseFromSnapshot(snap, names, id, flavor, memo){
  setHouse(HOUSES[snap.house]);
  var v = snap.victim; VL = { name:'victim', victim:true, cells: v.hor ? [v.c,v.r,2,1] : [v.c,v.r,1,2] };
  var pool = [], i, j;
  for (i=0;i<8;i++) pool = pool.concat(unaryClues(i, snap.pos[i]));
  for (i=0;i<8;i++) for (j=0;j<8;j++) if (i!==j) pool = pool.concat(binaryClues(i,j,snap.pos[i],snap.pos[j]));
  var clues = snap.keys.map(function(k){ return pool.filter(function(c){ return c.text(KN)===k; })[0]; });
  if (clues.some(function(c){return !c;})) throw new Error('Case data does not match engine');
  return finishCase({house:snap.house, victim:v, pos:snap.pos, clues:clues}, names, id, flavor, memo);
}
function finishCase(cs, names, id, flavor, memo){
  cs.names = names; cs.id = id; cs.flavor = flavor; cs.memo = memo;
  cs.killer = cs.pos.findIndex(function(p){ return ROOM[p[0]][p[1]] === LIVING; });
  return cs;
}
function randomCase(){
  var tries = 0, cs = null, hi;
  do {
    hi = Math.floor(Math.random()*V1_COUNT);
    if (S && V1_COUNT > 1 && hi === S.house && tries < 3) { tries++; continue; }
    setHouse(HOUSES[hi]);
    for (var t=0; t<30 && !cs; t++) cs = buildCase();
    tries++;
  } while (!cs && tries < 12);
  if (!cs) return null;
  cs.house = hi;
  caseCounter++;
  return finishCase(cs, shuffle(NAME_LIST).slice(0,8), caseCounter, pickFlavor(HOUSES[hi]), DETECTIVE_MEMOS[rnd(DETECTIVE_MEMOS.length)]);
}

/* ---------------------------------------------------------------- start a case */
function startCase(cs, opts){
  opts = opts || {};
  var faces = S ? S.faces : (lsGet('deadoku.faces2') !== null ? lsGet('deadoku.faces2')==='1' : true);
  var vl = S ? S.vlines : false;
  S = Object.assign(cs, {
    grid: blankGrid(), notes: blankGrid(), crossed: new Set(), hinted: new Set(), sel: null, pencil: false, armed: 0,
    faces: faces, vlines: vl, elapsed: 0, hints: 0, undo: [], solved: false, report: null, errCells: new Set(), warnCells: new Set(), clueErr: new Set()
  });
  activateHouse(S);
  if (opts.restore) restore();
  renderCaseUI();
  startTimer();
}
function renderCaseUI(){
  var house = HOUSES[S.house];
  $('caseTitle').textContent = (S.id > V2BASE ? 'XMAS CASE #' + (S.id - V2BASE) : 'CASE #' + S.id) + ' \u00b7 ' + (S.id === 0 ? 'WARM-UP' : LEVELS[levelOf(S.id)].n.toUpperCase());
  $('caseFlavor').textContent = S.flavor;
  $('memo').textContent = '“' + S.memo + '”';
  buildKeypad(); buildSuspects(); buildGrid(); buildRoomKey(house);
  $('btnPencil').setAttribute('aria-pressed', S.pencil);
  $('btnFaces').setAttribute('aria-pressed', S.faces);
  $('btnVlines').setAttribute('aria-pressed', S.vlines);
  $('pboard').classList.toggle('vlines', S.vlines);
  hideReport();
  renderMap(true);
  paintAll();
  $('timer').textContent = fmt(S.elapsed);
}

/* ---------------------------------------------------------------- suspects list + keypad */
function buildSuspects(){
  var ul = $('slist'), h = '';
  for (var i=0;i<8;i++){
    var mine = S.clues.filter(function(c){return c.i===i;});
    h += '<li><button type="button" class="scard" data-i="'+i+'" aria-pressed="false" style="--h:'+hue(i)+'">' +
      '<span class="pt av-'+S.names[i]+'" role="img" aria-label="Portrait of '+S.names[i]+'"><b>'+(i+1)+'</b></span>' +
      '<span><span class="nm">'+esc(S.names[i])+'</span>' + (S.roles ? '<span class="role">'+esc(S.roles[i])+'</span>' : '') +
      mine.map(function(c,ci){return '<span class="cl" data-c="'+S.clues.indexOf(c)+'">'+esc(bind(c.text(S.names)))+'</span>';}).join('') + '</span>' +
      '<span class="tag">tap to place</span>' +
      '<svg class="scratch" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M3 22 L97 12"/><path d="M3 50 L97 40"/><path d="M3 78 L97 66"/><path d="M3 92 L97 82"/></svg>' +
      '</button></li>';
  }
  ul.innerHTML = h;
}
function buildKeypad(){
  var h = '';
  for (var i=0;i<8;i++) h += '<button type="button" class="key" data-k="'+(i+1)+'" style="--h:'+hue(i)+'" aria-label="Suspect '+(i+1)+', '+esc(S.names[i])+'"><span class="kf av-'+S.names[i]+'"></span><b>'+(i+1)+'</b><small>'+esc(S.names[i])+'</small></button>';
  h += '<button type="button" class="key erase" data-k="0" aria-label="Clear square"><b>&#9003;</b><small>Clear</small></button>';
  $('keypad').innerHTML = h;
}
function buildRoomKey(house){
  var vr = house.victimRoom;
  $('roomKey').innerHTML = house.rooms.map(function(rm,id){
    return '<span class="'+(id===vr?'crime':'')+'"><i style="background:var('+(id===vr?'--rmv':'--rm'+(id%7))+')"></i>'+esc(rm.name)+(id===vr?' (crime scene)':'')+'</span>';
  }).join('');
  $('killInfo').innerHTML = 'The killer is the only suspect in the <b>'+esc(house.rooms[vr].name)+'</b>';
}

/* ---------------------------------------------------------------- deduction grid */
function buildGrid(){
  var house = HOUSES[S.house], b = $('pboard'), h = '', r, c;
  cells = [];
  for (r=0;r<N;r++) for (c=0;c<N;c++){
    var id = ROOM[r][c], cls = 'pc rm'+(id%7), blocked = isBlocked(r,c), v = S.victim;
    if (id === LIVING) cls += ' vroom';
    if (c<8 && ROOM[r][c+1] !== id){ if (doorBetween(house,c,r,c+1,r)) cls += ' dr'; else cls += ' wr'; }
    if (r<8 && ROOM[r+1][c] !== id){ if (doorBetween(house,c,r,c,r+1)) cls += ' db'; else cls += ' wb'; }
    if (r===v.r || c===v.c) cls += ' vl';
    if (blocked) cls += ' blk';
    var isHead = (r===v.r && c===v.c), isTail = (r===v.tr && c===v.tc);
    if (isHead || isTail) cls += ' vic';
    h += '<div class="'+cls+'" role="gridcell" data-r="'+r+'" data-c="'+c+'" tabindex="-1">'+(isHead?'<svg class="vicon" aria-hidden="true"><use href="#i-victim"/></svg>':'')+'</div>';
  }
  b.innerHTML = h;
  cells = Array.prototype.slice.call(b.children);
  cells.forEach(function(el){ el.base = el.className; });
  var cols = '', rows = '';
  for (var i=0;i<9;i++){ cols += '<span>'+COLS[i]+'</span>'; rows += '<span>'+(i+1)+'</span>'; }
  $('ghCols').innerHTML = cols; $('ghRows').innerHTML = rows;
}
function cellLabel(r,c){
  var v = S.grid[r][c], rm = HOUSES[S.house].rooms[ROOM[r][c]].name, s = cellName(r,c)+', '+rm;
  if (isBlocked(r,c)) return s + ', taken';
  if (v) return s + ', suspect '+v+' '+S.names[v-1];
  return s + ', empty';
}
var curElim = new Set();
function elim(skipK){
  var out = new Set(), r, c, i, v;
  for (r=0;r<9;r++) for (c=0;c<9;c++){
    v = S.grid[r][c]; if (!v || v === skipK) continue;
    for (i=0;i<9;i++){ if (i!==c) out.add(r*9+i); if (i!==r) out.add(i*9+c); }
  }
  return out;
}
function paintCell(r,c){
  var el = cells[r*9+c], v = S.grid[r][c], m = S.notes[r][c], sel = S.sel, cls = el.base, html = null, k;
  if (!isBlocked(r,c)){
    if (v){
      html = S.faces
        ? '<span class="tok f" style="--h:'+hue(v-1)+'"><i class="face av-'+S.names[v-1]+'"></i><b>'+v+'</b></span>'
        : '<span class="tok" style="--h:'+hue(v-1)+'"><b>'+v+'</b></span>';
    } else if (m){
      html = '<span class="nt">';
      for (k=1;k<=9;k++) html += (k<=8 && (m>>(k-1)&1)) ? '<i style="color:'+hue(k-1)+'">'+k+'</i>' : '<i></i>';
      html += '</span>';
    } else html = '';
    if (el._h !== html){ el.innerHTML = html; el._h = html; }
    if (S.hinted.has(r*9+c) && v) cls += ' hinted';
  }
  if (sel){
    if (sel.r===r && sel.c===c) cls += ' sel';
    else if (sel.r===r || sel.c===c) cls += ' peer';
    var sv = S.grid[sel.r][sel.c];
    if (sv && v===sv && !(sel.r===r && sel.c===c)) cls += ' same';
  }
  if (curElim.has(r*9+c) && !v && !isBlocked(r,c)) cls += ' xout';
  if (S.errCells.has(r*9+c)) cls += ' err';
  else if (S.warnCells.has(r*9+c)) cls += ' warn';
  if (el.className !== cls) el.className = cls;
  el.setAttribute('aria-label', cellLabel(r,c));
  el.setAttribute('aria-selected', !!(sel && sel.r===r && sel.c===c));
  el.tabIndex = (sel ? (sel.r===r && sel.c===c) : (r===0 && c===0)) ? 0 : -1;
}
function paintAll(){
  curElim = elim(S.armed || 0);
  for (var r=0;r<9;r++) for (var c=0;c<9;c++) paintCell(r,c);
  var placed = {}, p = 0, k, rr, cc;
  for (rr=0;rr<9;rr++) for (cc=0;cc<9;cc++) if (S.grid[rr][cc]) placed[S.grid[rr][cc]] = (placed[S.grid[rr][cc]]||0)+1;
  for (k=1;k<=8;k++) if (placed[k]) p++;
  $('placed').textContent = p+'/8';
  var where = {};
  for (rr=0;rr<9;rr++) for (cc=0;cc<9;cc++) if (S.grid[rr][cc] && !where[S.grid[rr][cc]]) where[S.grid[rr][cc]] = cellName(rr,cc);
  Array.prototype.forEach.call($('keypad').querySelectorAll('.key'), function(el){
    var n = +el.dataset.k; el.classList.toggle('done', n>0 && !!placed[n]); el.classList.toggle('armed', n>0 && S.armed===n);
  });
  Array.prototype.forEach.call($('slist').querySelectorAll('.scard'), function(el){
    var i = +el.dataset.i, isPlaced = !!placed[i+1], man = false, out = isPlaced;
    el.classList.toggle('out', out); el.classList.toggle('placed', isPlaced); el.classList.toggle('armed', S.armed === i+1); el.setAttribute('aria-pressed', out);
    var tg = el.querySelector('.tag'); if (tg) tg.textContent = isPlaced ? 'placed \u00b7 '+where[i+1] : (S.armed === i+1 ? 'tap a square' : 'tap to place');
    el.classList.toggle('cerr', S.clueErr.has('s'+i));
    Array.prototype.forEach.call(el.querySelectorAll('.cl'), function(cl){ cl.classList.toggle('cerr', S.clueErr.has(+cl.dataset.c)); });
  });
  var sc = $('susCount'); if (sc) sc.innerHTML = '<b>'+p+'</b>/8 placed';
  var ab = $('armbar');
  if (S.armed){ ab.classList.add('on'); ab.innerHTML = (S.pencil ? 'Note mode: ' : 'Placing: ')+'<b style="color:'+hue(S.armed-1)+'">'+esc(S.names[S.armed-1])+'</b> \u2014 tap any square. <button type="button" class="tbtn" id="armCancel" style="min-height:30px;padding:0 10px;margin-left:6px">Cancel</button>'; }
  else { ab.classList.remove('on'); ab.innerHTML = ''; }
  $('btnCheck').classList.toggle('pulse', p===8 && !S.solved);
  $('selInfo').textContent = S.armed ? ('placing '+S.names[S.armed-1]) : S.sel ? cellName(S.sel.r,S.sel.c)+' · '+HOUSES[S.house].rooms[ROOM[S.sel.r][S.sel.c]].name : 'none';
  paintMapLayer();
  save();
}

/* ---------------------------------------------------------------- map render + overlay */
function calcCell(){
  var w = $('mapHost').clientWidth || 360;
  return Math.max(30, Math.min(66, Math.floor((w - 28) / 9)));
}
function renderMap(force){
  var CELL = calcCell();
  if (!force && CELL === mapCell) return;
  mapCell = CELL;
  ROOMFS = CELL >= 56 ? 13 : CELL >= 46 ? 12 : CELL >= 38 ? 11 : 10;
  activateHouse(S);
  var wrap = $('mapWrap'); wrap.style.setProperty('--mc', CELL+'px');
  var cols = '', rows = '';
  for (var i=0;i<9;i++){ cols += '<span>'+COLS[i]+'</span>'; rows += '<span>'+(i+1)+'</span>'; }
  $('mapCols').innerHTML = cols; $('mapRows').innerHTML = rows;
  drawMap($('mapBoard'), HOUSES[S.house], S.victim, CELL);
  paintMapLayer();
}
function paintMapLayer(){
  var b = $('mapBoard'), CELL = mapCell; if (!b || !CELL || !S) return;
  Array.prototype.forEach.call(b.querySelectorAll('.mtok,.msel'), function(n){ n.remove(); });
  for (var r=0;r<9;r++) for (var c=0;c<9;c++){
    var v = S.grid[r][c]; if (!v || isBlocked(r,c)) continue;
    var sz = CELL*0.74, t = box('mtok av-'+S.names[v-1], c*CELL+(CELL-sz)/2, r*CELL+(CELL-sz)/2, sz, sz, '--h:'+hue(v-1)+';');
    t.innerHTML = '<b>'+v+'</b>'; b.appendChild(t);
  }
  if (S.sel) b.appendChild(box('msel', S.sel.c*CELL+1, S.sel.r*CELL+1, CELL-2, CELL-2));
}

/* ---------------------------------------------------------------- undo / persistence */
function snapshot(){ return JSON.stringify({g:S.grid,n:S.notes,x:Array.from(S.crossed),h:Array.from(S.hinted)}); }
function pushUndo(){ S.undo.push(snapshot()); if (S.undo.length>200) S.undo.shift(); }
function applySnap(str){ var o = JSON.parse(str); S.grid=o.g; S.notes=o.n; S.crossed=new Set(o.x); S.hinted=new Set(o.h||[]); }
function undo(){
  if (!S.undo.length){ toast('Nothing to undo'); return; }
  applySnap(S.undo.pop()); clearFlags(); paintAll();
}
function save(){
  if (!S) return;
  lsSet(keyFor(S.id), JSON.stringify({g:S.grid,n:S.notes,x:Array.from(S.crossed),h:Array.from(S.hinted),t:S.elapsed,hi:S.hints,s:S.solved}));
}
function restore(){
  var raw = lsGet(keyFor(S.id)); if (!raw) return;
  try{
    var o = JSON.parse(raw);
    if (!o.g || o.g.length!==9) return;
    S.grid=o.g; S.notes=o.n||blankGrid(); S.crossed=new Set(); S.hinted=new Set(o.h||[]); S.elapsed=o.t||0; S.hints=o.hi||0; S.solved=!!o.s;
  }catch(e){}
}

/* ---------------------------------------------------------------- editing */
function clearFlags(){ S.errCells.clear(); S.warnCells.clear(); S.clueErr.clear(); hideReport(); }
function select(r,c,focus){
  S.sel = {r:r,c:c}; paintAll();
  if (focus){ var el = cells[r*9+c]; if (el) el.focus({preventScroll:true}); }
}
function enter(k, fromTap){
  if (k === 0 && !S.sel && S.armed){ S.armed = 0; paintAll(); return; }
  if (k > 0 && !S.sel){
    S.armed = (S.armed === k) ? 0 : k;
    paintAll();
    return;
  }
  if (!S.sel){ toast('Pick a suspect, then tap a square'); return; }
  var r = S.sel.r, c = S.sel.c;
  if (isBlocked(r,c)){ toast('That square is taken by furniture or the victim'); return; }
  if (k > 0 && S.grid[r][c] !== k && elim(k).has(r*9+c)){ toast('Crossed out \u2014 someone already stands in this row or column'); return; }
  pushUndo(); clearFlags();
  if (k === 0){
    if (S.grid[r][c]) S.grid[r][c] = 0; else S.notes[r][c] = 0;
    S.hinted.delete(r*9+c);
  } else if (S.pencil){
    if (S.grid[r][c]){ S.undo.pop(); toast('Clear this square first to add notes'); return; }
    S.notes[r][c] ^= (1<<(k-1));
  } else {
    var same = (S.grid[r][c] === k), rr, cc;
    if (same){ S.grid[r][c] = 0; }
    else {
      for (rr=0;rr<9;rr++) for (cc=0;cc<9;cc++) if (S.grid[rr][cc] === k){ S.grid[rr][cc] = 0; S.hinted.delete(rr*9+cc); }
      S.grid[r][c] = k; S.notes[r][c] = 0;
    }
    S.hinted.delete(r*9+c);
    S.armed = 0;
    if (fromTap && !same) S.sel = null;
  }
  paintAll();
}
function tapCell(r,c){
  if (isBlocked(r,c)){ select(r,c,false); toast('That square is taken by furniture or the victim'); return; }
  if (S.armed){ S.sel = {r:r,c:c}; enter(S.armed, true); return; }
  select(r,c,false);
}
function move(dr,dc){
  var r = S.sel ? S.sel.r : 0, c = S.sel ? S.sel.c : 0;
  if (S.sel){ r = Math.max(0,Math.min(8,r+dr)); c = Math.max(0,Math.min(8,c+dc)); }
  select(r,c,true);
}
function toggleCross(i){
  pushUndo(); clearFlags();
  if (S.crossed.has(i)) S.crossed.delete(i); else S.crossed.add(i);
  paintAll();
}
function resetBoard(){
  pushUndo(); clearFlags();
  S.grid = blankGrid(); S.notes = blankGrid(); S.crossed.clear(); S.hinted.clear(); S.armed = 0;
  paintAll(); toast('Board cleared');
}

/* ---------------------------------------------------------------- hint */
function hint(){
  var order = shuffle([0,1,2,3,4,5,6,7]), pick = -1, i, r, c;
  for (i=0;i<order.length;i++){
    var k = order[i], p = S.pos[k];
    if (S.grid[p[0]][p[1]] !== k+1){ pick = k; break; }
  }
  if (pick < 0){ toast('Every suspect is already in the right square'); return; }
  pushUndo(); clearFlags();
  for (r=0;r<9;r++) for (c=0;c<9;c++) if (S.grid[r][c] === pick+1) S.grid[r][c] = 0;
  var pp = S.pos[pick]; S.grid[pp[0]][pp[1]] = pick+1; S.notes[pp[0]][pp[1]] = 0;
  S.hinted.add(pp[0]*9+pp[1]); S.hints++;
  S.sel = {r:pp[0], c:pp[1]};
  paintAll();
  toast('Hint: '+S.names[pick]+' stood at '+cellName(pp[0],pp[1]));
}

/* ---------------------------------------------------------------- verification */
function evaluate(){
  var v = S.victim, n = S.names, p = [], k, r, c, out = {issues:[], err:new Set(), warn:new Set(), clueErr:new Set(), placed:0, complete:false, correct:false, killerNote:null};
  for (k=0;k<=8;k++) p.push([]);
  for (r=0;r<9;r++) for (c=0;c<9;c++) if (S.grid[r][c]) p[S.grid[r][c]].push([r,c]);
  for (k=1;k<=8;k++) if (p[k].length) out.placed++;
  var key = function(a){ return a[0]*9+a[1]; };
  var who = function(kk,a){ return '<b>'+esc(n[kk-1])+'</b> ('+cellName(a[0],a[1])+')'; };

  // 1. a suspect placed in more than one square
  for (k=1;k<=8;k++) if (p[k].length > 1){
    p[k].forEach(function(a){ out.err.add(key(a)); });
    out.issues.push('<b>'+esc(n[k-1])+'</b> appears '+p[k].length+' times ('+p[k].map(function(a){return cellName(a[0],a[1]);}).join(', ')+'). Each suspect stands in exactly one square.');
  }
  // 2. rows and columns (the victim’s head claims one row and one column)
  var rowOcc = [], colOcc = [];
  for (r=0;r<9;r++){ rowOcc.push([]); colOcc.push([]); }
  for (k=1;k<=8;k++) p[k].forEach(function(a){ rowOcc[a[0]].push({k:k,a:a}); colOcc[a[1]].push({k:k,a:a}); });
  for (r=0;r<9;r++){
    if (r === v.r && rowOcc[r].length){
      rowOcc[r].forEach(function(o){ out.err.add(key(o.a)); });
      out.issues.push('Row '+(r+1)+' belongs to the victim, so nobody else can stand there — '+rowOcc[r].map(function(o){return who(o.k,o.a);}).join(' and ')+'.');
    } else if (rowOcc[r].length > 1){
      rowOcc[r].forEach(function(o){ out.err.add(key(o.a)); });
      out.issues.push('Row '+(r+1)+' has '+rowOcc[r].length+' people: '+rowOcc[r].map(function(o){return who(o.k,o.a);}).join(' and ')+'. Only one per row.');
    }
  }
  for (c=0;c<9;c++){
    if (c === v.c && colOcc[c].length){
      colOcc[c].forEach(function(o){ out.err.add(key(o.a)); });
      out.issues.push('Column '+COLS[c]+' belongs to the victim, so nobody else can stand there — '+colOcc[c].map(function(o){return who(o.k,o.a);}).join(' and ')+'.');
    } else if (colOcc[c].length > 1){
      colOcc[c].forEach(function(o){ out.err.add(key(o.a)); });
      out.issues.push('Column '+COLS[c]+' has '+colOcc[c].length+' people: '+colOcc[c].map(function(o){return who(o.k,o.a);}).join(' and ')+'. Only one per column.');
    }
  }
  // 3. the victim’s room holds exactly one suspect: the killer
  var rname = HOUSES[S.house].rooms[LIVING].name, inRoom = [];
  for (k=1;k<=8;k++) p[k].forEach(function(a){ if (ROOM[a[0]][a[1]] === LIVING) inRoom.push({k:k,a:a}); });
  if (inRoom.length > 1){
    inRoom.forEach(function(o){ out.warn.add(key(o.a)); });
    out.issues.push('The victim’s room (the '+esc(rname)+') has '+inRoom.length+' suspects: '+inRoom.map(function(o){return who(o.k,o.a);}).join(', ')+'. Only the killer may be in there.');
  }
  // 4. clues that don’t fit where you put people
  S.clues.forEach(function(cl, idx){
    var bad = false, cellsHit = [];
    if (cl.u){
      var a = p[cl.i+1]; if (a.length !== 1) return;
      if (!cl.u(a[0][0], a[0][1])){ bad = true; cellsHit = [a[0]]; }
    } else {
      var a1 = p[cl.i+1], b1 = p[cl.j+1]; if (a1.length !== 1 || b1.length !== 1) return;
      if (!cl.b(a1[0][0], a1[0][1], b1[0][0], b1[0][1])){ bad = true; cellsHit = [a1[0], b1[0]]; }
    }
    if (bad){
      out.clueErr.add(idx); out.clueErr.add('s'+cl.i);
      cellsHit.forEach(function(x){ out.err.add(key(x)); });
      out.issues.push('Clue broken: “'+esc(cl.text(n))+'” — that doesn’t fit where you placed '+cellsHit.map(function(x){return cellName(x[0],x[1]);}).join(' and ')+'.');
    }
  });
  // 5. complete & correct?
  var complete = true; for (k=1;k<=8;k++) if (p[k].length !== 1) complete = false;
  out.complete = complete;
  if (complete && inRoom.length === 0) out.issues.push('Nobody is standing in the victim’s room (the '+esc(rname)+'). The killer has to be there.');
  if (complete && !out.issues.length){
    out.correct = S.pos.every(function(pp, i){ return p[i+1][0][0] === pp[0] && p[i+1][0][1] === pp[1]; });
    if (!out.correct) out.issues.push('Everything fits the rules, but one or more suspects are not where the clues put them. Re-read the clues against each square.');
  }
  // 6. killer deduction from the suspect list
  if (S.crossed.has(S.killer)) out.killerNote = 'You’ve crossed off a suspect who is still in play. Only cross someone off once you can prove they weren’t in the victim’s room — un-cross a name if you’re unsure.';
  else if (S.crossed.size === 7) { /* exactly one left and it’s the killer */ }
  return out;
}
function check(){
  var res = evaluate();
  S.errCells = res.err; S.warnCells = res.warn; S.clueErr = res.clueErr;
  if (res.correct){ S.solved = true; paintAll(); showWin(); return; }
  var html, cls;
  if (res.issues.length || res.killerNote){
    cls = 'bad';
    var all = res.issues.map(function(t){ return '<li>'+t+'</li>'; });
    if (res.killerNote) all.unshift('<li>'+res.killerNote+'</li>');
    var items = all.slice(0,3).join('');
    if (all.length > 3) items += '</ul><details><summary>Show '+(all.length-3)+' more</summary><ul>'+all.slice(3).join('')+'</ul></details><ul hidden>';
    var cnt = res.issues.length + (res.killerNote ? 1 : 0);
    html = '<h4>Not quite, Detective — '+cnt+' thing'+(cnt===1?'':'s')+' don’t add up</h4><p>No penalty. Red squares show where to look.</p><ul>'+items+'</ul>';
  } else {
    cls = 'info';
    html = res.placed === 0
      ? '<h4>The board is empty</h4><p>Tap a suspect, then tap a square to place them (or select a square first, then a suspect). Start with the clues that name a column, a row or a piece of furniture.</p>'
      : '<h4>No contradictions so far</h4><p>You’ve placed '+res.placed+' of 8 suspects and nothing breaks the rules or the clues yet. Keep going — the killer is the only one in the '+esc(HOUSES[S.house].rooms[LIVING].name)+'.</p>';
  }
  paintAll(); showReport(cls, html);
}
function showReport(cls, html){ var r = $('report'); r.className = 'report '+cls; r.innerHTML = html; r.hidden = false; S.report = true;
  r.scrollIntoView({block:'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); }
function hideReport(){ var r = $('report'); if (r){ r.hidden = true; r.innerHTML = ''; } if (S) S.report = null; }

/* ---------------------------------------------------------------- win dialog + confetti */
var stopConfetti = null;
function showWin(){
  var k = S.killer, p = S.pos[k];
  var pt = $('winPt'); pt.className = 'pt av-'+S.names[k];
  $('winName').textContent = S.names[k];
  $('winWhere').textContent = 'Standing at '+cellName(p[0],p[1])+' in the '+HOUSES[S.house].rooms[LIVING].name;
  $('winTime').textContent = fmt(S.elapsed); $('winHints').textContent = S.hints; setShareLabel('Share Result', false);
  var wa = $('win').querySelector('a[data-amazon]');
  if (wa){ if (S.id > V2BASE && !AMAZON_URL_V2) soonLink(wa, 'Volume 2 \u2014 Coming soon'); else { wa.classList.remove('soon'); wa.removeAttribute('aria-disabled'); wa.removeAttribute('tabindex'); wa.href = S.id > V2BASE ? AMAZON_URL_V2 : AMAZON_URL; wa.lastChild.textContent = S.id > V2BASE ? 'Order Volume 2 Paperback' : 'Order the Complete Paperback'; } }
  var d = $('win');
  var wr = d.querySelector('a[data-reviewwin]'); if (wr) wr.href = S.id > V2BASE ? REVIEW_URL_V2 : REVIEW_URL_V1;
  if (typeof d.showModal === 'function') { if (!d.open) d.showModal(); } else d.setAttribute('open','');
  if (stopConfetti) stopConfetti();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) stopConfetti = confetti($('confetti'));
  save();
}
function closeWin(){ var d = $('win'); if (!d) return; if (stopConfetti){ stopConfetti(); stopConfetti = null; } if (d.open) d.close ? d.close() : d.removeAttribute('open'); }
function confetti(cv){
  var ctx = cv.getContext('2d'), dpr = Math.min(window.devicePixelRatio||1, 2), W, H, raf = 0, done = false;
  function size(){ W = cv.width = Math.floor(innerWidth*dpr); H = cv.height = Math.floor(innerHeight*dpr); }
  size();
  var colors = ['#e63946','#f0f6fc','#ff8a80','#ffd166','#8b949e','#4fd8c4','#6cb6ff'];
  var P = [], i;
  for (i=0;i<170;i++) P.push({x:Math.random()*W, y:-Math.random()*H*.7, w:(6+Math.random()*7)*dpr, h:(9+Math.random()*10)*dpr,
    vx:(Math.random()-.5)*3.2*dpr, vy:(2+Math.random()*4)*dpr, rot:Math.random()*6.28, vr:(Math.random()-.5)*.35, c:colors[(Math.random()*colors.length)|0]});
  var t0 = performance.now();
  function frame(now){
    if (done) return;
    ctx.clearRect(0,0,W,H); var alive = 0;
    for (var j=0;j<P.length;j++){ var q = P[j];
      q.x += q.vx; q.y += q.vy; q.vy += .045*dpr; q.rot += q.vr;
      if (q.y < H+40){ alive++; ctx.save(); ctx.translate(q.x,q.y); ctx.rotate(q.rot); ctx.fillStyle = q.c; ctx.fillRect(-q.w/2,-q.h/2,q.w,q.h); ctx.restore(); }
    }
    if (alive && now-t0 < 8000) raf = requestAnimationFrame(frame); else ctx.clearRect(0,0,W,H);
  }
  raf = requestAnimationFrame(frame);
  return function(){ done = true; cancelAnimationFrame(raf); ctx.clearRect(0,0,W,H); };
}

/* ---------------------------------------------------------------- timer */
function startTimer(){
  clearInterval(timerId);
  timerId = setInterval(function(){
    if (document.hidden || !S || S.solved || $('playView').hidden) return;
    S.elapsed++; $('timer').textContent = fmt(S.elapsed);
    if (S.elapsed % 5 === 0) save();
  }, 1000);
}

/* ---------------------------------------------------------------- new case */

var PER = 6, LEVELS = [{n:'Easy'},{n:'Medium'},{n:'Hard'}], TOTAL = PER * LEVELS.length;
var PALS2 = [
  ['#9be3b4','#ffd166','#ff9ecb','#b2f7a3','#bfe3ff','#ffb38a'],
  ['#2f7a55','#b3262f','#1f5a38','#8c2430','#2b6a4a','#a5222b'],
  ['#17171d','#2c0e15','#10201e','#221a2e','#2a2a2e','#1b1522']];
var PALS = [
  ['#ffd166','#7bdff2','#ff9ecb','#b2f7a3','#ffb38a','#c3a6ff'],
  ['#2f5d8a','#3a7ca5','#4a4e9c','#1f6f78','#5b4fa8','#365486'],
  ['#17171d','#2c0e15','#10201e','#221a2e','#2a2a2e','#1b1522'],
  ['#e6e2d8']];
var CAPS = ['Case file','Police dossier','Classified','Training file'];
var filter = 'all', lastId = null;
var VOL = 1;
function soonLink(a, txt){ a.removeAttribute('href'); a.removeAttribute('target'); a.setAttribute('aria-disabled','true'); a.setAttribute('tabindex','-1'); a.classList.add('soon'); a.lastChild.textContent = txt; var sp = a.querySelector('span'); if (sp) sp.textContent = txt; }
function levelOf(id){ if (id > V3BASE) return V3.cases[id - V3BASE - 1].lv - 1; if (id > V2BASE) return V2.cases[id - V2BASE - 1].lv; return id === 0 ? 0 : Math.floor((id - 1) / PER); }
(function(){ var css = ''; for (var n in V2.faces) css += '.av-' + n + '{background-image:url("' + V2.faces[n] + '")}'; var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); })();
function makeCaseV2(id){
  var k = id - V2BASE - 1, d = V2.cases[k]; if (!d) return null;
  if (d.hi == null){
    var furn = [], r, c;
    for (r=0;r<9;r++) for (c=0;c<9;c++) if (d.blocked.charAt(r*9+c) === '1') furn.push({id:'b'+r+c, name:'item', art:'', cells:[c,r,1,1]});
    d.hi = HOUSES.push({id:'x'+(k+1), name:'Christmas '+(k+1), victimRoom:d.vr, rooms:d.rooms, doors:d.doors, furn:furn, rugs:[], img:V2.maps[k]}) - 1;
  }
  var clues = d.clues.map(function(cl){
    var tpl = cl.text, o = {i:cl.i, text:function(n){ return tpl.replace(/\{(\d)\}/g, function(m,x){ return n[+x]; }); }};
    if (cl.u != null){ var u = cl.u; o.u = function(r,c){ return u.charAt(r*9+c) === '1'; }; }
    else { o.j = cl.j; var raw = atob(cl.b); o.b = function(a,b,c,dd){ var q = (a*9+b)*81 + (c*9+dd); return (raw.charCodeAt(q>>3) >> (q&7)) & 1; }; }
    return o; });
  setHouse(HOUSES[d.hi]);
  var cs = {house:d.hi, victim:d.victim, pos:d.pos, clues:clues, roles:d.roles};
  return finishCase(cs, d.names.slice(), id, d.flavor, d.memo);
}
function seeded(a){ return function(){ a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* every envelope is a fixed case: the same number always rebuilds the same house, cast and clues */
function makeCase(id){
  var orig = Math.random, cs = null, hi = 0, tries = 0;
  Math.random = seeded(id * 7919 + 13);
  try {
    DIFF = levelOf(id);
    do {
      hi = Math.floor(Math.random() * V1_COUNT);
      setHouse(HOUSES[hi]);
      for (var t = 0; t < 30 && !cs; t++) cs = buildCase();
      tries++;
    } while (!cs && tries < 12);
    if (cs){
      cs.house = hi;
      cs = finishCase(cs, shuffle(NAME_LIST).slice(0, 8), id, pickFlavor(HOUSES[hi]), DETECTIVE_MEMOS[rnd(DETECTIVE_MEMOS.length)]);
    }
  } finally { Math.random = orig; DIFF = 1; }
  return cs;
}

function showView(v){
  var play = v === 'play', luna = v === 'luna';
  LZ.on = luna; if (!luna) clearInterval(LZ.tm);
  $('homeView').hidden = play || luna; $('playView').hidden = !play; $('lunaView').hidden = !luna;
  document.body.classList.toggle('playing', play || luna);
  $(luna ? 'lunaBooksSlot' : (play ? 'playBooksSlot' : 'homeBooksSlot')).appendChild($('books'));
  window.scrollTo({top: 0, behavior: 'auto'});
}
function openCase(id){
  if (id > V3BASE) return lzOpen(id);
  closeWin();
  var cs = id === 0 ? caseFromSnapshot(CASE0, CASE0_NAMES, 0, CASE0_FLAVOR, CASE0_MEMO) : (id > V2BASE ? makeCaseV2(id) : makeCase(id));
  if (!cs) throw new Error('case failed');
  lastId = id;
  showView('play');
  setUrlCase(id);
  startCase(cs, {restore: true});
}
function goHome(){
  if (LZ.on) return lzHome();
  save(); closeWin(); showView('home'); buildHome(); setUrlCase(null);
  var el = document.querySelector('.env[data-id="' + lastId + '"]');
  if (el) el.scrollIntoView({block: 'center', behavior: 'auto'});
}
function nextCase(){
  if (LZ.on) return lzNext();
  var n = (S ? S.id : 0) + 1, lim = (S && S.id > V2BASE) ? V2BASE + V2.cases.length : TOTAL;
  if (n > lim){ goHome(); return; }
  try { save(); openCase(n); } catch(e){ console.error(e); toast('Could not open the next case'); goHome(); }
}
function stateOf(id){
  var raw = lsGet(keyFor(id)); if (!raw) return null;
  try {
    var o = JSON.parse(raw);
    if (o.s) return {st: 'done', t: o.t || 0};
    var any = o.g && o.g.some(function(r){ return r.some(Boolean); });
    return (any || o.t > 0) ? {st: 'prog', t: o.t || 0} : null;
  } catch(e){ return null; }
}
/* ---- daily case: same case for everyone, changes at 00:00 UTC ---- */
function gcd(a,c){ return c ? gcd(c, a % c) : a; }
function dailyPick(){
  var pool = [], i;
  for (i = 1; i <= TOTAL; i++) pool.push(i);
  for (i = 1; i <= V2.cases.length; i++) pool.push(V2BASE + i);
  for (i = 1; i <= Math.min(20, V3.cases.length); i++) pool.push(V3BASE + i); /* 20 Luna cat cases: keep in sync with site.js */
  var N = pool.length, d = new Date(), day = Math.floor(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) / 86400000);
  var step = Math.max(1, Math.round(N * 0.618)); while (gcd(step, N) !== 1) step++;
  return {id: pool[(day * step + 37) % N], date: d};
}
function renderDaily(){
  var el = $('dailyCard'); if (!el) return;
  var p = dailyPick(), id = p.id, st = stateOf(id);
  var ds = p.date.toLocaleDateString('en-US', {weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC'});
  var stat = st && st.st === 'done' ? '<span class="d-stat done">Solved \u2713 ' + fmt(st.t) + '</span>' : (st ? '<span class="d-stat">In progress</span>' : '<span class="d-stat">Not played yet</span>');
  el.innerHTML = '<div><span class="d-kick">Daily murder puzzle \u00B7 ' + ds + '</span><h2 id="daily-h">Today\u2019s Case: ' + caseLabel(id) + '</h2>' +
    '<p>' + diffLabel(id) + ' difficulty. Everyone gets the same case today; a new one arrives at 00:00 UTC.</p>' + stat + '</div>' +
    '<button class="btn primary" type="button" id="dailyBtn">' + (st && st.st === 'done' ? 'Play again' : (st ? 'Continue case' : 'Play today\u2019s case')) + '</button>';
  $('dailyBtn').onclick = function(){ try { openCase(id); } catch(e){ console.error(e); toast('Could not open today\u2019s case'); } };
}
function buildHome(){
  if (!$('egrid')) return;
  var html = '', n = 0, solved = 0, ids = [], q, x2 = VOL === 2, x3 = VOL === 3;
  if (x3) for (q = 1; q <= V3.cases.length; q++) ids.push(V3BASE + q);
  else if (x2) for (q = 1; q <= V2.cases.length; q++) ids.push(V2BASE + q);
  else for (q = 0; q <= TOTAL; q++) ids.push(q);
  for (var qi = 0; qi < ids.length; qi++){
    var id = ids[qi], dn = x3 ? id - V3BASE : (x2 ? id - V2BASE : id);
    var lv = levelOf(id), st = stateOf(id), T = id === 0 ? 3 : lv;
    if (st && st.st === 'done') solved++;
    if (filter !== 'all' && +filter !== lv) continue;
    var pal = (x3 ? LZ_PALS : (x2 ? PALS2 : PALS))[T], color = pal[id === 0 ? 0 : (dn - 1) % PER % pal.length];
    var cls = 'env t' + T + (st ? ' ' + st.st : ''), tag = id === 0 ? 'Warm-up' : LEVELS[lv].n;
    var stamp = st ? '<span class="env-stamp">' + (st.st === 'done' ? 'Solved' : 'In progress') + '</span>' : '';
    var status = st ? fmt(st.t) : 'Tap to open';
    html += '<button class="' + cls + '" type="button" data-id="' + id + '" style="--c:' + color + ';--n:' + (n++) + ';--rot:' + (id % 2 ? 1.2 : -1.2) + 'deg" aria-label="' + (x3 ? 'Cat case ' : 'Case ') + dn + ', ' + tag + (st ? ', ' + (st.st === 'done' ? 'solved' : 'in progress') : '') + '">' +
      '<span class="f-back"></span><span class="f-tab">' + (x3 ? 'CAT ' : (x2 ? 'XMAS ' : 'FILE ')) + (dn < 10 ? '0' : '') + dn + '</span><span class="f-paper"></span>' +
      '<span class="f-front"><span class="env-k">' + (x3 ? 'Cat file' : (x2 ? 'Christmas file' : CAPS[T])) + '</span><b class="env-n">#' + dn + '</b><span class="env-lv l' + (id === 0 ? 'w' : lv) + '">' + tag + '</span><span class="env-st">' + status + '</span></span>' +
      stamp + '</button>';
  }
  $('egrid').innerHTML = html;
  $('casesSub').innerHTML = '<b>' + solved + '</b> of ' + ids.length + ' solved';
  Array.prototype.forEach.call(document.querySelectorAll('#voltabs .vtab'), function(b){ b.setAttribute('aria-pressed', String(+b.dataset.v === VOL)); });
  Array.prototype.forEach.call(document.querySelectorAll('.bk[data-vol]'), function(b){ b.classList.toggle('on', +b.dataset.vol === VOL); });
  Array.prototype.forEach.call(document.querySelectorAll('#filters .fchip'), function(b){ b.setAttribute('aria-pressed', String(b.dataset.f === filter)); });
  try { renderDaily(); } catch(e){ console.error(e); }
}
function setVol(v, scroll){
  VOL = v; lsSet('deadoku.vol', String(v)); filter = 'all'; buildHome();
  if (scroll){ var el = $('cases'); if (el) el.scrollIntoView({behavior:'smooth', block:'start'}); }
}
function wireHome(){
  if (!$('voltabs')) return;
  try { var sv = +lsGet('deadoku.vol'); if (sv === 2 && V2.cases.length) VOL = 2; else if (sv === 3 && V3.cases.length) VOL = 3; } catch(e){}
  $('voltabs').addEventListener('click', function(e){ var b = e.target.closest('.vtab'); if (b) setVol(+b.dataset.v, false); });
  Array.prototype.forEach.call(document.querySelectorAll('.bk[data-vol]'), function(b){
    b.addEventListener('click', function(){ setVol(+b.dataset.vol, true); });
    b.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); setVol(+b.dataset.vol, true); } });
  });
  $('filters').addEventListener('click', function(e){
    var b = e.target.closest('.fchip'); if (!b) return;
    filter = b.dataset.f; buildHome();
  });
  $('egrid').addEventListener('click', function(e){
    var el = e.target.closest('.env'); if (!el || el.classList.contains('opening')) return;
    var id = +el.dataset.id;
    el.classList.add('opening');
    el.querySelector('.env-st').textContent = 'Opening…';
    setTimeout(function(){
      el.querySelector('.env-st').textContent = 'Interviewing witnesses…';
      setTimeout(function(){
        try { openCase(id); }
        catch(err){ console.error(err); el.classList.remove('opening'); toast('Could not build that case \u2014 please try another'); }
      }, 60);
    }, 520);
  });
}

/* ================================================================ v9: deep links, share result, printable PDF case ================================================================ */
var SITE_URL = 'https://deadoku.com/';
function caseNo(id){ return id > V3BASE ? id - V3BASE : (id > V2BASE ? id - V2BASE : id); }
function caseLabel(id){ return (id > V3BASE ? 'Cat Case #' : (id > V2BASE ? 'Xmas Case #' : 'Case #')) + caseNo(id); }
function diffLabel(id){ return id === 0 ? 'Warm-up' : LEVELS[levelOf(id)].n; }
function caseUrl(id){ return SITE_URL + 'play/' + (id > V3BASE ? '?vol=3&case=' + caseNo(id) : (id > V2BASE ? '?vol=2&case=' + caseNo(id) : '?case=' + id)); }
function validId(id){ return id === 0 || (id >= 1 && id <= TOTAL) || (id > V2BASE && id <= V2BASE + V2.cases.length) || (id > V3BASE && id <= V3BASE + V3.cases.length); }
function allCaseIds(){ var a = [], i; for (i = 0; i <= TOTAL; i++) a.push(i); for (i = 1; i <= V2.cases.length; i++) a.push(V2BASE + i); for (i = 1; i <= V3.cases.length; i++) a.push(V3BASE + i); return a; }

/* ---- deep links: /?case=4 (Volume 1) and /?vol=2&case=3 (Christmas). A bare ?case=103 also works. ---- */
function idFromUrl(){
  try {
    var q = new URLSearchParams(location.search), raw = q.get('case');
    if (raw === null || !/^\d{1,3}$/.test(raw.trim())) return null;
    var n = parseInt(raw, 10), v = (q.get('vol') || q.get('v') || '').toLowerCase();
    var id = (v === '3' || v === 'luna' || v === 'cat') ? V3BASE + n : ((v === '2' || v === 'xmas') ? V2BASE + n : n);
    return validId(id) ? id : null;
  } catch(e){ return null; }
}
function setUrlCase(id){
  try {
    var path = location.pathname + (id === null ? '' : (id > V3BASE ? '?vol=3&case=' + caseNo(id) : (id > V2BASE ? '?vol=2&case=' + caseNo(id) : '?case=' + id)));
    history.replaceState(null, '', path + location.hash);
  } catch(e){}
}
function openFromUrl(){
  if (!$('playView')) return;
  var q = new URLSearchParams(location.search);
  if (q.get('daily') !== null){ try { openCase(dailyPick().id); } catch(e){ console.error(e); } return; }
  var id = idFromUrl(); if (id === null) return;
  VOL = id > V3BASE ? 3 : (id > V2BASE ? 2 : 1); buildHome();
  try { openCase(id); if (q.get('print') !== null) setTimeout(function(){ generatePdf(id); }, 600); }
  catch(e){ console.error(e); toast('Could not open that case'); }
}

/* ---- share result (spoiler-free, Wordle-style) ---- */
function shareText(){
  if (LZ.on) return lzShareText();
  return '\uD83D\uDD0D DEADOKU ' + caseLabel(S.id) + ' | \u23F1\uFE0F ' + fmt(S.elapsed) + ' | \uD83E\uDE78 Killer Caught! Can you beat my time? ' + caseUrl(S.id);
}
function legacyCopy(txt){
  return new Promise(function(res, rej){
    var host = $('win').open ? $('win') : document.body, ta = document.createElement('textarea'), ok = false;
    ta.value = txt; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
    host.appendChild(ta); ta.focus(); ta.select(); try { ta.setSelectionRange(0, txt.length); } catch(e){}
    try { ok = document.execCommand('copy'); } catch(e){}
    host.removeChild(ta); ok ? res() : rej(new Error('copy failed'));
  });
}
function copyText(txt){
  var api = (navigator.clipboard && navigator.clipboard.writeText) ? navigator.clipboard.writeText(txt) : Promise.reject(new Error('no clipboard api'));
  return api.catch(function(){ return legacyCopy(txt); });
}
var shareT = 0;
function setShareLabel(t, ok){ var l = $('winShareLbl'), b = $('winShare'); if (l) l.textContent = t; if (b) b.classList.toggle('ok', !!ok); }
function shareResult(){
  if (!S && !LZ.on) return;
  var txt = shareText();
  copyText(txt).then(function(){ setShareLabel('Copied! Paste it anywhere \u2713', true); })
    .catch(function(){ if (navigator.share) navigator.share({text: txt}).catch(function(){}); else window.prompt('Copy your result:', txt); })
    .then(function(){ clearTimeout(shareT); shareT = setTimeout(function(){ setShareLabel('Share Result', false); }, 2600); });
}

/* ---- jsPDF: lazy-loaded from a CDN the first time it is needed ---- */
var JSPDF_SRCS = ['https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', 'https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js'];
var jspdfP = null;
function loadJsPdf(){
  if (window.jspdf && window.jspdf.jsPDF) return Promise.resolve(window.jspdf.jsPDF);
  if (jspdfP) return jspdfP;
  jspdfP = new Promise(function(resolve, reject){
    (function next(i){
      if (i >= JSPDF_SRCS.length){ jspdfP = null; reject(new Error('jsPDF could not be loaded')); return; }
      var s = document.createElement('script'); s.src = JSPDF_SRCS[i]; s.async = true;
      s.onload = function(){ if (window.jspdf && window.jspdf.jsPDF) resolve(window.jspdf.jsPDF); else { s.remove(); next(i + 1); } };
      s.onerror = function(){ s.remove(); next(i + 1); };
      document.head.appendChild(s);
    })(0);
  });
  return jspdfP;
}

/* ---- printable case file: book-style HOUSE FILE page (canvas plan + portraits + memo + QR) ---- */
function pdfText(s){
  return String(s).replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/\u2026/g, '...').replace(/\u00a0/g, ' ')
    .replace(/[^\x20-\x7E\u00A0-\u00FF\u2013\u2014]/g, '');
}
function pdfCaseFor(id){
  return id === 0 ? caseFromSnapshot(CASE0, CASE0_NAMES, 0, CASE0_FLAVOR, CASE0_MEMO) : (id > V2BASE ? makeCaseV2(id) : makeCase(id));
}
function pdfFileName(id){
  return 'Deadoku-' + (id > V2BASE ? 'Xmas-House-File-' : 'House-File-') + caseNo(id) + '-' + diffLabel(id).replace(/[^A-Za-z0-9-]/g, '') + '.pdf';
}
async function buildPrintPdf(id, JsPDF, paper){
  try { return await buildPrintPdfInner(id, JsPDF, paper); }
  finally { if (S) activateHouse(S); }   // building a case re-points the shared engine globals; put the live game back
}

/* ---------- css art lookup (data URIs are inlined in the page styles) ---------- */
function cssImageUrl(cls){
  var want = '.' + cls, out = null;
  for (var si = 0; si < document.styleSheets.length; si++){
    var rules;
    try { rules = document.styleSheets[si].cssRules; } catch (e){ continue; }
    if (!rules) continue;
    for (var ri = 0; ri < rules.length; ri++){
      var r = rules[ri];
      if (!r.selectorText || !r.style) continue;
      var sels = r.selectorText.split(',');
      for (var k = 0; k < sels.length; k++){
        if (sels[k].trim() === want){
          var bi = r.style.backgroundImage || '';
          var m = bi.match(/url\((["']?)([^)"']+)\1\)/);
          if (m) out = m[2];
        }
      }
    }
  }
  return out;
}
function loadImg(src){
  return new Promise(function(res){
    if (!src){ res(null); return; }
    var im = new Image();
    im.onload = function(){ res(im); };
    im.onerror = function(){ res(null); };
    im.src = src;
  });
}
function canvasOf(im){
  if (!im) return null;
  var c = document.createElement('canvas');
  c.width = im.naturalWidth || im.width; c.height = im.naturalHeight || im.height;
  c.getContext('2d').drawImage(im, 0, 0);
  return c;
}
function tilePattern(ctx, img, sizePx){
  if (!img) return null;
  var t = document.createElement('canvas');
  t.width = t.height = Math.max(2, Math.round(sizePx));
  t.getContext('2d').drawImage(img, 0, 0, t.width, t.height);
  return ctx.createPattern(t, 'repeat');
}

/* ---------- the crime-scene plan, rendered exactly like the game board ---------- */
var FLOOR_TEX = { 'f-wood': 1, 'f-wood2': 1, 'f-tile': 0.5, 'f-check': 0.5, 'f-carpet': 1 };
var FLOOR_COLORS = { 'f-wood': '#d9a56c', 'f-wood2': '#e6c08c', 'f-tile': '#c3ccd3', 'f-check': '#efe9d8', 'f-carpet': '#cdb48e' };
function renderPlanCanvas(d, cellPx){
  var N = 9, T = Math.max(2, Math.round(cellPx * 0.075)), W = N * cellPx;
  var AXL = Math.round(cellPx * 0.55);
  var cv = document.createElement('canvas'); cv.width = W + 2 * AXL; cv.height = W + 2 * AXL;
  var ctx = cv.getContext('2d');
  /* column letters + row numbers, like the game's map headers */
  ctx.fillStyle = '#3a3f46'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '700 ' + Math.round(cellPx * 0.27) + 'px Arial, sans-serif';
  for (var i = 0; i < N; i++){
    ctx.fillText(COLS[i], AXL + (i + 0.5) * cellPx, AXL * 0.44);
    ctx.fillText(String(i + 1), AXL * 0.44, AXL + (i + 0.5) * cellPx);
  }
  ctx.save();
  ctx.beginPath(); ctx.rect(AXL, AXL, W, W); ctx.clip();
  if (d.mapImg){ ctx.drawImage(d.mapImg, AXL, AXL, W, W); ctx.restore(); return cv; }
  var r, c;
  /* floor tiles: the game's own textures and base colours */
  var pats = {};
  Object.keys(FLOOR_TEX).forEach(function(fl){
    var tile = tilePattern(ctx, d.imgs[fl], cellPx * FLOOR_TEX[fl]);
    if (tile) pats[fl] = tile;
  });
  for (r = 0; r < N; r++) for (c = 0; c < N; c++){
    var fl = d.floors[d.room[r][c]] || 'f-wood';
    ctx.fillStyle = FLOOR_COLORS[fl] || '#d9a56c';
    ctx.fillRect(AXL + c * cellPx, AXL + r * cellPx, cellPx, cellPx);
    if (pats[fl]){ ctx.fillStyle = pats[fl]; ctx.fillRect(AXL + c * cellPx, AXL + r * cellPx, cellPx, cellPx); }
  }
  /* the 9x9 floor squares (light + dark hairlines) so every square of the plan is visible */
  ctx.lineCap = 'butt';
  [['rgba(255,255,255,0.55)', Math.max(1.4, cellPx * 0.05)], ['rgba(45,28,12,0.5)', Math.max(0.9, cellPx * 0.025)]].forEach(function(st){
    ctx.strokeStyle = st[0]; ctx.lineWidth = st[1]; ctx.beginPath();
    for (var gi = 1; gi < N; gi++){ ctx.moveTo(AXL + gi * cellPx, AXL); ctx.lineTo(AXL + gi * cellPx, AXL + W); ctx.moveTo(AXL, AXL + gi * cellPx); ctx.lineTo(AXL + W, AXL + gi * cellPx); }
    ctx.stroke();
  });
  /* rugs under everything else, like the game's z-order */
  (d.house.rugs || []).forEach(function(g){
    var im = d.imgs['art-' + g.art], a = g.cells;
    if (im) ctx.drawImage(im, AXL + a[0] * cellPx, AXL + a[1] * cellPx, a[2] * cellPx, a[3] * cellPx);
  });
  /* walls and doors, same geometry as drawMap() */
  ctx.fillStyle = '#151515';
  for (r = 0; r <= N; r++) for (c = 0; c < N; c++){
    var outer = r === 0 || r === N, a = r > 0 ? d.room[r - 1][c] : -1, b = r < N ? d.room[r][c] : -1;
    if (!outer && a === b) continue;
    var y = r === 0 ? 0 : r === N ? W - T : r * cellPx - T / 2;
    var x0 = Math.max(0, c * cellPx - T / 2), x1 = Math.min(W, (c + 1) * cellPx + T / 2);
    if (!outer && doorBetween(d.house, c, r - 1, c, r)){
      ctx.fillStyle = '#8a6a3c';
      ctx.fillRect(AXL + c * cellPx + cellPx * 0.1, AXL + r * cellPx - T * 0.4, cellPx * 0.8, T * 0.8);
      ctx.fillStyle = '#151515'; continue;
    }
    ctx.fillRect(AXL + x0, AXL + y, x1 - x0, T);
  }
  for (c = 0; c <= N; c++) for (r = 0; r < N; r++){
    var outer2 = c === 0 || c === N, a2 = c > 0 ? d.room[r][c - 1] : -1, b2 = c < N ? d.room[r][c] : -1;
    if (!outer2 && a2 === b2) continue;
    var x = c === 0 ? 0 : c === N ? W - T : c * cellPx - T / 2;
    var y0 = Math.max(0, r * cellPx - T / 2), y1 = Math.min(W, (r + 1) * cellPx + T / 2);
    if (!outer2 && doorBetween(d.house, c - 1, r, c, r)){
      ctx.fillStyle = '#8a6a3c';
      ctx.fillRect(AXL + c * cellPx - T * 0.4, AXL + r * cellPx + cellPx * 0.1, T * 0.8, cellPx * 0.8);
      ctx.fillStyle = '#151515'; continue;
    }
    ctx.fillRect(AXL + x, AXL + y0, T, y1 - y0);
  }
  /* furniture sprites at their exact cells (stretch when close, contain otherwise, like the game) */
  d.house.furn.forEach(function(f){
    var a = f.cells, x = AXL + a[0] * cellPx, y = AXL + a[1] * cellPx, w = a[2] * cellPx, h = a[3] * cellPx;
    var im = d.imgs['art-' + f.art];
    if (im){
      var fa = w / h, ar = (im.naturalWidth || im.width) / (im.naturalHeight || im.height), stretch = Math.max(fa / ar, ar / fa) <= 1.4;
      if (stretch) ctx.drawImage(im, x, y, w, h);
      else {
        var s = Math.min(w / im.width, h / im.height), dw = im.width * s, dh = im.height * s;
        ctx.drawImage(im, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
      }
    } else {
      ctx.fillStyle = '#dedad2'; ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
      ctx.strokeStyle = '#6b665c'; ctx.lineWidth = 1.5; ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
    }
  });
  /* the victim: the real sprite, spanning two cells, rotated when horizontal (same as drawMap) */
  var v = d.victim, vx = AXL + v.c * cellPx, vy = AXL + v.r * cellPx, vim = d.imgs['art-victim'];
  function drawContain(im, x, y, w, h){
    if (im){
      var s = Math.min(w / im.width, h / im.height), dw = im.width * s, dh = im.height * s;
      ctx.drawImage(im, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    } else stickFigure(x + w / 2, y + h * 0.34, Math.min(w, h / 2) * 0.72);
  }
  function stickFigure(cx, cy, s){
    ctx.strokeStyle = '#d62839'; ctx.lineWidth = Math.max(2, s * 0.14);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.arc(cx, cy - s * 0.55, s * 0.22, 0, 2 * Math.PI); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, cy - s * 0.28); ctx.lineTo(cx, cy + s * 0.42);
    ctx.moveTo(cx - s * 0.5, cy - s * 0.05); ctx.lineTo(cx, cy - s * 0.16); ctx.lineTo(cx + s * 0.5, cy - s * 0.05);
    ctx.moveTo(cx - s * 0.38, cy + s); ctx.lineTo(cx, cy + s * 0.42); ctx.lineTo(cx + s * 0.38, cy + s);
    ctx.stroke();
  }
  if (v.hor){
    var bw = cellPx, bh = 2 * cellPx;
    ctx.save();
    ctx.translate(vx + cellPx * 0.5 + bw / 2, vy - cellPx * 0.5 + bh / 2);
    ctx.rotate(-Math.PI / 2);
    drawContain(vim, -bw / 2, -bh / 2, bw, bh);
    ctx.restore();
  } else drawContain(vim, vx, vy, cellPx, 2 * cellPx);
  /* room labels, placed with the same clearance logic as the on-screen plan */
  var PXPMM = cellPx / d.cellMm;
  function lblFont(fsPx){ ctx.font = '800 ' + fsPx + 'px Arial, sans-serif'; }
  d.house.rooms.forEach(function(rm, rid){
    var up = rm.name.toUpperCase(), pts = [], minR = 9, maxR = -1, minC = 9, maxC = -1, cyr = 0;
    for (r = 0; r < N; r++) for (c = 0; c < N; c++) if (d.room[r][c] === rid){
      pts.push([r, c]); cyr += r + 0.5;
      if (r < minR) minR = r; if (r > maxR) maxR = r; if (c < minC) minC = c; if (c > maxC) maxC = c;
    }
    cyr /= pts.length;
    var isCrime = rid === d.living;
    if (isCrime){
      ctx.strokeStyle = '#d62839'; ctx.lineWidth = Math.max(2.5, cellPx * 0.055);
      ctx.strokeRect(AXL + minC * cellPx, AXL + minR * cellPx, (maxC - minC + 1) * cellPx, (maxR - minR + 1) * cellPx);
    }
    var tries = [[6.6, 1], [6.6, 2], [6, 1], [6, 2], [5.4, 1], [5.4, 2], [4.8, 2], [4.2, 2]], best = null;
    for (var t = 0; t < tries.length && !best; t++){
      var fsPx = tries[t][0] * 0.3528 * PXPMM, nl = tries[t][1], parts = up.split(' ');
      if (nl === 2 && parts.length < 2) continue;
      var lines = nl === 1 ? [up] : [parts.slice(0, Math.ceil(parts.length / 2)).join(' '), parts.slice(Math.ceil(parts.length / 2)).join(' ')];
      lblFont(fsPx);
      var need = 0; lines.forEach(function(l){ need = Math.max(need, ctx.measureText(l).width); }); need += 0.12 * cellPx;
      var nc = Math.ceil(need / cellPx), score = 1e9;
      for (r = 0; r < N; r++) for (c = 0; c + nc <= N; c++){
        var okRun = true; for (var j = 0; j < nc; j++) if (d.room[r][c + j] !== rid || d.blkV[r][c + j]){ okRun = false; break; }
        if (!okRun) continue;
        var sc = Math.abs(r + 0.5 - cyr) * 10 + c * 0.01;
        if (sc < score){ score = sc; best = { r: r, c: c, nc: nc, lines: lines, fs: fsPx }; }
      }
    }
    if (!best){
      var p0 = pts[Math.floor(pts.length / 2)];
      best = { r: p0[0], c: p0[1], nc: 1, lines: up.split(' ').slice(0, 2), fs: 4.2 * 0.3528 * PXPMM };
    }
    var cx = AXL + (best.c + best.nc / 2) * cellPx, cyy = AXL + (best.r + 0.5) * cellPx, lh = best.fs * 1.12;
    lblFont(best.fs);
    try { ctx.letterSpacing = Math.round(best.fs * 0.05) + 'px'; } catch (e){}
    best.lines.forEach(function(l, n){
      var yy = cyy + (n - (best.lines.length - 1) / 2) * lh;
      ctx.lineWidth = best.fs * 0.3; ctx.strokeStyle = 'rgba(247,242,226,0.92)'; ctx.lineJoin = 'round';
      ctx.strokeText(l, cx, yy);
      ctx.fillStyle = isCrime ? '#b32433' : '#111111';
      ctx.fillText(l, cx, yy);
    });
    try { ctx.letterSpacing = '0px'; } catch (e){}
  });
  ctx.restore();
  return cv;
}

/* ---------- the yellow Detective's Memo, drawn tilted like the book ---------- */
function renderMemoCanvas(text, wMm, hMm, pxMm){
  var w = Math.round(wMm * pxMm), h = Math.round(hMm * pxMm);
  var cv = document.createElement('canvas'); cv.width = w + 60; cv.height = h + 44;
  var ctx = cv.getContext('2d');
  ctx.translate((cv.width - w) / 2, (cv.height - h) / 2);
  ctx.rotate(-2.2 * Math.PI / 180);
  ctx.fillStyle = 'rgba(0,0,0,0.32)'; ctx.fillRect(10, 12, w, h);   // hard offset shadow, like .memo
  ctx.fillStyle = '#fff3a0'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(255,255,255,0.55)';                          // the tape strip
  ctx.fillRect(w / 2 - w * 0.14, -h * 0.085, w * 0.28, h * 0.17);
  ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = 1.5;
  ctx.strokeRect(w / 2 - w * 0.14, -h * 0.085, w * 0.28, h * 0.17);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#5a4f12';
  ctx.font = '800 ' + Math.round(pxMm * 2.7) + 'px Arial, sans-serif';
  try { ctx.letterSpacing = Math.round(pxMm * 0.3) + 'px'; } catch (e){}
  ctx.fillText('DETECTIVE\u2019S MEMO', w / 2, h * 0.17);
  try { ctx.letterSpacing = '0px'; } catch (e){}
  ctx.font = 'italic ' + Math.round(pxMm * 2.2) + 'px Georgia, "Times New Roman", serif';
  ctx.fillStyle = '#2b2712';
  var maxW = w * 0.88, lh = pxMm * 3.3, y = h * 0.36;
  var words = ('\u201C' + String(text || '') + '\u201D').split(/\s+/), line = '';
  function flush(){ if (line){ ctx.fillText(line, w / 2, y); y += lh; line = ''; } }
  for (var i = 0; i < words.length; i++){
    var t2 = line ? line + ' ' + words[i] : words[i];
    if (ctx.measureText(t2).width > maxW && line){ flush(); t2 = words[i]; }
    line = t2;
    if (y > h * 0.94) break;
  }
  flush();
  return cv;
}

async function buildPrintPdfInner(id, JsPDF, paper){
  var cs = pdfCaseFor(id); if (!cs) throw new Error('case failed');
  var house = HOUSES[cs.house], room = ROOM, blocked = BLOCKED, living = LIVING, names = cs.names, v = cs.victim;
  var crime = house.rooms[living].name, lbl = caseLabel(id).toUpperCase(), diff = diffLabel(id).toUpperCase();
  var isXmas = id > V2BASE;
  /* snapshot everything that depends on the shared engine globals BEFORE async work */
  var clueStrs = cs.clues.map(function(c){ return { i: c.i, s: c.text(names) }; });
  var roles = cs.roles || null;
  var N = 9;
  var blkV = blocked.map(function(row, r){
    return row.map(function(b, c){ return b || (r === v.r && c === v.c) || (r === v.tr && c === v.tc); });
  });
  var floors = house.rooms.map(function(rm){ return rm.floor || 'f-wood'; });

  /* ---------- load the embedded artwork (sprites, victim, portraits, floor tiles) ---------- */
  var need = {};
  if (house.img) need['__map'] = house.img;
  else {
    house.furn.forEach(function(f){ need['art-' + f.art] = 1; });
    (house.rugs || []).forEach(function(g){ need['art-' + g.art] = 1; });
    need['art-victim'] = 1;
    floors.forEach(function(fl){ need[fl] = 1; });
  }
  names.forEach(function(n){ need['av-' + n] = 1; });
  var imgs = {};
  await Promise.all(Object.keys(need).map(function(cls){
    var src = cls === '__map' ? need[cls] : cssImageUrl(cls);
    return loadImg(src).then(function(im){ if (im) imgs[cls] = im; });
  }));

  /* ---------- jsPDF document ---------- */
  var doc = new JsPDF({unit: 'mm', format: paper === 'letter' ? 'letter' : 'a4', orientation: 'portrait', compress: true});
  var PW = doc.internal.pageSize.getWidth(), PH = doc.internal.pageSize.getHeight(), M = 12, CW = PW - 2 * M, MM = 0.3528;
  var INK = [26, 26, 24], PAPER = [228, 230, 214], RED = [214, 40, 57], WALLC = [42, 47, 55];
  var WHITE = [255, 255, 255], GREYL = [186, 182, 168];
  var GREENL = [126, 213, 158], AMBER = [224, 138, 0], GREEN = [47, 160, 94], SLATE = [109, 122, 140];
  var SUSCOL = [[230, 57, 70], [47, 160, 94], [52, 110, 205], [224, 138, 0], [134, 79, 183], [23, 141, 163], [191, 84, 48], [199, 68, 124]];
  function fillC(a){ doc.setFillColor(a[0], a[1], a[2]); }
  function strokeC(a){ doc.setDrawColor(a[0], a[1], a[2]); }
  function font(fs, o){ doc.setFont(o && o.serif ? 'times' : 'helvetica', o && o.b ? 'bold' : (o && o.i ? 'italic' : 'normal')); doc.setFontSize(fs); }
  function T(s, x, y, fs, o){
    o = o || {}; font(fs, o);
    if (o.c) doc.setTextColor(o.c[0], o.c[1], o.c[2]); else doc.setTextColor(o.g == null ? INK[0] : o.g, o.g == null ? INK[1] : o.g, o.g == null ? INK[2] : o.g);
    doc.text(pdfText(s), x, y + fs * 0.1267, {align: o.a || 'left'});
  }
  function W_(s, fs, o){ font(fs, o); return doc.getTextWidth(pdfText(s)); }
  function wrap(s, fs, w, o){ font(fs, o); return doc.splitTextToSize(pdfText(s), w); }
  function hatch(x, y, s, gap){
    strokeC([150, 146, 138]); doc.setLineWidth(0.14);
    for (var t = gap; t < 2 * s; t += gap){
      if (t <= s) doc.line(x + t, y, x, y + t); else doc.line(x + s, y + (t - s), x + (t - s), y + s);
    }
  }
  function vicIcon(x, y, s){
    var u = s * 0.62 / 24, cx = x + s / 2, cy = y + s / 2;
    function P(px, py){ return [cx + (px - 12) * u, cy + (py - 9.7) * u]; }
    strokeC(RED); doc.setLineWidth(0.5); doc.setLineCap('round');
    doc.circle(cx, cy + (5 - 9.7) * u, 2.6 * u, 'S');
    var b1 = P(12, 8), b2 = P(12, 16);
    doc.line(b1[0], b1[1], b2[0], b2[1]);
    var a1 = P(6, 11), a2 = P(12, 9), a3 = P(18, 11);
    doc.line(a1[0], a1[1], a2[0], a2[1]); doc.line(a2[0], a2[1], a3[0], a3[1]);
    var l1 = P(8.5, 22), l2 = P(12, 16), l3 = P(15.5, 22);
    doc.line(l1[0], l1[1], l2[0], l2[1]); doc.line(l2[0], l2[1], l3[0], l3[1]);
    doc.setLineCap('butt');
  }

  doc.setProperties({title: 'DEADOKU House File ' + lbl, subject: 'Murder mystery logic puzzle', author: 'DEADOKU (deadoku.com)', keywords: 'deadoku, murder mystery sudoku, printable logic puzzle'});

  /* ---------- dossier page background + frame ---------- */
  fillC(PAPER); doc.rect(0, 0, PW, PH, 'F');
  strokeC(WALLC); doc.setLineWidth(0.6); doc.rect(5.5, 5.5, PW - 11, PH - 11);
  doc.setLineWidth(0.2); doc.rect(7, 7, PW - 14, PH - 14);

  /* ---------- header: HOUSE FILE N\u00b0X + italic subtitle ---------- */
  var diffCol = diff.indexOf('EASY') === 0 ? GREEN : (diff.indexOf('MEDIUM') === 0 ? AMBER : (diff.indexOf('HARD') === 0 ? RED : SLATE));
  T('HOUSE FILE N\u00b0' + (isXmas ? 'X' : '') + caseNo(id), M + 1, 15.2, 25, {b: 1, serif: 1});
  var chipTxt = 'DIFFICULTY: ' + diff;
  var chw = W_(chipTxt, 7.6, {b: 1}) + 6, chx = PW - M - chw;
  fillC(diffCol); doc.roundedRect(chx, 10.4, chw, 6.4, 1.2, 1.2, 'F');
  T(chipTxt, chx + chw / 2, 13.6, 7.6, {b: 1, c: WHITE, a: 'center'});
  T('DEADOKU \u00b7 deadoku.com', PW - M, 19.6, 7.2, {a: 'right', g: 110});
  var subLines = wrap('\u201C' + cs.flavor + '\u201D', 9.6, CW - 6, {serif: 1, i: 1}).slice(0, 2);
  var sy = 21.6;
  subLines.forEach(function(l){ T(l, M + 1, sy, 9.6, {serif: 1, i: 1, g: 70}); sy += 4.2; });
  var headEnd = Math.max(sy + 0.5, 25.5);
  strokeC(WALLC); doc.setLineWidth(0.8); doc.line(M, headEnd, PW - M, headEnd);
  doc.setLineWidth(0.25); doc.line(M, headEnd + 1.1, PW - M, headEnd + 1.1);

  /* ---------- upper row: plan (left) + grid & memo (right) ---------- */
  var upperY = headEnd + 4.5;
  var rowsBottom = PH - 46;
  var budget = rowsBottom - upperY;
  var memoH = budget >= 215 ? 26 : 22;
  var gCell = Math.max(6.5, Math.min(9.2, (budget - 6.5 - 4.5 - memoH - 2 - 7.5 - 86) / 9));
  var planS = Math.min(84, CW - 11 - 9 * gCell, budget - 14);
  var planMm = planS / (9 + 1.1);   // canvas margins are 0.55 cell each side
  var cellPx = Math.max(80, Math.round(planMm * 12.7));   // ~320 dpi on paper
  var d = {
    house: house, room: room, living: living, victim: v, blkV: blkV,
    floors: floors, imgs: imgs, mapImg: imgs.__map || null,
    cellMm: planMm
  };
  var planCv = renderPlanCanvas(d, cellPx);
  var planX = M, planY = upperY + 2;
  doc.addImage(planCv.toDataURL('image/png'), 'PNG', planX, planY, planS, planS);
  fillC(RED); doc.rect(planX, planY + planS + 1.8, 2.4, 2.4, 'F');
  T('CRIME SCENE: THE ' + crime.toUpperCase(), planX + 3.8, planY + planS + 3, 8.6, {b: 1});

  /* deduction grid (right column) */
  var colX = M + planS + 7, colW = PW - M - colX;
  T('YOUR DEDUCTION GRID', colX, upperY + 2.6, 9, {b: 1});
  var gx = colX + 3, gy = upperY + 10.5, cell = gCell;
  for (var rr = 0; rr < N; rr++) for (var cc = 0; cc < N; cc++){
    var x = gx + cc * cell, yy = gy + rr * cell;
    var isV = (rr === v.r && cc === v.c) || (rr === v.tr && cc === v.tc);
    if (blocked[rr][cc]){ fillC([222, 218, 210]); doc.rect(x, yy, cell, cell, 'F'); hatch(x, yy, cell, 1.5); }
    else if (rr === v.r || cc === v.c){ fillC([250, 224, 228]); doc.rect(x, yy, cell, cell, 'F'); }
    else { fillC(WHITE); doc.rect(x, yy, cell, cell, 'F'); }
    if (isV){ fillC([242, 207, 211]); strokeC(WALLC); doc.setLineWidth(0.25); doc.rect(x, yy, cell, cell, 'FD'); vicIcon(x, yy, cell); }
  }
  strokeC([196, 196, 196]); doc.setLineWidth(0.16);
  for (var i2 = 1; i2 < N; i2++){
    doc.line(gx + i2 * cell, gy, gx + i2 * cell, gy + 9 * cell);
    doc.line(gx, gy + i2 * cell, gx + 9 * cell, gy + i2 * cell);
  }
  strokeC(WALLC); doc.setLineWidth(0.9); doc.rect(gx, gy, 9 * cell, 9 * cell);
  for (i2 = 0; i2 < N; i2++){
    T(COLS[i2], gx + (i2 + 0.5) * cell, gy - 2.5, 7.4, {b: 1, a: 'center'});
    T(String(i2 + 1), gx - 2.6, gy + (i2 + 0.5) * cell, 7.4, {b: 1, a: 'center'});
  }
  /* yellow memo below the grid */
  var memoW = colW, memoY = gy + 9 * cell + 4.5;
  var memoCv = renderMemoCanvas(cs.memo, memoW - 6, memoH, 10);
  doc.addImage(memoCv.toDataURL('image/png'), 'PNG', colX, memoY - 2, memoW, memoH + 2);

  /* ---------- suspect cards: 2 columns x 4 rows, real portraits ---------- */
  var cardW = (CW - 6) / 2, cardXs = [M, M + cardW + 6];
  var memoBottom = memoY - 2 + memoH + 2;
  var cardsTop = Math.max(planY + planS, memoBottom) + 7.5;
  var rowH = Math.max(18, (rowsBottom - cardsTop - 3 * 2) / 4);
  for (var ci = 0; ci < 8; ci++){
    var colI = ci < 4 ? 0 : 1, rowI = ci % 4;
    var cx0 = cardXs[colI], cy0 = cardsTop + rowI * (rowH + 2);
    var sc = SUSCOL[ci];
    fillC(WHITE); strokeC(WALLC); doc.setLineWidth(0.45); doc.roundedRect(cx0, cy0, cardW, rowH, 1.8, 1.8, 'FD');
    /* portrait */
    var ps = rowH - 6, px = cx0 + 3.2, py = cy0 + 3;
    var pim = imgs['av-' + names[ci]], pc = canvasOf(pim);
    if (pc){
      var sc2 = Math.min(ps / pc.width, ps / pc.height), dw = pc.width * sc2, dh = pc.height * sc2;
      doc.addImage(pc.toDataURL('image/png'), 'PNG', px + (ps - dw) / 2, py + (ps - dh) / 2, dw, dh);
    } else {
      fillC(sc); doc.circle(px + ps / 2, py + ps / 2, ps / 2, 'F');
      T(names[ci].charAt(0).toUpperCase(), px + ps / 2, py + ps / 2, 13, {b: 1, c: WHITE, a: 'center'});
    }
    fillC(sc); doc.circle(px + ps - 0.4, py + ps - 0.4, 2.5, 'F');
    doc.setLineWidth(0.5); strokeC(WHITE); doc.circle(px + ps - 0.4, py + ps - 0.4, 2.5, 'S');
    T(String(ci + 1), px + ps - 0.4, py + ps - 0.36, 8, {b: 1, c: WHITE, a: 'center'});
    /* name + role */
    var tx = px + ps + 5, tw = cardW - (tx - cx0) - 3.5;
    T(names[ci].toUpperCase(), tx, cy0 + 4.4, 10, {b: 1});
    if (roles && roles[ci]) T('(' + roles[ci] + ')', tx + W_(names[ci].toUpperCase(), 10, {b: 1}) + 1.8, cy0 + 4.4, 7.6, {i: 1, g: 110});
    /* clues with colored bullets, auto-shrunk to fit */
    var availH = rowH - 8.2, y0 = cy0 + 9.4, best2 = null;
    var sizes = [7.3, 6.9, 6.5, 6.1];
    for (var f2 = 0; f2 < sizes.length; f2++){
      var cfs = sizes[f2], tot = 0, blocks = [];
      clueStrs.filter(function(q){ return q.i === ci; }).forEach(function(q){
        var ls = wrap(q.s, cfs, tw - 3.5); tot += ls.length * (cfs * MM * 1.22) + 0.9; blocks.push(ls);
      });
      if (tot <= availH || f2 === sizes.length - 1){ best2 = {fs: cfs, blocks: blocks}; break; }
    }
    var yy2 = y0, lh2 = best2.fs * MM * 1.22;
    best2.blocks.forEach(function(ls){
      fillC(sc); doc.circle(tx + 1.5, yy2 - 0.3, 0.55, 'F');
      var show = ls;
      if (yy2 + (ls.length - 1) * lh2 > cy0 + rowH - 3 && ls.length > 1){
        var keep = Math.max(1, Math.floor((cy0 + rowH - 3 - yy2) / lh2 + 0.01));
        show = ls.slice(0, keep); show[show.length - 1] += ' \u2026';
      }
      show.forEach(function(l){ T(l, tx + 3.5, yy2, best2.fs); yy2 += lh2; });
      yy2 += 0.9;
    });
  }

  /* ---------- rule reminder + answer box ---------- */
  var ry = rowsBottom + 5.5;
  T('Nobody shares a row or a column, victim included. Grey squares are already taken (furniture or victim).', PW / 2, ry, 7.6, {i: 1, a: 'center', g: 90});
  var ay = ry + 6.4;
  T('THE KILLER IS:', M + 1, ay, 11, {b: 1, serif: 1});
  strokeC(RED); doc.setLineWidth(0.45);
  doc.line(M + 1 + W_('THE KILLER IS:', 11, {b: 1, serif: 1}) + 2.5, ay + 1.7, M + 104, ay + 1.7);
  var sqX = PW - M - 24.5;
  T('SQUARE:', sqX - 3.5, ay, 10, {b: 1, a: 'right', serif: 1});
  for (var bi = 0; bi < 2; bi++){
    var bx0 = sqX + bi * 8.2;
    fillC(WHITE); strokeC(WALLC); doc.setLineWidth(0.5); doc.rect(bx0, ay - 3.4, 7, 7, 'FD');
  }
  T('write the column letter and row number', sqX - 3.5, ay + 4.6, 6.6, {i: 1, a: 'right', g: 110});

  /* ---------- footer banner: book title + Amazon QR ---------- */
  var BANDH = 19, bandY = PH - 8 - BANDH;
  var SITE_URL = 'https://deadoku.com/';
  var bookUrl = isXmas ? (AMAZON_URL_V2 || SITE_URL) : (AMAZON_URL || SITE_URL);
  var bookTitle = isXmas ? 'DEADOKU \u2014 VOLUME 2 \u00b7 CHRISTMAS EDITION' : 'DEADOKU \u2014 VOLUME 1 \u00b7 100+ MURDER MYSTERY LOGIC PUZZLES';
  fillC(INK); doc.roundedRect(M, bandY, CW, BANDH, 2, 2, 'F');
  fillC(RED); doc.rect(M + 2, bandY + 2.6, 1.5, BANDH - 5.2, 'F');
  T(bookTitle, M + 6, bandY + 7.2, 9.5, {b: 1, c: WHITE});
  T('SCAN THE QR CODE TO ORDER THE PAPERBACK \u00b7 PLAY FREE AT DEADOKU.COM', M + 6, bandY + 12.3, 7.2, {b: 1, c: GREENL});
  var qrS = BANDH - 1.6, qrX = PW - M - qrS - 0.8, qrY = bandY + 0.8, qok = false;
  try {
    var qq = qrcode(0, 'M'); qq.addData(bookUrl); qq.make();
    var n = qq.getModuleCount(), quiet = 2, units = n + quiet * 2, s3 = qrS / units;
    fillC(WHITE); doc.roundedRect(qrX, qrY, qrS, qrS, 1, 1, 'F');
    fillC(INK);
    for (var qr2r = 0; qr2r < n; qr2r++) for (var qr2c = 0; qr2c < n; qr2c++) if (qq.isDark(qr2r, qr2c)) doc.rect(qrX + (quiet + qr2c) * s3, qrY + (quiet + qr2r) * s3, s3 + 0.02, s3 + 0.02, 'F');
    qok = true;
  } catch (e){ qok = false; }
  if (!qok){
    fillC(WHITE); doc.roundedRect(qrX, qrY, qrS, qrS, 1, 1, 'F');
    T('deadoku.com', qrX + qrS / 2, qrY + qrS / 2, 7, {b: 1, a: 'center'});
  }
  return doc;
}

var pdfBusy = false;
function pdfStatus(msg, bad){ var el = $('pdfStatus'); if (!el) return; el.textContent = msg || ''; el.classList.toggle('bad', !!bad); }
function generatePdf(id){
  if (id > V3BASE && validId(id)){ if ($('lunaView')) lzPrintCase(id); else location.href = '/play/?vol=3&case=' + (id - V3BASE) + '&print=1'; return; }
  if (pdfBusy || !validId(id)) return;
  pdfBusy = true;
  var btns = [$('pdfGo'), $('pdfRandom'), $('btnPrint')];
  btns.forEach(function(b){ if (b) b.disabled = true; });
  pdfStatus('Building ' + caseLabel(id) + '\u2026');
  var paper = ($('pdfPaper') && $('pdfPaper').value) || 'a4';
  return loadJsPdf()
    .then(function(Ctor){ return new Promise(function(res){ setTimeout(function(){ res(Ctor); }, 40); }); })
    .then(function(Ctor){
      return buildPrintPdf(id, Ctor, paper).then(function(doc2){
        var name = pdfFileName(id);
        doc2.save(name);
      pdfStatus('\u2713 Downloaded ' + name + '. Print at 100% / "Actual size".');
      toast('PDF ready: ' + caseLabel(id));
      });
    })
    .catch(function(err){ if (window.console) console.error(err); pdfStatus('Sorry, the PDF could not be created. Check your connection and try again.', true); toast('PDF failed \u2014 please try again'); })
    .then(function(){ pdfBusy = false; btns.forEach(function(b){ if (b) b.disabled = false; }); });
}
function fillPdfSelect(){
  var sel = $('pdfCase'); if (!sel) return;
  var h = '<optgroup label="Volume 1 \u2013 Classic mysteries">', i, id;
  for (i = 0; i <= TOTAL; i++) h += '<option value="' + i + '">' + caseLabel(i) + ' \u2013 ' + diffLabel(i) + '</option>';
  h += '</optgroup>';
  if (V2.cases.length){
    h += '<optgroup label="Volume 2 \u2013 Christmas edition">';
    for (i = 1; i <= V2.cases.length; i++){ id = V2BASE + i; h += '<option value="' + id + '">' + caseLabel(id) + ' \u2013 ' + diffLabel(id) + '</option>'; }
    h += '</optgroup>';
  }
  if (V3.cases.length){
    h += '<optgroup label="Volume 3 \u2013 Where is Luna? (cats)">';
    for (i = 1; i <= V3.cases.length; i++){ id = V3BASE + i; h += '<option value="' + id + '">' + caseLabel(id) + ' \u2013 ' + diffLabel(id) + '</option>'; }
    h += '</optgroup>';
  }
  sel.innerHTML = h; sel.value = '0';
}
function defaultPaper(){
  var p = lsGet('deadoku.paper'); if (p === 'a4' || p === 'letter') return p;
  return /^(en-us|en-ca|es-mx|es-us|en-ph)/i.test(navigator.language || '') ? 'letter' : 'a4';
}
function wireExtras(){
  var paper = $('pdfPaper');
  if (paper){ paper.value = defaultPaper(); paper.addEventListener('change', function(){ lsSet('deadoku.paper', paper.value); }); }
  fillPdfSelect();
  if ($('pdfGo')) $('pdfGo').addEventListener('click', function(){ generatePdf(+$('pdfCase').value); });
  if ($('pdfRandom')) $('pdfRandom').addEventListener('click', function(){
    var ids = allCaseIds(), cur = +$('pdfCase').value, id;
    do { id = ids[Math.floor(Math.random() * ids.length)]; } while (id === cur && ids.length > 1);
    $('pdfCase').value = String(id); generatePdf(id);
  });
  if ($('btnPrint')) $('btnPrint').addEventListener('click', function(){ if (S) generatePdf(S.id); });
  if ($('winShare')) $('winShare').addEventListener('click', shareResult);
  Array.prototype.forEach.call(document.querySelectorAll('a[data-buy]'), function(a){
    if (a.dataset.buy === '3'){ if (AMAZON_URL_V3) a.href = AMAZON_URL_V3; else soonLink(a, 'Volume 3 \u2014 Coming soon'); return; }
    var u = a.dataset.buy === '2' ? AMAZON_URL_V2 : AMAZON_URL; if (u) a.href = u;
  });
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[data-opencase]'); if (!a) return;
    e.preventDefault(); var id = +a.dataset.opencase; if (!validId(id)) return;
    VOL = id > V3BASE ? 3 : (id > V2BASE ? 2 : 1); buildHome();
    try { openCase(id); } catch(err){ console.error(err); toast('Could not open that case'); }
  });
  var pc = $('printcase');
  if (pc && 'IntersectionObserver' in window){
    var io = new IntersectionObserver(function(en){ if (en.some(function(x){ return x.isIntersecting; })){ io.disconnect(); loadJsPdf().catch(function(){}); } }, {rootMargin: '500px'});
    io.observe(pc);
  }
}

/* ---------------------------------------------------------------- wiring */
function wire(){
  if (!$('pboard')) return;
  $('pboard').addEventListener('click', function(e){
    var el = e.target.closest('.pc'); if (!el) return;
    var r = +el.dataset.r, c = +el.dataset.c;
    tapCell(r,c);
  });
  $('mapBoard').addEventListener('click', function(e){
    var rc = e.currentTarget.getBoundingClientRect();
    var c = Math.floor((e.clientX-rc.left)/rc.width*9), r = Math.floor((e.clientY-rc.top)/rc.height*9);
    if (r<0||r>8||c<0||c>8) return; tapCell(r,c);
  });
  $('keypad').addEventListener('click', function(e){
    var b = e.target.closest('.key'); if (!b) return; enter(+b.dataset.k, true);
  });
  $('slist').addEventListener('click', function(e){
    var b = e.target.closest('.scard'); if (!b) return; var i = +b.dataset.i;
    if (S.sel){ enter(i+1, true); return; }
    if (b.classList.contains('placed')){
      pushUndo(); clearFlags();
      for (var rr=0;rr<9;rr++) for (var cc=0;cc<9;cc++) if (S.grid[rr][cc] === i+1){ S.grid[rr][cc] = 0; S.hinted.delete(rr*9+cc); }
      S.armed = i+1; paintAll(); toast('Lifted '+S.names[i]+' \u2014 tap a new square'); return;
    }
    enter(i+1);
  });
  $('armbar').addEventListener('click', function(e){ if (e.target.closest('#armCancel')){ S.armed = 0; paintAll(); } });
  $('btnPencil').addEventListener('click', function(){ S.pencil = !S.pencil; this.setAttribute('aria-pressed', S.pencil); toast(S.pencil ? 'Notes on — numbers become pencil marks' : 'Notes off'); });
  $('btnUndo').addEventListener('click', undo);
  $('btnHint').addEventListener('click', hint);
  $('btnReset').addEventListener('click', resetBoard);
  $('btnFaces').addEventListener('click', function(){ S.faces = !S.faces; lsSet('deadoku.faces2', S.faces?'1':'0'); this.setAttribute('aria-pressed', S.faces); cells.forEach(function(el){ el._h = null; }); paintAll(); });
  $('btnVlines').addEventListener('click', function(){ S.vlines = !S.vlines; this.setAttribute('aria-pressed', S.vlines); $('pboard').classList.toggle('vlines', S.vlines); });
  $('btnCheck').addEventListener('click', check);
  $('btnBack').addEventListener('click', goHome);
  $('winAgain').addEventListener('click', nextCase);
  $('winClose').addEventListener('click', goHome);
  $('winX').addEventListener('click', closeWin);
  $('win').addEventListener('close', function(){ if (stopConfetti){ stopConfetti(); stopConfetti = null; } });
  $('win').addEventListener('click', function(e){ if (e.target === this) closeWin(); });

  document.addEventListener('keydown', function(e){
    if (!S || $('win').open || $('playView').hidden) return;
    var t = e.target; if (t && t.closest && t.closest('input,textarea,select,[contenteditable="true"]')) return;
    if (e.metaKey || e.altKey) return;
    if (e.ctrlKey){ if (e.key.toLowerCase() === 'z'){ e.preventDefault(); undo(); } return; }
    var inGame = t && t.closest && t.closest('#play'), onBody = (t === document.body || !t || t === document.documentElement);
    if (!inGame && !onBody) return;
    var k = e.key;
    if (/^[1-8]$/.test(k)){ if (S.sel){ e.preventDefault(); enter(+k); } else if (inGame) toast('Tap a square on the grid first'); return; }
    if (k === '9'){ toast('9 is the victim — already on the floor. Suspects are numbered 1–8.'); return; }
    if (k === 'Backspace' || k === 'Delete' || k === '0'){ if (S.sel){ e.preventDefault(); enter(0); } return; }
    if (k === 'ArrowUp'){ if (inGame || S.sel){ e.preventDefault(); move(-1,0); } return; }
    if (k === 'ArrowDown'){ if (inGame || S.sel){ e.preventDefault(); move(1,0); } return; }
    if (k === 'ArrowLeft'){ if (inGame || S.sel){ e.preventDefault(); move(0,-1); } return; }
    if (k === 'ArrowRight'){ if (inGame || S.sel){ e.preventDefault(); move(0,1); } return; }
    if (k === 'n' || k === 'N' || k === 'p' || k === 'P'){ $('btnPencil').click(); return; }
    if (k === 'Escape'){ if (S.sel || S.armed){ S.sel = null; S.armed = 0; paintAll(); } return; }
  });

  var rt = 0;
  var onSize = function(){ clearTimeout(rt); rt = setTimeout(function(){ if (S) renderMap(false); }, 120); };
  if ('ResizeObserver' in window) new ResizeObserver(onSize).observe($('mapHost')); else window.addEventListener('resize', onSize);

}


/* ================================================================ v10: VOLUME 3 - WHERE IS LUNA? (cat logic puzzles) ================================================================
   80 puzzles generated by the "Where is Luna?" book tool (every case verified: exactly one solution). The data lives in window.V3PACK.
   Rules: eight cats, one per row and column, never on furniture. The one empty row and the one empty column cross at Luna. */
var V3 = window.V3PACK || {cases: [], furn: {}, cats: {}, rugs: {}, names: {}, roles: {}, dims: {}, floors: ''};
var LZ = {on: false, n: 0, C: null, S: null, tm: 0, sel: null, armed: -1, notes: false, cell: 48, order: [], ro: null};
var LZ_COLS = 'ABCDEFGHI', LZ_ROOMS = 'abcdefghij';
var LZ_TEX = {'f-wood': 1, 'f-wood2': 1, 'f-carpet': 1, 'f-check': .5, 'f-wrap': 1, 'f-green': 1, 'f-snow': 1, 'f-snow2': 1, 'f-patio': 1, 'f-deck': 1, 'f-ice': 1};
var LZ_TINT = {snowball: '#ffd6e0', mocha: '#bfe3df', smokey: '#ffe9a8', patches: '#d4ecc8', shadow: '#cfe0ff', tiger: '#ffe0bf', coco: '#e9dccd', pebble: '#d9e3ea', maple: '#efe3b8', peach: '#d2f0e4', misty: '#dbd9f2', luna: '#e6d6f7'};
var LZ_NUM = {one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8};
var LZ_PALS = [
  ['#ffd9a8', '#ffc4a3', '#fbe3b0', '#f5c9b8', '#ffe0b8', '#f7d2a0'],
  ['#f0a35e', '#e58a3a', '#d9824a', '#c97a3a', '#e8953f', '#d68c52'],
  ['#3a2417', '#4a2a16', '#2f1d14', '#41281a', '#35221a', '#4b3020']];
function lzCellName(r, c){ return LZ_COLS.charAt(c) + (r + 1); }
function lzCap(s){ return s.charAt(0).toUpperCase() + s.slice(1); }
function lzEsc(s){ return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function lzU(n){ return 'calc(var(--cell)*' + n + ')'; }

/* ---- artwork css (floors, furniture, rugs, cat portraits) ---- */
(function(){
  if (!V3.cases.length) return;
  var css = (V3.floors || '').replace(/^\s*\.(f-[a-z0-9]+)/gm, '.lz-board .$1'), k;
  for (k in V3.furn) css += '.lza-' + k + '{background-image:url("' + V3.furn[k] + '")}';
  for (k in V3.rugs) css += '.lza-' + k + '{background-image:url("' + V3.rugs[k] + '")}';
  for (k in V3.cats) css += '.lzc-' + k + '{background-image:url("' + V3.cats[k] + '")}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
})();

/* ---- the printed sentences, parsed (same grammar as the book tool's independent checker) ---- */
function lzParse(C, s){
  var roomAt = function(r, c){ return C.rooms[C.room[r * 9 + c]]; };
  var inside = function(r, c){ return !roomAt(r, c).out; };
  var furn = function(name){ for (var k = 0; k < C.furn.length; k++) if (C.furn[k].name === name){ var f = C.furn[k]; return [f.c, f.r, f.w, f.h]; } throw new Error('unknown furniture ' + name); };
  var U = function(i, f){ return {i: +i, f: f}; }, B = function(i, j, f){ return {i: +i, j: +j, f: f}; };
  var m;
  if ((m = s.match(/^P(\d) is somewhere (north|south)(west|east) of P(\d)\.$/)))
    return B(m[1], m[4], function(a, b, x, y){ return (m[2] === 'north' ? a < x : a > x) && (m[3] === 'west' ? b < y : b > y); });
  if ((m = s.match(/^P(\d) is in the same room as P(\d)\.$/))) return B(m[1], m[2], function(a, b, x, y){ return roomAt(a, b) === roomAt(x, y); });
  if ((m = s.match(/^P(\d) is in a different room from P(\d)\.$/))) return B(m[1], m[2], function(a, b, x, y){ return roomAt(a, b) !== roomAt(x, y); });
  if ((m = s.match(/^P(\d) and P(\d) are both inside the house\.$/))) return B(m[1], m[2], function(a, b, x, y){ return inside(a, b) && inside(x, y); });
  if ((m = s.match(/^P(\d) and P(\d) are both out in the yard\.$/))) return B(m[1], m[2], function(a, b, x, y){ return !inside(a, b) && !inside(x, y); });
  if ((m = s.match(/^P(\d) is inside the house, but P(\d) is out in the yard\.$/))) return B(m[1], m[2], function(a, b, x, y){ return inside(a, b) && !inside(x, y); });
  if ((m = s.match(/^P(\d) is out in the yard, but P(\d) is inside the house\.$/))) return B(m[1], m[2], function(a, b, x, y){ return !inside(a, b) && inside(x, y); });
  if ((m = s.match(/^P(\d) is (somewhere due|(?:one square|\w+ squares)) (north|south|east|west) of the (.+)\.$/))){
    var F = furn(m[4]), c0 = F[0], r0 = F[1], w = F[2], hh = F[3], d = m[3];
    var dist = function(r, c){
      if (d === 'north' || d === 'south'){ if (c < c0 || c >= c0 + w) return 0; return d === 'north' ? Math.max(0, r0 - r) : Math.max(0, r - (r0 + hh - 1)); }
      if (r < r0 || r >= r0 + hh) return 0; return d === 'west' ? Math.max(0, c0 - c) : Math.max(0, c - (c0 + w - 1));
    };
    if (m[2] === 'somewhere due') return U(m[1], function(r, c){ return dist(r, c) > 0; });
    var n = LZ_NUM[m[2].split(' ')[0]]; return U(m[1], function(r, c){ return dist(r, c) === n; });
  }
  if ((m = s.match(/^P(\d) is next to the (.+)\.$/))){
    var G = furn(m[2]), gc = G[0], gr = G[1], gw = G[2], gh = G[3];
    return U(m[1], function(r, c){
      if (roomAt(r, c) !== roomAt(gr, gc)) return false;
      for (var y = gr; y < gr + gh; y++) for (var x = gc; x < gc + gw; x++) if (Math.abs(y - r) + Math.abs(x - c) === 1) return true;
      return false;
    });
  }
  if ((m = s.match(/^P(\d) is in the same (row|column) as the (.+)\.$/))){
    var H = furn(m[3]), hc = H[0], hr = H[1], hw = H[2], hhh = H[3];
    return U(m[1], m[2] === 'row' ? function(r){ return r >= hr && r < hr + hhh; } : function(r, c){ return c >= hc && c < hc + hw; });
  }
  if ((m = s.match(/^P(\d) is inside the house\.$/))) return U(m[1], inside);
  if ((m = s.match(/^P(\d) is out in the snowy yard\.$/))) return U(m[1], function(r, c){ return !inside(r, c); });
  if ((m = s.match(/^P(\d) is in the top row \(the north edge of the map\)\.$/))) return U(m[1], function(r){ return r === 0; });
  if ((m = s.match(/^P(\d) is in the bottom row \(the south edge of the map\)\.$/))) return U(m[1], function(r){ return r === 8; });
  if ((m = s.match(/^P(\d) is in the far-left column \(the west edge of the map\)\.$/))) return U(m[1], function(r, c){ return c === 0; });
  if ((m = s.match(/^P(\d) is in the far-right column \(the east edge of the map\)\.$/))) return U(m[1], function(r, c){ return c === 8; });
  if ((m = s.match(/^P(\d) is in column ([A-I])\.$/))) return U(m[1], function(r, c){ return c === LZ_COLS.indexOf(m[2]); });
  if ((m = s.match(/^P(\d) is in row (\d)\.$/))) return U(m[1], function(r){ return r === +m[2] - 1; });
  if ((m = s.match(/^P(\d) is (not )?in the (.+)\.$/))){
    var known = C.rooms.some(function(x){ return x.name === m[3]; }); if (!known) throw new Error('unknown room ' + m[3]);
    return U(m[1], m[2] ? function(r, c){ return roomAt(r, c).name !== m[3]; } : function(r, c){ return roomAt(r, c).name === m[3]; });
  }
  throw new Error('unparsed sentence: ' + s);
}

/* ---- one case, built from the pack (cached) ---- */
function lzCase(n){
  var d = V3.cases[n - 1]; if (!d) return null;
  if (d._c) return d._c;
  var C = {n: n, d: d, lv: d.lv - 1, rooms: d.rooms.map(function(r){ return {name: r[0], floor: r[1], out: !!r[2]}; }), room: [], blocked: [], furn: [], doors: d.doors, rugs: d.rugs, sol: d.pos};
  var r, c, y, x;
  for (r = 0; r < 9; r++) for (c = 0; c < 9; c++){ C.room[r * 9 + c] = LZ_ROOMS.indexOf(d.map[r].charAt(c)); C.blocked[r * 9 + c] = 0; }
  d.furn.forEach(function(f){
    var o = {art: f[0], c: f[1], r: f[2], w: f[3], h: f[4], rot: f[5] || 0, name: V3.names[f[0]] || f[0]}; C.furn.push(o);
    for (y = o.r; y < o.r + o.h; y++) for (x = o.c; x < o.c + o.w; x++) C.blocked[y * 9 + x] = 1;
  });
  C.names = d.cast.map(lzCap);
  C.clues = d.clues.map(function(cl){
    var t = cl[1]; C.names.forEach(function(nm, k){ t = t.replace(new RegExp('\\b' + nm + '\\b', 'g'), 'P' + k); });
    return {i: cl[0], text: cl[1], rule: lzParse(C, t)};
  });
  C.lunaRoom = C.room[d.luna[0] * 9 + d.luna[1]];
  C.finder = d.found;
  d._c = C; return C;
}

/* ---- state ---- */
function lzFresh(){ return {at: [null, null, null, null, null, null, null, null], xs: {}, hint: {}, undo: [], t: 0, hints: 0, solved: false, bad: {}, badClue: {}}; }
function lzKey(n){ return 'deadoku.l.' + n; }
function lzSave(){
  var S = LZ.S; if (!S || !LZ.C) return;
  var g = []; for (var r = 0; r < 9; r++){ g.push([0, 0, 0, 0, 0, 0, 0, 0, 0]); }
  S.at.forEach(function(p, i){ if (p) g[p[0]][p[1]] = i + 1; });
  lsSet(lzKey(LZ.n), JSON.stringify({g: g, x: Object.keys(S.xs), h: Object.keys(S.hint), t: S.t, hi: S.hints, s: S.solved}));
}
function lzRestore(n){
  var S = lzFresh(), raw = lsGet(lzKey(n));
  if (raw){ try {
    var o = JSON.parse(raw);
    for (var r = 0; r < 9; r++) for (var c = 0; c < 9; c++){ var v = o.g && o.g[r] && o.g[r][c]; if (v >= 1 && v <= 8) S.at[v - 1] = [r, c]; }
    (o.x || []).forEach(function(k){ S.xs[k] = 1; }); (o.h || []).forEach(function(k){ S.hint[k] = 1; });
    S.t = o.t || 0; S.hints = o.hi || 0; S.solved = !!o.s;
  } catch (e){} }
  return S;
}
function lzSnap(){ return JSON.stringify({a: LZ.S.at, x: LZ.S.xs, h: LZ.S.hint}); }
function lzPush(){ var S = LZ.S; S.undo.push(lzSnap()); if (S.undo.length > 80) S.undo.shift(); }
function lzUndo(){
  var S = LZ.S; if (!S || !S.undo.length){ toast('Nothing to undo'); return; }
  var o = JSON.parse(S.undo.pop()); S.at = o.a; S.xs = o.x; S.hint = o.h; S.solved = false; LZ.sel = null; LZ.armed = -1; lzClearFlags(); lzPaint();
}
function lzClearFlags(){ var S = LZ.S; S.bad = {}; S.badClue = {}; lzHideReport(); }
function lzCatAt(r, c){ var at = LZ.S.at; for (var i = 0; i < 8; i++) if (at[i] && at[i][0] === r && at[i][1] === c) return i; return -1; }

/* ---- moves ---- */
function lzPlace(i, r, c){
  var C = LZ.C, S = LZ.S;
  if (C.blocked[r * 9 + c]){ toast('That square is covered by furniture — no cat can stand there'); return false; }
  lzPush(); lzClearFlags();
  var occ = lzCatAt(r, c); if (occ >= 0 && occ !== i) S.at[occ] = null;
  S.at[i] = [r, c]; delete S.xs[r + ',' + c]; delete S.hint[i];
  LZ.sel = null; LZ.armed = -1; S.solved = false;
  lzPaint(); return true;
}
function lzLift(i){ lzPush(); lzClearFlags(); LZ.S.at[i] = null; delete LZ.S.hint[i]; }
function lzTrayTap(i){
  if (LZ.S.solved) return;
  if (LZ.sel){ lzPlace(i, LZ.sel[0], LZ.sel[1]); return; }
  LZ.armed = LZ.armed === i ? -1 : i;
  if (LZ.armed >= 0) toast(LZ.C.names[i] + (LZ.S.at[i] ? ' picked up — tap a new square' : ' selected — tap a square'));
  lzPaint();
}
function lzCellTap(r, c){
  var S = LZ.S, C = LZ.C; if (S.solved) return;
  if (LZ.notes){
    if (C.blocked[r * 9 + c] || lzCatAt(r, c) >= 0) return;
    lzPush(); var k = r + ',' + c; if (S.xs[k]) delete S.xs[k]; else S.xs[k] = 1; lzPaint(); return;
  }
  if (LZ.armed >= 0){ lzPlace(LZ.armed, r, c); return; }
  var occ = lzCatAt(r, c);
  if (occ >= 0){ lzLift(occ); LZ.armed = occ; LZ.sel = null; toast('Picked up ' + C.names[occ] + ' — tap a new square'); lzPaint(); return; }
  if (C.blocked[r * 9 + c]){ toast('That square is covered by furniture — no cat can stand there'); return; }
  LZ.sel = (LZ.sel && LZ.sel[0] === r && LZ.sel[1] === c) ? null : [r, c];
  lzPaint();
}
function lzClear(){
  var S = LZ.S; if (S.solved) return;
  var any = S.at.some(Boolean) || Object.keys(S.xs).length; if (!any) return;
  lzPush(); S.at = [null, null, null, null, null, null, null, null]; S.xs = {}; S.hint = {}; LZ.sel = null; LZ.armed = -1; lzClearFlags(); lzPaint(); toast('Board cleared — Undo brings it back');
}
function lzHint(){
  var S = LZ.S, C = LZ.C; if (S.solved) return;
  var i, pick = -1;
  for (i = 0; i < 8 && pick < 0; i++) if (!S.at[i]) pick = i;
  for (i = 0; i < 8 && pick < 0; i++) if (S.at[i][0] !== C.sol[i][0] || S.at[i][1] !== C.sol[i][1]) pick = i;
  if (pick < 0){ toast('Every cat is already in the right square'); return; }
  lzPush(); lzClearFlags();
  var t = C.sol[pick], occ = lzCatAt(t[0], t[1]); if (occ >= 0 && occ !== pick) S.at[occ] = null;
  S.at[pick] = [t[0], t[1]]; delete S.xs[t[0] + ',' + t[1]]; S.hint[pick] = 1; S.hints++; LZ.sel = null; LZ.armed = -1;
  toast('Hint: ' + C.names[pick] + ' stands at ' + lzCellName(t[0], t[1])); lzPaint();
}

/* ---- analysis ---- */
function lzAnalyse(){
  var S = LZ.S, C = LZ.C, rowC = {}, colC = {}, placed = 0, i, conflicts = {}, cells = {};
  for (i = 0; i < 8; i++){ var p = S.at[i]; if (!p) continue; placed++;
    (rowC[p[0]] = rowC[p[0]] || []).push(i); (colC[p[1]] = colC[p[1]] || []).push(i); }
  var k; for (k in rowC) if (rowC[k].length > 1) rowC[k].forEach(function(q){ conflicts[q] = 1; });
  for (k in colC) if (colC[k].length > 1) colC[k].forEach(function(q){ conflicts[q] = 1; });
  var usedR = {}, usedC = {}; for (i = 0; i < 8; i++) if (S.at[i]){ usedR[S.at[i][0]] = 1; usedC[S.at[i][1]] = 1; }
  var luna = null;
  if (placed === 8 && !Object.keys(conflicts).length){
    var lr = -1, lc = -1, q; for (q = 0; q < 9; q++){ if (!usedR[q]) lr = q; if (!usedC[q]) lc = q; }
    if (lr >= 0 && lc >= 0) luna = [lr, lc];
  }
  var bad = [];
  C.clues.forEach(function(cl, idx){
    var a = S.at[cl.rule.i], ok = null; if (!a) return;
    if (cl.rule.j === undefined) ok = !!cl.rule.f(a[0], a[1]);
    else { var b = S.at[cl.rule.j]; if (!b) return; ok = !!cl.rule.f(a[0], a[1], b[0], b[1]); }
    if (!ok) bad.push(idx);
  });
  var correct = placed === 8 && S.at.every(function(p, i){ return p && p[0] === C.sol[i][0] && p[1] === C.sol[i][1]; });
  return {placed: placed, conflicts: conflicts, luna: luna, badClues: bad, correct: correct, usedR: usedR, usedC: usedC};
}
function lzLunaNote(A){
  var C = LZ.C, S = LZ.S; if (!A.luna) return null;
  var lr = A.luna[0], lc = A.luna[1], ri = C.room[lr * 9 + lc], inRoom = [], i;
  if (C.blocked[lr * 9 + lc]) return {ok: false, msg: 'Luna cannot hide on furniture — her square (' + lzCellName(lr, lc) + ') is covered. Some cat is in the wrong place.'};
  for (i = 0; i < 8; i++) if (S.at[i] && C.room[S.at[i][0] * 9 + S.at[i][1]] === ri) inRoom.push(i);
  if (inRoom.length !== 1) return {ok: false, msg: 'Luna would hide in the ' + C.rooms[ri].name + ', and exactly one cat must be searching that room (' + inRoom.length + ' are). Some cat is in the wrong place.'};
  return {ok: true, room: C.rooms[ri].name, finder: inRoom[0], sq: lzCellName(lr, lc)};
}

/* ---- check ---- */
function lzCheck(){
  var S = LZ.S, C = LZ.C, A = lzAnalyse();
  S.bad = A.conflicts; S.badClue = {}; A.badClues.forEach(function(ix){ S.badClue[ix] = 1; });
  var note = lzLunaNote(A);
  if (A.correct){ S.solved = true; lzPaint(); lzShowWin(); return; }
  var ci = Object.keys(A.conflicts).length, cl = A.badClues.length, html, cls = 'bad';
  if (ci || cl || (note && !note.ok)){
    var li = [];
    if (ci) li.push('<li>' + ci + ' cat' + (ci === 1 ? '' : 's') + ' share a row or column with another cat. Every cat needs its own row and its own column.</li>');
    A.badClues.slice(0, 3).forEach(function(ix){ li.push('<li><b>' + lzEsc(C.names[C.clues[ix].i]) + ':</b> ' + lzEsc(C.clues[ix].text) + '</li>'); });
    if (cl > 3) li.push('<li>…and ' + (cl - 3) + ' more clue' + (cl - 3 === 1 ? '' : 's') + ' that do not hold yet (shown in red on the cat cards).</li>');
    if (note && !note.ok && !ci && !cl) li.push('<li>' + lzEsc(note.msg) + '</li>');
    var cnt = ci + cl + ((note && !note.ok && !ci && !cl) ? 1 : 0);
    html = '<h4>Not quite, Detective — ' + cnt + ' thing' + (cnt === 1 ? '' : 's') + ' don’t add up</h4><p>No penalty. Red cats and red clue lines show where to look.</p><ul>' + li.join('') + '</ul>';
  } else {
    cls = 'info';
    html = A.placed === 0
      ? '<h4>The board is empty</h4><p>Tap a cat, then tap a square to place it (or select a square first, then a cat). Start with the clues that name a row, a column or a piece of furniture.</p>'
      : '<h4>No contradictions so far</h4><p>You’ve placed ' + A.placed + ' of 8 cats and none of the clues you can test breaks. Place all eight: the empty row and column cross at Luna.</p>';
  }
  lzPaint(); lzShowReport(cls, html);
}
function lzShowReport(cls, html){ var r = $('lzReport'); r.className = 'report ' + cls; r.innerHTML = html; r.hidden = false; r.scrollIntoView({block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); }
function lzHideReport(){ var r = $('lzReport'); if (r){ r.hidden = true; r.innerHTML = ''; } }

/* ---- board drawing (built once per case; sizes follow --cell) ---- */
function lzBox(cls, x, y, w, h, extra){
  var d = document.createElement('div'); d.className = cls;
  d.style.cssText = 'left:' + lzU(x) + ';top:' + lzU(y) + ';width:' + lzU(w) + ';height:' + lzU(h) + ';' + (extra || ''); return d;
}
function lzDoor(C, c1, r1, c2, r2){
  return C.doors.some(function(d){ return (d[0] === c1 && d[1] === r1 && d[2] === c2 && d[3] === r2) || (d[0] === c2 && d[1] === r2 && d[2] === c1 && d[3] === r1); });
}
function lzBuildBoard(C){
  var el = $('lzBoard'), r, c; el.innerHTML = ''; C.artEls = {};
  for (r = 0; r < 9; r++) for (c = 0; c < 9; c++){
    var fl = C.rooms[C.room[r * 9 + c]].floor, sz = lzU(LZ_TEX[fl] || 1);
    el.appendChild(lzBox('lz-cell ' + fl, c, r, 1, 1, 'background-size:' + sz + ' ' + sz + ';'));
  }
  C.rugs.forEach(function(g){ el.appendChild(lzBox('lz-art rug lza-' + g[0], g[1], g[2], g[3], g[4])); });
  var gs = '<svg class="lz-gridov" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9" preserveAspectRatio="none" style="left:0;top:0;width:100%;height:100%">', d = '', i;
  for (i = 1; i < 9; i++) d += 'M' + i + ' 0V9M0 ' + i + 'H9';
  gs += '<path d="' + d + '" stroke="#fff" stroke-opacity=".3" stroke-width=".05" fill="none"/><path d="' + d + '" stroke="#2a1018" stroke-opacity=".42" stroke-width=".028" fill="none"/></svg>';
  var tmp = document.createElement('div'); tmp.innerHTML = gs; el.appendChild(tmp.firstChild);
  var T = .09, rm = C.room, hedge = function(a, b){ return (a >= 0 && b >= 0 && a !== b && C.rooms[a].out && C.rooms[b].out) ? ' hedge' : ''; };
  for (r = 0; r <= 9; r++) for (c = 0; c < 9; c++){
    var outer = r === 0 || r === 9, a = r > 0 ? rm[(r - 1) * 9 + c] : -1, b = r < 9 ? rm[r * 9 + c] : -1;
    if (!outer && a === b) continue;
    var y = r === 0 ? 0 : r === 9 ? 9 - T : r - T / 2, x0 = Math.max(0, c - T / 2), x1 = Math.min(9, c + 1 + T / 2);
    if (!outer && lzDoor(C, c, r - 1, c, r)){ el.appendChild(lzBox('lz-door', c + .1, r - T * .5, .8, T)); continue; }
    el.appendChild(lzBox('lz-wall' + hedge(a, b), x0, y, x1 - x0, T));
  }
  for (c = 0; c <= 9; c++) for (r = 0; r < 9; r++){
    var outerV = c === 0 || c === 9, a2 = c > 0 ? rm[r * 9 + c - 1] : -1, b2 = c < 9 ? rm[r * 9 + c] : -1;
    if (!outerV && a2 === b2) continue;
    var x = c === 0 ? 0 : c === 9 ? 9 - T : c - T / 2, y0 = Math.max(0, r - T / 2), y1 = Math.min(9, r + 1 + T / 2);
    if (!outerV && lzDoor(C, c - 1, r, c, r)){ el.appendChild(lzBox('lz-door', c - T * .5, r + .1, T, .8)); continue; }
    el.appendChild(lzBox('lz-wall' + hedge(a2, b2), x, y0, T, y1 - y0));
  }
  C.furn.forEach(function(f){
    var dm = V3.dims[f.art] || [f.w, f.h], ar = dm[0] / dm[1], fa = f.w / f.h, fill = Math.max(fa / ar, ar / fa) <= 1.3;
    var e = lzBox('lz-art' + (fill ? '' : ' fit') + ' lza-' + f.art, f.c, f.r, f.w, f.h, f.rot ? 'transform:rotate(' + f.rot + 'deg);' : '');
    el.appendChild(e); (C.artEls[f.name] = C.artEls[f.name] || []).push(e);
  });
  C.d.labels.forEach(function(L){
    var t = lzBox('lz-rl', L.x, L.y, 0, 0, 'width:auto;height:auto;font-size:' + lzU(L.fs) + ';'); t.innerHTML = L.lines.map(lzEsc).join('<br>'); el.appendChild(t);
  });
  var ov = document.createElement('div'); ov.className = 'lz-ov'; ov.id = 'lzOv'; ov.tabIndex = 0; ov.setAttribute('role', 'grid'); ov.setAttribute('aria-label', 'House plan, 9 by 9 squares. Arrow keys move, 1 to 8 place a cat.');
  LZ.hits = [];
  for (r = 0; r < 9; r++) for (c = 0; c < 9; c++){
    var h = document.createElement('div'); h.className = 'lz-h' + (C.blocked[r * 9 + c] ? ' blk' : ' hov'); h.dataset.r = r; h.dataset.c = c; h.setAttribute('role', 'gridcell'); h.setAttribute('aria-label', lzCellName(r, c) + (C.blocked[r * 9 + c] ? ', furniture' : ''));
    ov.appendChild(h); LZ.hits.push(h);
  }
  el.appendChild(ov);
  var tk = document.createElement('div'); tk.className = 'lz-tokens'; tk.id = 'lzTokens'; el.appendChild(tk);
  var cols = '', rows = ''; for (i = 0; i < 9; i++){ cols += '<span>' + LZ_COLS.charAt(i) + '</span>'; rows += '<span>' + (i + 1) + '</span>'; }
  $('lzCols').innerHTML = cols; $('lzRows').innerHTML = rows;
}
function lzTok(id, r, c, label, cls){
  var d = document.createElement('div'); d.className = 'lz-tok ' + (cls || '');
  d.style.cssText = 'left:' + lzU(c) + ';top:' + lzU(r) + ';width:' + lzU(1) + ';height:' + lzU(1);
  d.innerHTML = '<i class="lz-tkc lzc-' + id + '" style="background-color:' + LZ_TINT[id] + '"></i><span class="lz-tkn">' + lzEsc(label) + '</span>';
  return d;
}
function lzFitNames(){
  var cell = LZ.cell;
  Array.prototype.forEach.call(document.querySelectorAll('#lzTokens .lz-tkn'), function(n){
    var len = Math.max(3, n.textContent.length), fs = Math.max(6, Math.min(cell * .165, cell * .9 / (len * .66)));
    n.style.fontSize = fs.toFixed(1) + 'px';
  });
}
function lzSetCell(){
  var w = $('lzBwHost').clientWidth - 22; if (w < 120) return;
  var cell = Math.max(24, Math.min(68, Math.floor(w / 9)));
  if (cell === LZ.cell && $('lzBw').style.getPropertyValue('--cell')) return;
  LZ.cell = cell; $('lzBw').style.setProperty('--cell', cell + 'px'); lzFitNames();
}

/* ---- paint ---- */
function lzPaint(){
  var S = LZ.S, C = LZ.C; if (!S || !C) return;
  var A = lzAnalyse(), i, r, c;
  var tk = $('lzTokens'); tk.innerHTML = '';
  for (i = 0; i < 8; i++){ var p = S.at[i]; if (!p) continue;
    var cls = ((A.conflicts[i] || lzCatBad(i)) ? 'bad ' : '') + (S.hint[i] ? 'hint ' : '');
    tk.appendChild(lzTok(C.d.cast[i], p[0], p[1], C.names[i], cls)); }
  var note = lzLunaNote(A);
  if (A.luna && (S.solved || (note && note.ok)) ) tk.appendChild(lzTok('luna', A.luna[0], A.luna[1], 'LUNA', 'luna' + (S.solved ? ' sure' : '')));
  var li = $('lzLuna');
  if (S.solved) li.innerHTML = '<b>Luna found!</b> She was hiding at <b>' + lzCellName(A.luna[0], A.luna[1]) + '</b> in the <b>' + lzEsc(note.room) + '</b>, and <b>' + lzEsc(C.names[note.finder]) + '</b> found her.';
  else if (A.luna && note && note.ok) li.innerHTML = 'All eight cats placed. The empty row and column cross at <b>' + lzCellName(A.luna[0], A.luna[1]) + '</b> (' + lzEsc(note.room) + '). Press <b>Check Solution</b> to confirm.';
  else if (A.placed === 8 && Object.keys(A.conflicts).length) li.innerHTML = 'Two cats share a row or column — fix the red cats, then the empty row and column will cross at Luna.';
  else li.innerHTML = 'Place all <b>8 cats</b>. The one empty row and the one empty column cross at <b>Luna</b>.';
  li.classList.toggle('on', !!(A.luna && note && note.ok) || S.solved);
  for (r = 0; r < 9; r++) for (c = 0; c < 9; c++){
    var h = LZ.hits[r * 9 + c], k = r + ',' + c, blk = C.blocked[r * 9 + c];
    var used = !blk && (A.usedR[r] || A.usedC[c]) && lzCatAt(r, c) < 0;
    h.classList.toggle('used', !!used);
    h.classList.toggle('sel', !!(LZ.sel && LZ.sel[0] === r && LZ.sel[1] === c));
    h.classList.toggle('peer', !!(LZ.sel && !blk && (LZ.sel[0] === r || LZ.sel[1] === c) && !(LZ.sel[0] === r && LZ.sel[1] === c)));
    h.classList.toggle('xmk', !!S.xs[k] && !blk);
    var occ = lzCatAt(r, c); h.classList.toggle('err', occ >= 0 && !!A.conflicts[occ]);
  }
  Array.prototype.forEach.call(document.querySelectorAll('#lzKeys .lz-key'), function(b){
    var q = +b.dataset.i; b.classList.toggle('on', LZ.armed === q); b.classList.toggle('placed', !!S.at[q]);
    b.classList.toggle('bad', !!(S.at[q] && (A.conflicts[q] || lzCatBad(q))));
  });
  Array.prototype.forEach.call(document.querySelectorAll('#lzCats .lz-cat'), function(b){
    var q = +b.dataset.i; b.classList.toggle('armed', LZ.armed === q); b.classList.toggle('placed', !!S.at[q]);
    b.classList.toggle('bad', !!(S.at[q] && (A.conflicts[q] || lzCatBad(q))));
    var pos = b.querySelector('.lz-pos'); pos.textContent = S.at[q] ? lzCellName(S.at[q][0], S.at[q][1]) : '';
  });
  Array.prototype.forEach.call(document.querySelectorAll('#lzCats .lz-cl'), function(l){ var ix = +l.dataset.k; l.classList.toggle('bad', !!S.badClue[ix]); });
  $('lzPlaced').textContent = A.placed + '/8'; $('lzCount').innerHTML = '<b>' + A.placed + '</b>/8 placed';
  $('btnLzNotes').setAttribute('aria-pressed', String(LZ.notes));
  var cur = LZ.armed >= 0 ? '<b>' + lzEsc(C.names[LZ.armed]) + '</b> in hand — tap a square' : (LZ.sel ? 'Square <b>' + lzCellName(LZ.sel[0], LZ.sel[1]) + '</b> selected — tap a cat' : 'Tap a cat, then a square');
  $('lzArm').innerHTML = cur; $('lzArm2').innerHTML = cur;
  lzFitNames(); lzSave();
}
function lzCatBad(i){ var S = LZ.S; if (!S || !S.at[i]) return false; var f = false; LZ.C.clues.forEach(function(cl, ix){ if (S.badClue[ix] && (cl.rule.i === i || cl.rule.j === i)) f = true; }); return f; }

/* ---- the cat cards, tray and furniture key ---- */
function lzBuildSide(C){
  var order = C.names.map(function(n, i){ return i; }).sort(function(a, b){ return C.names[a] < C.names[b] ? -1 : 1; }); LZ.order = order;
  var esc = lzEsc, hl = function(t){ var s = esc(t); C.names.forEach(function(nm){ s = s.replace(new RegExp('\\b' + nm + '\\b', 'g'), '<b>$&</b>'); }); return s; };
  var cards = '', keys = '';
  order.forEach(function(i){
    var id = C.d.cast[i], lines = '';
    C.clues.forEach(function(cl, ix){ if (cl.i === i) lines += '<p class="lz-cl" data-k="' + ix + '">' + hl(cl.text) + '</p>'; });
    cards += '<li class="lz-cat" data-i="' + i + '" role="button" tabindex="0" aria-label="' + esc(C.names[i]) + '"><span class="lz-av lzc-' + id + '" style="background-color:' + LZ_TINT[id] + '"></span><div><div class="lz-ch"><b>' + esc(C.names[i]) + '</b><small>' + esc(V3.roles[id] || 'cat') + '</small></div>' + lines + '</div><span class="lz-pos"></span></li>';
    keys += '<button class="lz-key" type="button" data-i="' + i + '" aria-label="' + esc(C.names[i]) + '"><span class="lz-av lzc-' + id + '" style="background-color:' + LZ_TINT[id] + '"></span><span>' + esc(C.names[i]) + '</span></button>';
  });
  $('lzCats').innerHTML = cards; $('lzKeys').innerHTML = keys;
  var fk = '', seen = {};
  C.furn.forEach(function(f){ if (seen[f.name]) return; seen[f.name] = 1; fk += '<button class="lz-fi" type="button" data-n="' + esc(f.name) + '"><i class="lz-fth lza-' + f.art + '"></i><span>' + esc(f.name) + '</span></button>'; });
  $('lzFgrid').innerHTML = fk;
}

/* ---- opening / leaving a case ---- */
function lzStars(n){ return '<span class="lz-stars" aria-hidden="true">' + [1, 2, 3].map(function(k){ return '<i class="' + (k <= n ? '' : 'off') + '"></i>'; }).join('') + '</span>'; }
function lzOpen(id){
  closeWin();
  var n = id - V3BASE, C = lzCase(n); if (!C) throw new Error('luna case failed');
  LZ.n = n; LZ.C = C; LZ.S = lzRestore(n); LZ.sel = null; LZ.armed = -1; LZ.notes = false; lastId = id;
  showView('luna'); setUrlCase(id);
  lzBuildBoard(C); lzBuildSide(C); lzHideReport();
  $('lzTitle').textContent = 'CAT CASE #' + n + ' · ' + LEVELS[C.lv].n.toUpperCase();
  $('lzFlavor').textContent = C.d.flavor;
  $('lzMemo').textContent = C.d.memo;
  $('lzPtitle').innerHTML = 'DEADOKU · WHERE IS LUNA? · N°' + n + ' · ' + LEVELS[C.lv].n + '<small>' + lzEsc(C.d.flavor) + ' · deadoku.com</small>';
  $('lzFk').open = window.innerWidth >= 700;
  $('lzTimer').textContent = fmt(LZ.S.t);
  LZ.cell = 0; $('lzBw').style.removeProperty('--cell'); lzSetCell();
  lzPaint();
  clearInterval(LZ.tm);
  LZ.tm = setInterval(function(){
    if (document.hidden || !LZ.on || !LZ.S || LZ.S.solved || $('lunaView').hidden) return;
    LZ.S.t++; $('lzTimer').textContent = fmt(LZ.S.t); if (LZ.S.t % 5 === 0) lzSave();
  }, 1000);
  if (LZ.S.solved) lzPaint();
}
function lzHome(){
  lzSave(); closeWin(); clearInterval(LZ.tm); showView('home'); buildHome(); setUrlCase(null);
  var el = document.querySelector('.env[data-id="' + lastId + '"]'); if (el) el.scrollIntoView({block: 'center', behavior: 'auto'});
}
function lzNext(){
  var n = LZ.n + 1;
  if (n > V3.cases.length){ lzHome(); return; }
  try { lzSave(); lzOpen(V3BASE + n); } catch (e){ console.error(e); toast('Could not open the next case'); lzHome(); }
}

/* ---- win dialog (re-uses the site dialog) ---- */
var lzWinSaved = null;
function lzShowWin(){
  var S = LZ.S, C = LZ.C, A = lzAnalyse(), note = lzLunaNote(A), d = $('win');
  if (!lzWinSaved) lzWinSaved = {kicker: d.querySelector('.kicker').textContent, lead: d.querySelector('.lead').textContent, promo: d.querySelector('.win-promo').innerHTML, note: d.querySelector('.note').textContent, k: d.querySelector('.killer small').textContent};
  d.querySelector('.kicker').textContent = 'Luna found'; d.querySelector('.lead').textContent = 'You placed every cat correctly and found where Luna was hiding.';
  d.querySelector('.killer small').textContent = 'The hiding cat';
  var pt = $('winPt'); pt.className = 'pt lz-win-pt lzc-luna'; pt.style.backgroundColor = LZ_TINT.luna;
  $('winName').textContent = 'Luna'; $('winWhere').textContent = 'Hiding at ' + lzCellName(A.luna[0], A.luna[1]) + ' in the ' + note.room + ' · found by ' + C.names[note.finder];
  $('winTime').textContent = fmt(S.t); $('winHints').textContent = S.hints; setShareLabel('Share Result', false);
  var wa = d.querySelector('a[data-amazon]'); if (wa){ if (AMAZON_URL_V3){ wa.classList.remove('soon'); wa.removeAttribute('aria-disabled'); wa.removeAttribute('tabindex'); wa.href = AMAZON_URL_V3; wa.target = '_blank'; wa.lastChild.textContent = 'Order Volume 3 Paperback'; var sp = wa.querySelector('span'); if (sp) sp.textContent = 'Order Volume 3 Paperback'; } else soonLink(wa, 'Volume 3 — Coming soon'); }
  d.querySelector('.win-promo').innerHTML = AMAZON_URL_V3 ? '<b>Want more cats?</b> The paperback <b>Where is Luna?</b> has 80 cat logic puzzles to solve with a pencil. Volumes <a data-buy="1" href="' + AMAZON_URL + '" target="_blank" rel="sponsored nofollow noopener">1</a> &amp; <a data-buy="2" href="' + AMAZON_URL_V2 + '" target="_blank" rel="sponsored nofollow noopener">2</a> are the murder-mystery editions.' : '<b>Want more cats?</b> The paperback <b>Where is Luna?</b> (80 cat logic puzzles) is <b>coming soon</b>. Meanwhile, Volumes <a data-buy="1" href="' + AMAZON_URL + '" target="_blank" rel="sponsored nofollow noopener">1</a> &amp; <a data-buy="2" href="' + AMAZON_URL_V2 + '" target="_blank" rel="sponsored nofollow noopener">2</a> of the murder-mystery puzzles are on Amazon.';
    var wr = d.querySelector('a[data-reviewwin]'); if (wr){ wr.href = REVIEW_URL_V3; wr.target = '_blank'; }
  d.querySelector('.note').textContent = '80 cat cases · same rules · every one has exactly one solution.';
  if (typeof d.showModal === 'function'){ if (!d.open) d.showModal(); } else d.setAttribute('open', '');
  if (stopConfetti) stopConfetti();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) stopConfetti = confetti($('confetti'));
  lzSave();
}
function lzWinReset(){
  if (!lzWinSaved) return; var d = $('win');
  d.querySelector('.kicker').textContent = lzWinSaved.kicker; d.querySelector('.lead').textContent = lzWinSaved.lead; d.querySelector('.win-promo').innerHTML = lzWinSaved.promo;
  d.querySelector('.note').textContent = lzWinSaved.note; d.querySelector('.killer small').textContent = lzWinSaved.k;
  var pt = $('winPt'); pt.className = 'pt'; pt.style.backgroundColor = '';
  Array.prototype.forEach.call(d.querySelectorAll('a[data-buy]'), function(a){ var u = a.dataset.buy === '2' ? AMAZON_URL_V2 : AMAZON_URL; if (u) a.href = u; });
  lzWinSaved = null;
}
function lzShareText(){
  return '🐱 DEADOKU Where is Luna? Case #' + LZ.n + ' | ⏱️ ' + fmt(LZ.S.t) + ' | 🧡 Luna found! Can you beat my time? ' + SITE_URL + 'play/?vol=3&case=' + LZ.n;
}

/* ---- print (browser print dialog -> "Save as PDF"): a clean sheet with the plan and the clue cards ---- */
function lzPrint(){
  if (!LZ.on) return;
  document.body.classList.add('lz-print'); lzPrintCell(true);
  var done = function(){ document.body.classList.remove('lz-print'); lzPrintCell(false); window.removeEventListener('afterprint', done); };
  window.addEventListener('afterprint', done);
  setTimeout(function(){ window.print(); setTimeout(function(){ if (document.body.classList.contains('lz-print') && !matchMedia('print').matches) done(); }, 1500); }, 150);
}
function lzPrintCell(on){ var bw = $('lzBw'); if (on){ bw.style.setProperty('--cell', '54px'); } else { LZ.cell = 0; lzSetCell(); } }
function lzPrintCase(id){
  if (!validId(id)) return;
  try { lzOpen(id); } catch (e){ console.error(e); toast('Could not open that case'); return; }
  pdfStatus('Opened ' + caseLabel(id) + ' — choose “Save as PDF” in the print dialog.');
  setTimeout(lzPrint, 450);
}

/* ---- wiring ---- */
function lzWire(){
  if (!$('lunaView')) return;
  $('lzBoard').addEventListener('click', function(e){
    var h = e.target.closest('.lz-h'); if (!h) return; lzCellTap(+h.dataset.r, +h.dataset.c);
  });
  $('lzKeys').addEventListener('click', function(e){ var b = e.target.closest('.lz-key'); if (b) lzTrayTap(+b.dataset.i); });
  $('lzCats').addEventListener('click', function(e){ var b = e.target.closest('.lz-cat'); if (b) lzTrayTap(+b.dataset.i); });
  $('lzCats').addEventListener('keydown', function(e){ if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.lz-cat')){ e.preventDefault(); lzTrayTap(+e.target.closest('.lz-cat').dataset.i); } });
  $('lzFgrid').addEventListener('click', function(e){
    var b = e.target.closest('.lz-fi'); if (!b) return; var els = LZ.C.artEls[b.dataset.n] || [];
    els.forEach(function(el){ el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); setTimeout(function(){ el.classList.remove('flash'); }, 1700); });
    $('lzBoard').scrollIntoView({block: 'nearest', behavior: 'smooth'});
  });
  $('btnLzNotes').addEventListener('click', function(){ LZ.notes = !LZ.notes; LZ.sel = null; LZ.armed = -1; toast(LZ.notes ? 'Notes on — tap squares to mark them with a red X' : 'Notes off'); lzPaint(); });
  $('btnLzUndo').addEventListener('click', lzUndo);
  $('btnLzHint').addEventListener('click', lzHint);
  $('btnLzClear').addEventListener('click', lzClear);
  $('btnLzCheck').addEventListener('click', lzCheck);
  $('lzBack').addEventListener('click', goHome);
  $('lzPrint').addEventListener('click', lzPrint);
  $('win').addEventListener('close', lzWinReset);
  if ('ResizeObserver' in window){ LZ.ro = new ResizeObserver(function(){ if (LZ.on) lzSetCell(); }); LZ.ro.observe($('lzBwHost')); } else window.addEventListener('resize', function(){ if (LZ.on) lzSetCell(); });
  document.addEventListener('keydown', function(e){
    if (!LZ.on || $('win').open || $('lunaView').hidden) return;
    var t = e.target; if (t && t.closest && t.closest('input,textarea,select,[contenteditable="true"]')) return;
    if (e.metaKey || e.altKey) return;
    if (e.ctrlKey){ if (e.key.toLowerCase() === 'z'){ e.preventDefault(); lzUndo(); } return; }
    var k = e.key, inGame = t && t.closest && t.closest('#lunaPlay'), onBody = (t === document.body || !t || t === document.documentElement);
    if (!inGame && !onBody) return;
    if (/^[1-8]$/.test(k)){ var idx = LZ.order[+k - 1]; if (idx !== undefined){ e.preventDefault(); lzTrayTap(idx); } return; }
    var mv = {ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1]}[k];
    if (mv){ if (!inGame && !LZ.sel) return; e.preventDefault(); var s = LZ.sel || [4, 4]; LZ.sel = [Math.max(0, Math.min(8, s[0] + (LZ.sel ? mv[0] : 0))), Math.max(0, Math.min(8, s[1] + (LZ.sel ? mv[1] : 0)))]; lzPaint(); return; }
    if (k === 'Backspace' || k === 'Delete' || k === '0'){ if (LZ.sel){ e.preventDefault(); var oc = lzCatAt(LZ.sel[0], LZ.sel[1]); if (oc >= 0){ lzLift(oc); lzPaint(); } } return; }
    if (k === 'n' || k === 'N'){ $('btnLzNotes').click(); return; }
    if (k === 'Enter' && LZ.sel && LZ.armed >= 0){ lzPlace(LZ.armed, LZ.sel[0], LZ.sel[1]); return; }
    if (k === 'Escape'){ LZ.sel = null; LZ.armed = -1; lzPaint(); return; }
  });
}

/* ---------------------------------------------------------------- boot */
ready(function(){
  document.querySelectorAll('a[data-amazon]').forEach(function(a){ a.href = AMAZON_URL; });
  document.querySelectorAll('a[data-amazon2]').forEach(function(a){ if (AMAZON_URL_V2) a.href = AMAZON_URL_V2; else soonLink(a, 'Volume 2 \u2014 Coming soon'); });
  wire(); lzWire();
  document.querySelectorAll('a[data-amazon3]').forEach(function(a){ if (AMAZON_URL_V3) a.href = AMAZON_URL_V3; else soonLink(a, 'Volume 3 \u2014 Coming soon'); });
  document.querySelectorAll('a[data-review1]').forEach(function(a){ a.href = REVIEW_URL_V1; });
  document.querySelectorAll('a[data-review2]').forEach(function(a){ a.href = REVIEW_URL_V2; });
  document.querySelectorAll('a[data-review3]').forEach(function(a){ a.href = REVIEW_URL_V3; });
  wireHome();
  wireExtras();
  buildHome();
  openFromUrl();
  // re-measure once layout/fonts settle
  requestAnimationFrame(function(){ if (S) renderMap(false); });
  window.deadoku = { state: function(){ return S; }, openCase: function(i){ return openCase(i); }, printPdf: function(i){ return generatePdf(i); }, buildPrintPdf: buildPrintPdf, setVol: function(v){ return setVol(v,false); }, luna: LZ, lunaCase: lzCase };
});
})();
