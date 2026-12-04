// 일반 페이지에서 Core는 모든 .sf-theme-button과 테마 전환 그룹을
// 연결하고 html 요소에 theme-light 또는 theme-dark를 적용해
// 선택을 저장합니다. 이 문서는 자체 테마를 유지하기 때문에
// SF_BOOT_CONFIG.theme이 false이며 예제 카드에만 테마를 적용합니다.
const root = document.querySelector('[data-solution-theme="settings"]');
const card = root?.querySelector('[data-theme-card]');
const result = root?.querySelector('[data-theme-result]');
const names = {system: '시스템 설정 따르기', light: '밝게', dark: '어둡게'};
const systemTheme = () => (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
let preference = 'system';

const show = (theme, chosen) => {
  if (result) result.textContent = `선택됨: ${names[chosen] ?? chosen} · 적용 중: ${names[theme]}`;
};

const applyToCard = async (chosen) => {
  preference = chosen;
  const theme = chosen === 'system' ? systemTheme() : chosen;
  card.classList.toggle('theme-dark', theme === 'dark');
  card.classList.toggle('theme-light', theme !== 'dark');
  // 일반 페이지에서는 Core가 이 컨트롤을 처리합니다.
  root.querySelectorAll('.sf-theme-button[data-theme]').forEach((button) => {
    const checked = button.dataset.theme === chosen;
    button.setAttribute('role', 'radio');
    button.setAttribute('aria-checked', String(checked));
    button.classList.toggle('active', checked);
  });
  root.querySelectorAll('.sf-theme-button:not([data-theme])').forEach((button) => {
    button.querySelector('.sf-icon').textContent = theme === 'dark' ? 'dark_mode' : 'light_mode';
  });
  const group = root.querySelector('sf-segmented[theme-switch]');
  if (group) group.value = chosen;
  show(theme, chosen);
};

// 문서 초기 설정이 나중에 도착할 수 있으므로 페이지 로드 후와
// 버튼을 클릭할 때마다 설정을 확인합니다.
const docsKeepTheme = () => window.SF_BOOT_CONFIG?.theme === false;

root?.addEventListener('click', (event) => {
  if (!docsKeepTheme()) return;
  const button = event.target.closest('.sf-theme-button, sf-segmented[theme-switch] button');
  if (!button) return;
  if (button.dataset.theme) return applyToCard(button.dataset.theme);
  const group = button.closest('sf-segmented');
  if (group) {
    const index = [...group.querySelectorAll('button')].indexOf(button);
    return applyToCard(group.themeItems?.[index]?.value ?? ['system', 'light', 'dark'][index]);
  }
  return applyToCard(card.classList.contains('theme-dark') ? 'light' : 'dark');
}, true);

const start = async () => {
  if (root?.querySelector('sf-segmented')) await customElements.whenDefined('sf-segmented');
  if (docsKeepTheme()) return applyToCard(preference);
  card?.classList.remove('theme-light');
  window.addEventListener('sf-theme-change', (event) => show(event.detail.theme, event.detail.preference));
  show(document.documentElement.classList.contains('theme-dark') ? 'dark' : 'light', window.SF?.Loader?.themePreference ?? 'system');
};

if (document.readyState === 'complete') start();
else window.addEventListener('load', start, {once: true});
