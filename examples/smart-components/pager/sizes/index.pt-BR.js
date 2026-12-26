// As cartas levam para páginas reais de documentação; no exemplo, uma imprensa permanece aqui. A solicitação é cancelada, pois uma página com seu próprio router a cancela.
document.querySelectorAll('sf-pager').forEach((pager) => {
  if (pager.dataset.exampleReady === 'true') return;
  pager.dataset.exampleReady = 'true';
  pager.addEventListener('sf-pager-navigate', (event) => event.preventDefault());
});
