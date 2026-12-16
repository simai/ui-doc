// Chaque bouton appelle open() pour son panneau. Lors d’une ouverture par script,
// la fermeture reste à la fin de l’en-tête. Un déclencheur avec aria-controls
// en bout de ligne alignerait la fermeture sur ce bouton. Voir la section
// « Aligner la fermeture sur le déclencheur » ci-dessous.
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['drawer']);
  for (const button of document.querySelectorAll('[data-side-panel]')) {
    const drawer = document.getElementById(button.dataset.sidePanel);
    button.addEventListener('click', () => {
      for (const other of document.querySelectorAll('sf-drawer[open]')) if (other !== drawer) other.close();
      drawer.toggle();
    });
  }
};

start();
