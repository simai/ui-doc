// 카탈로그와 색인의 지문을 지정해 색인 자체도 검증합니다.
window.SF_BOOT_CONFIG = Object.assign({}, window.SF_BOOT_CONFIG, {
  effects: {
    catalogue: 'https://cdn.jsdelivr.net/gh/simai/ui-effects@e3a6c512f562e214bb33cab79cfac0c8ad1ead4e/',
    indexSha256: '41dc65f33c5dd5bc519b153bd289de91e4dcf9e1632b0403edfc2f0ad018e2e2',
  },
});

const log = document.querySelector('#effect-log');
const write = (line) => { log.textContent += `${line}\n`; };
// core.js 실행이 끝나면 SF.Effects를 사용할 수 있습니다.
const effects = () => new Promise((resolve) => {
  const check = () => (window.SF?.Effects ? resolve(window.SF.Effects) : setTimeout(check, 50));
  check();
});

async function start() {
  const Effects = await effects();
  const effect = await Effects.loadEffect('contour-map');
  write(`loadEffect: ${effect.id}, 지원 색상 체계: ${Effects.effectSchemes(effect.manifest).join(', ')}`);
  write(`allowedModes: ${Effects.allowedModes(effect.manifest).join(', ')}`);

  const area = document.querySelector('#effect-area');
  const handle = await Effects.placeEffect(area, {effect: 'contour-map', settings: {}, themeMode: 'auto'});
  write(handle ? `placeEffect: ${handle.effect}, 적용된 색상 체계: ${handle.scheme}` : `placeEffect: ${area.getAttribute('data-sf-effect-reason')}`);

  // 카탈로그 외부의 효과는 격리된 프레임 안에서만 실행됩니다.
  // foreign: 'refuse'를 지정하면 외부 주소에 요청을 보내기 전에 거부합니다.
  write(`foreignMode: ${Effects.foreignMode()}`);
  try {
    await Effects.loadEffect('https://example.com/effects/other/effect.json', {foreign: 'refuse'});
  } catch (error) {
    write(`refuse 설정으로 거부된 외부 주소: ${error.reason}`);
  }
}
start().catch((error) => write(`오류: ${error.reason ?? error.message}`));
