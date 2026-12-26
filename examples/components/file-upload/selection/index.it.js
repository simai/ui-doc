// L’evento select contiene gli elementi selezionati, ciascuno con il proprio File.
const output = document.querySelector('output');
document.querySelectorAll('.sf-file-upload').forEach((upload) => {
  upload.addEventListener('sf-file-upload:select', (event) => {
    const names = event.detail.files.map((item) => item.file.name).join(', ');
    output.value = `Selezionati: ${names}`;
  });
});
