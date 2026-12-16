// La page pilote l’opération. Elle modifie les étapes avec step(), ajoute les messages
// avec chunk() et traite les actions Annuler, Réessayer et Masquer. Ici, un minuteur
// simule la création d’un site.
const STEPS = [
  {id: 'dns', title: 'Adresse du site', state: 'waiting'},
  {id: 'files', title: 'Fichiers du site', state: 'waiting'},
  {id: 'db', title: 'Base de données', state: 'waiting'},
  {id: 'ssl', title: 'Certificat', state: 'waiting'},
];
const OUTPUT = {dns: 'DNS configuré', files: '120 fichiers copiés', db: 'Tables créées', ssl: 'Certificat délivré'};

const initialize = async () => {
  await customElements.whenDefined('sf-progress-run');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const run = document.querySelector('#run-overview');
  let timer = null;
  const start = () => {
    clearTimeout(timer);
    run.steps = STEPS.map((step) => ({...step}));
    run.setAttribute('run-state', 'auto');
    run.removeAttribute('result-text');
    run.clear();
    run.chunk({text: '$ create-site shop\n'});
    let index = 0;
    const next = () => {
      if (index > 0) {
        const done = STEPS[index - 1].id;
        run.step({id: done, state: 'done', duration: 900});
        run.chunk({text: `${OUTPUT[done]}\n`});
      }
      if (index === STEPS.length) {
        run.setAttribute('result-text', 'Site créé');
        return;
      }
      run.step({id: STEPS[index].id, state: 'running', started: new Date().toISOString()});
      index += 1;
      timer = setTimeout(next, 900);
    };
    next();
  };
  run.addEventListener('sf-progress-run-cancel', (event) => {
    docara.example.log('sf-progress-run-cancel', event.detail);
    clearTimeout(timer);
    run.setAttribute('run-state', 'cancelled');
  });
  run.addEventListener('sf-progress-run-retry', (event) => {
    docara.example.log('sf-progress-run-retry', event.detail);
    start();
  });
  run.addEventListener('sf-progress-run-close', (event) => {
    event.preventDefault();
    docara.example.log('sf-progress-run-close', event.detail);
    start();
  });
  start();
};

initialize();
