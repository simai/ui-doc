// 패널은 선택한 값을 <html>에 기록합니다. 예제에서는 변경 내용을 표시하며 새로고침하면 설정이 초기화됩니다.
document.documentElement.lang = 'ko';
customElements.whenDefined('sf-display-settings').then(() => {
  SF.language.register('sf-display-settings', 'ko', {
    'label-text': '화면 설정',
    'text-label': '텍스트',
    'text-smaller': '글자 줄이기',
    'text-larger': '글자 키우기',
    'text-smaller-mark': '가−',
    'text-larger-mark': '가+',
    'text-value': '{value}%',
    'colour-label': '색상',
    'scheme-site': '사이트 색상',
    'scheme-black-on-white': '흰 바탕에 검정',
    'scheme-white-on-black': '검은 바탕에 흰색',
    'scheme-yellow-on-black': '검은 바탕에 노랑',
    'scheme-blue-on-sky': '하늘색 바탕에 파랑',
    'scheme-brown-on-cream': '크림색 바탕에 갈색',
    'colour-system': '기기에서 색상을 설정합니다',
    'spacing-label': '간격',
    'spacing-normal': '기본',
    'spacing-wide': '넓게',
    'images-label': '이미지',
    'images-colour': '컬러',
    'images-grey': '흑백',
    'images-hide': '숨기기',
    'motion-label': '움직임',
    'motion-system': '시스템 설정',
    'motion-reduce': '중지',
    'motion-device': '기기에서 이미 움직임을 줄이도록 설정했습니다',
    'font-label': '글꼴',
    'site-font': '사이트 글꼴',
    'sans-font': '고딕체',
    'serif-font': '명조체',
    'links-label': '링크',
    'underline-links': '밑줄 표시',
    'reset-text': '기본 화면',
    'skip-link-text': '본문으로 건너뛰기'
  });
});

const names = {scheme: '배색', textScale: '글자 크기', textSpacing: '간격', images: '이미지', motion: '움직임', font: '글꼴', links: '링크', reset: '기본 화면'};
const state = document.querySelector('#display-settings-state');

document.addEventListener('sf-display-settings-change', (event) => {
  const {setting, settings} = event.detail ?? {};
  state.textContent = setting === 'reset'
    ? '기본 화면을 복원했습니다.'
    : `변경 항목: ${names[setting] ?? setting}. 글자 크기: ${settings?.textScale ?? 100}%`;
});

// 예제 프레임은 문서의 글자 크기를 인라인으로 복사합니다. 배율을 선택하면 이 값을 제거해 Core의 확대 규칙이 적용되도록 합니다. 일반 사이트에서는 필요하지 않습니다.
let docaraRootSize = document.documentElement.style.fontSize;
const letTextScaleWork = () => {
  const root = document.documentElement;
  const scaled = root.hasAttribute('data-sf-text-scale');
  if (!scaled && root.style.fontSize) docaraRootSize = root.style.fontSize;
  if (scaled && root.style.fontSize) root.style.removeProperty('font-size');
  else if (!scaled && docaraRootSize && root.style.fontSize !== docaraRootSize) root.style.fontSize = docaraRootSize;
};
new MutationObserver(letTextScaleWork).observe(document.documentElement, {attributes: true, attributeFilter: ['data-sf-text-scale', 'style']});
