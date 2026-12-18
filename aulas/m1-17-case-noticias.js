/* Módulo 1 · Aula 17 — Case 2: agente de notícias (mão na massa) */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cartao, cabe, mao, mono, monoL, serifa, VERDE } = A;
function apoio(ctx, lt, T, g){
  withPop(ctx, 1360, 490, sp(lt,.4,2.2,.55), () => { card(ctx, 1190, 262, 340, 454, {seed:3500, r:18, fill:'#fbf8f2', lw:3.8}); text(ctx, g ? 'todo dia útil' : 'um item do resumo', 1360, 304, mono(17), C.coral, 'center'); });
  if (!g) [['TÍTULO','nova regra de frete'],['O QUE HOUVE','em duas linhas'],['POR QUE IMPORTA','muda o custo da área'],['DATA E LINK','hoje · fonte oficial']].forEach(([k, s], i) => withPop(ctx, 1360, 370+i*92, sp(lt,.8+i*.6,2.4,.5), () => { card(ctx, 1206, 326+i*94, 308, 82, {seed:3501+i, r:12, fill:[C.cream,C.tealSoft,C.coralSoft,C.lavSoft][i], lw:3.2}); text(ctx, k, 1222, 356+i*94, mono(15), C.slate); cabe(ctx, s, 1222, 392+i*94, mao, 31, 280); }));
  else { P.relogio(ctx, 1360, 410, 74, T, lt < 2 ? 3 : .2); text(ctx, '7h', 1360, 534, F.serif(600,46), C.ink, 'center', at(lt,1.6,.3)); if (lt > 2) withPop(ctx, 1360, 610, sp(lt,2,2.4,.5), () => { P.envelope(ctx, 1290, 560, 140, 92, {seed:3510}); P.sino(ctx, 1446, 560, Math.sin(T*16)*.3*(1-at(lt,3.2,.5)), .6); }); text(ctx, 'chegou sem você pedir', 1360, 694, mao(29), C.ink, 'center', at(lt,2.4,.3)); }
}
const S = Motor.molde.maoNaMassa({
  capa:{ l1:'Agente', l2a:'de', l2b:'notícias', linha:'CASE 2  ·  MÃO NA MASSA  ·  BUILDERUP' },
  objetivo:['receber cinco notícias que importam,','lidas em três minutos, antes de o dia começar'], tagObjetivo:'COMECE COM UM TEMA SÓ',
  ferramentas:[{nome:'UM AGENTE',cor:C.tealSoft,desc:'com busca na web'},{nome:'CINCO FONTES',cor:C.amberSoft,desc:'em que você confia'},{nome:'O FILTRO',cor:C.lavSoft,desc:'isto sim, isto não'},{nome:'HORÁRIO',cor:C.cream,desc:'tarefa agendada'}],
  porque:['ninguém abre dez sites todo dia','a mesma notícia não é lida cinco vezes','a novidade chega antes da reunião','você lê o que importa para a sua área'],
  passos:[{titulo:'Escolha tema e cinco fontes',detalhe:'sites que você já lê ou que o seu setor respeita'},{titulo:'Diga o que não interessa',detalhe:'o filtro vale tanto quanto o tema'},{titulo:'Defina o formato de cada item',detalhe:'título, o que houve, por que importa, data e link'},{titulo:'Rode uma vez agora',detalhe:'leia o resultado com olhos de editor'},
    {titulo:'Ajuste com dois exemplos',detalhe:'"isto sim, porque…" e "isto não, porque…"'},{titulo:'Confira os links',detalhe:'a matéria diz mesmo o que o resumo diz?'},{titulo:'Só então agende',detalhe:'7h, de segunda a sexta'},{titulo:'Revise depois de uma semana',detalhe:'que item você pulou todos os dias? corte'}],
  apoio, checagem:'todos os links abrem e confirmam o resumo, nada é velho ou repetido e a tarefa rodou sem ninguém chamar', desafio:'crie uma segunda versão para mudanças na legislação. Que fontes oficiais entram na lista?',
  resumo:{ itens:[{t:'01 · FONTES',a:'você escolhe,',b:'ele lê'},{t:'02 · FILTRO',a:'diga também',b:'o que não quer'},{t:'03 · LINK E DATA',a:'obrigatórios',b:'em cada item'},{t:'04 · HORÁRIO',a:'agende depois',b:'de testar'}], proxima:'BOM FILTRO É SABER O QUE DEIXAR DE FORA' } });
S.splice(3, 0, A.cenaFicha(['cinco notícias que importam, em três minutos','as fontes que você escolheu','um resumo às 7h dos dias úteis','não publica e não encaminha','quando uma fonte não abre'], {tag:'DEGRAU 3: ELE FAZ E AVISA'}));
S.splice(S.length-2, 0, cena(3, 'Exemplo · o filtro em ação', (ctx, lt, T) => {
  const N = [['nova regra de frete vale em janeiro',1],['a mesma regra, em outro site',0,'repetida'],['fornecedor abre fábrica na região',1],['10 frases para motivar o time',0,'não interessa'],['regra de 2024 "atualizada"',0,'é antiga'],['concorrente muda prazo de entrega',1]];
  text(ctx, 'CHEGOU', 640, 296, mono(19), C.coral, 'center', at(lt,.2,.3)); text(ctx, 'VAI PARA O RESUMO', 1290, 296, mono(19), C.green, 'center', at(lt,.2,.3));
  withPop(ctx, 960, 500, sp(lt,.3,2.3,.5), () => { ajudante(ctx, 965, lt, T, [[0,'idleR','smile'],[4.8,'happy','happy']], 1, {s:.85}); }); let k = 0;
  N.forEach(([s, ok, m], i) => { const y = 318+i*68, t0 = .5+i*.12, d = 1.5+i*.5, j = ok ? k++ : 0; withPop(ctx, 640, y+28, sp(lt,t0,2.4,.5), () => { ctx.save(); if (lt > d) ctx.globalAlpha *= ok ? .35 : .55; card(ctx, 420, y, 440, 58, {seed:3520+i, r:12, fill:lt > d && !ok ? C.coralSoft : C.white, lw:3}); cabe(ctx, s, 438, y+39, mao, 29, ok ? 404 : 270); ctx.restore(); if (lt > d && !ok){ strokeOpen(ctx, [[434,y+32],[560,y+29],[700,y+32]], at(lt,d,.25), {seed:3530+i, lw:4, color:C.coral}); text(ctx, m, 846, y+39, mao(26), C.coral, 'right', at(lt,d+.1,.2)); } });
    if (ok) withPop(ctx, 1290, 370+j*120, sp(lt,d,2.4,.5), () => { card(ctx, 1080, 326+j*124, 430, 106, {seed:3540+i, r:16, fill:VERDE, lw:3.6}); cabe(ctx, s, 1102, 372+j*124, mao, 32, 390); text(ctx, 'data · link · por que importa', 1102, 410+j*124, mono(15), C.slate); }); });
}, {tag:[5,'DIA SEM NOVIDADE? "NADA RELEVANTE HOJE" É BOA RESPOSTA'], sfx:[[.5,'pop'],[1.5,'ding'],[2,'click'],[2.5,'ding'],[3,'click'],[3.5,'click'],[4,'ding']]}));
Motor.aula({ cenas:S });
})();
