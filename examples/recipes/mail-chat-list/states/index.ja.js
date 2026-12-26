const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const MANY = [
  {id: 'm1', text: 'SIMAIニュース', supporting: 'SIMAI Frameworkの新バージョンを公開しました', avatar: {icon: 'campaign', shape: 'square'}, pinned: true, date: at(0, 8, 0)},
  {id: 'm2', text: '青木 花', supporting: '12月の配達契約', avatar: {text: '青'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'アシスタント Pro', supporting: '受付番号4417の件で返信をお願いします', avatar: {icon: 'smart_toy'}, badge: {text: '返信待ち', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: '高橋 悟', supporting: '年次報告', avatar: {text: '高'}, count: 1, date: at(1, 18, 40)},
  {id: 'o2', text: 'イリーナ・セドヴァ', supporting: '会議は木曜日に延期。', avatar: {text: 'イス'}, date: at(8, 9, 30)}];
customElements.whenDefined('sf-list').then(() => {
  document.getElementById('empty-list').items = [];
  document.getElementById('many-list').items = MANY;
});
