// Las tarjetas conducen a páginas de documentos reales; en el ejemplo una prensa se queda aquí. La solicitud se cancela, ya que una página con su propio router lo cancela.
document.querySelectorAll('sf-pager').forEach((pager) => {
  if (pager.dataset.exampleReady === 'true') return;
  pager.dataset.exampleReady = 'true';
  pager.addEventListener('sf-pager-navigate', (event) => event.preventDefault());
});
