/* ==========================================================================
   PEÇAS — desenhos e personagens reutilizados em todas as aulas, e os moldes
   prontos das aulas de "mão na massa".
   Carregar depois de motor.js. Tudo fica em Motor.P (peças) e Motor.molde.
   ========================================================================== */
(() => {
'use strict';
const M = Motor;
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, dropBounce, impact, mulberry,
  strokeOpen, card, withPop, text, tw, words, headline, typeTokens, tokLen, typed, tag, bubble,
  rr, gear, icon, curve, ptAt, poseChain, drawFigure, shadow } = M;
const TEAL = '#2f7d6a', OURO = '#a8741a', KRAFT = '#fbf3e4';

/* ───── utilidades ───── */
const voo = (P, u) => ptAt(P, eio(clamp(u)));
/** desenha `fn` caindo do alto e amassando ao tocar a base (x, base) no tempo t0 */
function cai(ctx, lt, t0, x, base, fn, altura = 360){
  const h = dropBounce(lt - t0, altura);
  if (h === null) return false;
  const sq = impact(lt - t0, altura);
  ctx.save(); ctx.translate(x, base - h); ctx.scale(1+sq*.4, 1-sq); ctx.translate(-x, -base);
  fn(); ctx.restore();
  return true;
}
/** seta curva à mão com anotação */
function nota(ctx, lt, t0, txt, x, y, alvo, o = {}){
  if (alvo) strokeOpen(ctx, curve([x + (o.dx ?? 0), y - 34], [lerp(x, alvo[0], .5) + (o.curva ?? 20), lerp(y - 34, alvo[1], .5)], alvo, 16), at(lt, t0, .3), {seed:(x+y)%97, lw:3.2, color:o.cor || C.coral, arrow:true});
  words(ctx, txt, x, y, F.hand(700, o.t || 32), lt, t0 + .1, {align:o.al || 'center', stagger:.035, color:o.corTexto});
}
function frase(ctx, lt, t0, l1, l2, x = 800, y = 214){
  words(ctx, l1, x, y, F.hand(700,34), lt, t0, {align:'center', stagger:.03});
  if (l2) words(ctx, l2, x, y + 38, F.hand(700,34), lt, t0 + .25, {align:'center', stagger:.03, color:C.coral});
}

/* ───── objetos ───── */
function envelope(ctx, x, y, w, h, o = {}){
  const ab = clamp(o.aberto || 0);
  const aba = () => {
    const ay = y + h*.46*(1 - 2*ab);
    ctx.beginPath(); ctx.moveTo(x+2, y+2); ctx.lineTo(x+w/2, ay); ctx.lineTo(x+w-2, y+2); ctx.closePath();
    ctx.fillStyle = ab > .5 ? '#efe2c8' : '#f6ebd5'; ctx.fill(); ctx.lineWidth=3.6; ctx.strokeStyle=C.ink; ctx.lineJoin='round'; ctx.stroke();
  };
  if (o.aba !== false && ab > .5) aba();
  if (o.carta){ ctx.save(); ctx.translate(0, -(o.puxa || 0)); o.carta(); ctx.restore(); }
  card(ctx, x, y, w, h, {seed:o.seed || 900, r:10, fill:o.fill || KRAFT, lw:4});
  ctx.save(); ctx.lineWidth=2.4; ctx.strokeStyle='rgba(29,26,24,.3)'; ctx.beginPath(); ctx.moveTo(x+8, y+h-8); ctx.lineTo(x+w/2, y+h*.58); ctx.lineTo(x+w-8, y+h-8); ctx.stroke(); ctx.restore();
  if (o.aba !== false && ab <= .5) aba();
}
function carta(ctx, x, y, w, h, linhas, n, fonte){
  card(ctx, x, y, w, h, {seed:950, r:6, fill:C.white, lw:3.2});
  if (!linhas){ for (let i=0;i<4;i++) strokeOpen(ctx, [[x+20, y+28+i*22],[x+w-(i===3 ? 90 : 24), y+28+i*22]], 1, {seed:951+i, lw:3, color:'#d8d0c6'}); return; }
  let m = n;
  linhas.forEach((ln,i) => { typeTokens(ctx, ln, x+18, y+34+i*30, fonte || F.mono(500,19), m, false); m -= tokLen(ln); });
}
function envelopinho(ctx, x, y, rot, fill){
  ctx.save(); ctx.translate(x,y); ctx.rotate(rot);
  rr(ctx,-24,-16,48,32,5); ctx.fillStyle=fill || C.white; ctx.fill(); ctx.lineWidth=3.2; ctx.strokeStyle=C.ink; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-22,-13); ctx.lineTo(0,3); ctx.lineTo(22,-13); ctx.lineWidth=2.6; ctx.stroke();
  ctx.restore();
}
/** envelope pequeno voando por um caminho P de t0 a t0+d */
function viaja(ctx, lt, P, t0, d, fill, rotSinal = 1){
  const e = at(lt, t0, d);
  if (e > 0 && e < 1){ const q = voo(P, e); envelopinho(ctx, q[0], q[1], rotSinal*Math.sin(e*9)*.15, fill); }
}
function adesivo(ctx, x, y, nome, valor, tau, rot0, fill, tam = 19){
  if (tau < 0) return 0;
  const f = F.mono(600, tam), w = tw(ctx, nome + (valor ? ' ' + valor : ''), f) + 28, h = tam*2 + 4;
  const k = spring(tau, 2.6, .45), s = 1 + .8*(1 - k);
  ctx.save(); ctx.globalAlpha *= clamp(tau/.1);
  ctx.translate(x + w/2, y + h/2); ctx.rotate(rot0 + (1-k)*.35); ctx.scale(s, s); ctx.translate(-(x + w/2), -(y + h/2));
  card(ctx, x, y, w, h, {seed:960 + nome.length, r:8, fill: fill || C.cream, lw:3.2});
  typeTokens(ctx, [[nome, C.coral], [valor ? ' ' + valor : '', C.ink]], x+14, y + h/2 + tam*.36, f, 999, false);
  ctx.restore();
  return w;
}
function selo(ctx, x, y, txt, cor, k){
  withPop(ctx, x, y, k, () => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(.06);
    ctx.setLineDash([3,4]); rr(ctx, -46, -40, 92, 80, 4); ctx.fillStyle=C.white; ctx.fill(); ctx.lineWidth=3; ctx.strokeStyle=C.ink; ctx.stroke(); ctx.setLineDash([]);
    rr(ctx, -36, -30, 72, 60, 3); ctx.fillStyle=cor; ctx.fill(); ctx.lineWidth=2.4; ctx.stroke();
    text(ctx, txt, 0, 8, F.mono(700, txt.length > 4 ? 15 : 20), C.ink, 'center');
    ctx.restore();
  });
}
function carimbo(ctx, x, y, txt, cor, tau, rot = -.14, tam = 30){
  if (tau < 0) return;
  const mk = clamp(spring(tau, 3, .6)), f = F.mono(700, tam), w = tw(ctx, txt, f) + 40;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1.4 - .4*mk, 1.4 - .4*mk); ctx.globalAlpha *= .9*mk;
  card(ctx, -w/2, -tam*1.05, w, tam*2.1, {seed:970, r:10, fill:null, color:cor, lw:5});
  text(ctx, txt, 0, tam*.36, f, cor, 'center');
  const R = mulberry(77); ctx.fillStyle = C.white;
  for (let i=0;i<50;i++) ctx.fillRect(-w/2 + R()*w, -tam + R()*tam*2, 1.5+R()*2.5, 1.5+R()*2.5);
  ctx.restore();
}
function lupa(ctx, x, y){
  ctx.save(); ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(x+28, y+28); ctx.lineTo(x+62, y+62); ctx.lineWidth=10; ctx.strokeStyle=C.ink; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, 38, 0, 7); ctx.fillStyle='rgba(255,255,255,.35)'; ctx.fill(); ctx.lineWidth=4.4; ctx.stroke();
  ctx.beginPath(); ctx.arc(x-10, y-12, 14, Math.PI*1.1, Math.PI*1.6); ctx.lineWidth=3; ctx.strokeStyle='rgba(255,255,255,.9)'; ctx.stroke();
  ctx.restore();
}
function marca(ctx, x, y, ok, tau, r = 18){
  if (tau < 0) return;
  withPop(ctx, x, y, sp(tau, 0, 2.6, .5), () => {
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = ok ? '#e2efe6' : C.coralSoft; ctx.fill(); ctx.lineWidth=3; ctx.strokeStyle=C.ink; ctx.stroke();
    const s = r/18;
    if (ok) strokeOpen(ctx, [[x-8*s,y],[x-2*s,y+7*s],[x+9*s,y-7*s]], 1, {seed:980, lw:4, color:C.green});
    else { strokeOpen(ctx, [[x-7*s,y-7*s],[x+7*s,y+7*s]], 1, {seed:981, lw:4, color:C.coral}); strokeOpen(ctx, [[x+7*s,y-7*s],[x-7*s,y+7*s]], 1, {seed:982, lw:4, color:C.coral}); }
  });
}
function celular(ctx, x, y, w, h, seed = 940){
  card(ctx, x, y, w, h, {seed, r:Math.min(36, w*.16), lw:4.4});
  ctx.save(); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(x+w/2-18, y+20); ctx.lineTo(x+w/2+18, y+20); ctx.stroke(); ctx.restore();
}
/** servidor (armário com gavetas e luzes). cx = centro, base = chão. o: { w, h, rotulo, estado:'ok'|'erro'|'fumaca'|'ocupado' } */
function servidor(ctx, cx, base, T, o = {}){
  const w = o.w || 220, h = o.h || 340, x = cx - w/2, y = base - h, n = Math.max(2, Math.round((h - 40)/104));
  card(ctx, x, y, w, h, {seed:o.seed || 180, r:14, fill:'#f4efe7'});
  const gh = (h - 20 - (n-1)*12)/n;
  for (let u=0;u<n;u++){
    const gy = y + 14 + u*(gh + 12);
    card(ctx, x+16, gy, w-32, gh - 4, {seed:(o.seed||180)+1+u, r:10, lw:3.2});
    ctx.save(); ctx.lineWidth=3; ctx.strokeStyle=C.ink; for (let v=0;v<3;v++){ ctx.beginPath(); ctx.moveTo(x+32, gy+20+v*12); ctx.lineTo(x+w*.45, gy+20+v*12); ctx.stroke(); } ctx.restore();
    for (let j=0;j<3;j++){
      const pisca = o.estado === 'ocupado' ? Math.sin(T*14 + u*1.7 + j*2.3) > 0 : Math.sin(T*(5+u) + u*1.7 + j*2.3) > -.1;
      const cor = o.estado === 'erro' || o.estado === 'fumaca' ? (j === 0 ? C.coral : '#d8d2c8') : pisca ? (j===0 ? C.green : C.amber) : '#d8d2c8';
      ctx.beginPath(); ctx.arc(x + w - 70 + j*18, gy + gh/2 - 2, 6.5, 0, 7); ctx.fillStyle=cor; ctx.fill(); ctx.lineWidth=2.6; ctx.strokeStyle=C.ink; ctx.stroke();
    }
  }
  if (o.rotulo !== false) text(ctx, o.rotulo || 'SERVIDOR', cx, y - 14, F.mono(700,19), C.ink, 'center');
  if (o.estado === 'fumaca'){
    for (let k=0;k<4;k++){ const f = (T*.45 + k/4) % 1; ctx.save(); ctx.globalAlpha = (1-f)*.7; ctx.beginPath(); ctx.arc(x + w*.7 + Math.sin(f*6 + k)*14, y - 10 - f*120, 12 + f*22, 0, 7); ctx.fillStyle='#d8d2c8'; ctx.fill(); ctx.lineWidth=2.6; ctx.strokeStyle=C.ink; ctx.stroke(); ctx.restore(); }
  }
}
function porta(ctx, x, y, w, h, abre, seed = 733){
  card(ctx, x-6, y-6, w+12, h+6, {seed, r:8, fill:'#efe6da', lw:3.4});
  if (abre > .01){ ctx.save(); rr(ctx, x, y, w, h, 4); ctx.fillStyle='#fbe3a6'; ctx.fill(); ctx.restore(); }
  const ww = w*(1 - abre*.82);
  ctx.save(); rr(ctx, x, y, ww, h, 4); ctx.fillStyle=C.white; ctx.fill(); ctx.lineWidth=3.2; ctx.strokeStyle=C.ink; ctx.stroke();
  ctx.beginPath(); ctx.arc(x+ww-12, y+h*.55, 4, 0, 7); ctx.fillStyle=C.ink; ctx.fill(); ctx.restore();
}
function relogio(ctx, x, y, r, T, vel = 1){
  ctx.save(); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.lineCap='round';
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle=C.white; ctx.fill(); ctx.stroke();
  for (let i=0;i<12;i++){ const a = i/12*Math.PI*2; ctx.beginPath(); ctx.moveTo(x+Math.cos(a)*r*.8, y+Math.sin(a)*r*.8); ctx.lineTo(x+Math.cos(a)*r*.9, y+Math.sin(a)*r*.9); ctx.lineWidth=2.4; ctx.stroke(); }
  const a1 = T*vel*.4 - Math.PI/2, a2 = T*vel*4 - Math.PI/2;
  ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+Math.cos(a1)*r*.45, y+Math.sin(a1)*r*.45); ctx.stroke();
  ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+Math.cos(a2)*r*.7, y+Math.sin(a2)*r*.7); ctx.strokeStyle=C.coral; ctx.stroke();
  ctx.beginPath(); ctx.arc(x,y,4,0,7); ctx.fillStyle=C.ink; ctx.fill();
  ctx.restore();
}
function sino(ctx, x, y, ang, s = 1){
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.lineJoin='round';
  ctx.beginPath(); ctx.moveTo(-30, 30); ctx.quadraticCurveTo(-28, -30, 0, -32); ctx.quadraticCurveTo(28, -30, 30, 30); ctx.closePath(); ctx.fillStyle=C.amber; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 30, 36, 8, 0, 0, 7); ctx.fillStyle=C.amberSoft; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 42, 7, 0, 7); ctx.fillStyle=C.ink; ctx.fill();
  ctx.beginPath(); ctx.arc(0, -38, 6, 0, 7); ctx.stroke();
  ctx.restore();
}
/** Cérebro no Pote (a IA). o: { pensa, olhos } */
function cerebro(ctx, x, y, T, o = {}){
  ctx.save(); ctx.translate(x, y); ctx.lineWidth=4; ctx.strokeStyle=C.ink; ctx.lineJoin='round'; ctx.lineCap='round';
  rr(ctx, -70, -60, 140, 150, 26); ctx.fillStyle='rgba(205,232,226,.55)'; ctx.fill(); ctx.stroke();
  for (let k=0;k<4;k++){ const f = (T*.5 + k/4) % 1; ctx.beginPath(); ctx.arc(-40 + k*26, 80 - f*120, 4 + f*3, 0, 7); ctx.lineWidth=2; ctx.globalAlpha = 1 - f; ctx.stroke(); ctx.globalAlpha = 1; }
  const b = 1 + Math.sin(T*2.2)*.03 + (o.pensa ? Math.sin(T*9)*.03 : 0);
  ctx.save(); ctx.scale(b, b); ctx.lineWidth=4;
  ctx.beginPath(); ctx.moveTo(-50, 20); ctx.bezierCurveTo(-64, -10, -40, -46, -10, -40); ctx.bezierCurveTo(10, -58, 52, -44, 50, -14); ctx.bezierCurveTo(66, 4, 50, 34, 30, 32); ctx.bezierCurveTo(10, 44, -30, 44, -50, 20); ctx.closePath();
  ctx.fillStyle='#f2b4a0'; ctx.fill(); ctx.stroke();
  ctx.lineWidth=2.6; ctx.beginPath(); ctx.moveTo(0, -38); ctx.quadraticCurveTo(-8, -6, 4, 28);
  ctx.moveTo(-34, -18); ctx.quadraticCurveTo(-20, -10, -30, 6); ctx.moveTo(24, -26); ctx.quadraticCurveTo(36, -12, 24, 4); ctx.moveTo(-20, 22); ctx.quadraticCurveTo(-10, 12, -6, 26); ctx.stroke();
  if (o.olhos !== false){ ctx.fillStyle=C.ink; ctx.beginPath(); ctx.arc(-14, -4, 4.5, 0, 7); ctx.arc(14, -4, 4.5, 0, 7); ctx.fill(); }
  ctx.restore();
  rr(ctx, -78, -78, 156, 22, 8); ctx.fillStyle=C.slate; ctx.fill(); ctx.lineWidth=4; ctx.stroke();
  ctx.restore();
}
/** Tomada Universal (MCP): régua com n tomadas; acesas = quantas estão ligadas */
function tomada(ctx, x, y, n, acesas, T){
  const w = 90 + n*80;
  card(ctx, x - w/2, y - 34, w, 68, {seed:990, r:22, fill:C.white, lw:4});
  for (let i=0;i<n;i++){
    const cx = x - w/2 + 80 + i*80, on = i < acesas;
    ctx.beginPath(); ctx.arc(cx, y, 22, 0, 7); ctx.fillStyle = on ? '#fbe3a6' : '#efe9df'; ctx.fill(); ctx.lineWidth=3.2; ctx.strokeStyle=C.ink; ctx.stroke();
    ctx.fillStyle=C.ink; ctx.fillRect(cx-9, y-6, 4, 12); ctx.fillRect(cx+5, y-6, 4, 12);
    if (on){ ctx.save(); ctx.globalAlpha = .4 + .2*Math.sin(T*4 + i); ctx.beginPath(); ctx.arc(cx, y, 32, 0, 7); ctx.strokeStyle=C.amber; ctx.lineWidth=4; ctx.stroke(); ctx.restore(); }
  }
  ctx.beginPath(); ctx.arc(x - w/2 + 34, y, 12, 0, 7); ctx.fillStyle=C.coral; ctx.fill(); ctx.lineWidth=3; ctx.stroke();
}
/** esteira de automação (trilho com roletes) */
function esteira(ctx, x0, x1, y, T, vel = 60){
  card(ctx, x0, y, x1 - x0, 26, {seed:913, r:13, fill:'#ece6dc', lw:3.6});
  const n = Math.floor((x1 - x0)/60);
  for (let i=0;i<n;i++){ const x = x0 + 20 + ((i*60 + T*vel) % (n*60)); if (x < x1 - 14){ ctx.beginPath(); ctx.arc(x, y+13, 6, 0, 7); ctx.lineWidth=2.4; ctx.strokeStyle=C.ink; ctx.stroke(); } }
}
/** estação da esteira: caixa com ícone, nome e luz acesa (k 0..1) */
function estacao(ctx, x, y, nome, cor, k, desenhaIcone, seed = 1000){
  const w = 170, h = 120;
  card(ctx, x - w/2, y - h/2, w, h, {seed, r:18, fill: k > .5 ? cor : C.white, lw: 3.6 + k*1.4});
  if (k > .02){ ctx.save(); ctx.globalAlpha = k*.5; ctx.beginPath(); ctx.arc(x, y, 100, 0, 7); const g = ctx.createRadialGradient(x, y, 20, x, y, 100); g.addColorStop(0,'rgba(255,214,120,.6)'); g.addColorStop(1,'rgba(255,214,120,0)'); ctx.fillStyle=g; ctx.fill(); ctx.restore(); }
  if (desenhaIcone) desenhaIcone(x, y - 14);
  text(ctx, nome, x, y + 44, F.mono(700,15), C.ink, 'center');
}
function planilha(ctx, x, y, w, linhas, o = {}){
  const cols = linhas[0].length, cw = w/cols, rh = o.rh || 38;
  card(ctx, x, y, w, rh*linhas.length, {seed:o.seed || 1010, r:8, fill:C.white, lw:3.4});
  ctx.save(); ctx.lineWidth=2; ctx.strokeStyle='rgba(29,26,24,.3)';
  for (let r=1;r<linhas.length;r++){ ctx.beginPath(); ctx.moveTo(x, y + r*rh); ctx.lineTo(x + w, y + r*rh); ctx.stroke(); }
  for (let c=1;c<cols;c++){ ctx.beginPath(); ctx.moveTo(x + c*cw, y); ctx.lineTo(x + c*cw, y + rh*linhas.length); ctx.stroke(); }
  ctx.restore();
  ctx.save(); rr(ctx, x+2, y+2, w-4, rh-2, 6); ctx.fillStyle=C.tealSoft; ctx.fill(); ctx.restore();
  linhas.forEach((ln, r) => ln.forEach((v, c) => { if (r > 0 && o.ate !== undefined && r > o.ate) return; text(ctx, String(v), x + c*cw + 12, y + r*rh + rh*.66, F.mono(r ? 500 : 700, o.tam || 15), r ? C.ink : C.ink); }));
}
function aviao(ctx, x, y, rot, s = 1){
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineWidth=3.2; ctx.strokeStyle=C.ink; ctx.lineJoin='round';
  ctx.beginPath(); ctx.moveTo(-26, -4); ctx.lineTo(28, -18); ctx.lineTo(4, 20); ctx.lineTo(-2, 4); ctx.closePath(); ctx.fillStyle=C.white; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-2, 4); ctx.lineTo(28, -18); ctx.stroke();
  ctx.restore();
}
function chave(ctx, x, y, rot, s = 1, cor = C.amberSoft){
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineWidth=3.4; ctx.strokeStyle=C.ink; ctx.lineCap='round';
  ctx.beginPath(); ctx.arc(-18, 0, 16, 0, 7); ctx.fillStyle=cor; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(-18, 0, 5, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-2, 0); ctx.lineTo(36, 0); ctx.moveTo(26, 0); ctx.lineTo(26, 11); ctx.moveTo(34, 0); ctx.lineTo(34, 8); ctx.stroke();
  ctx.restore();
}
function pulseira(ctx, x, y, cor, rot = 0, s = 1){
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineWidth=3.2; ctx.strokeStyle=C.ink;
  rr(ctx, -56, -14, 112, 28, 12); ctx.fillStyle=cor; ctx.fill(); ctx.stroke();
  rr(ctx, -16, -10, 32, 20, 5); ctx.fillStyle=C.white; ctx.fill(); ctx.stroke();
  ctx.restore();
}
function bolha(ctx, x, y, txt, k, o = {}){
  const f = F.hand(700, o.t || 30), w = tw(ctx, txt, f) + 40, h = (o.t || 30) + 34;
  withPop(ctx, x, y + h/2, k, () => {
    card(ctx, x - w/2, y, w, h, {seed:o.seed || 1020, r:20, fill:o.fill || C.white, lw:3.4});
    if (o.cauda !== false){ ctx.save(); ctx.beginPath(); const cx = x + (o.cauda || -w/4); ctx.moveTo(cx - 10, y + h - 2); ctx.lineTo(cx - 4, y + h + 18); ctx.lineTo(cx + 10, y + h - 2); ctx.closePath(); ctx.fillStyle = o.fill || C.white; ctx.fill(); ctx.lineWidth=3.2; ctx.strokeStyle=C.ink; ctx.stroke(); ctx.restore(); }
    text(ctx, txt, x, y + h/2 + (o.t || 30)*.33, f, o.cor || C.ink, 'center');
  });
}
function semaforo(ctx, x, y, acesa, T){
  ctx.save(); ctx.lineWidth=4; ctx.strokeStyle=C.ink;
  ctx.beginPath(); ctx.moveTo(x, y + 290); ctx.lineTo(x, GY); ctx.lineWidth=6; ctx.stroke(); ctx.lineWidth=4;
  rr(ctx, x - 50, y, 100, 290, 22); ctx.fillStyle='#4a4440'; ctx.fill(); ctx.stroke();
  const cores = [C.green, '#7aa7d9', C.amber, C.coral];
  for (let i=0;i<4;i++){
    const cy = y + 40 + i*70, on = acesa === i;
    if (on){ ctx.save(); ctx.globalAlpha = .45 + .15*Math.sin(T*6); ctx.beginPath(); ctx.arc(x, cy, 42, 0, 7); ctx.fillStyle = cores[i]; ctx.fill(); ctx.restore(); }
    ctx.beginPath(); ctx.arc(x, cy, 26, 0, 7); ctx.fillStyle = on ? cores[i] : '#6e6660'; ctx.fill(); ctx.lineWidth=3; ctx.stroke();
  }
  ctx.restore();
}

/* ───── personagens ───── */
/** pessoa genérica. o: { s, dir, hair, tunic, chave:[[t,pose,rosto]], props, seed } */
function pessoa(ctx, x, lt, T, o = {}){
  const {pose, face} = poseChain(o.chave || [[0,'idleR','smile']], lt);
  if (o.mod) o.mod(pose, lt, T);
  if (o.y === undefined || o.y === GY) shadow(ctx, x, o.s || .9, o.air || 0);   // sombra só para quem está no chão
  drawFigure(ctx, {x, y:o.y, s:o.s || .9, dir:o.dir || 1, pose, face, T, seed:o.seed || 7, hair:o.hair, tunic:o.tunic, props:o.props || {}, air:o.air || 0, squash:o.squash || 0, walkPh:o.walkPh || 0, walkAmp:o.walkAmp || 0});
}
function porteiro(ctx, x, lt, T, chave, dir = -1, o = {}){
  pessoa(ctx, x, lt, T, Object.assign({chave, dir, hair:'tuft', tunic:'#8f9bb3', seed:21, s:1, props:{tie:true}}, o));
  ctx.save(); const hy = (o.y ?? GY) - 290*(o.s || 1); ctx.translate(x, hy); ctx.scale(o.s || 1, o.s || 1);
  rr(ctx, -44, -22, 88, 20, 6); ctx.fillStyle='#4f5a73'; ctx.fill(); ctx.lineWidth=3.4; ctx.strokeStyle=C.ink; ctx.stroke();
  rr(ctx, -30, -46, 60, 28, 10); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -32, 6, 0, 7); ctx.fillStyle=C.amber; ctx.fill(); ctx.lineWidth=2.4; ctx.stroke();
  ctx.restore();
}
function carteiro(ctx, x, lt, T, chave, dir = 1, o = {}){
  pessoa(ctx, x, lt, T, Object.assign({chave, dir, hair:'curly', tunic:'#f2dca8', seed:31, s:.95}, o));
  const s = o.s || .95, y = (o.y ?? GY) - (o.air || 0);
  ctx.save(); ctx.translate(x, y); ctx.scale(s*dir, s); ctx.lineWidth=3.4; ctx.strokeStyle=C.ink;
  ctx.beginPath(); ctx.moveTo(-22, -205); ctx.lineTo(30, -120); ctx.stroke();
  rr(ctx, 6, -140, 52, 42, 8); ctx.fillStyle='#c4946e'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(6, -128); ctx.lineTo(58, -128); ctx.lineWidth=2.4; ctx.stroke();
  ctx.restore();
  ctx.save(); ctx.translate(x + 4*dir*s, y - 300*s); ctx.scale(s, s); ctx.lineWidth=3.4; ctx.strokeStyle=C.ink;
  rr(ctx, -36, -10, 76, 18, 6); ctx.fillStyle='#4f5a73'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(dir*34, 6, 22, 6, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.restore();
}

/* ═════════════ MOLDES ═════════════ */

/** Aula "mão na massa" (a gravação de tela usa esta página como roteiro animado).
   o: { capa, objetivo:[l1,l2], ferramentas:[{nome, cor, desc}], porque:[...], passos:[{titulo, detalhe}],
        apoio(ctx, lt, T) desenho de apoio opcional, checagem:'texto', desafio:'texto', resumo } */
function maoNaMassa(o){
  const S = [];
  S.push(M.capa(Object.assign({}, o.capa)));
  const ferr = o.ferramentas || [];
  S.push({ ch:0, path:[{t:0,x:190,dir:1}],
    poses:[[0,'idle','smile'],[.6,'present','o'],[3.4,'happy','happy']],
    sfx:[[.3,'pop'], ...ferr.map((_,i) => [1.2 + i*.35, 'thud']), [3.0,'scribble']],
    draw(ctx, lt, T){
      headline(ctx, 'O que vamos fazer', lt);
      frase(ctx, lt, .5, o.objetivo[0], o.objetivo[1], 960, 270);
      ferr.forEach((f, i) => {
        const x = 560 + (i % 4)*270, y = 420 + Math.floor(i/4)*170;
        cai(ctx, lt, 1.2 + i*.35, x, y + 120, () => {
          card(ctx, x - 120, y, 240, 120, {seed:1200+i, r:20, fill:f.cor || C.white, lw:3.8});
          text(ctx, f.nome, x, y + 50, F.mono(700,18), C.ink, 'center');
          text(ctx, f.desc, x, y + 88, F.hand(700,26), C.ink, 'center');
        }, 420);
      });
      tag(ctx, o.tagObjetivo || 'TUDO GRÁTIS · ABRA AS ABAS ANTES DE COMEÇAR', 1000, 792, sp(lt,3.4,2.4,.5), {seed:1210});
    } });
  S.push({ ch:1, path:[{t:0,x:118,dir:1}],
    poses:[[0,'idle','smile'],[.6,'point','o'],[3.2,'happy','happy']],
    sfx:[[.3,'pop'], ...o.porque.map((_,i) => [.9 + i*.6, 'pop'])],
    draw(ctx, lt, T){
      headline(ctx, 'Pra que serve este exercício', lt);
      o.porque.forEach((p, i) => {
        const y = 290 + i*112;
        withPop(ctx, 950, y + 44, sp(lt, .9 + i*.6, 2.4, .5), () => {
          card(ctx, 440, y, 1020, 88, {seed:1220+i, r:20, fill:[C.tealSoft, C.cream, C.coralSoft, C.lavSoft][i%4], lw:3.6});
          text(ctx, p, 480, y + 56, F.hand(700,34));
        });
        marca(ctx, 1420, y + 44, true, lt - (1.2 + i*.6));
      });
    } });
  const P = o.passos, porCena = 4, grupos = [];
  for (let i=0;i<P.length;i+=porCena) grupos.push(P.slice(i, i+porCena));
  grupos.forEach((g, gi) => {
    S.push({ ch:2, path:[{t:0,x:118,dir:1}],
      poses:[[0,'idle','smile'],[.5,'point','o'],[1 + g.length*1.1,'happy','happy']],
      sfx:[[.3,'pop'], ...g.map((_,i) => [.9 + i*1.1, 'tap']), ...g.map((_,i) => [1.6 + i*1.1, 'scribble'])],
      draw(ctx, lt, T){
        headline(ctx, grupos.length > 1 ? `Passo a passo (${gi+1}/${grupos.length})` : 'Passo a passo', lt);
        g.forEach((p, i) => {
          const n = gi*porCena + i + 1, y = 262 + i*118, k = sp(lt, .9 + i*1.1, 2.4, .5);
          withPop(ctx, 420, y + 50, k, () => {
            card(ctx, 400, y, o.apoio ? 760 : 1100, 100, {seed:1230 + n, r:20, lw:3.6});
            ctx.beginPath(); ctx.arc(446, y + 50, 26, 0, 7); ctx.fillStyle=C.amberSoft; ctx.fill(); ctx.lineWidth=3.4; ctx.strokeStyle=C.ink; ctx.stroke();
            text(ctx, String(n).padStart(2,'0'), 446, y + 58, F.mono(700,20), C.ink, 'center');
            text(ctx, p.titulo, 490, y + 42, F.serif(600,28));
            text(ctx, p.detalhe, 490, y + 78, F.mono(500,16), C.slate);
          });
          if (lt > 1.6 + i*1.1) strokeOpen(ctx, [[o.apoio ? 1120 : 1460, y + 50],[o.apoio ? 1130 : 1470, y + 60],[o.apoio ? 1150 : 1490, y + 30]], at(lt, 1.6 + i*1.1, .2), {seed:1240+i, lw:5, color:C.green});
        });
        if (o.apoio) o.apoio(ctx, lt, T, gi);
      } });
  });
  S.push({ ch:3, path:[{t:0,x:118,dir:1}],
    poses:[[0,'idle','smile'],[.6,'present','o'],[2.6,'happy','happy']],
    sfx:[[.3,'pop'],[1.0,'thud'],[2.0,'thud'],[2.6,'ding']],
    draw(ctx, lt, T){
      headline(ctx, 'Ponto de checagem e desafio', lt);
      cai(ctx, lt, .9, 700, 620, () => {
        card(ctx, 430, 300, 540, 320, {seed:1250, r:24, fill:'#e2efe6', lw:4});
        text(ctx, 'DEU CERTO SE…', 460, 344, F.mono(700,18), C.green);
        wrapTexto(ctx, o.checagem, 460, 400, 480, F.hand(700,34), 40);
        marca(ctx, 920, 330, true, lt - 1.6, 26);
      }, 440);
      cai(ctx, lt, 1.9, 1240, 620, () => {
        card(ctx, 1010, 300, 480, 320, {seed:1251, r:24, fill:C.cream, lw:4});
        text(ctx, 'DESAFIO', 1040, 344, F.mono(700,18), C.coral);
        wrapTexto(ctx, o.desafio, 1040, 400, 420, F.hand(700,34), 40);
      }, 440);
      tag(ctx, 'TRAVOU? VOLTE UM PASSO E COMPARE COM A TELA', 1000, 792, sp(lt,2.8,2.4,.5), {seed:1252});
    } });
  S.push(M.resumo(o.resumo));
  return S;
}
function wrapTexto(ctx, s, x, y, larg, fonte, lh, cor = C.ink){
  const pal = s.split(' '); let linha = '', yy = y;
  ctx.save(); ctx.font = fonte;
  pal.forEach((p) => { const t = linha ? linha + ' ' + p : p; if (ctx.measureText(t).width > larg && linha){ text(ctx, linha, x, yy, fonte, cor); linha = p; yy += lh; } else linha = t; });
  if (linha) text(ctx, linha, x, yy, fonte, cor);
  ctx.restore();
}

M.P = { TEAL, OURO, KRAFT, voo, cai, nota, frase, envelope, carta, envelopinho, viaja, adesivo, selo, carimbo, lupa, marca, celular, servidor,
  porta, relogio, sino, cerebro, tomada, esteira, estacao, planilha, aviao, chave, pulseira, bolha, semaforo, pessoa, porteiro, carteiro, wrapTexto };
M.molde = { maoNaMassa };
})();
