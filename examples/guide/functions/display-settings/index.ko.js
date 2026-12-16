const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

// 예제 프레임에는 저장소가 없어 새로 고치면 선택이 초기화됩니다. 사이트에서는 다른 페이지에도 적용됩니다.
const show = () => {
  const now = SF.displaySettings.current();
  document.getElementById('display-current').textContent = `textScale ${now.textScale}, scheme "${now.scheme}", textSpacing ${now.textSpacing}`;
};

const start = async () => {
  await sfReady();
  SF.displaySettings.subscribe((settings) => {
    log('subscribe', {textScale: settings.textScale, scheme: settings.scheme, textSpacing: settings.textSpacing});
    show();
  });
  show();
  const press = (id, run) => document.getElementById(id).addEventListener('click', () => { run(); show(); });
  press('display-large', () => SF.displaySettings.write({...SF.displaySettings.current(), textScale: 150}));
  press('display-contrast', () => SF.displaySettings.write({...SF.displaySettings.current(), scheme: 'black-on-white'}));
  press('display-wide', () => SF.displaySettings.write({...SF.displaySettings.current(), textSpacing: 'wide'}));
  press('display-reset', () => SF.displaySettings.reset());
};

start();

// 문서 프레임이 복사한 인라인 글자 크기는 코어 스타일보다 우선합니다.
// 크기를 조절하는 동안 이 속성을 제거하고 기본 보기에서 복원합니다.
let docaraRootSize = document.documentElement.style.fontSize;
const letTextScaleWork = () => {
  const root = document.documentElement;
  const scaled = root.hasAttribute('data-sf-text-scale');
  if (!scaled && root.style.fontSize) docaraRootSize = root.style.fontSize;
  if (scaled && root.style.fontSize) root.style.removeProperty('font-size');
  else if (!scaled && docaraRootSize && root.style.fontSize !== docaraRootSize) root.style.fontSize = docaraRootSize;
};
new MutationObserver(letTextScaleWork).observe(document.documentElement, {attributes: true, attributeFilter: ['data-sf-text-scale', 'style']});
