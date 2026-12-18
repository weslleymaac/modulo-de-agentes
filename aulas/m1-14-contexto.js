/* Módulo 1 · Aula 14 — Contexto: a mesa de trabalho do agente */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cartao, cabe, mao, mono, monoL, serifa, VERDE } = A;
const S = [];
S.push(Motor.capa({ l1:'Contexto:', l2a:'a mesa do', l2b:'agente', linha:'O NECESSÁRIO, NÃO O MÁXIMO  ·  BUILDERUP' }));

S.push(cena(0, 'O agente só vê o que está na mesa', (ctx, lt, T) => {
  ajudante(ctx, 820, lt, T, [[0,'idleR','smile'],[3,'scratch','think']], 1); A.mesa(ctx, 820, 560, 630);
  [['o seu pedido',C.coralSoft],['o manual',C.amberSoft],['a ficha 482',C.tealSoft]].forEach(([s, cor], i) => P.cai(ctx, lt, .5+i*.4, 640+i*180, 622, () => A.papel(ctx, 640+i*180, 588, 164, 66, 0, s, {t:30, fill:cor}), 320));
  withPop(ctx, 1350, 500, sp(lt,1.8,2.3,.55), () => { card(ctx, 1200, 290, 310, 420, {seed:3300, r:20, fill:'#e7ddcf', lw:4}); text(ctx, 'FORA DA MESA', 1355, 334, mono(18), C.slate, 'center'); ['a reunião de ontem','o combinado no corredor','a outra conversa','o que você pensou'].forEach((s, i) => { ctx.save(); ctx.globalAlpha *= .65; card(ctx, 1222, 356+i*84, 266, 68, {seed:3301+i, r:12, fill:C.white, lw:3}); cabe(ctx, s, 1355, 400+i*84, mao, 30, 246, C.ink, 'center'); ctx.restore(); }); });
  P.bolha(ctx, 820, 330, 'que reunião?', sp(lt,3.2,2.4,.5), {t:34, seed:3306, cauda:0});
}, {tag:[4,'CONTEXTO É TUDO O QUE ELE ENXERGA NAQUELE MOMENTO'], sfx:[[.9,'thud'],[1.3,'thud'],[1.7,'thud'],[1.8,'pop'],[3.2,'pop']]}));

const PIL = [['instruções',C.amberSoft],['etiquetas das ferramentas',C.tealSoft],['a conversa até aqui',C.coralSoft],['documentos anexados',C.lavSoft],['resultados das buscas',C.cream],['a resposta que ele escreve',VERDE]];
S.push(cena(2, 'O que ocupa espaço na mesa', (ctx, lt, T) => {
  A.mesa(ctx, 800, 560, 690); let n = 0;
  PIL.forEach(([s, cor], i) => { const t0 = .5+i*.6, y = 662-i*62; if (lt > t0+.4) n++; P.cai(ctx, lt, t0, 800, y+28, () => { card(ctx, 590+(i%2)*14, y-30, 406, 56, {seed:3310+i, r:10, fill:cor, lw:3.6}); cabe(ctx, s, 800, y+8, mao, 32, 370, C.ink, 'center'); }, 260); });
  withPop(ctx, 1310, 470, sp(lt,.3,2.3,.55), () => { card(ctx, 1120, 290, 390, 380, {seed:3320, r:20, fill:C.white, lw:4}); ['espaço usado','custo da chamada','atenção por papel'].forEach((r, j) => { text(ctx, r, 1150, 346+j*112, mao(33)); A.medidor(ctx, 1150, 364+j*112, 330, j < 2 ? n/6*.9 : 1-n/6*.75, null, {cor:[C.amber,C.coral,C.teal][j], seed:3321+j}); }); });
}, {tag:[4.8,'A CADA VOLTA DO CICLO, A MESA INTEIRA É RELIDA'], sfx:PIL.map((_,i) => [.9+i*.6,'thud'])}));

S.push(cena(2, 'Token: a medida da mesa (e da conta)', (ctx, lt, T) => {
  const TK = ['Em',' que',' pé',' está',' a',' solicit','ação',' 4','82','?'], f = mao(58); let x = 450, cor = [C.tealSoft,C.amberSoft,C.lavSoft,C.coralSoft,C.cream]; const sep = eio(at(lt,1.4,.7));
  TK.forEach((s, i) => { const w = Math.max(24, tw(ctx, s.trim() || ' ', f)+18*sep+(s[0] === ' ' ? 14*(1-sep) : 0)); if (sep > 0) withPop(ctx, x+w/2, 372, Math.min(1, sep*1.2), () => card(ctx, x, 322, w, 92, {seed:3330+i, r:12, fill:cor[i%5], lw:3})); text(ctx, s.trim(), x+w/2, 386, f, C.ink, 'center', at(lt,.3+i*.06,.2)); x += w+10*sep; });
  const n = Math.round(TK.length*at(lt,1.8,1)); A.taximetro(ctx, 620, 560, String(n), T, {rot:'PEDACINHOS', cor:C.teal});
  cartao(ctx, 820, 470, 690, 210, 'O QUE ISSO MUDA PARA VOCÊ', ['o modelo lê e cobra por pedacinho de texto','texto que entra conta, texto que sai também','colar um PDF inteiro custa mais que um trecho'], sp(lt,2.8,2.3,.55), {fill:C.white, al:'left', t:34, topo:46, gap:54, lh:46});
}, {tag:[4,'CORTE ILUSTRATIVO: CADA MODELO CORTA DE UM JEITO'], sfx:[[.3,'type'],[.6,'type'],[1.4,'click'],[1.8,'tap'],[2.2,'tap'],[2.8,'pop']]}));

S.push(cena(1, 'Mesa cheia perde papel', (ctx, lt, T) => {
  ajudante(ctx, 1330, lt, T, [[0,'idleR','smile'],[2.4,'scratch','think'],[3.8,'wow','wow']], -1); A.mesa(ctx, 810, 700, 650);
  P.cai(ctx, lt, .3, 800, 640, () => A.papel(ctx, 800, 600, 250, 80, 0, 'NÃO prometer prazo', {t:30, fill:C.coral, cor:C.white}), 260);
  for (let i=0;i<26;i++){ const t0 = 1+i*.09, x = 560+((i*137)%500), y = 628-Math.floor(i/6)*42-((i*31)%20); P.cai(ctx, lt, t0, x, y+30, () => A.papel(ctx, x, y, 150, 70, ((i*53)%11-5)*.05, ['anexo','e-mail','ata','planilha','cópia'][i%5], {t:26, fill:[C.white,C.cream,C.tealSoft,C.lavSoft][i%4]}), 300); }
  P.bolha(ctx, 1300, 340, 'seu prazo é amanhã!', sp(lt,3.9,2.4,.5), {t:36, seed:3340, cauda:20, fill:C.coralSoft}); if (lt > 4.3) P.marca(ctx, 1470, 310, false, lt-4.3, 24);
}, {frase:[4.6,'a regra estava lá, embaixo de 26 papéis:','ele prometeu o prazo que não podia'], tag:[5.2,'MAIS CONTEXTO NÃO É MAIS ACERTO'], sfx:[[.7,'thud'],[1.4,'fall'],[2,'fall'],[2.6,'fall'],[3.2,'fall'],[3.9,'pop'],[4.3,'thud']]}));

S.push(cena(2, 'Trazer na hora certa, e não tudo de uma vez', (ctx, lt, T) => {
  A.arquivo(ctx, 1400, GY, clamp(at(lt,2,.3)-at(lt,3,.3)), {g:1}); A.mesa(ctx, 690, 440, 630);
  [['pedido',C.coralSoft],['manual',C.amberSoft]].forEach(([s, cor], i) => A.papel(ctx, 560+i*130, 590, 120, 62, 0, s, {t:28, fill:cor}));
  const x = ajudante(ctx, 980, lt, T, [[0,'idleR','think'],[2,'raise','o'],[3,'carry','smile'],[4.4,'happy','happy']], 1, {rota:[[1,980],[1.9,1240],[3,1240],[4,960]]});
  if (lt > 2.6) A.papel(ctx, lt < 4.1 ? x+(lt > 3 ? -56 : 60) : 820, lt < 4.1 ? 580 : 590, 120, 62, 0, 'regra 7', {t:28, fill:VERDE});
  P.bolha(ctx, 980, 330, 'preciso só da regra 7', sp(lt,.5,2.4,.5)*(1-at(lt,1.1,.2)), {t:33, seed:3350, cauda:0});
}, {frase:[4.4,'a política tem 40 páginas;','este pedido precisa de uma'], tag:[5,'DÊ A CHAVE DO ARQUIVO, NÃO O ARQUIVO INTEIRO'], sfx:[[.5,'pop'],[1.2,'passo'],[1.6,'passo'],[2,'click'],[2.6,'pop'],[3.2,'passo'],[3.6,'passo'],[4.1,'thud'],[4.4,'ding']]}));

S.push(cena(3, 'Exemplo · resumir e guardar', (ctx, lt, T) => {
  withPop(ctx, 620, 490, sp(lt,.2,2.3,.55), () => { card(ctx, 430, 270, 390, 440, {seed:3360, r:18, fill:C.white, lw:4}); text(ctx, 'conversa de 60 mensagens', 625, 312, mono(16), C.coral, 'center'); ctx.save(); ctx.beginPath(); ctx.rect(440,326,370,372); ctx.clip(); for (let i=0;i<14;i++){ const y = 340+((i*62-lt*46)%868+868)%868, m = i%2; rr(ctx, m ? 560 : 452, y, [200,160,232,180][i%4], 44, 12); ctx.fillStyle = m ? C.coralSoft : VERDE; ctx.fill(); ctx.lineWidth=2.6; ctx.strokeStyle=C.ink; ctx.stroke(); } ctx.restore(); });
  strokeOpen(ctx, [[840,490],[880,486],[920,490]], at(lt,1.5,.3), {seed:3361, lw:6, color:C.coral, arrow:true});
  withPop(ctx, 1220, 490, sp(lt,1.8,2.3,.55), () => { card(ctx, 940, 270, 560, 440, {seed:3362, r:18, fill:C.lavSoft, lw:4.4}); for (let i=0;i<7;i++){ ctx.save(); ctx.beginPath(); ctx.arc(940, 312+i*60, 9, 0, 7); ctx.fillStyle=C.white; ctx.fill(); ctx.lineWidth=3.4; ctx.strokeStyle=C.ink; ctx.stroke(); ctx.restore(); } text(ctx, 'RESUMO DE PASSAGEM', 980, 322, mono(19), C.coral); });
  [['decidido','trocar 12 cadeiras'],['regra','nada acima de R$ 5 mil'],['falta','centro de custo'],['próximo passo','cobrar o Marketing']].forEach(([k, s], i) => { const a = at(lt,2.3+i*.5,.3); text(ctx, k, 980, 388+i*86, mono(17), C.slate, 'left', a); cabe(ctx, s, 980, 428+i*86, mao, 38, 480, C.ink, 'left', a); });
}, {tag:[4.8,'NOVA CONVERSA, MESA LIMPA, NADA IMPORTANTE PERDIDO'], sfx:[[.2,'pop'],[1.5,'whoosh'],[1.8,'pop'],[2.3,'scribble'],[2.8,'scribble'],[3.3,'scribble'],[3.8,'scribble']]}));

S.push(Motor.resumo({ itens:[{t:'01 · MESA', a:'ele só vê o', b:'que está nela'},{t:'02 · TOKEN', a:'mede o espaço', b:'e a conta'},{t:'03 · NA HORA', a:'traga o trecho,', b:'não o arquivo'},{t:'04 · RESUMO', a:'guarde o que', b:'importa e siga'}], proxima:'CONTEXTO BOM É O NECESSÁRIO' }));
Motor.aula({ cenas:S });
})();
