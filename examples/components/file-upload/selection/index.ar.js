// يعرض الحدث select العناصر المختارة، ومع كل عنصر كائن File الخاص به.
const output = document.querySelector('output');
document.querySelectorAll('.sf-file-upload').forEach((upload) => {
  upload.addEventListener('sf-file-upload:select', (event) => {
    const names = event.detail.files.map((item) => item.file.name).join(', ');
    output.value = `الاختيار: ${names}`;
  });
});
