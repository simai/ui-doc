(async () => {
  await customElements.whenDefined('sf-alert-bar');
  const admin = document.querySelector('#phone-admin');
  const site = document.querySelector('#phone-site');
  admin.items = [
    {id: 'disk', level: 'error', text: 'Le disque est plein. 98 %: Les sites cesseront de stocker les fichiers et les bases de données..', source: 'Serveur', action: {label: 'Libérer de l’espace.', href: '#disk'}},
    {id: 'licence', level: 'warning', text: 'Licence SIMAI Pro Il se termine. 30 novembre.', action: {label: 'Prolonger', href: '#licence'}, acknowledge: {label: 'Lu.'}},
  ];
  site.items = [{id: 'site', level: 'info', text: 'Du 02:00 jusqu’à 03:00 (heure de Moscou), le site sera en maintenance. Les commandes reprendront après 03:00.'}];
  [admin, site].forEach((bar) => bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault()));
})();
