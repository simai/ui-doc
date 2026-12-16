// Textos del conjunto en español para la vista previa y sus controles.
(() => {
  const textos = {
  "sf-mail-canvas": {
    "frame-label": "Vista previa del correo",
    "frameLabel": "Vista previa del correo",
    "layer-label": "Capa del editor sobre el correo",
    "layerLabel": "Capa del editor sobre el correo",
    "preview-label": "Vista previa",
    "previewLabel": "Vista previa",
    "stale-text": "La vista previa está desactualizada. Corrige el error en los campos.",
    "staleText": "La vista previa está desactualizada. Corrige el error en los campos.",
    "weight-text": "El HTML del correo ocupa {bytes} KB (el aviso aparece a partir de {max} KB). Gmail recorta los correos de unos 102 KB, lo que puede dejar fuera el pie.",
    "weightText": "El HTML del correo ocupa {bytes} KB (el aviso aparece a partir de {max} KB). Gmail recorta los correos de unos 102 KB, lo que puede dejar fuera el pie.",
    "widths-label": "Ancho del correo",
    "widthsLabel": "Ancho del correo"
  },
  "sf-segmented": {
    "dark": "Oscuro",
    "group": "Tema",
    "light": "Claro",
    "system": "Sistema",
    "value-missing": "Elige una opción."
  }
};
  const registrar = () => SF.language.registerAll('es', textos);
  if (window.SF?.language) registrar();
  else window.addEventListener('sf-loader-init', registrar, {once: true});
})();
