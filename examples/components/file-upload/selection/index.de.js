// Das select-Ereignis enthält die ausgewählten Einträge, jeweils mit ihrem File-Objekt.
const output = document.querySelector('output');
document.querySelectorAll('.sf-file-upload').forEach((upload) => {
  upload.addEventListener('sf-file-upload:select', (event) => {
    const names = event.detail.files.map((item) => item.file.name).join(', ');
    output.value = `Ausgewählt: ${names}`;
  });
});
