// Textos del conjunto en español para la vista previa y sus controles.
(() => {
  const textos = {
  "sf-chat-composer": {
    "attach-label": "Adjuntar un archivo",
    "bad-type-text": "tipo de archivo no admitido",
    "busy-files-text": "Podrás enviar un mensaje con archivos adjuntos cuando llegue la respuesta",
    "busy-text": "Espera la respuesta o cancela la espera",
    "count-text": "{count} de {max}",
    "drop-text": "Suelta el archivo para adjuntarlo",
    "field-label": "Mensaje",
    "hint-text": "Pulsa Intro para enviar o Mayús+Intro para insertar un salto de línea",
    "placeholder-text": "Haz una pregunta",
    "queue-hint-text": "Pulsa Intro para enviar después de la respuesta o Mayús+Intro para insertar un salto de línea",
    "queue-label": "Enviar después de la respuesta",
    "send-label": "Enviar",
    "size-b-text": "{n} B",
    "size-gb-text": "{n} GB",
    "size-kb-text": "{n} KB",
    "size-mb-text": "{n} MB",
    "stop-label": "Dejar de esperar",
    "too-big-text": "el archivo supera los {size}",
    "too-long-text": "El mensaje supera el límite de {max} caracteres",
    "too-many-text": {
      "one": "solo puedes adjuntar un archivo (máximo: {max})",
      "other": "puedes adjuntar hasta {max} archivos"
    }
  }
};
  const registrar = () => SF.language.registerAll('es', textos);
  if (window.SF?.language) registrar();
  else window.addEventListener('sf-loader-init', registrar, {once: true});
})();
