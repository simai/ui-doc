// الإعدادات فقط تبقي القيم؛ الصفحة تطبقها: السمة كفئة على الكتلة الخارجية، اللون كسمة مبنية منه على الداخلية (SF.ThemePalette، محملة بواسطة data-sf-theme-palette). تتبع منطقة اللون المخطط المحيط بها، وبالتالي فإن فئة السمة ترتفع مستوى واحد.

const scheme = document.querySelector('#settings-theme-scheme');
const page = document.querySelector('#settings-theme-page');
const state = document.querySelector('#settings-theme-state');
const themeNames = {system: 'النظام الافتراضي', light: 'ضوء', dark: 'الظلام الداكن'};
let removeTheme = null;

const applyTheme = (value) => {
  scheme.classList.toggle('theme-light', value === 'light');
  scheme.classList.toggle('theme-dark', value === 'dark');
};

// يأتي لون لوحة الألوان من name (أزرق) ، وهو لون خاص به كرمز (008388f  — ).
const applyColor = (value) => {
  const palette = window.SF?.ThemePalette;
  if (!palette) return;
  const hex = value.startsWith('#') ? value : palette.staticPalette()[value]?.tones?.[50];
  if (!hex) return;
  removeTheme?.();
  removeTheme = palette.applyTheme(palette.themeFromColor(hex), page);
};

const showState = (values) => {
  state.textContent = `السمة: ${themeNames[values.theme]}, اللون: ${values.color}`;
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
