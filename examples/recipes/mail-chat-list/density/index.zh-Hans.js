const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const FEW = [
  {id: 'm2', text: '李安', supporting: '十二月供货合同', avatar: {text: '李'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'Pro 助手', supporting: '申请 4417 等待回复', avatar: {icon: 'smart_toy'}, badge: {text: '待处理', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: '葛鹏', supporting: '年度报告', avatar: {text: '葛'}, count: 1, date: at(1, 18, 40)}];
customElements.whenDefined('sf-list').then(() => document.querySelectorAll('sf-list[data-list="few"]').forEach((list) => { list.items = FEW; }));
