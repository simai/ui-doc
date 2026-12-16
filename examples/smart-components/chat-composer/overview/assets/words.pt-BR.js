// Textos do conjunto e dos controles da demonstração em português do Brasil.
(() => {
  const mensagens = {
  "sf-chat-composer": {
    "attach-label": "Anexar arquivo",
    "bad-type-text": "este tipo de arquivo não é compatível",
    "busy-files-text": "A mensagem com anexos poderá ser enviada após a resposta.",
    "busy-text": "Aguarde a resposta ou interrompa a espera.",
    "count-text": "{count} de {max}",
    "drop-text": "Solte para anexar",
    "field-label": "Mensagem",
    "hint-text": "Enter envia. Shift+Enter insere uma nova linha.",
    "placeholder-text": "Faça uma pergunta",
    "queue-hint-text": "Enter envia após a resposta. Shift+Enter insere uma nova linha.",
    "queue-label": "Enviar após a resposta",
    "send-label": "Enviar",
    "size-b-text": "{n} B",
    "size-gb-text": "{n} GB",
    "size-kb-text": "{n} KB",
    "size-mb-text": "{n} MB",
    "stop-label": "Parar de aguardar",
    "too-big-text": "o arquivo excede {size}",
    "too-long-text": "A mensagem ultrapassa {max} caracteres.",
    "too-many-text": {
      "one": "você pode anexar apenas {max} arquivo",
      "other": "você pode anexar até {max} arquivos"
    }
  }
};
  const registrar = () => SF.language.registerAll('pt-BR', mensagens);
  if (window.SF?.language) registrar();
  else window.addEventListener('sf-loader-init', registrar, {once: true});
})();
