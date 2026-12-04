---
title: "Pro"
description: "기존 Pro 컴포넌트는 pro 패키지 하나로 연결했습니다. 이미 해당 버전을 고정한 프로젝트에서는 2027년 3월 1일까지 기존 경로를 이용할 수 있습니다. 현재 컴포넌트는 각 세트에 포함됩니다."
---

# Pro

> `pro` 패키지는 SIMAI Framework에 SIMAI Pro 컴포넌트를 한 번에 연결하던 기존 방식입니다. 패키지 릴리스를 이미 고정한 프로젝트는 2027년 3월 1일까지 계속 사용할 수 있습니다. 새 페이지에는 [컴포넌트 세트](/ko/sets/)를 연결하세요. 이 사이트의 실제 예제도 세트의 컴포넌트를 사용합니다. `pro` 패키지의 실행 예제는 제공하지 않습니다.

## 기존 Pro 컴포넌트의 위치

| `pro`에 있던 항목 | 현재 위치 |
|:---|:---|
| `sf-view`, `sf-view-table`, `sf-view-properties` | [데이터 뷰](/ko/sets/view/) 세트(`view`) |
| `sf-chat-window`, `sf-chat-message`, `sf-chat-composer`, `sf-chat-interlocutor`, `sf-chat-threads` | [채팅](/ko/sets/chat/) 세트(`chat`) |
| `sf-mail-letters`, `sf-mail-library`, `sf-mail-structure`, `sf-mail-canvas`, `sf-mail-inspector` | [메일](/ko/sets/mail/) 세트(`mail`) |
| `sf-editor-content` | `editor` 세트의 [페이지 편집기](/ko/sets/editor/editor/) `sf-editor`입니다. 기존 편집기 문서도 열 수 있습니다. [콘텐츠 편집기](/ko/pro/editor/editor-content/)를 참고하세요. |
| `sf-message-log` | SIMAI Framework의 [피드](/ko/smart/content/list-feed/) `sf-list-feed`입니다. [메시지 피드](/ko/pro/chat/message-log/)를 참고하세요. |

페이지에는 `pro` 패키지와 해당 컴포넌트를 제공하는 세트 중 하나만 연결합니다. 둘을 함께 연결하면 Loader가 콘솔에 오류를 표시합니다. 세트로 전환하는 방법은 [세트 연결](/ko/sets/connect/)를 참고하세요.

## 채팅

메시지 피드의 이전 이름입니다. 채팅 컴포넌트는 [채팅](/ko/sets/chat/) 세트에 있습니다.

- [메시지 피드](/ko/pro/chat/message-log/)

## 페이지 편집기

기존 콘텐츠 편집기입니다. 통합 블록 편집기 `<sf-editor>`는 [페이지 편집기](/ko/sets/editor/) 세트에 있습니다.

- [콘텐츠 편집기](/ko/pro/editor/editor-content/)

## 라이선스

SIMAI Framework는 Apache-2.0으로 배포됩니다. Pro 컴포넌트는 소규모 사업자(PolyForm Small Business 1.0.0)와 비상업적 이용자(PolyForm Noncommercial 1.0.0)에게 무료입니다. 그 외 사용에는 요청을 통해 발급받는 SIMAI 상업용 라이선스가 필요합니다. Larena에 포함된 컴포넌트에는 Larena 라이선스가 적용됩니다. Pro 세트에도 같은 조건이 적용됩니다. [세트 라이선스](/ko/sets/licence/)를 참고하세요.

## 버전을 고정한 프로젝트에서 연결

`pro` 패키지는 `simai/ui-pro` 저장소에서 특정 SIMAI Framework 릴리스를 기반으로 빌드합니다. 패키지는 체크섬과 함께 저장소 릴리스로 배포됩니다. 패키지 릴리스를 이미 고정한 프로젝트에서는 Core를 연결하기 전에 패키지를 선언합니다.

```html
<script>
  window.SF_BOOT_CONFIG = {packages: {pro: {base: '/assets/pro/<패키지 커밋>/smart'}}};
</script>
```

자세한 내용은 [스마트 컴포넌트 연결](/ko/guide/smart-components/page/#페이지에-연결하기)를 참고하세요.
