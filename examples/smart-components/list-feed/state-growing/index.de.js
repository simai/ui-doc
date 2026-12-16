customElements.whenDefined('sf-list-feed').then(() => {
  SF.language.register('sf-list-feed', 'de', {
    "earlier-text": "Ältere Einträge anzeigen",
    "empty-text": "Keine Einträge",
    "latest-label": "Zum neuesten Eintrag",
    "loading-earlier-text": "Ältere Einträge werden geladen",
    "new-text": "Neu",
    "log-label": "Protokoll",
    "region-label": "Feed",
    "you-text": "Sie"
  });
});

// Die Antwort trifft stückweise ein. Beim Schreiben bleibt growing true.
// Jedes Stück ruft upsert mit längerem Text auf. growing false beendet den Strom.
const parts = ['Um einen Artikel zurückzugeben,', ' öffnen Sie die Bestellung', ' und wählen Sie „Zurückgeben“.'];
const answer = (text, growing) => ({id: 'a1', author: 'assistant', 'author-name': 'Assistent', text, growing});

const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-growing');
  const finish = document.querySelector('#list-feed-growing-finish');
  const output = document.querySelector('#list-feed-growing-output');
  if (!feed || !finish || !output || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.addEventListener('sf-list-feed-completed', () => { output.value = 'Antwort abgeschlossen'; });
  feed.setItems({items: [{id: 'q1', author: 'me', own: true, text: 'Wie kann ich einen Artikel zurückgeben?'}], options: {hasMore: false}});
  let text = '';
  parts.forEach((part, index) => {
    setTimeout(() => {
      text += part;
      feed.upsert({item: answer(text, true)});
    }, 400 * (index + 1));
  });
  finish.addEventListener('click', () => {
    text += ' Das Geld erhalten Sie in 3–5 Tagen.';
    feed.upsert({item: answer(text, false)});
  }, {once: true});
};

initialize();
