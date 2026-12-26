// Textos del conjunto en español para la vista previa y sus controles.
(() => {
  const textos = {
  "sf-mail-structure": {
    "actions-label": "Acciones del bloque: {title}",
    "actionsLabel": "Acciones del bloque: {title}",
    "add-text": "Añadir un bloque",
    "addText": "Añadir un bloque",
    "delete-text": "Quitar",
    "deleteText": "Quitar",
    "down-text": "Mover hacia abajo",
    "downText": "Mover hacia abajo",
    "duplicate-text": "Duplicar",
    "duplicateText": "Duplicar",
    "empty-heading": "Añadir el primer bloque",
    "emptyHeading": "Añadir el primer bloque",
    "empty-text": "La biblioteca contiene títulos, textos, botones, productos y otros bloques.",
    "emptyText": "La biblioteca contiene títulos, textos, botones, productos y otros bloques.",
    "list-label": "Correo",
    "listLabel": "Correo",
    "pinned-text": "La cabecera y el pie están fijos. Solo puedes sustituirlos; no se pueden mover, eliminar ni duplicar.",
    "pinnedText": "La cabecera y el pie están fijos. Solo puedes sustituirlos; no se pueden mover, eliminar ni duplicar.",
    "replace-text": "Cambiar variante…",
    "replaceText": "Cambiar variante…",
    "settings-text": "Configuración del correo",
    "settingsText": "Configuración del correo",
    "up-text": "Mover hacia arriba",
    "upText": "Mover hacia arriba"
  },
  "sf-list": {
    "actions-label": "Acciones: {text}",
    "count-label": {
      "one": "{n} sin leer",
      "many": "{n} sin leer",
      "other": "{n} sin leer"
    },
    "empty-text": "Aún no hay nada",
    "files-drop-text": "Suelte para subir a «{target}»",
    "label": "Lista",
    "loading-more-text": "Cargando…",
    "loading-text": "Cargando la lista",
    "more-text": "Mostrar más",
    "pick-label": "Elegir {text}",
    "pinned-text": "Fijado",
    "rename-label": "Nombre nuevo",
    "rename-text": "Cambiar nombre",
    "undated-text": "Sin fecha",
    "ungrouped-text": "Otros",
    "unread-text": "sin leer",
    "untitled-text": "Sin título"
  },
  "sf-empty-state": {
    "create": "Crear",
    "error-text": "Reintentar",
    "error-title": "No se pudo cargar",
    "first-use-text": "Crea el primer registro y aparecerá aquí",
    "first-use-title": "Aún no hay nada",
    "no-access-text": "Pide acceso a un administrador",
    "no-access-title": "Sin acceso",
    "no-data-text": "Aparecerán aquí cuando se añadan",
    "no-data-title": "Aún no hay registros",
    "nothing-found-text": "Prueba otra búsqueda u otros filtros",
    "nothing-found-title": "No se encontró nada",
    "offline-text": "Comprueba tu conexión; lo intentaremos de nuevo cuando vuelva",
    "offline-title": "Sin conexión",
    "processing-share": "Hecho",
    "processing-text": "Puede tardar unos minutos. El resultado aparecerá aquí; puedes cerrar la página",
    "processing-title": "En preparación",
    "retry": "Reintentar"
  }
};
  const registrar = () => SF.language.registerAll('es', textos);
  if (window.SF?.language) registrar();
  else window.addEventListener('sf-loader-init', registrar, {once: true});
})();
