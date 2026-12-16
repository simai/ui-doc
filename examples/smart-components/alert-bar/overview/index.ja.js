// バーは状態を保存しません。ページが操作を受け取って記録します。例ではイベントをフレームの下に表示し、リンクの既定動作だけを取り消します。
document.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
