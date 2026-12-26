// パネルで選択すると <html> の属性が変わり、コアのスタイルがサイト全体に適用されます。
// この例では変更内容を表示します。フレームを再読み込みすると設定は消去されます。

const names = {scheme: '配色', textScale: '文字サイズ', textSpacing: '間隔', images: '画像', motion: '動き', font: 'フォント', links: 'リンク', reset: '標準表示'};
const state = document.querySelector('#display-settings-state');

document.addEventListener('sf-display-settings-change', (event) => {
  const {setting, settings} = event.detail ?? {};
  state.textContent = setting === 'reset'
    ? '標準表示に戻しました'
    : `変更した項目：${names[setting] ?? setting}。文字サイズ：${settings?.textScale ?? 100}%`;
});

// Docara の例では、親ページのルート文字サイズがインラインスタイルとしてコピーされます。
// 通常はインライン指定がコアの拡大設定より優先されるため、倍率が指定された間だけ外します。
// 実際のサイトではこの処理は不要です。
let docaraRootSize = document.documentElement.style.fontSize;
const letTextScaleWork = () => {
  const root = document.documentElement;
  const scaled = root.hasAttribute('data-sf-text-scale');
  if (!scaled && root.style.fontSize) docaraRootSize = root.style.fontSize;
  if (scaled && root.style.fontSize) root.style.removeProperty('font-size');
  else if (!scaled && docaraRootSize && root.style.fontSize !== docaraRootSize) root.style.fontSize = docaraRootSize;
};
new MutationObserver(letTextScaleWork).observe(document.documentElement, {attributes: true, attributeFilter: ['data-sf-text-scale', 'style']});
