document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-tag').then(() => {
  SF.language.register('sf-tag', 'zh-Hans', {
    "remove": "移除",
    "remove-named": "移除{label}",
    "more": {
      "one": "另有 {n} 项：{names}",
      "other": "另有 {n} 项：{names}"
    },
    "position": "{label}，第 {position} 项，共 {total} 项。按 Delete 移除"
  });
});

customElements.whenDefined('sf-tag-group').then(() => {
  SF.language.register('sf-tag-group', 'zh-Hans', {
    "more": {
      "one": "另有 {n} 项：{names}",
      "other": "另有 {n} 项：{names}"
    },
    "more-panel": {
      "one": "另有 {n} 个标签",
      "other": "另有 {n} 个标签"
    },
    "position": "{label}，第 {position} 项，共 {total} 项。按 Delete 移除",
    "position-plain": "{label}，第 {position} 项，共 {total} 项"
  });
});
