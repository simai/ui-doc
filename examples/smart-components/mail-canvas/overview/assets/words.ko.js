// 데모에서 사용하는 컴포넌트의 한국어 표시를 등록합니다.
(() => {
  const labels = {
  "sf-mail-canvas": {
    "frame-label": "이메일 예비 보기",
    "frameLabel": "이메일 예비 보기",
    "layer-label": "편집자의 글자 위의 레이어",
    "layerLabel": "편집자의 글자 위의 레이어",
    "preview-label": "예비전",
    "previewLabel": "예비전",
    "stale-text": "예비 보기는 날짜가 끝나지 않습니다 : 필드의 오류를 수정합니다.",
    "staleText": "예비 보기는 날짜가 끝나지 않습니다 : 필드의 오류를 수정합니다.",
    "weight-text": "HTML 문자 그대로 {bytes} KB( 경고가 시작된 후) {max} Gmail은 약 102 KB의 편지를 클릭하고, 발자국은 먼저 잃어버린다.",
    "weightText": "HTML 문자 그대로 {bytes} KB( 경고가 시작된 후) {max} Gmail은 약 102 KB의 편지를 클릭하고, 발자국은 먼저 잃어버린다.",
    "widths-label": "이메일 광대",
    "widthsLabel": "이메일 광대"
  },
  "sf-segmented": {
    "dark": "다크",
    "group": "테마",
    "light": "라이트",
    "system": "시스템",
    "value-missing": "옵션을 선택하세요."
  }
};
  const register = () => SF.language.registerAll('ko', labels);
  if (window.SF?.language) register();
  else window.addEventListener('sf-loader-init', register, {once: true});
})();
