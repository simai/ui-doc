// 设置面板只记录值，页面负责应用：外层元素通过类名设置主题，内层使用 SF.ThemePalette（由 data-sf-theme-palette 加载）生成配色。内层继承周围的明暗方案，因此主题类设在上一级。

const scheme = document.querySelector('#settings-theme-scheme');
const page = document.querySelector('#settings-theme-page');
const state = document.querySelector('#settings-theme-state');
const themeNames = {system: '跟随系统', light: '浅色', dark: '深色'};
let removeTheme = null;

const applyTheme = (value) => {
  scheme.classList.toggle('theme-light', value === 'light');
  scheme.classList.toggle('theme-dark', value === 'dark');
};

// 预设色使用名称（如 blue），自定义颜色使用色值（如 #00838f）。
const applyColor = (value) => {
  const palette = window.SF?.ThemePalette;
  if (!palette) return;
  const hex = value.startsWith('#') ? value : palette.staticPalette()[value]?.tones?.[50];
  if (!hex) return;
  removeTheme?.();
  removeTheme = palette.applyTheme(palette.themeFromColor(hex), page);
};

const showState = (values) => {
  state.textContent = `主题：${themeNames[values.theme]}，颜色：${values.color}`;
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
