// Avec href, le bouton produit un lien <a>. L’exemple affiche la destination sans quitter le cadre. L’adresse ftp: conserve un élément <button>.
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('click', (event) => {
    const host = event.target.closest('sf-button');
    if (!host) return;
    const link = event.target.closest('a[href]');
    if (link) {
      event.preventDefault();
      docara.example.log('<a>', link.getAttribute('href'));
    } else {
      docara.example.log('<button>', 'lien non valide : protocole ftp: non pris en charge');
    }
  });
};

initialize();
