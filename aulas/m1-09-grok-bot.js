/* Módulo 1 · Aula 09 — Grok Bot (xAI). Fatos consultados em 18/12/2026: ver OUTLINE.md, aula 09 */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cartao, cabe, mao, mono, monoL, serifa, VERDE } = A;
const TUN = '#b9b6dd';
A.agente({ nome:'Grok Bot', l1:'Conhecendo', l2a:'o', l2b:'Grok Bot', empresa:'xAI', cor:C.lavSoft, tunica:TUN,
  frase:['"colegas" de IA, cada um com','o próprio computador na nuvem,','que trabalham com você e a equipe'],
  naoConfundir:'Grok é o chat; Grok Bot é o agente',
  onde:[['pc','MAC','app no computador'],['cel','IPHONE','no bolso'],['chat','SLACK','no canal da equipe'],['chat','TEAMS','no canal da equipe']],
  notaOnde:'ELE ENTRA ONDE A EQUIPE JÁ CONVERSA',
  bem:{ titulo:'O que ele faz bem: trabalhar em equipe', frase:[4.8,'ele participa da reunião, anota o combinado','e um bot pode passar trabalho para outro'], tag:[5.6,'ENSINE UMA VEZ, POR DEMONSTRAÇÃO'], sfx:[[.3,'thud'],[1,'pop'],[1.8,'pop'],[2.6,'scribble'],[3.4,'whoosh'],[4.2,'ding']],
    draw(ctx, lt, T){
      gente(ctx, 540, lt, T, [[0,'idleR','smile'],[1,'point','o'],[2,'idleR','smile']], 1, {s:.85}); P.pessoa(ctx, 860, lt, T, {chave:[[0,'idleR','smile'],[1.8,'raise','o'],[2.8,'idleR','smile']], dir:-1, hair:'tuft', tunic:C.amberSoft, seed:9, s:.85});
      A.mesa(ctx, 700, 300, 620);
      P.bolha(ctx, 560, 400, 'eu mando até quinta', sp(lt,1,2.4,.5)*(1-at(lt,2.6,.3)), {t:27, seed:2670, cauda:-20}); P.bolha(ctx, 850, 340, 'eu reviso na sexta', sp(lt,1.8,2.4,.5)*(1-at(lt,2.9,.3)), {t:27, seed:2671, cauda:14});
      ajudante(ctx, 1080, lt, T, [[0,'idleR','smile'],[2.4,'carry','o'],[3.4,'give','happy']], 1, {s:.85, tunic:TUN, props:{notepad:lt > 1.4 && lt < 3.5}});
      P.bolha(ctx, 1080, 400, 'anotei os dois', sp(lt,2.6,2.4,.5)*(1-at(lt,4.6,.3)), {t:27, seed:2672, cauda:-10});
      ajudante(ctx, 1400, lt, T, [[0,'idleR','smile'],[4.2,'happy','happy']], -1, {s:.85, tunic:C.amberSoft});
      const u = at(lt,3.4,.8); if (u > 0) { const q = ptAt(curve([1160,570],[1250,440],[1340,570],16), eio(u)); A.papel(ctx, q[0], q[1], 84, 62, (1-u)*.4, ['cobrar','quinta'], {t:22, lh:22, fill:C.cream}); }
    } },
  sim:{ titulo:'Posso mandar o lembrete?', linhas:['para: João, no Slack','"falta enviar a planilha"'], frase:['ele percebe e sugere o que pode assumir;','você escolhe que ações precisam de um sim'], modos:[['COM SIM','enviar, gastar, apagar e publicar',C.coralSoft],['SOZINHO','pesquisar, resumir e rascunhar',C.tealSoft]] },
  exemplo:[['voce','participe da reunião de quinta, anote os combinados e me cobre os meus'],['passo','entrou na reunião e avisou quem participava'],['passo','separou 4 combinados: 2 são seus'],['ele','você ficou de enviar o orçamento até sexta'],['ele','já separei o modelo do mês passado: quer começar por ele?']],
  tagExemplo:'DOS QUATRO, É O QUE MAIS SE APRESENTA COMO PROATIVO',
  antes:[['PLANO','faz parte dos planos pagos, a partir do Premium'],['REUNIÃO','avise quem participa antes de o bot entrar e anotar'],['EMPRESA','pergunte à TI se ele pode entrar no Slack ou no Teams']],
  itens:[{t:'01 · QUEM FAZ',a:'xAI',b:''},{t:'02 · ONDE',a:'Mac, iPhone,',b:'Slack e Teams'},{t:'03 · FORÇA',a:'colega de equipe',b:'que toma iniciativa'},{t:'04 · VOCÊ',a:'define o que',b:'precisa de um sim'}],
  proxima:'A SEGUIR → MUSE' });
})();
