const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// SF.pageLanguage e SF.pageText respeitam o atributo lang de cada bloco.
const WORDS = {'pt-BR': {empty: 'Seu carrinho está vazio'}, en: {empty: 'Your cart is empty'}};
const draw = () => {
  for (const block of document.querySelectorAll('[data-page-text]')) {
    block.textContent = window.SF.pageText(WORDS, 'empty', block, 'project-cart');
    log('SF.pageText', {lang: window.SF.pageLanguage(block), text: block.textContent});
  }
};
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  draw();
  document.getElementById('page-text-register').addEventListener('click', () => {
    SF.language.register('project-cart', 'pt-BR', {empty: 'Não há produtos no seu carrinho'});
    draw();
  });
};

start();
