// URL에 커밋을 지정해 카탈로그 버전을 고정합니다. core.js 실행 전에 선언하세요.
window.SF_BOOT_CONFIG = Object.assign({}, window.SF_BOOT_CONFIG, {
  effects: {catalogue: 'https://cdn.jsdelivr.net/gh/simai/ui-effects@e3a6c512f562e214bb33cab79cfac0c8ad1ead4e/'},
});

// 영역의 속성에서 효과의 적용 상태를 확인할 수 있습니다.
const area = document.querySelector('[data-sf-effect]');
const state = document.querySelector('#effect-state');
const show = () => {
  const value = area.getAttribute('data-sf-effect-state');
  const reason = area.getAttribute('data-sf-effect-reason');
  if (value) state.textContent = `data-sf-effect-state="${value}"${reason ? `, data-sf-effect-reason="${reason}"` : ''}`;
};
new MutationObserver(show).observe(area, {attributes: true, attributeFilter: ['data-sf-effect-state', 'data-sf-effect-reason']});
