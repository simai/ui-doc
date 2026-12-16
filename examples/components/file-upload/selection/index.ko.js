// select 이벤트가 선택 항목과 각 File 객체를 전달합니다.
const output = document.querySelector('output');
document.querySelectorAll('.sf-file-upload').forEach((upload) => {
  upload.addEventListener('sf-file-upload:select', (event) => {
    const names = event.detail.files.map((item) => item.file.name).join(', ');
    output.value = `선택됨: ${names}`;
  });
});
