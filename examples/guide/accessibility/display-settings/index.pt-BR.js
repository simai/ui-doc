// O painel grava a escolha em <html>, e os estilos do Core a aplicam em todas as páginas.
// Neste exemplo, a escolha dura até a página ser recarregada.

const names = {scheme: 'esquema de cores', textScale: 'tamanho do texto', textSpacing: 'espaçamento', images: 'imagens', motion: 'movimento', font: 'fonte', links: 'links', reset: 'aparência padrão'};
const state = document.querySelector('#display-settings-state');

document.addEventListener('sf-display-settings-change', (event) => {
  const {setting, settings} = event.detail ?? {};
  state.textContent = setting === 'reset'
    ? 'Aparência padrão restaurada'
    : `Alteração: ${names[setting] ?? setting} · Texto: ${settings?.textScale ?? 100}%`;
});

// O quadro do exemplo define o tamanho da fonte diretamente em <html>. Libere essa regra
// ao ampliar o texto para que o tamanho definido pelo Core prevaleça.
let docaraRootSize = document.documentElement.style.fontSize;
const letTextScaleWork = () => {
  const root = document.documentElement;
  const scaled = root.hasAttribute('data-sf-text-scale');
  if (!scaled && root.style.fontSize) docaraRootSize = root.style.fontSize;
  if (scaled && root.style.fontSize) root.style.removeProperty('font-size');
  else if (!scaled && docaraRootSize && root.style.fontSize !== docaraRootSize) root.style.fontSize = docaraRootSize;
};
new MutationObserver(letTextScaleWork).observe(document.documentElement, {attributes: true, attributeFilter: ['data-sf-text-scale', 'style']});
