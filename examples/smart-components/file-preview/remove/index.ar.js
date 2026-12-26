// يجيب "الخادم" بعد التوقف ؛ الصف يذهب فقط عندما أكد.
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const api = {
  deleteAttachment: async () => { await pause(500); return true; },
  downloadAttachment: (value) => `${value.fileName}, ${value.fileSize}`,
};

const initialize = async () => {
  await customElements.whenDefined('sf-file-preview');
  const state = document.querySelector('#file-preview-remove-state');
  document.querySelectorAll('#file-preview-remove-list sf-file-preview').forEach((file) => {
    file.onRemove(async (event) => {
      state.textContent = `الحذف «${event.detail.value.fileName}»…`;
      if (await api.deleteAttachment(event.detail.value.href)) {
        file.remove();
        state.textContent = `ملف «${event.detail.value.fileName}» حذف.`;
      }
    });
    // في هذا المثال ، لا يذهب التنزيل إلى أي مكان: الصفحة تقول ما الذي سيكون fetch.
    file.onDownload((event) => {
      event.preventDefault();
      state.textContent = `تحميل تحميل: ${api.downloadAttachment(event.detail.value)}`;
    });
  });
};

initialize();
