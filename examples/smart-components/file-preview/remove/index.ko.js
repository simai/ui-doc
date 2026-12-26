// 모의 서버의 확인 응답이 온 뒤에 행을 제거합니다.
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
      state.textContent = `삭제 중 ${event.detail.value.fileName}…`;
      if (await api.deleteAttachment(event.detail.value.href)) {
        file.remove();
        state.textContent = `파일 ${event.detail.value.fileName} 삭제됨.`;
      }
    });
    // 다운로드는 실제로 실행하지 않고 요청할 파일을 표시합니다.
    file.onDownload((event) => {
      event.preventDefault();
      state.textContent = `다운로드할 파일: ${api.downloadAttachment(event.detail.value)}`;
    });
  });
};

initialize();
