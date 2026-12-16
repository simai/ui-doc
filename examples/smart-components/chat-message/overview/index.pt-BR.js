// A aplicação entrega a mensagem; o elemento a atrai e relata o que o
// pessoa faz. Nada é carregado aqui.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const node = document.querySelector('#chat-message-overview');
  if (!node || node.dataset.exampleReady === 'true') return;
  node.dataset.exampleReady = 'true';
  node.message = {
    id: 'msg_03',
    role: 'assistant',
    status: 'completed',
    verification: 'verified',
    html: '<h2>Férias</h2><p>Férias anuais — <strong>28 dias do calendário</strong>[1]. A alteração das datas deve ser solicitada[2].</p><ul><li>Artigo <code>Código do Trabalho da Rússia 115</code></li></ul>',
    text: 'Férias anuais — 28 dias do calendário[1]. A alteração das datas deve ser solicitada[2].',
    sources: [
      {n: 1, kind: 'base', title: 'Regulamento de férias', excerpt: 'O funcionário tem direito a férias anuais remuneradas com duração de 28 dias do calendário.'},
      {n: 2, kind: 'web', title: 'Código do Trabalho da Rússia, artigo 124'},
    ],
    summary: {text: 'Encontrei 2 fontes e conferi a resposta'},
  };
};

initialize();
