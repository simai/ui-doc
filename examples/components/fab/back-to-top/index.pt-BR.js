// Neste exemplo, o quadro da documentação não pode rolar como uma página.
// Por isso, o bloco com o relatório simula a página e fornece a posição,
// a rolagem e o evento de rolagem. Em um site, este trecho é desnecessário:
// Fab acompanha a própria página.
const page = document.querySelector('#fab-example-page');
Object.defineProperty(window, 'scrollY', {get: () => page.scrollTop});
window.scrollTo = (options) => page.scrollTo(options);
page.addEventListener('scroll', () => window.dispatchEvent(new Event('scroll')));

// O botão aparece após 200 px de rolagem. Acione-o para voltar ao topo.
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Fab', (Fab) => {
  if (document.querySelector('.sf-fab')) return;
  const fab = new Fab({attrs: {'aria-label': 'Voltar ao topo'}});
  document.body.append(fab.render());
}));
