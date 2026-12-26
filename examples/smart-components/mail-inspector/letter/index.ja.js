const element = document.getElementById('mail-inspector-letter');
Object.assign(element, {
  "tabs": [
    {
      "id": "content",
      "label": "基本情報"
    },
    {
      "id": "brand",
      "label": "ブランド",
      "slot": "brand"
    },
    {
      "id": "images",
      "label": "画像",
      "slot": "images"
    },
    {
      "id": "versions",
      "label": "バージョン",
      "slot": "versions"
    }
  ],
  "sections": [
    {
      "key": "letter:content",
      "title": "基本情報",
      "fields": [
        {
          "kind": "text",
          "path": "/subject",
          "label": "メールの件名",
          "value": "秋のニュースレター",
          "required": true
        },
        {
          "kind": "text",
          "path": "/preheader",
          "label": "プリヘッダー",
          "value": ""
        },
        {
          "kind": "multiline",
          "path": "/reason",
          "label": "このメールを受信した理由",
          "value": "",
          "inheritedValue": "ニュースレターにご登録いただいています",
          "hint": "ブランドの既定値：ニュースレターにご登録いただいています"
        },
        {
          "kind": "link",
          "path": "/unsubscribe",
          "label": "配信停止リンク",
          "value": "htt",
          "required": true,
          "placeholder": "https://",
          "hint": "https:// で始まる URL または配信システムのタグ",
          "error": "https:// で始まる URL または配信システムのタグを入力してください"
        },
        {
          "kind": "select",
          "path": "/language",
          "label": "メールの言語",
          "value": "ja",
          "options": [
            {
              "value": "ja",
              "text": "日本語"
            },
            {
              "value": "en",
              "text": "English"
            }
          ]
        }
      ]
    }
  ]
});
