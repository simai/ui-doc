const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const FEW = [
  {id: 'm2', text: '안나 벨로바', supporting: '12월 배달 계약', avatar: {text: '안'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: '어시스턴트 Pro', supporting: '요청에 답변이 필요합니다 № 4417', avatar: {icon: 'smart_toy'}, badge: {text: '대기 중', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: '피터 가브리로프', supporting: '연간 보고서', avatar: {text: 'PG의'}, count: 1, date: at(1, 18, 40)}];
customElements.whenDefined('sf-list').then(() => document.querySelectorAll('sf-list[data-list="few"]').forEach((list) => { list.items = FEW; }));
