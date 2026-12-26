// El host entrega el mensaje. El elemento lo muestra y comunica las acciones del usuario sin cargar datos.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const node = document.querySelector('#chat-message-overview');
  if (!node || node.dataset.exampleReady === 'true') return;
  node.dataset.exampleReady = 'true';
  node.message = {
    id: 'msg_03',
    role: 'assistant',
    status: 'completed',
    verification: 'verified',
    html: '<h2>Vacaciones</h2><p>Vacaciones anuales — <strong>28 días naturales</strong>[1]. Cambio de fechas — previa solicitud[2].</p><ul><li>Artículo <code>del Código del Trabajo de Rusia 115</code></li></ul>',
    text: 'Vacaciones anuales — 28 días naturales[1]. Cambio de fechas — previa solicitud[2].',
    sources: [
      {n: 1, kind: 'base', title: 'Reglamento de vacaciones', excerpt: 'El trabajador tiene derecho a unas vacaciones anuales retribuidas de 28 días naturales.'},
      {n: 2, kind: 'web', title: 'Código del Trabajo, artículo 124'},
    ],
    summary: {text: 'Se encontraron 2 fuentes, respuesta verificada'},
  };
};

initialize();
