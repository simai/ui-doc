(async () => {
  // Le sezioni nascoste si caricano quando vengono mostrate. Assegna i dati solo quando la sezione è
  // visibile.
  await customElements.whenDefined('sf-button');
  const fill = {
    bar: async () => {
      await customElements.whenDefined('sf-alert-bar');
      const bar = document.querySelector('#msg-bar');
      bar.items = [{id: 'disk', level: 'error', text: 'Il disco è pieno al 98%. I siti non saranno presto in grado di salvare file o modifiche al database.', source: 'Server', action: {label: 'Libera spazio', href: '#disk'}}];
    },
    centre: async () => {
      await customElements.whenDefined('sf-list');
      document.querySelector('#msg-centre').items = [
        {id: 'n1', icon: 'cloud_done', text: 'Backup di shop.example.com completo', supporting: 'Server · 03:10'},
        {id: 'n2', icon: 'person_add', text: 'Anna Conti è stato aggiunto come editor', supporting: 'Utenti · 10:42'},
        {id: 'n3', icon: 'warning', text: 'Il certificato per demo.example.com scade tra 6 giorni', supporting: 'Siti · 11:05'},
        {id: 'n4', icon: 'shopping_cart', text: 'Nuovo ordine 48215 per € 12,400', supporting: 'Negozio · 12:30'},
      ];
    },
  };
  // sf-button inoltra gli attributi data al pulsante interno: leggi la destinazione da quel pulsante.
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
    SF.notify({status: 'success', title: 'Registra salvato', text: '«Vendita a cascata» è stato pubblicato sul sito.', action: {label: 'Annulla', onSelect: () => {}}});
  });
  document.querySelector('#msg-offline').addEventListener('click', () => {
    SF.notify({status: 'error', title: 'Non salvato: nessuna connessione', text: 'Le modifiche sono ancora nel modulo.', duration: 0, action: {label: 'Riprova', onSelect: () => {}}});
  });
  document.querySelector('[data-for="form"] sf-alert').addEventListener('sf-alert-action', () => {
    document.querySelector('#msg-slug input')?.focus();
  });
})();
