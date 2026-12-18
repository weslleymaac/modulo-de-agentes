/* Módulo 1 · Aula 06 — O agente proativo: quando ele dá o primeiro passo */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cartao, cabe, mao, mono, monoL, serifa, VERDE } = A;
const S = [];

S.push(Motor.capa({ l1:'O agente', l2a:'que é', l2b:'proativo', linha:'QUANDO ELE DÁ O PRIMEIRO PASSO  ·  BUILDERUP' }));

S.push(cena(0, 'Esperar o pedido × dar o primeiro passo', (ctx, lt, T) => {
  strokeOpen(ctx, [[950,290],[952,520],[950,740]], at(lt,.2,.4), {seed:2501, lw:3, dash:[4,14]});
  text(ctx,'ESPERA',680,310,mono(22),C.slate,'center',at(lt,.4,.3)); text(ctx,'PROATIVO',1240,310,mono(22),C.green,'center',at(lt,.4,.3));
  ajudante(ctx, 680, lt, T, [[0,'idleR','smile'],[2.4,'idleR','think']], 1);
  P.bolha(ctx, 700, 350, '…', sp(lt,1.2,2.4,.5), {t:44, seed:2502, cauda:-6}); A.calendario(ctx, 500, 420, .9, 'SEGUNDA', lt > 1.2 ? 10 : 9);
  A.calendario(ctx, 1060, 420, .9, 'SEGUNDA', lt > 1.2 ? 10 : 9, {cor:C.teal}); A.mesa(ctx, 1440, 190, 620);
  const x = ajudante(ctx, 1150, lt, T, [[0,'idleR','smile'],[1.4,'idea','o'],[2.2,'carry','happy'],[3.6,'happy','happy']], 1, {rota:[[2.2,1150],[3.3,1290]]});
  if (lt > 2) withPop(ctx, lt < 3.4 ? x+62 : 1440, lt < 3.4 ? 590 : 566, sp(lt,2,2.4,.5), () => A.pasta(ctx, lt < 3.4 ? x+62 : 1440, lt < 3.4 ? 590 : 566, .78, 'reunião'));
}, {frase:[3.8,'"sua reunião é às 10h: já separei','o último combinado e as pendências"'], tag:[4.6,'PROATIVO É QUEM COMEÇA'], sfx:[[.2,'scribble'],[1.2,'tap'],[1.4,'ding'],[2,'pop'],[2.5,'passo'],[2.8,'passo'],[3.1,'passo'],[3.4,'thud']]}));

S.push(cena(0, 'Duas perguntas diferentes', (ctx, lt, T) => {
  const x0=640, y0=700, c=400, h=200;
  text(ctx,'ele espera você',x0+c/2,y0+42,mao(31),C.ink,'center',at(lt,.5,.3)); text(ctx,'ele começa',x0+c*1.5,y0+42,mao(31),C.ink,'center',at(lt,.5,.3));
  text(ctx,'age sozinho',x0-20,y0-h*1.5+8,mao(31),C.ink,'right',at(lt,.7,.3)); text(ctx,'pede o seu sim',x0-20,y0-h*.5+8,mao(31),C.ink,'right',at(lt,.7,.3));
  [[0,1,'você manda e ele vai até o fim',C.lavSoft,1],[1,1,'começa e termina sozinho',C.coralSoft,1.6],[0,0,'você pede, ele prepara',C.tealSoft,2.2],[1,0,'começa, prepara e pergunta',VERDE,2.8]].forEach(([a,b,s,cor,t0],i) => withPop(ctx, x0+c*(a+.5), y0-h*(b+.5), sp(lt,t0,2.4,.55), () => { const d = i === 3; card(ctx, x0+c*a+6, y0-h*(b+1)+6, c-12, h-12, {seed:2510+i, r:18, fill:cor, lw:d && lt > 3.6 ? 7 : 3.6, color:d && lt > 3.6 ? C.green : C.ink}); P.wrapTexto(ctx, s, x0+c*a+34, y0-h*(b+1)+80, 230, mao(34), 42); A.cabeca(ctx, x0+c*(a+1)-66, y0-h*(b+.5)+10, .72, T, -1, ['smile','wow','smile','happy'][i]); }));
  if (lt > 3.6) P.carimbo(ctx, x0+c*1.5-20, y0-26, 'COMECE AQUI', C.green, lt-3.6, -.05, 20);
}, {frase:[4,'proatividade: quem dá o primeiro passo?','autonomia: até onde ele vai sem perguntar?'], sfx:[[1,'pop'],[1.6,'pop'],[2.2,'pop'],[2.8,'pop'],[3.6,'thud']]}));

S.push(cena(2, 'O que acorda um agente', (ctx, lt, T) => {
  const ac = lt < 1.4 ? -1 : lt < 2.6 ? 0 : lt < 3.8 ? 1 : 2, acorda = lt > 1.4;
  [['UM HORÁRIO','todo dia útil, às 7h'],['UM ACONTECIMENTO','chegou um e-mail'],['UM OBJETIVO','"nada pode vencer sem aviso"']].forEach(([n,s],i) => { const x = 590+i*350, on = ac === i; withPop(ctx, x, 400, sp(lt,.3+i*.2,2.4,.5), () => { card(ctx, x-160, 282, 320, 250, {seed:2520+i, r:20, fill:on ? [C.amberSoft,C.lavSoft,C.tealSoft][i] : C.white, lw:on ? 5.4 : 3.6}); const k = on ? Math.sin(T*26)*.12 : 0; if (i === 0) P.relogio(ctx, x, 364, 52, T, on ? 2 : .3); else if (i === 1){ ctx.save(); ctx.translate(x,364); ctx.rotate(k); P.envelope(ctx, -58, -38, 116, 78, {seed:2523}); ctx.restore(); } else { ctx.save(); [50,33,15].forEach((r,j) => { ctx.beginPath(); ctx.arc(x,364,r,0,7); ctx.fillStyle=j%2 ? C.white : C.coral; ctx.fill(); ctx.lineWidth=3.4; ctx.strokeStyle=C.ink; ctx.stroke(); }); ctx.restore(); } text(ctx, n, x, 458, mono(18), C.ink, 'center'); cabe(ctx, s, x, 504, mao, 29, 290, C.ink, 'center'); }); if (on) strokeOpen(ctx, curve([x,540],[lerp(x,940,.5),570],[940,590],10), at(lt,1.4+i*1.2,.3), {seed:2526+i, lw:5, color:C.amber, arrow:true}); });
  ajudante(ctx, 940, lt, T, [[0,'idleR','think'],[1.5,'wow','wow'],[2.2,'happy','happy']], 1, {s:.52});
  if (!acorda) for (let k=0;k<3;k++){ const f = (T*.5+k/3)%1; text(ctx, 'z', 985+f*40, 610-f*60, mao(26+f*18), C.slate, 'left', 1-f); }
}, {tag:[4.8,'NINGUÉM PRECISA ABRIR O CHAT PARA ELE TRABALHAR'], sfx:[[.3,'pop'],[.5,'pop'],[.7,'pop'],[1.4,'ding'],[2.6,'ding'],[3.8,'ding']]}));

/* um dia com ele */
const DIA = [['7h','Contrato vence em 30 dias','deixa a renovação rascunhada','você decide se renova'],['9h','Reunião às 10h','junta combinados e arquivos','você lê antes de entrar'],['14h','Cliente sem resposta desde ontem','escreve uma resposta','você ajusta e envia'],['17h','Solicitação parada há 3 dias','descobre com quem está','você aprova o lembrete']];
function linhaDoTempo(L, t0){ return (ctx, lt, T) => {
  strokeOpen(ctx, [[470,290],[471,500],[470,725]], at(lt,.2,.6), {seed:2530, lw:5});
  text(ctx,'o que ele percebe',560,262,mono(16),C.coral,'left',at(lt,.4,.3)); text(ctx,'o que faz sozinho',900,262,mono(16),C.coral,'left',at(lt,.4,.3)); text(ctx,'onde você entra',1240,262,mono(16),C.coral,'left',at(lt,.4,.3));
  L.forEach(([h,a,b,c],i) => { const y = 284+i*116, k = sp(lt,t0+i*.9,2.4,.55); withPop(ctx, 470, y+48, k, () => { ctx.save(); ctx.beginPath(); ctx.arc(470,y+48,34,0,7); ctx.fillStyle=[C.amberSoft,C.tealSoft,C.lavSoft,C.coralSoft][i]; ctx.fill(); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.stroke(); ctx.restore(); cabe(ctx, h, 470, y+55, mono, 19, 56, C.ink, 'center'); });
    [[a,540,330,C.white],[b,880,330,VERDE],[c,1220,300,C.cream]].forEach(([s,x,w,cor],j) => withPop(ctx, x+w/2, y+48, sp(lt,t0+i*.9+.15+j*.2,2.4,.55), () => { card(ctx, x, y, w, 98, {seed:2531+i*3+j, r:16, fill:cor, lw:3.2}); P.wrapTexto(ctx, s, x+20, tw(ctx,s,mao(29)) > w-36 ? y+42 : y+58, w-36, mao(29), 33); })); });
}; }
S.push(cena(3, 'Um dia com um agente proativo', linhaDoTempo(DIA, .6), {tag:[4.8,'ELE COMEÇA. VOCÊ DECIDE'], sfx:[[.2,'scribble'],[.6,'pop'],[1.5,'pop'],[2.4,'pop'],[3.3,'pop']]}));
const MAIS = [['seg','Dados do relatório chegaram','monta e aponta o que fugiu do padrão','você confere e explica'],['ter','Duas reuniões no mesmo horário','procura opções de troca','você escolhe o horário'],['qui','O voo mudou de horário','mostra o que mais precisa mudar','você confirma as mudanças'],['dia 9','A conta de casa vence amanhã','lembra e deixa o boleto à mão','você faz o pagamento']];
S.push(cena(3, 'E no resto da semana', linhaDoTempo(MAIS, .5), {tag:[4.6,'EM NENHUMA ELE ENVIA, PAGA OU DECIDE SOZINHO'], sfx:[[.5,'pop'],[1.4,'pop'],[2.3,'pop'],[3.2,'pop']]}));

S.push(cena(2, 'Proativo demais vira barulho', (ctx, lt, T) => {
  const calma = lt > 4.2, AV = ['chegou um e-mail','outro e-mail','a reunião é em 3 dias','alguém curtiu','faltam 29 dias','mais um e-mail','o arquivo foi aberto','bom dia!','faltam 28 dias'];
  gente(ctx, 960, lt, T, [[0,'idleR','smile'],[1.6,'wow','o'],[2.6,'scratch','wow'],[4.4,'happy','happy']], 1);
  AV.forEach((s,i) => { const a = -Math.PI*1.04+i*(Math.PI*1.08/8), x = 960+Math.cos(a)*(430+(i%2)*40), y = 590+Math.sin(a)*(270+(i%2)*10)*.98, k = sp(lt,.5+i*.28,2.6,.4)*(calma ? 1-at(lt,4.2+i*.03,.25) : 1); withPop(ctx, x, y, k, () => { ctx.save(); ctx.translate(x,y); ctx.rotate(Math.sin(T*16+i)*.03); const w = tw(ctx,s,mao(28))+78; card(ctx,-w/2,-28,w,56,{seed:2550+i,r:18,fill:[C.coralSoft,C.amberSoft,C.lavSoft][i%3],lw:3.4}); P.sino(ctx,-w/2+30,-2,Math.sin(T*18+i)*.3,.42); text(ctx,s,-w/2+56,9,mao(28)); ctx.restore(); }); });
  if (calma){ ctx.save(); withPop(ctx, 620, 620, sp(lt,4.5,2.3,.55), () => ajudante(ctx, 620, lt, T, [[0,'idleR','happy']], 1)); ctx.restore(); P.bolha(ctx, 640, 340, 'só te chamo se precisar', sp(lt,4.9,2.4,.5), {t:30, seed:2560, cauda:-20}); }
  if (calma) cartao(ctx, 1120, 330, 390, 290, 'COMBINE ANTES', ['o que merece aviso','em que horário','por onde ele avisa','quando ficar quieto'], sp(lt,4.4,2.3,.55), {fill:VERDE, t:33, lh:46, topo:48, gap:58});
}, {tag:[5.2,'AVISO BOM É O QUE FAZ VOCÊ AGIR'], sfx:[[.5,'ding'],[.8,'ding'],[1.1,'ding'],[1.4,'ding'],[1.7,'ding'],[2,'ding'],[2.3,'ding'],[2.6,'ding'],[4.2,'whoosh'],[4.4,'pop']], poses:[[0,'idle','smile'],[1.4,'wow','wow'],[4.6,'happy','happy']]}));

S.push(Motor.resumo({ itens:[
  {t:'01 · PROATIVO', a:'dá o primeiro', b:'passo'}, {t:'02 · AUTÔNOMO', a:'até onde vai', b:'sem perguntar'},
  {t:'03 · GATILHO', a:'horário, evento', b:'ou objetivo'}, {t:'04 · AVISO', a:'combine quando', b:'falar e calar'} ],
  proxima:'PROATIVO SIM, MAS PEDINDO O SEU SIM' }));
Motor.aula({ cenas:S });
})();
