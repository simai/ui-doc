// Muestra los datos del evento select: los elementos seleccionados, cada uno con su File.
const output = document.querySelector('output');
document.querySelectorAll('.sf-file-upload').forEach((upload) => {
  upload.addEventListener('sf-file-upload:select', (event) => {
    const names = event.detail.files.map((item) => item.file.name).join(', ');
    output.value = `Selección: ${names}`;
  });
});
