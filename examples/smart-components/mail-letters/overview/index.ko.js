// 이 페이지의 호스트가 목록에 메일을 전달하고 사용자의
// 동작을 처리합니다. 요소 자체는 데이터를 저장하거나 바꾸지 않습니다.
const minute = 60 * 1000;
const day = 24 * 60 * minute;
const ago = (span) => new Date(Date.now() - span).toISOString();
let letters = [
  {id: 'prj_1', title: '가을 뉴스레터', at: ago(5 * minute), blocks: 7},
  {id: 'prj_2', title: '초대', at: ago(day), blocks: 4},
  {id: 'prj_3', title: '웨비나 안내', at: ago(9 * day), blocks: 11},
  {id: 'prj_4', title: '여름 할인 행사', at: ago(40 * day), blocks: 1},
];
let next = 5;

const list = document.getElementById('mail-letters-overview');
const show = () => { list.letters = letters; };
list.addEventListener('sf-mail-letters-open', (event) => list.setAttribute('current', event.detail.id));
list.addEventListener('sf-mail-letters-copy', (event) => {
  const letter = letters.find((entry) => entry.id === event.detail.id);
  letters = [{...letter, id: `prj_${next++}`, title: `${letter.title} (복사본)`, at: ago(0)}, ...letters];
  show();
});
list.addEventListener('sf-mail-letters-rename', (event) => {
  letters = letters.map((entry) => (entry.id === event.detail.id ? {...entry, title: '새로운 이름', at: ago(0)} : entry));
  show();
});
list.addEventListener('sf-mail-letters-delete', (event) => {
  letters = letters.filter((entry) => !event.detail.ids.includes(entry.id));
  show();
});
list.addEventListener('sf-mail-letters-create', () => {
  letters = [{id: `prj_${next++}`, title: '새 메일', at: ago(0), blocks: 0}, ...letters];
  show();
});
show();
