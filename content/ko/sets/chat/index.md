---
title: "채팅"
description: "chat 세트는 SIMAI Framework와 view 세트 위에서 채팅 창, 메시지, 입력 필드, 대화 상대 선택, 대화 목록을 제공합니다."
---

# 채팅

`chat` 세트는 페이지에 대화를 표시합니다. 채팅 창 `<sf-chat-window>`는 대화 목록, 열린 대화, 입력 필드, 대화 상대 선택, ‘내 파일’로 구성됩니다. 자체 UI에 채팅을 내장할 때는 각 부분을 개별적으로 사용할 수 있습니다. 메시지 피드는 [SIMAI Framework 피드](/ko/smart/content/list-feed/)에서 렌더링합니다.

## 연결

이 세트는 `view` 세트에 의존하므로 페이지에 두 세트를 모두 지정합니다.

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view chat"></script>
```

## 문서

- [채팅 창](/ko/sets/chat/chat-window/) — 호스트 포트에 연결하는 전체 채팅 창입니다. 대화 목록, 열린 대화, 입력 필드, 대화 상대 선택, ‘내 파일’을 포함합니다.
- [대화 목록](/ko/sets/chat/chat-threads/) — 사용자의 대화를 최신순으로 표시합니다. 날짜별 그룹, 열린 대화, 이름 변경, 보관, 추가 로드를 지원합니다.
- [채팅 입력 필드](/ko/sets/chat/chat-composer/) — 질문을 입력하고 파일을 첨부하는 영역입니다. Enter로 보내며, 글자 수와 업로드 진행률 또는 거부 사유가 표시되는 파일 칩을 제공합니다.
- [채팅 메시지](/ko/sets/chat/chat-message/) — 채팅 메시지 하나를 표시합니다. 도우미 답변에는 서식, 출처와 평가가 포함될 수 있으며, 사용자의 질문에는 파일을 첨부할 수 있습니다. 사용자 간 대화 메시지도 표시합니다.
- [대화 상대 선택](/ko/sets/chat/chat-interlocutor/) — 현재 대화 상대 이름이 표시된 버튼과 다른 상대를 선택하는 메뉴입니다.

## 세트 릴리스

아래 정보는 `@simai-studio/sets` 릴리스 카탈로그와 세트 명세를 바탕으로 합니다.

- 버전: **1.1.2**. 2026년 11월 27일에 배포된 `chat-781e310b0302` 릴리스입니다. SIMAI Framework `ui-4f5678e8c0ed`(Core `>=1.58.0`)를 기반으로 빌드했습니다.
- 컴포넌트: `sf-chat-window` 1.14.6, `sf-chat-message` 1.8.2, `sf-chat-composer` 1.3.1, `sf-chat-interlocutor` 1.0.9, `sf-chat-threads` 2.0.5
- npm 패키지: `@simai-studio/chat`, 페이지에 지정할 값: `data-sf-sets="chat"`
- 라이선스: Pro. 소규모 사업자와 비상업적 이용자에게 무료이며, 그 외에는 SIMAI 상업용 라이선스가 필요합니다.
- 필요한 세트: `view` `>=1.3.0 <2.0.0`
