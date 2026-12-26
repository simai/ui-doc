// As configurações apenas mantêm os valores; a página os aplica: o tema como uma classe no bloco externo, a cor como um tema construído a partir dela no bloco interno (SF.ThemePalette, carregado por data-sf-theme-palette). A área da cor segue o esquema ao redor, então a classe do tema avança um nível acima.

const scheme = document.querySelector('#settings-theme-scheme');
const page = document.querySelector('#settings-theme-page');
const state = document.querySelector('#settings-theme-state');
const themeNames = {system: 'como no sistema', light: 'claro', dark: 'escuro'};
const colorNames = {
  red: 'Vermelho',
  orange: 'Laranja',
  amber: 'Âmbar',
  green: 'Verde',
  teal: 'Verde-azulado',
  sky: 'Azul-celeste',
  blue: 'Azul',
  violet: 'Violeta',
  pink: 'Rosa',
  gray: 'Cinza',
};
let removeTheme = null;

const applyTheme = (value) => {
  scheme.classList.toggle('theme-light', value === 'light');
  scheme.classList.toggle('theme-dark', value === 'dark');
};

// A paleta de tons traz o nome (azul), uma cor própria como código (#00838f).
const applyColor = (value) => {
  const palette = window.SF?.ThemePalette;
  if (!palette) return;
  const hex = value.startsWith('#') ? value : palette.staticPalette()[value]?.tones?.[50];
  if (!hex) return;
  removeTheme?.();
  removeTheme = palette.applyTheme(palette.themeFromColor(hex), page);
};

const showState = (values) => {
  state.textContent = `Tema: ${themeNames[values.theme]}, cor: ${colorNames[values.color] ?? values.color}`;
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
