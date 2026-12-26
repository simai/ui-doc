// Le schede puntano a pagine reali della documentazione. L’esempio annulla la richiesta di navigazione per rimanere qui, come farebbe una pagina con un proprio router.
document.querySelectorAll('sf-pager').forEach((pager) => {
  if (pager.dataset.exampleReady === 'true') return;
  pager.dataset.exampleReady = 'true';
  pager.addEventListener('sf-pager-navigate', (event) => event.preventDefault());
});
