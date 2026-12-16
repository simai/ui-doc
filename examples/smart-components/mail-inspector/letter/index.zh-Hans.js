const initialize = async () => {
  await customElements.whenDefined('sf-mail-inspector');
  const element = document.getElementById('mail-inspector-letter');

  SF.language.register('sf-mail-inspector', element.lang, {
    "delete-text": "删除",
    "down-text": "下移",
    "duplicate-text": "创建副本",
    "image-empty-text": "添加图片…",
    "image-formats-text": "仅支持 PNG 和 JPEG 图片",
    "image-required-text": "这是必填图片，只能替换，无法删除",
    "item-actions-label": "列表项操作：{label}",
    "item-add-text": "添加列表项",
    "item-menu-label": "列表项操作",
    "item-moved-text": "列表项位于第 {n} 位，共 {total} 项",
    "path-label": "当前位置",
    "replace-text": "更换变体…",
    "up-text": "上移"
  });
  SF.language.register('sf-dropdown', element.lang, {
    "search": "搜索",
    "empty": "未选择"
  });
  SF.language.register('sf-tabs', element.lang, {
    "customize": "自定义选项卡",
    "more": "更多",
    "moved": "已移动",
    "pinned": "始终显示",
    "reset": "重置",
    "visible": "已显示"
  });
  SF.language.register('sf-menu-context', element.lang, {
    "close": "关闭",
    "back": "返回",
    "on": "开启",
    "off": "关闭"
  });

  Object.assign(element, {
    "tabs": [
      {
        "id": "content",
        "label": "基本信息"
      },
      {
        "id": "brand",
        "label": "品牌",
        "slot": "brand"
      },
      {
        "id": "images",
        "label": "图片",
        "slot": "images"
      },
      {
        "id": "versions",
        "label": "版本",
        "slot": "versions"
      }
    ],
    "sections": [
      {
        "key": "letter:content",
        "title": "基本信息",
        "fields": [
          {
            "kind": "text",
            "path": "/subject",
            "label": "邮件主题",
            "value": "秋季通讯",
            "required": true
          },
          {
            "kind": "text",
            "path": "/preheader",
            "label": "预览文字",
            "value": ""
          },
          {
            "kind": "multiline",
            "path": "/reason",
            "label": "订阅原因",
            "value": "",
            "inheritedValue": "您订阅了我们的通讯",
            "hint": "品牌默认值：您订阅了我们的通讯"
          },
          {
            "kind": "link",
            "path": "/unsubscribe",
            "label": "退订链接",
            "value": "htt",
            "required": true,
            "placeholder": "https://",
            "hint": "请输入以 https:// 开头的网址或邮件系统的标签",
            "error": "请填写以 https:// 开头的网址或邮件系统的标签"
          },
          {
            "kind": "select",
            "path": "/language",
            "label": "邮件语言",
            "value": "zh-Hans",
            "options": [
              {
                "value": "zh-Hans",
                "text": "简体中文"
              },
              {
                "value": "en",
                "text": "英语"
              }
            ]
          }
        ]
      }
    ]
  });
};

initialize();
