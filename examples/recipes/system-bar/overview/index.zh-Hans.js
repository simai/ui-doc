(async () => {
  const messages = {
    disk: {id: 'disk', level: 'error', text: '磁盘已使用 98%，网站即将无法保存文件和数据库。', source: '服务器', time: '2026-11-14T08:58:00+03:00', action: {label: '释放空间', href: '#disk'}},
    down: {id: 'down', level: 'error', text: 'shop.example 已有 12 分钟未响应。', source: '网站 shop.example', time: '2026-11-14T08:48:00+03:00', action: {label: '打开网站', href: '#site'}},
    licence: {id: 'licence', level: 'warning', text: 'SIMAI Pro 许可证将于 11 月 30 日到期。到期后将不再收到更新。', source: '许可证', time: '2026-11-14T07:00:00+03:00', action: {label: '续期', href: '#licence'}, acknowledge: {label: '已读'}},
    trial: {id: 'trial', level: 'info', text: '试用期还剩 9 天。', source: '套餐', time: '2026-11-14T06:00:00+03:00', action: {label: '选择套餐', href: '#tariff'}, acknowledge: {label: '已读'}},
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
