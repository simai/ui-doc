// O "servidor" responde após um atraso; a linha avança apenas quando for confirmado.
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
      state.textContent = `Excluindo «${event.detail.value.fileName}»…`;
      if (await api.deleteAttachment(event.detail.value.href)) {
        file.remove();
        state.textContent = `Arquivo «${event.detail.value.fileName}» removido.`;
      }
    });
    // Neste exemplo o download não avança em lugar nenhum: a página mostra o que seria baixado.
    file.onDownload((event) => {
      event.preventDefault();
      state.textContent = `Teríamos baixado: ${api.downloadAttachment(event.detail.value)}`;
    });
  });
};

initialize();
