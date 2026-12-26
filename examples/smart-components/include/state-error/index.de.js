// Das Beispiel zeigt den Fehlerzustand ohne echte Anfrage. Der Frame hat
// keinen Ursprung. Eine Anfrage an die Dokumentation würde deshalb einen
// CORS-Fehler auslösen. Hier simuliert die Antwort den Status 404.
const realFetch = window.fetch.bind(window);
window.fetch = (input, init) => String(input).includes('/parts/missing/')
  ? Promise.resolve(new Response('', { status: 404, statusText: 'Not Found' }))
  : realFetch(input, init);
document.getElementById('part-missing').setAttribute('src', '/ru/parts/missing/');
