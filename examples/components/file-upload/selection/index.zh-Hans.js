// 记录 select 事件所携带的数据，包括选中的每个条目及其 File 对象。
const output = document.querySelector('output');
document.querySelectorAll('.sf-file-upload').forEach((upload) => {
  upload.addEventListener('sf-file-upload:select', (event) => {
    const names = event.detail.files.map((item) => item.file.name).join(', ');
    output.value = `已选择：${names}`;
  });
});
