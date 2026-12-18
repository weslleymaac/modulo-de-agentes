/* Módulo 1 · Aula 06 — O agente proativo: três situações do dia a dia */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cabe, mao, mono, monoL, serifa, VERDE, bloco, seta, tirinha, cursor } = A;
const S = [];

S.push(Motor.capa({ partes:['o que é','como funciona','na prática','resumo'], l1:'O agente', l2a:'que é', l2b:'proativo', linha:'QUANDO ELE DÁ O PRIMEIRO PASSO  ·  BUILDERUP' }));
S.push(cena(0, 'Um espera. O outro começa', (ctx, lt, T) => {
  strokeOpen(ctx, [[950,290],[952,520],[950,740]], at(lt,.2,.4), {seed:2501, lw:3, dash:[4,14]});
  text(ctx,'ESPERA',680,310,mono(22),C.slate,'center',at(lt,.4,.3)); text(ctx,'PROATIVO',1240,310,mono(22),C.green,'center',at(lt,.4,.3));
  ajudante(ctx, 680, lt, T, [[0,'idleR','smile'],[2.4,'idleR','think']], 1);
  P.bolha(ctx, 700, 350, '…', sp(lt,1.2,2.4,.5), {t:44, seed:2502, cauda:-6}); A.calendario(ctx, 500, 420, .9, 'SEGUNDA', lt > 1.2 ? 10 : 9);
  A.calendario(ctx, 1060, 420, .9, 'SEGUNDA', lt > 1.2 ? 10 : 9, {cor:C.teal}); A.mesa(ctx, 1440, 190, 620);
  const x = ajudante(ctx, 1150, lt, T, [[0,'idleR','smile'],[1.4,'idea','o'],[2.2,'carry','happy'],[3.6,'happy','happy']], 1, {rota:[[2.2,1150],[3.3,1290]]});
  if (lt > 2) withPop(ctx, lt < 3.4 ? x+62 : 1440, lt < 3.4 ? 590 : 566, sp(lt,2,2.4,.5), () => A.pasta(ctx, lt < 3.4 ? x+62 : 1440, lt < 3.4 ? 590 : 566, .78, 'reunião'));
  P.bolha(ctx, 1340, 346, 'às 10h: tudo pronto!', sp(lt,3.8,2.4,.5), {t:38, seed:3400, cauda:-60, fill:VERDE});
}, {tag:[4.6,'PROATIVO É QUEM COMEÇA'], sfx:[[.2,'scribble'],[3.8,'pop'],[1.2,'tap'],[1.4,'ding'],[2,'pop'],[2.5,'passo'],[2.8,'passo'],[3.1,'passo'],[3.4,'thud']]}));


S.push(cena(1, 'O que acorda ele', (ctx, lt, T) => {
  [['horário','todo dia, 7h',C.amberSoft],['acontecimento','chegou e-mail',C.lavSoft],['objetivo','nada vence',C.tealSoft]].forEach(([n, d, cor], i) => { const t0 = .5+i*1.1, k = Math.sin(T*26)*.12*(1-at(lt,t0+.3,1)); bloco(ctx, 440+i*366, 290, 336, 410, n, sp(lt,t0,2.3,.5), (cx, cy) => {
    if (i === 0) P.relogio(ctx, cx, cy, 92, T, 1.4);
    else if (i === 1){ ctx.save(); ctx.translate(cx, cy); ctx.rotate(k); P.envelope(ctx, -96, -62, 192, 126, {seed:3410}); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.arc(cx+92, cy-58, 26, 0, 7); ctx.fillStyle=C.coral; ctx.fill(); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.stroke(); ctx.restore(); text(ctx, '1', cx+92, cy-48, mono(26), C.white, 'center'); }
    else { ctx.save(); [92,62,30].forEach((r, j) => { ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fillStyle=j%2 ? C.white : C.coral; ctx.fill(); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.stroke(); }); ctx.restore(); }
  }, {cor, sub:d, t:38}); });
}, {sfx:[[.5,'ding'],[1.6,'ding'],[2.7,'ding']]}));

const botao = (ctx, x, y, s, lt, t0) => { const ok = lt > t0; card(ctx, x-92, y-32, 184, 64, {seed:3420, r:18, fill:ok ? C.green : C.coral, lw:4}); cabe(ctx, s, x, y+9, mono, 25, 160, C.white, 'center'); cursor(ctx, lerp(x+110,x+70,eio(at(lt,t0-.6,.5))), lerp(y+90,y+16,eio(at(lt,t0-.6,.5))), at(lt,t0,.5), 1.15); };
S.push(tirinha(2, 'Na prática: o contrato', [
  {nome:'vence em 30 dias', d:(ctx, cx, cy, b, lt) => A.calendario(ctx, cx, cy+8, 1.9, 'VENCE EM', Math.max(30, Math.round(45-at(lt,.3,1)*15)))},
  {nome:'rascunha a renovação', d:(ctx, cx, cy, b, lt) => { card(ctx, cx-88, cy-124, 176, 244, {seed:3430, r:10, fill:C.white, lw:4}); text(ctx, 'Renovação', cx, cy-78, serifa(30), C.ink, 'center'); for (let i=0;i<5;i++) strokeOpen(ctx, [[cx-62,cy-40+i*30],[cx+(i === 4 ? 4 : 62),cy-40+i*30]], at(lt,.4+i*.18,.2), {seed:3431+i, lw:5, color:'#cfc6ba'}); }},
  {nome:'renova ou não', d:(ctx, cx, cy, b, lt, T) => { A.papel(ctx, cx, cy-46, 120, 130, 0, null, {seed:3440}); botao(ctx, cx, cy+82, 'renovar', lt, 1.3); }},
], {sfx:[[.5,'ding'],[2,'pop'],[2.5,'type'],[3.5,'pop'],[4.8,'click']]}));

S.push(tirinha(2, 'Na prática: o voo mudou', [
  {nome:'14h virou 17h', d:(ctx, cx, cy, b, lt, T) => { P.aviao(ctx, cx+Math.sin(T)*8, cy-50, -.1, 2.6); text(ctx, '14h', cx-56, cy+78, mono(40), C.slate, 'center'); strokeOpen(ctx, [[cx-104,cy+66],[cx-8,cy+62]], at(lt,.5,.2), {seed:3450, lw:6, color:C.coral}); text(ctx, '17h', cx+56, cy+78, mono(44), C.ink, 'center', at(lt,.7,.2)); }},
  {nome:'acha o que mudar', d:(ctx, cx, cy, b, lt) => [['táxi','18h',C.white],['hotel','ok',C.white],['reunião','amanhã',C.white]].forEach(([a, h, c], i) => withPop(ctx, cx, cy-84+i*86, sp(lt,.3+i*.35,2.4,.5), () => { card(ctx, cx-130, cy-120+i*86, 260, 72, {seed:3460+i, r:16, fill:c, lw:3.6}); text(ctx, a, cx-112, cy-72+i*86, mao(38)); text(ctx, h, cx+114, cy-72+i*86, mao(38), i === 1 ? C.green : C.coral, 'right'); }))},
  {nome:'confirma a troca', d:(ctx, cx, cy, b, lt, T) => { A.aparelho(ctx, 'cel', cx, cy-36, 1.15, T, C.tealSoft); botao(ctx, cx, cy+92, 'trocar', lt, 1.3); }},
], {sfx:[[.5,'ding'],[2.3,'pop'],[2.7,'pop'],[3.1,'pop'],[4.8,'click']]}));

S.push(tirinha(2, 'Na prática: cliente sem resposta', [
  {nome:'espera desde ontem', d:(ctx, cx, cy, b, lt, T) => { P.envelope(ctx, cx-96, cy-40, 192, 126, {seed:3470}); P.relogio(ctx, cx+76, cy-60, 46, T, 3); }},
  {nome:'escreve a resposta', d:(ctx, cx, cy, b, lt, T) => { A.cabeca(ctx, cx-70, cy+64, .9, T, 1, 'happy'); card(ctx, cx-110, cy-128, 230, 120, {seed:3471, r:20, fill:C.white, lw:4}); const s = ['Oi, Paula!','Chega sexta.']; s.forEach((l, i) => text(ctx, l.slice(0, Math.floor(at(lt,.4+i*.5,.45)*l.length)), cx-90, cy-80+i*46, mao(40))); }},
  {nome:'ajusta e envia', d:(ctx, cx, cy, b, lt, T) => { const f = eio(at(lt,1.5,.8)); P.envelope(ctx, cx-62+f*40, cy-80-f*40, 124, 82, {seed:3472}); botao(ctx, cx, cy+82, 'enviar', lt, 1.3); }},
], {tag:[6,'ELE COMEÇA. VOCÊ DECIDE'], sfx:[[.5,'ding'],[2.4,'type'],[3.5,'pop'],[4.8,'click'],[5,'whoosh']]}));
S.push(cena(2, 'Proativo demais vira barulho', (ctx, lt, T) => {
  const calma = lt > 4.2, AV = ['chegou um e-mail','outro e-mail','a reunião é em 3 dias','alguém curtiu','faltam 29 dias','mais um e-mail','o arquivo foi aberto','bom dia!','faltam 28 dias'];
  gente(ctx, 960, lt, T, [[0,'idleR','smile'],[1.6,'wow','o'],[2.6,'scratch','wow'],[4.4,'happy','happy']], 1);
  AV.forEach((s,i) => { const a = -Math.PI*1.04+i*(Math.PI*1.08/8), x = 960+Math.cos(a)*(430+(i%2)*40), y = 590+Math.sin(a)*(270+(i%2)*10)*.98, k = sp(lt,.5+i*.28,2.6,.4)*(calma ? 1-at(lt,4.2+i*.03,.25) : 1); withPop(ctx, x, y, k, () => { ctx.save(); ctx.translate(x,y); ctx.rotate(Math.sin(T*16+i)*.03); const w = tw(ctx,s,mao(28))+78; card(ctx,-w/2,-28,w,56,{seed:2550+i,r:18,fill:[C.coralSoft,C.amberSoft,C.lavSoft][i%3],lw:3.4}); P.sino(ctx,-w/2+30,-2,Math.sin(T*18+i)*.3,.42); text(ctx,s,-w/2+56,9,mao(28)); ctx.restore(); }); });
  if (calma){ ctx.save(); withPop(ctx, 620, 620, sp(lt,4.5,2.3,.55), () => ajudante(ctx, 620, lt, T, [[0,'idleR','happy']], 1)); ctx.restore(); P.bolha(ctx, 640, 340, 'só te chamo se precisar', sp(lt,4.9,2.4,.5), {t:30, seed:2560, cauda:-20}); }
  if (calma) A.cartao(ctx, 1120, 330, 390, 290, 'COMBINE ANTES', ['o que avisar','a que horas','por onde'], sp(lt,4.4,2.3,.55), {fill:VERDE, t:44, lh:62, topo:48, gap:72});
}, {tag:[5.2,'AVISO BOM FAZ VOCÊ AGIR'], sfx:[[.5,'ding'],[.8,'ding'],[1.1,'ding'],[1.4,'ding'],[1.7,'ding'],[2,'ding'],[2.3,'ding'],[2.6,'ding'],[4.2,'whoosh'],[4.4,'pop']], poses:[[0,'idle','smile'],[1.4,'wow','wow'],[4.6,'happy','happy']]}));


S.push(Motor.resumo({ ch:3, itens:[{t:'ELE', a:'percebe', b:''},{t:'ELE', a:'prepara', b:''},{t:'VOCÊ', a:'decide', b:''}], proxima:'PROATIVO SIM, MAS PEDINDO O SEU SIM' }));
Motor.aula({ cenas:S, capitulos:['O que é','Como funciona','Na prática','Resumo'] });
})();
