// select イベントが通知する選択項目を確認します。各項目には File が含まれます。
const output = document.querySelector('output');
document.querySelectorAll('.sf-file-upload').forEach((upload) => {
  upload.addEventListener('sf-file-upload:select', (event) => {
    const names = event.detail.files.map((item) => item.file.name).join(', ');
    output.value = `選択済み：${names}`;
  });
});
