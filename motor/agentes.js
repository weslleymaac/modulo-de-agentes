/* ==========================================================================
   AGENTES — peças do curso de agentes: o Ajudante (cérebro no pote que ganhou
   corpo e mãos) e os objetos dele. Carregar depois de pecas.js. Fica em Motor.A.
   ========================================================================== */
(() => {
'use strict';
const M = Motor, P = M.P;
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ellPts, ptAt, strokeOpen, card, withPop,
  text, tw, words, headline, typeTokens, typed, tag, rr, gear, icon } = M;
const VERDE = '#e2efe6', MENTA = '#9fcfc0';

/* ───── texto ───── */
/** escreve diminuindo a letra até caber em `max` */
function cabe(ctx, s, x, y, fonte, tam, max, cor = C.ink, al = 'left', alpha = 1){
  let t = tam; while (t > 10 && tw(ctx, s, fonte(t)) > max) t -= 1;
  text(ctx, s, x, y, fonte(t), cor, al, alpha);
}
const mao = t => F.hand(700, t), mono = t => F.mono(700, t), monoL = t => F.mono(500, t), serifa = t => F.serif(600, t);
/** cartão com título (mono) e linhas à mão, que surge com um pulo */
function cartao(ctx, x, y, w, h, tit, linhas, k, o = {}){
  withPop(ctx, x + w/2, y + h/2, k, () => {
    card(ctx, x, y, w, h, {seed:o.seed || Math.round(x*3+y), r:o.r ?? 20, fill:o.fill || C.white, lw:o.lw || 3.8});
    const c = o.al !== 'left', tx = c ? x + w/2 : x + 24, al = c ? 'center' : 'left';
    let yy = y + (o.topo ?? 40);
    if (tit){ cabe(ctx, tit, tx, yy, mono, o.tt || 18, w - 40, o.corT || C.coral, al); yy += o.gap ?? 42; }
    (linhas || []).forEach((l, i) => cabe(ctx, l, tx, yy + i*(o.lh || 36), mao, o.t || 30, w - 40, o.cor || C.ink, al));
  });
}

/* ───── cena padrão: título, frase e etiqueta no lugar de sempre ───── */
/** cena(ch, titulo, draw, { x, dir, poses, sfx, frase:[t,l1,l2], tag:[t,texto], path }) */
function cena(ch, titulo, draw, o = {}){
  const sfx = (o.sfx || [[.3,'pop']]).slice();
  if (o.frase) sfx.push([o.frase[0], 'scribble']);
  if (o.tag) sfx.push([o.tag[0], 'pop']);
  const fim = o.tag ? o.tag[0] - .3 : 3.4;
  return { ch, path: o.path || [{t:0, x:o.x ?? 118, dir:o.dir ?? 1}],
    poses: o.poses || [[0,'idle','smile'],[.6,'present','o'],[Math.max(1.4, fim),'happy','happy']], sfx,
    draw(ctx, lt, T){
      headline(ctx, titulo, lt);
      draw(ctx, lt, T);
      if (o.frase) P.frase(ctx, lt, o.frase[0], o.frase[1], o.frase[2], o.frase[3] || 800, 202);
      if (o.tag) tag(ctx, o.tag[1], o.tag[2] || 960, 792, sp(lt, o.tag[0], 2.4, .5), {seed:o.seed || titulo.length*7, size: o.tag[1].length > 52 ? 17 : 20});
    }, front: o.front };
}

/* ───── o Ajudante ───── */
function cabeca(ctx, x, y, s, T, dir = 1, rosto = 'smile'){
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth=4.2; ctx.strokeStyle=C.ink; ctx.lineJoin='round'; ctx.lineCap='round';
  rr(ctx, -49, -50, 98, 100, 20); ctx.fillStyle='#e0f0eb'; ctx.fill(); ctx.stroke();
  for (let k=0;k<3;k++){ const f = (T*.5 + k/3) % 1; ctx.save(); ctx.globalAlpha *= (1 - f)*.8; ctx.beginPath(); ctx.arc(-30 + k*30, 42 - f*78, 2.6 + f*2, 0, 7); ctx.lineWidth=1.8; ctx.stroke(); ctx.restore(); }
  const b = 1 + Math.sin(T*2.2)*.025; ctx.save(); ctx.translate(0, 2); ctx.scale(b*.78, b*.78); ctx.lineWidth=4.4;
  ctx.beginPath(); ctx.moveTo(-50, 20); ctx.bezierCurveTo(-64,-10,-40,-46,-10,-40); ctx.bezierCurveTo(10,-58,52,-44,50,-14); ctx.bezierCurveTo(66,4,50,34,30,32); ctx.bezierCurveTo(10,44,-30,44,-50,20); ctx.closePath(); ctx.fillStyle='#f2b4a0'; ctx.fill(); ctx.stroke();
  ctx.lineWidth=2.8; ctx.beginPath(); ctx.moveTo(-4,-39); ctx.quadraticCurveTo(-9,-30,-4,-22); ctx.moveTo(-36,-20); ctx.quadraticCurveTo(-28,-16,-30,-8); ctx.moveTo(30,-28); ctx.quadraticCurveTo(38,-20,34,-12); ctx.stroke();
  const ox = dir*6, pisca = ((T*1.03 + 1.1) % 3.9) < .11; ctx.fillStyle=C.ink; ctx.lineWidth=4;
  [-14, 14].forEach(e => {
    ctx.beginPath();
    if (rosto === 'happy'){ ctx.arc(ox+e, -2, 6.5, Math.PI*1.1, Math.PI*1.9); ctx.stroke(); }
    else if (pisca){ ctx.moveTo(ox+e-5,-5); ctx.lineTo(ox+e+5,-5); ctx.stroke(); }
    else { ctx.arc(ox+e, -5, rosto === 'wow' ? 7 : 5.4, 0, 7); ctx.fill(); }
  });
  ctx.beginPath();
  if (rosto === 'o') ctx.arc(ox, 15, 5, 0, 7); else if (rosto === 'wow') ctx.ellipse(ox, 17, 6, 8, 0, 0, 7);
  else if (rosto === 'think'){ ctx.moveTo(ox-7, 17); ctx.quadraticCurveTo(ox, 12, ox+8, 16); } else ctx.arc(ox, 7, 11, .18*Math.PI, .82*Math.PI);
  ctx.stroke(); ctx.restore();
  rr(ctx, -56, -64, 112, 18, 7); ctx.fillStyle=C.slate; ctx.fill(); ctx.stroke();
  ctx.restore();
}
/** Ajudante em pé. chave = [[t,pose,rosto]…]. o: { s, cracha, props, rota:[[t,x]…], tunic, y } */
function ajudante(ctx, x, lt, T, chave, dir = 1, o = {}){
  const s = o.s || .95; let amp = 0, ph = 0;
  if (o.rota){ const r = anda(o.rota, lt); x = r.x; amp = r.amp; ph = r.ph; if (r.amp > .05) dir = r.dir; else dir = r.ult || dir; }
  chave = chave || [[0,'idleR','smile']];
  const face = M.poseChain(chave, lt).face, baseY = o.y ?? GY;
  P.pessoa(ctx, x, lt, T, {chave, dir, s, y:baseY, tunic:o.tunic || MENTA, seed:41, props:o.props || {}, walkAmp:amp, walkPh:ph});
  const bob = -Math.abs(Math.cos(ph))*5*amp*s;
  cabeca(ctx, x + dir*2*s, baseY - 262*s + bob, s, T, dir, face);
  if (o.cracha !== undefined && o.cracha !== false) cracha(ctx, x + dir*4*s, baseY - 158*s + bob, .42*s*(o.cracha === true ? 1 : o.cracha), true);
  return x;
}
/** posição de quem anda por pontos [[t,x],…] (cada trecho: do ponto i ao i+1) */
function anda(R, lt){
  if (lt <= R[0][0]) return {x:R[0][1], amp:0, ph:0, dir:1, ult:Math.sign((R[1]||R[0])[1]-R[0][1]) || 1};
  let dist = 0, ult = 1;
  for (let i=0;i<R.length-1;i++){
    const a = R[i], b = R[i+1], dx = b[1]-a[1];
    if (lt < b[0]){ const u = (lt-a[0])/(b[0]-a[0]), x = lerp(a[1], b[1], eio(u)); return {x, amp: dx ? Math.sin(Math.PI*u)*.95 : 0, ph:(dist+Math.abs(x-a[1]))/30, dir:Math.sign(dx)||ult, ult:Math.sign(dx)||ult}; }
    dist += Math.abs(dx); if (dx) ult = Math.sign(dx);
  }
  return {x:R[R.length-1][1], amp:0, ph:0, dir:ult, ult};
}
const gente = (ctx, x, lt, T, chave, dir = 1, o = {}) => P.pessoa(ctx, x, lt, T, Object.assign({chave: chave || [[0,'idleR','smile']], dir, hair:'bun', tunic:C.coralSoft, seed:11, s:.95}, o));

/* ───── as cinco peças ───── */
function manual(ctx, x, y, s = 1, tit = 'MANUAL'){
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  card(ctx, -46, -58, 92, 116, {seed:1501, r:8, fill:C.amberSoft, lw:4}); card(ctx, -46, -58, 16, 116, {seed:1502, r:5, fill:C.amber, lw:3});
  text(ctx, tit, 8, -22, mono(15), C.ink, 'center');
  for (let i=0;i<3;i++) strokeOpen(ctx, [[-18, 2+i*16],[10, 1+i*16],[32 - (i===2 ? 16 : 0), 2+i*16]], 1, {seed:1503+i, lw:2.6, color:C.slate});
  ctx.restore();
}
function maos(ctx, x, y, s = 1){   // martelo e chave cruzados
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle=C.ink; ctx.lineJoin='round'; ctx.lineCap='round';
  ctx.save(); ctx.rotate(-.75); ctx.lineWidth=3.6; rr(ctx, -7, -34, 14, 88, 5); ctx.fillStyle='#c4946e'; ctx.fill(); ctx.stroke(); rr(ctx, -30, -56, 60, 26, 6); ctx.fillStyle=C.capB; ctx.fill(); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.rotate(.75); ctx.lineWidth=3.6; rr(ctx, -7, -30, 14, 84, 5); ctx.fillStyle=C.tealSoft; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -42, 22, Math.PI*.2 - Math.PI/2 + .5, Math.PI*1.8 - Math.PI/2 - .5); ctx.lineTo(0, -44); ctx.closePath(); ctx.fillStyle=C.metal; ctx.fill(); ctx.stroke(); ctx.restore();
  ctx.restore();
}
function caderninho(ctx, x, y, s = 1, linhas){
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  card(ctx, -44, -56, 88, 112, {seed:1520, r:9, fill:C.lavSoft, lw:4});
  ctx.lineWidth=3; ctx.strokeStyle=C.ink; for (let i=0;i<5;i++){ ctx.beginPath(); ctx.arc(-44, -40+i*20, 6, 0, 7); ctx.fillStyle=C.white; ctx.fill(); ctx.stroke(); }
  if (linhas) linhas.forEach((l,i) => cabe(ctx, l, -28, -26+i*24, mao, 21, 68)); else for (let i=0;i<4;i++) strokeOpen(ctx, [[-26, -30+i*20],[4, -31+i*20],[30 - (i===3?18:0), -30+i*20]], 1, {seed:1521+i, lw:2.4, color:C.slate});
  ctx.restore();
}
function cracha(ctx, x, y, s = 1, mini){
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.lineJoin='round';
  if (!mini){ ctx.beginPath(); ctx.moveTo(-34, -92); ctx.lineTo(0, -52); ctx.lineTo(34, -92); ctx.lineWidth=7; ctx.strokeStyle=C.coral; ctx.stroke(); ctx.lineWidth=4; ctx.strokeStyle=C.ink; }
  card(ctx, -42, -50, 84, 104, {seed:1530, r:10, fill:C.white, lw:mini ? 7 : 4});
  ctx.beginPath(); ctx.arc(0, -12, 17, 0, 7); ctx.fillStyle=C.tealSoft; ctx.fill(); ctx.lineWidth=mini ? 6 : 3.4; ctx.stroke();
  strokeOpen(ctx, [[-24,24],[24,24]], 1, {seed:1531, lw:mini ? 7 : 4}); if (!mini) strokeOpen(ctx, [[-24,38],[10,38]], 1, {seed:1532, lw:3, color:C.slate});
  ctx.restore();
}
const PECAS = [['CÉREBRO','o modelo'],['MANUAL','as instruções'],['MÃOS','as ferramentas'],['CADERNINHO','a memória'],['CRACHÁ','os limites']];
const CORP = [C.coralSoft, C.amberSoft, C.tealSoft, C.lavSoft, '#f3ece2'];
function peca(ctx, i, x, y, s, T = 0){
  if (i === 0) cabeca(ctx, x, y + 6*s, s*.95, T, 0); else if (i === 1) manual(ctx, x, y, s); else if (i === 2) maos(ctx, x, y, s); else if (i === 3) caderninho(ctx, x, y, s); else cracha(ctx, x, y + 12*s, s);
}

/* ───── objetos de cena ───── */
/** arquivo de gavetas; abre = 0..1 na gaveta `g` */
function arquivo(ctx, x, base, abre = 0, o = {}){
  const w = o.w || 190, h = o.h || 330, n = 3, gh = (h - 24)/n, g = o.g ?? 1;
  card(ctx, x - w/2, base - h, w, h, {seed:1540, r:10, fill:'#e8ddcb', lw:4.4});
  for (let i=0;i<n;i++){
    const y = base - h + 12 + i*gh, d = i === g ? abre*26 : 0;
    if (d > 2) for (let k=0;k<4;k++) card(ctx, x - w/2 + 24 + k*34, y - 22 - (k%2)*8, 46, 44, {seed:1545+k, r:4, fill:[C.white, C.cream, C.tealSoft, C.white][k], lw:2.6});
    card(ctx, x - w/2 + 12 - d*.4, y + d, w - 24 + d*.8, gh - 10, {seed:1541+i, r:8, fill:i === g && abre > .3 ? C.amberSoft : '#f6ecd9', lw:3.4});
    rr(ctx, x - 22, y + d + gh*.42, 44, 12, 5); ctx.fillStyle=C.slate; ctx.fill(); ctx.lineWidth=2.6; ctx.strokeStyle=C.ink; ctx.stroke();
  }
  if (o.rotulo !== false) text(ctx, o.rotulo || 'ARQUIVO', x, base - h - 16 - (abre > .3 && g === 0 ? 30 : 0), mono(17), C.ink, 'center');
}
function papel(ctx, x, y, w, h, rot, txt, o = {}){
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
  card(ctx, -w/2, -h/2, w, h, {seed:o.seed || 1560, r:6, fill:o.fill || C.white, lw:3.2});
  const L = Array.isArray(txt) ? txt : txt ? [txt] : null;
  if (L) L.forEach((l,i) => cabe(ctx, l, 0, (o.t || 26)*.34 + (i - (L.length-1)/2)*(o.lh || 30), o.mono ? mono : mao, o.t || 26, w - 16, o.cor || C.ink, 'center'));
  else for (let i=0;i<3;i++) strokeOpen(ctx, [[-w/2+12, -h/2+16+i*h*.26],[w/2-12-(i===2?w*.25:0), -h/2+16+i*h*.26]], 1, {seed:1561+i, lw:2.6, color:'#d8d0c6'});
  ctx.restore();
}
function mesa(ctx, x, w, topo = 600, cor = '#e4c9a4'){
  ctx.save(); ctx.lineWidth=7; ctx.strokeStyle=C.ink; ctx.lineCap='round';
  [[-w/2+40,-w/2+28],[w/2-40,w/2-28]].forEach(([a,b]) => { ctx.beginPath(); ctx.moveTo(x+a, topo+20); ctx.lineTo(x+b, GY); ctx.stroke(); }); ctx.restore();
  card(ctx, x - w/2, topo, w, 26, {seed:1570, r:9, fill:cor, lw:4.2});
}
/** medidor horizontal (0..1) que esquenta de verde para coral */
function medidor(ctx, x, y, w, v, rotulo, o = {}){
  v = clamp(v); card(ctx, x, y, w, o.h || 30, {seed:o.seed || 1580, r:13, fill:C.white, lw:3.4});
  if (v > .02){ ctx.save(); rr(ctx, x+5, y+5, Math.max(16,(w-10)*v), (o.h || 30)-10, 8); ctx.fillStyle = o.cor || (v > .8 ? C.coral : v > .5 ? C.amber : C.teal); ctx.fill(); ctx.restore(); }
  if (rotulo) text(ctx, rotulo, x, y - 12, mono(o.t || 16), C.ink);
}
function calendario(ctx, x, y, s, cab, dia, o = {}){
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  card(ctx, -56, -56, 112, 116, {seed:1590, r:12, fill:C.white, lw:4}); rr(ctx, -54, -54, 108, 32, 9); ctx.fillStyle=o.cor || C.coral; ctx.fill(); ctx.lineWidth=3; ctx.strokeStyle=C.ink; ctx.stroke();
  cabe(ctx, cab, 0, -32, mono, 17, 96, C.white, 'center'); cabe(ctx, String(dia), 0, 36, serifa, 52, 96, C.ink, 'center');
  ctx.lineWidth=5; [-26,26].forEach(a => { ctx.beginPath(); ctx.moveTo(a,-66); ctx.lineTo(a,-46); ctx.stroke(); });
  ctx.restore();
}
/** janela de aplicativo */
function janela(ctx, x, y, w, h, tit, cor = C.tealSoft){
  card(ctx, x, y, w, h, {seed:1600, r:18, fill:C.white, lw:4.2});
  ctx.save(); rr(ctx, x+3, y+3, w-6, 46, 14); ctx.fillStyle=cor; ctx.fill(); ctx.restore();
  strokeOpen(ctx, [[x+4,y+50],[x+w/2,y+49],[x+w-4,y+50]], 1, {seed:1601, lw:3});
  [C.coral, C.amber, C.teal].forEach((c,i) => { ctx.beginPath(); ctx.arc(x+26+i*22, y+27, 7, 0, 7); ctx.fillStyle=c; ctx.fill(); ctx.lineWidth=2.4; ctx.strokeStyle=C.ink; ctx.stroke(); });
  cabe(ctx, tit, x + w/2 + 20, y + 33, mono, 17, w - 190, C.ink, 'center');
}
/** linha de conversa numa janela: quem = 'voce' | 'ele' | 'passo' */
function fala(ctx, x, y, w, quem, txt, k, rot){
  const voce = quem === 'voce', passo = quem === 'passo', f = passo ? monoL : mao, t = passo ? 17 : 27;
  const lw = Math.min(w, tw(ctx, txt, f(t)) + 44 + (passo ? 26 : 0)), bx = voce ? x + w - lw : x;
  withPop(ctx, bx + lw/2, y + 25, k, () => {
    card(ctx, bx, y, lw, 50, {seed:Math.round(y*3+lw), r:17, fill:voce ? C.coralSoft : passo ? '#f3ece2' : VERDE, lw:3});
    if (passo) gear(ctx, bx + 25, y + 25, 12, rot || 0, C.amber);
    cabe(ctx, txt, bx + (passo ? 46 : 22), y + 34, f, t, lw - (passo ? 60 : 40));
  });
}
/** pedido de aprovação; ok = 0..1 (apertou permitir) */
function aprovacao(ctx, x, y, w, tit, linhas, k, ok, o = {}){
  const h = 130 + linhas.length*38;
  withPop(ctx, x + w/2, y + h/2, k, () => {
    card(ctx, x, y, w, h, {seed:1610, r:22, fill:C.white, lw:4.2});
    cabe(ctx, tit, x + 28, y + 46, serifa, 30, w - 56);
    linhas.forEach((l,i) => cabe(ctx, l, x + 28, y + 88 + i*36, mao, 28, w - 56));
    card(ctx, x + 28, y + h - 64, w*.36, 46, {seed:1611, r:13, fill:C.white, lw:3}); cabe(ctx, o.nao || 'não', x + 28 + w*.18, y + h - 34, mono, 16, w*.32, C.ink, 'center');
    card(ctx, x + w - 28 - w*.4, y + h - 64, w*.4, 46, {seed:1612, r:13, fill:ok > .4 ? C.green : C.coral, lw:3}); cabe(ctx, o.sim || 'aprovar', x + w - 28 - w*.2, y + h - 34, mono, 16, w*.36, C.white, 'center');
  });
  return h;
}
function taximetro(ctx, x, y, valor, T, o = {}){
  card(ctx, x - 100, y - 60, 200, 120, {seed:1620, r:16, fill:'#4a4440', lw:4.2}); card(ctx, x - 80, y - 34, 160, 56, {seed:1621, r:8, fill:'#2d2926', lw:3});
  text(ctx, valor, x, y + 8, mono(30), o.cor || C.amber, 'center'); text(ctx, o.rot || 'TAXÍMETRO', x, y + 46, mono(14), C.white, 'center');
}
/** pista do ciclo: quatro estações; acesa = índice (ou -1). devolve a função posição(f 0..1) */
const EST = [['OLHAR', C.tealSoft], ['DECIDIR', C.amberSoft], ['AGIR', C.coralSoft], ['CONFERIR', C.lavSoft]];
function pista(ctx, cx, cy, rx, ry, acesa, k, o = {}){
  const pos = f => [cx + Math.cos(-Math.PI/2 + f*Math.PI*2)*rx, cy + Math.sin(-Math.PI/2 + f*Math.PI*2)*ry];
  const pts = ellPts(cx, cy, rx, ry, -Math.PI/2, Math.PI*1.5, 60), s = o.s || 1;
  strokeOpen(ctx, pts, k, {seed:1630, lw:46*s, color:'#e9e0d2', amp:.5, bamp:0}); strokeOpen(ctx, pts, k, {seed:1631, lw:3, color:C.slate, dash:[14,14], amp:.5});
  EST.forEach(([n, cor], i) => {
    const [x, y] = pos(i/4), on = acesa === i, e = clamp((k - i*.22)*5);
    withPop(ctx, x, y, e, () => {
      const w = 176*s, h = 64*s;
      if (on){ ctx.save(); ctx.globalAlpha = .5; ctx.beginPath(); ctx.ellipse(x, y, w*.66, h*.95, 0, 0, 7); ctx.fillStyle='#fbe3a6'; ctx.fill(); ctx.restore(); }
      card(ctx, x - w/2, y - h/2, w, h, {seed:1632+i, r:18*s, fill:on || o.todas ? cor : C.white, lw:on ? 5.4 : 3.6});
      text(ctx, n, x, y + 7*s, mono(19*s), C.ink, 'center');
    });
  });
  return pos;
}
/** degraus da escada: x0 = início, base no chão; devolve [x, y] do topo de cada um */
function escada(ctx, x0, n, w, alt, lt, t0, cores){
  const R = [];
  for (let i=0;i<n;i++){
    const h = alt*(i+1), x = x0 + i*w, k = eo(at(lt, t0 + i*.18, .45)), hh = h*k;
    if (hh > 4) card(ctx, x, GY - hh, w, hh, {seed:1640+i, r:8, fill:cores[i%cores.length], lw:4.2});
    R.push([x + w/2, GY - h]);
  }
  return R;
}
function estrela(ctx, x, y, r, cor = C.amber){ ctx.save(); ctx.translate(x,y); ctx.beginPath(); for (let i=0;i<10;i++){ const a = -Math.PI/2 + i*Math.PI/5, q = i%2 ? r*.45 : r; i ? ctx.lineTo(Math.cos(a)*q, Math.sin(a)*q) : ctx.moveTo(Math.cos(a)*q, Math.sin(a)*q); } ctx.closePath(); ctx.fillStyle=cor; ctx.fill(); ctx.lineWidth=3.2; ctx.strokeStyle=C.ink; ctx.lineJoin='round'; ctx.stroke(); ctx.restore(); }
function pasta(ctx, x, y, s, rot, cor = C.amberSoft){
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.lineJoin='round';
  ctx.beginPath(); ctx.moveTo(-70,-44); ctx.lineTo(-24,-44); ctx.lineTo(-10,-28); ctx.lineTo(70,-28); ctx.lineTo(70,50); ctx.lineTo(-70,50); ctx.closePath(); ctx.fillStyle=C.amber; ctx.fill(); ctx.stroke();
  card(ctx, -74, -16, 148, 68, {seed:1650, r:8, fill:cor, lw:4}); if (rot) cabe(ctx, rot, 0, 26, mono, 18, 130, C.ink, 'center');
  ctx.restore();
}
/** tabela: cab = colunas, linhas = [[…]]; a 1ª coluna é o rótulo. entra linha a linha a partir de t0 */
function tabela(ctx, lt, t0, x, y, larg, cab, linhas, o = {}){
  const rh = o.rh || 62, w0 = larg[0], W = larg.reduce((a,b) => a+b, 0), col = i => x + larg.slice(0,i).reduce((a,b) => a+b, 0);
  cab.forEach((c, i) => { if (c) withPop(ctx, col(i) + larg[i]/2, y + 22, sp(lt, t0 + i*.1, 2.4, .55), () => { card(ctx, col(i)+5, y, larg[i]-10, 46, {seed:1660+i, r:12, fill:(o.cores || [C.cream, C.tealSoft, C.amberSoft, C.lavSoft, C.coralSoft])[i%5], lw:3.2}); cabe(ctx, c, col(i)+larg[i]/2, y+30, mono, 17, larg[i]-26, C.ink, 'center'); }); });
  linhas.forEach((l, r) => { const yy = y + 56 + r*rh, k = sp(lt, t0 + .4 + r*(o.passo || .35), 2.4, .6);
    withPop(ctx, x + W/2, yy + rh/2, k, () => { card(ctx, x+5, yy, W-10, rh-8, {seed:1670+r, r:13, fill:C.white, lw:3});
      l.forEach((v, i) => i ? cabe(ctx, v, col(i)+larg[i]/2, yy+rh/2+5, mao, o.t || 25, larg[i]-18, C.ink, 'center') : cabe(ctx, v, x+22, yy+rh/2+3, mono, o.t0 || 16, w0-28, C.coral)); }); });
}

/* ───── a ficha do agente em um minuto (abre cada case) ───── */
function cenaFicha(itens, o = {}){
  const R = [['OBJETIVO', C.tealSoft], ['LÊ', C.cream], ['ENTREGA', C.amberSoft], ['NÃO FAZ', C.coralSoft], ['PARA E CHAMA', C.lavSoft]];
  return cena(1, 'A ficha do agente em um minuto', (ctx, lt, T) => {
    withPop(ctx, 950, 490, sp(lt,.3,2.2,.6), () => { card(ctx, 430, 262, 830, 478, {seed:1700, r:18, fill:C.white, lw:4.2}); });
    R.forEach(([n, cor], i) => withPop(ctx, 840, 320 + i*90, sp(lt, .8 + i*.6, 2.4, .55), () => {
      card(ctx, 452, 282 + i*90, 196, 74, {seed:1701+i, r:13, fill:cor, lw:3.2}); cabe(ctx, n, 550, 326 + i*90, mono, 19, 176, C.ink, 'center');
      const L = Array.isArray(itens[i]) ? itens[i] : [itens[i]];
      L.forEach((l, j) => cabe(ctx, l, 670, 328 + i*90 + (j - (L.length-1)/2)*32, mao, 29, 570));
    }));
    ajudante(ctx, 1400, lt, T, [[0,'idleR','o'],[2,'think','think'],[4,'happy','happy']], -1, {cracha:lt > 3.6, props:{notepad:lt > .8}});
  }, {sfx:[[.3,'thud'], ...R.map((_,i) => [.8+i*.6,'tap'])], tag:[4.2, o.tag || 'CINCO LINHAS ANTES DE COMEÇAR'], poses:[[0,'write','o'],[4,'happy','happy']]});
}

/* ───── aula de apresentação de um agente pronto (Claude, ChatGPT, Grok Bot, Muse) ───── */
function aparelho(ctx, tipo, x, y, s, T, cor = C.tealSoft){
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.lineJoin='round'; ctx.lineCap='round';
  const linhas = (x0, y0, w) => [0,1,2].forEach(i => { ctx.fillStyle=[C.coral,C.teal,C.amber][i]; rr(ctx, x0, y0+i*15, w*[1,.65,.82][i], 7, 3); ctx.fill(); });
  if (tipo === 'pc'){ rr(ctx,-84,-62,168,106,10); ctx.fillStyle=cor; ctx.fill(); ctx.stroke(); linhas(-58,-32,104); ctx.beginPath(); ctx.moveTo(-106,50); ctx.lineTo(106,50); ctx.lineTo(90,66); ctx.lineTo(-90,66); ctx.closePath(); ctx.fillStyle='#d9d4cc'; ctx.fill(); ctx.stroke(); }
  else if (tipo === 'cel'){ rr(ctx,-40,-72,80,140,15); ctx.fillStyle=C.white; ctx.fill(); ctx.stroke(); rr(ctx,-29,-52,58,94,6); ctx.fillStyle=cor; ctx.fill(); ctx.lineWidth=3; ctx.stroke(); linhas(-18,-30,36); ctx.beginPath(); ctx.arc(0,55,5,0,7); ctx.stroke(); }
  else if (tipo === 'web'){ ctx.beginPath(); ctx.arc(0,0,62,0,7); ctx.fillStyle=cor; ctx.fill(); ctx.stroke(); ctx.lineWidth=3; [24,50].forEach(r => { ctx.beginPath(); ctx.ellipse(0,0,r*.55+Math.sin(T)*3,62,0,0,7); ctx.stroke(); }); ctx.beginPath(); ctx.moveTo(-62,0); ctx.lineTo(62,0); ctx.moveTo(-52,-32); ctx.lineTo(52,-32); ctx.moveTo(-52,32); ctx.lineTo(52,32); ctx.stroke(); }
  else if (tipo === 'chat'){ rr(ctx,-84,-58,120,76,18); ctx.fillStyle=cor; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-58,16); ctx.lineTo(-62,40); ctx.lineTo(-34,17); ctx.fill(); ctx.stroke(); rr(ctx,-20,-14,104,66,18); ctx.fillStyle=C.white; ctx.fill(); ctx.stroke(); [0,1,2].forEach(i => { ctx.beginPath(); ctx.arc(8+i*24, 19+Math.sin(T*5-i)*4, 6, 0, 7); ctx.fillStyle=C.slate; ctx.fill(); }); }
  else if (tipo === 'nuvem'){ ctx.beginPath(); ctx.moveTo(-70,40); ctx.bezierCurveTo(-108,40,-100,-12,-62,-8); ctx.bezierCurveTo(-58,-60,10,-70,22,-26); ctx.bezierCurveTo(54,-46,92,-18,74,8); ctx.bezierCurveTo(100,14,94,40,66,40); ctx.closePath(); ctx.fillStyle=cor; ctx.fill(); ctx.stroke(); gear(ctx, -6, 6, 24, T, C.amber); }
  ctx.restore();
}
const PARTES_AG = ['quem é', 'onde usar', 'o que faz bem', 'no dia a dia', 'resumo'];
/** o: { nome, l1, l2a, l2b, empresa, cor, tunica, frase:[l1,l2], naoConfundir, onde:[[tipo,nome,nota]…], notaOnde, bem:{titulo,draw,frase,tag,sfx},
       sim:{titulo,linhas,frase}, exemplo:[[quem,texto]…], tagExemplo, antes:[[título,texto]…], extra:[cenas], itens, proxima } */
function agente(o){
  const S = [M.capa({ l1:o.l1, l2a:o.l2a, l2b:o.l2b, linha:'AGENTES QUE VOCÊ JÁ PODE USAR  ·  BUILDERUP', partes:PARTES_AG })];
  S.push(cena(0, 'Quem é: ' + o.nome, (ctx, lt, T) => {
    ajudante(ctx, 600, lt, T, [[0,'idleR','smile'],[.8,'waveL','happy'],[3,'point','happy']], 1, {s:1.2, tunic:o.tunica, cracha:true});
    P.bolha(ctx, 640, 290, 'oi! eu sou o ' + o.nome, sp(lt,.8,2.4,.5), {t:32, seed:2601, cauda:-30});
    withPop(ctx, 1150, 390, sp(lt,1.5,2.3,.55), () => { card(ctx, 830, 282, 660, 226, {seed:2602, r:24, fill:o.cor, lw:4.2}); text(ctx, 'FEITO POR ' + o.empresa.toUpperCase(), 862, 332, mono(19), C.coral); o.frase.forEach((l,i) => cabe(ctx, l, 862, 400+i*62, mao, 54, 600)); });
    if (o.naoConfundir) cartao(ctx, 830, 540, 660, 136, 'NÃO CONFUNDA', [o.naoConfundir], sp(lt,2.8,2.3,.55), {fill:C.white, al:'left', t:32, topo:46, gap:48});
  }, {tag:[3.8, o.tagQuem || 'AS MESMAS CINCO PEÇAS, OUTRO JEITO DE TRABALHAR'], sfx:[[.8,'pop'],[1.5,'pop'],[2.8,'pop']]}));
  S.push(cena(1, 'Onde você conversa com ele', (ctx, lt, T) => {
    const n = o.onde.length, w = Math.min(340, 1080/n-16), x0 = 965-(n*(w+16)-16)/2;
    o.onde.forEach(([tp, nm, nt], i) => { const x = x0+i*(w+16)+w/2; P.cai(ctx, lt, .5+i*.5, x, 650, () => { card(ctx, x-w/2, 300, w, 350, {seed:2610+i, r:22, fill:C.white, lw:4}); card(ctx, x-w/2+16, 316, w-32, 188, {seed:2614+i, r:14, fill:CORP[(i+1)%5], lw:3}); aparelho(ctx, tp, x, 410, Math.min(1, (w-50)/200), T, [C.tealSoft,C.amberSoft,C.lavSoft,C.coralSoft][(i+2)%4]); cabe(ctx, nm, x, 556, mono, 21, w-30, C.ink, 'center'); cabe(ctx, nt, x, 606, mao, 30, w-28, C.ink, 'center'); }, 420); });
  }, {tag:[.9+o.onde.length*.5+.8, o.notaOnde], sfx:o.onde.map((_,i) => [.9+i*.5,'thud'])}));
  S.push(cena(2, o.bem.titulo, o.bem.draw, {tag:o.bem.tag, sfx:o.bem.sfx, poses:o.bem.poses}));
  (o.navegador || []).forEach(c => S.push(c));
  S.push(cena(2, 'Onde ele pede a sua aprovação', (ctx, lt, T) => {
    ajudante(ctx, 540, lt, T, [[0,'idleR','smile'],[.7,'give','o'],[3,'happy','happy']], 1, {tunic:o.tunica, cracha:true});
    aprovacao(ctx, 720, 300, 480, o.sim.titulo, o.sim.linhas, sp(lt,.9,2.2,.55), at(lt,2.8,.2), {nao:'agora não', sim:'aprovar'});
    gente(ctx, 1390, lt, T, [[0,'idleR','think'],[2.4,'point','smile'],[3.2,'happy','happy']], -1); if (lt > 2.8) P.marca(ctx, 1200, 300, true, lt-2.8, 26);
    (o.sim.modos || []).forEach(([t,d,cor],i) => withPop(ctx, 960, 606+i*74, sp(lt,3.3+i*.3,2.4,.5), () => { card(ctx, 680, 574+i*74, 580, 62, {seed:2630+i, r:14, fill:cor, lw:3.2}); cabe(ctx, t, 700, 612+i*74, mono, 17, 130); cabe(ctx, d, 838, 614+i*74, mao, 28, 405); }));
  }, {sfx:[[.9,'pop'],[2.8,'click'],[2.9,'ding'],[3.3,'pop'],[3.6,'pop']]}));
  S.push(cena(3, 'Exemplo · um pedido do dia a dia', (ctx, lt, T) => {
    janela(ctx, 420, 272, 1090, 450, o.nome, o.cor);
    o.exemplo.forEach(([q, s], i) => fala(ctx, 452, 344+i*72, 1026, q, s, sp(lt,.8+i*.85,2.4,.5), T*2));
  }, {tag:[1.2+o.exemplo.length*.85, o.tagExemplo], sfx:[[.3,'pop'], ...o.exemplo.map(([q],i) => [.8+i*.85, q === 'passo' ? 'click' : 'pop'])]}));
  (o.proativo || []).forEach(c => S.push(c));
  S.push(cena(3, 'Antes de usar no trabalho', (ctx, lt, T) => {
    o.antes.forEach(([t, d], i) => { const y = 290+i*142, t0 = .6+i*.9; withPop(ctx, 960, y+60, sp(lt,t0,2.4,.55), () => { card(ctx, 430, y, 1070, 122, {seed:2640+i, r:20, fill:C.white, lw:3.8}); ctx.save(); rr(ctx, 456, y+38, 46, 46, 9); ctx.fillStyle=C.cream; ctx.fill(); ctx.lineWidth=3.6; ctx.strokeStyle=C.ink; ctx.stroke(); ctx.restore(); text(ctx, t, 530, y+48, mono(19), C.coral); cabe(ctx, d, 530, y+94, mao, 35, 940); }); strokeOpen(ctx, [[464,y+60],[476,y+74],[504,y+34]], at(lt,t0+.5,.25), {seed:2644+i, lw:6, color:C.green}); });
  }, {tag:[3.8,'TELAS, PLANOS E PREÇOS MUDAM: CONFIRA NO SITE OFICIAL'], sfx:[[.6,'pop'],[1.1,'scribble'],[1.5,'pop'],[2,'scribble'],[2.4,'pop'],[2.9,'scribble']]}));
  (o.extra || []).forEach(c => S.push(c));
  S.push(M.resumo({itens:o.itens, proxima:o.proxima}));
  M.aula({ cenas:S, capitulos:PARTES_AG.map(p => p[0].toUpperCase()+p.slice(1)) });
}

/* ───── blocos: uma ideia por bloco, quase sem texto ───── */
/** bloco grande: fundo colorido com desenho e um nome curto embaixo. o: { cor, sub, on, h } */
function bloco(ctx, x, y, w, h, nome, k, desenho, o = {}){
  withPop(ctx, x + w/2, y + h/2, k, () => {
    card(ctx, x, y, w, h, {seed:o.seed || Math.round(x*2 + y), r:24, fill:o.fundo || C.white, lw:o.on ? 6.4 : 4.2, color:o.borda || C.ink});
    const pe = o.sub ? 116 : nome ? 80 : 18, ah = h - pe - 18;
    ctx.save(); rr(ctx, x + 18, y + 18, w - 36, ah, 16); ctx.fillStyle = o.cor || C.cream; ctx.fill(); ctx.clip(); desenho(x + w/2, y + 18 + ah/2, y + 18 + ah); ctx.restore();
    if (nome) cabe(ctx, nome, x + w/2, y + h - pe + 50, serifa, o.t || 36, w - 32, o.corT || C.ink, 'center');
    if (o.sub) cabe(ctx, o.sub, x + w/2, y + h - 26, mao, 32, w - 32, C.coral, 'center');
  });
}
/** seta grossa entre blocos */
const seta = (ctx, x0, x1, y, p) => strokeOpen(ctx, [[x0, y],[(x0 + x1)/2, y - 5],[x1, y]], p, {seed:Math.round(x0), lw:7, color:C.coral, arrow:true, head:18});
/** tirinha "na prática": três quadros grandes ligados por setas. Q: [{ q:quem faz, nome, cor, d(ctx,cx,cy,base,lt,T) }] */
const PAPEIS = [['ELE PERCEBE', C.amberSoft], ['ELE FAZ', C.tealSoft], ['VOCÊ DECIDE', C.coralSoft]];
function tirinha(ch, titulo, Q, o = {}){
  const w = 324, g = 54, x0 = 440, p = o.passo || 1.5;
  return cena(ch, titulo, (ctx, lt, T) => Q.forEach((q, i) => {
    const x = x0 + i*(w + g), t0 = .5 + i*p, [quem, cor] = q.q ? [q.q, q.cor || C.cream] : PAPEIS[i];
    if (i) seta(ctx, x - g + 4, x - 8, 480, at(lt, t0 - .35, .3));
    bloco(ctx, x, 300, w, 390, q.nome, sp(lt, t0, 2.3, .55), (cx, cy, base) => q.d(ctx, cx, cy, base, lt - t0, T), {cor, seed:2900 + i});
    withPop(ctx, x + w/2, 296, sp(lt, t0 + .2, 2.4, .5), () => { const tw0 = tw(ctx, quem, mono(19)) + 40; card(ctx, x + w/2 - tw0/2, 274, tw0, 44, {seed:2910 + i, r:14, fill:C.white, lw:3.4}); text(ctx, quem, x + w/2, 303, mono(19), C.coral, 'center'); });
  }), Object.assign({sfx:Q.map((_, i) => [.5 + i*p, 'pop'])}, o));
}
/** navegador: janela com barra de endereço. Devolve a área útil */
function navegador(ctx, x, y, w, h, site, o = {}){
  card(ctx, x, y, w, h, {seed:o.seed || 2920, r:18, fill:C.white, lw:4.2});
  ctx.save(); rr(ctx, x+3, y+3, w-6, 58, 15); ctx.fillStyle = o.cor || C.tealSoft; ctx.fill(); ctx.restore();
  strokeOpen(ctx, [[x+4,y+62],[x+w/2,y+61],[x+w-4,y+62]], 1, {seed:2921, lw:3});
  [C.coral, C.amber, C.teal].forEach((c,i) => { ctx.save(); ctx.beginPath(); ctx.arc(x+26+i*22, y+32, 7, 0, 7); ctx.fillStyle=c; ctx.fill(); ctx.lineWidth=2.4; ctx.strokeStyle=C.ink; ctx.stroke(); ctx.restore(); });
  card(ctx, x+104, y+13, w-130, 38, {seed:2922, r:14, fill:C.white, lw:2.8}); cabe(ctx, site, x+122, y+39, monoL, 18, w-170, C.slate);
  return {x:x+18, y:y+76, w:w-36, h:h-92};
}
/** "redoma": um computador na nuvem com navegador próprio. sites: [[endereço, desenho(ctx,area,T)]] */
function redoma(ctx, x, y, w, h, lt, T, sites, o = {}){
  ctx.save(); [[.16,0,.17],[.4,-.05,.22],[.68,-.03,.2],[.88,.02,.15]].forEach(([a,b,r]) => { ctx.beginPath(); ctx.arc(x+w*a, y+h*(.1+b), w*r, 0, 7); ctx.fillStyle='#dfeaf2'; ctx.fill(); }); ctx.restore();
  card(ctx, x, y, w, h, {seed:2930, r:40, fill:'#dfeaf2', lw:4.4});
  const n = sites.length, i = Math.min(n-1, Math.max(0, Math.floor((lt-.8)/(o.passo || 1.5)))), q = lt-.8-i*(o.passo || 1.5);
  const a = navegador(ctx, x+30, y+34, w-60, h-64, sites[i][0], {cor:o.cor, seed:2931});
  ctx.save(); ctx.beginPath(); ctx.rect(a.x, a.y, a.w, a.h); ctx.clip(); sites[i][1](ctx, a, q, T); ctx.restore();
  return a;
}
/** página de loja: foto do produto, preço e botão */
const loja = (preco, cor, nome) => (ctx, a, q) => { const cx = a.x+a.w*.27, cy = a.y+a.h*.48; card(ctx, cx-92, cy-88, 184, 176, {seed:2940, r:14, fill:cor, lw:3.6}); ctx.save(); ctx.translate(cx, cy); card(ctx, -42, -56, 84, 62, {seed:2941, r:10, fill:C.white, lw:4}); card(ctx, -50, 6, 100, 22, {seed:2942, r:8, fill:C.white, lw:4}); [-38,38].forEach(v => strokeOpen(ctx, [[v,28],[v,66]], 1, {seed:2943+v, lw:5})); ctx.restore();
  const tx = a.x+a.w*.53; cabe(ctx, nome, tx, a.y+a.h*.3, mao, 42, a.w*.45); cabe(ctx, preco, tx, a.y+a.h*.3+74, serifa, 58, a.w*.45, C.coral); if (q > .5){ ctx.save(); ctx.beginPath(); ctx.ellipse(tx+tw(ctx, preco, serifa(58))/2, a.y+a.h*.3+55, (tw(ctx, preco, serifa(58))/2+26)*Math.min(1,(q-.5)*4), 44*Math.min(1,(q-.5)*4), 0, 0, 7); ctx.lineWidth=6; ctx.strokeStyle=C.green; ctx.stroke(); ctx.restore(); } };
/** cursor de mão/seta que clica (k de 0 a 1 mostra a onda do clique) */
function cursor(ctx, x, y, k = 0, s = 1){
  if (k > 0 && k < 1){ ctx.save(); ctx.globalAlpha *= 1-k; ctx.beginPath(); ctx.arc(x, y, 10+k*34, 0, 7); ctx.lineWidth=5; ctx.strokeStyle=C.coral; ctx.stroke(); ctx.restore(); }
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); [[0,0],[0,40],[10,31],[18,48],[26,44],[18,28],[31,28]].forEach(([a,b],i) => i ? ctx.lineTo(a,b) : ctx.moveTo(a,b)); ctx.closePath(); ctx.fillStyle=C.white; ctx.fill(); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.lineJoin='round'; ctx.stroke(); ctx.restore();
}

M.A = { redoma, loja, bloco, seta, tirinha, navegador, cursor, aparelho, agente, VERDE, MENTA, cabe, mao, mono, monoL, serifa, cartao, cena, cabeca, ajudante, anda, gente, manual, maos, caderninho, cracha, PECAS, CORP, peca,
  arquivo, papel, mesa, medidor, calendario, janela, fala, aprovacao, taximetro, EST, pista, escada, estrela, pasta, tabela, cenaFicha };
})();
