// 데이터 소스가 정적 색인처럼 메모리에 있는 작은 목록에서 응답합니다. 실제 사이트에서는 색인이나 API를 요청합니다.
const data = {
  "groups": [
    {
      "id": "pages",
      "label": "페이지"
    },
    {
      "id": "components",
      "label": "컴포넌트"
    },
    {
      "id": "actions",
      "label": "액션"
    }
  ],
  "popular": [
    "스프레드시트",
    "테마",
    "버튼"
  ],
  "items": [
    {
      "id": "buttons",
      "group": "components",
      "title": "버튼",
      "path": [
        "스마트 컴포넌트",
        "액션"
      ],
      "href": "/ru/smart-components/actions/buttons/",
      "icon": "smart_button"
    },
    {
      "id": "pagination",
      "group": "components",
      "title": "페이지네이션",
      "path": [
        "스마트 컴포넌트",
        "탐색"
      ],
      "href": "/ru/smart-components/navigation/pagination/",
      "icon": "last_page"
    },
    {
      "id": "contents",
      "group": "components",
      "title": "목차",
      "path": [
        "스마트 컴포넌트",
        "탐색"
      ],
      "href": "/ru/smart-components/navigation/contents/",
      "icon": "toc"
    },
    {
      "id": "table",
      "group": "pages",
      "title": "프레임 안의 표",
      "path": [
        "유틸리티",
        "표"
      ],
      "href": "/ru/utilities/tables/table-frame/",
      "icon": "table",
      "text": "스크롤 프레임"
    },
    {
      "id": "themes",
      "group": "pages",
      "title": "다크 테마",
      "path": [
        "기본",
        "색상"
      ],
      "href": "/ru/guide/colour/all-tokens/",
      "icon": "contrast",
      "text": "색상"
    },
    {
      "id": "quick-start",
      "group": "pages",
      "title": "빠른 시작",
      "path": [
        "가이드",
        "소개"
      ],
      "href": "/ru/guide/introduction/quick-start/",
      "icon": "rocket_launch",
      "text": "연결 cdn npm"
    },
    {
      "id": "theme",
      "group": "actions",
      "title": "주제를 변경",
      "path": "팀",
      "action": "theme",
      "icon": "contrast",
      "shortcut": "⇧⌘L"
    },
    {
      "id": "copy-link",
      "group": "actions",
      "title": "페이지 링크 복사",
      "path": "팀",
      "action": "copy-link",
      "icon": "link"
    }
  ]
};

const words = (text) => String(text ?? '').toLowerCase();
const provider = async (query) => {
  const q = words(query).trim();
  if (!q) return {groups: data.groups, popular: data.popular, items: data.items.filter((item) => item.action)};
  const items = data.items.filter((item) => q.split(/\s+/).every((word) => words([item.title, item.path, item.text].flat().join(' ')).includes(word)));
  return {groups: data.groups, popular: data.popular, items};
};

const initialize = async () => {
  await customElements.whenDefined('sf-search');
  const search = document.querySelector('#search-overview');
  if (!search || search.dataset.exampleReady === 'true') return;
  search.dataset.exampleReady = 'true';
  search.provider = provider;
  const status = document.querySelector('#search-overview-status');
  search.addEventListener('sf-search-navigate', (event) => {
    // 이 예제는 링크로 이동하는 대신 선택 결과를 표시합니다.
    event.preventDefault();
    if (status) status.textContent = event.detail.action
      ? `선택한 작업: ${event.detail.action}.`
      : `페이지가 선택되었습니다.: ${event.detail.href}.`;
  });
};

initialize();
