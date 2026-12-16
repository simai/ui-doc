// 데모에서 사용하는 컴포넌트의 한국어 표시를 등록합니다.
(() => {
  const labels = {
  "sf-mail-letters": {
    "actions-label": "메일 작업: {title}",
    "actionsLabel": "메일 작업: {title}",
    "copy-text": "복사",
    "copyText": "복사",
    "create-text": "새 메일",
    "createText": "새 메일",
    "current-text": "지금 열기",
    "currentText": "지금 열기",
    "delete-text": "삭제",
    "deleteText": "삭제",
    "empty-heading": "아직 이메일이 없습니다",
    "emptyHeading": "아직 이메일이 없습니다",
    "empty-text": "새 이메일을 만들거나 파일에서 프로젝트를 열어보세요.",
    "emptyText": "새 이메일을 만들거나 파일에서 프로젝트를 열어보세요.",
    "nothing-found-heading": "아무것도 발견되지 않았다",
    "nothingFoundHeading": "아무것도 발견되지 않았다",
    "nothing-found-text": "이메일이 그 이름을 가지고 있지 않습니다.",
    "nothingFoundText": "이메일이 그 이름을 가지고 있지 않습니다.",
    "open-text": "열기",
    "openText": "열기",
    "order-changed-text": "먼저 변경",
    "orderChangedText": "먼저 변경",
    "order-label": "정렬",
    "orderLabel": "정렬",
    "order-title-text": "이름으로",
    "orderTitleText": "이름으로",
    "rename-text": "이름",
    "renameText": "이름",
    "search-label": "이름으로 검색",
    "searchLabel": "이름으로 검색"
  },
  "sf-list": {
    "actions-label": "작업: {text}",
    "count-label": {
      "other": "읽지 않음 {n}개"
    },
    "empty-text": "아직 아무것도 없습니다",
    "files-drop-text": "놓으면 «{target}»에 업로드됩니다",
    "label": "목록",
    "loading-more-text": "불러오는 중…",
    "loading-text": "목록을 불러오는 중",
    "more-text": "더 보기",
    "pick-label": "{text} 선택",
    "pinned-text": "고정됨",
    "rename-label": "새 이름",
    "rename-text": "이름 바꾸기",
    "undated-text": "날짜 없음",
    "ungrouped-text": "기타",
    "unread-text": "읽지 않음",
    "untitled-text": "제목 없음"
  },
  "sf-empty-state": {
    "create": "만들기",
    "error-text": "다시 시도",
    "error-title": "불러오지 못했습니다",
    "first-use-text": "첫 항목을 만들면 여기에 표시됩니다",
    "first-use-title": "아직 아무것도 없습니다",
    "no-access-text": "관리자에게 접근 권한을 요청하세요",
    "no-access-title": "접근 권한 없음",
    "no-data-text": "추가되면 여기에 표시됩니다",
    "no-data-title": "아직 항목이 없습니다",
    "nothing-found-text": "다른 검색어나 필터를 사용해 보세요",
    "nothing-found-title": "검색 결과 없음",
    "offline-text": "연결을 확인하세요. 연결되면 다시 시도합니다",
    "offline-title": "연결 없음",
    "processing-share": "완료",
    "processing-text": "몇 분 정도 걸릴 수 있습니다. 결과는 여기에 표시되며 페이지를 닫아도 됩니다",
    "processing-title": "준비 중",
    "retry": "다시 시도"
  },
  "sf-menu-context": {
    "close": "닫기",
    "back": "뒤로",
    "on": "켜짐",
    "off": "꺼짐",
    "selected": "{count}개 선택됨"
  }
};
  const register = () => SF.language.registerAll('ko', labels);
  if (window.SF?.language) register();
  else window.addEventListener('sf-loader-init', register, {once: true});
})();
