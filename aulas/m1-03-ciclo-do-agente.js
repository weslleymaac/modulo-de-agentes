/* Módulo 1 · Aula 03 — O ciclo do agente: olhar, decidir, agir, conferir… e parar */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cartao, cabe, mao, mono, monoL, serifa, VERDE } = A;
const S = [];

S.push(Motor.capa({ l1:'O ciclo', l2a:'do', l2b:'agente', linha:'OLHAR · DECIDIR · AGIR · CONFERIR  ·  BUILDERUP' }));

/* 1 · procurar a chave de casa */
function movel(ctx, i, x, y){
  ctx.save(); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.lineJoin='round';
  if (i === 0){ rr(ctx, x-120, y-110, 240, 70, 18); ctx.fillStyle=C.teal; ctx.fill(); ctx.stroke(); rr(ctx, x-140, y-70, 280, 60, 16); ctx.fillStyle=C.tealSoft; ctx.fill(); ctx.stroke(); [-110,110].forEach(a => { ctx.beginPath(); ctx.moveTo(x+a,y-10); ctx.lineTo(x+a,y); ctx.stroke(); }); }
  else if (i === 1){ card(ctx, x-90, y-170, 180, 160, {seed:2200, r:10, fill:'#e4c9a4', lw:4}); [0,1].forEach(k => { card(ctx, x-74, y-156+k*72, 148, 60, {seed:2201+k, r:6, fill:C.wood, lw:3}); ctx.beginPath(); ctx.arc(x, y-126+k*72, 6, 0, 7); ctx.fillStyle=C.ink; ctx.fill(); }); }
  else { ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x,y-270); ctx.lineWidth=7; ctx.stroke(); ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(x-6,y-260); ctx.lineTo(x+64,y-230); ctx.lineTo(x+78,y-110); ctx.lineTo(x-58,y-110); ctx.lineTo(x-44,y-230); ctx.closePath(); ctx.fillStyle=C.coralSoft; ctx.fill(); ctx.stroke(); card(ctx, x+12, y-160, 46, 34, {seed:2204, r:6, fill:C.coral, lw:3}); }
  ctx.restore();
}
S.push(cena(0, 'Você já faz isso procurando a chave', (ctx, lt, T) => {
  const X = [620, 980, 1330], N = ['sofá','gaveta','casaco']; X.forEach((x, i) => { P.cai(ctx, lt, .2+i*.15, x, GY, () => movel(ctx, i, x, GY), 300); text(ctx, N[i], x, 798, mao(30), C.ink, 'center', at(lt,.7,.3)); P.marca(ctx, x+(i===2?90:120), 560-(i?30:0), i === 2, lt - (1.6+i*1.4), 24); });
  if (lt > 4.5) withPop(ctx, 1330, 420, sp(lt,4.5,2.4,.4), () => P.chave(ctx, 1330, 420, Math.sin(T*3)*.2, 1.8, C.amber));
  const r = A.anda([[.8,420],[1.5,460],[2.2,460],[2.9,830],[3.6,830],[4.3,1190]], lt);
  gente(ctx, r.x, lt, T, [[0,'idleR','think'],[4.6,'happy','happy']], 1, {walkAmp:r.amp, walkPh:r.ph, s:.9});
}, {frase:[4.9,'olha num lugar, não acha, decide o próximo…','e para quando encontra'], poses:[[0,'think','think'],[4.6,'happy','happy']], sfx:[[.4,'thud'],[.6,'thud'],[.8,'thud'],[1.6,'click'],[3,'click'],[4.5,'ding']]}));

/* 2 · a pista */
S.push(cena(0, 'Um pedido, várias voltas', (ctx, lt, T) => {
  const u = (lt-1.6)/6, volta = lt < 1.6 ? 0 : (u*1.5)%1, ac = lt < 1.6 ? -1 : Math.floor(((volta+.06)%1)*4);
  const pos = A.pista(ctx, 900, 500, 340, 180, ac, at(lt,.3,1)), [x,y] = pos(volta);
  A.cabeca(ctx, x, y-56, .75, T, 1, 'happy');
  const D = [['o que eu já sei?',900,418],['qual é o próximo passo?',900,466],['usar uma ferramenta',900,514],['isso resolveu?',900,562]]; D.forEach(([s, cx, cy], i) => text(ctx, s, cx, cy, mao(34), ac === i ? C.coral : C.ink, 'center', at(lt,1.6+i*.5,.3)));
}, {tag:[4,'O AGENTE REPETE ESSE CICLO ATÉ TERMINAR'], sfx:[[.3,'scribble'],[.6,'pop'],[.8,'pop'],[1,'pop'],[1.2,'pop'],[1.6,'hop'],[2.6,'hop'],[3.6,'hop']]}));

/* 3 · três voltas de verdade */
const V = [['1ª VOLTA','procura por "cadeiras"','nada encontrado',false],['2ª VOLTA','procura pelo setor: Marketing','achou três pedidos',false],['3ª VOLTA','abre o mais recente: 482','é esse! aprovado',true]];
S.push(cena(2, 'Três voltas para achar a solicitação', (ctx, lt, T) => {
  const n = clamp(Math.floor((lt-.9)/1.5),0,2), f = clamp((lt-.9-n*1.5)/1.2), fim = lt > 5.2;
  ctx.save(); const pos = A.pista(ctx, 640, 520, 180, 130, fim || lt < .9 ? -1 : Math.min(3,Math.floor(f*4)), at(lt,.2,.6), {s:.78}); ctx.restore();
  const [x,y] = pos(f); if (!fim) A.cabeca(ctx, x, y-46, .58, T, 1, 'smile'); else ajudante(ctx, 640, lt, T, [[0,'happy','happy']], 1, {s:.5, y:600});
  V.forEach(([t, a, b, ok], i) => { const yy = 300 + i*140, t0 = .9+i*1.5; withPop(ctx, 1180, yy+58, sp(lt,t0,2.4,.55), () => { card(ctx, 900, yy, 600, 118, {seed:2210+i, r:18, fill:ok && lt > t0+1 ? VERDE : C.white, lw:3.8}); text(ctx, t, 926, yy+40, mono(18), C.coral); cabe(ctx, a, 926, yy+86, mao, 32, 360); text(ctx, b, 1474, yy+40, mao(27), ok ? C.green : C.slate, 'right', at(lt,t0+.9,.3)); }); P.marca(ctx, 1462, yy+84, ok, lt-t0-1, 20); });
}, {frase:[5.4,'ninguém escreveu esse roteiro antes:','cada volta usa o que a anterior descobriu'], tag:[6,'NÃO ACHOU? ELE TENTA OUTRO CAMINHO'], sfx:[[.9,'pop'],[1.9,'click'],[2.4,'pop'],[3.4,'click'],[3.9,'pop'],[4.9,'ding']]}));

/* 4 · a hora de parar */
S.push(cena(2, 'A hora de parar', (ctx, lt, T) => {
  [['TERMINOU',['o objetivo foi','cumprido'],VERDE,0],['TRAVOU',['falta informação:','ele pergunta'],C.amberSoft,1],['BATEU NO LIMITE',['voltas, tempo ou','gasto no teto'],C.coralSoft,2]].forEach(([t,l,cor,i]) => { const x = 440+i*365; P.cai(ctx, lt, .5+i*.8, x+165, 690, () => { card(ctx, x, 290, 330, 400, {seed:2220+i, r:22, fill:C.white, lw:4}); card(ctx, x+24, 312, 282, 180, {seed:2223+i, r:14, fill:cor, lw:3.2}); const cx = x+165, cy = 402;
    if (i === 0){ strokeOpen(ctx, [[cx-40,cy+62],[cx-40,cy-58]], 1, {seed:2226, lw:6}); ctx.save(); for (let a=0;a<4;a++) for (let b=0;b<3;b++){ ctx.fillStyle = (a+b)%2 ? C.ink : C.white; ctx.fillRect(cx-38+a*24, cy-58+b*22, 24, 22); } ctx.lineWidth=3.4; ctx.strokeStyle=C.ink; ctx.strokeRect(cx-38, cy-58, 96, 66); ctx.restore(); }
    else if (i === 1){ A.cabeca(ctx, cx-20, cy+14, 1, T, 1, 'think'); text(ctx,'?',cx+62,cy-8,mao(84),C.coral,'center'); }
    else { ctx.save(); ctx.beginPath(); for (let k=0;k<8;k++){ const a = Math.PI/8+k*Math.PI/4; ctx.lineTo(cx+Math.cos(a)*66, cy+Math.sin(a)*66); } ctx.closePath(); ctx.fillStyle=C.coral; ctx.fill(); ctx.lineWidth=5; ctx.strokeStyle=C.ink; ctx.stroke(); ctx.restore(); text(ctx,'PARE',cx,cy+10,mono(32),C.white,'center'); }
    text(ctx, t, cx, 546, mono(21), C.ink, 'center'); l.forEach((s,j) => text(ctx, s, cx, 598+j*42, mao(33), C.ink, 'center')); }, 420); });
}, {tag:[3.4,'OS TRÊS SÃO BONS FINAIS. RUIM É NÃO TER FINAL'], sfx:[[.9,'thud'],[1.7,'thud'],[2.5,'thud']]}));

/* 5 · sem freio */
S.push(cena(3, 'Exemplo · o agente sem freio', (ctx, lt, T) => {
  const freio = lt > 4.2, vel = freio ? 0 : Math.min(2.2, .3+lt*.5), f = freio ? .5 : (lt*vel)%1;
  const pos = A.pista(ctx, 760, 510, 250, 150, freio ? 2 : Math.floor(f*4)%4, 1, {s:.9}), [x,y] = pos(f);
  if (!freio) for (let k=1;k<5;k++){ const [a,b] = pos((f-k*.035+1)%1); ctx.save(); ctx.globalAlpha *= .3-k*.05; A.cabeca(ctx, a, b-50, .66, T, 1, 'wow'); ctx.restore(); }
  A.cabeca(ctx, x, y-50, .66, T, 1, freio ? 'o' : 'wow');
  const v = Math.floor(Math.min(lt,4.2)*Math.min(lt,4.2)*7); A.taximetro(ctx, 1320, 400, freio ? '10' : String(v), T, {rot:'VOLTAS', cor: freio ? C.teal : lt > 2 ? C.coral : C.amber});
  P.bolha(ctx, 760, 490, 'só mais uma busca…', sp(lt,1.2,2.4,.5)*(1-at(lt,4,.2)), {t:30, seed:2230, cauda:0});
  if (freio) P.carimbo(ctx, 1320, 560, 'LIMITE: 10 VOLTAS', C.coral, lt-4.3, -.08, 24);
}, {frase:[4.8,'sem hora de parar, ele gira e a conta sobe;','com limite, para e conta o que tentou'], tag:[5.4,'TODO AGENTE PRECISA DE UM MÁXIMO DE VOLTAS'], sfx:[[.3,'whoosh'],[1.2,'pop'],[1.8,'whoosh'],[2.6,'whoosh'],[3.4,'whoosh'],[4.2,'thud'],[4.4,'ding']], poses:[[0,'wow','wow'],[4.4,'happy','happy']]}));

S.push(Motor.resumo({ itens:[
  {t:'01 · OLHAR', a:'o que eu já', b:'sei?'}, {t:'02 · DECIDIR', a:'qual é o próximo', b:'passo?'},
  {t:'03 · AGIR', a:'usar uma', b:'ferramenta'}, {t:'04 · CONFERIR', a:'resolveu? pare.', b:'não? outra volta'} ],
  proxima:'AGENTE É UM CICLO COM HORA DE PARAR' }));
Motor.aula({ cenas:S });
})();
