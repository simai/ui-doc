// 데모에서 사용하는 컴포넌트의 한국어 표시를 등록합니다.
(() => {
  const labels = {
  "sf-chat-composer": {
    "attach-label": "파일 첨부",
    "bad-type-text": "이 파일 유형은 지원되지 않습니다.",
    "busy-files-text": "파일이 포함된 메시지는 응답이 도착한 후에 전송될 수 있습니다.",
    "busy-text": "답변을 기다리거나 기다리는 것을 멈추십시오.",
    "count-text": "{count} 에서 {max}",
    "drop-text": "끌어내기 위하여",
    "field-label": "메시지",
    "hint-text": "입력하여 보내기, Shift+Enter 새 라인을 위해",
    "placeholder-text": "무엇이든 물어보세요",
    "queue-hint-text": "답변 후에 입력하여 Shift+Enter를 새 라인으로 보내십시오.",
    "queue-label": "답변 후에 보내기",
    "send-label": "보내기",
    "size-b-text": "{n} B",
    "size-gb-text": "{n} GB",
    "size-kb-text": "{n} KB",
    "size-mb-text": "{n} MB",
    "stop-label": "기다리는 것을 멈추라",
    "too-big-text": "파일이 더 크다 {size}",
    "too-long-text": "메시지는 더 길다 {max} 캐릭터",
    "too-many-text": {
      "one": "당신은 단지 첨부할 수 있습니다 {max} 파일",
      "other": "당신은 그것에 연결할 수 있습니다 {max} 파일"
    }
  }
};
  const register = () => SF.language.registerAll('ko', labels);
  if (window.SF?.language) register();
  else window.addEventListener('sf-loader-init', register, {once: true});
})();
