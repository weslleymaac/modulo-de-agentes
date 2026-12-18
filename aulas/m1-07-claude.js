/* Módulo 1 · Aula 07 — Claude (Anthropic). Fatos consultados em 18/12/2026: ver OUTLINE.md, aula 07 */
(() => {
'use strict';
const { C, F, GY, clamp, lerp, at, eio, eo, spring, sp, curve, ptAt, strokeOpen, card, withPop, text, tw, words, typeTokens, typed, rr, gear, icon } = Motor;
const P = Motor.P, A = Motor.A, { cena, ajudante, gente, cartao, cabe, mao, mono, monoL, serifa, VERDE } = A;
const TUN = '#e6a98d';
A.agente({ nome:'Claude', l1:'Conhecendo', l2a:'o', l2b:'Claude', empresa:'Anthropic', cor:C.coralSoft, tunica:TUN,
  frase:['você descreve o resultado;','ele devolve pronto'],
  naoConfundir:'Claude Code é o Claude para programação',
  onde:[['pc','COMPUTADOR','app para Mac e Windows'],['web','WEB','no navegador'],['cel','CELULAR','acompanhe de longe']],
  notaOnde:'O MODO AGENTE NASCEU COM O NOME COWORK',
  bem:{ titulo:'O que ele faz bem: arquivos', tag:[5,'SKILLS ENSINAM O SEU JEITO UMA VEZ SÓ'], sfx:[[.3,'thud'],[1.2,'whoosh'],[1.7,'whoosh'],[2.2,'whoosh'],[3,'pop'],[3.7,'pop']],
    draw(ctx, lt, T){
      P.cai(ctx, lt, .2, 560, 560, () => A.pasta(ctx, 560, 500, 1.35, 'recibos'), 360);
      ajudante(ctx, 890, lt, T, [[0,'idleR','smile'],[1.2,'serve','o'],[3,'present','happy']], 1, {tunic:TUN, cracha:true});
      for (let i=0;i<4;i++){ const u = at(lt,1.1+i*.45,.7); if (u > 0 && u < 1){ const q = ptAt(curve([580,460],[720,330],[880,470],16), eio(u)); A.papel(ctx, q[0], q[1], 58, 72, Math.sin(u*6+i)*.3, null, {fill:[C.white,C.cream][i%2]}); } }
      withPop(ctx, 1290, 390, sp(lt,3,2.3,.55), () => P.planilha(ctx, 1090, 290, 400, [['data','loja','valor'],['03/11','Papelaria','82,50'],['09/11','Táxi','41,00'],['21/11','Correio','27,90']], {seed:2651, rh:46, tam:18}));
      withPop(ctx, 1290, 600, sp(lt,3.7,2.3,.55), () => { card(ctx, 1140, 506, 300, 190, {seed:2652, r:12, fill:C.white, lw:4}); text(ctx,'Gastos de novembro',1290,548,serifa(25),C.ink,'center'); [[60,C.teal],[95,C.coral],[42,C.amber]].forEach(([h,c],i) => card(ctx, 1190+i*74, 678-h, 48, h, {seed:2653+i, r:5, fill:c, lw:3})); });
    } },
  navegador:[
    cena(2, 'Claude no Chrome: a extensão', (ctx, lt, T) => {
      withPop(ctx, 965, 490, sp(lt,.3,2.2,.6), () => {
        const a = A.navegador(ctx, 430, 256, 1080, 466, 'cadastro de fornecedor', {cor:C.tealSoft, seed:3500}), px = 1150;
        strokeOpen(ctx, [[px,320],[px-1,520],[px,718]], 1, {seed:3501, lw:3.4}); ctx.save(); ctx.fillStyle=C.coralSoft; ctx.fillRect(px+3, 322, 352, 394); ctx.restore();
        A.cabeca(ctx, px+60, 386, .62, T, -1, 'happy'); text(ctx, 'Claude', px+110, 398, serifa(34));
        const L = [['empresa','Papelaria Sol'],['cidade','Recife'],['contato','Ana']];
        L.forEach(([r, v], i) => { const y = 344+i*94, t0 = 2.2+i*1; text(ctx, r, 462, y+14, mono(18), C.slate); card(ctx, 462, y+24, 560, 54, {seed:3502+i, r:12, fill:lt > t0 ? '#fffbe9' : C.white, lw:3.4, color:lt > t0 && lt < t0+.9 ? C.coral : C.ink}); text(ctx, v.slice(0, Math.floor(at(lt,t0+.15,.6)*v.length)), 482, y+62, mao(40)); });
        card(ctx, 462, 640, 180, 58, {seed:3506, r:16, fill:C.coral, lw:3.6}); text(ctx, 'salvar', 552, 677, mono(22), C.white, 'center');
      });
      withPop(ctx, 1326, 470, sp(lt,1,2.4,.5), () => { card(ctx, 1170, 430, 320, 72, {seed:3507, r:18, fill:C.white, lw:3.4}); text(ctx, 'preenche para mim?', 1330, 478, mao(37), C.ink, 'center'); });
      withPop(ctx, 1326, 600, sp(lt,5.4,2.4,.5), () => { card(ctx, 1170, 530, 320, 120, {seed:3508, r:18, fill:VERDE, lw:3.4}); text(ctx, 'feito! confere', 1330, 580, mao(40), C.ink, 'center'); text(ctx, 'e salva você?', 1330, 626, mao(40), C.ink, 'center'); });
      const j = clamp(Math.floor(lt-2.2),0,2), w = eio(at(lt, 2.2+j-.35, .35)), cy = i => 344+i*94+56; if (lt > 1.8 && lt < 5.4) A.cursor(ctx, 980, lerp(cy(Math.max(0,j-1)), cy(j), w), at(lt,2.2+j,.5), 1.15);
    }, {tag:[6,'ELE LÊ, CLICA E DIGITA NA SUA TELA'], sfx:[[.3,'pop'],[1,'pop'],[2.2,'click'],[2.4,'type'],[3.2,'click'],[3.4,'type'],[4.2,'click'],[4.4,'type'],[5.4,'ding']]}),
    cena(2, 'O que pedir para a extensão', (ctx, lt, T) => {
      [['preencher',C.tealSoft],['juntar abas',C.amberSoft],['limpar e-mails',C.coralSoft],['repetir',C.lavSoft]].forEach(([n, cor], i) => { const t0 = .5+i*1, u = at(lt,t0+.5,.8); A.bloco(ctx, 440+i*272, 290, 254, 410, n, sp(lt,t0,2.3,.5), (cx, cy) => {
        if (i === 0) [0,1,2].forEach(k => { card(ctx, cx-88, cy-100+k*70, 176, 52, {seed:3510+k, r:12, fill:C.white, lw:3.6}); strokeOpen(ctx, [[cx-66,cy-74+k*70],[cx+20+k*14,cy-74+k*70]], clamp(u*3-k), {seed:3513+k, lw:7, color:C.teal}); });
        else if (i === 1){ [-1,0,1].forEach(k => A.papel(ctx, lerp(cx+k*70, cx+k*8, eio(u)), lerp(cy-90, cy-20, eio(u)), 70, 84, k*.12, null, {seed:3520+k})); if (u >= 1) P.planilha(ctx, cx-84, cy-62, 168, [['loja','R$'],['A','90'],['B','75']], {seed:3524, rh:44, tam:19}); }
        else if (i === 2){ [0,1,2].forEach(k => { ctx.save(); ctx.globalAlpha *= k ? 1-eio(u)*.8 : 1; P.envelope(ctx, cx-70+(k ? eio(u)*70 : 0), cy-112+k*76, 112, 66, {seed:3530+k}); ctx.restore(); }); P.marca(ctx, cx+64, cy-78, true, lt-t0-1.3, 20); }
        else { P.relogio(ctx, cx, cy-32, 70, T, 1.6); text(ctx, 'toda sexta', cx, cy+96, mao(44), C.ink, 'center'); }
      }, {cor, t:33}); });
    }, {sfx:[[.5,'pop'],[1.5,'pop'],[2.5,'pop'],[3.5,'pop']]}),
    cena(2, 'Onde ela para e pergunta', (ctx, lt, T) => {
      [['baixar arquivo',C.tealSoft],['apagar',C.coralSoft],['dado sensível',C.lavSoft]].forEach(([n, cor], i) => { const t0 = .5+i*.8; A.bloco(ctx, 440+i*366, 290, 336, 390, n, sp(lt,t0,2.3,.5), (cx, cy) => {
        if (i === 0){ A.papel(ctx, cx, cy-44, 120, 136, 0, null, {seed:3540}); strokeOpen(ctx, [[cx,cy-70],[cx,cy-30],[cx,cy+6]], 1, {seed:3541, lw:9, color:C.teal, arrow:true, head:22}); }
        else if (i === 1){ card(ctx, cx-52, cy-70, 104, 112, {seed:3542, r:8, fill:C.metal, lw:4}); card(ctx, cx-64, cy-92, 128, 22, {seed:3543, r:6, fill:'#b9b3aa', lw:4}); [-24,0,24].forEach(v => strokeOpen(ctx, [[cx+v,cy-50],[cx+v,cy+22]], 1, {seed:3544+v, lw:3})); }
        else P.chave(ctx, cx-20, cy-36, -.3, 2.6, C.amber);
        withPop(ctx, cx, cy+98, sp(lt,t0+1.6,2.5,.45), () => { card(ctx, cx-100, cy+72, 200, 54, {seed:3548+i, r:15, fill:C.white, lw:3.6}); text(ctx, 'posso?', cx, cy+111, mao(42), C.coral, 'center'); });
      }, {cor, t:38}); });
    }, {tag:[4.2,'DEIXE BANCO, SAÚDE E SENHAS DE FORA'], sfx:[[.5,'pop'],[1.3,'pop'],[2.1,'pop'],[2.1,'tap'],[2.9,'tap'],[3.7,'tap']]}) ],
  sim:{ titulo:'Posso mover 12 arquivos?', linhas:['da pasta Recibos','para pastas por mês'], modos:[['MANUAL','pergunta antes de agir',C.tealSoft],['AUTO','uma verificação barra ação arriscada',C.amberSoft]] },
  exemplo:[['voce','toda sexta, junte os relatórios desta pasta e monte o resumo da semana'],['passo','lendo 6 arquivos em Relatórios'],['passo','comparando com a semana passada'],['ele','resumo pronto! dois números mudaram bastante: quer que eu detalhe?'],['voce','quero, e deixe isso agendado para as 16h']],
  tagExemplo:'TAREFA AGENDADA: ELE COMEÇA SEM VOCÊ CHAMAR',
  proativo:[
    cena(3, 'Duet: o Claude que chama você', (ctx, lt, T) => {
      A.bloco(ctx, 440, 280, 520, 430, 'Claude', sp(lt,.4,2.3,.55), (cx, cy, b) => {
        gente(ctx, cx-120, lt, T, [[0,'idleR','smile'],[1,'point','o'],[2.6,'idleR','smile']], 1, {s:.6, y:b+2}); ajudante(ctx, cx+130, lt, T, [[0,'idleR','smile'],[2,'happy','happy']], -1, {s:.6, y:b+2, tunic:TUN});
        P.bolha(ctx, cx-110, cy-142, 'me ajuda?', sp(lt,1,2.4,.5), {t:38, seed:3800, cauda:-10});
      }, {cor:C.cream, sub:'você chama', seed:3801});
      A.bloco(ctx, 990, 280, 520, 430, 'Duet', sp(lt,2.8,2.3,.55), (cx, cy, b) => {
        ajudante(ctx, cx-120, lt, T, [[0,'idleR','smile'],[3.4,'waveL','happy'],[5,'point','happy']], 1, {s:.6, y:b+2, tunic:TUN}); gente(ctx, cx+130, lt, T, [[0,'idleR','smile'],[4.4,'happy','happy']], -1, {s:.6, y:b+2});
        P.bolha(ctx, cx-40, cy-142, 'bom dia! separei 3 coisas', sp(lt,3.5,2.4,.5), {t:38, seed:3802, cauda:-80});
      }, {cor:C.coralSoft, sub:'ele chama', seed:3803, on:lt > 3.4});
    }, {tag:[5,'OUTRO APP, COM A MESMA MEMÓRIA'], sfx:[[.4,'pop'],[1,'pop'],[2.8,'pop'],[3.5,'ding']]}),
    A.tirinha(3, 'Na prática: a manhã com o Duet', [
      {nome:'reunião às 10h', d:(ctx, cx, cy, b, lt, T) => { ctx.save(); ctx.beginPath(); ctx.arc(cx, cy-6, 94, 0, 7); ctx.fillStyle=C.white; ctx.fill(); ctx.lineWidth=5; ctx.strokeStyle=C.ink; ctx.stroke(); ctx.restore(); for (let i=0;i<12;i++){ const a = i*Math.PI/6; strokeOpen(ctx, [[cx+Math.sin(a)*76,cy-6-Math.cos(a)*76],[cx+Math.sin(a)*84,cy-6-Math.cos(a)*84]], 1, {seed:3805+i, lw:3}); } const h = lerp(-Math.PI*.75, -Math.PI/3, eio(at(lt,.3,.9))), m = lerp(-Math.PI*2, 0, eio(at(lt,.3,.9))); strokeOpen(ctx, [[cx,cy-6],[cx+Math.sin(h)*46,cy-6-Math.cos(h)*46]], 1, {seed:3818, lw:8}); strokeOpen(ctx, [[cx,cy-6],[cx+Math.sin(m)*68,cy-6-Math.cos(m)*68]], 1, {seed:3819, lw:5, color:C.coral}); }},
      {nome:'deixa pronto', d:(ctx, cx, cy, b, lt) => ['resumo','pendências','e-mail'].forEach((s, i) => withPop(ctx, cx, cy-84+i*82, sp(lt,.3+i*.35,2.4,.5), () => { card(ctx, cx-112, cy-118+i*82, 224, 66, {seed:3810+i, r:14, fill:C.white, lw:3.6}); text(ctx, s, cx-88, cy-72+i*82, mao(40)); P.marca(ctx, cx+84, cy-85+i*82, true, lt-.5-i*.35, 16); }))},
      {nome:'envia o e-mail', d:(ctx, cx, cy, b, lt) => { const ok = lt > 1.3; P.envelope(ctx, cx-86, cy-104, 172, 112, {seed:3821}); card(ctx, cx-96, cy+50, 192, 66, {seed:3820, r:18, fill:ok ? C.green : C.coral, lw:4}); text(ctx, ok ? 'enviado' : 'enviar', cx, cy+92, mono(25), C.white, 'center'); A.cursor(ctx, lerp(cx+120,cx+72,eio(at(lt,.7,.5))), lerp(cy+146,cy+98,eio(at(lt,.7,.5))), at(lt,1.3,.5), 1.15); }},
    ], {tag:[5.2,'TRANSFERIR DINHEIRO ELE NÃO FAZ, NEM COM O SEU SIM'], sfx:[[.5,'pop'],[2,'pop'],[2.4,'tap'],[2.8,'tap'],[3.5,'pop'],[4.8,'click']]}) ],
  antes:[['PLANO','modo agente, extensão e Duet: só nos planos pagos'],['NAVEGADOR','a extensão é para o Google Chrome, no computador'],['EMPRESA','confirme com a TI que dados ele pode ler']],
  itens:[{t:'01 · QUEM FAZ',a:'Anthropic',b:'(era o Cowork)'},{t:'02 · ONDE',a:'computador, web',b:'e celular'},{t:'03 · FORÇA',a:'arquivos, Chrome',b:'e o Duet proativo'},{t:'04 · VOCÊ',a:'aprova no Manual,',b:'acompanha no Auto'}],
  proxima:'A SEGUIR → CHATGPT' });
})();
