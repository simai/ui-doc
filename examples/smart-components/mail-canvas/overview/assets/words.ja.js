// デモで使用するコンポーネントの日本語表示。
(() => {
  const labels = {
  "sf-mail-canvas": {
    "frame-label": "プレビュー中のメール",
    "frameLabel": "プレビュー中のメール",
    "layer-label": "メールの上に重ねる編集レイヤー",
    "layerLabel": "メールの上に重ねる編集レイヤー",
    "preview-label": "プレビュー",
    "previewLabel": "プレビュー",
    "stale-text": "プレビューの情報が古くなっています。フィールドの誤りを修正してください。",
    "staleText": "プレビューの情報が古くなっています。フィールドの誤りを修正してください。",
    "weight-text": "HTML のメールは {bytes} KB です（警告は {max} KB から始まります）。Gmail は、メールを約 102 KB に制限し、フッターが最初に失われます。",
    "weightText": "HTML のメールは {bytes} KB です（警告は {max} KB から始まります）。Gmail は、メールを約 102 KB に制限し、フッターが最初に失われます。",
    "widths-label": "メールの幅",
    "widthsLabel": "メールの幅"
  },
  "sf-segmented": {
    "dark": "ダーク",
    "group": "テーマ",
    "light": "ライト",
    "system": "システム",
    "value-missing": "選択してください。"
  }
};
  const register = () => SF.language.registerAll('ja', labels);
  if (window.SF?.language) register();
  else window.addEventListener('sf-loader-init', register, {once: true});
})();
