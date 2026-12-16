// 빈 검색어에는 최근 선택 항목을, 검색어를 입력하면 잠시 뒤 직원 검색 결과를 반환합니다.
const PEOPLE = [
  {value: 'u1', label: '안나 페트로바', caption: '디자인', avatar: {initials: 'AP'}},
  {value: 'u2', label: '보리스 이바노프', caption: '개발', avatar: {initials: '(번역 없음)'}},
  {value: 'u3', label: '윤수아', caption: '지원', avatar: {initials: '윤'}},
  {value: 'u4', label: '글레프 오를로프', caption: '영업', avatar: {initials: '(번역 없음)'}},
  {value: 'u5', label: '다리아 쿠즈네트소바', caption: '회계부서', avatar: {initials: '(정보 없음)'}},
];
const RECENT = ['u3', 'u1'];

const initializeSuggestExample = async () => {
  await customElements.whenDefined('sf-input-lookup');
  const field = document.getElementById('lookup-suggest');
  if (!field || field.dataset.exampleReady === 'true') return;
  field.dataset.exampleReady = 'true';
  field.provider = (query, {signal}) => new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      const text = query.trim().toLowerCase();
      resolve({items: text
        ? PEOPLE.filter((person) => person.label.toLowerCase().includes(text))
        : RECENT.map((id) => PEOPLE.find((person) => person.value === id))});
    }, 300);
    signal?.addEventListener('abort', () => { clearTimeout(timer); reject(new DOMException('aborted', 'AbortError')); });
  });
};

initializeSuggestExample();
