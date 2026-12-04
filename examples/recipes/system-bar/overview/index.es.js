(async () => {
  const messages = {
    disk: {id: 'disk', level: 'error', text: 'El disco está al 98 % de su capacidad: los sitios dejarán de guardar archivos y bases de datos.', source: 'Servidor', time: '2026-11-14T08:58:00+01:00', action: {label: 'Liberar espacio', href: '#disk'}},
    down: {id: 'down', level: 'error', text: 'tienda.example lleva sin responder 12 minutos.', source: 'Sitio tienda.example', time: '2026-11-14T08:48:00+01:00', action: {label: 'Abrir sitio', href: '#site'}},
    licence: {id: 'licence', level: 'warning', text: 'La licencia de SIMAI Pro caduca el 30 de noviembre. A partir de entonces dejarás de recibir actualizaciones.', source: 'Licencia', time: '2026-11-14T07:00:00+01:00', action: {label: 'Renovar', href: '#licence'}, acknowledge: {label: 'Leído'}},
    trial: {id: 'trial', level: 'info', text: 'Período de prueba: quedan 9 días.', source: 'Plan', time: '2026-11-14T06:00:00+01:00', action: {label: 'Elegir un plan', href: '#tariff'}, acknowledge: {label: 'Leído'}},
  };
  const sets = {
    one: [messages.licence],
    many: [messages.licence, messages.disk, messages.down, messages.trial],
    error: [messages.disk],
    none: [],
  };
  await Promise.all(['sf-alert-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const bar = document.querySelector('#bar-main');
  const seen = new Set();
  let current = 'many';
  const show = () => { bar.items = sets[current].filter((item) => !seen.has(item.id)); };
  bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  bar.addEventListener('sf-alert-bar-acknowledge', (event) => { seen.add(event.detail?.id); show(); });
  document.querySelector('#bar-state').addEventListener('sf-button-group-change', (event) => {
    current = event.detail?.value ?? current;
    seen.clear();
    show();
  });
  show();
})();
