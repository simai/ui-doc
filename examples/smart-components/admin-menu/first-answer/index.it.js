// La pagina funziona senza porta. Il menu legge la risposta incorporata nell’HTML. Le voci sono collegamenti normali. Nell’anteprima si rimane sulla stessa pagina.
addEventListener('click', (event) => {
  const link = event.composedPath().find((node) => node.tagName === 'A');
  if (link?.getAttribute('href')?.startsWith('#')) event.preventDefault();
});
