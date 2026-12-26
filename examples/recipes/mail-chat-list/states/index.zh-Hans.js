const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const MANY = [
  {id: 'm1', text: 'SIMAI 新闻', supporting: 'SIMAI Framework 已发布新版本', avatar: {icon: 'campaign', shape: 'square'}, pinned: true, date: at(0, 8, 0)},
  {id: 'm2', text: '李安', supporting: '十二月供货合同', avatar: {text: '李'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'Pro 助手', supporting: '申请 4417 等待回复', avatar: {icon: 'smart_toy'}, badge: {text: '待处理', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: '葛鹏', supporting: '年度报告', avatar: {text: '葛'}, count: 1, date: at(1, 18, 40)},
  {id: 'o2', text: '沈怡', supporting: '会议改到星期四', avatar: {text: '沈'}, date: at(8, 9, 30)}];
customElements.whenDefined('sf-list').then(() => {
  document.getElementById('empty-list').items = [];
  document.getElementById('many-list').items = MANY;
});
