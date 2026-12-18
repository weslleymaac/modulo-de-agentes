/* Módulo 1 · Aula 11 — Que trabalho merece um agente? A triagem do correio */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cartao, cabe, mao, mono, monoL, serifa, VERDE } = A;
const S = [];
S.push(Motor.capa({ l1:'Que trabalho é', l2a:'para um', l2b:'agente?', linha:'A TRIAGEM DA ROTINA  ·  BUILDERUP' }));

S.push(cena(0, 'Comece pela rotina, não pela ferramenta', (ctx, lt, T) => {
  const D = [['SEG',['somar os totais','responder status']],['TER',['cobrar retorno','responder status']],['QUA',['montar relatório','conferir anexos']],['QUI',['responder status','agendar reunião']],['SEX',['montar relatório','responder status']]];
  D.forEach(([d, L], i) => { const x = 420+i*220; withPop(ctx, x+102, 480, sp(lt,.3+i*.12,2.4,.55), () => { card(ctx, x, 284, 204, 420, {seed:3000+i, r:18, fill:C.white, lw:3.8}); card(ctx, x+14, 298, 176, 50, {seed:3005+i, r:12, fill:C.cream, lw:3}); text(ctx, d, x+102, 331, mono(20), C.ink, 'center'); });
    L.forEach((s, j) => { const rep = s === 'responder status', on = rep && lt > 3; P.cai(ctx, lt, 1+i*.3+j*.15, x+102, 480+j*150, () => { card(ctx, x+16, 372+j*150, 172, 126, {seed:3010+i*2+j, r:12, fill:on ? C.coralSoft : [C.tealSoft,C.lavSoft,C.amberSoft][(i+j)%3], lw:on ? 5.4 : 3.2}); const [a, ...b] = s.split(' '); text(ctx, a, x+102, 428+j*150, mao(32), C.ink, 'center'); cabe(ctx, b.join(' '), x+102, 466+j*150, mao, 32, 156, C.ink, 'center'); }, 300); }); });
}, {frase:[3.6,'o que se repete e incomoda','é o primeiro candidato'], tag:[4.2,'ANOTE UMA SEMANA ANTES DE ESCOLHER'], sfx:[[.3,'pop'],[.6,'pop'],[1.3,'thud'],[1.7,'thud'],[2.1,'thud'],[2.5,'thud'],[3,'ding']]}));

const CX = [['AUTOMAÇÃO','passos iguais',C.tealSoft],['AGENTE','caminho varia',C.amberSoft],['VOCÊ','é decisão sua',C.lavSoft],['LIXO','ninguém usa','#ddd6cc']];
const TR = [['somar os totais do mês',0],['decidir o orçamento do ano',2],['responder em que pé está cada solicitação',1],['relatório que ninguém lê',3]];
S.push(cena(1, 'A mesa de triagem', (ctx, lt, T) => {
  const X = i => 552+i*272;
  CX.forEach(([n, d, cor], i) => P.cai(ctx, lt, .2+i*.15, X(i), 720, () => { const ac = TR.findIndex(t => t[1] === i), on = lt > 2+ac*1.15; card(ctx, X(i)-122, 560, 244, 160, {seed:3030+i, r:16, fill:cor, lw:on ? 5.4 : 4}); card(ctx, X(i)-80, 580, 160, 14, {seed:3034+i, r:6, fill:C.ink, lw:2}); text(ctx, n, X(i), 646, mono(21), C.ink, 'center'); text(ctx, d, X(i), 690, mao(30), C.ink, 'center'); }, 300));
  TR.forEach(([s, k], i) => { const t0 = .9+i*1.15, a = at(lt, t0, .3), u = eio(at(lt, t0+.65, .5)); if (a <= 0 || u >= 1) return; const x = lerp(960, X(k), u), y = lerp(380, 570, u)-Math.sin(Math.PI*u)*70, e = 1-u*.6; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(e, e); ctx.rotate(Math.sin(u*5)*.1); card(ctx, -250, -52, 500, 104, {seed:3040+i, r:14, fill:C.white, lw:4}); cabe(ctx, s, 0, 12, mao, 38, 460, C.ink, 'center'); ctx.restore(); });
  TR.forEach(([s, k], i) => { const t0 = 2.1+i*1.15; withPop(ctx, X(k), 500, sp(lt,t0,2.4,.5), () => { card(ctx, X(k)-122, 440, 244, 104, {seed:3050+i, r:12, fill:C.white, lw:3.2}); P.wrapTexto(ctx, s, X(k)-106, s.length > 30 ? 470 : 486, 216, mao(s.length > 30 ? 25 : 29), s.length > 30 ? 30 : 34); }); });
}, {frase:[6,'cada trabalho vai para a caixa certa,','e alguns nem precisavam existir'], tag:[6.6,'NEM TODO TRABALHO É DE AGENTE'], sfx:[[.5,'thud'],[.9,'pop'],[1.6,'whoosh'],[2.05,'pop'],[2.75,'whoosh'],[3.2,'pop'],[3.9,'whoosh'],[4.35,'pop'],[5.05,'whoosh'],[5.5,'thud']]}));

const PG = [['Acontece sempre?','se é raro, faça na mão'],['O caminho varia?','se nunca varia, automatize'],['Dá para conferir?','sem conferência, sem confiança'],['Se errar, dá para desfazer?','se não dá, peça aprovação'],['A informação está acessível?','se não está, comece por ela']];
S.push(cena(2, 'Cinco perguntas antes de decidir', (ctx, lt, T) => {
  PG.forEach(([q, r], i) => { const y = 272+i*92, t0 = .4+i*.75; withPop(ctx, 965, y+40, sp(lt,t0,2.4,.55), () => { card(ctx, 420, y, 1090, 80, {seed:3060+i, r:18, fill:C.white, lw:3.6}); ctx.save(); ctx.beginPath(); ctx.arc(466, y+40, 25, 0, 7); ctx.fillStyle=[C.tealSoft,C.amberSoft,C.lavSoft,C.coralSoft,C.cream][i]; ctx.fill(); ctx.lineWidth=3.4; ctx.strokeStyle=C.ink; ctx.stroke(); ctx.restore(); text(ctx, String(i+1), 466, y+48, mono(22), C.ink, 'center'); cabe(ctx, q, 510, y+51, serifa, 33, 500); cabe(ctx, r, 1488, y+51, mao, 32, 440, C.coral, 'right', at(lt,t0+.4,.3)); }); });
}, {tag:[4.6,'CINCO RESPOSTAS BOAS = BOM CANDIDATO'], sfx:PG.map((_,i) => [.4+i*.75,'pop'])}));

S.push(cena(3, 'Exemplo · dois trabalhos, as mesmas perguntas', (ctx, lt, T) => {
  A.tabela(ctx, lt, .4, 420, 268, [300, 390, 390], ['','RESPONDER STATUS','ORÇAMENTO DO ANO'], [['ACONTECE?','todo dia','uma vez por ano'],['VARIA?','sim, cada pedido é um','sim, e depende de negociação'],['CONFERE?','sim, olhando o sistema','só meses depois'],['DESFAZ?','sim, corrigindo a resposta','é difícil voltar atrás'],['VEREDITO','bom para um agente','é de uma pessoa']], {rh:78, t:31, t0:17, passo:.6, cores:[C.cream, C.amberSoft, C.lavSoft]});
  P.marca(ctx, 1096, 280, true, lt-3.9, 22); P.marca(ctx, 1488, 280, false, lt-4.2, 22);
}, {tag:[4.6,'O AGENTE PODE AJUDAR NO ORÇAMENTO. DECIDIR, NÃO'], sfx:[[.4,'pop'],[.8,'tap'],[1.4,'tap'],[2,'tap'],[2.6,'tap'],[3.2,'tap'],[3.9,'ding'],[4.2,'click']]}));

S.push(cena(2, 'Alguns trabalhos só precisam deixar de existir', (ctx, lt, T) => {
  const n = Math.min(9, Math.floor(lt*4)), fora = lt > 4; A.mesa(ctx, 760, 300, 620);
  const u = eio(at(lt,4,.8)); for (let i=0;i<n;i++){ const x = lerp(760+((i*37)%17-8), 1290, u), y = lerp(600-i*24, 640, u)-Math.sin(Math.PI*u)*160; if (u < 1) A.papel(ctx, x, y, 190, 22, ((i*53)%9-4)*.01+u*(i-4)*.2, null, {fill:i%2 ? C.white : C.cream}); }
  if (!fora) text(ctx, 'relatório semanal', 760, 380-0, mao(32), C.ink, 'center', at(lt,2.2,.3)*(1-at(lt,3.8,.2)));
  gente(ctx, 500, lt, T, [[0,'write','smile'],[2.2,'scratch','o'],[4.2,'happy','happy']], 1, {s:.95});
  P.bolha(ctx, 1010, 330, 'quem lê isto?', sp(lt,2.4,2.4,.5)*(1-at(lt,4,.2)), {t:38, seed:3080, cauda:-90});
  P.bolha(ctx, 1290, 440, '…', sp(lt,3.1,2.4,.5)*(1-at(lt,4,.2)), {t:44, seed:3081, cauda:0});
  P.cai(ctx, lt, .6, 1290, GY, () => { ctx.save(); ctx.beginPath(); ctx.moveTo(1210,610); ctx.lineTo(1370,610); ctx.lineTo(1350,GY); ctx.lineTo(1230,GY); ctx.closePath(); ctx.fillStyle=C.metal; ctx.fill(); ctx.lineWidth=4.4; ctx.strokeStyle=C.ink; ctx.stroke(); [1255,1290,1325].forEach(x => { ctx.beginPath(); ctx.moveTo(x,632); ctx.lineTo(x,740); ctx.lineWidth=3; ctx.stroke(); }); ctx.restore(); card(ctx, 1198, 594, 184, 20, {seed:3082, r:8, fill:C.metal, lw:4}); }, 300);
  if (lt > 4.8) P.carimbo(ctx, 760, 520, 'NÃO PRECISAVA EXISTIR', C.coral, lt-4.8, -.06, 24);
}, {frase:[5.2,'antes de dar o trabalho a um agente,','pergunte quem sentiria falta dele'], tag:[5.8,'AGENTE BOM NÃO CONSERTA TRABALHO INÚTIL'], sfx:[[.3,'tap'],[.8,'tap'],[1.3,'tap'],[1.8,'tap'],[2.4,'pop'],[3.1,'pop'],[4,'whoosh'],[4.7,'thud'],[4.9,'ding']]}));

S.push(Motor.resumo({ itens:[{t:'01 · ROTINA', a:'anote o que', b:'se repete'},{t:'02 · CAMINHO', a:'varia? agente', b:'igual? automação'},{t:'03 · CONFERIR', a:'dá para checar', b:'e desfazer?'},{t:'04 · CORTAR', a:'ninguém usa?', b:'deixe de fazer'}], proxima:'COMECE NUM ATRITO QUE VOCÊ CONHECE' }));
Motor.aula({ cenas:S });
})();
