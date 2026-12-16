// الحاوية هي المنطقة الحية. كل نخب يزيل نفسه عند إغلاقه. تحتفظ الصفحة بالملف المحذوف حتى يختفي الخبز المحمص ، لذلك يمكن أن يعيدها  —   — .
const list = document.querySelector('#toast-undo-files');
const container = document.querySelector('#toast-undo-container');
const button = document.querySelector('#toast-undo-delete');

button.addEventListener('click', async () => {
  const file = list.firstElementChild;
  if (!file) return;
  file.remove();
  await customElements.whenDefined('sf-toast');
  const toast = document.createElement('sf-toast');
  toast.setAttribute('status', 'info');
  toast.setAttribute('icon', 'delete');
  toast.setAttribute('heading', `${file.textContent} في سلة المهملات`);
  toast.setAttribute('action-text', 'إعادة تعيين');
  toast.setAttribute('action', 'undo');
  toast.setAttribute('duration', '8000');
  toast.setAttribute('close-label', 'إغلاق الرسالة');
  container.append(toast);

  const restoreFile = () => {
    list.prepend(file);
    toast.close();
  };
  toast.onAction((action) => {
    if (action === 'undo') restoreFile();
  });
  toast.onClose(() => console.log('الرسالة مرفوضة'));
});
