(async () => {
  // Charge de sections cachées lorsqu’elles sont montrées..
  await customElements.whenDefined('sf-button');
  const fill = {
    bar: async () => {
      await customElements.whenDefined('sf-alert-bar');
      const bar = document.querySelector('#msg-bar');
      bar.items = [{id: 'disk', level: 'error', text: 'Le disque est plein. 98 %: Les sites cesseront de stocker les fichiers et les bases de données..', source: 'Serveur', action: {label: 'Libérer de l’espace.', href: '#disk'}}];
    },
    centre: async () => {
      await customElements.whenDefined('sf-list');
      document.querySelector('#msg-centre').items = [
        {id: 'n1', icon: 'cloud_done', text: 'Sauvegarde boutique.example prête', supporting: 'Serveur · 03:10'},
        {id: 'n2', icon: 'person_add', text: 'Anna Kotova a été ajoutée en tant que rédactrice', supporting: 'Utilisateurs · 10:42'},
        {id: 'n3', icon: 'warning', text: 'Certificat demo.example.org expire dans 6 jours', supporting: 'Sites · 11:05'},
        {id: 'n4', icon: 'shopping_cart', text: 'Nouvelle commande № 48 215 sur 12 400 €', supporting: 'Boutique · 12:30'},
      ];
    },
  };
  // sf-button déplace data-attributs sur le bouton personnalisé : sa position sert de référence.
  const what = document.querySelector('#what');
  const choose = (place) => {
    what.querySelectorAll('sf-button').forEach((host) => host.toggleAttribute('pressed', host.querySelector('button')?.dataset.place === place));
    document.querySelectorAll('[data-for]').forEach((part) => { part.hidden = part.dataset.for !== place; });
    fill[place]?.();
  };
  what.addEventListener('click', (event) => {
    const place = event.target.closest('button[data-place]')?.dataset.place;
    if (place) choose(place);
  });

  document.querySelector('#msg-bar').addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());

  document.querySelector('#msg-save').addEventListener('click', () => {
    SF.notify({status: 'success', title: 'La sauvegarde a été effectuée.', text: '« La vente d’automne est publiée sur le site Web.', action: {label: 'Annuler', onSelect: () => {}}});
  });
  document.querySelector('#msg-offline').addEventListener('click', () => {
    SF.notify({status: 'error', title: 'Pas de sauvegarde : pas de connexion.', text: 'Les modifications sont restées sous forme..', duration: 0, action: {label: 'Réessayer', onSelect: () => {}}});
  });
  document.querySelector('[data-for="form"] sf-alert').addEventListener('sf-alert-action', () => {
    document.querySelector('#msg-slug input')?.focus();
  });
})();
