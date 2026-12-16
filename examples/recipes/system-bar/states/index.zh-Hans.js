(async () => {
  const disk = {id: 'disk', level: 'error', text: '磁盘已使用 98%，网站即将无法保存文件和数据库。', source: '服务器', action: {label: '释放空间', href: '#disk'}};
  const licence = {id: 'licence', level: 'warning', text: 'SIMAI Pro 许可证将于 11 月 30 日到期。', source: '许可证', action: {label: '续期', href: '#licence'}, acknowledge: {label: '已读'}};
  const trial = {id: 'trial', level: 'info', text: '试用期还剩 9 天。', source: '套餐', acknowledge: {label: '已读'}};
  const site = {id: 'site', level: 'info', text: '网站将于莫斯科时间 02:00 至 03:00 更新，03:00 后恢复接单。'};
  await customElements.whenDefined('sf-alert-bar');
  const put = (id, items) => {
    const bar = document.querySelector(id);
    bar.items = items;
    bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  };
  put('#st-error', [disk]);
  put('#st-warning', [licence]);
  put('#st-many', [disk, licence, trial]);
  put('#st-site', [site]);
})();
