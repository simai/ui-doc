const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['tag-group', 'tag']);
  const chosen = document.querySelector('#tag-group-chosen');
  const show = document.querySelector('#tag-group-show');
  const status = document.querySelector('#tag-group-status');
  const say = () => {
    const many = status.selectedIds ?? [];
    chosen.textContent = `Mostra: ${show.selected || 'nessuna azione'}. Stato: ${many.length ? many.join(', ') : 'qualsiasi'}.`;
  };

  // Il gruppo comunica l’intera selezione, l’identificatore del tag premuto e il suo nuovo stato.
  for (const group of [show, status]) {
    group.addEventListener('sf-tag-group-select', say);
  }
  say();
};

start();
