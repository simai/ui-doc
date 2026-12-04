// 「サーバー」は一時停止後に対応します。確認後にのみ行が表示されます。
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
      state.textContent = `削除します «${event.detail.value.fileName}»…`;
      if (await api.deleteAttachment(event.detail.value.href)) {
        file.remove();
        state.textContent = `ファイル «${event.detail.value.fileName}» 削除されました.`;
      }
    });
    // この例ではダウンロードはどこにも行きません。ページは実際に取得する内容を表示しています。
    file.onDownload((event) => {
      event.preventDefault();
      state.textContent = `ダウンロードしますか: ${api.downloadAttachment(event.detail.value)}`;
    });
  });
};

initialize();
