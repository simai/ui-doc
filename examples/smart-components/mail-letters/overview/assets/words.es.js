// Textos del conjunto en español para la vista previa y sus controles.
(() => {
  const textos = {
  "sf-mail-letters": {
    "actions-label": "Acciones del correo: {title}",
    "actionsLabel": "Acciones del correo: {title}",
    "copy-text": "Copiar",
    "copyText": "Copiar",
    "create-text": "Nuevo correo",
    "createText": "Nuevo correo",
    "current-text": "abierto ahora",
    "currentText": "abierto ahora",
    "delete-text": "Eliminar",
    "deleteText": "Eliminar",
    "empty-heading": "Todavía no hay correos",
    "emptyHeading": "Todavía no hay correos",
    "empty-text": "Crea un correo o abre un proyecto desde un archivo.",
    "emptyText": "Crea un correo o abre un proyecto desde un archivo.",
    "nothing-found-heading": "Sin resultados",
    "nothingFoundHeading": "Sin resultados",
    "nothing-found-text": "No hay ningún correo con ese nombre.",
    "nothingFoundText": "No hay ningún correo con ese nombre.",
    "open-text": "Abrir",
    "openText": "Abrir",
    "order-changed-text": "Cambios más recientes primero",
    "orderChangedText": "Cambios más recientes primero",
    "order-label": "Orden",
    "orderLabel": "Orden",
    "order-title-text": "Por nombre",
    "orderTitleText": "Por nombre",
    "rename-text": "Cambiar nombre",
    "renameText": "Cambiar nombre",
    "search-label": "Buscar por nombre",
    "searchLabel": "Buscar por nombre"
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
  },
  "sf-menu-context": {
    "close": "Cerrar",
    "back": "Atrás",
    "on": "Activado",
    "off": "Desactivado",
    "selected": "{count} seleccionados"
  }
};
  const registrar = () => SF.language.registerAll('es', textos);
  if (window.SF?.language) registrar();
  else window.addEventListener('sf-loader-init', registrar, {once: true});
})();
