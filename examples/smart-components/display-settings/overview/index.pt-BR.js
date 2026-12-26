// O painel escreve a escolha no <html>; os estilos principais do site exibem essa escolha em todas as páginas. A página apenas escuta para saber o que mudou. Neste exemplo, o navegador mantém nada: a escolha persiste até que a página seja recarregada.
const names = {scheme: 'esquema de cores', textScale: 'tamanho do texto', textSpacing: 'Intervalos', images: 'imagens', motion: 'movimento', font: 'fonte', links: 'Links'};
const said = document.querySelector('#display-settings-said');

document.addEventListener('sf-display-settings-change', (event) => {
  const {setting, settings} = event.detail;
  said.textContent = setting === 'reset'
    ? 'Versão normal retornada.'
    : `Alterado: ${names[setting] ?? setting}. Texto ${settings.textScale} %.`;
});
