(async () => {
  await customElements.whenDefined('sf-alert-bar');
  const bar = document.querySelector('#phone-bar');
  bar.items = [{id: 'disk', level: 'error', text: 'Le disque est plein. 98 %: Les sites cesseront de stocker les fichiers et les bases de données..', source: 'Serveur', action: {label: 'Libérer de l’espace.', href: '#disk'}}];
  bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
})();
