const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const MAIL = [
  {id: 'm1', text: '뉴스 SIMAI', supporting: '새로운 버전이 나왔다. SIMAI Framework', avatar: {icon: 'campaign', shape: 'square'}, pinned: true, date: at(0, 8, 0)},
  {id: 'm2', text: '안나 벨로바', supporting: '12월 공급 계약서는 점심 식사 후 보내겠습니다', avatar: {text: '안'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: '어시스턴트 Pro', supporting: '요청에 답변이 필요합니다 № 4417', avatar: {icon: 'smart_toy'}, badge: {text: '대기 중', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: '피터 가브리로프', supporting: '연간 보고서: 테이블의 최신 버전', avatar: {text: 'PG의'}, count: 1, date: at(1, 18, 40)},
  {id: 'm5', text: '아쿠아버스 > Aqua»', supporting: '계산서 № 1182 11월분', avatar: {text: '안', shape: 'square'}, date: at(1, 10, 15)},
  {id: 'm6', text: '마리아 쿠즈네츠바', supporting: '사진: 객체, 12개 파일', avatar: {text: 'MQ의'}, date: at(3, 16, 2)}];
const OLDER = [
  {id: 'o1', text: '배달 서비스', supporting: '주문 № 10231 배송 완료', avatar: {icon: 'local_shipping', shape: 'square'}, date: at(7, 12, 0)},
  {id: 'o2', text: '이리나 세도바', supporting: '회의는 목요일에 옮겨졌다.', avatar: {text: '이스'}, date: at(8, 9, 30)},
  {id: 'o3', text: 'Larena', supporting: '복사본 준비가 되었습니다.', avatar: {icon: 'backup', shape: 'square'}, date: at(8, 3, 0)},
  {id: 'o4', text: '오레그 미로노프', supporting: '설치에 대한 비용', avatar: {text: '오미'}, date: at(9, 14, 45)}];
const ACTIONS = [{id: 'read', text: '읽음', icon: 'drafts'}, {id: 'archive', text: '보관', icon: 'archive'}, {id: 'delete', text: '삭제', icon: 'delete', destructive: true}];
const THREAD = [
  {id: 'f1', author: 'anna', 'author-name': '안나 벨로바', text: '안녕하세요. 12월 공급 계약서가 거의 준비되었습니다.'},
  {id: 'f2', author: 'me', own: true, text: '덕분에 똑같은 양의 — 40 펌프?'},
  {id: 'f3', author: 'anna', 'author-name': '안나 벨로바', text: '예, 그리고 12 상단 필터입니다. 점심 식사 후 보내겠습니다.'}];
Promise.all(['sf-list', 'sf-list-feed'].map((t) => customElements.whenDefined(t))).then(() => {
  const inbox = document.getElementById('inbox');
  let rows = MAIL.slice(), more = true;
  const draw = () => { inbox.items = rows; inbox.actions = ACTIONS; inbox.toggleAttribute('has-more', more); };
  draw();
  document.getElementById('mail-thread').items = THREAD;
  inbox.addEventListener('sf-list-open', (event) => {
    const id = event.detail.id;
    inbox.setAttribute('selected', id);
    rows = rows.map((row) => { if (row.id !== id) return row; const {count, ...rest} = row; return rest; });
    draw();
    document.getElementById('mail-subject').textContent = rows.find((row) => row.id === id)?.supporting ?? '';
  });
  inbox.addEventListener('sf-list-load-more', () => {
    if (!more) return;
    more = false;
    setTimeout(() => { rows = rows.concat(OLDER); draw(); }, 600);
  });
});
