// Textos do conjunto e dos controles da demonstração em português do Brasil.
(() => {
  const mensagens = {
  "sf-chat-threads": {
    "activity-done": "Pronto",
    "activity-failed": "Falha",
    "activity-running": "Em andamento",
    "activity-stopped": "Interrompido",
    "activity-waiting": "Aguardando sua resposta",
    "archive-empty-text": "O arquivo de conversas está vazio.",
    "archive-text": "Arquivar",
    "archive-view": "Arquivar",
    "back-text": "Voltar às conversas",
    "create-text": "Nova conversa",
    "empty-text": "Nenhuma conversa iniciada",
    "label": "Conversas",
    "unarchive-text": "Desarquivar"
  },
  "sf-list": {
    "actions-label": "Ações: {text}",
    "count-label": {
      "one": "{n} não lida",
      "many": "{n} não lidas",
      "other": "{n} não lidas"
    },
    "empty-text": "Ainda não há nada",
    "files-drop-text": "Solte para enviar para «{target}»",
    "label": "Lista",
    "loading-more-text": "Carregando…",
    "loading-text": "Carregando a lista",
    "more-text": "Mostrar mais",
    "pick-label": "Escolher {text}",
    "pinned-text": "Fixado",
    "rename-label": "Novo nome",
    "rename-text": "Renomear",
    "undated-text": "Sem data",
    "ungrouped-text": "Outros",
    "unread-text": "não lido",
    "untitled-text": "Sem título"
  },
  "sf-empty-state": {
    "create": "Criar",
    "error-text": "Tentar novamente",
    "error-title": "Não foi possível carregar",
    "first-use-text": "Crie o primeiro registro e ele aparecerá aqui",
    "first-use-title": "Ainda não há nada",
    "no-access-text": "Peça acesso a um administrador",
    "no-access-title": "Sem acesso",
    "no-data-text": "Eles aparecerão aqui quando forem adicionados",
    "no-data-title": "Ainda não há registros",
    "nothing-found-text": "Tente outra busca ou outros filtros",
    "nothing-found-title": "Nada encontrado",
    "offline-text": "Verifique sua conexão; tentaremos de novo quando ela voltar",
    "offline-title": "Sem conexão",
    "processing-share": "Concluído",
    "processing-text": "Isso pode levar alguns minutos. O resultado aparecerá aqui; você pode fechar a página",
    "processing-title": "Em preparação",
    "retry": "Tentar novamente"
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
