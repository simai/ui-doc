const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['tag-group', 'tag']);
  const group = document.querySelector('#tag-group-cities');
  const left = document.querySelector('#tag-group-cities-left');

  // La croix et la touche Suppr signalent la demande. C’est la page qui retire l’étiquette.
  group.addEventListener('sf-tag-close', (event) => {
    event.target.remove();
    // Les copies dans le panneau « +N » sont exclues de ce décompte.
    const count = group.querySelectorAll(':scope > sf-tag').length;
    left.textContent = count ? `Villes sélectionnées: ${count}.` : 'Aucune ville sélectionnée.';
  });
};

start();
