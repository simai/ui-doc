// Textos do conjunto e dos controles da demonstração em português do Brasil.
(() => {
  const mensagens = {
  "sf-chat-interlocutor": {
    "assistant-text": "Assistente",
    "button-label": "Assistente: {title}",
    "change-text": "Trocar de assistente inicia uma nova conversa.",
    "group-knowledge-text": "Assistentes da base de conhecimento",
    "group-own-text": "Meus assistentes",
    "menu-label": "Escolher um assistente",
    "search-empty-text": "Nenhum resultado",
    "search-placeholder": "Encontrar assistente"
  },
  "sf-menu-context": {
    "close": "Fechar",
    "back": "Voltar",
    "on": "Ativado",
    "off": "Desativado",
    "selected": "{count} selecionados"
  },
  "sf-dropdown": {
    "inherited": "herdado",
    "reset": "Restaurar o valor herdado",
    "described": "Herdado: {value}",
    "search": "Pesquisar",
    "empty": "Não selecionado",
    "value-missing": "Escolha uma opção",
    "help": "Saiba mais: {label}",
    "nothing-found": "Nada encontrado"
  }
};
  const registrar = () => SF.language.registerAll('pt-BR', mensagens);
  if (window.SF?.language) registrar();
  else window.addEventListener('sf-loader-init', registrar, {once: true});
})();
