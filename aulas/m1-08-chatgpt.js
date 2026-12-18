/* Módulo 1 · Aula 08 — ChatGPT (OpenAI). Fatos consultados em 18/12/2026: ver OUTLINE.md, aula 08 */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cartao, cabe, mao, mono, monoL, serifa, VERDE } = A;
const TUN = '#9fc2b7';
A.agente({ nome:'ChatGPT', l1:'Conhecendo', l2a:'o', l2b:'ChatGPT', empresa:'OpenAI', cor:C.tealSoft, tunica:TUN,
  frase:['o chat que muita gente já usa,','com um lado que executa','tarefas longas'],
  naoConfundir:'o antigo "modo agente" saiu do ar: agora é Work',
  onde:[['pc','COMPUTADOR','app e navegador'],['web','WEB','a área se chama Work'],['cel','CELULAR','peça e acompanhe']],
  notaOnde:'WORK = TRABALHO DE AGENTE · CODEX = PROGRAMAÇÃO',
  bem:{ titulo:'O que ele faz bem: pesquisar e comparar', frase:[4.4,'ele usa um navegador na nuvem em sites compatíveis','e devolve a comparação pronta'], tag:[5.2,'VOCÊ RECEBE A TABELA, NÃO DEZ ABAS ABERTAS'], sfx:[[.3,'pop'],[.9,'click'],[1.7,'click'],[2.5,'click'],[3.4,'ding']],
    draw(ctx, lt, T){
      withPop(ctx, 560, 420, sp(lt,.2,2.3,.55), () => A.aparelho(ctx, 'nuvem', 560, 400, 1.75, T, C.tealSoft));
      ajudante(ctx, 560, lt, T, [[0,'laptop','o'],[3.4,'laptop','happy']], 1, {s:.8, tunic:TUN, props:{laptop:true}});
      ['proposta A','proposta B','proposta C'].forEach((s,i) => { const t0 = .9+i*.8, u = eio(at(lt,t0+.1,.5)), x = lerp(700, 830, u), y = 360+i*118; withPop(ctx, x, y, sp(lt,t0,2.4,.5), () => A.papel(ctx, x, y, 170, 84, -.04+i*.04, s, {t:32, fill:[C.cream,C.lavSoft,C.coralSoft][i]})); strokeOpen(ctx, curve([925,y],[980,y],[1030,478],10), at(lt,t0+.5,.3), {seed:2660+i, lw:3.6, color:C.coral}); });
      withPop(ctx, 1270, 480, sp(lt,3.3,2.3,.55), () => { P.planilha(ctx, 1040, 350, 460, [['','preço','prazo','frete'],['A','R$ 4.200','15 dias','incluso'],['B','R$ 3.900','30 dias','à parte'],['C','R$ 4.050','12 dias','incluso']], {seed:2665, rh:62, tam:17}); P.marca(ctx, 1500, 568, true, lt-3.9, 22); });
    } },
  sim:{ titulo:'Posso enviar este e-mail?', linhas:['para: fornecedor B','"consegue melhorar o prazo?"'], frase:['você aprova ou recusa na própria tela,','no momento em que a ação vai acontecer'], modos:[['HORÁRIO','uma tarefa que se repete',C.amberSoft],['EVENTO','chegou e-mail ou mensagem no Slack',C.lavSoft]] },
  exemplo:[['voce','quando chegar proposta de fornecedor, compare com as anteriores'],['passo','novo e-mail no Gmail: proposta da Alfa'],['passo','abrindo as três propostas anteriores'],['ele','a Alfa está 6% mais cara, mas entrega na metade do prazo'],['ele','quer que eu prepare uma resposta pedindo desconto?']],
  tagExemplo:'O E-MAIL CHEGOU E ELE COMEÇOU',
  antes:[['PLANO','Work é de planos pagos elegíveis, e a tela muda conforme o plano'],['TUTORIAIS','vídeos antigos mostram o "modo agente", que não existe mais'],['EMPRESA','confirme com a TI antes de ligar e-mail e arquivos']],
  itens:[{t:'01 · QUEM FAZ',a:'OpenAI',b:''},{t:'02 · ONDE',a:'computador, web',b:'e celular, em Work'},{t:'03 · FORÇA',a:'uso geral, do chat',b:'à tarefa longa'},{t:'04 · VOCÊ',a:'aprova as ações',b:'na tela'}],
  proxima:'A SEGUIR → GROK BOT' });
})();
