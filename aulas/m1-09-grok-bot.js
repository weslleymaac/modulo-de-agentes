/* Módulo 1 · Aula 09 — Grok Bot (xAI). Fatos consultados em 18/12/2026: ver OUTLINE.md, aula 09 */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cartao, cabe, mao, mono, monoL, serifa, VERDE } = A;
const TUN = '#b9b6dd';
A.agente({ nome:'Grok Bot', l1:'Conhecendo', l2a:'o', l2b:'Grok Bot', empresa:'xAI', cor:C.lavSoft, tunica:TUN,
  frase:['"colegas" de IA com um','computador na nuvem'],
  naoConfundir:'Grok é o chat; Grok Bot é o agente',
  onde:[['pc','MAC','app no computador'],['cel','IPHONE','no bolso'],['chat','SLACK','no canal da equipe'],['chat','TEAMS','no canal da equipe']],
  notaOnde:'ELE ENTRA ONDE A EQUIPE JÁ CONVERSA',
  bem:{ titulo:'O que ele faz bem: trabalhar em equipe', tag:[5.6,'ENSINE UMA VEZ, POR DEMONSTRAÇÃO'], sfx:[[.3,'thud'],[1,'pop'],[1.8,'pop'],[2.6,'scribble'],[3.4,'whoosh'],[4.2,'ding']],
    draw(ctx, lt, T){
      gente(ctx, 540, lt, T, [[0,'idleR','smile'],[1,'point','o'],[2,'idleR','smile']], 1, {s:.85}); P.pessoa(ctx, 860, lt, T, {chave:[[0,'idleR','smile'],[1.8,'raise','o'],[2.8,'idleR','smile']], dir:-1, hair:'tuft', tunic:C.amberSoft, seed:9, s:.85});
      A.mesa(ctx, 700, 300, 620);
      P.bolha(ctx, 560, 400, 'eu mando até quinta', sp(lt,1,2.4,.5)*(1-at(lt,2.6,.3)), {t:27, seed:2670, cauda:-20}); P.bolha(ctx, 850, 340, 'eu reviso na sexta', sp(lt,1.8,2.4,.5)*(1-at(lt,2.9,.3)), {t:27, seed:2671, cauda:14});
      ajudante(ctx, 1080, lt, T, [[0,'idleR','smile'],[2.4,'carry','o'],[3.4,'give','happy']], 1, {s:.85, tunic:TUN, props:{notepad:lt > 1.4 && lt < 3.5}});
      P.bolha(ctx, 1080, 400, 'anotei os dois', sp(lt,2.6,2.4,.5)*(1-at(lt,4.6,.3)), {t:27, seed:2672, cauda:-10});
      ajudante(ctx, 1400, lt, T, [[0,'idleR','smile'],[4.2,'happy','happy']], -1, {s:.85, tunic:C.amberSoft});
      const u = at(lt,3.4,.8); if (u > 0) { const q = ptAt(curve([1160,570],[1250,440],[1340,570],16), eio(u)); A.papel(ctx, q[0], q[1], 84, 62, (1-u)*.4, ['cobrar','quinta'], {t:22, lh:22, fill:C.cream}); }
    } },
  navegador:[
    cena(2, 'Ele tem um navegador só dele', (ctx, lt, T) => {
      withPop(ctx, 790, 470, sp(lt,.3,2.2,.6), () => A.redoma(ctx, 440, 300, 700, 400, lt, T, [['loja-a',A.loja('R$ 480', C.coralSoft, 'cadeira')],['loja-b',A.loja('R$ 415', C.tealSoft, 'cadeira')],['loja-c',A.loja('R$ 530', C.lavSoft, 'cadeira')]], {cor:C.lavSoft}));
      if (lt > 1) A.cursor(ctx, 930+Math.sin(T*1.1)*60, 600+Math.cos(T*.9)*16, (lt*.67)%1, 1.2);
      [[C.lavSoft,1240],[C.amberSoft,1340],[C.tealSoft,1440]].forEach(([cor, x], i) => withPop(ctx, x, 660, sp(lt,2.6+i*.25,2.4,.5), () => ajudante(ctx, x, lt, T, [[0,'idleR','smile'],[3.4,'happy','happy']], -1, {s:.62, tunic:cor})));
      P.bolha(ctx, 1340, 420, 'é de todos nós', sp(lt,3.4,2.4,.5), {t:38, seed:3600, cauda:-20});
    }, {tag:[4.4,'NA NUVEM: O SEU COMPUTADOR FICA LIVRE'], sfx:[[.3,'pop'],[1.6,'click'],[2.6,'pop'],[2.85,'pop'],[3.1,'pop'],[3.4,'ding']]}),
    A.tirinha(2, 'Na prática: três preços', [
      {q:'ELE ABRE', cor:C.lavSoft, nome:'três lojas', d:(ctx, cx, cy, b, lt, T) => ['480','415','530'].forEach((p, i) => withPop(ctx, cx, cy-90+i*86, sp(lt,.2+i*.35,2.4,.5), () => { card(ctx, cx-128, cy-124+i*86, 256, 72, {seed:3610+i, r:16, fill:i === 1 && lt > 1.6 ? VERDE : C.white, lw:3.6}); A.aparelho(ctx, 'web', cx-90, cy-88+i*86, .42, T, C.tealSoft); text(ctx, 'R$ '+p, cx+104, cy-74+i*86, mao(42), C.ink, 'right'); }))},
      {q:'ELE PARA', cor:C.amberSoft, nome:'"prove que é gente"', d:(ctx, cx, cy, b, lt, T) => { card(ctx, cx-122, cy-112, 244, 84, {seed:3620, r:14, fill:C.white, lw:4}); card(ctx, cx-102, cy-92, 44, 44, {seed:3621, r:8, fill:C.cream, lw:3.6}); text(ctx, 'não sou robô', cx-44, cy-58, mao(31)); A.cabeca(ctx, cx, cy+66, .95, T, 1, 'think'); }},
      {q:'VOCÊ ASSUME', cor:C.coralSoft, nome:'e devolve', d:(ctx, cx, cy, b, lt, T) => { gente(ctx, cx-50, lt, T, [[0,'idleR','smile'],[1,'point','o'],[2,'happy','happy']], 1, {s:.66, y:b+2}); withPop(ctx, cx+66, cy-60, sp(lt,.4,2.4,.5), () => { const ok = lt > 1.5; card(ctx, cx+2, cy-92, 130, 62, {seed:3630, r:16, fill:ok ? C.green : C.coral, lw:4}); text(ctx, ok ? 'pronto' : 'assumir', cx+67, cy-54, mono(20), C.white, 'center'); }); }},
    ], {tag:[5.6,'VOCÊ VÊ A TELA DELE E ENTRA QUANDO PRECISA'], sfx:[[.5,'pop'],[.9,'click'],[1.2,'click'],[2,'thud'],[3.5,'pop'],[5,'ding']]}) ],
  sim:{ titulo:'Posso mandar o lembrete?', linhas:['para: João, no Slack','"falta enviar a planilha"'], modos:[['COM SIM','o que você marcar: enviar, pagar…',C.coralSoft],['SOZINHO','pesquisar, resumir e rascunhar',C.tealSoft]] },
  exemplo:[['voce','participe da reunião de quinta, anote os combinados e me cobre os meus'],['passo','entrou na reunião e avisou quem participava'],['passo','separou 4 combinados: 2 são seus'],['ele','você ficou de enviar o orçamento até sexta'],['ele','já separei o modelo do mês passado: quer começar por ele?']],
  tagExemplo:'DOS QUATRO, É O QUE MAIS SE APRESENTA COMO PROATIVO',
  antes:[['ACESSOS','os bots dividem logins e cartão salvo: ligue só o necessário'],['PLANO','faz parte dos planos pagos, a partir do Premium'],['EMPRESA','pergunte à TI se ele pode entrar no Slack ou no Teams']],
  itens:[{t:'01 · QUEM FAZ',a:'xAI',b:''},{t:'02 · ONDE',a:'Mac, iPhone,',b:'Slack e Teams'},{t:'03 · FORÇA',a:'equipe e navegador',b:'próprio na nuvem'},{t:'04 · VOCÊ',a:'define o que',b:'precisa de um sim'}],
  proxima:'A SEGUIR → MUSE' });
})();
