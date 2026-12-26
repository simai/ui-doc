(async () => {
  await customElements.whenDefined('sf-alert-bar');
  const bar = document.querySelector('#phone-bar');
  bar.items = [{id: 'disk', level: 'error', text: 'Il disco è pieno al 98%. I siti non saranno presto in grado di salvare file o modifiche al database.', source: 'Server', action: {label: 'Libera spazio', href: '#disk'}}];
  bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
})();
