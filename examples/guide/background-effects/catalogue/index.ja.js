// カタログとインデックスのフィンガープリント。インデックス自体も検証します。
window.SF_BOOT_CONFIG = Object.assign({}, window.SF_BOOT_CONFIG, {
  effects: {
    catalogue: 'https://cdn.jsdelivr.net/gh/simai/ui-effects@e3a6c512f562e214bb33cab79cfac0c8ad1ead4e/',
    indexSha256: '41dc65f33c5dd5bc519b153bd289de91e4dcf9e1632b0403edfc2f0ad018e2e2',
  },
});

const log = document.querySelector('#effect-log');
const write = (line) => { log.textContent += `${line}\n`; };
// core.js の読み込みが完了すると SF.Effects を利用できます。
const effects = () => new Promise((resolve) => {
  const check = () => (window.SF?.Effects ? resolve(window.SF.Effects) : setTimeout(check, 50));
  check();
});

async function start() {
  const Effects = await effects();
  const effect = await Effects.loadEffect('contour-map');
  write(`loadEffect: ${effect.id}, の配色 ${Effects.effectSchemes(effect.manifest).join(', ')}`);
  write(`allowedModes: ${Effects.allowedModes(effect.manifest).join(', ')}`);

  const area = document.querySelector('#effect-area');
  const handle = await Effects.placeEffect(area, {effect: 'contour-map', settings: {}, themeMode: 'auto'});
  write(handle ? `placeEffect: ${handle.effect}, 配色 ${handle.scheme}` : `placeEffect: ${area.getAttribute('data-sf-effect-reason')}`);

  // カタログ外の URL は外部エフェクトとして扱います。実行できるのは隔離された
  // フレーム内だけです。 foreign: 'refuse' では拒否され、URL へのリクエストも発生しません。
  write(`foreignMode: ${Effects.foreignMode()}`);
  try {
    await Effects.loadEffect('https://example.com/effects/other/effect.json', {foreign: 'refuse'});
  } catch (error) {
    write(`外部 URL の扱い： refuse: ${error.reason}`);
  }
}
start().catch((error) => write(`エラー: ${error.reason ?? error.message}`));
