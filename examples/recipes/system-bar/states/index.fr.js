(async () => {
  const disk = {id: 'disk', level: 'error', text: 'Le disque est plein. 98 %: Les sites cesseront de stocker les fichiers et les bases de données..', source: 'Serveur', action: {label: 'Libérer de l’espace.', href: '#disk'}};
  const licence = {id: 'licence', level: 'warning', text: 'Licence SIMAI Pro Il se termine. 30 novembre.', source: 'Licence', action: {label: 'Prolonger', href: '#licence'}, acknowledge: {label: 'Lu.'}};
  const trial = {id: 'trial', level: 'info', text: 'Période d’essai : temps restant 9 jours.', source: 'Forfait', acknowledge: {label: 'Lu.'}};
  const site = {id: 'site', level: 'info', text: 'Du 02:00 jusqu’à 03:00 (heure de Moscou), le site sera en maintenance. Les commandes reprendront après 03:00.'};
  await customElements.whenDefined('sf-alert-bar');
  const put = (id, items) => {
    const bar = document.querySelector(id);
    bar.items = items;
    bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  };
  put('#st-error', [disk]);
  put('#st-warning', [licence]);
  put('#st-many', [disk, licence, trial]);
  put('#st-site', [site]);
})();
