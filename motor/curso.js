/* Estrutura do curso (segue o OUTLINE.md) — o menu (☰) e a página inicial são montados a partir daqui.
   Para publicar uma aula: crie os arquivos em /aulas e preencha `arquivo` na linha dela.
   Aula sem `arquivo` aparece no menu como "em breve".
   `portas: true` põe no fim de cada aula a porta que leva à próxima. */
window.Curso = {
  titulo: 'Agentes de IA',
  marca: 'BuilderUp · Agentes de IA',
  portas: true,
  modulos: [
    {
      nome: 'Fundamentos e especificação',
      aulas: [
        // — O cérebro ganha mãos —
        { titulo: 'O que é um agente de IA', arquivo: 'm1-01-o-que-e-um-agente.html' },
        { titulo: 'Chat, automação ou agente: quem faz o quê', arquivo: 'm1-02-chat-automacao-agente.html' },
        { titulo: 'O ciclo do agente: olhar, decidir, agir, conferir', arquivo: 'm1-03-ciclo-do-agente.html' },
        { titulo: 'As cinco peças de um agente', arquivo: 'm1-04-cinco-pecas.html' },
        { titulo: 'A escada da autonomia: quanto soltar a mão', arquivo: 'm1-05-escada-da-autonomia.html' },
        { titulo: 'O agente proativo: quando ele dá o primeiro passo', arquivo: 'm1-06-agente-proativo.html' },
        // — Os agentes que você já pode usar —
        { titulo: 'Claude', arquivo: 'm1-07-claude.html' },
        { titulo: 'ChatGPT', arquivo: 'm1-08-chatgpt.html' },
        { titulo: 'Grok Bot', arquivo: 'm1-09-grok-bot.html' },
        { titulo: 'Muse', arquivo: 'm1-10-muse.html' },
        { titulo: 'Vendo um agente trabalhar', arquivo: 'm1-11-vendo-um-agente.html' },
        // — Especificar antes de construir —
        { titulo: 'Que trabalho merece um agente?', arquivo: 'm1-12-que-trabalho-merece.html' },
        { titulo: 'Instruções: o manual do primeiro dia', arquivo: 'm1-13-instrucoes.html' },
        { titulo: 'Ferramentas: as mãos do agente', arquivo: 'm1-14-ferramentas.html' },
        { titulo: 'Contexto: a mesa de trabalho do agente', arquivo: 'm1-15-contexto.html' },
        // — Três problemas, três agentes —
        { titulo: 'Case 1 · Agente organizador de notas fiscais', arquivo: 'm1-16-case-notas-fiscais.html' },
        { titulo: 'Case 2 · Agente de notícias', arquivo: 'm1-17-case-noticias.html' },
        { titulo: 'Case 3 · Agente monitor de preços', arquivo: 'm1-18-case-precos.html' },
      ],
    },
    {
      nome: 'Integrações e equipe de agentes',
      aulas: [
        // — Integrações: ligando o agente ao seu trabalho —
        { titulo: 'API, MCP e plugin: três jeitos de ligar um agente' },
        { titulo: 'API: o agente faz o pedido por você' },
        { titulo: 'MCP: a tomada padrão dos agentes' },
        { titulo: 'Ligando um MCP na prática' },
        { titulo: 'Plugins: o kit que já vem montado' },
        { titulo: 'Os principais plugins: e-mail, agenda, Drive, Supabase e outros' },
        { titulo: 'Instalando um plugin na prática' },
        // — Onde ele mora e o que ele lembra —
        { titulo: 'Onde um agente mora: app pronto, plataforma ou seu sistema' },
        { titulo: 'Dando memória ao Ajudante' },
        // — Mais de um agente —
        { titulo: 'Um agente ou vários?' },
        { titulo: 'O orquestrador: quem distribui o trabalho' },
        { titulo: 'Hierarquia de agentes: quem responde a quem' },
        // — Cases: a Agente Secretária —
        { titulo: 'Agente Secretária · Resume os e-mails' },
        { titulo: 'Agente Secretária · Marca reuniões' },
        { titulo: 'Agente Secretária · Monitora preços de passagens' },
      ],
    },
    {
      nome: 'Agentes em ação, com segurança',
      aulas: [
        // — O agente com computador próprio —
        { titulo: 'O computador do agente: máquina virtual e navegador' },
        { titulo: 'Abrindo sites na prática' },
        { titulo: 'Conectando o agente ao Supabase' },
        { titulo: 'WhatsApp: os caminhos e as regras' },
        { titulo: 'WhatsApp Web na prática: respondendo clientes' },
        // — Limites e segurança —
        { titulo: 'Onde os agentes erram' },
        { titulo: 'O bilhete falso: quando o dado dá ordens' },
        { titulo: 'O crachá do agente: só o acesso que o trabalho pede' },
        { titulo: 'O botão de aprovar: você decide antes de ele agir' },
        // — Testar e acompanhar —
        { titulo: 'A prova do agente: como saber se ele é bom' },
        { titulo: 'Aplicando a prova no seu agente' },
        { titulo: 'O diário e a conta: logs, custo e teto' },
        // — No ar —
        { titulo: 'Publicando para o time usar' },
        { titulo: 'Antes × depois: o agente melhorou o processo?' },
        // — Cases: recepção, consultas e dados —
        { titulo: 'Case · Agente Recepção' },
        { titulo: 'Case · Agente que agenda consultas' },
        { titulo: 'Case · Agente DBA: conversa com o banco de dados' },
      ],
    },
    {
      rotulo: 'Bônus',
      nome: 'Agentes prontos para o seu dia',
      aulas: [
        { titulo: 'Agentes que trabalham nos seus arquivos' },
        { titulo: 'Skills: ensinando o seu jeito uma vez só' },
        { titulo: 'Plataformas que hospedam o agente para você' },
        { titulo: 'Projeto bônus · O leitor de feedbacks' },
      ],
    },
  ],
};
