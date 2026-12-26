// Textos do conjunto e dos controles da demonstração em português do Brasil.
(() => {
  const mensagens = {
  "sf-mail-library": {
    "add-text": "Adicionar",
    "addText": "Adicionar",
    "all-text": "Todos",
    "allText": "Todos",
    "category-label": "Categoria",
    "categoryLabel": "Categoria",
    "change-variant-text": "Alterar a variante:",
    "changeVariantText": "Alterar a variante:",
    "current-text": "presente no e-mail",
    "currentText": "presente no e-mail",
    "nothing-found-heading": "Nenhum resultado",
    "nothingFoundHeading": "Nenhum resultado",
    "nothing-found-text": "Tente outra palavra. A busca considera o nome e a finalidade do bloco.",
    "nothingFoundText": "Tente outra palavra. A busca considera o nome e a finalidade do bloco.",
    "search-label": "Encontrar bloco",
    "searchLabel": "Encontrar bloco"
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
