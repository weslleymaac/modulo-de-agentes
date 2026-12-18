/* Módulo 1 · Aula 07 — Claude (Anthropic). Fatos consultados em 18/12/2026: ver OUTLINE.md, aula 07 */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cartao, cabe, mao, mono, monoL, serifa, VERDE } = A;
const TUN = '#e6a98d';
A.agente({ nome:'Claude', l1:'Conhecendo', l2a:'o', l2b:'Claude', empresa:'Anthropic', cor:C.coralSoft, tunica:TUN,
  frase:['você descreve o resultado que quer;','ele planeja, trabalha em etapas','e devolve arquivos prontos'],
  naoConfundir:'Claude Code é o Claude para programação',
  onde:[['pc','COMPUTADOR','app para Mac e Windows'],['web','WEB','no navegador'],['cel','CELULAR','acompanhe de longe']],
  notaOnde:'O MODO AGENTE NASCEU COM O NOME COWORK',
  bem:{ titulo:'O que ele faz bem: arquivos', frase:[4.2,'recibos soltos entram,','planilha e apresentação saem'], tag:[5,'SKILLS ENSINAM O SEU JEITO UMA VEZ SÓ'], sfx:[[.3,'thud'],[1.2,'whoosh'],[1.7,'whoosh'],[2.2,'whoosh'],[3,'pop'],[3.7,'pop']],
    draw(ctx, lt, T){
      P.cai(ctx, lt, .2, 560, 560, () => A.pasta(ctx, 560, 500, 1.35, 'recibos'), 360);
      ajudante(ctx, 890, lt, T, [[0,'idleR','smile'],[1.2,'serve','o'],[3,'present','happy']], 1, {tunic:TUN, cracha:true});
      for (let i=0;i<4;i++){ const u = at(lt,1.1+i*.45,.7); if (u > 0 && u < 1){ const q = ptAt(curve([580,460],[720,330],[880,470],16), eio(u)); A.papel(ctx, q[0], q[1], 58, 72, Math.sin(u*6+i)*.3, null, {fill:[C.white,C.cream][i%2]}); } }
      withPop(ctx, 1290, 390, sp(lt,3,2.3,.55), () => P.planilha(ctx, 1090, 290, 400, [['data','loja','valor'],['03/11','Papelaria','82,50'],['09/11','Táxi','41,00'],['21/11','Correio','27,90']], {seed:2651, rh:46, tam:18}));
      withPop(ctx, 1290, 600, sp(lt,3.7,2.3,.55), () => { card(ctx, 1140, 506, 300, 190, {seed:2652, r:12, fill:C.white, lw:4}); text(ctx,'Gastos de novembro',1290,548,serifa(25),C.ink,'center'); [[60,C.teal],[95,C.coral],[42,C.amber]].forEach(([h,c],i) => card(ctx, 1190+i*74, 678-h, 48, h, {seed:2653+i, r:5, fill:c, lw:3})); });
    } },
  sim:{ titulo:'Posso mover 12 arquivos?', linhas:['da pasta Recibos','para pastas por mês'], frase:['você escolhe o modo de trabalho','e o que cada conector pode fazer'], modos:[['MANUAL','pergunta antes de agir',C.tealSoft],['AUTO','uma verificação barra ação arriscada',C.amberSoft]] },
  exemplo:[['voce','toda sexta, junte os relatórios desta pasta e monte o resumo da semana'],['passo','lendo 6 arquivos em Relatórios'],['passo','comparando com a semana passada'],['ele','resumo pronto! dois números mudaram bastante: quer que eu detalhe?'],['voce','quero, e deixe isso agendado para as 16h']],
  tagExemplo:'TAREFA AGENDADA: ELE COMEÇA SEM VOCÊ CHAMAR',
  antes:[['PLANO','o modo agente faz parte dos planos pagos'],['PASTA','dê acesso a uma pasta, nunca ao computador inteiro'],['EMPRESA','confirme com a TI que dados ele pode ler']],
  itens:[{t:'01 · QUEM FAZ',a:'Anthropic',b:'(era o Cowork)'},{t:'02 · ONDE',a:'computador, web',b:'e celular'},{t:'03 · FORÇA',a:'arquivos e',b:'documentos prontos'},{t:'04 · VOCÊ',a:'aprova no Manual,',b:'acompanha no Auto'}],
  proxima:'A SEGUIR → CHATGPT' });
})();
