/* Módulo 1 · Aula 05 — A escada da autonomia: quanto soltar a mão */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cartao, cabe, mao, mono, monoL, serifa, VERDE } = A;
const S = [];
const COR = [C.tealSoft, C.amberSoft, C.lavSoft, C.coralSoft];
const DEG = [['SUGERE','você faz'],['PREPARA','você aprova'],['FAZ','e avisa'],['FAZ SOZINHO','com limite']];

S.push(Motor.capa({ l1:'A escada', l2a:'da', l2b:'autonomia', linha:'QUANTO SOLTAR A MÃO  ·  BUILDERUP' }));

function carro(ctx, x, y, T, cor, quem){   // quem: [motorista, passageiro]
  ctx.save(); ctx.translate(x, y); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.lineJoin='round';
  ctx.beginPath(); ctx.moveTo(-92,-60); ctx.lineTo(-58,-118); ctx.lineTo(58,-118); ctx.lineTo(92,-60); ctx.closePath(); ctx.fillStyle='#e0f0eb'; ctx.fill(); ctx.stroke();
  const rosto = (a, tipo) => { if (tipo === 'ele') A.cabeca(ctx, a, -84, .42, T, 1, 'happy'); else if (tipo){ ctx.beginPath(); ctx.arc(a,-84,19,0,7); ctx.fillStyle=C.white; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(a-18,-100,7,0,7); ctx.fillStyle=C.ink; ctx.fill(); [a,a+9].forEach(e => { ctx.beginPath(); ctx.arc(e,-86,2.4,0,7); ctx.fill(); }); ctx.beginPath(); ctx.arc(a+4,-80,5,.2,2.9); ctx.lineWidth=2.4; ctx.stroke(); ctx.lineWidth=4; } };
  rosto(32, quem[0]); rosto(-28, quem[1]);
  ctx.beginPath(); ctx.moveTo(2,-118); ctx.lineTo(2,-60); ctx.stroke(); rr(ctx, -128, -64, 256, 50, 18); ctx.fillStyle=cor; ctx.fill(); ctx.stroke(); rr(ctx, 106, -52, 20, 14, 5); ctx.fillStyle=C.amber; ctx.fill(); ctx.stroke();
  [-70,70].forEach(a => { ctx.beginPath(); ctx.arc(a,-12,22,0,7); ctx.fillStyle=C.slate; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(a,-12,8,0,7); ctx.fillStyle=C.white; ctx.fill(); ctx.stroke(); }); ctx.restore();
}
S.push(cena(0, 'Igual ensinar alguém a dirigir', (ctx, lt, T) => {
  [['primeiro, ele só olha',['gente','ele'],C.teal],['depois, dirige com você do lado',['ele','gente'],C.amber],['só então, vai sozinho',['ele',null],C.coral]].forEach(([s,q,cor],i) => { const y = 400+i*160, t0 = .4+i*1.1, x = lerp(300, 680+i*60, eo(at(lt,t0,.9))); if (lt > t0){ ctx.save(); ctx.globalAlpha = at(lt,t0,.2); strokeOpen(ctx, [[430,y+10],[960,y+10],[1500,y+10]], 1, {seed:2401+i, lw:3.4, dash:[18,14], color:C.slate}); carro(ctx, x, y, T, cor, q); ctx.restore(); text(ctx, s, 1160, y-40, mao(38), C.ink, 'center', at(lt,t0+.6,.3)); } });
}, {tag:[4,'AUTONOMIA NÃO É LIGA E DESLIGA'], sfx:[[.4,'whoosh'],[1.5,'whoosh'],[2.6,'whoosh']]}));

S.push(cena(0, 'Quatro degraus de autonomia', (ctx, lt, T) => {
  const W = 262, H = 92, x0 = 440, R = A.escada(ctx, x0, 4, W, H, lt, .3, COR), u = clamp((lt-1.6)/3.6)*3, a = Math.floor(u), q = eio(clamp((u-a)*2)), b = Math.min(3,a+1);
  DEG.forEach(([n,d],i) => { const [x,y] = R[i], al = at(lt,1+i*.2,.3); text(ctx, String(i+1), x-100, y+44, F.serif(600,42), C.coral, 'center', al); cabe(ctx, n, x+18, y+36, mono, 21, 190, C.ink, 'center', al); text(ctx, d, x+18, y+74, mao(31), C.ink, 'center', al); });
  ajudante(ctx, lerp(R[a][0],R[b][0],q), lt, T, [[0,'idleR','smile'],[5.2,'happy','happy']], 1, {s:.66, y:lerp(R[a][1],R[b][1],q)-Math.sin(Math.PI*q)*56, cracha:true});
}, {tag:[5.4,'CADA TAREFA TEM O SEU DEGRAU'], sfx:[[.4,'thud'],[.6,'thud'],[.8,'thud'],[1,'thud'],[1.7,'hop'],[2.9,'hop'],[4.1,'hop'],[5.1,'ding']]}));

S.push(cena(2, 'O mesmo trabalho, nos quatro degraus', (ctx, lt, T) => {
  cartao(ctx, 420, 272, 1090, 66, null, ['tarefa: responder um fornecedor que perguntou do prazo'], sp(lt,.3,2.4,.5), {fill:C.cream, topo:43, t:32});
  [['SUGERE','"você poderia responder assim…"','você escreve e envia'],['PREPARA','deixa a resposta no rascunho','você lê e clica em enviar'],['FAZ E AVISA','envia e manda um resumo','você confere depois'],['SOZINHO','envia só para quem está na lista','você olha uma vez por semana']].forEach(([n,a,b],i) => { const y = 356+i*94; withPop(ctx, 965, y+40, sp(lt,.9+i*.8,2.4,.55), () => { card(ctx, 420, y, 1090, 82, {seed:2420+i, r:16, fill:C.white, lw:3.4}); card(ctx, 432, y+10, 208, 62, {seed:2424+i, r:12, fill:COR[i], lw:3}); cabe(ctx, (i+1)+' · '+n, 536, y+48, mono, 18, 190, C.ink, 'center'); cabe(ctx, a, 664, y+53, mao, 31, 420); cabe(ctx, b, 1490, y+53, mao, 29, 370, C.coral, 'right'); }); });
}, {tag:[4.4,'COMECE NO DEGRAU 2: PRONTO, MAS COM O SEU SIM'], sfx:[[.3,'pop'],[.9,'tap'],[1.7,'tap'],[2.5,'tap'],[3.3,'tap']]}));

S.push(cena(3, 'Exemplo · pulou direto para o topo', (ctx, lt, T) => {
  const R = A.escada(ctx, 420, 4, 150, 60, lt, .2, COR), sobe = eio(at(lt,1,.8)), chega = lt > 1.8;
  ajudante(ctx, lerp(380, R[3][0], sobe), lt, T, [[0,'idleR','happy'],[1.8,'happy','happy'],[3.8,'scratch','wow']], 1, {s:.62, y:lerp(GY, R[3][1], sobe)-Math.sin(Math.PI*sobe)*130});
  const N = 14; for (let i=0;i<N;i++){ const x = 1190+(i%5)*76, y = 420+Math.floor(i/5)*118, t0 = 2+i*.09, e = at(lt,t0,.6); if (e > 0 && e < 1){ const q = ptAt(curve([960,440],[1060,280],[x,y-20],16), eio(e)); P.envelopinho(ctx, q[0], q[1], e*3, C.coralSoft); }
    const r = at(lt,.4+i*.04,.2); if (r > 0){ ctx.save(); ctx.globalAlpha = r; ctx.lineWidth=3.4; ctx.strokeStyle=C.ink; ctx.beginPath(); ctx.arc(x, y+44, 28, Math.PI, 0); ctx.closePath(); ctx.fillStyle=[C.tealSoft,C.lavSoft,C.amberSoft][i%3]; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, 20, 0, 7); ctx.fillStyle=C.white; ctx.fill(); ctx.stroke(); ctx.fillStyle=C.ink; [-5,7].forEach(a => { ctx.beginPath(); ctx.arc(x+a, y-2, e >= 1 ? 3.4 : 2.4, 0, 7); ctx.fill(); }); ctx.beginPath(); if (e >= 1) ctx.arc(x+1, y+9, 4, 0, 7); else ctx.arc(x+1, y+3, 6, .3, 2.8); ctx.lineWidth=2.4; ctx.stroke(); ctx.restore(); if (e >= 1) text(ctx, '!', x+26, y-14, mono(24), C.coral); } }
}, {frase:[3.8,'um rascunho com erro foi enviado','para a empresa inteira'], tag:[4.6,'ERRO PEQUENO + CARTA BRANCA = ERRO GRANDE'], sfx:[[.3,'thud'],[1,'hop'],[1.8,'tap'],[2,'whoosh'],[2.5,'whoosh'],[3,'whoosh'],[3.6,'thud']], poses:[[0,'point','o'],[2.4,'wow','wow']]}));

S.push(cena(2, 'O degrau depende do estrago possível', (ctx, lt, T) => {
  const x0=520, y0=700, w=920, h=390; strokeOpen(ctx, [[x0,y0],[x0+w/2,y0+1],[x0+w,y0]], at(lt,.2,.4), {seed:2440, lw:5, arrow:true}); strokeOpen(ctx, [[x0,y0],[x0-1,y0-h/2],[x0,y0-h]], at(lt,.4,.4), {seed:2441, lw:5, arrow:true});
  text(ctx,'mais difícil de desfazer →',x0+w,y0+36,mao(28),C.slate,'right',at(lt,.6,.3)); ctx.save(); ctx.translate(x0-24,y0-h+10); ctx.rotate(-Math.PI/2); text(ctx,'mais gente afetada →',0,0,mao(28),C.slate,'right',at(lt,.8,.3)); ctx.restore();
  [['resumir uma reunião',4,610,656],['organizar uma pasta',3,790,568],['responder um cliente',2,1010,455],['lançar no sistema',2,1170,540],['enviar para toda a empresa',1,1180,370]].forEach(([s,d,x,y],i) => withPop(ctx, x, y, sp(lt,1.2+i*.6,2.4,.5), () => { const wd = tw(ctx, s, mao(30))+84; card(ctx, x-70, y-32, wd, 64, {seed:2442+i, r:18, fill:COR[d-1], lw:3.6}); ctx.beginPath(); ctx.arc(x-36, y, 20, 0, 7); ctx.save(); ctx.fillStyle=C.white; ctx.fill(); ctx.lineWidth=3; ctx.strokeStyle=C.ink; ctx.stroke(); ctx.restore(); text(ctx, String(d), x-36, y+8, mono(21), C.ink, 'center'); text(ctx, s, x-6, y+10, mao(30)); }));
}, {frase:[4.4,'o número é o degrau máximo para começar:','quanto maior o estrago, mais perto de você'], sfx:[[.2,'scribble'],[1.2,'pop'],[1.8,'pop'],[2.4,'pop'],[3,'pop'],[3.6,'pop']]}));

S.push(Motor.resumo({ itens:[
  {t:'01 · SUGERE', a:'você faz', b:'com a ideia dele'}, {t:'02 · PREPARA', a:'ele deixa pronto,', b:'você aprova'},
  {t:'03 · FAZ E AVISA', a:'ele faz,', b:'você confere'}, {t:'04 · SOZINHO', a:'só dentro', b:'do limite'} ],
  proxima:'AUTONOMIA SE CONQUISTA POR TAREFA' }));
Motor.aula({ cenas:S });
})();
