(async () => {
  await customElements.whenDefined('sf-progress-run');
  const run = (state) => document.querySelector(`[data-state="${state}"]`);
  run('queued').steps = [
    {id: 'dump', title: 'Export database', state: 'waiting'},
    {id: 'pack', title: 'Package files', state: 'waiting'},
    {id: 'send', title: 'Send to storage', state: 'waiting'},
  ];
  run('partial').counters = [
    {id: 'added', label: 'Added', value: 9227},
    {id: 'updated', label: 'Updated', value: 2755},
    {id: 'errors', label: '{n} error|{n} errors|{n} errors', value: 18, status: 'error'},
  ];
  run('partial').errors = [
    {where: 'row 218', key: 'TV-55-QL', text: 'missing price'},
    {where: 'row 1,042', key: 'HD-200', text: 'duplicate SKU'},
  ];
  run('failed').steps = [
    {id: 'dns', title: 'Site URL', state: 'done', duration: 1200},
    {id: 'files', title: 'Site files', state: 'failed', text: 'Not enough disk space'},
    {id: 'ssl', title: 'Certificate', state: 'skipped'},
  ];
  run('done').steps = [
    {id: 'dump', title: 'Export database', state: 'done', duration: 8200},
    {id: 'pack', title: 'Package files', state: 'done', duration: 61000},
    {id: 'send', title: 'Send to storage', state: 'done', duration: 12400},
  ];
})();
