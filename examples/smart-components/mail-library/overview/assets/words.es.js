// Textos del conjunto en español para la vista previa y sus controles.
(() => {
  const textos = {
  "sf-mail-library": {
    "add-text": "Añadir",
    "addText": "Añadir",
    "all-text": "Todos",
    "allText": "Todos",
    "category-label": "Categoría",
    "categoryLabel": "Categoría",
    "change-variant-text": "Cambiar variante:",
    "changeVariantText": "Cambiar variante:",
    "current-text": "en el correo actual",
    "currentText": "en el correo actual",
    "nothing-found-heading": "Sin resultados",
    "nothingFoundHeading": "Sin resultados",
    "nothing-found-text": "Prueba con otra palabra. Puedes buscar los bloques por nombre o por función.",
    "nothingFoundText": "Prueba con otra palabra. Puedes buscar los bloques por nombre o por función.",
    "search-label": "Buscar un bloque",
    "searchLabel": "Buscar un bloque"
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
