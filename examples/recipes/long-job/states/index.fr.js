(async () => {
  await customElements.whenDefined('sf-progress-run');
  const run = (state) => document.querySelector(`[data-state="${state}"]`);
  run('queued').steps = [
    {id: 'dump', title: 'Export de la base de données', state: 'waiting'},
    {id: 'pack', title: 'Création de l’archive des fichiers', state: 'waiting'},
    {id: 'send', title: 'Envoi au stockage', state: 'waiting'},
  ];
  run('partial').counters = [
    {id: 'added', label: 'Ajouté.', value: 9227},
    {id: 'updated', label: 'Mise à jour', value: 2755},
    {id: 'errors', label: '{n} Erreur.|{n} Erreurs|{n} Aucune erreur.', value: 18, status: 'error'},
  ];
  run('partial').errors = [
    {where: 'chaîne de caractères 218', key: 'TV-55-QL', text: 'prix manquant'},
    {where: 'chaîne de caractères 1 042', key: 'HD-200', text: 'Référence produit en double'},
  ];
  run('failed').steps = [
    {id: 'dns', title: 'Adresse du site', state: 'done', duration: 1200},
    {id: 'files', title: 'Fichiers du site', state: 'failed', text: 'Pas assez d’espace disque'},
    {id: 'ssl', title: 'Certificat', state: 'skipped'},
  ];
  run('done').steps = [
    {id: 'dump', title: 'Export de la base de données', state: 'done', duration: 8200},
    {id: 'pack', title: 'Création de l’archive des fichiers', state: 'done', duration: 61000},
    {id: 'send', title: 'Envoi au stockage', state: 'done', duration: 12400},
  ];
})();
