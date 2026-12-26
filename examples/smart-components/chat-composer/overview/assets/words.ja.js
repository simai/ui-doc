// デモで使用するコンポーネントの日本語表示。
(() => {
  const labels = {
  "sf-chat-composer": {
    "attach-label": "ファイルを添付",
    "bad-type-text": "このファイル形式には対応していません",
    "busy-files-text": "添付ファイルのあるメッセージは、回答が届いてから送信できます",
    "busy-text": "回答を待つか、待機を中止してください。",
    "count-text": "{count} / {max}",
    "drop-text": "ドロップして添付",
    "field-label": "メッセージ",
    "hint-text": "Enter で送信、Shift+Enter で改行",
    "placeholder-text": "質問を入力してください",
    "queue-hint-text": "Enter で回答後に送信、Shift+Enter で改行",
    "queue-label": "回答後に送信",
    "send-label": "送信",
    "size-b-text": "{n} B",
    "size-gb-text": "{n} GB",
    "size-kb-text": "{n} KB",
    "size-mb-text": "{n} MB",
    "stop-label": "待機を中止",
    "too-big-text": "ファイルサイズが {size} を超えています",
    "too-long-text": "このメッセージは {max} 文字を超えています。",
    "too-many-text": {
      "one": "添付できるファイルの最大数は {max} です。",
      "other": "最大 {max} ファイルを添付できます。"
    }
  }
};
  const register = () => SF.language.registerAll('ja', labels);
  if (window.SF?.language) register();
  else window.addEventListener('sf-loader-init', register, {once: true});
})();
