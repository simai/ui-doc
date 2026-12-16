// L’esempio simula una risposta del server e rimuove la riga solo dopo la conferma.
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
      state.textContent = `Rimozione in corso «${event.detail.value.fileName}»…`;
      if (await api.deleteAttachment(event.detail.value.href)) {
        file.remove();
        state.textContent = `File «${event.detail.value.fileName}» rimosso.`;
      }
    });
    // L’esempio mostra quale file verrebbe scaricato senza avviare il download.
    file.onDownload((event) => {
      event.preventDefault();
      state.textContent = `Download simulato: ${api.downloadAttachment(event.detail.value)}`;
    });
  });
};

initialize();
