(async () => {
  await customElements.whenDefined('sf-alert-bar');
  const bar = document.querySelector('#phone-bar');
  bar.items = [{id: 'disk', level: 'error', text: 'Der Datenträger ist zu 98 % belegt. Websites können bald keine Dateien oder Datenbanken mehr speichern.', source: 'Server', action: {label: 'Speicherplatz freigeben', href: '#disk'}}];
  bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
})();
