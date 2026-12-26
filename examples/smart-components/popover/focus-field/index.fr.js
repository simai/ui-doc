const rows = [...document.querySelectorAll('#popover-focus-list li')];

const initialize = async () => {
  await customElements.whenDefined('sf-popover');
  const popover = document.querySelector('#popover-focus-field');
  if (!popover || popover.dataset.exampleReady === 'true') return;
  popover.dataset.exampleReady = 'true';
  const field = () => popover.querySelector('[slot="content"] input');

  const applyFilter = () => {
    const query = (field()?.value ?? '').trim().toLowerCase();
    rows.forEach((row) => { row.hidden = Boolean(query) && !row.textContent.toLowerCase().includes(query); });
  };

  // Le champ reçoit le focus pour permettre la saisie dès l’ouverture.
  popover.addEventListener('sf-popover-opened', () => {
    field()?.focus();
  });
  // Le filtre s’applique à la fermeture du panneau.
  popover.addEventListener('sf-popover-closed', () => {
    applyFilter();
  });
};

initialize();
