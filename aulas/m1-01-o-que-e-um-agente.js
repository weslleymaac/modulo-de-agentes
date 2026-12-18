/* Módulo 1 · Aula 01 — O que é um agente: o mesmo pedido no chat e no agente */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cabe, mao, mono, monoL, serifa, VERDE, bloco, seta, tirinha, cursor } = A;
const S = [];

S.push(Motor.capa({ partes:['o que é','como funciona','na prática','resumo'], l1:'O que é um', l2a:'agente', l2b:'de IA?', linha:'O CÉREBRO GANHA MÃOS  ·  BUILDERUP' }));

/* agenda de papel: horas e compromissos. ev: [{h, txt, cor}] com h podendo ser fracionário */
function agenda(ctx, x, y, w, h, horas, ev){
  const lh = h/horas.length;
  horas.forEach((r, i) => { card(ctx, x, y+i*lh, w, lh-8, {seed:3000+i, r:10, fill:C.white, lw:2.8}); text(ctx, r, x+16, y+i*lh+lh/2+5, mono(Math.min(20, lh*.3)), C.slate); });
  ev.forEach((e, i) => { if (!e) return; const ex = x+w*.24, ew = w*.73; card(ctx, ex, y+e.h*lh+6, ew, lh-20, {seed:3010+i, r:10, fill:e.cor, lw:3.4}); cabe(ctx, e.txt, ex+ew/2, y+e.h*lh+lh/2+6, mao, 32, ew-20, C.ink, 'center'); });
}

/* 1 · mesmo pedido, dois resultados */
S.push(cena(0, 'O mesmo pedido', (ctx, lt, T) => {
  P.bolha(ctx, 970, 208, 'remarca a reunião das 15h', sp(lt,.4,2.4,.5), {t:36, seed:3020, cauda:false, fill:C.cream});
  bloco(ctx, 440, 310, 515, 400, 'Chat explica', sp(lt,1.1,2.3,.55), (cx, cy, b) => {
    ctx.save(); ctx.translate(cx-90, cy+30); ctx.scale(1.15,1.15); P.cerebro(ctx, 0, 0, T, {pensa:lt < 2}); ctx.restore();
    P.bolha(ctx, cx+120, cy-60, 'abra a agenda…', sp(lt,2,2.4,.5), {t:30, seed:3021, cauda:-70});
  }, {cor:C.lavSoft});
  bloco(ctx, 985, 310, 515, 400, 'Agente faz', sp(lt,2.8,2.3,.55), (cx, cy, b) => {
    ajudante(ctx, cx-150, lt, T, [[0,'idleR','smile'],[3.6,'point','o'],[4.8,'happy','happy']], 1, {s:.78, y:b+6});
    agenda(ctx, cx-50, cy-118, 270, 246, ['14h','15h','16h'], [{h:1+eio(at(lt,3.9,.7)), txt:'reunião', cor:C.tealSoft}]);
    if (lt > 4.7) P.marca(ctx, cx+212, cy+62, true, lt-4.7, 24);
  }, {cor:C.amberSoft});
}, {tag:[5.2,'O CHAT RESPONDE. O AGENTE RESOLVE'], sfx:[[.4,'pop'],[1.1,'pop'],[2,'pop'],[2.8,'pop'],[3.9,'whoosh'],[4.7,'ding']]}));

/* 2 · cérebro + mãos */
S.push(cena(1, 'A conta é simples', (ctx, lt, T) => {
  const B = [['cérebro',C.coralSoft,.5],['mãos',C.amberSoft,1.3],['agente',C.tealSoft,2.3]];
  B.forEach(([n, cor, t0], i) => { const x = 440+i*378;
    bloco(ctx, x, 300, 302, 390, n, sp(lt,t0,2.3,.5), (cx, cy, b) => { if (i === 0) A.cabeca(ctx, cx, cy+12, 1.7, T, 1, 'smile'); else if (i === 1) A.maos(ctx, cx, cy, 2.1); else ajudante(ctx, cx, lt, T, [[0,'waveL','happy']], 1, {s:.82, y:b-4}); }, {cor, on:i === 2, t:42});
    if (i) text(ctx, i === 1 ? '+' : '=', x-38, 520, mono(62), C.coral, 'center', at(lt, t0-.3, .2));
  });
}, {sfx:[[.5,'pop'],[1.3,'pop'],[2.3,'ding']]}));

/* 3 · na prática: remarcar a reunião */
S.push(cena(2, 'Na prática: remarcar a reunião', (ctx, lt, T) => {
  const mv = eio(at(lt,5.2,.7)), foco = lt < 1.2 ? -1 : lt < 2.1 ? 1 : lt < 3 ? 2 : lt < 5.2 ? 3 : -1;
  withPop(ctx, 740, 490, sp(lt,.3,2.2,.6), () => { A.janela(ctx, 440, 262, 600, 456, 'agenda', C.tealSoft);
    agenda(ctx, 466, 326, 548, 380, ['14h','15h','16h','17h'], [{h:1+2*mv, txt:'reunião com Ana', cor:C.amberSoft},{h:2, txt:'cliente', cor:C.lavSoft}]);
    if (foco >= 0){ ctx.save(); rr(ctx, 460, 320+foco*95, 560, 99, 14); ctx.lineWidth=6; ctx.strokeStyle = foco === 3 ? C.green : C.coral; ctx.stroke(); ctx.restore(); }
    if (foco === 2) P.marca(ctx, 1016, 563, false, lt-2.2, 24);
    if (lt > 3.1 && lt < 5.2) text(ctx, 'livre!', 800, 666, mao(38), C.green, 'center'); });
  A.aprovacao(ctx, 1090, 268, 410, 'Mudo para 17h?', [], sp(lt,3.7,2.3,.55), at(lt,4.8,.2), {nao:'outra', sim:'pode'});
  cursor(ctx, lerp(1480,1400,eio(at(lt,4.1,.6))), lerp(520,352,eio(at(lt,4.1,.6))), at(lt,4.8,.5), lt > 4 && lt < 5.6 ? 1.1 : .001);
  ajudante(ctx, 1270, lt, T, [[0,'idleR','think'],[1.2,'point','o'],[3,'idea','happy'],[3.7,'give','smile'],[5.2,'happy','happy']], -1, {s:.95});
  if (lt > 6) P.carimbo(ctx, 740, 370, 'CONVITE ENVIADO', C.green, lt-6, -.06, 26);
}, {tag:[6.4,'VOCÊ SÓ DISSE O QUE QUERIA'], sfx:[[.3,'pop'],[1.2,'tap'],[2.1,'tap'],[3,'ding'],[3.7,'pop'],[4.8,'click'],[5.2,'whoosh'],[6,'thud']]}));

/* 4 · na sua rotina */
S.push(cena(2, 'Na sua rotina, ele…', (ctx, lt, T) => {
  const w = 252, B = [['responde',C.coralSoft],['confere',C.tealSoft],['organiza',C.amberSoft],['pesquisa',C.lavSoft]];
  B.forEach(([n, cor], i) => { const t0 = .5+i*1, u = at(lt,t0+.5,.8), x = 440+i*(w+20);
    bloco(ctx, x, 300, w, 390, n, sp(lt,t0,2.3,.5), (cx, cy) => {
      if (i === 0){ P.envelope(ctx, cx-76, cy-40, 152, 102, {seed:3040, aberto:u, puxa:60*u, carta:() => A.papel(ctx, cx, cy-6, 120, 78, 0, 'Oi, Ana!', {t:28})}); }
      else if (i === 1){ P.planilha(ctx, cx-98, cy-84, 196, [['nota','valor'],['101','82'],['102','41'],['103','97']], {seed:3041, rh:42, tam:17}); if (u >= 1){ ctx.save(); ctx.beginPath(); ctx.ellipse(cx+50, cy+62, 46, 24, 0, 0, 7); ctx.lineWidth=5; ctx.strokeStyle=C.coral; ctx.stroke(); ctx.restore(); } }
      else if (i === 2){ [-1,0,1].forEach(k => A.papel(ctx, lerp(cx+k*70, cx, eio(u)), lerp(cy-86+Math.abs(k)*18, cy-10, eio(u)), 58, 70, k*.3*(1-u), null, {seed:3042+k})); A.pasta(ctx, cx, cy+46, 1.15, ''); }
      else { A.aparelho(ctx, 'web', cx-10, cy-8, 1.15, T, C.white); P.lupa(ctx, cx+34+Math.sin(T*1.6)*14, cy+26+Math.cos(T*1.6)*10); }
    }, {cor, t:38}); });
}, {sfx:[[.5,'pop'],[1.5,'pop'],[2.5,'pop'],[3.5,'pop']]}));

/* 5 · quem manda */
S.push(cena(2, 'E quem manda é você', (ctx, lt, T) => {
  [['enviar',C.tealSoft],['pagar',C.amberSoft],['apagar',C.coralSoft]].forEach(([n, cor], i) => { const t0 = .5+i*.6, x = 440+i*366;
    bloco(ctx, x, 300, 336, 390, n, sp(lt,t0,2.3,.5), (cx, cy) => {
      ctx.save(); ctx.translate(0, -34); if (i === 0) P.envelope(ctx, cx-84, cy-56, 168, 112, {seed:3050});
      else if (i === 1){ card(ctx, cx-96, cy-60, 192, 120, {seed:3051, r:16, fill:C.lavSoft, lw:4}); ctx.save(); ctx.fillStyle=C.ink; ctx.fillRect(cx-94, cy-34, 188, 24); ctx.restore(); card(ctx, cx-76, cy+12, 44, 28, {seed:3052, r:6, fill:C.amber, lw:3}); }
      else { card(ctx, cx-52, cy-40, 104, 116, {seed:3053, r:8, fill:C.metal, lw:4}); card(ctx, cx-64, cy-60, 128, 20, {seed:3054, r:6, fill:'#b9b3aa', lw:4}); [-24,0,24].forEach(a => strokeOpen(ctx, [[cx+a,cy-20],[cx+a,cy+56]], 1, {seed:3055+a, lw:3})); } ctx.restore();
      withPop(ctx, cx, cy+104, sp(lt,2.6+i*.35,2.6,.4), () => { card(ctx, cx-104, cy+80, 208, 50, {seed:3056+i, r:14, fill:C.white, lw:3.6}); text(ctx, 'seu sim?', cx-22, cy+116, mao(36), C.ink, 'center'); P.marca(ctx, cx+72, cy+105, true, lt-3.6-i*.35, 18); });
    }, {cor, t:42}); });
}, {sfx:[[.5,'pop'],[1.1,'pop'],[1.7,'pop'],[2.6,'thud'],[2.95,'thud'],[3.3,'thud']]}));

S.push(Motor.resumo({ ch:3, itens:[{t:'CHAT', a:'explica', b:''},{t:'AGENTE', a:'faz', b:''},{t:'VOCÊ', a:'decide', b:''}], proxima:'O CHAT RESPONDE; O AGENTE RESOLVE' }));
Motor.aula({ cenas:S, capitulos:['O que é','Como funciona','Na prática','Resumo'] });
})();
