// 설정은 값만 보관합니다. 페이지가 바깥 블록에 테마 클래스를 적용하고 안쪽 블록에 SF.ThemePalette(data-sf-theme-palette로 로드)로 생성한 색상 테마를 적용합니다. 색상 영역이 주변 테마를 따르도록 테마 클래스는 한 단계 위에 둡니다.

const scheme = document.querySelector('#settings-theme-scheme');
const page = document.querySelector('#settings-theme-page');
const state = document.querySelector('#settings-theme-state');
const themeNames = {system: '시스템 설정 따르기', light: '밝게', dark: '어둡게'};
let removeTheme = null;

const applyTheme = (value) => {
  scheme.classList.toggle('theme-light', value === 'light');
  scheme.classList.toggle('theme-dark', value === 'dark');
};

// 팔레트 색조는 이름(blue)으로, 사용자 지정 색상은 코드(#00838f)로 전달됩니다.
const applyColor = (value) => {
  const palette = window.SF?.ThemePalette;
  if (!palette) return;
  const hex = value.startsWith('#') ? value : palette.staticPalette()[value]?.tones?.[50];
  if (!hex) return;
  removeTheme?.();
  removeTheme = palette.applyTheme(palette.themeFromColor(hex), page);
};

const showState = (values) => {
  state.textContent = `테마: ${themeNames[values.theme]}, 색: ${values.color}`;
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
