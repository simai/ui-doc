// Le cadre de l’exemple a une origine opaque. Simuler une réponse 404 permet de montrer le bouton de nouvelle tentative sans provoquer d’erreur CORS.
const realFetch = window.fetch.bind(window);
window.fetch = (input, init) => String(input).includes('/parts/missing/')
  ? Promise.resolve(new Response('', { status: 404, statusText: 'Not Found' }))
  : realFetch(input, init);
document.getElementById('part-missing').setAttribute('src', '/fr/parts/missing/');
