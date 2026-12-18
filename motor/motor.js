/* ==========================================================================
   MOTOR — aulas em história contínua (HTML + CSS + JS puro, canvas)
   Papel, aquarela coral, traço de caneta e o narrador de boné com o lápis.

   Cada aula é uma lista de cenas lado a lado; ao avançar (→) o narrador pula
   para a cena seguinte e ela toca a própria linha do tempo.
     Motor.aula({ cenas: [Motor.capa({...}), {...}, Motor.resumo({...})] })
   Partes padrão (ch): 0 O que é · 1 Pra que serve · 2 Como funciona · 3 Exemplos · 4 Resumo
   ========================================================================== */
(() => {
'use strict';
/* ───────────── palette & constants ───────────── */
const DW = 1600, DH = 900, GY = 760, SW = 1600;
const C = {
  ink:'#1d1a18', paper:'#f8f4ee', white:'#fffdf9', coral:'#d9694b', coralSoft:'#f2b4a0',
  cream:'#f5e6b8', tunic:'#cbc6bd', capA:'#8e8d8a', capB:'#a9a8a4',
  pencil:'#f3d89f', wood:'#f6e3c4', eraser:'#e88f80', metal:'#bdb8af',
  teal:'#5f9f8c', tealSoft:'#bcdcd2', amber:'#e7b65a', amberSoft:'#f4dca4',
  lav:'#a9a6d8', lavSoft:'#d6d4f0', green:'#2f8a6a', slate:'#7a716a', faint:'#958c85',
  wash:[233,140,110], washDeep:[214,108,84], washPeach:[242,182,152],
};
const F = {
  serif:(w,s,it)=>`${it?'italic ':''}${w} ${s}px Newsreader, Georgia, serif`,
  mono:(w,s)=>`${w} ${s}px "JetBrains Mono", monospace`,
  hand:(w,s)=>`${w} ${s}px Caveat, cursive`,
};

/* ───────────── math & motion ───────────── */
const clamp = (v,a=0,b=1) => Math.max(a, Math.min(b, v));
const lerp = (a,b,t) => a + (b-a)*t;
const at = (lt,t0,d=.5) => clamp((lt-t0)/d);
const eio = t => t<.5 ? 4*t*t*t : 1 - Math.pow(-2*t+2,3)/2;
const eo = t => 1 - Math.pow(1-clamp(t),3);
function spring(t, f=2.2, z=.5){
  if (t <= 0) return 0;
  const w = 2*Math.PI*f, wd = w*Math.sqrt(1-z*z);
  return 1 - Math.exp(-z*w*t)*(Math.cos(wd*t) + (z*w/wd)*Math.sin(wd*t));
}
const sp = (lt,t0,f=2.4,z=.5) => spring(lt-t0,f,z);
function dropBounce(t, h, g=4200, e=.36){
  if (t < 0) return null;
  let v = Math.sqrt(2*g*h); const tf = v/g;
  if (t < tf) return h - .5*g*t*t;
  t -= tf; v *= e;
  for (let i=0;i<5;i++){ const air = 2*v/g; if (t < air) return v*t - .5*g*t*t; t -= air; v *= e; }
  return 0;
}
function impact(t, h, g=4200){
  if (t < 0) return 0;
  const tf = Math.sqrt(2*h/g);
  if (t < tf) return -.09*(t/tf);
  const d = t - tf;
  return .24*Math.exp(-d*9)*Math.cos(d*21);
}
function h1(n){
  let x = Math.imul((n|0) ^ 0x9e3779b9, 0x85ebca6b); x ^= x>>>13;
  x = Math.imul(x, 0xc2b2ae35); x ^= x>>>16; return (x>>>0)/4294967296;
}
function mulberry(a){ return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a>>>15, 1|a); t = t + Math.imul(t ^ t>>>7, 61|t) ^ t; return ((t ^ t>>>14)>>>0)/4294967296; }; }

/* ───────────── hand-drawn geometry ───────────── */
let BOIL = 0;
const jit = (s,i) => h1(s*7919 + i*131 + 17) - .5;
const bjit = (s,i) => h1(s*7919 + i*131 + BOIL*104729 + 3) - .5;
function rough(pts, seed=1, amp=1.4, bamp=.6){
  return pts.map((p,i)=>[p[0] + jit(seed,i*2)*amp*2 + bjit(seed,i*2)*bamp*2, p[1] + jit(seed,i*2+1)*amp*2 + bjit(seed,i*2+1)*bamp*2]);
}
function pathSmooth(ctx, P, closed){
  const n = P.length; if (n < 2) return;
  ctx.beginPath();
  if (closed){
    ctx.moveTo((P[n-1][0]+P[0][0])/2, (P[n-1][1]+P[0][1])/2);
    for (let i=0;i<n;i++){ const p=P[i], q=P[(i+1)%n]; ctx.quadraticCurveTo(p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2); }
    ctx.closePath();
  } else {
    ctx.moveTo(P[0][0],P[0][1]);
    for (let i=1;i<n-1;i++) ctx.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);
    ctx.lineTo(P[n-1][0],P[n-1][1]);
  }
}
function rectPts(x,y,w,h,r=26,step=90){
  const P = [], c = [[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
  r = Math.min(r, w/2-1, h/2-1);
  for (let k=0;k<4;k++){
    const a=c[k], b=c[(k+1)%4], len=Math.hypot(b[0]-a[0],b[1]-a[1]), ux=(b[0]-a[0])/len, uy=(b[1]-a[1])/len;
    const L = len-2*r, n = Math.max(1, Math.round(L/step));
    for (let i=0;i<=n;i++){ const d = r + L*i/n; P.push([a[0]+ux*d, a[1]+uy*d]); }
    P.push([b[0],b[1]]);
  }
  return P;
}
function curve(a,c,b,n=20){ const P=[]; for(let i=0;i<=n;i++){ const t=i/n, u=1-t; P.push([u*u*a[0]+2*u*t*c[0]+t*t*b[0], u*u*a[1]+2*u*t*c[1]+t*t*b[1]]); } return P; }
function cubic(a,b,c,d,n=24){ const P=[]; for(let i=0;i<=n;i++){ const t=i/n,u=1-t; P.push([u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0], u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]]); } return P; }
function ellPts(cx,cy,rx,ry,a0,a1,n=40){ const P=[]; for(let i=0;i<=n;i++){ const a=lerp(a0,a1,i/n); P.push([cx+Math.cos(a)*rx, cy+Math.sin(a)*ry]); } return P; }
function lens(P){ const s=[]; let L=0; for(let i=1;i<P.length;i++){ const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]); s.push(d); L+=d; } return {s,L}; }
function cutPath(P,p){
  const {s,L} = lens(P); let tgt = L*clamp(p); const out=[P[0]];
  for (let i=0;i<s.length;i++){
    if (tgt <= s[i]){ const u = s[i] ? tgt/s[i] : 0; out.push([lerp(P[i][0],P[i+1][0],u), lerp(P[i][1],P[i+1][1],u)]); return out; }
    tgt -= s[i]; out.push(P[i+1]);
  }
  return out;
}
function ptAt(P,f){
  const {s,L} = lens(P); let tgt = L*clamp(f);
  for (let i=0;i<s.length;i++){ if (tgt <= s[i]){ const u = s[i] ? tgt/s[i] : 0; return [lerp(P[i][0],P[i+1][0],u), lerp(P[i][1],P[i+1][1],u)]; } tgt -= s[i]; }
  return P[P.length-1];
}
function strokeOpen(ctx, pts, p=1, o={}){
  if (p <= 0) return;
  let P = rough(pts, o.seed||1, o.amp ?? 1.2, o.bamp ?? .6);
  if (p < 1) P = cutPath(P, p);
  ctx.save();
  ctx.strokeStyle = o.color || C.ink; ctx.lineWidth = o.lw || 4; ctx.lineCap='round'; ctx.lineJoin='round';
  if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
  if (o.dash) ctx.setLineDash(o.dash);
  pathSmooth(ctx, P, false); ctx.stroke(); ctx.setLineDash([]);
  if (o.arrow && p >= .98 && P.length > 2){
    const e = P[P.length-1], b = P[Math.max(0, P.length-4)];
    const a = Math.atan2(e[1]-b[1], e[0]-b[0]), L = o.head || 17;
    ctx.beginPath();
    ctx.moveTo(e[0]-Math.cos(a-.5)*L, e[1]-Math.sin(a-.5)*L); ctx.lineTo(e[0],e[1]);
    ctx.lineTo(e[0]-Math.cos(a+.5)*L, e[1]-Math.sin(a+.5)*L); ctx.stroke();
  }
  ctx.restore();
}
function card(ctx,x,y,w,h,o={}){
  const pts = rough(rectPts(x,y,w,h,o.r ?? 26), o.seed||1, o.amp ?? 1.3, o.bamp ?? .55);
  const p = o.p ?? 1;
  ctx.save();
  if (o.fill !== null && p > .8){
    ctx.save(); ctx.globalAlpha *= clamp((p-.8)/.2);
    pathSmooth(ctx,pts,true); ctx.fillStyle = o.fill || C.white; ctx.fill(); ctx.restore();
  }
  ctx.strokeStyle = o.color || C.ink; ctx.lineWidth = o.lw || 4; ctx.lineJoin='round'; ctx.lineCap='round';
  if (o.dash) ctx.setLineDash(o.dash);
  if (p >= 1){ pathSmooth(ctx,pts,true); ctx.stroke(); }
  else { pathSmooth(ctx, cutPath([...pts, pts[0], pts[1]], p), false); ctx.stroke(); }
  ctx.restore();
}
function blobShape(ctx, cx, cy, rx, ry, seed, k=.06, n=28){
  const P=[]; for(let i=0;i<n;i++){ const a=i/n*Math.PI*2; const r=1+k*Math.sin(a*7+seed)+k*.6*Math.sin(a*11+seed*2); P.push([cx+Math.cos(a)*rx*r, cy+Math.sin(a)*ry*r]); }
  return rough(P, seed, .8, .5);
}
function withPop(ctx, cx, cy, k, fn){
  if (k <= .002) return;
  ctx.save(); ctx.globalAlpha *= clamp(k*2.5);
  ctx.translate(cx,cy); ctx.scale(k,k); ctx.translate(-cx,-cy); fn(); ctx.restore();
}

/* ───────────── typography ───────────── */
function text(ctx,s,x,y,font,color=C.ink,align='left',alpha=1){
  if (alpha <= 0) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.font=font; ctx.fillStyle=color; ctx.textAlign=align; ctx.textBaseline='alphabetic'; ctx.fillText(s,x,y); ctx.restore();
}
function tw(ctx, s, font){ ctx.save(); ctx.font = font; const w = ctx.measureText(s).width; ctx.restore(); return w; }
function words(ctx, s, x, y, font, lt, t0, o={}){
  const ws = s.split(' ');
  ctx.save(); ctx.font = font;
  const space = ctx.measureText(' ').width, W = ws.map(w=>ctx.measureText(w).width);
  const total = W.reduce((a,b)=>a+b,0) + space*(ws.length-1);
  let cx = o.align==='center' ? x-total/2 : o.align==='right' ? x-total : x;
  ws.forEach((w,i)=>{
    const tt = lt - t0 - i*(o.stagger ?? .07);
    if (tt > 0){
      const k = spring(tt, 2.3, .55);
      ctx.save(); ctx.globalAlpha *= clamp(tt/.2);
      ctx.fillStyle = (o.colors && o.colors[i]) || o.color || C.ink;
      ctx.translate(cx + W[i]/2, y + (1-k)*(o.rise ?? 36)); ctx.rotate((1-k)*.1);
      ctx.textAlign='center'; ctx.fillText(w,0,0); ctx.restore();
    }
    cx += W[i] + space;
  });
  ctx.restore();
  return total;
}
function headline(ctx, s, lt, y=132){ words(ctx, s, 800, y, F.serif(600,64), lt, .05, {align:'center', stagger:.06}); }
function typeTokens(ctx, tokens, x, y, font, n, caret){
  if (n <= 0) return 0;
  ctx.save(); ctx.font = font; ctx.textBaseline='alphabetic'; let cx = x, left = n;
  for (const [s,col] of tokens){ if (left <= 0) break; const part = s.slice(0,left); ctx.fillStyle = col; ctx.fillText(part,cx,y); cx += ctx.measureText(part).width; left -= s.length; }
  if (caret){ const fs = parseInt(font.split(' ')[1]); ctx.fillStyle=C.ink; ctx.fillRect(cx+3, y-fs*.78, 3, fs*.95); }
  ctx.restore();
  return cx - x;
}
const tokLen = toks => toks.reduce((a,t)=>a+t[0].length,0);
function typed(lt, t0, cps){ return lt < t0 ? 0 : Math.floor((lt-t0)*cps); }
function tag(ctx, s, cx, y, k, o={}){
  if (k <= .002) return;
  const size = o.size || 20, font = F.mono(600,size);
  const w = tw(ctx,s,font) + 44 + (o.dot ? 24 : 0), h = size + 30;
  withPop(ctx, cx, y+h/2, k, () => {
    card(ctx, cx-w/2, y, w, h, {seed:o.seed||9, fill:o.fill||C.cream, r:14, lw:3.4});
    let tx = cx - w/2 + 22;
    if (o.dot){ ctx.beginPath(); ctx.arc(tx+7, y+h/2, 7.5, 0, 7); ctx.fillStyle=o.dot; ctx.fill(); ctx.lineWidth=2.6; ctx.strokeStyle=C.ink; ctx.stroke(); tx += 24; }
    text(ctx, s, tx, y + h/2 + size*.36, font, C.ink);
  });
}
function bubble(ctx, x, y, w, h, tx, ty, seed, k, content){
  withPop(ctx, tx, ty, k, () => {
    card(ctx, x, y, w, h, {seed, r:30, lw:3.6});
    const bx = clamp(tx, x+40, x+w-40), by = y+h;
    ctx.save(); ctx.lineWidth=3.6; ctx.strokeStyle=C.ink; ctx.fillStyle=C.white; ctx.lineJoin='round';
    ctx.beginPath(); ctx.moveTo(bx-16, by-3); ctx.lineTo(tx, ty); ctx.lineTo(bx+12, by-3); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(bx-16, by-1); ctx.lineTo(tx, ty); ctx.lineTo(bx+12, by-1); ctx.stroke();
    ctx.restore();
    if (content) content();
  });
}

/* ───────────── icons & props ───────────── */
function rr(ctx,x,y,w,h,r){ ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }
function gear(ctx, x, y, r, rot, fill){
  ctx.save(); ctx.translate(x,y); ctx.rotate(rot); ctx.beginPath();
  for (let k=0;k<8;k++){
    const a = k/8*Math.PI*2;
    [[-.24,.78],[-.15,1],[.15,1],[.24,.78]].forEach(([da,rf],j)=>{ const px=Math.cos(a+da)*r*rf, py=Math.sin(a+da)*r*rf; (k||j)?ctx.lineTo(px,py):ctx.moveTo(px,py); });
  }
  ctx.closePath(); ctx.fillStyle=fill; ctx.fill(); ctx.lineWidth=3.4; ctx.strokeStyle=C.ink; ctx.stroke();
  ctx.beginPath(); ctx.arc(0,0,r*.3,0,7); ctx.fillStyle=C.white; ctx.fill(); ctx.stroke();
  ctx.restore();
}
function icon(ctx, kind, x, y, T, s=1){
  ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.lineWidth=3.4; ctx.strokeStyle=C.ink; ctx.lineJoin='round'; ctx.lineCap='round';
  if (kind==='pin'){
    ctx.beginPath(); ctx.moveTo(0,22); ctx.bezierCurveTo(-6,10,-20,2,-20,-8); ctx.arc(0,-8,20,Math.PI,0); ctx.bezierCurveTo(20,2,6,10,0,22); ctx.closePath();
    ctx.fillStyle=C.coralSoft; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0,-8,7,0,7); ctx.fillStyle=C.white; ctx.fill(); ctx.stroke();
  } else if (kind==='card'){
    rr(ctx,-25,-17,50,34,6); ctx.fillStyle=C.tealSoft; ctx.fill(); ctx.stroke();
    ctx.fillStyle=C.ink; ctx.fillRect(-25,-9,50,7); rr(ctx,-17,4,11,8,2); ctx.fillStyle=C.amber; ctx.fill(); ctx.lineWidth=2; ctx.stroke();
  } else if (kind==='sun'){
    ctx.save(); ctx.rotate(T*.6);
    for (let i=0;i<8;i++){ const a=i/8*Math.PI*2; ctx.beginPath(); ctx.moveTo(Math.cos(a)*18,Math.sin(a)*18); ctx.lineTo(Math.cos(a)*25,Math.sin(a)*25); ctx.stroke(); }
    ctx.restore(); ctx.beginPath(); ctx.arc(0,0,12,0,7); ctx.fillStyle=C.amber; ctx.fill(); ctx.stroke();
  } else if (kind==='key'){
    ctx.beginPath(); ctx.arc(-11,0,11,0,7); ctx.fillStyle=C.lavSoft; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(-11,0,3.6,0,7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(25,0); ctx.moveTo(17,0); ctx.lineTo(17,8); ctx.moveTo(23,0); ctx.lineTo(23,6); ctx.stroke();
  } else if (kind==='truck'){
    rr(ctx,-25,-15,29,25,3); ctx.fillStyle=C.coralSoft; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(4,-6); ctx.lineTo(15,-6); ctx.lineTo(23,3); ctx.lineTo(23,10); ctx.lineTo(4,10); ctx.closePath(); ctx.fillStyle=C.white; ctx.fill(); ctx.stroke();
    [[-14,13],[14,13]].forEach(([wx,wy])=>{ ctx.beginPath(); ctx.arc(wx,wy,5.5,0,7); ctx.fillStyle=C.ink; ctx.fill(); });
  } else if (kind==='doc'){
    ctx.beginPath(); ctx.moveTo(-15,-21); ctx.lineTo(8,-21); ctx.lineTo(16,-13); ctx.lineTo(16,21); ctx.lineTo(-15,21); ctx.closePath(); ctx.fillStyle=C.white; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8,-21); ctx.lineTo(8,-13); ctx.lineTo(16,-13); ctx.moveTo(-8,-5); ctx.lineTo(9,-5); ctx.moveTo(-8,3); ctx.lineTo(9,3); ctx.moveTo(-8,11); ctx.lineTo(3,11); ctx.lineWidth=2.6; ctx.stroke();
  }
  ctx.restore();
}
function bulb(ctx, x, y, tau, T){
  const k = spring(tau, 2.4, .45);
  withPop(ctx, x, y, k, () => {
    ctx.save(); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.lineCap='round';
    const g = ctx.createRadialGradient(x,y,4,x,y,70); g.addColorStop(0,'rgba(255,214,120,.55)'); g.addColorStop(1,'rgba(255,214,120,0)');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,70,0,7); ctx.fill();
    ctx.beginPath(); ctx.arc(x,y,28,Math.PI*.78,Math.PI*2.22); ctx.lineTo(x+10,y+40); ctx.lineTo(x-10,y+40); ctx.closePath(); ctx.fillStyle='#f8dd8b'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x-11,y+48); ctx.lineTo(x+11,y+48); ctx.moveTo(x-8,y+56); ctx.lineTo(x+8,y+56); ctx.stroke();
    ctx.lineWidth=2.6; ctx.beginPath(); ctx.moveTo(x-6,y+38); ctx.lineTo(x-4,y+8); ctx.lineTo(x+4,y+8); ctx.lineTo(x+6,y+38); ctx.stroke();
    const rk = at(tau,.15,.35); ctx.lineWidth=4;
    for (let i=0;i<7;i++){ const a = -Math.PI*.95 + i/6*Math.PI*.9 + Math.sin(T*2)*.03; const r0=40, r1=40+16*rk; ctx.beginPath(); ctx.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0); ctx.lineTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1); ctx.stroke(); }
    ctx.restore();
  });
}
function cloud(ctx, x, y, s){
  ctx.save(); ctx.translate(x + bjit(91,1)*1.2, y + bjit(91,2)*1.2); ctx.scale(s,s);
  ctx.lineWidth=3.2/s; ctx.strokeStyle=C.faint; ctx.lineJoin='round';
  ctx.beginPath(); ctx.moveTo(-58,22); ctx.bezierCurveTo(-80,22,-76,-6,-50,-2); ctx.bezierCurveTo(-46,-27,-12,-31,-4,-12);
  ctx.bezierCurveTo(4,-33,40,-31,40,-6); ctx.bezierCurveTo(63,-8,67,22,46,22); ctx.closePath(); ctx.stroke(); ctx.restore();
}

/* ───────────── character rig ───────────── */
const POSES = {
  idle:   { lh:[-40,-112], rh:[44,-128], pA:0,    grip:.47, bl:1,  br:-1, tilt:0,    lean:0,    look:[0,0] },
  scratch:{ lh:[-34,-272], rh:[44,-128], pA:0,    grip:.47, bl:-1, br:-1, tilt:-.08, lean:-.02, look:[-2,-3] },
  idea:   { lh:[-42,-112], rh:[72,-252], pA:.22,  grip:.2,  bl:1,  br:1,  tilt:-.05, lean:-.02, look:[1,-4] },
  point:  { lh:[-42,-114], rh:[98,-198], pA:1.08, grip:.16, bl:1,  br:1,  tilt:.05,  lean:.03,  look:[3,0] },
  present:{ lh:[-82,-162], rh:[100,-190],pA:1.28, grip:.16, bl:-1, br:1,  tilt:.04,  lean:-.02, look:[3,0] },
  happy:  { lh:[-70,-250], rh:[72,-252], pA:.35,  grip:.25, bl:-1, br:1,  tilt:0,    lean:0,    look:[0,-1] },
  think:  { lh:[16,-224],  rh:[44,-128], pA:0,    grip:.47, bl:1,  br:-1, tilt:.1,   lean:.02,  look:[-2,-5] },
  wow:    { lh:[-66,-198], rh:[56,-150], pA:-.15, grip:.4,  bl:-1, br:-1, tilt:-.05, lean:-.04, look:[0,-1] },
  hop:    { lh:[-64,-212], rh:[60,-172], pA:.25,  grip:.4,  bl:-1, br:-1, tilt:0,    lean:0,    look:[2,0] },
  write:  { lh:[60,-152],  rh:[76,-214], pA:Math.PI-.12, grip:.8, bl:1, br:1, tilt:.14, lean:.03, look:[3,5] },
  carry:  { lh:[-48,-148], rh:[44,-128], pA:.05,  grip:.47, bl:1,  br:-1, tilt:0,    lean:0,    look:[2,0] },
  give:   { lh:[92,-206],  rh:[44,-128], pA:0,    grip:.47, bl:1,  br:-1, tilt:.04,  lean:.06,  look:[3,0] },
  tray:   { lh:[64,-238],  rh:[44,-128], pA:0,    grip:.47, bl:1,  br:-1, tilt:-.03, lean:-.02, look:[2,-2] },
  serve:  { lh:[96,-176],  rh:[44,-128], pA:0,    grip:.47, bl:1,  br:-1, tilt:.06,  lean:.08,  look:[3,2] },
  idleR:  { lh:[-40,-112], rh:[40,-112], bl:1, br:-1 },
  raise:  { lh:[-40,-112], rh:[52,-262], bl:1, br:1, tilt:-.04 },
  waveL:  { lh:[-64,-254], rh:[40,-112], bl:-1, br:-1 },
  phone:  { lh:[-40,-112], rh:[36,-214], bl:1, br:1, tilt:.08, look:[2,4] },
  laptop: { lh:[24,-150],  rh:[60,-150], bl:1, br:1, tilt:.06, look:[2,3] },
};
const DEF = POSES.idle;
const resolve = p => Object.assign({}, DEF, typeof p === 'string' ? POSES[p] : p);
function mixPose(a,b,k){
  const r = {};
  for (const key in DEF){ const va=a[key], vb=b[key]; r[key] = Array.isArray(va) ? [lerp(va[0],vb[0],k), lerp(va[1],vb[1],k)] : lerp(va,vb,k); }
  return r;
}
function poseChain(keys, lt){
  let pose = resolve(keys[0][1]), face = keys[0][2] || 'smile';
  for (let i=1;i<keys.length;i++){
    const [kt,kp,kf] = keys[i]; if (lt < kt) break;
    pose = mixPose(pose, resolve(kp), spring(lt-kt, 2.1, .52));
    if (lt - kt > .08) face = kf || face;
  }
  return {pose, face};
}
function limb(ctx, sx, sy, hx, hy, l1, l2, bend){
  let dx=hx-sx, dy=hy-sy, d=Math.hypot(dx,dy)||.001; const max=l1+l2-.5;
  if (d > max){ hx=sx+dx/d*max; hy=sy+dy/d*max; dx=hx-sx; dy=hy-sy; d=max; }
  const ux=dx/d, uy=dy/d, a=(l1*l1-l2*l2+d*d)/(2*d), hh=Math.sqrt(Math.max(0,l1*l1-a*a));
  const ex=sx+ux*a-uy*hh*bend, ey=sy+uy*a+ux*hh*bend, mx=(sx+hx)/2, my=(sy+hy)/2;
  ctx.beginPath(); ctx.moveTo(sx,sy); ctx.quadraticCurveTo(lerp(mx,2*ex-mx,.85), lerp(my,2*ey-my,.85), hx, hy); ctx.stroke();
  return [hx,hy];
}
function reach(sx,sy,hx,hy,max){ const dx=hx-sx, dy=hy-sy, d=Math.hypot(dx,dy); return d>max ? [sx+dx/d*max, sy+dy/d*max] : [hx,hy]; }
function pencil(ctx, hx, hy, ang, grip, L=270){
  const dx=Math.sin(ang), dy=-Math.cos(ang), bx=hx-dx*grip*L, by=hy-dy*grip*L, W=12, bt=L-46;
  ctx.save(); ctx.translate(bx,by); ctx.rotate(ang); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.lineJoin='round';
  ctx.beginPath(); ctx.moveTo(-W,-bt); ctx.lineTo(0,-L); ctx.lineTo(W,-bt); ctx.closePath(); ctx.fillStyle=C.wood; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-4.4,-L+14); ctx.lineTo(0,-L); ctx.lineTo(4.4,-L+14); ctx.closePath(); ctx.fillStyle=C.ink; ctx.fill();
  ctx.beginPath(); ctx.rect(-W,-bt,2*W,bt-40); ctx.fillStyle=C.pencil; ctx.fill(); ctx.stroke();
  ctx.save(); ctx.lineWidth=2; ctx.strokeStyle='rgba(29,26,24,.3)'; ctx.beginPath(); ctx.moveTo(-4,-44); ctx.lineTo(-4,-bt+4); ctx.moveTo(4,-44); ctx.lineTo(4,-bt+4); ctx.stroke(); ctx.restore();
  ctx.beginPath(); ctx.rect(-W,-40,2*W,18); ctx.fillStyle=C.metal; ctx.fill(); ctx.stroke();
  ctx.save(); ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(-W,-31); ctx.lineTo(W,-31); ctx.stroke(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-W,-22); ctx.lineTo(-W,-7); ctx.quadraticCurveTo(-W,0,-W+7,0); ctx.lineTo(W-7,0); ctx.quadraticCurveTo(W,0,W,-7); ctx.lineTo(W,-22); ctx.closePath();
  ctx.fillStyle=C.eraser; ctx.fill(); ctx.stroke();
  ctx.restore();
}
const TUNIC = [[0,-217],[18,-212],[26,-196],[29,-160],[33,-118],[30,-102],[0,-98],[-30,-102],[-33,-118],[-29,-160],[-26,-196],[-18,-212]];
function face(ctx, kind, blink, look){
  const lx=look[0], ly=look[1], e1=[5+lx,-258+ly], e2=[22+lx,-259+ly];
  ctx.fillStyle=C.ink; ctx.strokeStyle=C.ink; ctx.lineCap='round';
  if (kind === 'happy'){
    ctx.lineWidth=3.6;
    [e1,e2].forEach(e=>{ ctx.beginPath(); ctx.arc(e[0],e[1]+4,5.5,Math.PI*1.12,Math.PI*1.88); ctx.stroke(); });
    ctx.beginPath(); ctx.arc(14,-245,11,.15*Math.PI,.85*Math.PI); ctx.stroke(); return;
  }
  if (blink){ ctx.lineWidth=3.4; [e1,e2].forEach(e=>{ ctx.beginPath(); ctx.moveTo(e[0]-4.5,e[1]); ctx.lineTo(e[0]+4.5,e[1]); ctx.stroke(); }); }
  else { const r = kind==='wow' ? 5.4 : 4.5; [e1,e2].forEach(e=>{ ctx.beginPath(); ctx.arc(e[0],e[1],r,0,7); ctx.fill(); }); }
  ctx.lineWidth=3.6; ctx.beginPath();
  if (kind==='o'){ ctx.arc(14,-236,5.3,0,7); }
  else if (kind==='wow'){ ctx.ellipse(14,-234,6.5,8.5,0,0,7); }
  else if (kind==='think'){ ctx.moveTo(7,-236); ctx.quadraticCurveTo(14,-239,21,-235); }
  else { ctx.arc(14,-245,9,.18*Math.PI,.82*Math.PI); }
  ctx.stroke();
}
function cap(ctx, wob){
  ctx.save(); ctx.translate(2,-282); ctx.rotate(wob); ctx.translate(-2,282);
  ctx.lineWidth=4.4; ctx.strokeStyle=C.ink;
  ctx.beginPath(); ctx.moveTo(-38,-262); ctx.bezierCurveTo(-41,-301,-10,-311,8,-307); ctx.bezierCurveTo(33,-303,45,-288,42,-268); ctx.quadraticCurveTo(2,-277,-38,-262); ctx.closePath();
  ctx.fillStyle=C.capA; ctx.fill(); ctx.stroke();
  ctx.lineWidth=2.6; ctx.beginPath(); ctx.moveTo(8,-306); ctx.quadraticCurveTo(-3,-291,-5,-271); ctx.stroke();
  ctx.beginPath(); ctx.arc(8,-307,3.5,0,7); ctx.fillStyle=C.ink; ctx.fill();
  ctx.lineWidth=4.4; ctx.beginPath(); ctx.ellipse(63,-269,27,7.5,-.12,0,Math.PI*2); ctx.fillStyle=C.capB; ctx.fill(); ctx.stroke();
  ctx.restore();
}
function hair(ctx, kind){
  ctx.save(); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.fillStyle=C.ink; ctx.lineCap='round';
  if (kind==='tuft'){ ctx.beginPath(); ctx.moveTo(-8,-289); ctx.lineTo(-13,-304); ctx.moveTo(2,-291); ctx.lineTo(2,-308); ctx.moveTo(12,-289); ctx.lineTo(18,-303); ctx.stroke(); }
  else if (kind==='bun'){ ctx.beginPath(); ctx.arc(-24,-286,12,0,7); ctx.fill(); ctx.beginPath(); ctx.arc(2,-252,39,Math.PI*1.08,Math.PI*1.62); ctx.lineWidth=9; ctx.stroke(); }
  else if (kind==='curly'){ for (let i=0;i<5;i++){ ctx.beginPath(); ctx.arc(-24+i*12,-288+Math.abs(i-2)*3,7,Math.PI,0); ctx.stroke(); } }
  ctx.restore();
}
function drawFigure(ctx, o){
  const p = o.pose, T = o.T, LW = 4.6, amp = o.walkAmp||0, ph = o.walkPh||0, pr = o.props||{};
  ctx.save();
  ctx.translate(o.x, (o.y ?? GY) - (o.air||0));
  ctx.scale(o.s*o.dir, o.s);
  const sq = o.squash||0; ctx.scale(1+sq*.55, 1-sq);
  ctx.lineCap='round'; ctx.lineJoin='round'; ctx.strokeStyle=C.ink; ctx.lineWidth=LW;
  const bob = -Math.abs(Math.cos(ph))*5*amp, tuck = o.tuck||0;
  for (let k=0;k<2;k++){
    const side = k ? 1 : -1, lph = ph + k*Math.PI;
    const fx = side*15 + Math.sin(lph)*30*amp, fy = -Math.max(0,Math.cos(lph))*16*amp - tuck*24;
    ctx.lineWidth = LW; limb(ctx, side*9, -104+bob, fx, fy, 54, 54, -1);
    ctx.fillStyle=C.ink; ctx.beginPath(); ctx.ellipse(fx+6, fy-4, 12.5, 7.2, -.05, 0, Math.PI*2); ctx.fill();
  }
  ctx.save();
  ctx.translate(0,-104); ctx.rotate((p.lean||0) + (o.lean||0)); ctx.translate(0,104+bob);
  const breath = Math.sin(T*2.1 + (o.seed||0))*.012;
  const sw = Math.sin(ph)*amp;
  const lhT = [p.lh[0] + sw*16, p.lh[1]], rhT = [p.rh[0] - sw*10, p.rh[1]];
  ctx.lineWidth = LW*.92;
  const LH = limb(ctx, -21, -182, lhT[0], lhT[1], 50, 50, p.bl);
  ctx.save(); ctx.translate(0,-104); ctx.scale(1, 1+breath); ctx.translate(0,104);
  pathSmooth(ctx, rough(TUNIC, 5 + (o.seed||0), .5, .35), true); ctx.fillStyle = o.tunic || C.tunic; ctx.fill(); ctx.lineWidth=LW; ctx.stroke();
  if (pr.tie){ ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(-5,-206); ctx.lineTo(9,-206); ctx.lineTo(11,-164); ctx.lineTo(2,-152); ctx.lineTo(-7,-164); ctx.closePath(); ctx.fillStyle=C.coral; ctx.fill(); ctx.stroke(); }
  ctx.restore();
  const RH = reach(21,-182,rhT[0],rhT[1],99.5);
  if (o.pencil) pencil(ctx, RH[0], RH[1], p.pA + (o.swing||0), p.grip);
  ctx.save();
  ctx.translate(0, -breath*100);
  ctx.translate(0,-214); ctx.rotate(p.tilt||0); ctx.translate(0,214);
  ctx.lineWidth=LW; ctx.beginPath(); ctx.arc(2,-252,39,0,Math.PI*2); ctx.fillStyle=C.white; ctx.fill(); ctx.stroke();
  const blink = ((T + (o.seed||0)*1.37) % 3.7) < .11;
  face(ctx, o.face||'smile', blink, p.look);
  if (o.cap) cap(ctx, Math.sin(ph*2)*.05*amp + (o.capKick||0));
  else if (o.hair) hair(ctx, o.hair);
  ctx.restore();
  ctx.strokeStyle=C.ink; ctx.lineWidth=LW*.92;
  limb(ctx, 21, -182, rhT[0], rhT[1], 50, 50, p.br);
  if (pr.notepad){ ctx.save(); ctx.translate(LH[0]-6, LH[1]-18); ctx.rotate(-.12); rr(ctx,-22,-30,44,54,4); ctx.fillStyle=C.cream; ctx.fill(); ctx.lineWidth=3.2; ctx.stroke(); ctx.lineWidth=2; for(let i=0;i<4;i++){ ctx.beginPath(); ctx.moveTo(-14,-16+i*10); ctx.lineTo(10 - (i===3?10:0),-16+i*10); ctx.stroke(); } ctx.restore(); }
  if (pr.ticket){ ctx.save(); ctx.translate(LH[0]+2, LH[1]-20); ctx.rotate(.18); rr(ctx,-13,-17,26,34,3); ctx.fillStyle=C.white; ctx.fill(); ctx.lineWidth=3; ctx.stroke(); ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(-7,-7); ctx.lineTo(7,-7); ctx.moveTo(-7,1); ctx.lineTo(5,1); ctx.stroke(); ctx.restore(); }
  if (pr.tray){ ctx.save(); ctx.translate(LH[0], LH[1]-4); ctx.lineWidth=3.6;
    ctx.beginPath(); ctx.arc(0,-8,30,Math.PI,Math.PI*2); ctx.closePath(); ctx.fillStyle='#eeeae3'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0,-41,5,0,7); ctx.fillStyle=C.ink; ctx.fill();
    ctx.lineWidth=2.4; ctx.beginPath(); ctx.arc(0,-8,20,Math.PI*1.2,Math.PI*1.45); ctx.stroke();
    ctx.lineWidth=3.6; ctx.beginPath(); ctx.ellipse(0,-5,46,7,0,0,7); ctx.fillStyle='#d9d4cc'; ctx.fill(); ctx.stroke(); ctx.restore(); }
  if (pr.laptop){ const cx=(LH[0]+RH[0])/2+6, cy=Math.min(LH[1],RH[1]); ctx.save(); ctx.lineWidth=3.4;
    rr(ctx,cx-46,cy-64,92,60,6); ctx.fillStyle='#2d2926'; ctx.fill(); ctx.stroke();
    [[C.teal,46],[C.coral,30],[C.amber,52],[C.lav,24]].forEach(([c,w],i)=>{ ctx.fillStyle=c; ctx.fillRect(cx-36+(i%2)*8, cy-54+i*12, w, 5); });
    ctx.beginPath(); ctx.moveTo(cx-56,cy-3); ctx.lineTo(cx+56,cy-3); ctx.lineTo(cx+48,cy+7); ctx.lineTo(cx-48,cy+7); ctx.closePath(); ctx.fillStyle='#d9d4cc'; ctx.fill(); ctx.stroke(); ctx.restore(); }
  if (pr.briefcase){ ctx.save(); ctx.translate(RH[0], RH[1]); ctx.lineWidth=3.4; ctx.beginPath(); ctx.arc(0,4,9,Math.PI,0); ctx.stroke(); rr(ctx,-24,4,48,34,5); ctx.fillStyle='#c4946e'; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-24,18); ctx.lineTo(24,18); ctx.lineWidth=2.4; ctx.stroke(); ctx.restore(); }
  if (pr.phone){ ctx.save(); ctx.translate(RH[0]-2, RH[1]-10); ctx.rotate(-.25); ctx.lineWidth=3.2; rr(ctx,-11,-22,22,40,5); ctx.fillStyle=C.ink; ctx.fill(); ctx.stroke(); rr(ctx,-7,-17,14,28,2); ctx.fillStyle=C.tealSoft; ctx.fill(); ctx.restore(); }
  ctx.fillStyle=C.ink;
  [LH, reach(21,-182,rhT[0],rhT[1],99.5)].forEach(h=>{ ctx.beginPath(); ctx.arc(h[0],h[1],6.8,0,Math.PI*2); ctx.fill(); });
  ctx.restore();
  ctx.restore();
}
function shadow(ctx, x, s, air=0){
  const k = clamp(1 - air/420, .3, 1);
  ctx.save(); ctx.fillStyle=`rgba(60,40,30,${.1*k})`; ctx.beginPath(); ctx.ellipse(x, GY+3, 52*s*k, 8*s, 0, 0, 7); ctx.fill(); ctx.restore();
}

/* ───────────── cenas prontas: capa e resumo ───────────── */
const PARTES = ['o que é', 'pra que serve', 'como funciona', 'exemplos', 'resumo'];

/** Capa da aula. o: { l1, l2a, l2b (em coral), linha (texto mono), partes } */
function capa(o){
  const partes = o.partes || PARTES;
  return {
    ch:0, hs:1.32, path:[{t:0,x:400,dir:1}],
    poses:[[0,'scratch','o'],[2.55,'idea','smile']],
    sfx:[[.6,'pop'],[.9,'tap'],[1.0,'tap'],[1.2,'tap'],[1.35,'tap'],[1.5,'tap'],[1.75,'scribble'],[2.1,'type'],[2.55,'ding'], ...partes.map((_,i)=>[3.0+i*.15,'pop'])],
    draw(ctx, lt, T){
      const top = GY - 1.32*310;
      if (lt > .6 && lt < 2.8){
        const k = sp(lt,.6,2.6,.42) * (1 - at(lt,2.45,.3));
        withPop(ctx, 430, top-60, k, () => { ctx.save(); ctx.translate(430, top-60); ctx.rotate(Math.sin(T*3.2)*.14); text(ctx,'?',0,32,F.hand(700,124),C.ink,'center'); ctx.restore(); });
      }
      if (lt > 2.5) bulb(ctx, 420, top-90, lt-2.5, T);
      const x0 = 680, f1 = F.serif(600,108), f2 = F.serif(600,108,true);
      words(ctx, o.l1, x0, 330, f1, lt, .9, {stagger:.1});
      const wA = o.l2a ? tw(ctx, o.l2a + ' ', f1) : 0, wB = tw(ctx, o.l2b, f2);
      if (o.l2a) words(ctx, o.l2a, x0, 456, f1, lt, 1.2);
      words(ctx, o.l2b, x0+wA, 456, f2, lt, 1.35, {color:C.coral});
      strokeOpen(ctx, [[x0+wA-4,484],[x0+wA+wB*.5,475],[x0+wA+wB+10,481]], at(lt,1.75,.4), {seed:3, lw:8, color:C.coral, amp:1.6});
      const n = typed(lt, 2.1, 46);
      typeTokens(ctx, [[o.linha, C.slate]], x0+4, 548, F.mono(500,21), n, n < o.linha.length && lt > 2.1 && Math.floor(T*3)%2===0);
      let cx = x0, cy = 590;
      partes.forEach((c,i) => {
        const w = tw(ctx,c,F.hand(700,34)) + 70;
        if (cx + w > 1560){ cx = x0; cy += 80; }
        const k = sp(lt, 3.0 + i*.15, 2.6, .5), bx = cx, by = cy;
        withPop(ctx, bx+w/2, by+31, k, () => {
          card(ctx, bx, by, w, 62, {seed:20+i, fill: i===0 ? C.cream : C.white, r:18, lw:3.6});
          ctx.save(); ctx.lineWidth=3; ctx.strokeStyle=C.ink; ctx.beginPath(); ctx.arc(bx+29,by+31,14,0,7); ctx.stroke(); ctx.restore();
          text(ctx, String(i+1), bx+29, by+37, F.mono(700,16), C.ink, 'center');
          text(ctx, c, bx+52, by+42, F.hand(700,34));
        });
        cx += w + 16;
      });
    },
  };
}

/** Resumo com bandeirinhas. o: { itens: [{ t, a, b }], proxima, titulo } */
function resumo(o){
  const n = o.itens.length, x0 = 470, x1 = 1410, gap = n > 1 ? (x1-x0)/(n-1) : 0, cw = n > 1 ? Math.min(330, gap-16) : 330;
  const YS = [666,650,638,652], COLS = [C.tealSoft, C.coralSoft, C.amberSoft, C.lavSoft];
  const S = o.itens.map((it,i) => Object.assign({x:x0 + i*gap, y:YS[i%4], c:COLS[i%4]}, it));
  const trilha = [[300,712]];
  S.forEach((s,i) => { trilha.push([s.x, s.y]); if (i < n-1) trilha.push([s.x + gap/2, 690 - (i%2)*24]); });
  trilha.push([1520,660]);
  return {
    ch: o.ch ?? 4, path:[{t:0,x:130,dir:1}],
    poses:[[0,'idle','smile'],[.5,'present','o'],[3.3,'happy','happy']],
    sfx:[[.25,'scribble'], ...S.map((_,i)=>[.9+i*.45,'tap']), ...S.map((_,i)=>[1.15+i*.45,'pop']), [3.28,'hop'],[4.1,'hop'],[4.4,'pop'],[4.6,'ding']],
    hop(lt){
      let air=0, squash=0, tuck=0;
      for (const tj of [3.3, 4.1]){
        const d = lt - tj;
        if (d > -.14 && d < 0) squash += .14*Math.sin(Math.PI*(d+.14)/.14);
        if (d >= 0 && d < .56){ const q = d/.56; air = 4*130*q*(1-q); tuck = Math.sin(Math.PI*q); squash -= .07*Math.sin(Math.PI*q); }
        if (d >= .56 && d < 1.3) squash += .2*Math.exp(-(d-.56)*8)*Math.cos((d-.56)*20);
      }
      return {air, squash, tuck};
    },
    draw(ctx, lt, T){
      headline(ctx, o.titulo || 'Resumindo a aula', lt);
      strokeOpen(ctx, trilha, at(lt,.25,1.1), {seed:200, lw:4.2, dash:[16,12]});
      S.forEach((s,i) => {
        const td = .9 + i*.45, h = dropBounce(lt-td, 420);
        if (h !== null){
          const sq = impact(lt-td,420);
          ctx.save(); ctx.translate(s.x, s.y-h); ctx.scale(1+sq*.4,1-sq);
          ctx.lineWidth=4.4; ctx.strokeStyle=C.ink; ctx.lineCap='round';
          ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(0,-150); ctx.stroke();
          const P=[]; for (let j=0;j<=6;j++){ const x=j*15; P.push([x, -148 + Math.sin(T*5 - j*.7)*4*(j/6)]); }
          for (let j=6;j>=0;j--){ const x=j*15; P.push([x, -104 - j*2 + Math.sin(T*5 - j*.7 + .4)*4*(j/6)]); }
          ctx.beginPath(); P.forEach((p,j)=>j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); ctx.closePath(); ctx.fillStyle=s.c; ctx.fill(); ctx.stroke();
          text(ctx, String(i+1), 34, -118, F.mono(700,22), C.ink, 'center');
          ctx.beginPath(); ctx.ellipse(0,2,16,5,0,0,7); ctx.fillStyle=C.ink; ctx.fill();
          ctx.restore();
        }
        const k = sp(lt, td+.25, 2.4, .5);
        withPop(ctx, s.x, 420, k, () => {
          card(ctx, s.x-cw/2, 250, cw, 165, {seed:210+i});
          if (!s.b){   // resumo enxuto: uma palavra grande por cartão
            let z = 50; while (z > 24 && tw(ctx, s.a, F.hand(700,z)) > cw-36) z--;
            text(ctx, s.t, s.x, 296, F.mono(700, cw < 300 ? 18 : 21), C.coral, 'center'); text(ctx, s.a, s.x, 366, F.hand(700,z), C.ink, 'center'); return;
          }
          text(ctx, s.t, s.x-cw/2+24, 294, F.mono(700, cw < 300 ? 18 : 20), C.coral);
          text(ctx, s.a, s.x-cw/2+24, 340, F.hand(700,32));
          text(ctx, s.b, s.x-cw/2+24, 378, F.hand(700,32));
        });
        strokeOpen(ctx, [[s.x,420],[s.x-6,450],[s.x,s.y-158]], at(lt,td+.5,.3), {seed:215+i, lw:3, dash:[2,9]});
      });
      if (lt > 3.3){
        const hx = 130, hy = GY - 360;
        [3.3, 4.1].forEach((tj,j) => {
          const d = lt - tj - .2; if (d < 0 || d > .9) return;
          const kk = eo(d/.5), a = 1 - at(d,.5,.4);
          ctx.save(); ctx.globalAlpha = a; ctx.lineWidth=4; ctx.strokeStyle = j ? C.coral : C.ink; ctx.lineCap='round';
          for (let i=0;i<7;i++){ const ang = -Math.PI*.95 + i/6*Math.PI*.9; const r0 = 70+40*kk, r1 = r0+18; ctx.beginPath(); ctx.moveTo(hx+Math.cos(ang)*r0, hy+Math.sin(ang)*r0); ctx.lineTo(hx+Math.cos(ang)*r1, hy+Math.sin(ang)*r1); ctx.stroke(); }
          ctx.restore();
        });
      }
      if (o.proxima) tag(ctx, o.proxima, 1100, 792, sp(lt,4.4,2.4,.5), {seed:220, fill:C.coralSoft});
    },
  };
}

/* ───────────── porta para a próxima aula ───────────── */
const PW = 210, PH = 390, LUZ = '#fff1c4';
/** Porta em pé no chão, centrada em x. ab = abertura (0 fechada · 1 escancarada). */
function porta(ctx, x, ab, T, o={}){
  const s = o.s || 1, w = PW, h = PH;
  ctx.save(); ctx.translate(x, GY); ctx.scale(s, s);
  if (ab > .01){   // clarão que vaza para fora
    ctx.save(); ctx.globalAlpha *= clamp(ab*1.4);
    const g = ctx.createRadialGradient(0,-h/2,30,0,-h/2,470);
    g.addColorStop(0,'rgba(255,232,160,.8)'); g.addColorStop(1,'rgba(255,232,160,0)');
    ctx.fillStyle = g; ctx.fillRect(-480,-h-260,960,h+330);
    ctx.restore();
  }
  card(ctx, -w/2-18, -h-18, w+36, h+22, {seed:901, fill:C.wood, r:12, lw:4.6});
  ctx.save(); rr(ctx,-w/2,-h,w,h,5); ctx.fillStyle = LUZ; ctx.fill(); ctx.clip();
  if (ab > .01){   // raios girando lá dentro
    ctx.globalAlpha *= clamp(ab*1.6)*.55; ctx.strokeStyle = C.amber; ctx.lineWidth = 9; ctx.lineCap = 'round';
    for (let i=0;i<9;i++){ const a = T*.5 + i/9*Math.PI*2; ctx.beginPath(); ctx.moveTo(Math.cos(a)*40, -h/2+Math.sin(a)*40); ctx.lineTo(Math.cos(a)*420, -h/2+Math.sin(a)*420); ctx.stroke(); }
  }
  ctx.restore();
  // folha: dobradiça à esquerda, abre para dentro (o lado solto encurta em perspectiva)
  const lw = w*(1-.8*ab), Q = (u,v) => [-w/2 + lw*u, lerp(-h + 30*ab*u, -12*ab*u, v)];
  const quad = (u0,v0,u1,v1) => { ctx.beginPath(); [[u0,v0],[u1,v0],[u1,v1],[u0,v1]].forEach(([u,v],i)=>{ const q = Q(u,v); i ? ctx.lineTo(q[0],q[1]) : ctx.moveTo(q[0],q[1]); }); ctx.closePath(); };
  ctx.lineJoin = 'round'; ctx.strokeStyle = C.ink;
  quad(0,0,1,1); ctx.fillStyle = C.teal; ctx.fill(); ctx.lineWidth = 4.6; ctx.stroke();
  ctx.lineWidth = 3.2; ctx.fillStyle = C.tealSoft;
  quad(.15,.07,.85,.44); ctx.fill(); ctx.stroke();
  quad(.15,.56,.85,.92); ctx.fill(); ctx.stroke();
  const k = Q(.86,.5); ctx.beginPath(); ctx.arc(k[0],k[1],10,0,7); ctx.fillStyle = C.amber; ctx.fill(); ctx.lineWidth = 3.4; ctx.stroke();
  ctx.restore();
}
/** Véu de luz por cima do vão: esconde o boneco quando ele está "lá dentro". */
function portaVeu(ctx, x, a, s=1){
  if (a <= .01) return;
  ctx.save(); ctx.translate(x, GY); ctx.scale(s, s); ctx.globalAlpha *= clamp(a);
  rr(ctx,-PW/2,-PH,PW,PH,5); ctx.fillStyle = LUZ; ctx.fill();
  ctx.restore();
}
function quebra(ctx, txt, font, max){
  const out = []; let l = '';
  for (const p of txt.split(' ')){ const c = l ? l+' '+p : p; if (l && tw(ctx,c,font) > max){ out.push(l); l = p; } else l = c; }
  if (l) out.push(l);
  return out;
}

/* ───────────── som ───────────── */
const Snd = {
  ac:null, master:null, bus:null, on:true, noise:null,
  init(){
    if (this.ac) { if (this.ac.state === 'suspended') this.ac.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    this.ac = new AC(); this.master = this.ac.createGain(); this.master.gain.value = .5; this.master.connect(this.ac.destination);
    const len = this.ac.sampleRate; this.noise = this.ac.createBuffer(1,len,this.ac.sampleRate);
    const d = this.noise.getChannelData(0); for (let i=0;i<len;i++) d[i] = Math.random()*2-1;
  },
  newBus(){
    if (!this.ac) return;
    if (this.bus){ const old = this.bus; old.gain.setTargetAtTime(0, this.ac.currentTime, .03); setTimeout(()=>old.disconnect(), 400); }
    this.bus = this.ac.createGain(); this.bus.connect(this.master);
  },
  at(type, delay){ if (!this.ac || !this.on || !this.bus || delay < -.05) return; const t = this.ac.currentTime + Math.max(0,delay); SFX[type] && SFX[type](this.ac, this.bus, t, this.noise); },
};
function tone(ac,out,t,type,f0,f1,dur,vol){
  const o = ac.createOscillator(), g = ac.createGain(); o.type = type;
  o.frequency.setValueAtTime(f0,t); o.frequency.exponentialRampToValueAtTime(f1,t+dur*.8);
  g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+.012); g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g).connect(out); o.start(t); o.stop(t+dur+.02);
}
function noiseHit(ac,out,t,buf,ftype,f0,f1,dur,vol,q=1){
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = buf; f.type = ftype; f.Q.value = q; f.frequency.setValueAtTime(f0,t); f.frequency.exponentialRampToValueAtTime(f1,t+dur);
  g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+dur*.3); g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  s.connect(f).connect(g).connect(out); s.start(t, Math.random()*.5); s.stop(t+dur+.02);
}
const SFX = {
  pop:(ac,o,t)=>tone(ac,o,t,'sine',420,980,.14,.2),
  tap:(ac,o,t)=>tone(ac,o,t,'triangle',260,160,.09,.2),
  hop:(ac,o,t)=>tone(ac,o,t,'sine',230,520,.16,.09),
  passo:(ac,o,t,n)=>{ tone(ac,o,t,'triangle',190,110,.07,.07); noiseHit(ac,o,t,n,'lowpass',900,300,.05,.04); },
  click:(ac,o,t)=>{ tone(ac,o,t,'square',1500,1200,.03,.04); tone(ac,o,t,'triangle',800,600,.06,.1); },
  thud:(ac,o,t,n)=>{ tone(ac,o,t,'sine',150,52,.3,.42); noiseHit(ac,o,t,n,'lowpass',600,200,.14,.16); },
  whoosh:(ac,o,t,n)=>noiseHit(ac,o,t,n,'bandpass',320,1900,.42,.12,.8),
  ding:(ac,o,t)=>{ tone(ac,o,t,'sine',1318,1310,1.1,.09); tone(ac,o,t+.01,'sine',1976,1970,.8,.04); },
  scribble:(ac,o,t,n)=>{ for (let i=0;i<4;i++) noiseHit(ac,o,t+i*.075,n,'highpass',2600,3400,.06,.035,.7); },
  type:(ac,o,t,n)=>{ for (let i=0;i<6;i++) noiseHit(ac,o,t+i*.07,n,'bandpass',3200,2800,.025,.05,4); },
  fall:(ac,o,t,n)=>{ tone(ac,o,t,'sine',700,140,.5,.08); noiseHit(ac,o,t,n,'bandpass',1400,300,.5,.06,.8); },
};

/* ───────────── aquarela, papel e grão ───────────── */
const FREQS=[2,3,4,5,7,9,12,16,21,28,37], AMPS=[.13,.1,.08,.06,.05,.04,.03,.022,.015,.01,.007], WQ=.55;
function blobPoly(b, layer, scale){
  const P=[];
  for (let i=0;i<200;i++){
    const a = i/200*Math.PI*2; let r = 1;
    for (let f=0;f<FREQS.length;f++) r += AMPS[f]*Math.sin(FREQS[f]*a + b.ph[f] + (f>3 ? b.lp[layer][f] : 0));
    P.push([b.x + Math.cos(a)*b.rx*r*scale, b.y + Math.sin(a)*b.ry*r*scale]);
  }
  return P;
}
function polyPath(g,P){ g.beginPath(); P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.closePath(); }
function paintBlob(b){
  const bw = b.rx*2*1.5 + 120, bh = b.ry*2*1.5 + 120;
  const cv = document.createElement('canvas'); cv.width = Math.ceil(bw*WQ); cv.height = Math.ceil(bh*WQ);
  const g = cv.getContext('2d'), ox = b.x - bw/2, oy = b.y - bh/2;
  g.setTransform(WQ,0,0,WQ,-ox*WQ,-oy*WQ);
  const [r,gg,bb] = b.col, A = b.a;
  g.filter = 'blur(9px)';
  for (let L=0;L<4;L++){ polyPath(g, blobPoly(b,L,.9+L*.035)); g.fillStyle=`rgba(${r},${gg},${bb},${.13*A})`; g.fill(); }
  g.filter = 'blur(1px)';
  for (let L=4;L<11;L++){ polyPath(g, blobPoly(b,L,.88+(L-4)*.02)); g.fillStyle=`rgba(${r},${gg},${bb},${.075*A})`; g.fill(); }
  g.filter = 'blur(1.5px)'; polyPath(g, blobPoly(b,11,1.0)); g.lineWidth=6; g.strokeStyle=`rgba(${r-40},${gg-50},${bb-50},${.12*A})`; g.stroke();
  g.filter = 'none';
  g.save(); polyPath(g, blobPoly(b,6,1.0)); g.clip();
  const R = mulberry(b.seed*13+5);
  for (let i=0;i<2200;i++){ const x=b.x+(R()-.5)*2.1*b.rx, y=b.y+(R()-.5)*2.1*b.ry, s=1+R()*2.4; g.fillStyle=`rgba(${r-70},${gg-80},${bb-80},${R()*.07*A})`; g.fillRect(x,y,s,s); }
  g.globalCompositeOperation='destination-out'; g.filter='blur(12px)';
  for (let i=0;i<6;i++){ g.fillStyle=`rgba(0,0,0,${.14+R()*.16})`; g.beginPath(); g.ellipse(b.x+(R()-.5)*b.rx*1.3, b.y-b.ry*.2+(R()-.5)*b.ry*1.1, 30+R()*100, 20+R()*60, R()*3, 0, 7); g.fill(); }
  g.restore(); g.filter='none'; g.globalCompositeOperation='source-over';
  b.cv = cv; b.ox = ox; b.oy = oy; b.bw = bw; b.bh = bh;
}
function makeShelf(){
  const tmp = document.createElement('canvas'); tmp.width=1560; tmp.height=220;
  const g = tmp.getContext('2d'), R = mulberry(5), cols=['#aaa8a4','#c9c6e6','#9fc2b7','#bab7b1','#e6a98d','#a5a39e','#d9d6d0'];
  for (let row=0;row<2;row++){
    let x = 10 + row*60;
    while (x < 1480){
      if (R() < .16){ x += 70; continue; }
      g.fillStyle = cols[Math.floor(R()*cols.length)]; rr(g, x, 30+row*64, 112, 56, 8); g.fill();
      g.fillStyle='rgba(255,255,255,.65)'; g.beginPath(); g.moveTo(x+50,50+row*64); g.lineTo(x+64,58+row*64); g.lineTo(x+50,66+row*64); g.closePath(); g.fill();
      x += 116;
    }
  }
  const s = document.createElement('canvas'); s.width=1560; s.height=220;
  const sc = s.getContext('2d'); sc.filter='blur(2.6px)'; sc.drawImage(tmp,0,0);
  return s;
}
function makeGrain(){
  const c = document.createElement('canvas'); c.width=c.height=220;
  const g = c.getContext('2d'), img = g.createImageData(220,220), R = mulberry(11);
  for (let i=0;i<img.data.length;i+=4){ const v = R() > .5 ? 255 : 40; img.data[i]=img.data[i+1]=img.data[i+2]=v; img.data[i+3]= R()*26; }
  g.putImageData(img,0,0);
  return c;
}

/* ═════════════════════════ AULA ═════════════════════════
   Motor.aula({ cenas: [...], capitulos: [...], numero: '01' })
   Cada cena: { ch, path:[{t,x,dir}], poses:[[t,pose,rosto]], sfx:[[t,som]], hs, mod, props, hop, draw(ctx, lt, T) }
   lt = tempo local da cena (s). As cenas ficam lado a lado (SW px cada) e o narrador pula de uma para outra. */
function aula(cfg){
  const SCENES = cfg.cenas.slice(); let N = SCENES.length;
  const CHAPTERS = cfg.capitulos || ['O que é', 'Pra que serve', 'Como funciona', 'Exemplos', 'Resumo'];
  const $ = id => document.getElementById(id);

  /* --- menu de aulas a partir de motor/curso.js --- */
  let aulaAtual = null, menuHtml = '';
  if (window.Curso){
    const aqui = decodeURIComponent(location.pathname.split('/').pop());
    let k = 0;
    menuHtml = Curso.modulos.map((m, i) => `
      <h3><b>${m.rotulo || 'Módulo ' + (i + 1)}</b>${m.nome}</h3>
      ${m.aulas.map((a) => {
        const num = String(++k).padStart(2, '0'), aqui2 = a.arquivo === aqui;
        if (aqui2) aulaAtual = { num, titulo: a.titulo, modulo: m.nome };
        return a.arquivo
          ? `<a href="${a.arquivo}" class="${aqui2 ? 'atual' : ''}"><span>${a.titulo}</span></a>`
          : `<a class="breve"><span>${a.titulo}</span><em>em breve</em></a>`;
      }).join('')}`).join('');
  }
  const NUM = cfg.numero || (aulaAtual ? aulaAtual.num : '01');   // posição no curso (uso interno; não aparece na tela)
  const TITULO = cfg.titulo || (aulaAtual ? aulaAtual.titulo.split(':')[0].replace(/ — .*$/, '') : '');   // título curto, no canto da tela

  /* --- porta para a próxima aula: vira a última cena. Liga com `porta: true` na aula (curso.js) ou `portas: true` no curso --- */
  const todas = window.Curso ? Curso.modulos.flatMap(m => m.aulas) : [];
  const iAqui = aulaAtual ? Number(aulaAtual.num) - 1 : -1;
  const iProx = iAqui < 0 ? -1 : todas.findIndex((a, i) => i > iAqui && a.arquivo);
  const PROX = iProx < 0 ? null : { num: String(iProx + 1).padStart(2, '0'), titulo: todas[iProx].titulo, arquivo: todas[iProx].arquivo };
  const PORTA = !!PROX && (Curso.portas === true || todas[iAqui].porta === true);
  const PX = 1270, PHOST = 990;      // porta e boneco na cena final
  let iAnt = -1; for (let i = iAqui - 1; i >= 0; i--) if (todas[i].arquivo){ iAnt = i; break; }
  const ANT = iAnt < 0 ? null : { num: String(iAnt + 1).padStart(2, '0'), titulo: todas[iAnt].titulo, arquivo: todas[iAnt].arquivo };
  const VOLTA = !!ANT && (Curso.portas === true || todas[iAnt].porta === true);   // a aula anterior precisa ter a porta de onde ele sai
  const P0 = (() => { const s = Math.min(1.25, SCENES[0].hs || 1); return { s, x: Math.max(40 + PW*s/2, SCENES[0].path[0].x - 250) }; })();   // porta na 1ª cena
  let volta = null;                  // { t0 } depois que a porta de voltar apareceu na 1ª cena
  let saida = null;                  // { t0, x, s, h0, base, dir, url, sinal } enquanto o boneco atravessa uma porta
  const abreSaida = (t, dir) => saida && saida.dir === dir ? eo(at(t - saida.t0, .45, .6)) : 0;
  if (PORTA){
    const tQueda = .5, hQueda = 720;
    SCENES.push({
      ch: SCENES[N-1].ch, path:[{t:0,x:PHOST,dir:1}],
      poses:[[0,'idle','smile'],[1.3,'present','happy']],
      sfx:[[.2,'pop'],[tQueda,'fall'],[tQueda+.58,'thud'],[1.7,'pop']],
      draw(ctx, lt, T){
        text(ctx, 'PRÓXIMA AULA', 150, 300, F.mono(700,24), C.coral, 'left', at(lt,.15,.4));
        const f = F.serif(600,78), linhas = quebra(ctx, PROX.titulo, f, 700);
        linhas.forEach((l,i) => { const k = at(lt,.3+i*.14,.45); text(ctx, l, 150, 392 + i*88 + (1-eo(k))*18, f, C.ink, 'left', k); });
        const alt = dropBounce(lt - tQueda, hQueda); if (alt === null) return;
        const sq = impact(lt - tQueda, hQueda), fresta = saida ? 0 : .05 + .025*Math.sin(T*2.2);
        const ab = Math.max(fresta*at(lt,1.6,.5), abreSaida(T, 1), entrada && entrada.volta ? 1 - eo(at(T,1.6,.45)) : 0);
        ctx.save(); ctx.translate(PX, GY - alt); ctx.scale(1+sq*.35, 1-sq); ctx.translate(-PX, -GY);
        porta(ctx, PX, ab, T);
        const pk = sp(lt, tQueda+.75, 2.6, .5);
        withPop(ctx, PX, GY-PH-62, pk, () => {
          card(ctx, PX-92, GY-PH-92, 184, 58, {seed:905, fill:C.cream, r:14, lw:3.6});
          text(ctx, 'PRÓXIMA', PX, GY-PH-54, F.mono(700,24), C.ink, 'center');
        });
        ctx.restore();
        if (!saida) tag(ctx, 'CLIQUE NA PORTA OU APERTE → PARA ENTRAR', 620, 812, sp(lt,2.1,2.4,.5), {seed:906, fill:C.amberSoft});
      },
    });
    N = SCENES.length;
  }
  /* chegou por uma porta? então a aula começa com o boneco saindo dela */
  let chegada = null;                // 'ida' (veio da aula anterior) · 'volta' (veio da aula seguinte)
  try { chegada = sessionStorage.getItem('porta'); sessionStorage.removeItem('porta'); } catch (e) {}
  if (location.hash || (chegada === 'volta' && !PORTA)) chegada = null;
  let entrada = null;                // { x, s, volta } nos primeiros segundos da aula
  const MARCA = cfg.marca || (window.Curso && Curso.marca) || 'BuilderUp · Agentes de IA';

  document.body.insertAdjacentHTML('beforeend', `
    <canvas id="stage"></canvas>
    <canvas id="marca"></canvas>
    <button class="hud hamb" id="hamb" aria-label="Menu de aulas"><i></i><i></i><i></i></button>
    <div class="hud brand"><i style="background:#e7b65a"></i><i style="background:#4667ff"></i>${MARCA}</div>
    <div class="hud chapter"><small id="chNum"></small><b id="chName"></b></div>
    <div class="hud ferr">
      <button data-f="laser" title="Laser: desenhar por cima (L)"><svg viewBox="0 0 24 24"><path d="M4 20l1.2-4.6L16.6 4a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8L8.6 18.8z"/><path d="M14.5 6.5l3 3"/></svg></button>
      <button data-f="foco" title="Lanterna: destacar com o mouse, scroll muda o tamanho (S)"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/></svg></button>
      <button data-f="limpar" title="Apagar desenhos (C)"><svg viewBox="0 0 24 24"><path d="M5 7h14M10 7V4.5h4V7M7 7l1 12.5h8L17 7"/></svg></button>
    </div>
    <div class="hud hint" id="hint">use → para avançar a história</div>
    <div class="hud navs">
      <button class="snd" id="sndBtn" aria-label="Som"><svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path class="wave" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg></button>
      <button class="snd" id="repBtn" aria-label="Repetir a cena" title="Repetir a animação desta cena (↑)"><svg viewBox="0 0 24 24"><path d="M19.5 12a7.5 7.5 0 1 1-2.6-5.7"/><path d="M17.5 2.8v4h-4"/></svg></button>
      <button class="nav" id="prevBtn" aria-label="Anterior"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
      <button class="nav" id="nextBtn" aria-label="Próximo"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>
    </div>
    <div class="hud bar" id="bar"><div class="track" id="track"><div class="fill" id="fill"></div><div class="knob" id="knob"></div></div></div>
    <div class="gaveta-fundo" id="gavFundo"></div>
    <aside class="gaveta"><a class="curso" href="../index.html">${window.Curso ? Curso.titulo : 'Aulas'}</a>
      <label class="busca"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg><input id="busca" type="search" placeholder="Buscar aula…" autocomplete="off" spellcheck="false" aria-label="Buscar aula"></label>
      <nav id="gavNav">${menuHtml}</nav><p class="vazio" id="gavVazio" hidden>Nenhuma aula encontrada.</p></aside>
    <div class="loading" id="loading">preparando o papel…</div>`);

  if (chegada){ $('loading').style.background = LUZ; $('loading').textContent = ''; }

  let menuAberto = false;
  /* busca no menu: filtra por número, título ou nome do módulo, ignorando acentos */
  const semAcento = (x) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const busca = $('busca');
  const filtra = () => {
    const termos = semAcento(busca.value).split(/\s+/).filter(Boolean);
    let h3 = null, noModulo = 0, total = 0, modulo = '';
    const fecha = () => { if (h3) h3.hidden = !noModulo; };
    for (const el of $('gavNav').children){
      if (el.tagName === 'H3'){ fecha(); h3 = el; noModulo = 0; modulo = semAcento(el.textContent); continue; }
      const alvo = semAcento(el.textContent) + ' ' + modulo;
      const ok = termos.every((t) => alvo.includes(t));
      el.hidden = !ok; if (ok){ noModulo++; total++; }
    }
    fecha();
    $('gavVazio').hidden = total > 0;
    $('gavNav').classList.toggle('buscando', termos.length > 0);   // buscando: mostra os achados mesmo em módulo minimizado
  };
  /* minimizar módulos: clique no título do módulo; a escolha fica guardada no navegador */
  let fechados = [];
  try { fechados = JSON.parse(localStorage.getItem('modulosFechados') || '[]'); } catch (e) {}
  const dobra = () => {
    let m = -1;
    for (const el of $('gavNav').children){
      if (el.tagName === 'H3'){ m++; el.classList.toggle('fechado', fechados.includes(m)); el.setAttribute('aria-expanded', !fechados.includes(m)); }
      else el.classList.toggle('dobrada', fechados.includes(m));
    }
  };
  [...$('gavNav').querySelectorAll('h3')].forEach((h, m) => {
    h.tabIndex = 0; h.setAttribute('role', 'button'); h.title = 'Minimizar ou expandir o módulo';
    const alterna = () => { fechados = fechados.includes(m) ? fechados.filter(x => x !== m) : [...fechados, m]; try { localStorage.setItem('modulosFechados', JSON.stringify(fechados)); } catch (e) {} dobra(); };
    h.onclick = alterna;
    h.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); e.stopPropagation(); alterna(); } };
  });
  dobra();
  busca.oninput = filtra;
  busca.onkeydown = (e) => {
    if (e.key === 'Enter'){ const a = $('gavNav').querySelector('a[href]:not([hidden])'); if (a) location.href = a.href; }
    else if (e.key === 'Escape' && busca.value){ e.stopPropagation(); busca.value = ''; filtra(); }
  };
  const menu = (abre) => {
    menuAberto = abre; document.body.classList.toggle('menu-aberto', abre);
    if (abre){ busca.focus({ preventScroll: true }); busca.select(); }
    else { busca.blur(); if (busca.value){ busca.value = ''; filtra(); } }
  };
  $('hamb').onclick = e => { e.stopPropagation(); menu(!menuAberto); };
  $('gavFundo').onclick = () => menu(false);

  /* --- mundo: manchas de aquarela por cena --- */
  const BLOBS = [];
  (function(){
    const R = mulberry(20261119 + N*7);
    const add = (x,y,rx,ry,col,a) => {
      const b = {x,y,rx,ry,col,a,seed:BLOBS.length*17+3};
      b.ph = FREQS.map(()=>R()*Math.PI*2);
      b.lp = Array.from({length:12},()=>FREQS.map(()=>(R()-.5)*.7));
      BLOBS.push(b);
    };
    for (let i=-1;i<=N;i++){
      const base = i*SW;
      add(base + 700 + (R()-.5)*500, 860 + R()*50, 640 + R()*300, 300 + R()*110, C.washPeach, .55);
      add(base + 900 + (R()-.5)*700, 830 + R()*70, 520 + R()*260, 250 + R()*120, C.wash, .95);
      if (R() > .3) add(base + (R() > .5 ? 1440 : 170) + (R()-.5)*160, 300 + R()*170, 230 + R()*120, 150 + R()*70, C.wash, .55);
    }
  })();
  let SHELF = null, GRAIN = null;

  /* --- navegação e física do narrador --- */
  const nav = { index:0, from:0, tStart:-100, dur:1, xA:400, xB:400, sA:SCENES[0].hs||1, sB:SCENES[0].hs||1, camFrom:0, camTo:0, poseA:resolve('idle'), arrive:{0:.5}, visited:new Set() };
  let T = 0;
  function sceneLT(i,t){ if (i === nav.index) return nav.arrive[i] === undefined ? -1 : t - nav.arrive[i]; return nav.visited.has(i) ? 999 : -1; }
  function pathAt(sc, lt){
    const K = sc.path; if (lt <= K[0].t || K.length === 1) return {x:K[0].x, dist:0};
    let dist = 0;
    for (let i=0;i<K.length-1;i++){
      const a=K[i], b=K[i+1];
      if (lt < b.t){ const u=(lt-a.t)/(b.t-a.t), x=lerp(a.x,b.x,.5-.5*Math.cos(Math.PI*u)); return {x, dist:dist+Math.abs(x-a.x)}; }
      dist += Math.abs(b.x-a.x);
    }
    return {x:K[K.length-1].x, dist};
  }
  function dirAt(sc, lt){
    const K = sc.path; let d = K[0].dir ?? 1;
    for (let i=1;i<K.length;i++){ const k=K[i]; if (k.dir === undefined) continue; if (lt < k.t) break; d = lerp(d, k.dir, spring(lt-k.t, 2.8, .95)); }
    return d;
  }
  const tEnd = () => nav.tStart + nav.dur;
  /* corrida entre cenas: arranca, corre e freia (velocidade em px/s em `vel`) */
  const RUN = {lh:[-46,-152], rh:[54,-150], pA:.55, grip:.47, bl:1, br:-1, tilt:.06, lean:.1, look:[3,0]};
  function hopX(t){
    const u = clamp((t-nav.tStart)/nav.dur), e = eio(u);
    const de = (eio(clamp(u+.01)) - eio(clamp(u-.01))) / .02;
    return {x: lerp(nav.xA, nav.xB, e), e, u, vel: Math.abs(nav.xB-nav.xA) * de / nav.dur};
  }
  function hostXAt(t){
    if (t < nav.tStart) return nav.xA;
    if (t < tEnd()) return hopX(t).x;
    return nav.index*SW + pathAt(SCENES[nav.index], sceneLT(nav.index,t)).x;
  }
  function physAt(t){
    const dt = 1/120; let t0 = Math.max(nav.tStart - .02, t - 2.6); t0 = Math.floor(t0/dt)*dt;
    let lean=0, lv=0, sw=0, sv=0, x2=hostXAt(t0-2*dt), x1=hostXAt(t0-dt);
    for (let tt=t0; tt<=t; tt+=dt){
      const x = hostXAt(tt), a = (x - 2*x1 + x2)/(dt*dt); x2 = x1; x1 = x;
      lv += (-95*lean - 10*lv - a*.0009)*dt; lean += lv*dt;
      sv += (-58*sw - 4.2*sv - a*.0022)*dt; sw += sv*dt;
    }
    return {lean:clamp(lean,-.3,.3), swing:clamp(sw,-.75,.75)};
  }
  function hostAt(t){
    const st = {s:1, air:0, squash:0, tuck:0, walkAmp:0, walkPh:0, dir:1, face:'smile'};
    const sc = SCENES[nav.index];
    if (t < tEnd()){
      const h = hopX(t), corre = clamp(h.vel/700);
      st.x = h.x;
      st.walkAmp = .4 + 1.15*corre; st.walkPh = Math.abs(h.x - nav.xA)/38;
      st.squash = -.04*corre*Math.abs(Math.sin(st.walkPh));
      st.dir = Math.sign(nav.xB - nav.xA) || 1;
      st.s = lerp(nav.sA, nav.sB, h.e);
      st.pose = mixPose(nav.poseA, resolve(RUN), clamp(spring(t-nav.tStart,3,.7),0,1.15));
      st.face = corre > .3 ? 'happy' : 'smile';
      st.corre = corre;
    } else {
      const lt = sceneLT(nav.index,t), L = pathAt(sc,lt), L2 = pathAt(sc,lt-.02), tl = t - tEnd();
      st.x = nav.index*SW + L.x; st.s = sc.hs || 1;
      st.walkAmp = clamp(Math.abs(L.x-L2.x)/.02/260); st.walkPh = L.dist/30;
      st.squash = tl < 1.3 ? .2*Math.exp(-tl*7)*Math.cos(tl*18) : 0;
      const tdir = Math.sign(nav.xB - nav.xA) || 1;
      st.dir = lerp(tdir, dirAt(sc,lt), clamp(spring(tl,2.8,.95)));
      const pc = poseChain(sc.poses, lt);
      st.pose = mixPose(resolve('hop'), pc.pose, spring(tl,2.4,.55));
      st.face = tl < .25 ? 'smile' : pc.face;
      if (sc.mod) st.pose = sc.mod(st.pose, lt, t);
      if (sc.hop){ const hp = sc.hop(lt); st.air += hp.air; st.squash += hp.squash; st.tuck = hp.tuck; }
      st.props = sc.props ? sc.props(lt) : {};
    }
    const ph = physAt(t); st.lean = ph.lean*Math.sign(st.dir||1); st.swing = ph.swing*Math.sign(st.dir||1);
    if (saida){                               // anda até a porta, estende a mão, entra na luz
      const tl = t - saida.t0, a = eio(at(tl,0,.5)), b = eio(at(tl,.95,.7));
      const x = lerp(lerp(saida.h0, saida.x - saida.dir*125*saida.s, a), saida.x, b), andando = (tl < .5) || (tl > .95 && tl < 1.65);
      Object.assign(st, {x, dir:saida.dir, walkAmp:andando ? .85 : 0, walkPh:x/30, squash:0, air:0, tuck:0, lean:0, swing:0, props:{},
        s:saida.base*lerp(1,.84,b), face:'happy', pose:mixPose(resolve('idle'), resolve('point'), a*(1-b))});
    } else if (entrada && t < 2){             // sai da porta e caminha até o lugar dele
      const u = eio(at(t,.6,.95)), andando = t > .6 && t < 1.55;
      const x = lerp(entrada.x, st.x, u);
      Object.assign(st, {x, dir:entrada.volta ? lerp(-1, 1, at(t,1.5,.35)) : 1, walkAmp:andando ? .9 : st.walkAmp, walkPh:andando ? x/30 : st.walkPh, s:st.s*lerp(.84,1,u), lean:0, swing:0,
        pose:mixPose(resolve('carry'), st.pose, at(t,1.3,.5))});
    }
    return st;
  }
  function camAt(t){
    if (t >= tEnd()) return nav.camTo;
    return lerp(nav.camFrom, nav.camTo, hopX(t).e);
  }
  function sair(dir){
    const h = hostAt(T);
    saida = dir > 0
      ? { t0:T, dir:1, x:(N-1)*SW + PX, s:1, h0:h.x, base:h.s, url:PROX.arquivo, sinal:'ida' }
      : { t0:T, dir:-1, x:P0.x, s:P0.s, h0:h.x, base:h.s, url:ANT.arquivo, sinal:'volta' };
    Snd.init(); Snd.newBus();
    [.08,.3].forEach(d => Snd.at('passo', d)); Snd.at('click', .45); Snd.at('whoosh', .5);
    [1,1.2,1.4].forEach(d => Snd.at('passo', d)); Snd.at('ding', 1.45); Snd.at('whoosh', 1.5);
    $('hint').style.opacity = 0;
    setTimeout(() => { try { sessionStorage.setItem('porta', saida.sinal); } catch (e) {} location.href = saida.url; }, 2300);
  }
  addEventListener('pageshow', e => { if (e.persisted) saida = null; });   // voltou pelo navegador: destrava
  function go(to){
    if (saida) return;
    if (PORTA && to >= N && nav.index === N-1 && T >= tEnd()) return sair(1);
    if (VOLTA && to < 0 && nav.index === 0 && T >= tEnd()){      // 1º toque: a porta aparece · 2º toque: ele volta por ela
      if (entrada && T < 2.9) return;
      if (!volta){ volta = { t0:T }; Snd.init(); Snd.newBus(); Snd.at('fall', 0); Snd.at('thud', .58); Snd.at('pop', .95); $('hint').style.opacity = 0; return; }
      if (T - volta.t0 > 1) sair(-1);
      return;
    }
    if (to < 0 || to >= N || to === nav.index || T < tEnd()) return;
    Snd.init(); Snd.newBus();
    const t = T, from = nav.index, h = hostAt(t);
    const xA = from*SW + pathAt(SCENES[from], sceneLT(from,t)).x;
    const forward = to > from, xB = to*SW + pathAt(SCENES[to], forward ? 0 : 999).x;
    const dist = Math.abs(xB-xA);
    Object.assign(nav, {poseA:h.pose, xA, xB, dur:clamp(.55 + dist/1100, .9, 4.2), sA:SCENES[from].hs||1, sB:SCENES[to].hs||1, camFrom:camAt(t), camTo:to*SW, tStart:t, from, index:to});
    nav.visited.add(from);
    nav.arrive[to] = forward ? t + nav.dur*.8 : -1e4;
    Snd.at('whoosh', 0);
    // um passo a cada meia volta da passada (fase = distância / 38)
    for (let d = 38*Math.PI*.5; d < dist; d += 38*Math.PI){
      let a = 0, b = 1;
      for (let i=0;i<18;i++){ const m = (a+b)/2; if (eio(m)*dist < d) a = m; else b = m; }
      Snd.at('passo', a*nav.dur);
    }
    Snd.at('tap', nav.dur);
    if (forward) for (const [st,type] of SCENES[to].sfx || []) Snd.at(type, nav.arrive[to] - t + st);
    $('hint').style.opacity = 0;
    tracos.length = 0;
    history.replaceState(null, '', '#' + (to + 1));
  }

  /* repetir a cena atual (↑): o boneco volta correndo para o ponto de partida e a animação recomeça do zero */
  function repetir(){
    if (saida || T < tEnd() || (entrada && T < 2.9)) return;
    Snd.init(); Snd.newBus();
    const t = T, i = nav.index, sc = SCENES[i], h = hostAt(t);
    const xA = h.x, xB = i*SW + sc.path[0].x, dist = Math.abs(xB - xA);
    const dur = clamp(.5 + dist/1100, .55, 1.6);
    Object.assign(nav, {poseA:h.pose, xA, xB, dur, sA:h.s, sB:sc.hs||1, camFrom:camAt(t), camTo:i*SW, tStart:t, from:i});
    nav.arrive[i] = t + dur*.8;
    Snd.at('whoosh', 0);
    for (let d = 38*Math.PI*.5; d < dist; d += 38*Math.PI) Snd.at('passo', d/Math.max(1,dist)*dur);
    Snd.at('tap', dur);
    for (const [st,type] of sc.sfx || []) Snd.at(type, nav.arrive[i] - t + st);
    tracos.length = 0;
  }

  /* --- ferramentas: laser (desenhar) e lanterna (spotlight) --- */
  const mk = $('marca'), mx = mk.getContext('2d');
  const mouse = { x:-999, y:-999 }, tracos = [];
  let modo = null, ultimoModo = 'laser', veu = 0, raio = 180, raioAtual = 180, tracando = null, DPR = 1;
  function ferramenta(m){
    if (m === 'limpar'){ tracos.length = 0; return; }
    modo = modo === m ? null : m;
    if (modo) ultimoModo = modo; else tracando = null;
    document.body.dataset.modo = modo || '';
    document.querySelectorAll('.ferr button').forEach(b => b.classList.toggle('on', b.dataset.f === modo));
  }
  document.querySelectorAll('.ferr button').forEach(b => { b.onclick = e => { e.stopPropagation(); ferramenta(b.dataset.f); b.blur(); }; });
  addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; if (tracando) tracando.push([e.clientX, e.clientY]); });
  mk.addEventListener('pointerdown', e => { if (modo !== 'laser') return; mk.setPointerCapture(e.pointerId); tracando = [[e.clientX, e.clientY]]; tracos.push(tracando); });
  addEventListener('pointerup', () => { tracando = null; });
  mk.addEventListener('wheel', e => { if (modo !== 'foco') return; e.preventDefault(); raio = clamp(raio*Math.exp(-e.deltaY*.0018), 45, 1100); }, { passive:false });
  function marca(dt){
    veu += ((modo ? 1 : 0) - veu) * Math.min(1, dt*9);
    raioAtual += (raio - raioAtual) * Math.min(1, dt*14);
    mx.setTransform(DPR,0,0,DPR,0,0); mx.clearRect(0,0,innerWidth,innerHeight);
    if (veu < .01) return;
    if (ultimoModo === 'foco'){
      mx.fillStyle = `rgba(10,9,8,${.74*veu})`; mx.fillRect(0,0,innerWidth,innerHeight);
      mx.globalCompositeOperation = 'destination-out';
      const g = mx.createRadialGradient(mouse.x,mouse.y,raioAtual*.7,mouse.x,mouse.y,raioAtual);
      g.addColorStop(0,'rgba(0,0,0,1)'); g.addColorStop(1,'rgba(0,0,0,0)');
      mx.fillStyle = g; mx.beginPath(); mx.arc(mouse.x,mouse.y,raioAtual,0,7); mx.fill();
      mx.globalCompositeOperation = 'source-over';
      return;
    }
    mx.fillStyle = `rgba(10,9,8,${.26*veu})`; mx.fillRect(0,0,innerWidth,innerHeight);
    mx.globalAlpha = veu; mx.lineCap = mx.lineJoin = 'round';
    for (const [cor,lw,brilho] of [['#ff4a36',7,18],['#fff3ea',2.2,0]]){
      mx.strokeStyle = cor; mx.lineWidth = lw; mx.shadowColor = '#ff4a36'; mx.shadowBlur = brilho;
      for (const tr of tracos){
        mx.beginPath(); mx.moveTo(tr[0][0],tr[0][1]);
        if (tr.length === 1) mx.lineTo(tr[0][0]+.1,tr[0][1]);
        for (let i=1;i<tr.length-1;i++) mx.quadraticCurveTo(tr[i][0],tr[i][1],(tr[i][0]+tr[i+1][0])/2,(tr[i][1]+tr[i+1][1])/2);
        if (tr.length > 1) mx.lineTo(tr[tr.length-1][0],tr[tr.length-1][1]);
        mx.stroke();
      }
    }
    mx.shadowBlur = 16; mx.fillStyle = '#ff4a36'; mx.beginPath(); mx.arc(mouse.x,mouse.y,6,0,7); mx.fill();
    mx.shadowBlur = 0; mx.globalAlpha = 1;
  }

  /* --- desenho --- */
  const cv = $('stage'), ctx = cv.getContext('2d');
  let W=0, H=0, S=1;
  function resize(){
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = cv.width = Math.round(innerWidth*DPR); H = cv.height = Math.round(innerHeight*DPR);
    mk.width = W; mk.height = H;
    S = Math.min(W/DW, H/DH);
  }
  function render(t){
    BOIL = Math.floor(t*6);
    const cam = camAt(t);
    ctx.setTransform(1,0,0,1,0,0); ctx.fillStyle = C.paper; ctx.fillRect(0,0,W,H);
    const ox = W/2 - (cam + DW/2)*S, oy = H/2 - DH/2*S;
    ctx.setTransform(S,0,0,S,ox,oy);
    const vx0 = cam + DW/2 - W/(2*S) - 20, vx1 = cam + DW/2 + W/(2*S) + 20, vy0 = -oy/S - 20, vy1 = (H-oy)/S + 20;
    const pg = ctx.createLinearGradient(0,vy0,0,vy1); pg.addColorStop(0,'#faf7f2'); pg.addColorStop(1,'#f1e3d6');
    ctx.fillStyle = pg; ctx.fillRect(vx0, vy0, vx1-vx0, vy1-vy0);
    for (const b of BLOBS){ if (b.cv && b.ox + b.bw > vx0 && b.ox < vx1) ctx.drawImage(b.cv, b.ox, b.oy, b.bw, b.bh); }
    if (SHELF && cam < 1500){ ctx.save(); ctx.globalAlpha = .8*(1-clamp(cam/1100)); ctx.drawImage(SHELF, 20 + cam*.55, 18 + Math.sin(t*.8)*4); ctx.restore(); }
    for (let i=Math.floor(vx0/SW); i<=Math.floor(vx1/SW); i++){ cloud(ctx, i*SW + 150 + Math.sin(t*.2+i)*14, 210, .9); cloud(ctx, i*SW + 1450 + Math.sin(t*.17+i*2)*12, 190, .72); }
    ctx.save(); ctx.lineWidth=4.2; ctx.strokeStyle=C.ink; ctx.lineCap='round'; ctx.lineJoin='round'; ctx.beginPath();
    const g0 = Math.floor(vx0/36);
    for (let k=g0; k*36<vx1; k++){ const x = k*36, y = GY + (h1(k*31+7)-.5)*5 + bjit(k,3)*1.4; k===g0 ? ctx.moveTo(x,y) : ctx.lineTo(x,y); }
    ctx.stroke();
    ctx.lineWidth=3;
    for (let k=g0; k*36<vx1; k++){ if (h1(k*13+1) > .9){ const x = k*36 + 10, bal = Math.sin(t*1.7 + k)*2; ctx.beginPath(); ctx.moveTo(x-7,GY-2); ctx.lineTo(x-3+bal,GY-13); ctx.moveTo(x,GY-2); ctx.lineTo(x+1+bal,GY-16); ctx.moveTo(x+6,GY-2); ctx.lineTo(x+9+bal,GY-11); ctx.stroke(); } }
    ctx.restore();
    const h = hostAt(t);
    shadow(ctx, h.x, h.s, h.air);
    if (h.corre > .05){   // poeirinha levantando atrás dos pés
      ctx.save(); ctx.lineWidth = 2.4; ctx.strokeStyle = C.ink;
      for (let i=0;i<4;i++){
        const idade = (t*3.2 + i/4) % 1, px = h.x - h.dir*(30 + idade*70 + i*6), py = GY - 8 - idade*26 - (i%2)*8;
        ctx.globalAlpha = (1-idade)*.55*h.corre;
        ctx.beginPath(); ctx.arc(px, py, 5 + idade*12, 0, 7); ctx.fillStyle = '#ece3d8'; ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }
    for (let i=Math.max(0,Math.floor(vx0/SW)); i<=Math.min(N-1,Math.floor(vx1/SW)); i++){
      const lt = sceneLT(i,t); if (lt < 0) continue;
      ctx.save(); ctx.translate(i*SW,0); SCENES[i].draw(ctx, lt, t); ctx.restore();
    }
    if (volta){                               // porta de voltar, na 1ª cena
      const tv = t - volta.t0, alt = dropBounce(tv, 720), sq = impact(tv, 720);
      const ab = Math.max((saida ? 0 : .05 + .025*Math.sin(t*2.2))*at(tv,1,.5), abreSaida(t, -1));
      const topo = GY - PH*P0.s;
      ctx.save(); ctx.translate(P0.x, GY - alt); ctx.scale(1+sq*.35, 1-sq); ctx.translate(-P0.x, -GY);
      porta(ctx, P0.x, ab, t, {s:P0.s});
      withPop(ctx, P0.x, topo - 62, sp(tv,.75,2.6,.5), () => {
        card(ctx, P0.x-104, topo-92, 208, 58, {seed:907, fill:C.cream, r:14, lw:3.6});
        text(ctx, '← ANTERIOR', P0.x, topo-54, F.mono(700,24), C.ink, 'center');
      });
      ctx.restore();
      if (!saida && nav.index === 0) tag(ctx, 'APERTE ← DE NOVO PARA VOLTAR', Math.max(330, P0.x + 60), 812, sp(tv,1.2,2.4,.5), {seed:908, fill:C.amberSoft});
    }
    if (entrada && !entrada.volta && t < 2.9){
      const k = 1 - at(t,2.45,.3);
      withPop(ctx, entrada.x, GY - PH*entrada.s/2, k, () => porta(ctx, entrada.x, 1 - eo(at(t,1.6,.45)), t, {s:entrada.s}));
    }
    drawFigure(ctx, {x:h.x, s:h.s, dir:h.dir, pose:h.pose, face:h.face, T:t, seed:0, walkPh:h.walkPh, walkAmp:h.walkAmp, squash:h.squash, air:h.air, tuck:h.tuck, lean:h.lean, swing:h.swing, cap:true, pencil:true, props:h.props||{}});
    if (SCENES[nav.index].front && t >= tEnd()){ ctx.save(); ctx.translate(nav.index*SW,0); SCENES[nav.index].front(ctx, sceneLT(nav.index,t), t); ctx.restore(); }
    if (entrada && t < 1.3) portaVeu(ctx, entrada.x, 1 - at(t,.65,.5), entrada.s);
    if (saida) portaVeu(ctx, saida.x, at(t - saida.t0, 1.05, .5), saida.s);
    ctx.setTransform(1,0,0,1,0,0);
    {   // íris de luz: cresce a partir da porta na saída, recolhe para dentro dela na chegada
      let k = 0, wx = 0, wy = 0;
      if (saida){ k = eio(at(t - saida.t0, 1.45, .8)); wx = saida.x; wy = GY - PH*saida.s/2; }
      else if (entrada && t < 1.4){ k = 1 - eio(at(t,.25,.95)); wx = entrada.x; wy = GY - PH*entrada.s/2; }
      if (k > .001){
        const R = k*Math.hypot(W,H)*1.05;
        ctx.save(); ctx.beginPath(); ctx.arc(ox + wx*S, oy + wy*S, R, 0, 7); ctx.fillStyle = LUZ; ctx.fill();
        ctx.lineWidth = 14*S; ctx.strokeStyle = C.amber; ctx.globalAlpha = .55; ctx.stroke(); ctx.restore();
      }
    }
    if (GRAIN){ const pat = ctx.createPattern(GRAIN,'repeat'); const jx = (BOIL*37)%220, jy = (BOIL*53)%220; ctx.save(); ctx.translate(-jx,-jy); ctx.fillStyle = pat; ctx.fillRect(0,0,W+220,H+220); ctx.restore(); }
    const vg = ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.45,W/2,H/2,Math.max(W,H)*.75);
    vg.addColorStop(0,'rgba(120,80,60,0)'); vg.addColorStop(1,'rgba(120,80,60,.1)'); ctx.fillStyle = vg; ctx.fillRect(0,0,W,H);
  }

  /* --- HUD --- */
  const fill = $('fill'), knob = $('knob'), track = $('track');
  for (let i=0;i<N;i++){ const tk = document.createElement('div'); tk.className='tick'; tk.style.left = (i/(N-1)*100)+'%'; track.appendChild(tk); }
  function hud(t){
    const p = clamp(camAt(t)/((N-1)*SW))*100;
    fill.style.width = p+'%'; knob.style.left = p+'%';
    const sc = SCENES[nav.index];
    $('chNum').textContent = `${TITULO ? TITULO + ' · ' : ''}Parte ${sc.ch+1} · ${nav.index+1}/${N}`;
    $('chName').textContent = CHAPTERS[sc.ch];
    $('prevBtn').disabled = nav.index === 0 && !VOLTA; $('nextBtn').disabled = nav.index === N-1 && !PORTA;
  }
  $('prevBtn').onclick = e => { e.stopPropagation(); go(nav.index-1); };
  $('nextBtn').onclick = e => { e.stopPropagation(); go(nav.index+1); };
  $('repBtn').onclick = e => { e.stopPropagation(); repetir(); e.currentTarget.blur(); };
  $('sndBtn').onclick = e => { e.stopPropagation(); Snd.on = !Snd.on; Snd.init(); e.currentTarget.classList.toggle('off', !Snd.on); };
  $('bar').onclick = e => { const r = track.getBoundingClientRect(); go(Math.round(clamp((e.clientX-r.left)/r.width)*(N-1))); };
  cv.addEventListener('click', e => { e.clientX < innerWidth*.25 ? go(nav.index-1) : go(nav.index+1); });
  addEventListener('keydown', e => {
    const k = e.key.toLowerCase();
    if (e.key === 'Escape'){ if (modo) ferramenta(modo); else menu(!menuAberto); return; }
    if (menuAberto) return;
    if (['ArrowRight','PageDown',' ','Enter'].includes(e.key)){ e.preventDefault(); go(nav.index+1); }
    else if (['ArrowLeft','PageUp','Backspace'].includes(e.key)){ e.preventDefault(); go(nav.index-1); }
    else if (e.key === 'ArrowUp'){ e.preventDefault(); repetir(); }
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(N-1);
    else if (k === 'f'){ document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.(); }
    else if (k === 'm') $('sndBtn').click();
    else if (k === 'l') ferramenta('laser');
    else if (k === 's') ferramenta('foco');
    else if (k === 'c') ferramenta('limpar');
    else if (k === 'h') document.body.classList.toggle('limpo');
  });
  addEventListener('resize', resize);

  /* --- teste rápido: desenha todas as cenas em vários instantes e devolve os erros (use window.__teste()) --- */
  window.__teste = () => {
    const erros = [];
    SCENES.forEach((sc, i) => [0, .4, 1, 2, 3, 4, 5, 6, 7, 999].forEach(lt => {
      try { ctx.save(); ctx.setTransform(S,0,0,S,0,0); sc.draw(ctx, lt, lt); if (sc.front) sc.front(ctx, lt, lt); ctx.restore(); }
      catch (e) { ctx.restore(); erros.push(`cena ${i+1} @${lt}s: ${e.message}`); }
    }));
    return erros.length ? erros : 'ok: ' + N + ' cenas';
  };

  /* --- início (aceita #n na URL para abrir direto numa cena) --- */
  const i0 = chegada === 'volta' ? N-1 : clamp((parseInt(location.hash.slice(1),10) || 1) - 1, 0, N-1);
  if (i0 > 0){
    for (let j=0;j<i0;j++) nav.visited.add(j);
    const x = i0*SW + SCENES[i0].path[0].x;
    Object.assign(nav, {index:i0, arrive:{[i0]:.5}, camTo:i0*SW, camFrom:i0*SW, xA:x, xB:x, sA:SCENES[i0].hs||1, sB:SCENES[i0].hs||1});
    $('hint').style.opacity = 0;
  }
  if (chegada === 'ida'){
    entrada = { x: P0.x, s: P0.s };
    nav.arrive = {0: 1.35};
    $('hint').style.opacity = 0;
  } else if (chegada === 'volta'){            // reaparece na cena final, saindo da porta por onde tinha ido
    entrada = { x: i0*SW + PX, s: 1, volta: true };
    nav.arrive = {[i0]: -1e4};
  }
  let t0 = 0, ult = 0;
  function loop(now){ T = (now - t0)/1000; render(T); hud(T); marca(Math.min(.05, T - ult)); ult = T; requestAnimationFrame(loop); }
  (async function boot(){
    resize(); GRAIN = makeGrain(); SHELF = makeShelf();
    const fonts = ['600 64px Newsreader','italic 600 64px Newsreader','italic 500 44px Newsreader','700 40px Caveat','500 20px "JetBrains Mono"','700 20px "JetBrains Mono"','600 20px "JetBrains Mono"'];
    await Promise.race([Promise.all(fonts.map(f=>document.fonts.load(f))), new Promise(r=>setTimeout(r,3000))]);
    const foco = nav.index*SW + 800;
    const order = BLOBS.map((b,i)=>i).sort((a,b)=>Math.abs(BLOBS[a].x-foco)-Math.abs(BLOBS[b].x-foco));
    // pinta primeiro as manchas perto da cena atual; o resto vai sendo pintado depois, sem travar o início
    for (let k=0;k<Math.min(8, order.length);k++) paintBlob(BLOBS[order[k]]);
    $('loading').style.opacity = 0; setTimeout(()=>$('loading').remove(), 700);
    t0 = performance.now(); requestAnimationFrame(loop);
    for (let k=8;k<order.length;k++){ await new Promise(r=>setTimeout(r,30)); paintBlob(BLOBS[order[k]]); }
  })();
}

window.Motor = {
  aula, capa, resumo, C, F, DW, DH, GY, SW,
  clamp, lerp, at, eio, eo, spring, sp, dropBounce, impact, h1, mulberry, jit, bjit,
  rough, pathSmooth, rectPts, curve, cubic, ellPts, cutPath, ptAt, strokeOpen, card, blobShape, withPop,
  text, tw, words, headline, typeTokens, tokLen, typed, tag, bubble,
  rr, gear, icon, bulb, cloud, POSES, resolve, mixPose, poseChain, drawFigure, shadow,
};
})();
