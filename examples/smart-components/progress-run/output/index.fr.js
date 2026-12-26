// chunk() ajoute du texte à la sortie. Le volet défile automatiquement uniquement
// si le lecteur se trouve déjà en bas. La page peut annuler la demande de téléchargement
// pour fournir son propre fichier. Un événement signale l’ouverture et la fermeture du volet.
const initialize = async () => {
  await customElements.whenDefined('sf-progress-run');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const run = document.querySelector('#run-output');
  run.addEventListener('sf-progress-run-toggle', (event) => docara.example.log('sf-progress-run-toggle', event.detail));
  run.addEventListener('sf-progress-run-download', (event) => {
    event.preventDefault();
    docara.example.log('sf-progress-run-download', event.detail);
  });
  let count = 0;
  const timer = setInterval(() => {
    count += 1;
    run.chunk({text: `${count * 40} fichiers archivés\n`});
    if (count === 30) clearInterval(timer);
  }, 600);
};

initialize();
