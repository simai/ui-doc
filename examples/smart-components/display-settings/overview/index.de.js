// Das Panel speichert die Auswahl, der Framework-Kern wendet sie auf jeder Seite an.
// Im Beispielrahmen gilt die Auswahl nur bis zum erneuten Laden.
const names = {scheme: 'Farbschema', textScale: 'Textgröße', textSpacing: 'Abstände', images: 'Bilder', motion: 'Bewegung', font: 'Schriftart', links: 'Links'};
const said = document.querySelector('#display-settings-said');

document.addEventListener('sf-display-settings-change', (event) => {
  const {setting, settings} = event.detail;
  said.textContent = setting === 'reset'
    ? 'Standardansicht wiederhergestellt.'
    : `Geändert: ${names[setting] ?? setting}. Textgröße: ${settings.textScale} %.`;
});
