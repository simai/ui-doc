// Avec apply="none", le sélecteur modifie uniquement sa valeur.
// Chaque changement est affiché sans modifier la langue de la page.

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
