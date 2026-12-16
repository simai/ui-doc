// Les réglages conservent les valeurs et la page les applique. Le thème est défini
// par une classe sur le conteneur externe ; la couleur forme un thème sur le conteneur
// interne via SF.ThemePalette, chargé par data-sf-theme-palette. La zone colorée
// hérite du thème qui l’entoure, d’où la classe un niveau au-dessus.

const scheme = document.querySelector('#settings-theme-scheme');
const page = document.querySelector('#settings-theme-page');
const state = document.querySelector('#settings-theme-state');
const themeNames = {system: 'système', light: 'clair', dark: 'sombre'};
let removeTheme = null;

const applyTheme = (value) => {
  scheme.classList.toggle('theme-light', value === 'light');
  scheme.classList.toggle('theme-dark', value === 'dark');
};

// Une teinte utilise son nom (blue), une couleur personnalisée son code (#00838f).
const applyColor = (value) => {
  const palette = window.SF?.ThemePalette;
  if (!palette) return;
  const hex = value.startsWith('#') ? value : palette.staticPalette()[value]?.tones?.[50];
  if (!hex) return;
  removeTheme?.();
  removeTheme = palette.applyTheme(palette.themeFromColor(hex), page);
};

const showState = (values) => {
  state.textContent = `Thème: ${themeNames[values.theme]}, couleur: ${values.color}`;
};

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const settings = document.querySelector('#settings-theme-menu');
  const whenPalette = (run) => (window.SF?.ThemePalette ? run() : window.addEventListener('theme-palette:ready', run, {once: true}));

  settings.addEventListener('sf-settings-changed', (event) => {
    const {id, value} = event.detail ?? {};
    if (id === 'theme') applyTheme(value);
    if (id === 'color') applyColor(value);
    showState(settings.values);
  });
  whenPalette(() => applyColor(settings.values.color));
  showState(settings.values);
};

initialize();
