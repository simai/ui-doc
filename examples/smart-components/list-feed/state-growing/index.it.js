// La risposta arriva in più parti. Ogni upsert aggiorna il testo mantenendo growing attivo, fino all’ultimo aggiornamento con growing impostato a false.
const parts = ['Per restituire il prodotto,', ' apri l’ordine', ' e premi «Ripristina».'];
const answer = (text, growing) => ({id: 'a1', author: 'assistant', 'author-name': 'Assistente', text, growing});

const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-growing');
  const finish = document.querySelector('#list-feed-growing-finish');
  const output = document.querySelector('#list-feed-growing-output');
  if (!feed || !finish || !output || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.addEventListener('sf-list-feed-completed', () => { output.value = 'Risposta completa'; });
  feed.setItems({items: [{id: 'q1', author: 'me', own: true, text: 'Come restituire un prodotto?'}], options: {hasMore: false}});
  let text = '';
  parts.forEach((part, index) => {
    setTimeout(() => {
      text += part;
      feed.upsert({item: answer(text, true)});
    }, 400 * (index + 1));
  });
  finish.addEventListener('click', () => {
    text += ' Riceverai il rimborso entro 3–5 giorni.';
    feed.upsert({item: answer(text, false)});
  }, {once: true});
};

initialize();
