---
title: "섹션"
description: "layout.section으로 소개, 장점, 상품 목록, 연락처처럼 서로 관련된 내용을 묶습니다."
---

# 섹션

`layout.section`은 소개, 장점, 상품 목록, 연락처처럼 서로 관련된 내용을 묶습니다. 요소들이 하나의 주제나 목적을 공유할 때 새 섹션을 만드세요. 다음은 제목이 있는 섹션에 표현 옵션을 지정한 예입니다.

```json
{
  "id": "intro",
  "type": "layout.section",
  "presentation": {"preset": "surface", "modifiers": ["contained"]},
  "slots": {"default": [
    {"id": "title", "type": "content.heading",
     "data": {"level": 1, "content": [{"type": "text", "value": "회사 소개"}]}}
  ]}
}
```

`presentation`에는 유형 매니페스트에 선언된 옵션만 지정할 수 있습니다. 섹션의 프리셋은 `surface`와 `contrast`, 수정자는 `contained`와 `spacious`입니다. 목록에 없는 값은 검증 단계에서 거부됩니다. 내장 렌더러가 출력하는 마크업에는 `presentation` 값이 나타나지 않습니다([내장 유형](/ko/guide/layouts/introduction/levels/#내장-유형)). 문서에 임의의 CSS 클래스를 지정할 수 없습니다.

별도 설정 없이도 섹션에는 위아래 여백이 생기고 텍스트는 화면 가장자리에서 떨어져 표시됩니다. 렌더러가 유형의 기본 너비인 `normal`과 세로 여백인 `padding_y: 8`에 해당하는 SIMAI Framework 유틸리티를 출력하기 때문입니다. 위 예제의 마크업은 다음과 같습니다.

```html
<section class="p-y-8" data-sf-composition-id="intro">
  <div class="container m-inline-auto" data-sf-composition-part="frame">
    <div class="gap-y-3" data-sf-composition-part="content">
      <h1 data-sf-composition-id="title">회사 소개</h1>
    </div>
  </div>
</section>
```

- `frame`은 좌우 여백을 두고 가운데 정렬되는 페이지 컨테이너입니다.
- `content`에는 섹션의 콘텐츠가 들어갑니다. 기본적으로 `flex flex-col` 열에 `gap-y-3`을 적용하므로 블록 사이 간격은 일정합니다. 데스크톱에서는 24px, 휴대전화에서는 16px입니다. `gap`을 지정하면 화면 크기별로 해당 값을 사용합니다. `columns`를 지정하면 그리드로 바뀌고 그리드의 `gap`이 간격을 결정합니다.
- 섹션 안의 컨테이너에는 `container-flush`가 적용되어 좌우 여백이 이중으로 생기지 않습니다. 휴대전화에서도 컨테이너 안의 텍스트 영역은 섹션의 텍스트 영역과 너비가 같습니다.

문서에 직접 지정한 값이 기본값보다 우선합니다. 예를 들어 `"props": {"width": "full", "padding_y": 4}`를 지정한 섹션은 `<section class="p-y-4" data-sf-composition-id="intro">`로 출력되며 `frame`과 `content`로 감싸지 않습니다.

섹션은 자식 노드의 순서를 저장합니다. 데이터를 불러오거나 프로젝트의 작업을 실행하지 않습니다. [상품 목록 예제](/ko/guide/layouts/examples/catalog/)에서는 제목, 소개 문단, 열을 한 섹션에 담았습니다. JSON에서 수정하면 결과를 바로 확인할 수 있습니다.
