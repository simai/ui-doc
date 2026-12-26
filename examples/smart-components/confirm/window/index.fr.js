// « Annuler », la touche Échap, la croix et le fond ferment la fenêtre avec une réponse négative. Après « Supprimer le menu », la page ferme la fenêtre. Une nouvelle ouverture repose la question.
const initialize = async () => {
  await customElements.whenDefined('sf-confirm');
  const confirm = document.querySelector('#confirm-window');
  const modal = document.querySelector('sf-modal[modal-id="confirm-window-menu"]');
  if (!confirm || confirm.dataset.exampleReady === 'true') return;
  confirm.dataset.exampleReady = 'true';
  confirm.addEventListener('sf-confirm-answer', (event) => {
    docara.example.log('sf-confirm-answer', event.detail);
    if (!event.detail.accepted) return;
    modal?.close?.();
    confirm.setAttribute('state', 'open');
  });
};

initialize();
