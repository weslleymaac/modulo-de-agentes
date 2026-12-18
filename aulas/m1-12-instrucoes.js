/* Módulo 1 · Aula 12 — Instruções: "cuida disso aí" × o manual do primeiro dia */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cartao, cabe, mao, mono, monoL, serifa, VERDE } = A;
const S = [];
S.push(Motor.capa({ l1:'Instruções:', l2a:'o', l2b:'manual', linha:'O PRIMEIRO DIA DO AGENTE  ·  BUILDERUP' }));

S.push(cena(0, 'O bilhete "cuida disso aí"', (ctx, lt, T) => {
  gente(ctx, 500, lt, T, [[0,'give','smile'],[1.6,'waveL','happy'],[3.4,'scratch','wow']], 1);
  const u = eio(at(lt,.6,.8)); withPop(ctx, 700, 500, sp(lt,.2,2.4,.5), () => { const q = ptAt(curve([600,560],[690,430],[810,540],16), u); if (u < 1) A.papel(ctx, q[0], q[1], 130, 80, -.08+u*.16, ['cuida das','solicitações'], {t:24, lh:28, fill:C.cream}); });
  ajudante(ctx, 920, lt, T, [[0,'idleR','smile'],[1.4,'scratch','think'],[2.2,'raise','happy']], 1);
  if (lt > 1.4) A.papel(ctx, 920, 350, 170, 84, -.04, ['cuida das','solicitações'], {t:27, lh:32, fill:C.cream});
  for (let i=0;i<8;i++){ const x = 1130+(i%2)*200, y = 330+Math.floor(i/2)*100; withPop(ctx, x+90, y+36, sp(lt,.5+i*.06,2.4,.5), () => { card(ctx, x, y, 180, 78, {seed:3100+i, r:10, fill:C.white, lw:3.4}); text(ctx, ['mouse','cadeira','viagem','crachá','toner','monitor','curso','café'][i], x+18, y+34, mao(28)); }); if (lt > 2.4+i*.14) P.carimbo(ctx, x+112, y+54, 'URGENTE', C.coral, lt-2.4-i*.14, -.08, 15); }
}, {frase:[4,'sem saber o que é urgente para você,','ele decidiu que tudo era'], tag:[4.6,'ELE NÃO É DISTRAÍDO: NINGUÉM EXPLICOU'], sfx:[[.2,'pop'],[.7,'whoosh'],[1.4,'tap'],[2.4,'thud'],[2.7,'thud'],[3,'thud'],[3.3,'thud'],[3.6,'fall']]}));

S.push(cena(1, 'O agente não conhece a sua área', (ctx, lt, T) => {
  gente(ctx, 560, lt, T, [[0,'idea','happy'],[3,'idleR','o']], 1); ajudante(ctx, 1330, lt, T, [[0,'idleR','smile'],[2.6,'scratch','think']], -1);
  text(ctx,'O QUE VOCÊ SABE',700,300,mono(18),C.coral,'left',at(lt,.3,.3));
  ['a Diretoria passa na frente','pedido sem centro de custo volta','o fornecedor não atende às sextas','"pra ontem" quer dizer terça'].forEach((s, i) => withPop(ctx, 880, 350+i*80, sp(lt,.5+i*.5,2.4,.5), () => { card(ctx, 690, 322+i*80, 440, 64, {seed:3110+i, r:20, fill:[C.tealSoft,C.amberSoft,C.lavSoft,C.coralSoft][i], lw:3.2}); cabe(ctx, s, 910, 364+i*80, mao, 32, 410, C.ink, 'center'); }));
  P.bolha(ctx, 1330, 340, '?', sp(lt,2.6,2.4,.5), {t:60, seed:3115, cauda:0});
}, {frase:[3.4,'isso está na sua cabeça,','não na dele'], tag:[4,'SE UM NOVATO NÃO ADIVINHA, O AGENTE TAMBÉM NÃO'], sfx:[[.5,'pop'],[1,'pop'],[1.5,'pop'],[2,'pop'],[2.6,'ding']]}));

const LN = [['QUEM É','você ajuda a equipe de Compras',C.coralSoft],['FAZ','lê o pedido, classifica e propõe resposta',C.tealSoft],['NÃO FAZ','não aprova compra nem promete prazo',C.amberSoft],['REGRA','urgente = para a operação hoje',C.lavSoft],['NA DÚVIDA','separe e pergunte à coordenação',VERDE]];
S.push(cena(2, 'O manual, linha a linha', (ctx, lt, T) => {
  ajudante(ctx, 520, lt, T, [[0,'idleR','think'],[1,'idleR','smile'],[4.6,'happy','happy']], 1, {props:{notepad:lt > 4.4}});
  withPop(ctx, 1080, 490, sp(lt,.2,2.2,.55), () => { card(ctx, 680, 264, 830, 462, {seed:3120, r:18, fill:C.white, lw:4.4}); text(ctx, 'Manual do Ajudante', 712, 316, serifa(34)); strokeOpen(ctx, [[712,334],[1100,335],[1478,334]], 1, {seed:3121, lw:3}); });
  LN.forEach(([k, s, cor], i) => { const y = 350+i*73, t0 = .8+i*.75; withPop(ctx, 1090, y+30, sp(lt,t0,2.4,.5), () => { card(ctx, 712, y, 180, 58, {seed:3122+i, r:12, fill:cor, lw:3}); cabe(ctx, k, 802, y+37, mono, 18, 160, C.ink, 'center'); cabe(ctx, s, 916, y+41, mao, 34, 560); }); });
}, {tag:[4.8,'UMA PÁGINA. CADA LINHA EVITA UM DESASTRE'], sfx:[[.2,'pop'],[.8,'scribble'],[1.55,'scribble'],[2.3,'scribble'],[3.05,'scribble'],[3.8,'scribble'],[4.6,'ding']]}));

S.push(cena(2, 'Toda regra com o seu porquê', (ctx, lt, T) => {
  [['SÓ A REGRA','"não envie depois das 18h"','e na véspera de feriado, às 15h?','ele envia: não era 18h',C.coralSoft,false],['REGRA + PORQUÊ','"não envie depois do expediente, porque o fornecedor cobra plantão"','e na véspera de feriado, às 15h?','ele confere se já fechou',VERDE,true]].forEach(([t, r, q, f, cor, ok], i) => { const x = 420+i*556, t0 = .4+i*1.9; withPop(ctx, x+265, 490, sp(lt,t0,2.3,.55), () => { card(ctx, x, 272, 530, 440, {seed:3130+i, r:22, fill:C.white, lw:4}); text(ctx, t, x+28, 318, mono(20), C.coral); card(ctx, x+24, 338, 482, 134, {seed:3132+i, r:14, fill:C.cream, lw:3}); P.wrapTexto(ctx, r, x+46, i ? 382 : 414, 440, mao(34), 40); });
    text(ctx, q, x+265, 522, mao(31), C.slate, 'center', at(lt,t0+.7,.3)); withPop(ctx, x+265, 610, sp(lt,t0+1.2,2.4,.5), () => { card(ctx, x+24, 556, 482, 116, {seed:3134+i, r:14, fill:cor, lw:3.4}); A.cabeca(ctx, x+82, 620, .62, T, 1, ok ? 'happy' : 'smile'); cabe(ctx, f, x+136, 626, mao, 34, 350); P.marca(ctx, x+498, 560, ok, lt-t0-1.5, 20); }); });
}, {tag:[4.6,'COM O PORQUÊ, ELE ACERTA O CASO QUE VOCÊ NÃO ESCREVEU'], sfx:[[.4,'pop'],[1.6,'pop'],[1.9,'click'],[2.3,'pop'],[3.5,'pop'],[3.8,'ding']]}));

S.push(cena(2, 'E quando ele não souber?', (ctx, lt, T) => {
  ajudante(ctx, 560, lt, T, [[0,'scratch','think'],[3.4,'raise','happy']], 1); P.bolha(ctx, 600, 330, 'pedido sem valor… e agora?', sp(lt,.4,2.4,.5), {t:32, seed:3140, cauda:-30});
  [['SEM A LINHA NO MANUAL','"deve ser uns R$ 500"','ele completa a lacuna com um chute',C.coralSoft,false],['COM A LINHA NO MANUAL','"faltou o valor. Você confirma?"','ele para, mostra o que falta e pergunta',VERDE,true]].forEach(([t, f, d, cor, ok], i) => { const y = 290+i*212, t0 = 1.4+i*1.4; strokeOpen(ctx, curve([670,560],[740,y+90],[820,y+90],12), at(lt,t0-.2,.35), {seed:3141+i, lw:5, color:ok ? C.green : C.coral, arrow:true}); withPop(ctx, 1170, y+92, sp(lt,t0,2.3,.55), () => { card(ctx, 840, y, 660, 186, {seed:3143+i, r:20, fill:cor, lw:4}); text(ctx, t, 870, y+44, mono(18), C.coral); cabe(ctx, f, 870, y+100, serifa, 36, 590); cabe(ctx, d, 870, y+150, mao, 33, 590); P.marca(ctx, 1486, y+14, ok, lt-t0-.4, 24); }); });
}, {tag:[4.2,'"NÃO SEI" É UMA RESPOSTA BOA. ENSINE ELE A DAR'], sfx:[[.4,'pop'],[1.4,'pop'],[1.8,'click'],[2.8,'pop'],[3.2,'ding']]}));

S.push(cena(3, 'Exemplo · um exemplo vale por dez regras', (ctx, lt, T) => {
  [['CHEGOU ASSIM','"oi, o mouse do João quebrou, dá pra ver isso hoje? obrigada!"',C.cream],['QUERO ASSIM','Item: mouse · Para: João\nUrgente: não (há reserva)\nFalta: centro de custo',VERDE]].forEach(([t, s, cor], i) => { const x = 420+i*580; withPop(ctx, x+255, 440, sp(lt,.4+i*1.2,2.3,.55), () => { card(ctx, x, 280, 510, 270, {seed:3150+i, r:20, fill:cor, lw:4}); text(ctx, t, x+28, 326, mono(19), C.coral); if (i) s.split('\n').forEach((l, j) => cabe(ctx, l, x+28, 388+j*56, mao, 37, 455)); else P.wrapTexto(ctx, s, x+28, 388, 455, mao(37), 50); }); });
  strokeOpen(ctx, [[940,414],[968,410],[992,414]], at(lt,1.2,.3), {seed:3152, lw:6, color:C.coral, arrow:true});
  ['caso comum','caso esquisito','caso em que deve perguntar'].forEach((s, i) => withPop(ctx, 600+i*370, 640, sp(lt,2.6+i*.4,2.4,.5), () => { card(ctx, 430+i*366, 602, 344, 78, {seed:3153+i, r:18, fill:[C.tealSoft,C.amberSoft,C.lavSoft][i], lw:3.4}); cabe(ctx, (i+1)+'. '+s, 602+i*366, 652, mao, 33, 320, C.ink, 'center'); }));
}, {tag:[4.2,'TRÊS EXEMPLOS BEM ESCOLHIDOS BASTAM PARA COMEÇAR'], sfx:[[.4,'pop'],[1.2,'whoosh'],[1.6,'pop'],[2.6,'tap'],[3,'tap'],[3.4,'tap']]}));

S.push(Motor.resumo({ itens:[{t:'01 · QUEM É', a:'papel e para', b:'quem trabalha'},{t:'02 · LIMITE', a:'o que faz e o', b:'que não faz'},{t:'03 · PORQUÊ', a:'regra explicada', b:'vale mais'},{t:'04 · DÚVIDA', a:'para e pergunta,', b:'não chuta'}], proxima:'CURTO, CLARO E REVISADO' }));
Motor.aula({ cenas:S });
})();
