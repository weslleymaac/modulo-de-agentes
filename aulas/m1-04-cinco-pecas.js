/* Módulo 1 · Aula 04 — As cinco peças: montando um agente de e-mails na tela */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cabe, mao, mono, monoL, serifa, VERDE, bloco, seta, tirinha, cursor } = A;
const S = [];

S.push(Motor.capa({ partes:['o que é','como funciona','na prática','resumo'], l1:'As cinco peças', l2a:'de um', l2b:'agente', linha:'CÉREBRO · MANUAL · MÃOS · CADERNINHO · CRACHÁ' }));
const NOME = ['cérebro','manual','mãos','caderninho','crachá'];

/* cada peça: o que é e para que serve */
const EXP = [['o modelo de IA',['entende','e decide']],['as instruções',['diz como','trabalhar']],['as ferramentas',['fazem','a tarefa']],['a memória',['lembra o que','combinou']],['os limites',['diz até onde','ele pode ir']]];
S.push(cena(0, 'Cinco peças', (ctx, lt, T) => {
  EXP.forEach(([oque, faz], i) => { const x = 440+i*214, cx = x+100, t0 = .5+i*1.5;
    withPop(ctx, cx, 480, sp(lt,t0,2.4,.55), () => {
      card(ctx, x, 250, 200, 466, {seed:3180+i, r:24, fill:C.white, lw:4.2});
      ctx.save(); rr(ctx, x+14, 264, 172, 140, 16); ctx.fillStyle=A.CORP[i]; ctx.fill(); ctx.clip(); A.peca(ctx, i, cx, 334, i === 4 ? .9 : 1, T); ctx.restore();
      cabe(ctx, NOME[i], cx, 448, serifa, 36, 182, C.ink, 'center');
      const a = at(lt,t0+.35,.3), b = at(lt,t0+.75,.3);
      text(ctx, 'O QUE É', cx, 488, mono(15), C.coral, 'center', a); cabe(ctx, oque, cx, 526, mao, 36, 182, C.ink, 'center', a);
      strokeOpen(ctx, [[x+26,550],[cx,551],[x+174,550]], b, {seed:3185+i, lw:2.6, color:'#cfc6ba'});
      text(ctx, 'FUNÇÃO', cx, 586, mono(15), C.coral, 'center', b); faz.forEach((l, k) => cabe(ctx, l, cx, 628+k*42, mao, 40, 182, C.ink, 'center', b));
    }); });
}, {sfx:EXP.flatMap((_, i) => [[.5+i*1.5,'pop'],[1.25+i*1.5,'tap']])}));

/* desastres */
S.push(cena(1, 'E se faltar uma peça?', (ctx, lt, T) => {
  [['sem manual','tudo é urgente',C.coralSoft],['sem mãos','só dá palpite',C.lavSoft],['sem caderninho','esquece tudo',C.amberSoft],['sem crachá','abre o cofre',C.tealSoft]].forEach(([n, d, cor], j) => bloco(ctx, 440+j*272, 290, 254, 410, n, sp(lt,.5+j*1,2.3,.5), (cx, cy, b) => {
    ajudante(ctx, j === 3 ? cx-40 : cx, lt, T, [[0, ['happy','idleR','scratch','raise'][j], ['happy','o','think','o'][j]]], 1, {s:j === 1 || j === 2 ? .56 : .68, y:b+2, cracha:j !== 3});
    if (j === 0) [[-68,-190,-.2],[66,-206,.2],[70,-100,-.1],[-66,-84,.15]].forEach(([a,c,r],k) => A.papel(ctx, cx+a, b+c, 88, 36, r+Math.sin(T*5+k)*.05, 'urgente', {t:27, fill:C.coral, cor:C.white, seed:3240+k}));
    else if (j === 1) P.bolha(ctx, cx, cy-128, 'clica ali…', 1, {t:31, cauda:-10, seed:3245});
    else if (j === 2) P.bolha(ctx, cx, cy-128, 'quem é você?', 1, {t:31, cauda:-10, seed:3246});
    else { P.porta(ctx, cx+26, b-200, 74, 196, .25+(Math.sin(T*2)+1)*.3, 3247); }
  }, {cor, sub:d, t:32}));
}, {sfx:[[.5,'pop'],[1.5,'pop'],[2.5,'pop'],[3.5,'thud']], poses:[[0,'point','o'],[1,'wow','wow'],[4.6,'idle','smile']]}));

/* prática: montar */
const FIC = ['Claude ou ChatGPT','responde em 3 linhas','lê e rascunha e-mail','Ana prefere de manhã','nunca envia sozinho'];
S.push(cena(2, 'Na prática: monte um agente de e-mails', (ctx, lt, T) => {
  FIC.forEach((s, i) => { const y = 262+i*91, t0 = .5+i*.9; withPop(ctx, 800, y+40, sp(lt,t0,2.4,.5), () => {
    card(ctx, 440, y, 660, 80, {seed:3200+i, r:20, fill:C.white, lw:4}); card(ctx, 452, y+9, 92, 62, {seed:3205+i, r:14, fill:A.CORP[i], lw:3}); A.peca(ctx, i, 498, y+40, .42, T);
    text(ctx, s.slice(0, Math.floor(at(lt,t0+.25,.5)*s.length)), 572, y+54, mao(44), C.ink); }); });
  const pronto = lt > 5.2;
  ajudante(ctx, 1310, lt, T, [[0,'idleR','smile'],[1.4,'idea','o'],[2.6,'raise','o'],[5.2,'happy','happy']], -1, {s:1.18, cracha:lt > 4.4, props:{notepad:lt > 3.5 && !pronto}});
  P.bolha(ctx, 1300, 290, 'pronto!', sp(lt,5.2,2.4,.5), {t:44, seed:3210, cauda:-10, fill:VERDE});
}, {sfx:[[.5,'pop'],[1.4,'pop'],[2.3,'pop'],[3.2,'pop'],[4.1,'pop'],[5.2,'ding']]}));

/* prática: funcionando */
S.push(cena(2, 'E ele em ação', (ctx, lt, T) => {
  withPop(ctx, 760, 490, sp(lt,.3,2.2,.6), () => A.janela(ctx, 440, 262, 640, 456, 'e-mail', C.tealSoft));
  withPop(ctx, 640, 382, sp(lt,.8,2.4,.5), () => { card(ctx, 466, 336, 440, 84, {seed:3220, r:20, fill:C.coralSoft, lw:3.6}); text(ctx, 'Ana: falamos amanhã?', 490, 390, mao(40)); });
  withPop(ctx, 830, 530, sp(lt,2,2.4,.5), () => { card(ctx, 560, 448, 494, 162, {seed:3221, r:20, fill:VERDE, lw:3.6}); ['Oi, Ana! Amanhã, sim.','Pode ser às 9h?','Abraço!'].forEach((s, i) => text(ctx, s, 588, 494+i*44, mao(38), C.ink, 'left', at(lt,2.2+i*.35,.25))); });
  withPop(ctx, 960, 664, sp(lt,4.8,2.4,.5), () => { const ok = lt > 6; card(ctx, 866, 632, 188, 62, {seed:3222, r:18, fill:ok ? C.green : C.coral, lw:4}); text(ctx, ok ? 'enviado' : 'enviar', 960, 672, mono(24), C.white, 'center'); });
  cursor(ctx, lerp(1080,1030,eio(at(lt,5.3,.5))), lerp(720,676,eio(at(lt,5.3,.5))), at(lt,6,.5), lt > 5.2 ? 1.1 : .001);
  [[1,'3 linhas',334,3.2,1066,486],[3,'de manhã',470,3.9,1066,536],[4,'você envia',606,4.8,1066,660]].forEach(([i, s, y, t0, ax, ay]) => {
    withPop(ctx, 1330, y+48, sp(lt,t0,2.4,.5), () => { card(ctx, 1170, y, 330, 100, {seed:3230+i, r:22, fill:A.CORP[i], lw:4}); A.peca(ctx, i, 1226, y+50, .56, T); text(ctx, s, 1282, y+64, mao(42)); });
    strokeOpen(ctx, curve([1164,y+50],[1120,(y+ay)/2+20],[ax,ay],10), at(lt,t0+.2,.3), {seed:3235+i, lw:5, color:C.coral, arrow:true, head:14}); });
}, {sfx:[[.3,'pop'],[.8,'ding'],[2,'pop'],[2.3,'type'],[3.2,'pop'],[3.9,'pop'],[4.8,'pop'],[6,'click'],[6.1,'ding']]}));

/* quiz */
const QP = [['"Enviou sem me perguntar"',4],['"Esqueceu o que combinei"',3],['"Não consegue abrir a agenda"',2]];
S.push(cena(2, 'Que peça falhou?', (ctx, lt, T) => {
  const D = 2.6, n = clamp(Math.floor((lt-.8)/D),0,2), q = lt < .8 ? 0 : Math.min(D, lt-.8-n*D), [s, r] = QP[n], v = q > 1.4;
  withPop(ctx, 970, 350, lt < .8 ? 0 : sp(q,.05,2.6,.5), () => { card(ctx, 520, 276, 900, 130, {seed:3250+n, r:28, fill:C.white, lw:4.6}); cabe(ctx, s, 970, 362, mao, 62, 840, C.ink, 'center'); });
  NOME.forEach((m, i) => { const on = v && i === r, dy = on ? -Math.abs(Math.sin((q-1.4)*6))*26*Math.exp(-(q-1.4)*2) : 0; ctx.save(); ctx.globalAlpha *= v && !on ? .4 : 1;
    bloco(ctx, 440+i*214, 462+dy, 200, 238, m, sp(lt,.2+i*.08,2.4,.6), (cx, cy) => A.peca(ctx, i, cx, cy, .92, T), {cor:A.CORP[i], on, t:29, borda:on ? C.green : C.ink}); ctx.restore();
    if (on) P.marca(ctx, 440+i*214+186, 466, true, q-1.4, 26); });
}, {sfx:[[.2,'pop'],[.9,'pop'],[2.2,'ding'],[3.5,'pop'],[4.8,'ding'],[6.1,'pop'],[7.4,'ding']], poses:[[0,'think','think'],[2.2,'present','o'],[3.4,'think','think'],[4.8,'present','o'],[6,'think','think'],[7.4,'happy','happy']]}));

S.push(Motor.resumo({ ch:3, itens:[{t:'CÉREBRO', a:'decide', b:''},{t:'MANUAL', a:'orienta', b:''},{t:'MÃOS', a:'fazem', b:''},{t:'CADERNINHO', a:'lembra', b:''},{t:'CRACHÁ', a:'limita', b:''}], proxima:'DEU ERRADO? PROCURE A PEÇA' }));
Motor.aula({ cenas:S, capitulos:['O que é','Como funciona','Na prática','Resumo'] });
})();
