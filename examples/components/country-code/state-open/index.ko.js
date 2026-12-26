// 사용자가 누를 때처럼 국기 버튼을 눌러 목록을 엽니다.
const root = document.querySelector('.sf-country-code');
const open = () => {
  const toggle = root.querySelector('.sf-country-code-left[role="button"]');
  if (!toggle) { requestAnimationFrame(open); return; }
  if (!root.classList.contains('open')) toggle.click();
};
open();
