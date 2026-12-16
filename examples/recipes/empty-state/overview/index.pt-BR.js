// A primeira tela de uma seção vazia: por que ela está vazia e a única coisa a ser
// fazer. A ação faz isso de uma vez aqui — O primeiro produto aparece, o
// O cabeçalho recebe sua contagem e seu próprio “Add” — e “Começar de novo” vai
// Volte para a tela vazia.
const initialize = async () => {
  await Promise.all(['sf-empty-state', 'sf-list', 'sf-header-page', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const header = document.querySelector('#first-header');
  const empty = document.querySelector('#first-empty');
  const state = document.querySelector('#first-state');
  const list = document.querySelector('#first-list');
  const reset = document.querySelector('#first-reset');
  if (!header || header.dataset.exampleReady === 'true') return;
  header.dataset.exampleReady = 'true';

  // O cabeçalho leva seus slots quando ele começa, então seu “Add” está no
  // Marcação desde o início e só é mostrada quando há um primeiro produto.
  const add = document.querySelector('#first-add');

  state.addEventListener('click', (event) => {
    if (!event.target.closest('sf-button')) return;
    list.setItems({items: [{id: 'p1', text: 'Caneca de viagem do vento norte', supporting: 'R$ 1.290,00 · Projeto', icon: 'inventory_2'}], options: {hasMore: false}});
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
