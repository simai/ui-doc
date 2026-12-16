// Textos do conjunto e dos controles da demonstração em português do Brasil.
(() => {
  const mensagens = {
  "sf-mail-letters": {
    "actions-label": "Ações da mensagem: {title}",
    "actionsLabel": "Ações da mensagem: {title}",
    "copy-text": "Copiar",
    "copyText": "Copiar",
    "create-text": "Novo e-mail",
    "createText": "Novo e-mail",
    "current-text": "aberto agora",
    "currentText": "aberto agora",
    "delete-text": "Excluir",
    "deleteText": "Excluir",
    "empty-heading": "Nenhum e-mail criado",
    "emptyHeading": "Nenhum e-mail criado",
    "empty-text": "Crie um e-mail ou abra um projeto a partir de um arquivo.",
    "emptyText": "Crie um e-mail ou abra um projeto a partir de um arquivo.",
    "nothing-found-heading": "Nenhum resultado",
    "nothingFoundHeading": "Nenhum resultado",
    "nothing-found-text": "Não há e-mails com esse nome.",
    "nothingFoundText": "Não há e-mails com esse nome.",
    "open-text": "Abrir",
    "openText": "Abrir",
    "order-changed-text": "Alterados recentemente",
    "orderChangedText": "Alterados recentemente",
    "order-label": "Ordem",
    "orderLabel": "Ordem",
    "order-title-text": "Por nome",
    "orderTitleText": "Por nome",
    "rename-text": "Renomear",
    "renameText": "Renomear",
    "search-label": "Buscar por nome",
    "searchLabel": "Buscar por nome",
    "blocks-text": {
      "one": "{n} bloco",
      "other": "{n} blocos"
    }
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
  "sf-menu-context": {
    "close": "Fechar",
    "back": "Voltar",
    "on": "Ativado",
    "off": "Desativado",
    "selected": "{count} selecionados"
  }
};
  const registrar = () => SF.language.registerAll('pt-BR', mensagens);
  if (window.SF?.language) registrar();
  else window.addEventListener('sf-loader-init', registrar, {once: true});
})();
