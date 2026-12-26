// Die Auswahl wird auf <html> angewendet. Die Kernstile lesen sie auch auf Seiten
// ohne Bedienfeld. In diesem Beispiel gilt sie nur bis zum Neuladen.

const names = {scheme: 'Farbschema', textScale: 'Textgröße', textSpacing: 'Abstände', images: 'Bilder', motion: 'Bewegung', font: 'Schriftart', links: 'Links', reset: 'Standardansicht'};
const state = document.querySelector('#display-settings-state');

document.addEventListener('sf-display-settings-change', (event) => {
  const {setting, settings} = event.detail ?? {};
  state.textContent = setting === 'reset'
    ? 'Standardansicht wiederhergestellt'
    : `Geändert: ${names[setting] ?? setting}; aktuelle Skalierung: ${settings?.textScale ?? 100} %`;
});

// Der Dokumentationsrahmen setzt die Schriftgröße inline auf <html>.
// Während der Skalierung muss die CSS-Regel des Kerns greifen.
// Auf einer eigenständigen Website entfällt diese Anpassung.
let docaraRootSize = document.documentElement.style.fontSize;
const letTextScaleWork = () => {
  const root = document.documentElement;
  const scaled = root.hasAttribute('data-sf-text-scale');
  if (!scaled && root.style.fontSize) docaraRootSize = root.style.fontSize;
  if (scaled && root.style.fontSize) root.style.removeProperty('font-size');
  else if (!scaled && docaraRootSize && root.style.fontSize !== docaraRootSize) root.style.fontSize = docaraRootSize;
};
new MutationObserver(letTextScaleWork).observe(document.documentElement, {attributes: true, attributeFilter: ['data-sf-text-scale', 'style']});
