---
title: "페이지"
description: "인터페이스 문서의 루트 유형인 layout.page의 용도와 슬롯을 설명합니다."
---

# 페이지

`layout.page`는 인터페이스 문서의 루트 유형입니다. 문서에는 루트가 정확히 하나 있어야 합니다. 전체 화면을 구성하거나 고유 주소로 게시할 독립적인 콘텐츠를 만들 때 페이지를 사용합니다. 기존 페이지에 삽입할 부분은 섹션이나 [블록](/ko/guide/layouts/building/block/)으로 만듭니다.

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "root": {
    "id": "page",
    "type": "layout.page",
    "slots": {"default": []}
  }
}
```

`profile` 값이 `ui-layout`이면 인터페이스를 기술하는 문서입니다. `default` 배열에는 요소를 화면에 표시할 순서대로 넣습니다. 내장 페이지는 `<main>`으로 출력됩니다. 프로젝트의 페이지에 이미 `<main>`이 있다면 섹션을 문서 루트로 사용하세요.

내장 페이지에는 `default` 슬롯만 있습니다. 작성자가 Recipe 템플릿에 `header`, `main` 등의 삽입 지점을 선언하더라도, 조립된 문서에서는 해당 요소가 지정된 순서로 `default` 슬롯의 자식이 됩니다.
