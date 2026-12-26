(async () => {
  // Hidden sections load when shown. Supply their data only after they become visible.
  await customElements.whenDefined('sf-button');
  const fill = {
    bar: async () => {
      await customElements.whenDefined('sf-alert-bar');
      const bar = document.querySelector('#msg-bar');
      bar.items = [{id: 'disk', level: 'error', text: 'The disk is 98% full. Sites will soon be unable to save files or database changes.', source: 'Server', action: {label: 'Free up space', href: '#disk'}}];
    },
    centre: async () => {
      await customElements.whenDefined('sf-list');
      document.querySelector('#msg-centre').items = [
        {id: 'n1', icon: 'cloud_done', text: 'Backup of shop.example.com complete', supporting: 'Server · 03:10'},
        {id: 'n2', icon: 'person_add', text: 'Anna Kotova was added as an editor', supporting: 'Users · 10:42'},
        {id: 'n3', icon: 'warning', text: 'The certificate for demo.example.com expires in 6 days', supporting: 'Sites · 11:05'},
        {id: 'n4', icon: 'shopping_cart', text: 'New order #48,215 for RUB 12,400', supporting: 'Store · 12:30'},
      ];
    },
  };
  // sf-button forwards data attributes to its inner button, so read the location from that button.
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
    SF.notify({status: 'success', title: 'Record saved', text: '“Fall sale” has been published on the site.', action: {label: 'Undo', onSelect: () => {}}});
  });
  document.querySelector('#msg-offline').addEventListener('click', () => {
    SF.notify({status: 'error', title: 'Not saved: no connection', text: 'Your changes are still in the form.', duration: 0, action: {label: 'Retry', onSelect: () => {}}});
  });
  document.querySelector('[data-for="form"] sf-alert').addEventListener('sf-alert-action', () => {
    document.querySelector('#msg-slug input')?.focus();
  });
})();
