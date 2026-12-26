// Textos do conjunto e dos controles da demonstração em português do Brasil.
(() => {
  const mensagens = {
  "sf-mail-structure": {
    "actions-label": "Ações do bloco: {title}",
    "actionsLabel": "Ações do bloco: {title}",
    "add-text": "Adicionar bloco",
    "addText": "Adicionar bloco",
    "delete-text": "Remover",
    "deleteText": "Remover",
    "down-text": "Mover para baixo",
    "downText": "Mover para baixo",
    "duplicate-text": "Duplicar",
    "duplicateText": "Duplicar",
    "empty-heading": "Adicionar o primeiro bloco",
    "emptyHeading": "Adicionar o primeiro bloco",
    "empty-text": "Títulos, textos, botões, produtos e outros elementos estão na biblioteca.",
    "emptyText": "Títulos, textos, botões, produtos e outros elementos estão na biblioteca.",
    "list-label": "E-mail",
    "listLabel": "E-mail",
    "pinned-text": "O cabeçalho e o rodapé são fixos. Só é possível substituí-los.",
    "pinnedText": "O cabeçalho e o rodapé são fixos. Só é possível substituí-los.",
    "replace-text": "Alterar a variante…",
    "replaceText": "Alterar a variante…",
    "settings-text": "Configurações do e-mail",
    "settingsText": "Configurações do e-mail",
    "up-text": "Mover para cima",
    "upText": "Mover para cima"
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
  }
};
  const registrar = () => SF.language.registerAll('pt-BR', mensagens);
  if (window.SF?.language) registrar();
  else window.addEventListener('sf-loader-init', registrar, {once: true});
})();
