// 비동기 provider가 검색에 응답합니다. 여기서는 서버 대신 고정 목록과 네트워크 요청을 흉내 낸 지연을 사용합니다.
const PEOPLE = [
  ['안나 페트로바', '디자인'], ['안준서', '개발'], ['안지윤', '마케팅'],
  ['안도현', '지원'], ['안유진', '영업'], ['안성민', '재정'],
  ['안민호', '개발'], ['윤수아', '지원'], ['글레프 오를로프', '영업'],
  ['디아나 쿠즈네초바', '디자인'], ['엘레나 노비코바', '마케팅'], ['잔나 레베데바', '재정'],
].map(([label, caption], index) => ({
  value: `u${index + 1}`,
  label,
  caption,
  avatar: {initials: label.split(' ').map((part) => part[0]).join('')},
}));
const ME = 'u1';

const wait = (ms, signal) => new Promise((resolve, reject) => {
  const timer = setTimeout(resolve, ms);
  signal?.addEventListener('abort', () => {
    clearTimeout(timer);
    reject(signal.reason);
  }, {once: true});
});

const provider = async (query, {cursor, limit, signal}) => {
  await wait(600, signal);
  const text = query.trim().toLowerCase();
  if (text === '오류') throw new Error('서버가 응답하지 않았습니다.');
  if (text === '오프라인') return {status: 'unavailable'};
  const found = PEOPLE.filter((person) => `${person.label} ${person.caption}`.toLowerCase().includes(text));
  const start = Number(cursor ?? 0);
  const items = found.slice(start, start + limit);
  return {items, nextCursor: start + limit < found.length ? String(start + limit) : undefined};
};

const initialize = async () => {
  await customElements.whenDefined('sf-input-lookup');
  const lookup = document.querySelector('sf-input-lookup[name="invitees"]');
  if (!lookup || lookup.dataset.exampleReady === 'true') return;
  lookup.dataset.exampleReady = 'true';
  // 초대하는 사람 자신은 검색 결과에서 제외합니다.
  lookup.exclude = [ME];
  lookup.provider = async (query, options) => {
    docara.example.log('provider', {query, cursor: options.cursor ?? null, limit: options.limit});
    return provider(query, options);
  };
  lookup.addEventListener('change', (event) => docara.example.log('change', {action: event.detail.action, value: event.detail.value}));
};

initialize();
