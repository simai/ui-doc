const initialize = async () => {
  await customElements.whenDefined('sf-mail-canvas');
  const element = document.getElementById('mail-canvas-notes');
  element.lang = 'zh-Hans';
  SF.language.register('sf-mail-canvas', element.lang, {
    'frame-label': '邮件预览',
    'layer-label': '邮件上方的编辑层',
    'preview-label': '预览',
    'stale-text': '预览已过期，请修正字段中的错误。',
    'weight-text': '邮件 HTML 大小为 {bytes} KB，达到 {max} KB 时会显示提醒。Gmail 会在约 102 KB 处截断邮件，页脚最先受到影响。',
    'widths-label': '邮件宽度'
  });
  Object.assign(element, {
    "html": "<!doctype html><html lang=\"zh-Hans\"><head><meta charset=\"utf-8\"><title>邮件</title><style>html,body{margin:0;background:transparent}.email{max-width:600px;margin:0 auto;background:#fff;color:#1a1a1a;font:16px/1.5 sans-serif}[data-block-box]{padding:8px 40px}h1{margin:0;font-size:24px}p{margin:0}</style></head><body><div class=\"email\"><div data-block=\"b1\"><div data-block-box><h1>秋季通讯</h1></div></div><div data-block=\"b2\"><div data-block-box><p>您好！来看一看本期的新动态。</p></div></div><div data-block=\"b3\"><div data-block-box><a href=\"https://example.com/\" style=\"color:#1d4ed8;text-decoration:underline\">了解详情</a></div></div></div></body></html>",
    "widths": [
      {
        "value": "600",
        "label": "桌面 600",
        "icon": "desktop_windows",
        "frame": 680
      },
      {
        "value": "375",
        "label": "手机 375",
        "icon": "smartphone"
      },
      {
        "value": "320",
        "label": "窄屏 320",
        "icon": "phone_iphone"
      }
    ],
    "items": [
      {
        "id": "b1",
        "label": "标题"
      },
      {
        "id": "b2",
        "label": "正文"
      },
      {
        "id": "b3",
        "label": "按钮"
      }
    ],
    "actions": [
      {
        "id": "up",
        "label": "上移"
      },
      {
        "id": "down",
        "label": "下移"
      },
      {
        "id": "remove",
        "label": "删除"
      }
    ],
    "weight": {
      "bytes": 98,
      "max": 90
    }
  });
};

initialize();
