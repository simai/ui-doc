const element = document.getElementById('mail-canvas-notes');
Object.assign(element, {
  "html": "<!doctype html><html lang=\"ru\"><head><meta charset=\"utf-8\"><title>메일</title><style>html,body{margin:0;background:transparent}.email{max-width:600px;margin:0 auto;background:#fff;color:#1a1a1a;font:16px/1.5 sans-serif}[data-block-box]{padding:8px 40px}h1{margin:0;font-size:24px}p{margin:0}</style></head><body><div class=\"email\"><div data-block=\"b1\"><div data-block-box><h1>가을 뉴스레터</h1></div></div><div data-block=\"b2\"><div data-block-box><p>안녕하세요! 새로운 소식을 전해 드립니다..</p></div></div><div data-block=\"b3\"><div data-block-box><a href=\"https://example.com/\" style=\"color:#1d4ed8;text-decoration:underline\">자세히</a></div></div></div></body></html>",
  "widths": [
    {
      "value": "600",
      "label": "데스크톱 600",
      "icon": "desktop_windows",
      "frame": 680
    },
    {
      "value": "375",
      "label": "휴대전화 375",
      "icon": "smartphone"
    },
    {
      "value": "320",
      "label": "좁은 화면 320",
      "icon": "phone_iphone"
    }
  ],
  "items": [
    {
      "id": "b1",
      "label": "제목"
    },
    {
      "id": "b2",
      "label": "텍스트"
    },
    {
      "id": "b3",
      "label": "버튼"
    }
  ],
  "actions": [
    {
      "id": "up",
      "label": "위로 이동"
    },
    {
      "id": "down",
      "label": "아래로 이동"
    },
    {
      "id": "remove",
      "label": "삭제"
    }
  ],
  "weight": {
    "bytes": 98,
    "max": 90
  }
});
