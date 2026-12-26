---
title: "콘텐츠 편집기"
description: "pro 패키지의 sf-editor-content는 editor 세트의 통합 블록 편집기 sf-editor로 대체되었습니다. 이 페이지에서는 이전 컴포넌트를 설명합니다."
---

# 콘텐츠 편집기

`<sf-editor-content>`는 `pro` 패키지에 있던 SIMAI의 단일 텍스트 흐름 페이지 편집기입니다. 2026년 11월 3일 결정에 따라 [페이지 편집기](/ko/sets/editor/editor/) `<sf-editor>`([`editor`](/ko/sets/editor/) 세트)로 대체되었습니다. 통합 블록 편집기에서는 레이아웃과 텍스트를 모두 편집합니다. `<sf-editor>`는 이전 편집기의 문서(`structured-content` 프로필의 Composition Document)를 그대로 열 수 있으므로 전환할 때 태그만 바꾸면 됩니다.

```html
<sf-editor id="page"></sf-editor>
<script>
  page.document = doc; // 동일 structured-content Document
  page.addEventListener('change', (event) => save(event.detail.document));
</script>
```

이전과 마찬가지로 이 요소는 아무것도 저장하지 않습니다. 변경할 때마다 새 문서와 함께 `change`를 보내며 저장은 애플리케이션이 담당합니다.

`<sf-editor-content>`는 릴리스를 이미 고정한 프로젝트의 `pro` 패키지에서만 2027년 3월 1일까지 유지됩니다([Pro](/ko/pro/) 참고). 이 사이트는 `pro` 패키지를 연결하지 않으므로 실행 예제를 제공하지 않습니다.

## 참고 항목

- [페이지 편집기](/ko/sets/editor/editor/) — `<sf-editor>`, 예제 및 레퍼런스입니다.
- [사용자 정의 블록](/ko/sets/editor/blocks/) — 편집기 카탈로그에 호스트 블록을 추가합니다.
