/* Módulo 1 · Aula 10 — Muse (Meta) + os quatro lado a lado. Fatos consultados em 18/12/2026: ver OUTLINE.md, aula 10 */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cartao, cabe, mao, mono, monoL, serifa, VERDE } = A;
const TUN = '#e8cf8f';
A.agente({ nome:'Muse', l1:'Conhecendo', l2a:'o', l2b:'Muse', empresa:'Meta', cor:C.amberSoft, tunica:TUN,
  frase:['um agente pessoal que','cabe no WhatsApp'],
  naoConfundir:'Muse Spark é o modelo por trás dele', tagQuem:'CHEGOU AO BRASIL EM 3/12/2026, EM PORTUGUÊS',
  onde:[['chat','WHATSAPP','e Messenger'],['cel','APP','iPhone e Android'],['web','WEB','muse.ai'],['chat','REDES','Facebook e Instagram']],
  notaOnde:'PARA MAIORES DE 18 ANOS',
  bem:{ titulo:'O que ele faz bem: a vida fora do trabalho', tag:[5.8,'PREÇOS, PEDIDOS, VIAGENS E CONVERSA POR VOZ'], sfx:[[.3,'pop'],[.9,'pop'],[1.6,'pop'],[2.2,'scribble'],[4,'ding'],[4.2,'pop']],
    draw(ctx, lt, T){
      withPop(ctx, 620, 500, sp(lt,.2,2.3,.55), () => { P.celular(ctx, 480, 270, 280, 460, 2680); card(ctx, 498, 312, 244, 380, {seed:2681, r:12, fill:'#eef3ea', lw:3}); });
      A.fala(ctx, 510, 340, 222, 'voce', 'avise se cair', sp(lt,.9,2.4,.5)); A.fala(ctx, 510, 410, 222, 'ele', 'fico de olho!', sp(lt,1.6,2.4,.5)); A.fala(ctx, 510, 560, 222, 'ele', 'caiu 18%!', sp(lt,4.2,2.4,.4)); if (lt > 4) P.sino(ctx, 752, 290, Math.sin(T*18)*.3*(1-at(lt,5.2,.5)), .8);
      withPop(ctx, 1170, 480, sp(lt,1.9,2.3,.55), () => { card(ctx, 860, 290, 630, 400, {seed:2682, r:20, fill:C.white, lw:4}); text(ctx,'passagem São Paulo → Recife',892,340,mao(34)); strokeOpen(ctx, [[910,640],[1180,641],[1450,640]], 1, {seed:2683, lw:4}); strokeOpen(ctx, [[910,600],[1450,600]], 1, {seed:2684, lw:3, dash:[10,10], color:C.green}); text(ctx,'preço-alvo',916,590,mao(26),C.green); ['seg','ter','qua','qui','sex'].forEach((d,i) => text(ctx,d,930+i*125,674,mono(16),C.slate,'center')); });
      const L = [[930,420],[1055,400],[1180,440],[1305,470],[1430,618]]; strokeOpen(ctx, L.flatMap((p,i) => i ? [[lerp(L[i-1][0],p[0],.5),lerp(L[i-1][1],p[1],.5)],p] : [p]), at(lt,2.2,1.9), {seed:2685, lw:6, color:C.coral, amp:.4}); if (lt > 4) P.marca(ctx, 1430, 618, true, lt-4, 22);
    } },
  navegador:[
    cena(2, 'Navegador próprio, e você assiste', (ctx, lt, T) => {
      const assume = lt > 5, campo = [['filme','Estreia'],['dia','sábado']];
      withPop(ctx, 790, 470, sp(lt,.3,2.2,.6), () => A.redoma(ctx, 440, 300, 700, 400, lt, T, [['cinema', (c, a, q) => { campo.forEach(([r, v], i) => { const y = a.y+6+i*86; text(c, r, a.x+10, y+18, mono(19), C.slate); card(c, a.x+10, y+30, a.w-30, 54, {seed:3700+i, r:12, fill:C.white, lw:3.4}); text(c, v.slice(0, Math.floor(at(lt,1.4+i*1.1,.6)*v.length)), a.x+30, y+69, mao(42)); }); card(c, a.x+10, a.y+184, 200, 52, {seed:3703, r:14, fill:C.coral, lw:3.4}); text(c, 'buscar', a.x+110, a.y+218, mono(21), C.white, 'center'); }]], {cor:C.amberSoft}));
      if (lt > 1) A.cursor(ctx, lerp(900,700,eio(at(lt,3.5,.5))), lerp(lerp(480,566,eio(at(lt,2.1,.4))),628,eio(at(lt,3.5,.5))), at(lt,4.1,.5), 1.2);
      gente(ctx, 1400, lt, T, [[0,'idleR','smile'],[4.6,'point','o'],[5.6,'happy','happy']], -1);
      withPop(ctx, 1330, 350, sp(lt,4.4,2.4,.5), () => { card(ctx, 1180, 310, 310, 80, {seed:3710, r:20, fill:assume ? C.green : C.coral, lw:4.4}); text(ctx, assume ? 'você no controle' : 'assumir', 1335, 360, mono(assume ? 22 : 26), C.white, 'center'); });
      if (assume) P.carimbo(ctx, 950, 622, 'ELE ESPERA', C.coral, lt-5.1, -.06, 32);
    }, {tag:[5.8,'VOCÊ ASSUMIU? ELE PARA NA HORA'], sfx:[[.3,'pop'],[1.4,'type'],[2.5,'type'],[4.1,'click'],[4.4,'pop'],[5,'click'],[5.2,'thud']]}),
    A.tirinha(2, 'Na prática: ingresso de cinema', [
      {q:'ELE ABRE', cor:C.amberSoft, nome:'acha a sessão', d:(ctx, cx, cy, b, lt, T) => { A.aparelho(ctx, 'web', cx, cy-38, 1.2, T, C.tealSoft); text(ctx, 'sábado, 20h', cx, cy+96, mao(46), C.ink, 'center', at(lt,.6,.3)); }},
      {q:'ELE PREENCHE', cor:C.tealSoft, nome:'os seus dados', d:(ctx, cx, cy, b, lt) => [0,1,2].forEach(k => { card(ctx, cx-110, cy-112+k*78, 220, 56, {seed:3720+k, r:12, fill:C.white, lw:3.6}); strokeOpen(ctx, [[cx-86,cy-84+k*78],[cx+30+k*18,cy-84+k*78]], at(lt,.3+k*.35,.3), {seed:3723+k, lw:8, color:C.teal}); })},
      {q:'VOCÊ DECIDE', cor:C.coralSoft, nome:'aprova a compra', d:(ctx, cx, cy, b, lt) => { const ok = lt > 1.3; ctx.save(); ctx.translate(cx, cy-52); ctx.rotate(-.08); card(ctx, -106, -48, 212, 96, {seed:3730, r:12, fill:C.amber, lw:4}); text(ctx, 'INGRESSO', 0, 12, mono(26), C.ink, 'center'); ctx.restore(); card(ctx, cx-92, cy+46, 184, 64, {seed:3731, r:18, fill:ok ? C.green : C.coral, lw:4}); text(ctx, 'aprovar', cx, cy+87, mono(25), C.white, 'center'); A.cursor(ctx, lerp(cx+110,cx+70,eio(at(lt,.7,.5))), lerp(cy+140,cy+94,eio(at(lt,.7,.5))), at(lt,1.3,.5), 1.15); }},
    ], {tag:[5.4,'ALGUNS SITES BLOQUEIAM AGENTES'], sfx:[[.5,'pop'],[2,'pop'],[2.3,'type'],[3.5,'pop'],[4.8,'click']]}) ],
  sim:{ titulo:'Posso fechar a compra?', linhas:['passagem para Recife','com o cartão que você cadastrou'], modos:[['SOZINHO','acompanhar, comparar e avisar',C.tealSoft],['COM SIM','comprar e enviar mensagem',C.coralSoft]] },
  exemplo:[['voce','acompanhe o preço desta passagem e me avise se cair'],['passo','conferindo o preço de tempos em tempos'],['ele','caiu hoje! está 18% mais barata do que na segunda'],['voce','tem opção de manhã?'],['ele','tem às 8h10, pelo mesmo preço. a compra fica com você']],
  tagExemplo:'VOCÊ FECHA O APP; ELE CONTINUA',
  antes:[['PLANO','gratuito para a maior parte do uso diário; há planos pagos'],['USO','é voltado à vida pessoal, não ao trabalho da empresa'],['EMPRESA','antes de ligar qualquer dado do trabalho, consulte a TI']],
  extra:[ cena(3, 'Os quatro, lado a lado', (ctx, lt, T) => {
    A.tabela(ctx, lt, .4, 310, 262, [190,255,255,255,255], ['','CLAUDE','CHATGPT','GROK BOT','MUSE'], [
      ['QUEM FAZ','Anthropic','OpenAI','xAI','Meta'],['NAVEGADOR','Chrome; Duet na nuvem','próprio, na nuvem','próprio, na nuvem','próprio, na nuvem'],['O JEITO','arquivos e documentos','uso geral','colega de equipe','assistente pessoal'],['ONDE','computador, web, celular','computador, web, celular','Mac, iPhone, Slack, Teams','WhatsApp, app, web'],['COMEÇA POR','horário ou Duet','horário, evento ou dot','iniciativa própria','algo que mudou'],['ACESSO','planos pagos','planos pagos','pagos (Premium)','gratuito + pagos'] ], {rh:68, t:28, t0:15, passo:.5, cores:[C.cream,C.coralSoft,C.tealSoft,C.lavSoft,C.amberSoft]});
  }, {x:100, poses:[[0,'idle','smile'],[.6,'idle','o'],[3.5,'happy','happy']], tag:[3.8,'ESCOLHA PELO TRABALHO, PELA EMPRESA E PELO PLANO'], sfx:[[.4,'pop'],[.8,'tap'],[1.3,'tap'],[1.8,'tap'],[2.3,'tap'],[2.8,'tap'],[3.3,'tap']]}) ],
  itens:[{t:'01 · CLAUDE',a:'arquivos e',b:'documentos'},{t:'02 · CHATGPT',a:'uso geral e',b:'tarefa longa'},{t:'03 · GROK BOT',a:'colega dentro',b:'da equipe'},{t:'04 · MUSE',a:'a vida pessoal',b:'no WhatsApp'}],
  proxima:'O MÉTODO DO CURSO VALE PARA OS QUATRO' });
})();
