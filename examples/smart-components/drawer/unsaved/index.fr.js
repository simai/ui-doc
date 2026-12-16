const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['drawer', 'input-textarea']);
  const drawer = document.querySelector('#drawer-example-note');
  // Le panneau rend le champ dans son propre contenu. On le retrouve par son identifiant.
  const note = document.querySelector('#drawer-note-text');
  const warning = document.querySelector('#drawer-note-warning');
  const saved = document.querySelector('#drawer-note-saved');
  let savedText = note.value;

  // Le panneau expose l’indicateur ; la page détermine les modifications à enregistrer.
  note.addEventListener('input', () => {
    drawer.unsaved = note.value !== savedText;
    if (!drawer.unsaved) warning.textContent = '';
  });

  // Toutes les fermetures passent par la même demande : croix, Échap, fond et close().
  drawer.onBeforeClose((event) => {
    if (!event.detail.unsaved) return;
    event.preventDefault();
    warning.textContent = 'Des modifications restent à enregistrer. Enregistrez-les ou cliquez sur « Abandonner les modifications ».';
  });

  const finish = () => {
    drawer.unsaved = false;
    warning.textContent = '';
    drawer.close();
  };
  document.querySelector('#drawer-note-save').addEventListener('click', () => {
    savedText = note.value;
    saved.textContent = `Note: «${savedText}».`;
    finish();
  });
  document.querySelector('#drawer-note-discard').addEventListener('click', () => {
    note.value = savedText;
    finish();
  });
};

start();
