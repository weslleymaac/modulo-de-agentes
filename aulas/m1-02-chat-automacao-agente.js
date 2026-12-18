/* Módulo 1 · Aula 02 — Chat, automação ou agente: trem × táxi, e pedidos reais para separar */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cabe, mao, mono, monoL, serifa, VERDE, bloco, seta, tirinha, cursor } = A;
const S = [];
function trem(ctx, x, y, T, parado){
  ctx.save(); ctx.translate(x, y + (parado ? 0 : Math.sin(T*18)*1.2)); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.lineJoin='round';
  rr(ctx, -100, -70, 120, 62, 10); ctx.fillStyle=C.teal; ctx.fill(); ctx.stroke(); rr(ctx, 20, -100, 62, 92, 10); ctx.fillStyle=C.coral; ctx.fill(); ctx.stroke();
  rr(ctx, 32, -88, 38, 30, 5); ctx.fillStyle=C.cream; ctx.fill(); ctx.stroke(); rr(ctx, -72, -98, 20, 30, 4); ctx.fillStyle=C.slate; ctx.fill(); ctx.stroke();
  [-78,-38,2,50].forEach(a => { ctx.beginPath(); ctx.arc(a, 0, 14, 0, 7); ctx.fillStyle=C.white; ctx.fill(); ctx.stroke(); ctx.beginPath(); const r = parado ? 0 : T*9; ctx.moveTo(a-Math.cos(r)*12, -Math.sin(r)*12); ctx.lineTo(a+Math.cos(r)*12, Math.sin(r)*12); ctx.lineWidth=2.6; ctx.stroke(); ctx.lineWidth=4; });
  if (!parado) for (let k=0;k<3;k++){ const f = (T*.8+k/3)%1; ctx.save(); ctx.globalAlpha *= 1-f; ctx.beginPath(); ctx.arc(-62-f*50, -108-f*50, 8+f*14, 0, 7); ctx.fillStyle=C.white; ctx.fill(); ctx.lineWidth=2.6; ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
function trilho(ctx, x0, x1, y, p = 1){
  strokeOpen(ctx, [[x0,y],[(x0+x1)/2,y],[x1,y]], p, {seed:2101, lw:5}); strokeOpen(ctx, [[x0,y+16],[(x0+x1)/2,y+16],[x1,y+16]], p, {seed:2102, lw:4});
  for (let x=x0+14; x<lerp(x0,x1,p); x+=46) strokeOpen(ctx, [[x,y-3],[x-5,y+22]], 1, {seed:x, lw:5, color:'#a98563'});
}
function taxi(ctx, x, y, rot, s = 1){
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineWidth=4; ctx.strokeStyle=C.ink;
  [[-20,-22],[20,-22],[-20,22],[20,22]].forEach(([a,b]) => { rr(ctx, a-9, b-5, 18, 10, 3); ctx.fillStyle=C.ink; ctx.fill(); });
  rr(ctx, -38, -21, 76, 42, 12); ctx.fillStyle=C.amber; ctx.fill(); ctx.stroke(); rr(ctx, -16, -15, 30, 30, 6); ctx.fillStyle=C.tealSoft; ctx.fill(); ctx.lineWidth=3; ctx.stroke(); rr(ctx, -7, -8, 14, 16, 3); ctx.fillStyle=C.white; ctx.fill(); ctx.stroke(); ctx.restore();
}

S.push(Motor.capa({ partes:['o que é','como funciona','na prática','resumo'], l1:'Chat, automação', l2a:'ou', l2b:'agente?', linha:'QUEM FAZ O QUÊ  ·  BUILDERUP' }));
const TRES = [['Chat','responde',C.lavSoft],['Automação','repete',C.tealSoft],['Agente','resolve',C.amberSoft]];
function figura(ctx, i, cx, cy, b, lt, T, s = 1){
  if (i === 0){ ctx.save(); ctx.translate(cx, cy+16*s); ctx.scale(s, s); P.cerebro(ctx, 0, 0, T, {}); ctx.restore(); }
  else if (i === 1){ trilho(ctx, cx-150, cx+150, b-40*s); ctx.save(); ctx.translate(cx+8, b-54*s); ctx.scale(1.15*s, 1.15*s); trem(ctx, 0, 0, T, false); ctx.restore(); }
  else ajudante(ctx, cx, lt, T, [[0,'point','happy']], 1, {s:(s < 1 ? .51 : .78), y:b+2});
}
S.push(cena(0, 'Três jeitos de usar IA', (ctx, lt, T) => TRES.forEach(([n, d, cor], i) => bloco(ctx, 440+i*366, 290, 336, 410, n, sp(lt,.5+i*.8,2.3,.5), (cx, cy, b) => figura(ctx, i, cx, cy, b, lt, T), {cor, sub:d, t:40})),
  {sfx:[[.5,'pop'],[1.3,'pop'],[2.1,'pop']]}));

S.push(cena(1, 'Automação: o trem no trilho', (ctx, lt, T) => {
  const E = [['RECEBER',620],['REGISTRAR',900],['AVISAR',1180]]; trilho(ctx, 400, 1590, 690, at(lt,.2,.6));
  E.forEach(([n, x], i) => { const on = lt > 1.5+i*.5; withPop(ctx, x, 480, sp(lt,.5+i*.2,2.4,.5), () => { strokeOpen(ctx, [[x,530],[x,684]], 1, {seed:2130+i, lw:5}); card(ctx, x-95, 430, 190, 74, {seed:2133+i, r:14, fill:on ? C.tealSoft : C.white, lw:3.8}); text(ctx, n, x, 476, mono(19), C.ink, 'center'); }); if (on) P.marca(ctx, x+92, 432, true, lt-1.5-i*.5, 16); });
  const volta2 = lt > 4, x = volta2 ? lerp(330, 560, eo(at(lt,4,1))) : lerp(440, 1700, at(lt,1.1,2.4)), par = lt > 5;
  if (lt > .9) trem(ctx, x, 676, T, par);
  P.bolha(ctx, 800, 310, 'divide em duas entregas?', sp(lt,4.9,2.4,.5), {t:38, seed:2136, fill:C.coralSoft, cauda:-150});
  if (par) P.marca(ctx, 600, 560, false, lt-5.1, 26);
}, {tag:[6.2,'PASSOS SEMPRE IGUAIS'], sfx:[[.2,'scribble'],[.5,'pop'],[.7,'pop'],[.9,'pop'],[1.1,'whoosh'],[1.5,'ding'],[2,'ding'],[2.5,'ding'],[4,'whoosh'],[4.9,'pop'],[5.1,'thud']]}));

S.push(cena(1, 'Agente: o táxi escolhe a rota', (ctx, lt, T) => {
  withPop(ctx, 960, 490, sp(lt,.2,2.2,.6), () => { card(ctx, 430, 272, 1070, 450, {seed:2140, r:22, fill:'#eef3ea', lw:4.2}); ctx.save(); ctx.strokeStyle='#e0d6c6'; ctx.lineWidth=40; ctx.lineCap='round'; [[350],[500],[650]].forEach(([y]) => { ctx.beginPath(); ctx.moveTo(470,y); ctx.lineTo(1460,y); ctx.stroke(); }); [620,860,1100,1340].forEach(x => { ctx.beginPath(); ctx.moveTo(x,312); ctx.lineTo(x,690); ctx.stroke(); }); ctx.restore();
    [[700,425],[940,575],[1180,425],[700,575]].forEach(([x,y],i) => { card(ctx, x-12, y-36, 96, 72, {seed:2141+i, r:8, fill:[C.cream,C.tealSoft,C.lavSoft,C.coralSoft][i], lw:3}); }); });
  const R = [[500,650],[620,650],[860,650],[860,500],[860,350],[1100,350],[1340,350],[1340,500],[1440,500]], cedo = 3.1;
  const r1 = [[500,650],[620,650],[860,650],[1060,650]];
  strokeOpen(ctx, [[500,650],[900,650],[1340,650],[1340,500],[1440,500]], at(lt,.8,.6), {seed:2150, lw:4, dash:[12,12], color:C.slate, amp:.4});
  if (lt > 1.6){ P.cai(ctx, lt, 1.6, 1100, 672, () => { card(ctx, 1062, 634, 76, 34, {seed:2151, r:6, fill:C.coral, lw:4}); text(ctx,'PARE',1100,658,mono(16),C.white,'center'); }, 320); }
  let p, q; const seg = (Z,u) => { const a = ptAt(Z,clamp(u)), b = ptAt(Z,clamp(u+.02)), c = ptAt(Z,clamp(u-.02)); return [a, Math.atan2(b[1]-c[1], b[0]-c[0])]; };
  if (lt < cedo) [p,q] = seg(r1.slice(0,3).concat([[960,650]]), eio(at(lt,1,1.6))); else { const Z = [[960,650],[860,650],[860,350],[1340,350],[1340,500],[1440,500]]; [p,q] = seg(Z, eio(at(lt,cedo,2.2))); strokeOpen(ctx, Z, eio(at(lt,cedo,2.2)), {seed:2152, lw:6, color:C.green, amp:.4}); }
  taxi(ctx, p[0], p[1], q, 1);
  A.estrela(ctx, 1440, 460, 24, C.coral); text(ctx, 'destino', 1440, 560, mao(28), C.ink, 'center');
  P.bolha(ctx, 1010, 520, 'vou por cima!', sp(lt,2.6,2.4,.5)*(1-at(lt,4,.3)), {t:28, seed:2153, cauda:-40});
}, {tag:[6,'O CAMINHO MUDA'], sfx:[[.2,'pop'],[.8,'scribble'],[1.9,'thud'],[2.6,'pop'],[3.1,'whoosh'],[5.3,'ding']]}));


/* prática: três pedidos, três destinos */
const PED = [['escreve um convite',0],['todo dia 5, manda o boleto',1],['acha um fornecedor melhor',2]];
S.push(cena(2, 'Na prática: quem pega cada pedido?', (ctx, lt, T) => {
  TRES.forEach(([n, d, cor], i) => bloco(ctx, 440+i*366, 440, 336, 272, n, sp(lt,.3+i*.15,2.3,.6), (cx, cy, b) => figura(ctx, i, cx, cy, b, lt, T, .72), {cor, on:lt > 2.1+i*1.9, t:34}));
  PED.forEach(([s, d], i) => { const t0 = 1+i*1.9, u = eio(at(lt,t0+.9,.55)), x = lerp(970, 608+d*366, u), y = lerp(270, 370, u);
    withPop(ctx, x, y, sp(lt,t0,2.4,.5), () => { card(ctx, x-166, y-40, 332, 80, {seed:3060+i, r:20, fill:C.white, lw:4}); cabe(ctx, s, x, y+12, mao, 36, 300, C.ink, 'center'); });
    if (u >= 1) P.marca(ctx, x+158, y-34, true, lt-t0-1.5, 20); });
}, {tag:[7,'COMECE PELO MAIS SIMPLES'], sfx:[[1,'pop'],[2.4,'ding'],[2.9,'pop'],[4.3,'ding'],[4.8,'pop'],[6.2,'ding']]}));

/* quiz */
const QZ = [['lembrete toda segunda',1],['resumir um PDF',0],['cobrar quem não respondeu',2],['comparar 3 orçamentos',2]];
S.push(cena(2, 'E estes? Pense antes da resposta', (ctx, lt, T) => QZ.forEach(([s, r], i) => {
  const x = 440+(i%2)*540, y = 276+Math.floor(i/2)*222, v = at(lt,3.4+i*1.1,.35), [n, , cor] = TRES[r];
  withPop(ctx, x+260, y+100, sp(lt,.4+i*.35,2.4,.55), () => {
    card(ctx, x, y, 520, 200, {seed:3070+i, r:24, fill:v > .5 ? cor : C.white, lw:4.2}); cabe(ctx, s, x+260, y+72, mao, 42, 470, C.ink, 'center');
    if (v > .5) text(ctx, n, x+260, y+152, serifa(46), C.coral, 'center', (v-.5)*2); else text(ctx, '?', x+260, y+164, serifa(64), '#cfc6ba', 'center', 1-v*2); });
}), {sfx:[[.4,'pop'],[.75,'pop'],[1.1,'pop'],[1.45,'pop'],[3.5,'ding'],[4.6,'ding'],[5.7,'ding'],[6.8,'ding']], poses:[[0,'idle','smile'],[1.6,'think','think'],[3.4,'present','o'],[7,'happy','happy']]}));

S.push(Motor.resumo({ ch:3, itens:[{t:'CHAT', a:'responde', b:''},{t:'AUTOMAÇÃO', a:'repete', b:''},{t:'AGENTE', a:'resolve', b:''}], proxima:'SE O CAMINHO MUDA, PENSE EM AGENTE' }));
Motor.aula({ cenas:S, capitulos:['O que é','Como funciona','Na prática','Resumo'] });
})();
