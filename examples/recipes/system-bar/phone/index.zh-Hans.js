(async () => {
  await customElements.whenDefined('sf-alert-bar');
  const admin = document.querySelector('#phone-admin');
  const site = document.querySelector('#phone-site');
  admin.items = [
    {id: 'disk', level: 'error', text: '磁盘已使用 98%，网站即将无法保存文件和数据库。', source: '服务器', action: {label: '释放空间', href: '#disk'}},
    {id: 'licence', level: 'warning', text: 'SIMAI Pro 许可证将于 11 月 30 日到期。', action: {label: '续期', href: '#licence'}, acknowledge: {label: '已读'}},
  ];
  site.items = [{id: 'site', level: 'info', text: '网站将于莫斯科时间 02:00 至 03:00 更新，03:00 后恢复接单。'}];
  [admin, site].forEach((bar) => bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault()));
})();
