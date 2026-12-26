// 데모에서 사용하는 컴포넌트의 한국어 표시를 등록합니다.
(() => {
  const labels = {
  "sf-mail-library": {
    "add-text": "추가",
    "addText": "추가",
    "all-text": "모든",
    "allText": "모든",
    "category-label": "카테고리",
    "categoryLabel": "카테고리",
    "change-variant-text": "변형을 변경하십시오 :",
    "changeVariantText": "변형을 변경하십시오 :",
    "current-text": "지금의 편지에서",
    "currentText": "지금의 편지에서",
    "nothing-found-heading": "아무것도 발견되지 않았다",
    "nothingFoundHeading": "아무것도 발견되지 않았다",
    "nothing-found-text": "다른 단어를 시도하십시오 : 블록은 그 이름과 그것이 무엇을 위해 있는지에 의해 발견됩니다.",
    "nothingFoundText": "다른 단어를 시도하십시오 : 블록은 그 이름과 그것이 무엇을 위해 있는지에 의해 발견됩니다.",
    "search-label": "블록을 찾으세요",
    "searchLabel": "블록을 찾으세요"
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
  }
};
  const register = () => SF.language.registerAll('ko', labels);
  if (window.SF?.language) register();
  else window.addEventListener('sf-loader-init', register, {once: true});
})();
