(async () => {
  await customElements.whenDefined('sf-progress-run');
  const run = (state) => document.querySelector(`[data-state="${state}"]`);
  run('queued').steps = [
    {id: 'dump', title: 'Exportar banco de dados', state: 'waiting'},
    {id: 'pack', title: 'Arquivos de pacote', state: 'waiting'},
    {id: 'send', title: 'Enviar para armazenamento', state: 'waiting'},
  ];
  run('partial').counters = [
    {id: 'added', label: 'Adicionado', value: 9227},
    {id: 'updated', label: 'Atualizado', value: 2755},
    {id: 'errors', label: '{n} erro|{n} erros|{n} erros', value: 18, status: 'error'},
  ];
  run('partial').errors = [
    {where: 'linha 218', key: 'TV-55-QL', text: 'preço em falta'},
    {where: 'linha 1.042', key: 'HD-200', text: 'SKU duplicado'},
  ];
  run('failed').steps = [
    {id: 'dns', title: 'URL do site', state: 'done', duration: 1200},
    {id: 'files', title: 'Arquivos de site', state: 'failed', text: 'Não há espaço suficiente em disco'},
    {id: 'ssl', title: 'Certificado', state: 'skipped'},
  ];
  run('done').steps = [
    {id: 'dump', title: 'Exportar banco de dados', state: 'done', duration: 8200},
    {id: 'pack', title: 'Arquivos de pacote', state: 'done', duration: 61000},
    {id: 'send', title: 'Enviar para armazenamento', state: 'done', duration: 12400},
  ];
})();
