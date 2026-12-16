// L’état vide explique l’absence de contenu et propose une action pertinente. Ici, elle crée le premier produit, affiche le compteur et le bouton « Ajouter » dans l’en-tête. « Recommencer » rétablit l’état initial.
const initialize = async () => {
  await Promise.all(['sf-empty-state', 'sf-list', 'sf-header-page', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const header = document.querySelector('#first-header');
  const empty = document.querySelector('#first-empty');
  const state = document.querySelector('#first-state');
  const list = document.querySelector('#first-list');
  const reset = document.querySelector('#first-reset');
  if (!header || header.dataset.exampleReady === 'true') return;
  header.dataset.exampleReady = 'true';

  // L’en-tête lit ses slots à l’initialisation : placez son bouton « Ajouter » dans le balisage initial et montrez-le seulement après l’apparition du premier produit.
  const add = document.querySelector('#first-add');

  state.addEventListener('click', (event) => {
    if (!event.target.closest('sf-button')) return;
    list.setItems({items: [{id: 'p1', text: 'Mug isotherme « Vent du Nord »', supporting: '1 290 € · Brouillon', icon: 'inventory_2'}], options: {hasMore: false}});
    empty.hidden = true;
    list.hidden = false;
    reset.hidden = false;
    header.setAttribute('count', '1');
    add.hidden = false;
    docara.example.log('add', {first: true});
  });
  reset.addEventListener('click', () => {
    empty.hidden = false;
    list.hidden = true;
    reset.hidden = true;
    header.removeAttribute('count');
    add.hidden = true;
    state.querySelector('sf-button')?.focus();
  });
};

initialize();
