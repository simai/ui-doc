// Imagens do conjunto de documentação (D22), mantidas ao lado do exemplo.
customElements.whenDefined('sf-input-choice').then(() => {
  document.getElementById('template').setAttribute('items', JSON.stringify([
    {value: 'shop', label: 'Loja', caption: 'Catálogo, carrinho e pagamentos', image: 'assets/document-07-16x9.svg'},
    {value: 'corp', label: 'site da empresa', caption: 'Serviços, projetos e informações de contato', image: 'assets/document-08-16x9.svg'},
    {value: 'docs', label: 'Documentação', caption: 'Artigos pesquisáveis com um índice', image: 'assets/document-06-16x9.svg'}]));
});
