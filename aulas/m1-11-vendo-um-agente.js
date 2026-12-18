/* Módulo 1 · Aula 11 — Vendo um agente trabalhar (mão na massa): marcar cada passo na pista do ciclo */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cartao, cabe, mao, mono, monoL, serifa, VERDE } = A;
function apoio(ctx, lt, T, g){
  withPop(ctx, 1350, 480, sp(lt,.4,2.2,.55), () => { card(ctx, 1190, 262, 340, 454, {seed:2700, r:18, fill:'#fbf8f2', lw:3.8}); text(ctx, g ? 'compare' : 'marque a estação', 1360, 304, mono(17), C.coral, 'center'); });
  if (!g){ const i = lt < 1.5 ? -1 : Math.floor((lt-1.5)/1.1)%4; ctx.save(); A.pista(ctx, 1360, 430, 92, 78, i, at(lt,.6,.5), {s:.56}); ctx.restore(); ctx.save(); withPop(ctx,1360,434,sp(lt,1,2.4,.5),() => A.cabeca(ctx,1360,438,.5,T,1,'happy')); ctx.restore(); ['olhou o pedido','escolheu a agenda','consultou os dias','conferiu os horários'].forEach((s,k) => text(ctx, '· '+s, 1216, 572+k*36, mao(27), i === k ? C.coral : C.ink, 'left', at(lt,1.5+k*.4,.3))); }
  else { [['agenda ligada','"terça e quinta, às 15h"',true],['agenda desligada','"não consigo ver a sua agenda"',false]].forEach(([a,b,ok],k) => { const y = 330+k*186; withPop(ctx, 1360, y+80, sp(lt,1+k*1.2,2.4,.5), () => { card(ctx, 1210, y, 300, 164, {seed:2705+k, r:16, fill:ok ? VERDE : C.coralSoft, lw:3.4}); text(ctx, a, 1230, y+40, mono(17)); P.wrapTexto(ctx, b, 1230, y+86, 260, mao(31), 38); P.marca(ctx, 1484, y+26, ok, lt-1.4-k*1.2, 18); }); }); }
}
const S = Motor.molde.maoNaMassa({
  capa:{ l1:'Vendo um', l2a:'agente', l2b:'trabalhar', linha:'MÃO NA MASSA  ·  BUILDERUP' },
  objetivo:['pedir uma coisa simples a um agente de verdade','e enxergar cada volta do ciclo'],
  tagObjetivo:'USE O AGENTE QUE VOCÊ JÁ TEM',
  ferramentas:[{nome:'UM AGENTE',cor:C.tealSoft,desc:'um dos quatro'},{nome:'SUA AGENDA',cor:C.amberSoft,desc:'só para leitura'},{nome:'OS PASSOS',cor:C.lavSoft,desc:'que ele mostrar'},{nome:'A PISTA',cor:C.cream,desc:'da aula 03'}],
  porque:['ver o ciclo fora do desenho, na sua tela','descobrir que ferramenta ele usou, e por quê','sentir a diferença entre ter e não ter mãos','aprender a ler os passos antes de confiar'],
  passos:[{titulo:'Abra um dos quatro agentes',detalhe:'Claude, ChatGPT, Grok Bot ou Muse: o que você já tiver'},{titulo:'Ligue a agenda só para leitura',detalhe:'se ele oferecer escrita, deixe desligada por enquanto'},{titulo:'Peça as tardes livres',detalhe:'"que tardes livres eu tenho na semana que vem?"'},{titulo:'Abra os passos dele',detalhe:'marque em cada um: olhar, decidir, agir ou conferir'},
    {titulo:'Ache a ferramenta usada',detalhe:'costuma aparecer com o nome da agenda'},{titulo:'Confira na sua agenda',detalhe:'os horários livres são mesmo livres?'},{titulo:'Desligue a agenda e repita',detalhe:'o mesmo pedido, agora sem as mãos'},{titulo:'Compare as duas respostas',detalhe:'a segunda inventou, perguntou ou avisou que não vê?'}],
  apoio, checagem:'você apontou na tela uma ferramenta usada e o ponto em que o agente decidiu parar', desafio:'peça algo que precise de duas voltas: "a primeira tarde livre em que eu não tenha reunião de manhã"',
  resumo:{ itens:[{t:'01 · PASSOS',a:'abra e leia',b:'o que ele fez'},{t:'02 · FERRAMENTA',a:'veja qual usou',b:'e por quê'},{t:'03 · SEM MÃOS',a:'ele só conversa',b:'ou inventa'},{t:'04 · CONFIRA',a:'compare com',b:'a sua agenda'}], proxima:'A SEGUIR → QUE TRABALHO MERECE UM AGENTE?' } });
Motor.aula({ cenas:S });
})();
