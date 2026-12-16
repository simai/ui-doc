// Textos do conjunto e dos controles da demonstração em português do Brasil.
(() => {
  const mensagens = {
  "sf-mail-canvas": {
    "frame-label": "Prévia do e-mail",
    "frameLabel": "Prévia do e-mail",
    "layer-label": "Camada de edição sobre o e-mail",
    "layerLabel": "Camada de edição sobre o e-mail",
    "preview-label": "Prévia",
    "previewLabel": "Prévia",
    "stale-text": "A prévia está desatualizada. Corrija o erro nos campos.",
    "staleText": "A prévia está desatualizada. Corrija o erro nos campos.",
    "weight-text": "O HTML do e-mail tem {bytes} KB. O aviso aparece a partir de {max} KB. O Gmail corta mensagens com cerca de 102 KB, começando pelo rodapé.",
    "weightText": "O HTML do e-mail tem {bytes} KB. O aviso aparece a partir de {max} KB. O Gmail corta mensagens com cerca de 102 KB, começando pelo rodapé.",
    "widths-label": "Largura do e-mail",
    "widthsLabel": "Largura do e-mail"
  },
  "sf-segmented": {
    "dark": "Escuro",
    "group": "Tema",
    "light": "Claro",
    "system": "Sistema",
    "value-missing": "Escolha uma opção."
  }
};
  const registrar = () => SF.language.registerAll('pt-BR', mensagens);
  if (window.SF?.language) registrar();
  else window.addEventListener('sf-loader-init', registrar, {once: true});
})();
