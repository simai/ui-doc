// Le etichette personalizzate valgono anche per chi usa uno screen reader.
const parolePannello = {
  "label-text": "Impostazioni di visualizzazione",
  "text-label": "Testo",
  "text-smaller": "Riduci il testo",
  "text-larger": "Ingrandisci il testo",
  "text-smaller-mark": "A−",
  "text-larger-mark": "A+",
  "text-value": "{value}%",
  "colour-label": "Colore",
  "scheme-site": "Colori del sito",
  "scheme-black-on-white": "Nero su bianco",
  "scheme-white-on-black": "Bianco su nero",
  "scheme-yellow-on-black": "Giallo su nero",
  "scheme-blue-on-sky": "Blu su azzurro",
  "scheme-brown-on-cream": "Marrone su crema",
  "colour-system": "I colori sono definiti dal dispositivo",
  "spacing-label": "Spaziatura",
  "spacing-normal": "Normale",
  "spacing-wide": "Ampia",
  "images-label": "Immagini",
  "images-colour": "A colori",
  "images-grey": "In scala di grigi",
  "images-hide": "Nascondi",
  "motion-label": "Movimento",
  "motion-system": "Come sul dispositivo",
  "motion-reduce": "Disattiva",
  "motion-device": "Il dispositivo riduce già le animazioni",
  "font-label": "Carattere",
  "site-font": "Quello del sito",
  "sans-font": "Senza grazie",
  "serif-font": "Con grazie",
  "links-label": "Link",
  "underline-links": "Sottolinea",
  "reset-text": "Vista predefinita",
  "skip-link-text": "Vai al contenuto"
};
customElements.whenDefined('sf-display-settings').then(() => {
  SF.language.register('sf-display-settings', 'it', parolePannello);
});

// Il pannello imposta le preferenze su <html>. Core le applica anche alle pagine
// senza il pannello. In questa anteprima le preferenze durano fino al ricaricamento.
const names = {
  scheme: 'combinazione di colori', textScale: 'dimensione del testo',
  textSpacing: 'spaziatura', images: 'immagini', motion: 'movimento',
  font: 'carattere', links: 'link', reset: 'vista predefinita'
};
const state = document.querySelector('#display-settings-state');

document.addEventListener('sf-display-settings-change', (event) => {
  const {setting, settings} = event.detail ?? {};
  state.textContent = setting === 'reset'
    ? 'Vista predefinita ripristinata'
    : `Impostazione modificata: ${names[setting] ?? setting}. Dimensione del testo: ${settings?.textScale ?? 100}%.`;
});

// Docara copia la dimensione del carattere in uno stile inline su <html>.
// Nell’anteprima lo rimuoviamo durante l’ingrandimento per dare effetto alla
// regola di Core. In una normale pagina del sito non occorre questo passaggio.
let docaraRootSize = document.documentElement.style.fontSize;
const letTextScaleWork = () => {
  const root = document.documentElement;
  const scaled = root.hasAttribute('data-sf-text-scale');
  if (!scaled && root.style.fontSize) docaraRootSize = root.style.fontSize;
  if (scaled && root.style.fontSize) root.style.removeProperty('font-size');
  else if (!scaled && docaraRootSize && root.style.fontSize !== docaraRootSize) root.style.fontSize = docaraRootSize;
};
new MutationObserver(letTextScaleWork).observe(document.documentElement, {attributes: true, attributeFilter: ['data-sf-text-scale', 'style']});
