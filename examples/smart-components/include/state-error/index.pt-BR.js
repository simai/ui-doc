// O exemplo mostra o estado de falha sem uma requisição real: o frame não possui origem, então uma requisição ao site de documentação resultaria em erro CORS no console. A resposta aqui é um 404 simples.
const realFetch = window.fetch.bind(window);
window.fetch = (input, init) => String(input).includes('/parts/missing/')
  ? Promise.resolve(new Response('', { status: 404, statusText: 'Not Found' }))
  : realFetch(input, init);
document.getElementById('part-missing').setAttribute('src', '/pt-br/parts/missing/');
