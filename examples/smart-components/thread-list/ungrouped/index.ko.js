// 이 페이지가 호스트로 작동합니다. 목록에 대화를 전달하고
// 사용자의 동작에 응답합니다. 목록은 데이터를 직접 로드하지 않습니다.
const day = 24 * 60 * 60 * 1000;
const now = Date.now();
const threads = [
  {id: 't1', title: '카탈로그 시작 계획', updated_at: new Date(now - 20 * 60 * 1000).toISOString(), caption: '마크 : 마크를 합의', unread: 2},
  {id: 't2', title: '지불에 관한 질문', updated_at: new Date(now - 3 * 60 * 60 * 1000).toISOString(), caption: '보조원 : 계좌가 전송되었습니다.'},
  {id: 't3', title: '9월 보고서', updated_at: new Date(now - day - 60 * 60 * 1000).toISOString()},
  {id: 't4', title: '사이트 이전을 의미합니다.', updated_at: new Date(now - 5 * day).toISOString(), caption: '오레그: DNS 업데이트'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-chat-threads');
  const list = document.querySelector('#thread-list-ungrouped');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setThreads(threads, {hasMore: false});
  list.addEventListener('sf-chat-threads-open', (event) => { list.selected = event.detail.id; });
  list.addEventListener('sf-chat-threads-archive', (event) => { list.removeThread(event.detail.id); });
};

initialize();
