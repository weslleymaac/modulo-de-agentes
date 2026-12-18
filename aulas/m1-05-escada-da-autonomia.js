/* Módulo 1 · Aula 05 — A escada da autonomia: o mesmo e-mail em quatro degraus */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cabe, mao, mono, monoL, serifa, VERDE, bloco, seta, tirinha, cursor } = A;
const S = [];
function carro(ctx, x, y, T, cor, quem){   // quem: [motorista, passageiro]
  ctx.save(); ctx.translate(x, y); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.lineJoin='round';
  ctx.beginPath(); ctx.moveTo(-92,-60); ctx.lineTo(-58,-118); ctx.lineTo(58,-118); ctx.lineTo(92,-60); ctx.closePath(); ctx.fillStyle='#e0f0eb'; ctx.fill(); ctx.stroke();
  const rosto = (a, tipo) => { if (tipo === 'ele') A.cabeca(ctx, a, -84, .42, T, 1, 'happy'); else if (tipo){ ctx.beginPath(); ctx.arc(a,-84,19,0,7); ctx.fillStyle=C.white; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(a-18,-100,7,0,7); ctx.fillStyle=C.ink; ctx.fill(); [a,a+9].forEach(e => { ctx.beginPath(); ctx.arc(e,-86,2.4,0,7); ctx.fill(); }); ctx.beginPath(); ctx.arc(a+4,-80,5,.2,2.9); ctx.lineWidth=2.4; ctx.stroke(); ctx.lineWidth=4; } };
  rosto(32, quem[0]); rosto(-28, quem[1]);
  ctx.beginPath(); ctx.moveTo(2,-118); ctx.lineTo(2,-60); ctx.stroke(); rr(ctx, -128, -64, 256, 50, 18); ctx.fillStyle=cor; ctx.fill(); ctx.stroke(); rr(ctx, 106, -52, 20, 14, 5); ctx.fillStyle=C.amber; ctx.fill(); ctx.stroke();
  [-70,70].forEach(a => { ctx.beginPath(); ctx.arc(a,-12,22,0,7); ctx.fillStyle=C.slate; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(a,-12,8,0,7); ctx.fillStyle=C.white; ctx.fill(); ctx.stroke(); }); ctx.restore();
}

const COR = [C.tealSoft, C.amberSoft, C.lavSoft, C.coralSoft], DEG = ['sugere','prepara','faz e avisa','sozinho'];
S.push(Motor.capa({ partes:['o que é','como funciona','na prática','resumo'], l1:'A escada', l2a:'da', l2b:'autonomia', linha:'QUANTO SOLTAR A MÃO  ·  BUILDERUP' }));
S.push(cena(0, 'Igual ensinar alguém a dirigir', (ctx, lt, T) => {
  [['ele olha',['gente','ele'],C.teal],['você do lado',['ele','gente'],C.amber],['sozinho',['ele',null],C.coral]].forEach(([s,q,cor],i) => { const y = 400+i*160, t0 = .4+i*1.1, x = lerp(300, 680+i*60, eo(at(lt,t0,.9))); if (lt > t0){ ctx.save(); ctx.globalAlpha = at(lt,t0,.2); strokeOpen(ctx, [[430,y+10],[960,y+10],[1500,y+10]], 1, {seed:2401+i, lw:3.4, dash:[18,14], color:C.slate}); carro(ctx, x, y, T, cor, q); ctx.restore(); text(ctx, s, 1160, y-40, mao(46), C.ink, 'center', at(lt,t0+.6,.3)); } });
}, {tag:[4,'SOLTE A MÃO AOS POUCOS'], sfx:[[.4,'whoosh'],[1.5,'whoosh'],[2.6,'whoosh']]}));


S.push(cena(1, 'Quatro degraus', (ctx, lt, T) => {
  const R = A.escada(ctx, 440, 4, 266, 92, lt, .3, COR), u = clamp((lt-1.6)/3.6)*3, a = Math.floor(u), q = eio(clamp((u-a)*2)), b = Math.min(3,a+1);
  DEG.forEach((n, i) => { const [x, y] = R[i], al = at(lt,1+i*.2,.3); text(ctx, String(i+1), x-98, y+58, serifa(48), C.coral, 'center', al); cabe(ctx, n, x+22, y+56, serifa, 38, 190, C.ink, 'center', al); });
  ajudante(ctx, lerp(R[a][0],R[b][0],q), lt, T, [[0,'idleR','smile'],[5.2,'happy','happy']], 1, {s:.7, y:lerp(R[a][1],R[b][1],q)-Math.sin(Math.PI*q)*56, cracha:true});
}, {sfx:[[.4,'thud'],[.6,'thud'],[.8,'thud'],[1,'thud'],[1.7,'hop'],[2.9,'hop'],[4.1,'hop'],[5.1,'ding']]}));

/* prática: o mesmo e-mail */
S.push(cena(2, 'Na prática: responder um cliente', (ctx, lt, T) => {
  const QUEM = ['você escreve','você envia','você confere','só da lista'];
  DEG.forEach((n, i) => { const t0 = .5+i*1.3, d = lt-t0; bloco(ctx, 440+i*272, 290, 254, 410, (i+1)+' · '+n, sp(lt,t0,2.3,.5), (cx, cy, b) => {
    if (i === 0){ A.cabeca(ctx, cx, cy+46, 1.15, T, 1, 'happy'); P.bolha(ctx, cx, cy-116, 'que tal assim?', sp(d,.5,2.4,.5), {t:32, seed:3300, cauda:-10}); }
    else if (i === 1){ A.papel(ctx, cx, cy-26, 170, 150, 0, null, {seed:3301}); card(ctx, cx-62, cy+64, 124, 48, {seed:3302, r:14, fill:d > 1.2 ? C.green : C.coral, lw:3.6}); text(ctx, 'enviar', cx, cy+96, mono(20), C.white, 'center'); cursor(ctx, lerp(cx+90,cx+48,eio(at(d,.6,.5))), lerp(cy+130,cy+96,eio(at(d,.6,.5))), at(d,1.2,.5), 1); }
    else if (i === 2){ const f = eio(at(d,.5,.8)); P.envelope(ctx, lerp(cx-60,cx-60,f), lerp(cy+20,cy-92,f), 120, 80, {seed:3303}); P.sino(ctx, cx, cy+66, Math.sin(T*16)*.3*(d > 1.2 ? Math.max(.15, 1-at(d,1.4,1.4)) : 0), 1.25); }
    else [0,1,2].forEach(k => { const f = (T*.45+k/3)%1; ctx.save(); ctx.globalAlpha *= Math.sin(Math.PI*f); P.envelope(ctx, cx-110+f*130, cy-96+k*70, 88, 58, {seed:3304+k}); ctx.restore(); P.marca(ctx, cx+90, cy-66+k*70, true, d-.6-k*.3, 18); });
  }, {cor:COR[i], sub:QUEM[i], t:32, on:i === 1 && lt > 6}); });
  if (lt > 6) withPop(ctx, 839, 268, sp(lt,6,2.6,.4), () => { card(ctx, 739, 244, 200, 50, {seed:3310, r:14, fill:C.green, lw:4}); text(ctx, 'comece aqui', 839, 279, mao(36), C.white, 'center'); });
}, {sfx:[[.5,'pop'],[1.8,'pop'],[3,'click'],[3.1,'pop'],[4.4,'pop'],[6,'thud']]}));
S.push(cena(2, 'E se pular para o topo?', (ctx, lt, T) => {
  const R = A.escada(ctx, 420, 4, 150, 60, lt, .2, COR), sobe = eio(at(lt,1,.8)), chega = lt > 1.8;
  ajudante(ctx, lerp(380, R[3][0], sobe), lt, T, [[0,'idleR','happy'],[1.8,'happy','happy'],[3.8,'scratch','wow']], 1, {s:.62, y:lerp(GY, R[3][1], sobe)-Math.sin(Math.PI*sobe)*130});
  const N = 14; for (let i=0;i<N;i++){ const x = 1190+(i%5)*76, y = 420+Math.floor(i/5)*118, t0 = 2+i*.09, e = at(lt,t0,.6); if (e > 0 && e < 1){ const q = ptAt(curve([960,440],[1060,280],[x,y-20],16), eio(e)); P.envelopinho(ctx, q[0], q[1], e*3, C.coralSoft); }
    const r = at(lt,.4+i*.04,.2); if (r > 0){ ctx.save(); ctx.globalAlpha = r; ctx.lineWidth=3.4; ctx.strokeStyle=C.ink; ctx.beginPath(); ctx.arc(x, y+44, 28, Math.PI, 0); ctx.closePath(); ctx.fillStyle=[C.tealSoft,C.lavSoft,C.amberSoft][i%3]; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, 20, 0, 7); ctx.fillStyle=C.white; ctx.fill(); ctx.stroke(); ctx.fillStyle=C.ink; [-5,7].forEach(a => { ctx.beginPath(); ctx.arc(x+a, y-2, e >= 1 ? 3.4 : 2.4, 0, 7); ctx.fill(); }); ctx.beginPath(); if (e >= 1) ctx.arc(x+1, y+9, 4, 0, 7); else ctx.arc(x+1, y+3, 6, .3, 2.8); ctx.lineWidth=2.4; ctx.stroke(); ctx.restore(); if (e >= 1) text(ctx, '!', x+26, y-14, mono(24), C.coral); } }
}, {tag:[4.6,'UM ERRO, A EMPRESA INTEIRA'], sfx:[[.3,'thud'],[1,'hop'],[1.8,'tap'],[2,'whoosh'],[2.5,'whoosh'],[3,'whoosh'],[3.6,'thud']], poses:[[0,'point','o'],[2.4,'wow','wow']]}));


/* prática: encaixe */
const TAR = [['pagar boleto',0],['responder cliente',1],['arrumar pasta',2],['resumir reunião',3]];
S.push(cena(2, 'Em que degrau você colocaria?', (ctx, lt, T) => {
  const R = A.escada(ctx, 440, 4, 266, 84, lt, .2, COR);
  DEG.forEach((n, i) => cabe(ctx, n, R[i][0], R[i][1]+54, serifa, 34, 220, C.ink, 'center', at(lt,.8,.3)));
  [3,1,0,2].forEach((ti, o) => { const [s, d] = TAR[ti], t0 = 1.2+o*1.9, u = eio(at(lt,t0+1.1,.5)), x = lerp(660, R[d][0], u), y = lerp(316, R[d][1]-42, u), k = sp(lt,t0,2.4,.5), z = lerp(1.35,1,u);
    withPop(ctx, x, y, k, () => { ctx.save(); ctx.translate(x, y); ctx.scale(z, z); card(ctx, -122, -36, 244, 72, {seed:3320+o, r:18, fill:C.white, lw:4}); cabe(ctx, s, 0, 12, mao, 37, 220, C.ink, 'center'); ctx.restore(); });
    if (u >= 1) P.marca(ctx, x+116, y-34, true, lt-t0-1.7, 18); });
}, {tag:[9,'ESTRAGO GRANDE? DEGRAU BAIXO'], sfx:[[.3,'thud'],[1.2,'pop'],[2.8,'ding'],[3.1,'pop'],[4.7,'ding'],[5,'pop'],[6.6,'ding'],[6.9,'pop'],[8.5,'ding']], poses:[[0,'think','think'],[8.8,'happy','happy']]}));

S.push(Motor.resumo({ ch:3, itens:[{t:'DEGRAU 1', a:'sugere', b:''},{t:'DEGRAU 2', a:'prepara', b:''},{t:'DEGRAU 3', a:'faz e avisa', b:''},{t:'DEGRAU 4', a:'sozinho', b:''}], proxima:'COMECE NO DEGRAU 2' }));
Motor.aula({ cenas:S, capitulos:['O que é','Como funciona','Na prática','Resumo'] });
})();
