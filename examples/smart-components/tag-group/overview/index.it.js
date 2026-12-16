const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['tag-group', 'tag']);
  const group = document.querySelector('#tag-group-cities');
  const left = document.querySelector('#tag-group-cities-left');

  // La croce e il tasto Canc inviano una richiesta. La pagina rimuove il tag.
  group.addEventListener('sf-tag-close', (event) => {
    event.target.remove();
    // Conta solo i tag del gruppo. Le copie in «+N» appartengono al menu.
    const count = group.querySelectorAll(':scope > sf-tag').length;
    left.textContent = count ? `Città selezionate: ${count}.` : 'Nessuna città selezionata.';
  });
};

start();
