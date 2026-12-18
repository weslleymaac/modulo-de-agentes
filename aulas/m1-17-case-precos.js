/* Módulo 1 · Aula 17 — Case 3: agente monitor de preços (mão na massa) */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cartao, cabe, mao, mono, monoL, serifa, VERDE } = A;
function apoio(ctx, lt, T, g){
  withPop(ctx, 1360, 490, sp(lt,.4,2.2,.55), () => { card(ctx, 1190, 262, 340, 454, {seed:3600, r:18, fill:'#fbf8f2', lw:3.8}); text(ctx, g ? 'o teste do aviso' : 'o histórico', 1360, 304, mono(17), C.coral, 'center'); });
  if (!g) [['dia','preço + frete'],['seg','R$ 420'],['ter','R$ 418'],['qua','R$ 421'],['qui','R$ 372']].forEach(([a, b], i) => withPop(ctx, 1360, 360+i*70, sp(lt,.8+i*.5,2.4,.5), () => { card(ctx, 1206, 328+i*74, 308, 64, {seed:3601+i, r:10, fill:!i ? C.tealSoft : i === 4 ? C.amberSoft : C.white, lw:3.2}); text(ctx, a, 1226, 369+i*74, mono(17)); text(ctx, b, 1494, 370+i*74, i ? mao(33) : mono(17), C.ink, 'right'); }));
  else [['preço mudou','avisa',true,C.amberSoft],['nada mudou','fica quieto',false,VERDE]].forEach(([a, b, s, cor], i) => withPop(ctx, 1360, 420+i*186, sp(lt,.9+i*1.3,2.4,.5), () => { card(ctx, 1210, 330+i*188, 300, 168, {seed:3610+i, r:16, fill:cor, lw:3.6}); text(ctx, a, 1232, 372+i*188, mono(17)); text(ctx, b, 1232, 426+i*188, mao(38)); if (s) P.sino(ctx, 1458, 410, Math.sin(T*16)*.3, .85); else { A.cabeca(ctx, 1456, 612, .56, T, -1, 'happy'); } }));
}
const S = Motor.molde.maoNaMassa({
  capa:{ l1:'Agente monitor', l2a:'de', l2b:'preços', linha:'CASE 3  ·  MÃO NA MASSA  ·  BUILDERUP' },
  objetivo:['saber na hora certa que o preço caiu,','sem abrir o mesmo site todo dia'], tagObjetivo:'TRÊS PRODUTOS, ATÉ TRÊS LOJAS',
  ferramentas:[{nome:'UM AGENTE',cor:C.tealSoft,desc:'com tarefa agendada'},{nome:'TRÊS PRODUTOS',cor:C.amberSoft,desc:'com modelo exato'},{nome:'PLANILHA',cor:C.lavSoft,desc:'é a memória dele'},{nome:'PREÇO-ALVO',cor:C.cream,desc:'definido por você'}],
  porque:['ninguém confere o mesmo site todo dia','o histórico se monta sozinho','você fica sabendo antes de a promoção acabar','o agente só fala quando vale a pena'],
  passos:[{titulo:'Liste produto e modelo exato',detalhe:'nome parecido não é o mesmo produto'},{titulo:'Defina o preço-alvo',detalhe:'o valor em que você compraria sem pensar duas vezes'},{titulo:'Peça a primeira coleta',detalhe:'preço, frete, data e link, uma linha por loja'},{titulo:'Confira cada preço na página',detalhe:'nove linhas: três produtos em três lojas'},
    {titulo:'Escreva a regra do aviso',detalhe:'"caiu 10% ou chegou ao alvo? me chame. Senão, silêncio"'},{titulo:'Agende uma vez por dia',detalhe:'mais do que isso raramente muda a decisão'},{titulo:'Teste mudando a planilha',detalhe:'suba o preço anterior e veja o aviso chegar'},{titulo:'Teste o silêncio',detalhe:'rode sem mudança: ele precisa ficar quieto'}],
  apoio, checagem:'nove linhas conferidas, um aviso no teste, nenhum aviso quando nada mudou e o histórico crescendo a cada dia', desafio:'troque os produtos por um insumo da sua área. Quem precisa receber o aviso além de você?',
  resumo:{ itens:[{t:'01 · MODELO',a:'compare o',b:'mesmo produto'},{t:'02 · HISTÓRICO',a:'a planilha é',b:'a memória'},{t:'03 · REGRA',a:'10% ou alvo,',b:'senão silêncio'},{t:'04 · LIMITE',a:'ele avisa,',b:'você compra'}], proxima:'FIM DO MÓDULO 1 → INTEGRAÇÕES' } });
S.splice(3, 0, A.cenaFicha(['saber na hora certa, sem olhar todo dia','três produtos em até três lojas','histórico na planilha e aviso quando cai 10%','não compra','quando o produto some ou a página não abre'], {tag:'DEGRAU 4: SOZINHO, DENTRO DO LIMITE'}));
S.splice(S.length-2, 0, cena(3, 'Exemplo · comparar do jeito certo', (ctx, lt, T) => {
  A.tabela(ctx, lt, .3, 420, 272, [250, 270, 270, 290], ['','LOJA A','LOJA B','LOJA C'], [['PRODUTO','cadeira X200','cadeira X200','cadeira X210'],['PREÇO','R$ 390','R$ 365','R$ 340'],['FRETE','grátis','R$ 48','grátis'],['TOTAL','R$ 390','R$ 413','outro modelo']], {rh:74, t:34, t0:18, passo:.6, cores:[C.cream,C.tealSoft,C.lavSoft,C.coralSoft]});
  P.marca(ctx, 934, 280, true, lt-3.2, 22); P.marca(ctx, 1490, 280, false, lt-3.6, 22);
  withPop(ctx, 965, 684, sp(lt,4,2.4,.5), () => { card(ctx, 420, 650, 1090, 70, {seed:3620, r:16, fill:C.amberSoft, lw:3.4}); cabe(ctx, 'a loja proíbe coleta automática? respeite, e use API, feed ou o alerta oficial', 965, 696, mao, 33, 1050, C.ink, 'center'); });
}, {tag:[4.8,'O MAIS BARATO NA VITRINE NEM SEMPRE É O MAIS BARATO'], sfx:[[.3,'pop'],[.7,'tap'],[1.3,'tap'],[1.9,'tap'],[2.5,'tap'],[3.2,'ding'],[3.6,'click'],[4,'pop']]}));
Motor.aula({ cenas:S });
})();
