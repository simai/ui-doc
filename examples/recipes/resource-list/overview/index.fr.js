// La page fournit les données et la liste affiche les lignes. La recherche et le filtre des problèmes agissent sur le même tableau. L’état vide offre un moyen de retrouver tous les sites. La ligne ouvre la fiche ; le menu « ⋯ » contient les autres actions. La suppression suit la recette correspondante. Le journal montre les événements reçus par la page.
const sites = [
  {id: 's1', text: 'Le magasin « Nord Vents »»', supporting: 'vent-du-nord.example · Boutique', icon: 'storefront', state: 'on'},
  {id: 's2', text: 'Site Web de l’entreprise', supporting: 'simai.example · Site vitrine', icon: 'language', state: 'on'},
  {id: 's3', text: 'Blog de voyage', supporting: 'carnet-de-voyage.example · Blog', icon: 'article', state: 'on', badge: {text: 'Certificat', tone: 'warning'}},
  {id: 's4', text: 'Page de campagne de printemps', supporting: 'spring.vent-du-nord.example · Page de présentation', icon: 'campaign', state: 'off', badge: {text: 'Arrêt', tone: 'neutral'}},
  {id: 's5', text: 'Documentation API', supporting: 'docs.simai.example · Documentation', icon: 'menu_book', state: 'on'},
  {id: 's6', text: 'Portail des partenaires', supporting: 'partners.simai.example · Portail', icon: 'handshake', state: 'on', badge: {text: 'Pas de sauvegarde', tone: 'error'}},
  {id: 's7', text: 'Archives de nouvelles 2024', supporting: 'news-2024.simai.example · Blog', icon: 'article', state: 'off', badge: {text: 'Arrêt', tone: 'neutral'}},
  {id: 's8', text: 'École de programmation', supporting: 'ecole-du-code.example · Cours', icon: 'school', state: 'on'},
  {id: 's9', text: 'Café de la rue du Jardin', supporting: 'sadovaya.coffee · Site vitrine', icon: 'local_cafe', state: 'on'},
];

// Au premier affichage, la liste déplace l’état vide depuis son slot. Attendez quelques images avant de le lire.
const settled = async (selector) => {
  for (let frame = 0; frame < 30; frame++) {
    const element = document.querySelector(selector);
    if (element) return element;
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
  return null;
};

const initialize = async () => {
  await Promise.all(['sf-list', 'sf-input', 'sf-segmented', 'sf-empty-state'].map((tag) => customElements.whenDefined(tag)));
  const list = document.querySelector('#sites');
  const search = document.querySelector('#sites-search');
  const state = document.querySelector('#sites-state');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';

  let query = '';
  let shown = 'all';
  const render = () => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const items = sites.filter((site) => (shown === 'all' || Boolean(site.badge))
      && words.every((word) => `${site.text} ${site.supporting}`.toLowerCase().includes(word)));
    // La ligne d’un site déjà arrêté ne propose pas de l’arrêter de nouveau.
    list.setItems({items: items.map((site) => (site.state === 'off' ? {...site, actions: ['visit', 'copy']} : site)), options: {hasMore: false}});
  };

  list.actions = [
    {id: 'visit', text: 'Ouvrir le site.', icon: 'open_in_new'},
    {id: 'copy', text: 'Copier le domaine', icon: 'content_copy'},
    {id: 'stop', text: 'Arrêtez.', icon: 'pause_circle'},
  ];

  search.addEventListener('input', () => {
    query = String(search.value ?? '');
    render();
  });
  state.addEventListener('change', (event) => {
    shown = event.detail.value;
    render();
  });
  const empty = await settled('#sites-empty');
  empty.actions = [{id: 'reset', text: 'Afficher tout', appearance: 'outline'}];
  empty.addEventListener('sf-empty-state-action', () => {
    query = '';
    shown = 'all';
    search.value = '';
    state.value = 'all';
    render();
  });
  list.addEventListener('sf-list-open', (event) => {
    list.selected = event.detail.id;
  });
  list.addEventListener('sf-list-apply', (event) => {
    if (event.detail.action !== 'stop') return;
    const site = sites.find((entry) => entry.id === event.detail.ids[0]);
    if (!site) return;
    site.state = 'off';
    site.badge = {text: 'Arrêt', tone: 'neutral'};
    render();
  });

  render();
};

initialize();
