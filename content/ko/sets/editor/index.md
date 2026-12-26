---
title: "페이지 편집기"
description: "editor 세트는 SIMAI Framework에 통합 페이지 블록 편집기 sf-editor를 추가합니다."
---

# 페이지 편집기

`editor` 세트는 통합 페이지 블록 편집기 `<sf-editor>`를 제공합니다. 레이아웃과 텍스트는 하나의 문서에 들어 있습니다. 텍스트를 누르면 입력할 수 있고, 옆을 누르면 블록을 선택합니다. 문서 저장은 애플리케이션이 담당합니다. 하나의 텍스트 흐름을 편집하던 기존 [콘텐츠 편집기](/ko/pro/editor/editor-content/)의 문서도 그대로 열 수 있습니다.

## 연결

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="editor"></script>
```

## 문서

- [페이지 편집기](/ko/sets/editor/editor/) — 레이아웃과 텍스트를 한 문서로 편집합니다. 모드를 전환하는 대신 중첩 깊이에 따라 편집합니다.
- [사용자 정의 블록](/ko/sets/editor/blocks/) — 템플릿, 생성기, 검증 도구를 사용해 편집기 카탈로그에 자체 블록을 추가합니다.

## 세트 릴리스

아래 정보는 `@simai-studio/sets` 릴리스 카탈로그와 세트 명세를 바탕으로 합니다.

- 버전: **1.6.3**. 2026년 11월 28일에 배포된 `editor-bf638d73f3ea` 릴리스입니다. SIMAI Framework `ui-4f5678e8c0ed`(Core `>=1.43.0`)를 기반으로 빌드했습니다.
- 컴포넌트: `sf-editor` 1.6.3
- npm 패키지: `@simai-studio/editor`, 페이지에 지정할 값: `data-sf-sets="editor"`
- 라이선스: Pro. 소규모 사업자와 비상업적 이용자에게 무료이며, 그 외에는 SIMAI 상업용 라이선스가 필요합니다.
