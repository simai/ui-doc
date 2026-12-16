const initialize = async () => {
  await customElements.whenDefined('sf-mail-inspector');
  const element = document.getElementById('mail-inspector-overview');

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
  SF.language.register('sf-input-image', element.lang, {
    "bytes": "B",
    "choose": "选择…",
    "choose-name": "选择图片",
    "chosen": "已选择图片",
    "drop": "松开即可使用此文件",
    "empty": "尚未选择图片",
    "empty-hint": "将文件拖到这里，或选择文件",
    "gigabytes": "GB",
    "group": "图片",
    "kilobytes": "KB",
    "megabytes": "MB",
    "quoted": "“%s”",
    "rejected": "不支持此文件",
    "remove": "移除",
    "remove-name": "移除图片",
    "removed": "已移除图片",
    "replace": "替换…",
    "replace-name": "替换图片",
    "value-missing": "请选择图片。"
  });
  SF.language.register('sf-switch', element.lang, {
    "off": "关",
    "on": "开"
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
      }
    ],
    "sections": [
      {
        "key": "button:content",
        "title": "内容",
        "fields": [
          {
            "kind": "text",
            "path": "/text",
            "label": "文字",
            "value": "了解详情",
            "required": true
          },
          {
            "kind": "link",
            "path": "/url",
            "label": "链接",
            "value": "https://simai.ru",
            "placeholder": "https://"
          },
          {
            "kind": "number",
            "path": "/discount",
            "label": "折扣",
            "value": "10"
          },
          {
            "kind": "multiline",
            "path": "/note",
            "label": "备注",
            "value": "",
            "hint": "品牌默认值：感谢您的陪伴"
          }
        ]
      },
      {
        "key": "button:look",
        "title": "外观",
        "fields": [
          {
            "kind": "select",
            "path": "/tone",
            "label": "色调",
            "value": "accent",
            "options": [
              {
                "value": "",
                "text": "无"
              },
              {
                "value": "accent",
                "text": "强调"
              },
              {
                "value": "muted",
                "text": "柔和"
              }
            ]
          },
          {
            "kind": "switch",
            "path": "/wide",
            "label": "占满宽度",
            "value": false
          }
        ]
      },
      {
        "key": "button:image",
        "title": "图片",
        "fields": [
          {
            "kind": "image",
            "path": "/image",
            "label": "图片",
            "value": {
              "value": "a1",
              "label": "cover-01-16x9.svg",
              "mime": "image/svg+xml",
              "size": 337,
              "href": "assets/cover-01-16x9.svg"
            },
            "accept": ".png,.jpg,.jpeg,image/png,image/jpeg",
            "choices": [
              {
                "value": "a2",
                "text": "logo.png"
              }
            ],
            "chooseLabel": "从邮件图片中选择"
          },
          {
            "kind": "image",
            "path": "/logo",
            "label": "标志",
            "value": {
              "value": "a1",
              "label": "cover-01-16x9.svg",
              "mime": "image/svg+xml",
              "size": 337,
              "href": "assets/cover-01-16x9.svg"
            },
            "required": true,
            "accept": ".png,.jpg,.jpeg,image/png,image/jpeg"
          }
        ]
      },
      {
        "key": "button:price",
        "title": "价格",
        "fields": [
          {
            "kind": "group",
            "path": "/price",
            "label": "价格",
            "rows": [
              [
                {
                  "kind": "number",
                  "path": "/price/current",
                  "label": "价格",
                  "value": "990",
                  "inputmode": "decimal"
                },
                {
                  "kind": "number",
                  "path": "/price/old",
                  "label": "原价",
                  "value": "",
                  "inputmode": "decimal"
                }
              ],
              [
                {
                  "kind": "text",
                  "path": "/price/currency",
                  "label": "货币",
                  "value": "¥"
                },
                {
                  "kind": "text",
                  "path": "/price/unit",
                  "label": "单位",
                  "value": ""
                }
              ],
              [
                {
                  "kind": "text",
                  "path": "/price/note",
                  "label": "价格说明",
                  "value": ""
                }
              ]
            ]
          }
        ]
      },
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
            "open": null,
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
