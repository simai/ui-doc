// La página no declara un puerto. El menú representa la respuesta inicial del servidor y usa enlaces normales. En este ejemplo, los enlaces permanecen dentro del marco.
addEventListener('click', (event) => {
  const link = event.composedPath().find((node) => node.tagName === 'A');
  if (link?.getAttribute('href')?.startsWith('#')) event.preventDefault();
});
