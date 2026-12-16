// 模拟服务器稍后返回；确认删除成功后才移除文件行。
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
      state.textContent = `正在删除“${event.detail.value.fileName}”…`;
      if (await api.deleteAttachment(event.detail.value.href)) {
        file.remove();
        state.textContent = `文件“${event.detail.value.fileName}”已删除。`;
      }
    });
    // 示例仅显示将要下载的文件地址。
    file.onDownload((event) => {
      event.preventDefault();
      state.textContent = `将下载：${api.downloadAttachment(event.detail.value)}`;
    });
  });
};

initialize();
