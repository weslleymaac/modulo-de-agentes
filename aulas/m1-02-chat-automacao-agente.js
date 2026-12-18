/* Módulo 1 · Aula 02 — Chat, automação ou agente: trem (passos fixos) × táxi (escolhe a rota) */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cartao, cabe, mao, mono, monoL, serifa, VERDE } = A;
const S = [];

function trem(ctx, x, y, T, parado){
  ctx.save(); ctx.translate(x, y + (parado ? 0 : Math.sin(T*18)*1.2)); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.lineJoin='round';
  rr(ctx, -100, -70, 120, 62, 10); ctx.fillStyle=C.teal; ctx.fill(); ctx.stroke(); rr(ctx, 20, -100, 62, 92, 10); ctx.fillStyle=C.coral; ctx.fill(); ctx.stroke();
  rr(ctx, 32, -88, 38, 30, 5); ctx.fillStyle=C.cream; ctx.fill(); ctx.stroke(); rr(ctx, -72, -98, 20, 30, 4); ctx.fillStyle=C.slate; ctx.fill(); ctx.stroke();
  [-78,-38,2,50].forEach(a => { ctx.beginPath(); ctx.arc(a, 0, 14, 0, 7); ctx.fillStyle=C.white; ctx.fill(); ctx.stroke(); ctx.beginPath(); const r = parado ? 0 : T*9; ctx.moveTo(a-Math.cos(r)*12, -Math.sin(r)*12); ctx.lineTo(a+Math.cos(r)*12, Math.sin(r)*12); ctx.lineWidth=2.6; ctx.stroke(); ctx.lineWidth=4; });
  if (!parado) for (let k=0;k<3;k++){ const f = (T*.8+k/3)%1; ctx.save(); ctx.globalAlpha *= 1-f; ctx.beginPath(); ctx.arc(-62-f*50, -108-f*50, 8+f*14, 0, 7); ctx.fillStyle=C.white; ctx.fill(); ctx.lineWidth=2.6; ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
function trilho(ctx, x0, x1, y, p = 1){
  strokeOpen(ctx, [[x0,y],[(x0+x1)/2,y],[x1,y]], p, {seed:2101, lw:5}); strokeOpen(ctx, [[x0,y+16],[(x0+x1)/2,y+16],[x1,y+16]], p, {seed:2102, lw:4});
  for (let x=x0+14; x<lerp(x0,x1,p); x+=46) strokeOpen(ctx, [[x,y-3],[x-5,y+22]], 1, {seed:x, lw:5, color:'#a98563'});
}
function taxi(ctx, x, y, rot, s = 1){
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineWidth=4; ctx.strokeStyle=C.ink;
  [[-20,-22],[20,-22],[-20,22],[20,22]].forEach(([a,b]) => { rr(ctx, a-9, b-5, 18, 10, 3); ctx.fillStyle=C.ink; ctx.fill(); });
  rr(ctx, -38, -21, 76, 42, 12); ctx.fillStyle=C.amber; ctx.fill(); ctx.stroke(); rr(ctx, -16, -15, 30, 30, 6); ctx.fillStyle=C.tealSoft; ctx.fill(); ctx.lineWidth=3; ctx.stroke(); rr(ctx, -7, -8, 14, 16, 3); ctx.fillStyle=C.white; ctx.fill(); ctx.stroke(); ctx.restore();
}
S.push(Motor.capa({ l1:'Chat, automação', l2a:'ou', l2b:'agente?', linha:'QUEM FAZ O QUÊ  ·  BUILDERUP' }));

S.push(cena(0, 'Três jeitos de trabalhar com IA', (ctx, lt, T) => {
  [['CHAT', ['você pergunta,','você faz'], C.lavSoft], ['AUTOMAÇÃO', ['passos fixos,','sempre iguais'], C.tealSoft], ['AGENTE', ['recebe o destino,','acha o caminho'], C.amberSoft]].forEach(([t, l, cor], i) => {
    const x = 430 + i*375; cartao(ctx, x, 280, 345, 420, null, [], sp(lt, .5+i*.6, 2.3, .55), {fill:C.white, seed:2110+i});
    withPop(ctx, x+172, 400, sp(lt, .7+i*.6, 2.4, .5), () => { card(ctx, x+22, 302, 301, 210, {seed:2113+i, r:16, fill:cor, lw:3.2});
      if (i === 0) { ctx.save(); ctx.translate(x+172, 412); ctx.scale(.85,.85); P.cerebro(ctx, 0, 0, T, {}); ctx.restore(); }
      else if (i === 1){ trilho(ctx, x+42, x+303, 462); ctx.save(); ctx.translate(x+186, 450); ctx.scale(.95,.95); trem(ctx, 0, 0, T, false); ctx.restore(); }
      else ajudante(ctx, x+172, lt, T, [[0,'point','happy']], 1, {s:.62, y:506}); });
    text(ctx, t, x+172, 566, mono(24), C.ink, 'center', at(lt, .9+i*.6, .3)); l.forEach((s, j) => text(ctx, s, x+172, 618+j*40, mao(33), C.ink, 'center', at(lt, 1+i*.6, .3)));
  });
}, {tag:[3,'NENHUM É O MELHOR: CADA UM SERVE A UM TRABALHO'], sfx:[[.5,'pop'],[1.1,'pop'],[1.7,'pop']]}));

S.push(cena(0, 'Chat: você pergunta, você faz', (ctx, lt, T) => {
  gente(ctx, 520, lt, T, [[0,'laptop','o'],[3.2,'laptop','smile']], 1, {props:{laptop:true}});
  A.janela(ctx, 720, 290, 720, 420, 'conversa', C.lavSoft);
  A.fala(ctx, 750, 366, 660, 'voce', 'me ajuda a avisar que o prazo mudou?', sp(lt,.8,2.4,.5));
  A.fala(ctx, 750, 440, 660, 'ele', 'claro! aqui vai um texto curto e gentil:', sp(lt,1.7,2.4,.5));
  withPop(ctx, 1000, 570, sp(lt,2.3,2.3,.55), () => { card(ctx, 750, 506, 480, 110, {seed:2120, r:14, fill:C.cream, lw:3}); ['Oi, time! O prazo da compra de cadeiras', 'passou para o dia 25. Qualquer dúvida, me chamem.'].forEach((l, i) => cabe(ctx, l, 772, 550+i*40, mao, 27, 440)); });
  P.nota(ctx, lt, 3, 'copiar, colar e enviar: com você', 1200, 676, [1100, 622], {curva:30, t:30});
}, {tag:[3.8,'BOM PARA PENSAR, ESCREVER E TIRAR DÚVIDA'], sfx:[[.8,'pop'],[1.7,'pop'],[2.3,'type']]}));

S.push(cena(2, 'Automação: o trem no trilho', (ctx, lt, T) => {
  const E = [['RECEBER',620],['REGISTRAR',900],['AVISAR',1180]]; trilho(ctx, 400, 1590, 690, at(lt,.2,.6));
  E.forEach(([n, x], i) => { const on = lt > 1.5+i*.5; withPop(ctx, x, 480, sp(lt,.5+i*.2,2.4,.5), () => { strokeOpen(ctx, [[x,530],[x,684]], 1, {seed:2130+i, lw:5}); card(ctx, x-95, 430, 190, 74, {seed:2133+i, r:14, fill:on ? C.tealSoft : C.white, lw:3.8}); text(ctx, n, x, 476, mono(19), C.ink, 'center'); }); if (on) P.marca(ctx, x+92, 432, true, lt-1.5-i*.5, 16); });
  const volta2 = lt > 4, x = volta2 ? lerp(330, 560, eo(at(lt,4,1))) : lerp(440, 1700, at(lt,1.1,2.4)), par = lt > 5;
  if (lt > .9) trem(ctx, x, 676, T, par);
  P.bolha(ctx, 800, 310, '"pode dividir em duas entregas e adiantar a primeira?"', sp(lt,4.9,2.4,.5), {t:32, seed:2136, fill:C.coralSoft, cauda:-230});
  if (par) P.marca(ctx, 600, 560, false, lt-5.1, 26);
}, {frase:[5.6,'pedido igual, caminho igual: o trem voa.','pedido diferente: ele não sabe sair do trilho'], tag:[6.2,'PREVISÍVEL, RÁPIDA E BARATA… ATÉ O CASO DIFERENTE'], sfx:[[.2,'scribble'],[.5,'pop'],[.7,'pop'],[.9,'pop'],[1.1,'whoosh'],[1.5,'ding'],[2,'ding'],[2.5,'ding'],[4,'whoosh'],[4.9,'pop'],[5.1,'thud']]}));

S.push(cena(2, 'Agente: o táxi escolhe a rota', (ctx, lt, T) => {
  withPop(ctx, 960, 490, sp(lt,.2,2.2,.6), () => { card(ctx, 430, 272, 1070, 450, {seed:2140, r:22, fill:'#eef3ea', lw:4.2}); ctx.save(); ctx.strokeStyle='#e0d6c6'; ctx.lineWidth=40; ctx.lineCap='round'; [[350],[500],[650]].forEach(([y]) => { ctx.beginPath(); ctx.moveTo(470,y); ctx.lineTo(1460,y); ctx.stroke(); }); [620,860,1100,1340].forEach(x => { ctx.beginPath(); ctx.moveTo(x,312); ctx.lineTo(x,690); ctx.stroke(); }); ctx.restore();
    [[700,425],[940,575],[1180,425],[700,575]].forEach(([x,y],i) => { card(ctx, x-12, y-36, 96, 72, {seed:2141+i, r:8, fill:[C.cream,C.tealSoft,C.lavSoft,C.coralSoft][i], lw:3}); }); });
  const R = [[500,650],[620,650],[860,650],[860,500],[860,350],[1100,350],[1340,350],[1340,500],[1440,500]], cedo = 3.1;
  const r1 = [[500,650],[620,650],[860,650],[1060,650]];
  strokeOpen(ctx, [[500,650],[900,650],[1340,650],[1340,500],[1440,500]], at(lt,.8,.6), {seed:2150, lw:4, dash:[12,12], color:C.slate, amp:.4});
  if (lt > 1.6){ P.cai(ctx, lt, 1.6, 1100, 672, () => { card(ctx, 1062, 634, 76, 34, {seed:2151, r:6, fill:C.coral, lw:4}); text(ctx,'PARE',1100,658,mono(16),C.white,'center'); }, 320); }
  let p, q; const seg = (Z,u) => { const a = ptAt(Z,clamp(u)), b = ptAt(Z,clamp(u+.02)), c = ptAt(Z,clamp(u-.02)); return [a, Math.atan2(b[1]-c[1], b[0]-c[0])]; };
  if (lt < cedo) [p,q] = seg(r1.slice(0,3).concat([[960,650]]), eio(at(lt,1,1.6))); else { const Z = [[960,650],[860,650],[860,350],[1340,350],[1340,500],[1440,500]]; [p,q] = seg(Z, eio(at(lt,cedo,2.2))); strokeOpen(ctx, Z, eio(at(lt,cedo,2.2)), {seed:2152, lw:6, color:C.green, amp:.4}); }
  taxi(ctx, p[0], p[1], q, 1);
  A.estrela(ctx, 1440, 460, 24, C.coral); text(ctx, 'destino', 1440, 560, mao(28), C.ink, 'center');
  P.bolha(ctx, 1010, 520, 'rua fechada: vou por cima', sp(lt,2.6,2.4,.5)*(1-at(lt,4,.3)), {t:28, seed:2153, cauda:-40});
}, {frase:[5.4,'o destino é seu; a rota é dele','e ela muda conforme o que aparece no caminho'], tag:[6,'QUANDO O CAMINHO MUDA A CADA CASO, PENSE EM AGENTE'], sfx:[[.2,'pop'],[.8,'scribble'],[1.9,'thud'],[2.6,'pop'],[3.1,'whoosh'],[5.3,'ding']]}));

S.push(cena(1, 'Decidir tem preço', (ctx, lt, T) => {
  [['AUTOMAÇÃO', C.tealSoft, [.25,.18,.95]], ['AGENTE', C.amberSoft, [.7,.75,.6]]].forEach(([t, cor, v], i) => { const x = 440 + i*550;
    cartao(ctx, x, 280, 510, 430, null, [], sp(lt,.4+i*.3,2.3,.55), {seed:2160+i}); withPop(ctx, x+255, 320, sp(lt,.6+i*.3,2.4,.5), () => { card(ctx, x+24, 298, 462, 60, {seed:2162+i, r:14, fill:cor, lw:3.2}); text(ctx, t, x+255, 336, mono(23), C.ink, 'center'); });
    ['tempo de resposta','custo por tarefa','previsibilidade'].forEach((r, j) => { const a = at(lt, 1.2+j*.6, .6); text(ctx, r, x+40, 408+j*100, mao(32), C.ink, 'left', clamp(a*3)); if (a > 0) A.medidor(ctx, x+40, 424+j*100, 430, v[j]*eo(a), null, {cor: j === 2 ? C.teal : i ? C.coral : C.amber, seed:2165+i*3+j}); }); });
}, {frase:[3.4,'cada decisão é uma chamada ao modelo:','se a regra cabe num fluxo, não pague por um táxi'], tag:[4,'BARRAS ILUSTRATIVAS: MEÇA NO SEU CASO'], sfx:[[.4,'pop'],[.7,'pop'],[1.2,'whoosh'],[1.8,'whoosh'],[2.4,'whoosh']]}));

S.push(cena(3, 'Exemplo · os três juntos, na fila de solicitações', (ctx, lt, T) => {
  P.esteira(ctx, 420, 1500, 690, T, 50);
  [['AUTOMAÇÃO', ['registra o pedido','e avisa que chegou'], C.tealSoft], ['AGENTE', ['lê o que foge do padrão','e propõe uma saída'], C.amberSoft], ['CHAT', ['ajuda você a escrever','o comunicado'], C.lavSoft]].forEach(([t, l, cor], i) => { const x = 430 + i*370;
    P.cai(ctx, lt, .5+i*.9, x+165, 640, () => cartao(ctx, x, 440, 330, 200, t, l, 1, {fill:cor, seed:2170+i, tt:22, t:31, topo:48, gap:52, lh:42}), 420);
    if (i < 2) strokeOpen(ctx, [[x+336,540],[x+352,536],[x+368,540]], at(lt,1.2+i*.9,.2), {seed:2173+i, lw:5, color:C.coral, arrow:true, head:12}); });
  ctx.save(); const ok = sp(lt,1.6,2.4,.5); withPop(ctx, 965, 380, ok, () => A.cabeca(ctx, 965, 384, .9, T, 1, 'happy')); withPop(ctx, 595, 384, sp(lt,.7,2.4,.5), () => gear(ctx, 595, 384, 42, T*1.4, C.teal)); withPop(ctx, 1335, 384, sp(lt,2.5,2.4,.5), () => P.envelope(ctx, 1285, 350, 100, 68, {seed:2176})); ctx.restore();
}, {tag:[3.6,'COMECE PELO MAIS SIMPLES QUE RESOLVE'], sfx:[[.8,'thud'],[1.7,'thud'],[2.6,'thud']]}));

S.push(Motor.resumo({ itens:[
  {t:'01 · CHAT', a:'para pensar', b:'e escrever'}, {t:'02 · AUTOMAÇÃO', a:'trem: passos', b:'sempre iguais'},
  {t:'03 · AGENTE', a:'táxi: a rota muda', b:'a cada caso'}, {t:'04 · REGRA', a:'dá para desenhar', b:'tudo? automatize'} ],
  proxima:'SE O CAMINHO MUDA, PENSE EM AGENTE' }));
Motor.aula({ cenas:S });
})();
