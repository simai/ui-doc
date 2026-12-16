const startModalSize = (Modal) => {
  const variants = {
    'question': ['Supprimer le dossier « Dossiers » ?', '<p class="m-0">Boîte de dialogue de confirmation : 28rem.</p>', {size: 'question'}],
    'form': ['Renommer le dossier', '<p class="m-0">Boîte de dialogue de formulaire par défaut (36rem) pour une tâche courte comportant cinq à sept champs.</p>', {}],
    'wide': ['Comparer les offres', '<p class="m-0">Boîte de dialogue large (48rem) pour la lecture, les tableaux et les comparaisons.</p>', {size: 'wide'}],
    'full': ['Contrat_2026.pdf', '<p class="m-0">Le document est ouvert en plein écran.</p>', {size: 'full'}],
  };

  Object.entries(variants).forEach(([key, [title, html, options]]) => {
    const id = `modal-size-${key}`;
    if (Modal.registry.has(id)) return;

    new Modal({
      id,
      param: {
        container: '#modal-example-box',
        title,
        html,
        ...options,
      },
    });
  });
};

if (window.SF?.Loader) {
  window.SF.Loader.ready('Modal', startModalSize);
} else {
  window.addEventListener('sf-loader-init', () => window.SF.Loader.ready('Modal', startModalSize), {once: true});
}
