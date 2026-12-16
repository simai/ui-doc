(async () => {
  await customElements.whenDefined('sf-progress-run');
  const run = (state) => document.querySelector(`[data-state="${state}"]`);
  run('queued').steps = [
    {id: 'dump', title: '导出数据库', state: 'waiting'},
    {id: 'pack', title: '打包文件', state: 'waiting'},
    {id: 'send', title: '发送到存储', state: 'waiting'},
  ];
  run('partial').counters = [
    {id: 'added', label: '已新增', value: 9227},
    {id: 'updated', label: '已更新', value: 2755},
    {id: 'errors', label: '{n} 个错误', value: 18, status: 'error'},
  ];
  run('partial').errors = [
    {where: '第 218 行', key: 'TV-55-QL', text: '缺少价格'},
    {where: '第 1,042 行', key: 'HD-200', text: '货号重复'},
  ];
  run('failed').steps = [
    {id: 'dns', title: '网站地址', state: 'done', duration: 1200},
    {id: 'files', title: '网站文件', state: 'failed', text: '磁盘空间不足'},
    {id: 'ssl', title: '证书', state: 'skipped'},
  ];
  run('done').steps = [
    {id: 'dump', title: '导出数据库', state: 'done', duration: 8200},
    {id: 'pack', title: '打包文件', state: 'done', duration: 61000},
    {id: 'send', title: '发送到存储', state: 'done', duration: 12400},
  ];
})();
