// El "servidor" responde después de una pausa; la fila va sólo cuando se confirma.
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
      state.textContent = `Eliminando «${event.detail.value.fileName}»…`;
      if (await api.deleteAttachment(event.detail.value.href)) {
        file.remove();
        state.textContent = `Archivo «${event.detail.value.fileName}» eliminado.`;
      }
    });
    // En este ejemplo, la descarga no va a ninguna parte: la página dice lo que se obtendría.
    file.onDownload((event) => {
      event.preventDefault();
      state.textContent = `lo habríamos descargado: ${api.downloadAttachment(event.detail.value)}`;
    });
  });
};

initialize();
