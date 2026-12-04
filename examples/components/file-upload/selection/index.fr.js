// L’événement select fournit les éléments choisis, chacun avec son objet File.
const output = document.querySelector('output');
document.querySelectorAll('.sf-file-upload').forEach((upload) => {
  upload.addEventListener('sf-file-upload:select', (event) => {
    const names = event.detail.files.map((item) => item.file.name).join(', ');
    output.value = `Sélection : ${names}`;
  });
});
