// Cada botão abre seu painel com a função open(): os quatro painéis vêm do mesmo lado, então suas larguras são comparadas lado a lado. O exemplo é desenhado em largura de tela de desktop (1280): em um quadro com largura menor que 44rem, cada painel lateral ocupa toda a tela, como em um celular, e os quatro tamanhos pareceriam iguais.
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['drawer']);
  for (const button of document.querySelectorAll('[data-size-panel]')) {
    const drawer = document.getElementById(button.dataset.sizePanel);
    button.addEventListener('click', () => {
      // Um painel de cada vez: o que estiver aberto antes fecha primeiro.
      for (const other of document.querySelectorAll('sf-drawer[open]')) if (other !== drawer) other.close();
      drawer.toggle();
    });
  }
};

start();
