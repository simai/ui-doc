// Chaque bouton ouvre son panneau avec open(). Tous partent du même bord
// pour faciliter la comparaison de leurs largeurs. L’exemple utilise une largeur
// de bureau de 1 280 px. Sous 44rem, les quatre panneaux occuperaient
// tout l’écran comme sur téléphone et auraient la même largeur.
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['drawer']);
  for (const button of document.querySelectorAll('[data-size-panel]')) {
    const drawer = document.getElementById(button.dataset.sizePanel);
    button.addEventListener('click', () => {
      // Un seul panneau à la fois : le panneau précédent se ferme d’abord.
      for (const other of document.querySelectorAll('sf-drawer[open]')) if (other !== drawer) other.close();
      drawer.toggle();
    });
  }
};

start();
