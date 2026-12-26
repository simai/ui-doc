// Der simulierte Server antwortet nach einer Pause. Erst nach seiner Bestätigung verschwindet die Zeile.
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
      state.textContent = `Datei „${event.detail.value.fileName}“ wird entfernt …`;
      if (await api.deleteAttachment(event.detail.value.href)) {
        file.remove();
        state.textContent = `Datei „${event.detail.value.fileName}“ wurde entfernt.`;
      }
    });
    // Die Seite zeigt nur an, welche Datei sie herunterladen würde.
    file.onDownload((event) => {
      event.preventDefault();
      state.textContent = `Simulierter Download: ${api.downloadAttachment(event.detail.value)}`;
    });
  });
};

initialize();
