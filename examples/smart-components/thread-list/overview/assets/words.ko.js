// 데모에서 사용하는 컴포넌트의 한국어 표시를 등록합니다.
(() => {
  const labels = {
  "sf-chat-threads": {
    "activity-done": "준비",
    "activity-failed": "실패한",
    "activity-running": "달리기",
    "activity-stopped": "멈추는",
    "activity-waiting": "당신의 입장이 필요합니다",
    "archive-empty-text": "아카이브가 텅 비어있다.",
    "archive-text": "보관",
    "archive-view": "보관",
    "back-text": "대화로 돌아오는",
    "create-text": "새로운 대화",
    "empty-text": "아직 대화가 없음",
    "label": "대화",
    "unarchive-text": "Archive에서 복구"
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
  "sf-dropdown": {
    "inherited": "상속됨",
    "reset": "상속된 값으로 복원",
    "described": "상속된 값: {value}",
    "search": "검색",
    "empty": "선택 안 됨",
    "value-missing": "옵션을 선택하세요",
    "help": "자세히 보기: {label}",
    "nothing-found": "결과 없음"
  }
};
  const register = () => SF.language.registerAll('ko', labels);
  if (window.SF?.language) register();
  else window.addEventListener('sf-loader-init', register, {once: true});
})();
