// L’exemple simule un clic sur « Supprimer ». L’indicateur de chargement apparaît sur le bouton activé. Aucun gestionnaire ne termine l’opération, ce qui laisse l’état d’attente visible.
const initialize = async () => {
  await customElements.whenDefined('sf-confirm');
  const confirm = document.querySelector('sf-confirm[data-specimen="pending"]');
  if (!confirm || confirm.dataset.exampleReady === 'true') return;
  confirm.dataset.exampleReady = 'true';
  confirm.confirm();
};

initialize();
