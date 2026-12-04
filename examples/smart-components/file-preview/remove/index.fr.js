// Le serveur simulé répond après un délai. La ligne est retirée uniquement après sa confirmation.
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
      state.textContent = `Retrait de « ${event.detail.value.fileName} »…`;
      if (await api.deleteAttachment(event.detail.value.href)) {
        file.remove();
        state.textContent = `Le fichier « ${event.detail.value.fileName} » a été retiré.`;
      }
    });
    // La page intercepte le téléchargement et indique quel fichier serait téléchargé.
    file.onDownload((event) => {
      event.preventDefault();
      state.textContent = `Fichier à télécharger : ${api.downloadAttachment(event.detail.value)}`;
    });
  });
};

initialize();
