/* Módulo 1 · Aula 13 — Ferramentas: as mãos do agente e as etiquetas */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cartao, cabe, mao, mono, monoL, serifa, VERDE } = A;
const S = [];
S.push(Motor.capa({ l1:'Ferramentas:', l2a:'as', l2b:'mãos', linha:'A ETIQUETA É MEIO CAMINHO  ·  BUILDERUP' }));

S.push(cena(0, 'Trinta ferramentas sem nome', (ctx, lt, T) => {
  const arr = lt > 3.4; ajudante(ctx, 540, lt, T, [[0,'idleR','smile'],[1,'scratch','think'],[2,'wow','wow'],[3.6,'idleR','smile'],[5,'happy','happy']], 1);
  withPop(ctx, 1100, 500, sp(lt,.2,2.2,.55), () => card(ctx, 710, 280, 790, 430, {seed:3200, r:20, fill:arr ? '#fbf8f2' : '#e7ddcf', lw:4.6}));
  if (!arr) for (let i=0;i<30;i++){ const x = 770+(i%10)*74, y = 350+Math.floor(i/10)*140; withPop(ctx, x, y, sp(lt,.4+i*.03,2.4,.5), () => { ctx.save(); ctx.translate(x,y); ctx.rotate(((i*47)%13-6)*.12); ctx.scale(.42,.42); A.maos ? A.maos(ctx,0,0,1) : gear(ctx,0,0,40,0,C.metal); ctx.restore(); text(ctx,'?',x+18,y+52,mao(30),C.coral,'center'); }); }
  else [['buscar solicitação','quando perguntarem o status',C.tealSoft],['ler política','quando houver dúvida de regra',C.amberSoft],['criar rascunho','quando for responder alguém',C.lavSoft],['avisar pessoa','quando precisar de um sim',C.coralSoft]].forEach(([n, d, cor], i) => { const x = 734+(i%2)*378, y = 306+Math.floor(i/2)*196; withPop(ctx, x+182, y+90, sp(lt,3.5+i*.25,2.4,.5), () => { card(ctx, x, y, 364, 180, {seed:3205+i, r:16, fill:cor, lw:lt > 5 && i === 0 ? 6.5 : 3.6}); cabe(ctx, n, x+26, y+70, serifa, 35, 310); P.wrapTexto(ctx, d, x+26, y+116, 310, mao(31), 36); }); });
  P.bolha(ctx, 560, 330, arr ? 'essa aqui!' : 'qual delas?', arr ? sp(lt,5,2.4,.5) : sp(lt,1.4,2.4,.5), {t:34, seed:3210, cauda:-20});
}, {tag:[5.4,'ELE ESCOLHE PELA ETIQUETA, NÃO PELO DESENHO'], sfx:[[.4,'fall'],[1.4,'pop'],[2,'thud'],[3.4,'whoosh'],[3.6,'pop'],[4,'pop'],[4.4,'pop'],[5,'ding']]}));

S.push(cena(1, 'Uma boa etiqueta responde quatro perguntas', (ctx, lt, T) => {
  withPop(ctx, 960, 490, sp(lt,.2,2.2,.55), () => { card(ctx, 560, 268, 830, 450, {seed:3220, r:26, fill:C.cream, lw:4.6}); ctx.save(); ctx.beginPath(); ctx.arc(612, 320, 17, 0, 7); ctx.fillStyle='#f6ece2'; ctx.fill(); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.stroke(); ctx.restore(); strokeOpen(ctx, curve([612,320],[530,300],[470,360],14), 1, {seed:3221, lw:4.4, color:C.coral}); text(ctx, 'buscar_solicitacao', 660, 332, mono(32)); });
  [['O QUE FAZ','traz a situação de uma solicitação'],['QUANDO USAR','quando perguntarem status ou prazo'],['QUANDO NÃO','para dúvida de regra: use a política'],['PRECISA DE','o número da solicitação']].forEach(([k, s], i) => { const y = 366+i*84; withPop(ctx, 975, y+34, sp(lt,.8+i*.8,2.4,.5), () => { card(ctx, 596, y, 760, 72, {seed:3222+i, r:14, fill:C.white, lw:3}); text(ctx, k, 622, y+44, mono(18), C.coral); cabe(ctx, s, 820, y+47, mao, 35, 515); }); });
}, {tag:[4.2,'"COISA DE CONSULTAR" NÃO É ETIQUETA'], sfx:[[.2,'pop'],[.8,'scribble'],[1.6,'scribble'],[2.4,'scribble'],[3.2,'scribble']]}));

S.push(cena(2, 'O que entra e o que sai', (ctx, lt, T) => {
  P.esteira(ctx, 420, 1510, 640, T, lt > 1 ? 70 : 0); const u = eio(at(lt,1,1.1)), v = eio(at(lt,2.8,1));
  if (u < 1) A.papel(ctx, lerp(480, 900, u), 590, 150, 84, 0, 'nº 482', {mono:true, t:28, fill:C.cream});
  P.cai(ctx, lt, .2, 960, 640, () => { card(ctx, 800, 350, 320, 290, {seed:3230, r:20, fill:C.tealSoft, lw:4.6}); text(ctx, 'buscar', 960, 400, mono(21), C.ink, 'center'); text(ctx, 'solicitação', 960, 428, mono(21), C.ink, 'center'); gear(ctx, 920, 520, 44, lt > 1.8 && lt < 3 ? T*4 : 0, C.amber); gear(ctx, 998, 560, 32, lt > 1.8 && lt < 3 ? -T*5 : 0, C.coral); }, 380);
  if (lt > 2.8) withPop(ctx, 0, 0, 1, () => { const x = lerp(1090, 1180, v); ctx.save(); ctx.globalAlpha = at(lt,2.8,.2); card(ctx, x, 420, 320, 210, {seed:3232, r:14, fill:VERDE, lw:4}); [['situação','aprovada'],['prazo','sexta'],['com quem','Compras']].forEach(([a, b], i) => { text(ctx, a, x+24, 474+i*56, mono(17), C.slate); text(ctx, b, x+296, 476+i*56, mao(34), C.ink, 'right'); }); ctx.restore(); });
  text(ctx,'ENTRA',480,500,mono(19),C.coral,'center',at(lt,.6,.3)); text(ctx,'nº 482',480,548,mao(36),C.ink,'center',at(lt,2.2,.3)); text(ctx,'SAI',1340,396,mono(19),C.coral,'center',at(lt,3.2,.3));
}, {frase:[4,'peça pouco na entrada','e devolva só o que ajuda a decidir'], tag:[4.6,'FERRAMENTA É UMA AÇÃO COM NOME, ENTRADA E SAÍDA'], sfx:[[.5,'thud'],[1,'whoosh'],[2,'click'],[2.8,'pop'],[3.6,'ding']]}));

S.push(cena(2, 'O modelo pede; o sistema executa', (ctx, lt, T) => {
  ajudante(ctx, 530, lt, T, [[0,'idleR','think'],[.8,'give','o'],[2,'idleR','smile'],[4.6,'happy','happy']], 1);
  P.cai(ctx, lt, .2, 960, GY, () => { card(ctx, 820, 400, 280, 360, {seed:3240, r:18, fill:C.lavSoft, lw:4.6}); text(ctx, 'SISTEMA', 960, 452, mono(24), C.ink, 'center'); card(ctx, 850, 480, 220, 90, {seed:3241, r:10, fill:C.white, lw:3.4}); ['pode ler?','número existe?'].forEach((s, i) => { text(ctx, s, 868, 516+i*36, mao(28)); if (lt > 2+i*.4) text(ctx, '✓', 1046, 516+i*36, mono(22), C.green, 'center'); }); gear(ctx, 960, 660, 46, lt > 1.8 && lt < 4 ? T*3 : 0, C.amber); }, 360);
  A.arquivo(ctx, 1380, GY, clamp(at(lt,3,.3)-at(lt,3.9,.3)), {g:0});
  const voa = (t0, a, b, h, s, cor) => { const u = at(lt,t0,.8); if (u > 0 && u < 1){ const q = ptAt(curve(a, [(a[0]+b[0])/2, h], b, 16), eio(u)); A.papel(ctx, q[0], q[1], 132, 70, (u-.5)*.2, s, {t:26, fill:cor}); } };
  voa(1, [620,540], [850,520], 400, 'buscar 482', C.cream); voa(2.9, [1070,540], [1290,540], 440, 'ler 482', C.cream); voa(3.4, [1290,600], [1070,600], 480, 'aprovada', VERDE); voa(4.1, [850,600], [620,600], 480, 'aprovada', VERDE);
}, {frase:[4.9,'o agente escreve o bilhete;','quem abre a gaveta é o sistema, com as suas regras'], tag:[5.5,'É AÍ QUE O LIMITE VIRA REGRA DE VERDADE'], sfx:[[.5,'thud'],[1,'whoosh'],[2,'click'],[2.4,'click'],[2.9,'whoosh'],[3.4,'whoosh'],[4.1,'whoosh'],[4.8,'ding']]}));

S.push(cena(2, 'Ler é diferente de mexer', (ctx, lt, T) => {
  [['LER','errou? nada mudou',[ 'buscar solicitação','consultar agenda','ler política'],VERDE,'pode ir sozinho',C.green],['MEXER','errou? alguém sente',['enviar e-mail','alterar cadastro','apagar arquivo'],C.coralSoft,'só com o seu sim',C.coral]].forEach(([t, d, L, cor, r, cc], i) => { const x = 430+i*550, t0 = .4+i*1.5; withPop(ctx, x+255, 490, sp(lt,t0,2.3,.55), () => { card(ctx, x, 270, 510, 440, {seed:3250+i, r:22, fill:C.white, lw:4}); card(ctx, x+20, 290, 470, 84, {seed:3252+i, r:14, fill:cor, lw:3.4}); text(ctx, t, x+46, 342, mono(26)); text(ctx, d, x+466, 343, mao(32), C.ink, 'right'); }); L.forEach((s, j) => withPop(ctx, x+255, 420+j*66, sp(lt,t0+.4+j*.25,2.4,.5), () => { card(ctx, x+30, 392+j*68, 450, 56, {seed:3254+i*3+j, r:12, fill:'#fbf8f2', lw:3}); text(ctx, s, x+54, 430+j*68, mao(33)); })); if (lt > t0+1.2) P.carimbo(ctx, x+255, 650, r.toUpperCase(), cc, lt-t0-1.2, -.04, 23); });
}, {tag:[4,'COMECE SÓ COM FERRAMENTAS DE LEITURA'], sfx:[[.4,'pop'],[.8,'tap'],[1.1,'tap'],[1.6,'thud'],[1.9,'pop'],[2.3,'tap'],[2.6,'tap'],[3.1,'thud']]}));

S.push(cena(3, 'Exemplo · arrumando a caixa', (ctx, lt, T) => {
  A.tabela(ctx, lt, .4, 420, 280, [360, 360, 360], ['ANTES','O PROBLEMA','DEPOIS'], [['consultar','consultar o quê?','buscar solicitação'],['gerenciar e-mail','lê e envia na mesma mão','ler e-mail · criar rascunho'],['buscar / procurar','duas iguais: ele hesita','uma só: buscar solicitação'],['30 ferramentas','etiqueta demais para ler','4 que este trabalho usa']], {rh:92, t:32, t0:19, passo:.7, cores:[C.coralSoft, C.cream, C.tealSoft]});
}, {tag:[4,'POUCAS, SEPARADAS E COM ETIQUETA CLARA'], sfx:[[.4,'pop'],[.8,'tap'],[1.5,'tap'],[2.2,'tap'],[2.9,'tap']]}));

S.push(Motor.resumo({ itens:[{t:'01 · ETIQUETA', a:'o que faz e', b:'quando usar'},{t:'02 · ENTRA E SAI', a:'pede pouco,', b:'devolve o útil'},{t:'03 · QUEM FAZ', a:'modelo pede,', b:'sistema executa'},{t:'04 · LER × MEXER', a:'mexer pede', b:'o seu sim'}], proxima:'O AGENTE É TÃO BOM QUANTO AS ETIQUETAS' }));
Motor.aula({ cenas:S });
})();
