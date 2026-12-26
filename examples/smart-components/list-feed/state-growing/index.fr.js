// Tant que la réponse arrive, growing reste vrai. Chaque upsert transmet le texte cumulé. Passez growing à false lorsque la réponse est complète.
const parts = ['Pour retourner un article,', ' ouvrez la commande', ' et choisissez « Retourner ».'];
const answer = (text, growing) => ({id: 'a1', author: 'assistant', 'author-name': 'Assistant', text, growing});

const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-growing');
  const finish = document.querySelector('#list-feed-growing-finish');
  const output = document.querySelector('#list-feed-growing-output');
  if (!feed || !finish || !output || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.addEventListener('sf-list-feed-completed', () => { output.value = 'Réponse terminée'; });
  feed.setItems({items: [{id: 'q1', author: 'me', own: true, text: 'Comment retourner un article?'}], options: {hasMore: false}});
  let text = '';
  parts.forEach((part, index) => {
    setTimeout(() => {
      text += part;
      feed.upsert({item: answer(text, true)});
    }, 400 * (index + 1));
  });
  finish.addEventListener('click', () => {
    text += ' Le remboursement arrivera sous 3–5 jours.';
    feed.upsert({item: answer(text, false)});
  }, {once: true});
};

initialize();
