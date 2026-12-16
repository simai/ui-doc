const initialize = async () => {
  await customElements.whenDefined('sf-mail-inspector');
  const element = document.getElementById('mail-inspector-item');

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
  SF.language.register('sf-breadcrumbs', element.lang, {
    "aria-label": "面包屑导航",
    "expand-label": "显示隐藏的路径"
  });
  SF.language.register('sf-sortable', element.lang, {
    "cancelled": "已取消移动。",
    "dropped": "已将{item}放在“{list}”中的第 {index} 位。",
    "empty": "未找到结果",
    "hint": "按加号可在后面插入。",
    "inserted": "已将{item}插入“{list}”的第 {index} 位。",
    "instructions": "按空格键或回车键选取，按方向键移动，再按空格键或回车键放下，按 Esc 取消。",
    "menu": "插入",
    "moved": "在“{list}”中排第 {index} 位，共 {total} 项。",
    "picked": "已选取{item}。在“{list}”中排第 {index} 位，共 {total} 项。",
    "point": "插入位置：第 {index} 位，共 {total} 项",
    "search": "查找",
    "target": "目标：{target}。"
  });
  SF.language.register('sf-menu-context', element.lang, {
    "close": "关闭",
    "back": "返回",
    "on": "开启",
    "off": "关闭"
  });

  Object.assign(element, {
    "headActions": [
      "duplicate",
      "delete"
    ],
    "levels": [
      {
        "text": "按钮"
      },
      {
        "text": "高级版"
      }
    ],
    "notice": {
      "text": "订阅原因和退订链接见邮件设置。",
      "action": "打开邮件设置"
    },
    "sections": [
      {
        "key": "button:items",
        "title": "列表项",
        "fields": [
          {
            "kind": "items",
            "path": "/items",
            "label": "列表项",
            "min": 1,
            "max": 4,
            "open": 1,
            "items": [
              {
                "label": "基础版",
                "fields": [
                  {
                    "kind": "text",
                    "path": "/items/0/title",
                    "label": "标题",
                    "value": "基础版"
                  }
                ]
              },
              {
                "label": "高级版",
                "fields": [
                  {
                    "kind": "text",
                    "path": "/items/1/title",
                    "label": "标题",
                    "value": "高级版"
                  }
                ]
              },
              {
                "label": "团队版",
                "fields": [
                  {
                    "kind": "text",
                    "path": "/items/2/title",
                    "label": "标题",
                    "value": "团队版"
                  }
                ],
                "problem": true
              }
            ]
          }
        ]
      }
    ]
  });
};

initialize();
