// Il pannello applica la scelta a <html>. Gli stili di base ne riflettono gli effetti in tutta la pagina. Il registro dell’esempio descrive la modifica.
const names = {scheme: 'schema di colore', textScale: 'dimensione testo', textSpacing: 'spazio', images: 'Immagini', motion: 'movimento', font: 'carattere', links: 'riferimenti'};
const said = document.querySelector('#display-settings-said');

document.addEventListener('sf-display-settings-change', (event) => {
  const {setting, settings} = event.detail;
  said.textContent = setting === 'reset'
    ? 'Versione standard ripristinata.'
    : `Modificato: ${names[setting] ?? setting}. Testo ${settings.textScale} %.`;
});
