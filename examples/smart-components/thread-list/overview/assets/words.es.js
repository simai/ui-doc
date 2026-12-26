// Textos del conjunto en español para la vista previa y sus controles.
(() => {
  const textos = {
  "sf-chat-threads": {
    "activity-done": "Completada",
    "activity-failed": "Fallida",
    "activity-running": "En curso",
    "activity-stopped": "Interrumpida",
    "activity-waiting": "Se necesita tu respuesta",
    "archive-empty-text": "El archivo está vacío",
    "archive-text": "Archivar",
    "archive-view": "Archivo",
    "back-text": "Volver a las conversaciones",
    "create-text": "Nueva conversación",
    "empty-text": "No hay conversaciones",
    "label": "Conversaciones",
    "unarchive-text": "Desarchivar"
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
  "sf-dropdown": {
    "inherited": "heredado",
    "reset": "Restablecer el valor heredado",
    "described": "Heredado: {value}",
    "search": "Buscar",
    "empty": "Sin seleccionar",
    "value-missing": "Elige una opción",
    "help": "Más sobre: {label}",
    "nothing-found": "No se encontró nada"
  }
};
  const registrar = () => SF.language.registerAll('es', textos);
  if (window.SF?.language) registrar();
  else window.addEventListener('sf-loader-init', registrar, {once: true});
})();
