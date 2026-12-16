// Die Liste gehört der Anwendung. Sie übergibt die Einträge mit setItems und
// behandelt die Ereignisse zum Entfernen und erneuten Versuchen mit eigenen Anfragen.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  const upload = document.querySelector('.sf-file-upload');
  const output = document.querySelector('output');
  SF.FileUpload.setItems(upload, [
    {name: 'presentation.pdf', fileSize: '2,4 MB', progress: 65, state: 'process'},
    {name: 'report.pdf', fileSize: '1,7 MB', state: 'error', errorMessage: 'Der Server hat keine Antwort gegeben'},
  ]);
  upload.addEventListener('sf-file-upload:retry', (event) => {
    output.value = `Wiederholte Übertragung: ${event.detail.item.name}`;
  });
  upload.addEventListener('sf-file-upload:remove', (event) => {
    output.value = `Aus der Liste entfernt: ${event.detail.item.name}`;
  });
});
