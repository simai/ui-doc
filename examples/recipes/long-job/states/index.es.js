(async () => {
  await customElements.whenDefined('sf-progress-run');
  const run = (state) => document.querySelector(`[data-state="${state}"]`);
  run('queued').steps = [
    {id: 'dump', title: 'Exportar la base de datos', state: 'waiting'},
    {id: 'pack', title: 'Comprimir archivos', state: 'waiting'},
    {id: 'send', title: 'Transferir al almacenamiento', state: 'waiting'},
  ];
  run('partial').counters = [
    {id: 'added', label: 'Añadidos', value: 9227},
    {id: 'updated', label: 'Actualizados', value: 2755},
    {id: 'errors', label: '{n} error|{n} errores|{n} errores', value: 18, status: 'error'},
  ];
  run('partial').errors = [
    {where: 'fila 218', key: 'TV-55-QL', text: 'falta el precio'},
    {where: 'fila 1 042', key: 'HD-200', text: 'referencia duplicada'},
  ];
  run('failed').steps = [
    {id: 'dns', title: 'Dirección del sitio', state: 'done', duration: 1200},
    {id: 'files', title: 'Archivos del sitio', state: 'failed', text: 'Espacio en disco insuficiente'},
    {id: 'ssl', title: 'Certificado', state: 'skipped'},
  ];
  run('done').steps = [
    {id: 'dump', title: 'Exportar la base de datos', state: 'done', duration: 8200},
    {id: 'pack', title: 'Comprimir archivos', state: 'done', duration: 61000},
    {id: 'send', title: 'Transferir al almacenamiento', state: 'done', duration: 12400},
  ];
})();
