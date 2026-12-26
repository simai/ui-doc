// Uma resposta que chega em partes: o crescimento permanece verdadeiro enquanto é escrito, cada parte é um novo upsert com um texto mais longo; quando o crescimento é falso, o processo termina.
const parts = ['Para devolver o produto,', ' Abra o pedido', ' e clique em ”Devolver”».'];
const answer = (text, growing) => ({id: 'a1', author: 'assistant', 'author-name': 'Assistente', text, growing});

const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-growing');
  const finish = document.querySelector('#list-feed-growing-finish');
  const output = document.querySelector('#list-feed-growing-output');
  if (!feed || !finish || !output || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.addEventListener('sf-list-feed-completed', () => { output.value = 'Resposta finalizada'; });
  feed.setItems({items: [{id: 'q1', author: 'me', own: true, text: 'Como devolver o produto?'}], options: {hasMore: false}});
  let text = '';
  parts.forEach((part, index) => {
    setTimeout(() => {
      text += part;
      feed.upsert({item: answer(text, true)});
    }, 400 * (index + 1));
  });
  finish.addEventListener('click', () => {
    text += ' O dinheiro virá por 3–5 dias.';
    feed.upsert({item: answer(text, false)});
  }, {once: true});
};

initialize();
