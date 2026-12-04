const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['tag-group', 'tag']);
  const group = document.querySelector('#tag-group-cities');
  const left = document.querySelector('#tag-group-cities-left');

  // Kreuz und Delete fordern das Entfernen an. Die Seite entfernt das Tag.
  group.addEventListener('sf-tag-close', (event) => {
    event.target.remove();
    // Nur direkte Tags zählen. Die Kopien in „+N“ gehören zum Popup.
    const count = group.querySelectorAll(':scope > sf-tag').length;
    left.textContent = count ? `Ausgewählte Städte: ${count}.` : 'Keine Stadt ausgewählt.';
  });
};

start();
