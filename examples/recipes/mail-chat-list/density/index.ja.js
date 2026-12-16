const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const FEW = [
  {id: 'm2', text: '青木 花', supporting: '12月の配達契約', avatar: {text: '青'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'アシスタント Pro', supporting: '受付番号4417の件で返信をお願いします', avatar: {icon: 'smart_toy'}, badge: {text: '返信待ち', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: '高橋 悟', supporting: '年次報告', avatar: {text: '高'}, count: 1, date: at(1, 18, 40)}];
customElements.whenDefined('sf-list').then(() => document.querySelectorAll('sf-list[data-list="few"]').forEach((list) => { list.items = FEW; }));
