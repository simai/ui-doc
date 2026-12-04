// El ejemplo muestra el estado fallido sin una petición real: el marco no tiene origen, por lo que una solicitud al sitio de documentación terminaría en un CORS error en la consola. La respuesta aquí es una simple 404.
const realFetch = window.fetch.bind(window);
window.fetch = (input, init) => String(input).includes('/parts/missing/')
  ? Promise.resolve(new Response('', { status: 404, statusText: 'Not Found' }))
  : realFetch(input, init);
document.getElementById('part-missing').setAttribute('src', '/es/parts/missing/');
