(async () => {
  // Los componentes ocultos se cargan al mostrarlos. Pasa los datos después de que sean visibles.
  await customElements.whenDefined('sf-button');
  const fill = {
    bar: async () => {
      await customElements.whenDefined('sf-alert-bar');
      const bar = document.querySelector('#msg-bar');
      bar.items = [{id: 'disk', level: 'error', text: 'El disco está al 98 % de su capacidad: los sitios dejarán de guardar archivos y bases de datos.', source: 'Servidor', action: {label: 'Liberar espacio', href: '#disk'}}];
    },
    centre: async () => {
      await customElements.whenDefined('sf-list');
      document.querySelector('#msg-centre').items = [
        {id: 'n1', icon: 'cloud_done', text: 'Copia de seguridad tienda.example lista', supporting: 'Servidor · 03:10'},
        {id: 'n2', icon: 'person_add', text: 'Ana Costa se ha añadido al grupo de editores', supporting: 'Usuarios · 10:42'},
        {id: 'n3', icon: 'warning', text: 'Certificado demo.example caduca en 6 días', supporting: 'Sitios · 11:05'},
        {id: 'n4', icon: 'shopping_cart', text: 'Nuevo pedido n.º 48 215 por 124,00 €', supporting: 'Tienda · 12:30'},
      ];
    },
  };
  // sf-button copia los atributos data a su botón interno. Lee allí la ubicación.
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
    SF.notify({status: 'success', title: 'Registro guardado', text: '«Rebajas de otoño» se ha publicado en el sitio.', action: {label: 'Cancelar', onSelect: () => {}}});
  });
  document.querySelector('#msg-offline').addEventListener('click', () => {
    SF.notify({status: 'error', title: 'Sin guardar: no hay conexión', text: 'Los cambios siguen en el formulario.', duration: 0, action: {label: 'Reintentar', onSelect: () => {}}});
  });
  document.querySelector('[data-for="form"] sf-alert').addEventListener('sf-alert-action', () => {
    document.querySelector('#msg-slug input')?.focus();
  });
})();
