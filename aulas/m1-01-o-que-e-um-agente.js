/* Módulo 1 · Aula 01 — O que é um agente de IA
   O Cérebro no Pote só explica; quando ganha mãos, vira o Ajudante, que vai lá e faz. */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cartao, cabe, mao, mono, monoL, serifa, VERDE } = A;
const S = [];

S.push(Motor.capa({ l1:'O que é um', l2a:'agente', l2b:'de IA?', linha:'O CÉREBRO GANHA MÃOS  ·  BUILDERUP' }));

/* 1 · a IA que só conversa */
S.push(cena(0, 'A IA que só conversa', (ctx, lt, T) => {
  A.mesa(ctx, 620, 300, 620);
  P.cai(ctx, lt, .3, 620, 620, () => P.cerebro(ctx, 620, 530, T, {pensa: lt > 1.8 && lt < 2.6}), 380);
  gente(ctx, 1380, lt, T, [[0,'idleR','smile'],[1,'present','o'],[2.6,'idleR','think'],[3.6,'scratch','o']], -1);
  P.bolha(ctx, 1270, 330, 'em que pé está a solicitação 482?', sp(lt,1,2.4,.5), {t:30, cauda:60, seed:2001});
  withPop(ctx, 720, 400, sp(lt,2.4,2.3,.55), () => {
    card(ctx, 440, 272, 480, 168, {seed:2002, r:22, fill:C.cream, lw:3.8});
    ['1. abra o sistema e procure o número', '2. filtre pela área que pediu', '3. veja a coluna "status"'].forEach((l, i) => text(ctx, l, 468, 318 + i*42, mao(29), C.ink, 'left', at(lt, 2.7 + i*.35, .3)));
    strokeOpen(ctx, [[600,438],[612,448],[620,438]], 1, {seed:2003, lw:3.4});
  });
}, {frase:[3.8,'a explicação está ótima…','mas quem abre, procura e confere é você'], tag:[4.4,'O CHAT RESPONDE. O TRABALHO CONTINUA COM VOCÊ'], sfx:[[.5,'thud'],[1,'pop'],[2.4,'pop'],[2.7,'type'],[3.1,'type']]}));

/* 2 · o que falta: mãos */
S.push(cena(0, 'O que falta? Mãos', (ctx, lt, T) => {
  const ALVO = [['AGENDA', C.tealSoft, 340], ['ARQUIVO', C.amberSoft, 480], ['E-MAIL', C.lavSoft, 620]], vira = lt > 2.2;
  ALVO.forEach(([n, cor, y], i) => {
    const on = vira && lt > 3 + i*.35;
    withPop(ctx, 1340, y, sp(lt, .6 + i*.2, 2.4, .5), () => { card(ctx, 1230, y-50, 230, 100, {seed:2010+i, r:18, fill:on ? cor : C.white, lw:on ? 5 : 3.6}); text(ctx, n, 1345, y+8, mono(20), C.ink, 'center'); });
    strokeOpen(ctx, curve([780, 560],[980, 480 + i*40],[1215, y], 14), vira ? at(lt, 3 + i*.35, .35) : 0, {seed:2013+i, lw:4.6, color:C.amber, arrow:true});
  });
  if (!vira){ A.mesa(ctx, 660, 280, 620); P.cerebro(ctx, 660, 530, T, {}); P.nota(ctx, lt, 1, 'sabe muito, não alcança nada', 900, 400, [750, 480], {curva:-10, al:'left'}); }
  else {
    withPop(ctx, 660, 600, sp(lt,2.2,2.2,.5), () => ajudante(ctx, 660, lt, T, [[0,'waveL','happy'],[2.9,'point','happy']], 1, {s:1.15}));
    for (let i=0;i<8;i++){ const a = i/8*6.28, k = at(lt,2.2,.5); if (k < 1) strokeOpen(ctx, [[660+Math.cos(a)*(140+90*k), 560+Math.sin(a)*(140+90*k)],[660+Math.cos(a)*(170+100*k), 560+Math.sin(a)*(170+100*k)]], 1, {seed:2020+i, lw:5, color:C.coral}); }
    P.nota(ctx, lt, 3.6, 'prazer, sou o Ajudante', 660, 740 - 400, null, {t:36});
  }
}, {tag:[4.4,'AGENTE = CÉREBRO DE IA + MÃOS PARA AGIR'], sfx:[[.6,'pop'],[.8,'pop'],[1,'pop'],[2.2,'whoosh'],[2.3,'ding'],[3,'click'],[3.35,'click'],[3.7,'click']]}));

/* 3 · agora ele vai lá e resolve */
S.push(cena(1, 'Pra que serve: ele vai lá e resolve', (ctx, lt, T) => {
  A.arquivo(ctx, 1400, GY, clamp(at(lt,2.2,.4) - at(lt,3.4,.3)), {g:0});
  gente(ctx, 500, lt, T, [[0,'idleR','o'],[.6,'raise','o'],[1.4,'idleR','smile'],[5,'happy','happy']], 1);
  P.bolha(ctx, 620, 336, 'em que pé está a 482?', sp(lt,.4,2.4,.5)*(1-at(lt,4.6,.2)), {t:30, seed:2030, cauda:-70});
  const x = ajudante(ctx, 700, lt, T, [[0,'idleR','smile'],[2.1,'raise','o'],[3.3,'carry','happy'],[4.9,'give','happy']], 1, {rota:[[1,700],[2.1,1240],[3.5,1240],[4.7,700]]});
  if (lt > 3.2) A.papel(ctx, x + (lt > 3.5 ? -50 : 50), 596, 74, 54, -.1, '482', {mono:true, t:22, fill:C.cream});
  P.bolha(ctx, 800, 300, 'aprovada, com prazo na sexta', sp(lt,4.8,2.4,.5), {t:34, seed:2031, fill:VERDE, cauda:-60});
}, {tag:[5.4,'VOCÊ PEDE UM RESULTADO E RECEBE O RESULTADO'], sfx:[[.4,'pop'],[1.2,'passo'],[1.5,'passo'],[1.8,'passo'],[2.2,'click'],[3.2,'pop'],[3.7,'passo'],[4,'passo'],[4.3,'passo'],[4.8,'ding']]}));

/* 4 · objetivo + caminho escolhido por ele */
const PED = [['procurar', C.tealSoft], ['abrir', C.amberSoft], ['conferir', C.lavSoft], ['responder', C.coralSoft]];
S.push(cena(2, 'Você dá o destino; ele escolhe os passos', (ctx, lt, T) => {
  const X = i => 560 + i*210, Y = i => 640 - (i%2)*60;
  PED.forEach(([n, cor], i) => P.cai(ctx, lt, 1 + i*.5, X(i), Y(i), () => { ctx.save(); ctx.beginPath(); ctx.ellipse(X(i), Y(i), 92, 30, 0, 0, 7); ctx.fillStyle=cor; ctx.fill(); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.stroke(); ctx.restore(); text(ctx, n, X(i), Y(i)+9, mao(30), C.ink, 'center'); }, 260));
  const fx = 1430; strokeOpen(ctx, [[fx,640],[fx,400]], at(lt,.4,.3), {seed:2041, lw:6});
  if (lt > .7) withPop(ctx, fx, 440, sp(lt,.7,2.4,.5), () => { ctx.save(); ctx.beginPath(); ctx.moveTo(fx,400); ctx.lineTo(fx-150,435+Math.sin(T*4)*5); ctx.lineTo(fx,470); ctx.closePath(); ctx.fillStyle=C.coral; ctx.fill(); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.stroke(); ctx.restore(); text(ctx,'objetivo', fx-14, 443, mao(26), C.white, 'right'); });
  const u = clamp((lt-2.8)/2.4), j = u*4, a = Math.floor(j), q = j-a, PX = i => i < 0 ? 440 : i > 3 ? 1330 : X(i), PY = i => i < 0 ? GY : i > 3 ? 650 : Y(i)-4;
  ctx.save(); ajudante(ctx, lerp(PX(a-1), PX(a), eio(q)), lt, T, [[0,'idleR','smile'],[5.2,'happy','happy']], 1, {s:.62, y: lerp(PY(a-1), PY(a), eio(q)) - Math.sin(Math.PI*q)*60*(u < 1 ? 1 : 0)}); ctx.restore();
}, {frase:[5.2,'automação repete um caminho desenhado;','agente decide o próximo passo a cada resposta'], tag:[5.8,'OBJETIVO + FERRAMENTAS + DECISÃO = AGENTE'], sfx:[[.4,'scribble'],[1.2,'thud'],[1.7,'thud'],[2.2,'thud'],[2.7,'thud'],[2.8,'hop'],[3.4,'hop'],[4,'hop'],[4.6,'hop'],[5.2,'ding']]}));

/* 5 · você no comando */
S.push(cena(2, 'Você continua no comando', (ctx, lt, T) => {
  ajudante(ctx, 520, lt, T, [[0,'idleR','smile'],[.8,'give','o'],[3,'happy','happy']], 1, {cracha:true});
  A.aprovacao(ctx, 700, 330, 470, 'Posso enviar esta resposta?', ['para: equipe de Compras', '"a 482 foi aprovada, prazo sexta"'], sp(lt,1,2.2,.55), at(lt,2.8,.2), {nao:'ajustar', sim:'enviar'});
  gente(ctx, 1380, lt, T, [[0,'idleR','think'],[2.4,'point','smile'],[3.2,'happy','happy']], -1);
  if (lt > 2.8) P.marca(ctx, 1170, 330, true, lt-2.8, 28);
}, {frase:[3.4,'ele prepara, mostra e espera:','enviar, pagar e apagar passam por você'], tag:[4,'DAR MÃOS NÃO É DAR CARTA BRANCA'], sfx:[[1,'pop'],[2.8,'click'],[2.9,'ding']]}));

/* 6 · o que ele não é */
const NAO = [['MÁGICA', ['precisa de objetivo,','acesso e limite'], C.lavSoft], ['FUNCIONÁRIO', ['não responde pelo','resultado: você responde'], C.tealSoft], ['ROBÔ DE FILME', ['não tem vontade própria:','segue o que você combinou'], C.amberSoft]];
S.push(cena(3, 'O que um agente não é', (ctx, lt, T) => {
  NAO.forEach(([t, l, cor], i) => { const x = 430 + i*375, t0 = .6 + i*.8;
    P.cai(ctx, lt, t0, x+170, 680, () => { card(ctx, x, 290, 340, 390, {seed:2060+i, r:22, fill:C.white, lw:4}); card(ctx, x+30, 316, 280, 170, {seed:2063+i, r:14, fill:cor, lw:3.2});
      const cx = x+170, cy = 402;
      if (i === 0){ strokeOpen(ctx, [[cx-50,cy+50],[cx+30,cy-24]], 1, {seed:2066, lw:9}); A.estrela(ctx, cx+44, cy-38, 24); A.estrela(ctx, cx-20, cy-40, 11, C.coral); A.estrela(ctx, cx+74, cy+10, 11, C.coral); }
      else if (i === 1){ P.pessoa(ctx, cx, lt, T, {y:cy+76, s:.46, hair:'tuft', tunic:C.lavSoft, props:{tie:true, briefcase:true}, seed:9}); }
      else { rr(ctx, cx-44, cy-44, 88, 74, 12); ctx.save(); ctx.fillStyle=C.metal; ctx.fill(); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.stroke(); ctx.fillStyle=C.coral; [-18,18].forEach(a => { ctx.beginPath(); ctx.arc(cx+a, cy-14, 9, 0, 7); ctx.fill(); ctx.stroke(); }); ctx.restore(); strokeOpen(ctx, [[cx-22,cy+14],[cx+22,cy+14]], 1, {seed:2067, lw:5}); strokeOpen(ctx, [[cx,cy-44],[cx,cy-66]], 1, {seed:2068, lw:4}); gear(ctx, cx, cy-70, 11, T, C.amber); rr(ctx, cx-30, cy+34, 60, 40, 8); ctx.save(); ctx.fillStyle=C.slate; ctx.fill(); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.stroke(); ctx.restore(); }
      text(ctx, t, cx, 540, mono(22), C.ink, 'center'); l.forEach((s, j) => cabe(ctx, s, cx, 592 + j*40, mao, 31, 310, C.ink, 'center')); }, 420);
    P.marca(ctx, x+316, 312, false, lt - t0 - .7, 24); });
}, {tag:[3.8,'É UMA FERRAMENTA QUE DECIDE PASSOS. QUEM RESPONDE É VOCÊ'], sfx:[[1,'thud'],[1.3,'click'],[1.8,'thud'],[2.1,'click'],[2.6,'thud'],[2.9,'click']]}));

S.push(Motor.resumo({ itens:[
  {t:'01 · CHAT', a:'explica como', b:'fazer'}, {t:'02 · AGENTE', a:'usa ferramentas', b:'e vai até o fim'},
  {t:'03 · CAMINHO', a:'você dá o destino,', b:'ele acha os passos'}, {t:'04 · COMANDO', a:'o que tem peso', b:'passa por você'} ],
  proxima:'O CHAT RESPONDE; O AGENTE RESOLVE' }));
Motor.aula({ cenas:S });
})();
