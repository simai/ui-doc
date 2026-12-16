// Cette page fonctionne sans port. Le menu utilise la réponse intégrée au HTML. Les entrées sont de simples liens. Dans l’aperçu, on reste sur la page.
addEventListener('click', (event) => {
  const link = event.composedPath().find((node) => node.tagName === 'A');
  if (link?.getAttribute('href')?.startsWith('#')) event.preventDefault();
});
