const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const MANY = [
  {id: 'm1', text: '뉴스 SIMAI', supporting: '새로운 버전이 나왔다. SIMAI Framework', avatar: {icon: 'campaign', shape: 'square'}, pinned: true, date: at(0, 8, 0)},
  {id: 'm2', text: '안나 벨로바', supporting: '12월 배달 계약', avatar: {text: '안'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: '어시스턴트 Pro', supporting: '요청에 답변이 필요합니다 № 4417', avatar: {icon: 'smart_toy'}, badge: {text: '대기 중', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: '피터 가브리로프', supporting: '연간 보고서', avatar: {text: 'PG의'}, count: 1, date: at(1, 18, 40)},
  {id: 'o2', text: '이리나 세도바', supporting: '회의는 목요일에 옮겨졌다.', avatar: {text: '이스'}, date: at(8, 9, 30)}];
customElements.whenDefined('sf-list').then(() => {
  document.getElementById('empty-list').items = [];
  document.getElementById('many-list').items = MANY;
});
