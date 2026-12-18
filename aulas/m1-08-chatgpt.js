/* Módulo 1 · Aula 08 — ChatGPT (OpenAI). Fatos consultados em 18/12/2026: ver OUTLINE.md, aula 08 */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cartao, cabe, mao, mono, monoL, serifa, VERDE } = A;
const TUN = '#9fc2b7';
A.agente({ nome:'ChatGPT', l1:'Conhecendo', l2a:'o', l2b:'ChatGPT', empresa:'OpenAI', cor:C.tealSoft, tunica:TUN,
  frase:['o chat que você conhece,','agora com tarefa longa'],
  naoConfundir:'as abas Chat e Work estão virando uma conversa só',
  onde:[['pc','COMPUTADOR','app para Mac e Windows'],['web','WEB','no navegador'],['cel','CELULAR','peça e acompanhe']],
  notaOnde:'TUDO NA MESMA CONVERSA · CODEX = PROGRAMAÇÃO',
  bem:{ titulo:'O que ele faz bem: pesquisar e comparar', tag:[5.2,'VOCÊ RECEBE A TABELA, NÃO DEZ ABAS ABERTAS'], sfx:[[.3,'pop'],[.9,'click'],[1.7,'click'],[2.5,'click'],[3.4,'ding']],
    draw(ctx, lt, T){
      withPop(ctx, 560, 420, sp(lt,.2,2.3,.55), () => A.aparelho(ctx, 'nuvem', 560, 400, 1.75, T, C.tealSoft));
      ajudante(ctx, 560, lt, T, [[0,'laptop','o'],[3.4,'laptop','happy']], 1, {s:.8, tunic:TUN, props:{laptop:true}});
      ['proposta A','proposta B','proposta C'].forEach((s,i) => { const t0 = .9+i*.8, u = eio(at(lt,t0+.1,.5)), x = lerp(700, 830, u), y = 360+i*118; withPop(ctx, x, y, sp(lt,t0,2.4,.5), () => A.papel(ctx, x, y, 170, 84, -.04+i*.04, s, {t:32, fill:[C.cream,C.lavSoft,C.coralSoft][i]})); strokeOpen(ctx, curve([925,y],[980,y],[1030,478],10), at(lt,t0+.5,.3), {seed:2660+i, lw:3.6, color:C.coral}); });
      withPop(ctx, 1270, 480, sp(lt,3.3,2.3,.55), () => { P.planilha(ctx, 1040, 350, 460, [['','preço','prazo','frete'],['A','R$ 4.200','15 dias','incluso'],['B','R$ 3.900','30 dias','à parte'],['C','R$ 4.050','12 dias','incluso']], {seed:2665, rh:62, tam:17}); P.marca(ctx, 1500, 568, true, lt-3.9, 22); });
    } },
  sim:{ titulo:'Posso enviar este e-mail?', linhas:['para: fornecedor B','"consegue melhorar o prazo?"'], modos:[['HORÁRIO','uma tarefa que se repete',C.amberSoft],['EVENTO','chegou e-mail ou mensagem no Slack',C.lavSoft]] },
  exemplo:[['voce','quando chegar proposta de fornecedor, compare com as anteriores'],['passo','novo e-mail no Gmail: proposta da Alfa'],['passo','abrindo as três propostas anteriores'],['ele','a Alfa está 6% mais cara, mas entrega na metade do prazo'],['ele','quer que eu prepare uma resposta pedindo desconto?']],
  tagExemplo:'O E-MAIL CHEGOU E ELE COMEÇOU',
  proativo:[
    cena(3, 'Dot: o agente sempre ligado', (ctx, lt, T) => {
      A.bloco(ctx, 440, 280, 500, 430, 'trabalha na nuvem', sp(lt,.4,2.3,.55), (cx, cy, b) => {
        A.aparelho(ctx, 'nuvem', cx+120, cy-70, 1.1, T, C.white); ajudante(ctx, cx-70, lt, T, [[0,'laptop','o'],[2.4,'laptop','happy']], 1, {s:.74, y:b+2, tunic:TUN, props:{laptop:true}});
      }, {cor:C.tealSoft, sub:'com o seu computador desligado', seed:3830});
      [['pc','ChatGPT',C.tealSoft],['chat','Slack',C.lavSoft],['cel','ligação',C.amberSoft]].forEach(([tp, n, cor], i) => { const y = 280+i*148, t0 = 1.8+i*.8;
        withPop(ctx, 1280, y+66, sp(lt,t0,2.4,.5), () => { card(ctx, 1060, y, 440, 134, {seed:3832+i, r:22, fill:C.white, lw:4.2}); ctx.save(); rr(ctx, 1076, y+14, 150, 106, 14); ctx.fillStyle=cor; ctx.fill(); ctx.restore(); A.aparelho(ctx, tp, 1151, y+68, .6, T, tp === 'chat' ? C.amberSoft : C.lavSoft); text(ctx, n, 1254, y+80, serifa(40)); });
        strokeOpen(ctx, [[1052,y+67],[1002,y+67+(495-y-67)*.1],[952,y+67+(495-y-67)*.2]], at(lt,t0+.35,.3), {seed:3836+i, lw:6, color:C.coral, arrow:true, head:16}); });
    }, {tag:[4.6,'O MESMO DOT, COM A MESMA MEMÓRIA'], sfx:[[.4,'pop'],[1.8,'pop'],[2.6,'pop'],[3.4,'pop']]}),
    A.tirinha(3, 'Na prática: a fatura esquecida', [
      {nome:'ninguém enviou', d:(ctx, cx, cy, b, lt) => { A.papel(ctx, cx, cy-4, 176, 196, -.05, null, {seed:3840}); text(ctx, 'fatura', cx+2, cy+68, mao(46), C.ink, 'center'); P.marca(ctx, cx+88, cy-88, false, lt-.6, 28); }},
      {nome:'prepara o envio', d:(ctx, cx, cy, b, lt) => { const u = eio(at(lt,.5,.8)); A.papel(ctx, cx, lerp(cy-70, cy-34, u), 132, 130, 0, null, {seed:3841}); P.envelope(ctx, cx-104, cy-24, 208, 128, {seed:3842}); }},
      {nome:'aprova', d:(ctx, cx, cy, b, lt) => { const ok = lt > 1.3; P.envelope(ctx, cx-86, cy-104, 172, 112, {seed:3846}); card(ctx, cx-96, cy+50, 192, 66, {seed:3845, r:18, fill:ok ? C.green : C.coral, lw:4}); text(ctx, ok ? 'enviado' : 'enviar', cx, cy+92, mono(25), C.white, 'center'); A.cursor(ctx, lerp(cx+120,cx+72,eio(at(lt,.7,.5))), lerp(cy+146,cy+98,eio(at(lt,.7,.5))), at(lt,1.3,.5), 1.15); }},
    ], {tag:[5.2,'VOCÊ ESCOLHE: ELE FAZ, PERGUNTA OU DEIXA COM VOCÊ'], sfx:[[.5,'pop'],[1.1,'thud'],[2,'pop'],[3.5,'pop'],[4.8,'click']]}) ],
  antes:[['PLANO','tarefa longa e dot: nos planos pagos; a tela ainda está mudando'],['TUTORIAIS','muitos ainda mostram o "modo agente" e a aba Work'],['EMPRESA','confirme com a TI antes de ligar e-mail e arquivos']],
  itens:[{t:'01 · QUEM FAZ',a:'OpenAI',b:''},{t:'02 · ONDE',a:'computador, web',b:'e celular'},{t:'03 · FORÇA',a:'uso geral e um dot',b:'sempre ligado'},{t:'04 · VOCÊ',a:'aprova as ações',b:'na tela'}],
  proxima:'A SEGUIR → GROK BOT' });
})();
