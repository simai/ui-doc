const element = document.getElementById('mail-inspector-letter');
Object.assign(element, {
  "tabs": [
    {
      "id": "content",
      "label": "기본 설정"
    },
    {
      "id": "brand",
      "label": "브랜드",
      "slot": "brand"
    },
    {
      "id": "images",
      "label": "이미지",
      "slot": "images"
    },
    {
      "id": "versions",
      "label": "버전",
      "slot": "versions"
    }
  ],
  "sections": [
    {
      "key": "letter:content",
      "title": "기본 설정",
      "fields": [
        {
          "kind": "text",
          "path": "/subject",
          "label": "메일 제목",
          "value": "가을 뉴스레터",
          "required": true
        },
        {
          "kind": "text",
          "path": "/preheader",
          "label": "미리보기 텍스트",
          "value": ""
        },
        {
          "kind": "multiline",
          "path": "/reason",
          "label": "수신 사유",
          "value": "",
          "inheritedValue": "뉴스 구독을 신청하셨습니다",
          "hint": "브랜드 기본값: 뉴스 구독을 신청하셨습니다"
        },
        {
          "kind": "link",
          "path": "/unsubscribe",
          "label": "구독 취소 링크",
          "value": "htt",
          "required": true,
          "placeholder": "https://",
          "hint": "주소 https:// 또는 메일 발송 시스템의 태그",
          "error": "주소가 필요합니다. https:// 또는 메일 발송 시스템의 태그"
        },
        {
          "kind": "select",
          "path": "/language",
          "label": "메일 언어",
          "value": "ko",
          "options": [
            {
              "value": "ko",
              "text": "한국어"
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
