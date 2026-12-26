const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['tag-group', 'tag']);
  const group = document.querySelector('#tag-group-cities');
  const left = document.querySelector('#tag-group-cities-left');

  // O ícone cruzado e Excluir apenas pedem: a página remove a tag por si só.
  group.addEventListener('sf-tag-close', (event) => {
    event.target.remove();
    // Apenas as tags do grupo: as cópias em «+N» pertencem ao popup.
    const count = group.querySelectorAll(':scope > sf-tag').length;
    left.textContent = count ? `Cidades selecionadas: ${count}.` : 'Nenhum cidade selecionada.';
  });
};

start();
