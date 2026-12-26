// Textos del conjunto en español para la vista previa y sus controles.
(() => {
  const textos = {
  "sf-chat-interlocutor": {
    "assistant-text": "Asistente",
    "button-label": "Asistente: {title}",
    "change-text": "Si cambias de asistente, se iniciará una conversación nueva",
    "group-knowledge-text": "Asistentes de las bases de conocimiento",
    "group-own-text": "Mis asistentes",
    "menu-label": "Elige un asistente",
    "search-empty-text": "Sin resultados",
    "search-placeholder": "Buscar un asistente"
  },
  "sf-menu-context": {
    "close": "Cerrar",
    "back": "Atrás",
    "on": "Activado",
    "off": "Desactivado",
    "selected": "{count} seleccionados"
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
