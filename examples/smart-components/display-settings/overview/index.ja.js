// パネルは<html>に選択を記録します。サイトの基本的なスタイルは各ページでその選択を表示します。ページは変更された内容だけを監視します。この例のフレームではブラウザは何の情報を保持していません。選択はページが再読み込みされるまで続きます。
const names = {scheme: 'カラーパレット', textScale: '文字の大きさ', textSpacing: 'インターバル', images: '画像', motion: '動き', font: 'フォント', links: 'リンク'};
const said = document.querySelector('#display-settings-said');

document.addEventListener('sf-display-settings-change', (event) => {
  const {setting, settings} = event.detail;
  said.textContent = setting === 'reset'
    ? '通常版が返されました。'
    : `変更されました: ${names[setting] ?? setting}. テキスト ${settings.textScale} %.`;
});
