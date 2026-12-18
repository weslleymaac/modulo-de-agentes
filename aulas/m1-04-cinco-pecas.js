/* Módulo 1 · Aula 04 — As cinco peças de um agente: cérebro, manual, mãos, caderninho e crachá */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cartao, cabe, mao, mono, monoL, serifa, VERDE } = A;
const S = [];

S.push(Motor.capa({ l1:'As cinco peças', l2a:'de um', l2b:'agente', linha:'CÉREBRO · MANUAL · MÃOS · CADERNINHO · CRACHÁ' }));

S.push(cena(0, 'O primeiro dia de um funcionário', (ctx, lt, T) => {
  A.mesa(ctx, 1080, 760, 610);
  P.pessoa(ctx, 560, lt, T, {chave:[[0,'idleR','smile'],[1,'wow','wow'],[4.2,'happy','happy']], hair:'tuft', tunic:C.lavSoft, seed:9, s:1});
  [[1,'manual'],[2,'ferramentas'],[3,'caderno'],[4,'crachá']].forEach(([i, n], j) => { const x = 800+j*185; P.cai(ctx, lt, .8+j*.6, x, 608, () => A.peca(ctx, i, x, i === 4 ? 532 : 546, 1, T), 420); text(ctx, n, x, 680, mao(31), C.ink, 'center', at(lt,1.3+j*.6,.3)); });
  P.bolha(ctx, 600, 330, 'a cabeça ele já traz', sp(lt,.3,2.4,.5), {t:30, seed:2301, cauda:-40});
}, {frase:[3.6,'ninguém começa só com a própria cabeça:','com o agente é igual'], sfx:[[.3,'pop'],[1.2,'thud'],[1.8,'thud'],[2.4,'thud'],[3,'thud']]}));

S.push(cena(0, 'Cinco peças, sempre as mesmas', (ctx, lt, T) => {
  ajudante(ctx, 960, lt, T, [[0,'idleR','smile'],[3.6,'happy','happy']], 1, {s:1.18, cracha:lt > 3.2, props:{notepad:lt > 2.6}});
  const L = [[600,330,920,440],[600,490,900,560],[600,650,900,600],[1330,390,1020,560],[1330,580,980,590]];
  A.PECAS.forEach(([n, d], i) => { const [x,y,ax,ay] = L[i], t0 = .5+i*.6, e = i < 3;
    withPop(ctx, x, y, sp(lt,t0,2.4,.5), () => { card(ctx, x-160, y-66, 320, 132, {seed:2310+i, r:20, fill:A.CORP[i], lw:4}); A.peca(ctx, i, x-100, y, .82, T); text(ctx, n, x+46, y-4, mono(20), C.ink, 'center'); text(ctx, d, x+46, y+34, mao(28), C.ink, 'center'); });
    strokeOpen(ctx, curve([e ? x+166 : x-166, y],[e ? x+230 : x-230, y-14],[ax,ay],12), at(lt,t0+.3,.3), {seed:2315+i, lw:3.4, color:C.coral, dash:[10,9]}); });
}, {tag:[4,'CLAUDE, CHATGPT, GROK BOT, MUSE: POR BAIXO, O MESMO DESENHO'], sfx:[[.5,'pop'],[1.1,'pop'],[1.7,'pop'],[2.3,'pop'],[2.9,'pop'],[3.6,'ding']]}));

S.push(cena(1, 'O cérebro é o modelo', (ctx, lt, T) => {
  const tr = lt > 2.6; A.mesa(ctx, 780, 620, 630);
  [['RÁPIDO','barato, tarefas curtas',C.tealSoft,560],['EQUILIBRADO','o ponto de partida',C.amberSoft,780],['PROFUNDO','mais caro, casos difíceis',C.lavSoft,1000]].forEach(([n,d,cor,x],i) => { P.cai(ctx, lt, .4+i*.4, x, 630, () => { A.cabeca(ctx, x, 572, [.8,1,1.2][i], T, 0, tr && i === 1 ? 'happy' : 'smile'); }, 380); withPop(ctx, x, 420, sp(lt,.9+i*.4,2.4,.5), () => { card(ctx, x-102, 372, 204, 76, {seed:2320+i, r:14, fill:cor, lw:3.2}); text(ctx, n, x, 404, mono(17), C.ink, 'center'); cabe(ctx, d, x, 434, mao, 24, 190, C.ink, 'center'); }); });
  cartao(ctx, 1170, 350, 350, 250, 'TROCAR O CÉREBRO', ['é a peça mais simples','de trocar, e raramente','é a culpada pelo erro'], sp(lt,2.4,2.3,.55), {fill:C.white, t:32, lh:44, topo:48, gap:56});
}, {frase:[3,'o cérebro entende e decide,','mas não conhece a sua empresa'], tag:[3.8,'COMECE PELO MEIO. SUBA SE A PROVA PEDIR'], sfx:[[.8,'thud'],[1.2,'thud'],[1.6,'thud'],[2.4,'pop']]}));

/* peça retirada → desastre */
const DES = [['MANUAL','marca tudo como urgente',1],['MÃOS','explica, mas não faz',2],['CADERNINHO','pergunta tudo de novo',3],['CRACHÁ','mexe onde não devia',4]];
S.push(cena(2, 'Tire uma peça e veja o desastre', (ctx, lt, T) => {
  DES.forEach(([n, d, i], j) => { const x = 410+(j%2)*560, y = 264+Math.floor(j/2)*246, t0 = .5+j*.9;
    withPop(ctx, x+265, y+112, sp(lt,t0,2.3,.55), () => { card(ctx, x, y, 530, 226, {seed:2330+j, r:20, fill:C.white, lw:4});
      text(ctx, 'SEM '+n, x+250, y+50, mono(20), C.coral); cabe(ctx, d, x+250, y+92, mao, 32, 262);
      A.peca(ctx, i, x+470, y+162, .62, T); strokeOpen(ctx, [[x+432,y+200],[x+508,y+124]], 1, {seed:2334+j, lw:6, color:C.coral});
      ctx.save(); rr(ctx, x+16, y+16, 214, 194, 14); ctx.fillStyle=[C.coralSoft,C.lavSoft,C.amberSoft,C.tealSoft][j]; ctx.fill(); ctx.clip();
      const cx = x+110, b = y+206;
      ajudante(ctx, cx, lt, T, [[0, ['happy','idleR','scratch','raise'][j], ['happy','o','think','o'][j]]], 1, {s:j === 1 || j === 2 ? .41 : .56, y:b, cracha:j !== 3, props:{notepad:j === 0}});
      if (j === 0) [[-70,-130,-.2],[62,-150,.2],[74,-80,-.1],[-72,-60,.15]].forEach(([a,c,r],k) => A.papel(ctx, cx+a+6, b+c, 62, 26, r+Math.sin(T*5+k)*.05, 'urgente', {t:19, fill:C.coral, cor:C.white}));
      else if (j === 1) P.bolha(ctx, cx+14, y+20, 'você clica em…', 1, {t:21, cauda:-10, seed:2340});
      else if (j === 2) P.bolha(ctx, cx+14, y+20, 'quem é você?', 1, {t:21, cauda:-10, seed:2341});
      else { const ab = (Math.sin(T*2)+1)/2; P.porta(ctx, cx+36, y+60, 62, 148, .25+ab*.6, 2342); text(ctx, 'COFRE', cx+67, y+48, mono(14), C.ink, 'center'); }
      ctx.restore(); }); });
}, {tag:[4.4,'AGENTE RUIM QUASE NUNCA É CÉREBRO RUIM'], sfx:[[.5,'pop'],[.8,'fall'],[1.4,'pop'],[2.3,'pop'],[3.2,'pop'],[3.6,'thud']], poses:[[0,'point','o'],[1,'wow','wow'],[4.4,'idle','smile']]}));

S.push(cena(3, 'Exemplo · deu errado? ache a peça', (ctx, lt, T) => {
  A.tabela(ctx, lt, .4, 420, 268, [560, 520], ['O QUE ACONTECEU','ONDE MEXER'], [
    ['Não seguiu a regra da área','no manual: a regra está escrita?'], ['Disse que não consegue','nas mãos: falta ferramenta ou acesso'], ['Esqueceu a sua preferência','no caderninho: ele anotou?'], ['Fez algo que não podia','no crachá: o limite está largo'], ['Entendeu tudo errado','no manual primeiro; no cérebro, por último'] ], {rh:78, t:30, t0:18, passo:.6, cores:[C.coralSoft, C.tealSoft]});
}, {tag:[4.2,'CONSERTE A PEÇA CERTA ANTES DE TROCAR O MODELO'], sfx:[[.4,'pop'],[.8,'tap'],[1.4,'tap'],[2,'tap'],[2.6,'tap'],[3.2,'tap']]}));

S.push(Motor.resumo({ itens:[
  {t:'01 · CÉREBRO', a:'entende e', b:'decide'}, {t:'02 · MANUAL + MÃOS', a:'sabe o que fazer', b:'e consegue fazer'},
  {t:'03 · CADERNINHO', a:'lembra do que', b:'combinou'}, {t:'04 · CRACHÁ', a:'só entra onde', b:'pode'} ],
  proxima:'AGENTE RUIM É PEÇA FALTANDO' }));
Motor.aula({ cenas:S });
})();
