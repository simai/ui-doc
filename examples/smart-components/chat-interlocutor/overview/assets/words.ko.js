// 데모에서 사용하는 컴포넌트의 한국어 표시를 등록합니다.
(() => {
  const labels = {
  "sf-chat-interlocutor": {
    "assistant-text": "보조원",
    "button-label": "보조원 : {title}",
    "change-text": "스위치 보조원 새로운 대화를 시작합니다.",
    "group-knowledge-text": "지식 기반 보조원",
    "group-own-text": "나의 조수들",
    "menu-label": "보조원을 선택하라",
    "search-empty-text": "아무것도 발견되지 않았다",
    "search-placeholder": "보조원을 찾으세요"
  },
  "sf-menu-context": {
    "close": "닫기",
    "back": "뒤로",
    "on": "켜짐",
    "off": "꺼짐",
    "selected": "{count}개 선택됨"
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
