// Il pulsante premuto mostra un indicatore di attività. L’esempio simula un clic su «Elimina» ma nessuna applicazione conferma l’esito, quindi la domanda rimane in attesa.
const initialize = async () => {
  await customElements.whenDefined('sf-confirm');
  const confirm = document.querySelector('sf-confirm[data-specimen="pending"]');
  if (!confirm || confirm.dataset.exampleReady === 'true') return;
  confirm.dataset.exampleReady = 'true';
  confirm.confirm();
};

initialize();
