(async () => {
  const messages = {
    disk: {id: 'disk', level: 'error', text: 'Le disque est plein. 98 %: Les sites cesseront de stocker les fichiers et les bases de données..', source: 'Serveur', time: '2026-11-14T08:58:00+03:00', action: {label: 'Libérer de l’espace.', href: '#disk'}},
    down: {id: 'down', level: 'error', text: 'boutique.example ne répond plus. 12 minutes.', source: 'Site boutique.example', time: '2026-11-14T08:48:00+03:00', action: {label: 'Ouvrir le site.', href: '#site'}},
    licence: {id: 'licence', level: 'warning', text: 'Licence SIMAI Pro Il se termine. 30 novembre. Les mises à jour cesseront après cette date.', source: 'Licence', time: '2026-11-14T07:00:00+03:00', action: {label: 'Prolonger', href: '#licence'}, acknowledge: {label: 'Lu.'}},
    trial: {id: 'trial', level: 'info', text: 'Période d’essai : temps restant 9 jours.', source: 'Forfait', time: '2026-11-14T06:00:00+03:00', action: {label: 'Choisir un plan', href: '#tariff'}, acknowledge: {label: 'Lu.'}},
  };
  const sets = {
    one: [messages.licence],
    many: [messages.licence, messages.disk, messages.down, messages.trial],
    error: [messages.disk],
    none: [],
  };
  await Promise.all(['sf-alert-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const bar = document.querySelector('#bar-main');
  const seen = new Set();
  let current = 'many';
  const show = () => { bar.items = sets[current].filter((item) => !seen.has(item.id)); };
  bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  bar.addEventListener('sf-alert-bar-acknowledge', (event) => { seen.add(event.detail?.id); show(); });
  document.querySelector('#bar-state').addEventListener('sf-button-group-change', (event) => {
    current = event.detail?.value ?? current;
    seen.clear();
    show();
  });
  show();
})();
