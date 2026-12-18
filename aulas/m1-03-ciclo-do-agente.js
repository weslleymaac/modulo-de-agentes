/* Módulo 1 · Aula 03 — O ciclo do agente: olhar, decidir, agir, conferir… e parar */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cabe, mao, mono, monoL, serifa, VERDE, bloco, seta, tirinha, cursor } = A;
const S = [];
function movel(ctx, i, x, y){
  ctx.save(); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.lineJoin='round';
  if (i === 0){ rr(ctx, x-120, y-110, 240, 70, 18); ctx.fillStyle=C.teal; ctx.fill(); ctx.stroke(); rr(ctx, x-140, y-70, 280, 60, 16); ctx.fillStyle=C.tealSoft; ctx.fill(); ctx.stroke(); [-110,110].forEach(a => { ctx.beginPath(); ctx.moveTo(x+a,y-10); ctx.lineTo(x+a,y); ctx.stroke(); }); }
  else if (i === 1){ card(ctx, x-90, y-170, 180, 160, {seed:2200, r:10, fill:'#e4c9a4', lw:4}); [0,1].forEach(k => { card(ctx, x-74, y-156+k*72, 148, 60, {seed:2201+k, r:6, fill:C.wood, lw:3}); ctx.beginPath(); ctx.arc(x, y-126+k*72, 6, 0, 7); ctx.fillStyle=C.ink; ctx.fill(); }); }
  else { ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x,y-270); ctx.lineWidth=7; ctx.stroke(); ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(x-6,y-260); ctx.lineTo(x+64,y-230); ctx.lineTo(x+78,y-110); ctx.lineTo(x-58,y-110); ctx.lineTo(x-44,y-230); ctx.closePath(); ctx.fillStyle=C.coralSoft; ctx.fill(); ctx.stroke(); card(ctx, x+12, y-160, 46, 34, {seed:2204, r:6, fill:C.coral, lw:3}); }
  ctx.restore();
}

S.push(Motor.capa({ partes:['o que é','como funciona','na prática','resumo'], l1:'O ciclo', l2a:'do', l2b:'agente', linha:'OLHAR · DECIDIR · AGIR · CONFERIR  ·  BUILDERUP' }));
S.push(cena(0, 'Você já faz isso procurando a chave', (ctx, lt, T) => {
  const X = [620, 980, 1330], N = ['sofá','gaveta','casaco']; X.forEach((x, i) => { P.cai(ctx, lt, .2+i*.15, x, GY, () => movel(ctx, i, x, GY), 300); text(ctx, N[i], x, 798, mao(30), C.ink, 'center', at(lt,.7,.3)); P.marca(ctx, x+(i===2?90:120), 560-(i?30:0), i === 2, lt - (1.6+i*1.4), 24); });
  if (lt > 4.5) withPop(ctx, 1330, 420, sp(lt,4.5,2.4,.4), () => P.chave(ctx, 1330, 420, Math.sin(T*3)*.2, 1.8, C.amber));
  const r = A.anda([[.8,420],[1.5,460],[2.2,460],[2.9,830],[3.6,830],[4.3,1190]], lt);
  gente(ctx, r.x, lt, T, [[0,'idleR','think'],[4.6,'happy','happy']], 1, {walkAmp:r.amp, walkPh:r.ph, s:.9});
}, {poses:[[0,'think','think'],[4.6,'happy','happy']], sfx:[[.4,'thud'],[.6,'thud'],[.8,'thud'],[1.6,'click'],[3,'click'],[4.5,'ding']]}));


S.push(cena(1, 'O ciclo', (ctx, lt, T) => {
  const u = lt < 1.5 ? 0 : ((lt-1.5)/5.2)%1, ac = lt < 1.5 ? -1 : Math.floor(((u+.06)%1)*4), pos = A.pista(ctx, 970, 490, 350, 180, ac, at(lt,.3,1), {s:1.12}), [x, y] = pos(u);
  if (ac >= 0) text(ctx, ['o que eu sei?','e agora?','mãos à obra','resolveu?'][ac], 970, 506, mao(60), C.coral, 'center');
  A.cabeca(ctx, x, y-62, .85, T, 1, 'happy');
}, {sfx:[[.3,'scribble'],[1.5,'hop'],[2.8,'hop'],[4.1,'hop'],[5.4,'hop']]}));

/* prática: achar um contrato */
const VT = [['contrato alfa',0],['alfa 2026',1],['abre o mais novo',2]];
S.push(cena(2, 'Na prática: ache o contrato da Alfa', (ctx, lt, T) => {
  const D = 2.3, n = clamp(Math.floor((lt-.9)/D),0,2), q = lt < .9 ? 0 : Math.min(D, lt-.9-n*D), fim = lt > .9+2*D+1.5, est = lt < .9 || fim ? -1 : Math.min(3, Math.floor(q/D*4));
  const pos = A.pista(ctx, 600, 480, 118, 122, est, at(lt,.2,.6), {s:.7});
  text(ctx, fim ? 'achou!' : (n+1)+'ª volta', 600, 494, mao(38), C.coral, 'center', at(lt,.9,.2));
  withPop(ctx, 1150, 490, sp(lt,.3,2.2,.6), () => {
    A.janela(ctx, 800, 262, 710, 456, 'arquivos', C.amberSoft);
    card(ctx, 830, 332, 650, 66, {seed:3100, r:20, fill:C.cream, lw:3.6}); ctx.save(); ctx.translate(866, 360); ctx.scale(.42,.42); P.lupa(ctx, 0, 0); ctx.restore();
    const s = VT[n][0]; if (lt > .9) text(ctx, s.slice(0, Math.floor(clamp(q/.7)*s.length)), 912, 376, mao(38), C.ink);
    const k = sp(q, 1.1, 2.4, .5);
    if (lt > .9 && n === 0 && q > 1.1) withPop(ctx, 1155, 550, k, () => { P.marca(ctx, 1155, 520, false, q-1.1, 46); text(ctx, 'nada', 1155, 630, mao(46), C.coral, 'center'); });
    if (n === 1 && q > 1.1) [0,1,2].forEach(i => withPop(ctx, 950+i*205, 550, sp(q,1.1+i*.12,2.4,.5), () => { A.papel(ctx, 950+i*205, 530, 120, 150, 0, null, {seed:3101+i}); text(ctx, ['jan','mai','nov'][i], 950+i*205, 650, mao(36), C.ink, 'center'); }));
    if (n === 2){ const a = eio(at(q,.8,.5)); A.papel(ctx, lerp(1360,1155,a), lerp(530,556,a), lerp(120,210,a), lerp(150,270,a), 0, a > .9 ? ['Contrato','Alfa'] : null, {seed:3103, t:42, lh:52}); if (q > 1.5) P.marca(ctx, 1268, 434, true, q-1.5, 32); }
  });
}, {tag:[7.6,'NÃO ACHOU? ELE TENTA DE OUTRO JEITO'], sfx:[[.3,'pop'],[1,'type'],[2,'thud'],[3.3,'type'],[4.3,'pop'],[5.6,'type'],[6.4,'whoosh'],[7,'ding']]}));

S.push(cena(2, 'Três jeitos de parar', (ctx, lt, T) => {
  [['terminou',VERDE],['travou',C.amberSoft],['bateu no limite',C.coralSoft]].forEach(([n, cor], i) => bloco(ctx, 440+i*366, 300, 336, 390, n, sp(lt,.5+i*.9,2.3,.5), (cx, cy) => {
    if (i === 0){ strokeOpen(ctx, [[cx-60,cy+106],[cx-60,cy-90]], 1, {seed:3110, lw:8}); ctx.save(); for (let a=0;a<4;a++) for (let b=0;b<3;b++){ ctx.fillStyle=(a+b)%2 ? C.ink : C.white; ctx.fillRect(cx-57+a*36, cy-90+b*33, 36, 33); } ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.strokeRect(cx-57, cy-90, 144, 99); ctx.restore(); }
    else if (i === 1){ A.cabeca(ctx, cx-40, cy+18, 1.5, T, 1, 'think'); text(ctx, '?', cx+84, cy+20, mao(130), C.coral, 'center'); }
    else { ctx.save(); ctx.beginPath(); for (let k=0;k<8;k++){ const a = Math.PI/8+k*Math.PI/4; ctx.lineTo(cx+Math.cos(a)*104, cy+Math.sin(a)*104); } ctx.closePath(); ctx.fillStyle=C.coral; ctx.fill(); ctx.lineWidth=6; ctx.strokeStyle=C.ink; ctx.stroke(); ctx.restore(); text(ctx, 'PARE', cx, cy+17, mono(50), C.white, 'center'); }
  }, {cor, t:38}));
}, {sfx:[[.5,'pop'],[1.4,'pop'],[2.3,'thud']]}));
S.push(cena(2, 'Sem limite, ele não para', (ctx, lt, T) => {
  const freio = lt > 4.2, vel = freio ? 0 : Math.min(2.2, .3+lt*.5), f = freio ? .5 : (lt*vel)%1;
  const pos = A.pista(ctx, 760, 510, 250, 150, freio ? 2 : Math.floor(f*4)%4, 1, {s:.9}), [x,y] = pos(f);
  if (!freio) for (let k=1;k<5;k++){ const [a,b] = pos((f-k*.035+1)%1); ctx.save(); ctx.globalAlpha *= .3-k*.05; A.cabeca(ctx, a, b-50, .66, T, 1, 'wow'); ctx.restore(); }
  A.cabeca(ctx, x, y-50, .66, T, 1, freio ? 'o' : 'wow');
  const v = Math.floor(Math.min(lt,4.2)*Math.min(lt,4.2)*7); A.taximetro(ctx, 1320, 400, freio ? '10' : String(v), T, {rot:'VOLTAS', cor: freio ? C.teal : lt > 2 ? C.coral : C.amber});
  P.bolha(ctx, 760, 490, 'só mais uma busca…', sp(lt,1.2,2.4,.5)*(1-at(lt,4,.2)), {t:30, seed:2230, cauda:0});
  if (freio) P.carimbo(ctx, 1320, 560, 'LIMITE: 10 VOLTAS', C.coral, lt-4.3, -.08, 24);
}, {tag:[5.4,'SEMPRE COLOQUE UM LIMITE'], sfx:[[.3,'whoosh'],[1.2,'pop'],[1.8,'whoosh'],[2.6,'whoosh'],[3.4,'whoosh'],[4.2,'thud'],[4.4,'ding']], poses:[[0,'wow','wow'],[4.4,'happy','happy']]}));


S.push(Motor.resumo({ ch:3, itens:[{t:'OLHAR', a:'o que eu sei?', b:''},{t:'DECIDIR', a:'e agora?', b:''},{t:'AGIR', a:'mãos à obra', b:''},{t:'CONFERIR', a:'resolveu?', b:''}], proxima:'AGENTE É UM CICLO COM HORA DE PARAR' }));
Motor.aula({ cenas:S, capitulos:['O que é','Como funciona','Na prática','Resumo'] });
})();
