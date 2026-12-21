/* ====================== LOGIC (no DOM) ====================== */
const N = 9;
const COLS = 'ABCDEFGHI'.split('');

/* ---- five house plans ----
   rooms[]: {name, floor, rects:[[c,r,w,h],...]}  (must tile the 9x9 grid exactly)
   furn[] : {id,name,art,cells:[c,r,w,h],pad,rot}  cells = blocked cells (nobody can stand there)
   doors[]: [c1,r1,c2,r2] neighbouring cells whose shared wall is open                              */
const F = (id,name,art,c,r,w,h) => ({id,name,art,cells:[c,r,w,h]});
/* every furniture piece is {col,row,w,h} in whole grid cells; 2-4 pieces per room, >=60% of each room stays free */
var V2 = window.V2PACK || {cases:[],maps:[],faces:{}};
const HOUSES = [
 { id:'classic', name:'Classic Family Home', victimRoom:4,
   rooms:[ {name:'bedroom',floor:'f-wood2',rects:[[0,0,4,4]]}, {name:'bathroom',floor:'f-tile',rects:[[4,0,3,4]]},
           {name:'kitchen',floor:'f-check',rects:[[7,0,2,4]]}, {name:'dining room',floor:'f-wood',rects:[[0,4,5,5]]},
           {name:'living room',floor:'f-carpet',rects:[[5,4,4,5]]} ],
   doors:[[1,3,1,4],[4,3,4,4],[8,3,8,4],[4,7,5,7],[3,3,4,3]],
   furn:[ F('bed','double bed','bed2g',0,0,2,2), F('wardrobe','wardrobe','wardrobe',3,0,1,1), F('fern','bedroom fern','fern',0,3,1,1),
          F('tub','bathtub','tub',4,0,2,1), F('toilet','toilet','toilet',6,0,1,1), F('sink','bathroom sink','vanity',6,1,1,1),
          F('counter','stove and sink counter','counter',7,0,2,1), F('fridge','fridge','fridge',8,1,1,1),
          F('dtable','round dining table','tableR',1,5,2,2), F('sideboard','sideboard','sideboard',0,8,2,1), F('monstera','monstera','monstera',4,8,1,1),
          F('tv','TV unit','tv',6,8,2,1), F('armchair','red armchair','chairRed',8,6,1,1), F('coffee','coffee table','coffeeC',6,6,1,1), F('fire','fireplace','fire',5,4,1,1) ] },
 { id:'loft', name:'Burgundy Loft', victimRoom:4,
   rooms:[ {name:'kitchen',floor:'f-check',rects:[[0,0,3,3]]}, {name:'bathroom',floor:'f-tile',rects:[[3,0,3,3]]},
           {name:'bedroom',floor:'f-wood2',rects:[[6,0,3,4]]}, {name:'dining room',floor:'f-wood',rects:[[0,3,6,3]]},
           {name:'living room',floor:'f-carpet',rects:[[0,6,6,3]]}, {name:'den',floor:'f-wood',rects:[[6,4,3,5]]} ],
   doors:[[0,2,0,3],[4,2,4,3],[5,3,6,3],[4,5,4,6],[7,3,7,4],[5,7,6,7]],
   rugs:[{art:'rugP',cells:[3,6,3,2]}],
   furn:[ F('counter','stove and sink counter','counter',0,0,2,1), F('fridge','fridge','fridge',2,0,1,1),
          F('tub','bathtub','tub',3,0,2,1), F('toilet','toilet','toilet',5,0,1,1),
          F('bed','single bed','bed1',8,0,1,2), F('wardrobe','wardrobe','wardrobe2',6,0,1,1),
          F('dtable','dining table','tableS',2,4,2,2), F('shelf','bookshelf','shelfA',0,5,1,1), F('monstera','monstera','monstera',5,5,1,1),
          F('tv','TV unit','tv',2,8,2,1), F('armchair','yellow armchair','chairYel',0,8,1,1), F('coffee','coffee table','coffeeA',2,6,1,1),
          F('desk','desk','desk',7,7,2,2), F('oarm','orange armchair','chairOra',6,5,1,1) ] },
 { id:'flatA', name:'City Apartment', victimRoom:5,
   rooms:[ {name:'bedroom',floor:'f-wood2',rects:[[0,0,4,4]]}, {name:'bathroom',floor:'f-tile',rects:[[4,0,3,3]]},
           {name:'kitchen',floor:'f-check',rects:[[7,0,2,4]]}, {name:'hallway',floor:'f-wood',rects:[[4,3,3,1]]},
           {name:'dining room',floor:'f-wood',rects:[[0,4,5,5]]}, {name:'living room',floor:'f-carpet',rects:[[5,4,4,5]]} ],
   doors:[[1,3,1,4],[3,3,4,3],[4,2,4,3],[6,3,7,3],[5,3,5,4],[4,7,5,7],[4,3,4,4]],
   furn:[ F('bed','double bed','bed2b',0,0,2,2), F('wardrobe','wardrobe','wardrobe',3,0,1,1), F('monstera','monstera','monstera',0,3,1,1),
          F('tub','bathtub','tub',4,0,2,1), F('toilet','toilet','toilet',6,0,1,1),
          F('counter','stove and sink counter','counter',7,0,2,1), F('washer','washing machine','washer',8,1,1,1),
          F('dtable','dining table','tableS',1,5,2,2), F('shelf','bookshelf','shelfB',0,8,1,1), F('sideboard','sideboard','sideboard',2,8,2,1),
          F('tv','TV unit','tv',6,8,2,1), F('armchair','red armchair','chairRed',8,6,1,1), F('coffee','coffee table','coffeeC',6,6,1,1), F('fire','fireplace','fire2',8,4,1,1) ] },
 { id:'bungalow', name:'Garden Bungalow', victimRoom:5,
   rooms:[ {name:'bathroom',floor:'f-tile',rects:[[0,0,3,3]]}, {name:'kitchen',floor:'f-check',rects:[[3,0,3,3]]},
           {name:'den',floor:'f-carpet',rects:[[6,0,3,3]]}, {name:'bedroom',floor:'f-wood2',rects:[[0,3,4,3]]},
           {name:'living room',floor:'f-wood',rects:[[4,3,5,3]]}, {name:'dining room',floor:'f-wood2',rects:[[0,6,6,3]]},
           {name:'porch',floor:'f-wood',rects:[[6,6,3,3]]} ],
   doors:[[2,1,3,1],[5,2,6,2],[3,2,3,3],[3,5,4,5],[3,5,3,6],[8,2,8,3],[8,5,8,6],[4,5,4,6],[5,7,6,7]],
   furn:[ F('tub','bathtub','tub',0,0,2,1), F('toilet','toilet','toilet',2,0,1,1),
          F('counter','stove and sink counter','counter',3,0,2,1), F('fridge','fridge','fridge',5,0,1,1),
          F('shelf','bookshelf','shelfC',6,0,1,1), F('oarm','orange armchair','chairOra',8,1,1,1), F('fern','den fern','fern',8,0,1,1),
          F('bed','single bed','bed1',0,3,1,2), F('wardrobe','wardrobe','wardrobe2',1,3,1,1),
          F('tv','TV unit','tv',5,3,2,1), F('armchair','red armchair','chairRed',6,5,1,1), F('coffee','coffee table','coffeeA',6,4,1,1),
          F('dtable','round dining table','tableR',1,7,2,2), F('monstera','monstera','monstera',5,8,1,1),
          F('rocker','yellow armchair','chairYel',7,7,1,1), F('pmonstera','porch monstera','monstera2',8,8,1,1) ] },
 { id:'flatB', name:'Downtown Flat', victimRoom:4,
   rooms:[ {name:'living room',floor:'f-carpet',rects:[[0,0,5,4]]}, {name:'bathroom',floor:'f-tile',rects:[[5,0,2,3],[5,3,2,1]]},
           {name:'kitchen',floor:'f-check',rects:[[7,0,2,4]]}, {name:'bedroom',floor:'f-wood2',rects:[[0,4,4,5]]},
           {name:'study',floor:'f-wood',rects:[[4,4,5,5]]} ],
   doors:[[4,2,5,2],[5,3,5,4],[6,2,7,2],[3,3,3,4],[3,6,4,6]],
   furn:[ F('shelf','bookshelf','shelfC',0,0,1,1), F('tv','TV unit','tv',2,0,2,1), F('armchair','yellow armchair','chairYel',0,2,1,1), F('coffee','coffee table','coffeeA',2,2,1,1),
          F('tub','bathtub','tub',5,0,2,1), F('toilet','toilet','toilet',6,1,1,1),
          F('counter','stove and sink counter','counter',7,0,2,1), F('fridge','fridge','fridge',8,1,1,1),
          F('bed','double bed','bed2g',0,7,2,2), F('wardrobe','wardrobe','wardrobe',0,4,1,1), F('fern','bedroom fern','fern',3,8,1,1),
          F('desk','desk','desk',7,7,2,2), F('tshelf','tall bookshelf','shelfA',8,4,1,1), F('oarm','orange armchair','chairOra',4,8,1,1), F('fire','fireplace','fire',6,4,1,1) ] }
];

var V1_COUNT = HOUSES.length, V2BASE = 100, V3BASE = 200;
/* ---- per-case house state ---- */
let H = null, ROOM = null, BLOCKED = null, LIVING = 0, FURN = null, VL = null;
function setHouse(h) {
  H = h; FURN = h.furn; LIVING = h.victimRoom; VL = null;
  ROOM = Array.from({length:N}, () => Array(N).fill(-1));
  h.rooms.forEach((rm,id) => rm.rects.forEach(([c0,r0,w,hh]) => { for (let r=r0;r<r0+hh;r++) for (let c=c0;c<c0+w;c++) ROOM[r][c] = id; }));
  BLOCKED = Array.from({length:N}, () => Array(N).fill(false));
  h.furn.forEach(f => { const [c0,r0,w,hh]=f.cells; for (let r=r0;r<r0+hh;r++) for (let c=c0;c<c0+w;c++) BLOCKED[r][c] = true; });
}
function doorBetween(h, c1,r1,c2,r2) {
  return h.doors.some(d => (d[0]===c1&&d[1]===r1&&d[2]===c2&&d[3]===r2) || (d[0]===c2&&d[1]===r2&&d[2]===c1&&d[3]===r1));
}
/* the victim lies on two free floor cells of the murder room (never on a doorway); the HEAD cell is the victim's row/column, the other cell is simply occupied */
function victimSlots() {
  const isDoor = (c,r) => H.doors.some(d => (d[0]===c&&d[1]===r) || (d[2]===c&&d[3]===r));
  const ok = (c,r) => c<N && r<N && ROOM[r][c]===LIVING && !BLOCKED[r][c] && !isDoor(c,r); const out = [];
  for (let r=0;r<N;r++) for (let c=0;c<N;c++) { if (ok(c,r) && ok(c,r+1)) out.push({r,c,tr:r+1,tc:c,hor:false}); if (ok(c,r) && ok(c+1,r)) out.push({r,c,tr:r,tc:c+1,hor:true}); }
  return out;
}
function validateHouse(h) {
  setHouse(h); const errs = [];
  const cnt = Array.from({length:N}, () => Array(N).fill(0));
  h.rooms.forEach(rm => rm.rects.forEach(([c0,r0,w,hh]) => { for (let r=r0;r<r0+hh;r++) for (let c=c0;c<c0+w;c++) { if (r>=N||c>=N) errs.push('out of grid '+rm.name); else cnt[r][c]++; } }));
  for (let r=0;r<N;r++) for (let c=0;c<N;c++) if (cnt[r][c]!==1) errs.push(`cell ${COLS[c]}${r+1} covered ${cnt[r][c]}x`);
  h.furn.forEach(f => { const [c0,r0,w,hh]=f.cells; const rooms=new Set(); for (let r=r0;r<r0+hh;r++) for (let c=c0;c<c0+w;c++) rooms.add(ROOM[r][c]); if (rooms.size>1) errs.push('furniture spans rooms: '+f.name); });
  const seen = Array.from({length:N}, () => Array(N).fill(false));
  h.furn.forEach(f => { const [c0,r0,w,hh]=f.cells; for (let r=r0;r<r0+hh;r++) for (let c=c0;c<c0+w;c++) { if (seen[r][c]) errs.push('furniture overlap at '+COLS[c]+(r+1)); seen[r][c]=true; } });
  h.doors.forEach(([a,b,c,d]) => { [[a,b],[c,d]].forEach(([x,y]) => { if (BLOCKED[y][x]) errs.push(`door cell ${COLS[x]}${y+1} is blocked`); }); if (Math.abs(a-c)+Math.abs(b-d)!==1) errs.push('door not adjacent'); if (ROOM[b][a]===ROOM[d][c]) errs.push('door inside one room'); });
  const free = []; h.rooms.forEach((_,id)=>{let k=0; for(let r=0;r<N;r++)for(let c=0;c<N;c++) if(ROOM[r][c]===id&&!BLOCKED[r][c])k++; free.push(k);});
  if (free[h.victimRoom] < 5) errs.push('victim room has too few free cells');
  for (let r=0;r<N;r++) { let k=0; for (let c=0;c<N;c++) if (ROOM[r][c]!==h.victimRoom && !BLOCKED[r][c]) k++; if (k<1) errs.push('row '+(r+1)+' has <2 free cells outside the victim room'); }
  for (let c=0;c<N;c++) { let k=0; for (let r=0;r<N;r++) if (ROOM[r][c]!==h.victimRoom && !BLOCKED[r][c]) k++; if (k<1) errs.push('column '+COLS[c]+' has <2 free cells outside the victim room'); }
  h.rooms.forEach((rm,id) => { let tot=0,bl=0; for(let r=0;r<N;r++)for(let c=0;c<N;c++) if(ROOM[r][c]===id){tot++; if(BLOCKED[r][c])bl++;}
    const extra = id===h.victimRoom ? 2 : 0, np = h.furn.filter(f => ROOM[f.cells[1]][f.cells[0]]===id).length, fr = (tot-bl-extra)/tot;
    if (fr < 0.6) errs.push(`${rm.name}: only ${Math.round(100*fr)}% free`); if (np>4) errs.push(`${rm.name}: ${np} pieces`); if (np<2 && tot>3) errs.push(`${rm.name}: fewer than 2 pieces`); });
  h.furn.forEach(f => { if (!f.cells.every(Number.isInteger)) errs.push('not on grid: '+f.name); });
  (h.rugs||[]).forEach(g => { const [c0,r0,w,hh]=g.cells, ids=new Set(); for(let r=r0;r<r0+hh;r++)for(let c=c0;c<c0+w;c++){ ids.add(ROOM[r][c]); if(BLOCKED[r][c]) errs.push('rug under furniture'); } if (ids.size>1) errs.push('rug spans rooms'); });
  const free0=[]; for(let r=0;r<N;r++)for(let c=0;c<N;c++) if(!BLOCKED[r][c]) free0.push([r,c]);
  const seenF=new Set([free0[0].join()]), q=[free0[0]];
  while(q.length){ const [r,c]=q.pop(); [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dr,dc]) => { const rr=r+dr, cc=c+dc; if(rr<0||cc<0||rr>=N||cc>=N||BLOCKED[rr][cc]||seenF.has(rr+','+cc)) return; if(ROOM[rr][cc]===ROOM[r][c]||doorBetween(h,c,r,cc,rr)){ seenF.add(rr+','+cc); q.push([rr,cc]); } }); }
  if (seenF.size!==free0.length) errs.push('some walkable cells are unreachable');
  if (victimSlots().length<4) errs.push('too few victim slots');
  const names = h.furn.map(f=>f.name); if (new Set(names).size !== names.length) errs.push('duplicate furniture names');
  return errs;
}

const rnd = n => Math.floor(Math.random()*n);
const shuffle = a => { a = a.slice(); for (let i=a.length-1;i>0;i--){ const j=rnd(i+1); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const pick = a => a[rnd(a.length)];
const cellName = (c,r) => COLS[c] + (r+1);
const inRect = (v,a,len) => v>=a && v<a+len;

/* ---- clues ---- */
const NUMW = ['','one','two','three','four','five','six','seven','eight'];
function furnClues(i, pos) {
  const out = []; const [r,c] = pos;
  FURN.concat(VL ? [VL] : []).forEach(f => {
    const [c0,r0,w,h] = f.cells, the = 'the ' + f.name;
    const csp = x => inRect(x[1],c0,w), rsp = x => inRect(x[0],r0,h);
    const dirs = [['north', x => csp(x) && x[0] < r0, x => r0 - x[0]], ['south', x => csp(x) && x[0] >= r0+h, x => x[0] - (r0+h-1)],
                  ['west',  x => rsp(x) && x[1] < c0, x => c0 - x[1]], ['east',  x => rsp(x) && x[1] >= c0+w, x => x[1] - (c0+w-1)]];
    dirs.forEach(([d, fn, dist]) => { if (!fn([r,c])) return; const k = dist([r,c]);
      out.push({ i, text: n => `${n[i]} was directly ${d} of ${the}.`, u: (rr,cc) => fn([rr,cc]), w: 2 });
      out.push({ i, text: n => `${n[i]} was ${k===1 ? 'immediately' : NUMW[k]+' spaces'} ${d} of ${the}.`, u: (rr,cc) => fn([rr,cc]) && dist([rr,cc]) === k, w: 3 }); });
    if (f.victim) return;
    if (h === 1 && rsp([r,c])) out.push({ i, text: n => `${n[i]} was in the same row as ${the}.`, u: (rr) => inRect(rr,r0,h), w: 2 });
    if (w === 1 && csp([r,c])) out.push({ i, text: n => `${n[i]} was in the same column as ${the}.`, u: (rr,cc) => inRect(cc,c0,w), w: 2 });
  });
  return out;
}
function unaryClues(i, pos) {
  const [r,c] = pos, room = ROOM[r][c]; const out = [...furnClues(i,pos)];
  H.rooms.forEach((rm,id) => {
    if (id === room) out.push({ i, text: n => `${n[i]} was in the ${rm.name}.`, u: (rr,cc) => ROOM[rr][cc] === id, w: 3 });
    else out.push({ i, text: n => `${n[i]} was not in the ${rm.name}.`, u: (rr,cc) => ROOM[rr][cc] !== id, w: 1 });
  });
  if (r === 0)   out.push({ i, text: n => `${n[i]} was along the north wall of the house.`, u: rr => rr===0, w: 2 });
  if (r === N-1) out.push({ i, text: n => `${n[i]} was along the south wall of the house.`, u: rr => rr===N-1, w: 2 });
  if (c === 0)   out.push({ i, text: n => `${n[i]} was along the west wall of the house.`,  u: (rr,cc) => cc===0, w: 2 });
  if (c === N-1) out.push({ i, text: n => `${n[i]} was along the east wall of the house.`,  u: (rr,cc) => cc===N-1, w: 2 });
  out.push({ i, text: n => `${n[i]} was in column ${COLS[c]}.`, u: (rr,cc) => cc === c, w: 3 });
  out.push({ i, text: n => `${n[i]} was in row ${r+1}.`, u: rr => rr === r, w: 3 });
  return out;
}
function binaryClues(i, j, pi, pj) {
  const out = []; const [ri,ci] = pi, [rj,cj] = pj;
  if (ci === cj && ri < rj) out.push({ i, j, text: n => `${n[i]} was directly north of ${n[j]}.`, b: (a,b,c,d) => b===d && a<c, w: 2 });
  if (ci === cj && ri > rj) out.push({ i, j, text: n => `${n[i]} was directly south of ${n[j]}.`, b: (a,b,c,d) => b===d && a>c, w: 2 });
  if (ri === rj && ci < cj) out.push({ i, j, text: n => `${n[i]} was directly west of ${n[j]}.`,  b: (a,b,c,d) => a===c && b<d, w: 2 });
  if (ri === rj && ci > cj) out.push({ i, j, text: n => `${n[i]} was directly east of ${n[j]}.`,  b: (a,b,c,d) => a===c && b>d, w: 2 });
  if (ci < cj && ri < rj) out.push({ i, j, text: n => `${n[i]} was somewhere northwest of ${n[j]}.`, b: (a,b,c,d) => a<c && b<d, w: 1 });
  if (ci > cj && ri < rj) out.push({ i, j, text: n => `${n[i]} was somewhere northeast of ${n[j]}.`, b: (a,b,c,d) => a<c && b>d, w: 1 });
  if (ci < cj && ri > rj) out.push({ i, j, text: n => `${n[i]} was somewhere southwest of ${n[j]}.`, b: (a,b,c,d) => a>c && b<d, w: 1 });
  if (ci > cj && ri > rj) out.push({ i, j, text: n => `${n[i]} was somewhere southeast of ${n[j]}.`, b: (a,b,c,d) => a>c && b>d, w: 1 });
  if (ROOM[ri][ci] === ROOM[rj][cj]) out.push({ i, j, text: n => `${n[i]} was in the same room as ${n[j]}.`, b: (a,b,c,d) => ROOM[a][b] === ROOM[c][d], w: 2 });
  else out.push({ i, j, text: n => `${n[i]} was in a different room from ${n[j]}.`, b: (a,b,c,d) => ROOM[a][b] !== ROOM[c][d], w: 1 });
  return out;
}

/* ---- solver: number of placements consistent with the clues (stops at cap) ---- */
function countSolutions(victim, clues, cap) {
  const S = 8; const unary = Array.from({length:S}, () => []); const bin = Array.from({length:S}, () => []);
  clues.forEach(cl => { if (cl.u) unary[cl.i].push(cl); else { bin[cl.i].push(cl); bin[cl.j].push(cl); } });
  const cand = [];
  for (let i=0;i<S;i++) {
    const list = [];
    for (let r=0;r<N;r++) { if (r===victim.r) continue;
      for (let c=0;c<N;c++) { if (c===victim.c || BLOCKED[r][c] || (r===victim.tr && c===victim.tc)) continue; if (unary[i].every(cl => cl.u(r,c))) list.push([r,c]); } }
    if (!list.length) return 0; cand.push(list);
  }
  const order = [...Array(S).keys()].sort((a,b) => cand[a].length - cand[b].length);
  const pos = Array(S).fill(null); const usedR = Array(N).fill(false), usedC = Array(N).fill(false);
  usedR[victim.r] = true; usedC[victim.c] = true; let count = 0;
  (function dfs(k, living) {
    if (count >= cap) return;
    if (k === S) { if (living === 1) count++; return; }
    const i = order[k];
    for (const [r,c] of cand[i]) {
      if (usedR[r] || usedC[c]) continue;
      const inLiv = ROOM[r][c] === LIVING ? 1 : 0; if (living + inLiv > 1) continue;
      pos[i] = [r,c]; let ok = true;
      for (const cl of bin[i]) { const pi = pos[cl.i], pj = pos[cl.j]; if (pi && pj && !cl.b(pi[0],pi[1],pj[0],pj[1])) { ok = false; break; } }
      if (ok) { usedR[r]=usedC[c]=true; dfs(k+1, living+inLiv); usedR[r]=usedC[c]=false; }
      pos[i] = null; if (count >= cap) return;
    }
  })(0, 0);
  return count;
}

/* ---- case generation ---- */
function victimCells() { const out = []; for (let r=0;r<N;r++) for (let c=0;c<N;c++) if (ROOM[r][c]===LIVING && !BLOCKED[r][c]) out.push([r,c]); return out; }
function randomPlacement() {
  for (let t=0;t<300;t++) {
    const vs = pick(victimSlots()), vr = vs.r, vc = vs.c;
    const kc = victimCells().filter(([r,c]) => r!==vr && c!==vc && !(r===vs.tr && c===vs.tc)); if (!kc.length) continue;
    const [kr,kcl] = pick(kc);
    const rows = shuffle([...Array(N).keys()].filter(r => r!==vr && r!==kr));
    const usedC = new Set([vc,kcl]); const chosen = {}; 
    const ok = (function dfs(k) {
      if (k === rows.length) return true;
      const r = rows[k];
      const opts = shuffle([...Array(N).keys()].filter(c => !usedC.has(c) && !BLOCKED[r][c] && ROOM[r][c] !== LIVING));
      for (const c of opts) { usedC.add(c); chosen[r] = c; if (dfs(k+1)) return true; usedC.delete(c); delete chosen[r]; }
      return false;
    })(0);
    if (!ok) continue;
    const pos = [[kr,kcl], ...rows.map(r => [r, chosen[r]])];
    return { victim:vs, pos: shuffle(pos) };
  }
  return null;
}
let DIFF = 1;
function buildCase() {
  for (let attempt=0; attempt<400; attempt++) {
    const pl = randomPlacement(); if (!pl) continue; const pos = pl.pos; const vs = pl.victim;
    VL = { name:'victim', victim:true, cells: vs.hor ? [vs.c,vs.r,2,1] : [vs.c,vs.r,1,2] };
    const pools = [], binPool = [];
    for (let i=0;i<8;i++) pools.push(unaryClues(i, pos[i]));
    for (let i=0;i<8;i++) for (let j=0;j<8;j++) if (i!==j) binPool.push(...binaryClues(i,j,pos[i],pos[j]));
    const strong = a => a.filter(c => c.w >= 2);
    let clues = []; for (let i=0;i<8;i++) {
      const s = DIFF===0 ? pools[i].filter(c => c.w >= 3) : DIFF===2 ? pools[i].filter(c => c.w <= (i%2 ? 2 : 1)) : strong(pools[i]);
      clues.push(pick(s.length ? s : pools[i])); }
    let n = countSolutions(pl.victim, clues, 2), guard = 0;
    while (n !== 1 && guard++ < 28) {
      let best = null, bestN = Infinity; const sample = [];
      for (let k=0;k<26;k++) sample.push(DIFF===0 ? pick(strong(pools[rnd(8)]).length ? strong(pools[rnd(8)]) : pools[rnd(8)]) : Math.random()<(DIFF===2?0.45:0.7) ? pick(pools[rnd(8)]) : pick(binPool));
      for (const cl of sample) { if (clues.includes(cl)) continue; const m = countSolutions(pl.victim, [...clues, cl], 60); if (m>0 && m < bestN) { bestN = m; best = cl; } }
      if (!best) break; clues.push(best); n = countSolutions(pl.victim, clues, 2);
    }
    if (n !== 1) continue;
    if (DIFF>0) for (const cl of shuffle(clues)) {
      const rest = clues.filter(x => x !== cl);
      if (new Set(rest.map(x => x.i)).size < 8) continue;
      if (countSolutions(pl.victim, rest, 2) === 1) clues = rest;
    }
    if (new Set(clues.map(x => x.i)).size < 8) continue;
    return { victim: pl.victim, pos, clues };
  }
  return null;
}
/* ====================== END LOGIC ====================== */
