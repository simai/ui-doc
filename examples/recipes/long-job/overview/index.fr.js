(async () => {
  await Promise.all(['sf-progress-run', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const job = document.querySelector('#job');
  const notice = document.querySelector('#job-notice');
  const corner = document.querySelector('#job-corner');
  const place = document.querySelector('#job-place');
  const hiddenNote = document.querySelector('#job-hidden');
  const live = document.querySelector('#job-live');
  const TOTAL = 12000;
  let done = 0;
  let timer = 0;

  const say = (text) => { live.textContent = text; };
  const steps = (read, write, images) => [
    {id: 'read', title: 'Lecture de fichier', state: read, ...(read === 'done' ? {duration: 8200} : {})},
    {id: 'write', title: 'Enregistrement des articles', state: write},
    {id: 'images', title: 'Images', state: images},
  ];
  const counters = (added, updated, errors) => [
    {id: 'added', label: 'Ajouté.', value: added},
    {id: 'updated', label: 'Mise à jour', value: updated},
    {id: 'errors', label: '{n} Erreur.|{n} Erreurs|{n} Aucune erreur.', value: errors, status: 'error', zero: 'Aucune erreur.'},
  ];
  const stop = () => { clearInterval(timer); timer = 0; };
  const both = (name, value) => [job, notice].forEach((run) => (value === null ? run.removeAttribute(name) : run.setAttribute(name, value)));
  const reset = () => {
    stop();
    corner.hidden = true;
    place.hidden = false;
    hiddenNote.hidden = true;
    job.errors = [];
    ['result-text', 'errors-total', 'remaining'].forEach((name) => both(name, null));
  };
  const tick = () => {
    done = Math.min(TOTAL, done + 240);
    both('value', String(done));
    both('remaining', String(Math.round((TOTAL - done) / 240) * 1000));
    job.counters = counters(Math.round(done * 0.75), done - Math.round(done * 0.75), 0);
    if (done >= TOTAL) finish('done');
  };
  const run = (from) => {
    reset();
    done = from;
    both('total', String(TOTAL));
    both('value', String(done));
    both('run-state', 'running');
    job.steps = steps('done', 'running', 'waiting');
    job.counters = counters(Math.round(done * 0.75), done - Math.round(done * 0.75), 0);
    timer = setInterval(tick, 500);
  };
  const finish = (state) => {
    stop();
    both('remaining', null);
    if (state === 'done') {
      both('value', String(TOTAL));
      both('run-state', 'done');
      job.steps = steps('done', 'done', 'done');
      job.counters = counters(9227, 2773, 0);
      both('result-text', 'Téléversé 12 000 produits');
      say('Importation de produits terminée');
      if (!corner.hidden) SF.notify({status: 'success', title: 'Importation de produits terminée', text: 'Téléversé 12 000 produits.'});
    }
    if (state === 'partial') {
      both('value', String(TOTAL));
      both('run-state', 'partial');
      job.steps = steps('done', 'done', 'done');
      job.counters = counters(9227, 2755, 18);
      both('errors-total', '18');
      both('result-text', '11 982 Les marchandises sont chargées, 18 les lignes n’ont pas été importées.');
      job.errors = [
        {where: 'chaîne de caractères 218', key: 'TV-55-QL', text: 'prix manquant'},
        {where: 'chaîne de caractères 1 042', key: 'HD-200', text: 'Référence produit en double'},
        {where: 'chaîne de caractères 3 310', text: 'titre vide'},
      ];
      say('Importation de produits complétée par des erreurs');
    }
    if (state === 'failed') {
      both('run-state', 'failed');
      job.steps = [{id: 'read', title: 'Lecture de fichier', state: 'failed', text: 'Fiche produit non trouvée'}, {id: 'write', title: 'Enregistrement des articles', state: 'skipped'}, {id: 'images', title: 'Images', state: 'skipped'}];
      both('result-text', 'Le fichier n’a pas de feuille nommée Produits. Renommer la feuille et essayer à nouveau');
      say('L’importation de produits a échoué');
    }
  };
  const unknown = () => {
    reset();
    done = 0;
    both('total', null);
    both('value', '0');
    both('run-state', 'running');
    job.steps = [];
    job.counters = [];
    timer = setInterval(() => {
      done += 310;
      both('value', String(done));
      // Une fois que le serveur connaît le total, la même barre commence à afficher la progression.
      if (done >= 1550) { stop(); run(done); }
    }, 500);
  };
  const show = (state) => {
    if (state === 'running') run(4812);
    if (state === 'unknown') unknown();
    if (state === 'partial' || state === 'failed' || state === 'done') { reset(); both('total', String(TOTAL)); finish(state); }
  };

  job.addEventListener('sf-progress-run-pause', () => { stop(); both('run-state', 'paused'); say('Importation de produits interrompu'); });
  job.addEventListener('sf-progress-run-resume', () => { both('run-state', 'running'); timer = setInterval(tick, 500); say('Reprise de l’importation de produits'); });
  const cancel = () => { stop(); both('run-state', 'cancelled'); both('remaining', null); corner.hidden = true; place.hidden = false; say('Importation de produits annulée'); };
  job.addEventListener('sf-progress-run-cancel', cancel);
  notice.addEventListener('sf-progress-run-cancel', cancel);
  job.addEventListener('sf-progress-run-minimize', () => { place.hidden = true; corner.hidden = false; });
  notice.addEventListener('sf-progress-run-expand', () => { corner.hidden = true; place.hidden = false; });
  job.addEventListener('sf-progress-run-retry', (event) => { say('L’importation de produits a repris'); run(event.detail?.scope === 'failed' ? TOTAL - 18 : 0); });
  job.addEventListener('sf-progress-run-close', () => { place.hidden = true; hiddenNote.hidden = false; });
  job.addEventListener('sf-progress-run-report', () => say('Le serveur fournit le rapport d’erreur complet'));
  document.querySelector('#job-state').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'running'));
  show('running');
})();
