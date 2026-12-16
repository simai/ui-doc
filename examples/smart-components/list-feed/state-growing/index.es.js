// Una respuesta que llega en partes: el crecimiento se mantiene verdadero mientras está escrito, cada parte es un nuevo reverso con un texto más largo; el crecimiento falso lo termina.
const parts = ['Para devolver el producto,', ' Abre el pedido', ' y haz clic en «Devolver»».'];
const answer = (text, growing) => ({id: 'a1', author: 'assistant', 'author-name': 'Asistente', text, growing});

const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-growing');
  const finish = document.querySelector('#list-feed-growing-finish');
  const output = document.querySelector('#list-feed-growing-output');
  if (!feed || !finish || !output || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.addEventListener('sf-list-feed-completed', () => { output.value = 'Respuesta completada'; });
  feed.setItems({items: [{id: 'q1', author: 'me', own: true, text: 'Cómo devolver el producto?'}], options: {hasMore: false}});
  let text = '';
  parts.forEach((part, index) => {
    setTimeout(() => {
      text += part;
      feed.upsert({item: answer(text, true)});
    }, 400 * (index + 1));
  });
  finish.addEventListener('click', () => {
    text += ' El dinero llegará por 3–5 días.';
    feed.upsert({item: answer(text, false)});
  }, {once: true});
};

initialize();
