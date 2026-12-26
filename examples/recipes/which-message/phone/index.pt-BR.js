(async () => {
  await customElements.whenDefined('sf-alert-bar');
  const bar = document.querySelector('#phone-bar');
  bar.items = [{id: 'disk', level: 'error', text: 'O disco está 98% cheio. Em breve, os sites não conseguirão salvar arquivos nem alterações no banco de dados.', source: 'Servidor', action: {label: 'Liberar espaço', href: '#disk'}}];
  bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
})();
