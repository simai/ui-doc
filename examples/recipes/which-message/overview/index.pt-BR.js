(async () => {
  // As seções ocultas carregam quando mostradas. Forneça seus dados somente depois que eles se tornarem visíveis.
  await customElements.whenDefined('sf-button');
  const fill = {
    bar: async () => {
      await customElements.whenDefined('sf-alert-bar');
      const bar = document.querySelector('#msg-bar');
      bar.items = [{id: 'disk', level: 'error', text: 'O disco está 98% cheio. Em breve, os sites não conseguirão salvar arquivos nem alterações no banco de dados.', source: 'Servidor', action: {label: 'Liberar espaço', href: '#disk'}}];
    },
    centre: async () => {
      await customElements.whenDefined('sf-list');
      document.querySelector('#msg-centre').items = [
        {id: 'n1', icon: 'cloud_done', text: 'Backup de shop.example.com completo', supporting: 'Servidor · 03:10'},
        {id: 'n2', icon: 'person_add', text: 'Ana Costa foi adicionada como editora', supporting: 'Usuários · 10:42'},
        {id: 'n3', icon: 'warning', text: 'O certificado para demo.example.com expira em 6 dias', supporting: 'Sites · 11:05'},
        {id: 'n4', icon: 'shopping_cart', text: 'Novo pedido #48.215 para R$ 12.400,00', supporting: 'Loja · 12:30'},
      ];
    },
  };
  // sf-button encaminha os atributos de dados para o botão interno, então leia a localização a partir desse botão.
  const what = document.querySelector('#what');
  const choose = (place) => {
    what.querySelectorAll('sf-button').forEach((host) => host.toggleAttribute('pressed', host.querySelector('button')?.dataset.place === place));
    document.querySelectorAll('[data-for]').forEach((part) => { part.hidden = part.dataset.for !== place; });
    fill[place]?.();
  };
  what.addEventListener('click', (event) => {
    const place = event.target.closest('button[data-place]')?.dataset.place;
    if (place) choose(place);
  });

  document.querySelector('#msg-bar').addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());

  document.querySelector('#msg-save').addEventListener('click', () => {
    SF.notify({status: 'success', title: 'Gravar salvo', text: '“Venda de queda” foi publicada no site.', action: {label: 'Desfazer', onSelect: () => {}}});
  });
  document.querySelector('#msg-offline').addEventListener('click', () => {
    SF.notify({status: 'error', title: 'Não salvo: sem conexão', text: 'Suas mudanças ainda estão na forma.', duration: 0, action: {label: 'Tentar novamente', onSelect: () => {}}});
  });
  document.querySelector('[data-for="form"] sf-alert').addEventListener('sf-alert-action', () => {
    document.querySelector('#msg-slug input')?.focus();
  });
})();
