---
title: "콘텐츠 블록"
description: "기사 페이지의 structured-content 문서에 사용할 블록 유형, 렌더링 방식, 레이아웃에 페이지를 삽입하는 방법을 설명합니다."
---

# 콘텐츠 블록

기사, 사용 설명서, 뉴스 같은 페이지 콘텐츠는 레이아웃과 같은 문서 형식으로 저장하되 `structured-content` 프로필을 사용합니다. Document v1 스키마와 식별자, 검증 방식, 정규형, 지문 계산 방식은 같습니다. 각 새 블록 유형은 버전 1.0.0으로 Framework 유형 레지스트리에 추가되었습니다. Recipe 계약과 그 지문은 그대로입니다.

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "guide",
  "profile": "structured-content",
  "root": {
    "id": "root",
    "type": "content.document",
    "data": {"title": "시작하기"},
    "slots": {"default": [
      {"id": "a", "type": "content.alert", "props": {"status": "warning"},
       "data": {"title": [{"type": "text", "value": "시작하기 전에"}]},
       "slots": {"default": [{"id": "a1", "type": "content.paragraph",
         "data": {"content": [{"type": "text", "value": "작업을 저장하세요."}]}}]}}
    ]}
  }
}
```

블록은 유형을 호출하는 단위입니다. `data`에는 콘텐츠를, `props`에는 매개변수를 넣습니다. 매개변수는 기본값과 다를 때만 기록합니다. SIMAI Framework 컴포넌트에 해당 매개변수 이름이 있으면 블록도 같은 이름을 사용하며, 그 밖에는 Docara의 이름을 따릅니다.

이런 페이지는 [페이지 편집기](/ko/sets/editor/editor/)에서 작성할 수 있습니다.

## 블록 유형

| 유형 | 콘텐츠(`data`) | 매개변수(`props`) | 슬롯 | 출력 |
|:---|:---|:---|:---|:---|
| `content.document` | `title` | | `default` | `article`, 제목은 `h1` |
| `content.paragraph`, `content.heading` | `content`(텍스트), 제목은 `level`(1~6) | | | `p`, `h1`~`h6` |
| `content.list` | | `ordered`, `start` | `items`: `content.list-item` | `ul` / `ol` |
| `content.list-item` | `content`(텍스트) | | `default`: 중첩 블록 | `li` |
| `content.quote` | | | `default` | `blockquote` |
| `content.code` | `code` | `lang`, `title`, `numbers` | | `highlight` 컴포넌트 |
| `content.divider` | | | | [구분선 컴포넌트](/ko/components/content/content-divider/) |
| `content.table` | `rows`(셀은 텍스트), `caption` | `header`(row, column, both, none), `align`(start, center, end, 열별), `widths`(각 열의 상대 비중, 페이지 출력용) | | `table-frame` 유틸리티 |
| `content.figure` | `src`, `alt`, `width`, `height`, `caption` | `ratio`(auto, 1/1, 4/3, 3/2, 16/9, 21/9, 3/4), `fit`(cover, contain) | | [그림 컴포넌트](/ko/components/content/figure/) |
| `content.file` | `href`, `label`, `mime`, `size`(바이트), `value`(저장소 키) | | | [`sf-file-download`](/ko/smart/actions/download-file/) 행에 파일 유형별 아이콘, 이름, 크기 표시. 주소와 이름이 모두 없으면 아무것도 표시하지 않음 |
| `content.alert` | `title`(텍스트) | `status`(neutral, info, success, warning, error), `appearance`(default, outlined, flat) | `default` | `sf-alert` 클래스 |
| `content.details` | `summary`(텍스트) | `open`, `layout`(surface, lines) | `default` | 스크립트 없이 펼칠 수 있는 `details` |
| `content.tabs` | `label` | | `tabs`: `content.tab` | `tabs` 컴포넌트 |
| `content.tab` | `label` | | `default` | 탭 패널 |
| `content.steps` | | `current`, `layout`(timeline, list) | `steps`: `content.step` | [절차 단계 컴포넌트](/ko/components/content/procedure/) |
| `content.step` | `title`(텍스트) | | `default` | 절차의 한 단계 |
| `content.grid` | | `columns`(1~4), `gap`(0~4) | `default` | `grid` 유틸리티, 휴대전화에서는 열 하나. 아무것도 그리지 않는 블록은 셀을 받지 않음 |
| `content.card` | `title`(텍스트), `action_icon`, `action_label`, `action_href`. 카드 머리글에 제목과 끝쪽의 아이콘 버튼 하나를 표시합니다. 버튼은 동작 필드 세 개를 모두 지정해야 나타납니다. | `variant`(default, plain) | `default` | [카드 컴포넌트](/ko/components/content/card/) |
| `content.media` | `src`, `alt`, `width`, `height` | `side`(left, right), `ratio` | `default` | `grid` 유틸리티와 `figure` 컴포넌트 |
| `content.html` | `markup` | | | html@1의 허용된 부분집합 |
| `content.diagram` | `source` | `engine`(mermaid), `title` | | 호스트가 등록한 렌더러 |
| `content.math` | `source`(TeX) | `label` | | 호스트가 등록한 렌더러 |
| `content.outlet` | | | | 레이아웃에서 페이지를 그릴 위치 |

텍스트 필드(`content`, `title`, `summary`, `caption`, 표의 셀)는 [구조화된 텍스트](/ko/guide/layouts/content-and-data/structured-text/) 형식입니다. 모든 링크와 이미지 주소에는 문서의 URL 규칙이 적용됩니다. 허용되지 않은 주소는 `unsafe_url` 오류로 거부합니다.

데이터가 없는 블록은 아무것도 표시하지 않습니다. 주소와 이름이 모두 없는 파일은 빈 문단처럼 페이지에 그려지지 않습니다. 공간을 차지하지 않고 그리드 셀이 되지 않으며 이웃 블록의 여백도 바꾸지 않습니다. 저장소 주소(`media:<id>`)는 이름 대신 표시되지 않습니다. 편집기에서는 이런 파일이 아이콘과 빈 이름이 있는 행으로 남아 무엇을 채워야 하는지 보여 줍니다. 그리드(`content.grid`와 `layout.grid`)는 아무것도 그리지 않는 블록에 셀을 주지 않습니다.

## 유형 스키마 외의 규칙

- `content.list-item`, `content.tab`, `content.step`은 각각 지정된 부모 안에만 둘 수 있습니다. 위반하면 `content_parent_invalid`입니다.
- 한 레이아웃에는 `content.outlet`을 하나만 둘 수 있습니다(`outlet_duplicate`). 이 유형은 레이아웃에서만 허용됩니다.
- `content.html`은 이미 작성한 마크업을 명시적으로 삽입할 때 사용합니다. 출력 시 `sf-input-rich`와 같은 html@1 규칙으로 정제합니다. 허용하는 것은 `p h2 h3 h4 strong em a[href] ul ol li blockquote br`이며 안전한 `href` 외의 속성은 허용하지 않습니다. 필드 이름은 `markup`입니다. 문서 어디에서도 `html` 키는 사용할 수 없습니다. 변환기는 작성자가 명시적으로 요청한 경우에만 이 블록을 만듭니다.

## 렌더러 적합성 검사

Framework 렌더러(`SF.Composition.validate`, `SF.Composition.render`)가 기준 구현입니다. 서버용 렌더러처럼 다른 언어로 구현한 렌더러는 `simai/ui-source`의 `contracts/conformance/structured-content/`로 검증합니다. 각 사례에는 입력 문서와 예상 출력 HTML, 진단 결과가 있으며 HTML 비교 규칙도 제공됩니다. 이를 통과하면 어느 렌더러에서든 같은 페이지가 만들어집니다.

## 다이어그램과 수식

Framework는 다이어그램 엔진과 수식 조판기를 내장하지 않습니다. `content.diagram`과 `content.math`는 호스트가 렌더러를 등록하고 필요한 파일을 로드하는 유형입니다. 결과의 `assets`에는 `composition/diagram`과 `composition/math`가 기록됩니다.

```js
const registry = SF.Composition.extendRegistry([], {
  'content.diagram': ({ node }) => drawDiagram(node.data.source, node.props),
  'content.math': ({ node }) => typeset(node.data.source, node.props),
});
const { html } = await SF.Composition.render(document, { registry });
```

렌더러가 없으면 `render`는 `renderer_unavailable`을 보고하고 해당 블록 위치에는 아무것도 그리지 않습니다.

## 레이아웃 안에 페이지 넣기

`layout.region`은 레이아웃 자체의 블록이 들어가는 영역입니다. 외부에서 전달받은 페이지는 `content.outlet`에 삽입합니다. 이렇게 하면 하나의 레이아웃을 여러 페이지에 재사용할 수 있고 페이지 작성자는 레이아웃을 수정할 필요가 없습니다.

```js
const { html } = await SF.Composition.render(layout, { content: pageDocument });
```

페이지 문서의 프로필은 `structured-content`여야 합니다. 그렇지 않으면 `outlet_content_invalid`가 발생합니다. 같은 레지스트리로 페이지를 검증하고 렌더링하며 진단은 `$.content` 아래에 기록합니다. 필요한 파일은 레이아웃의 파일 목록에 추가합니다. 페이지 문서가 유효하지 않으면 출력 위치는 비워 둡니다.

## 편집기 매개변수

매개변수를 지원하는 각 유형에는 편집기 매니페스트가 있습니다. 매개변수마다 `key`, `choices`, `default`, 표시 조건을 갖는 필드 하나를 정의합니다. 각 필드는 공개된 종류(선택, 정수, 텍스트, 토글) 중 하나입니다. 콘텐츠 편집기는 이 정의로 블록의 설정 폼을 생성합니다.

`content.table`의 정렬 `align`과 너비 `widths`는 열별로 지정합니다. 매니페스트에서는 `each: "column"`이 있는 필드이며 편집기는 표 안에서 바로 이 값을 수정합니다. 목록 대신 값 하나(`"align": "center"`, `"widths": 40`)를 쓰면 모든 열에 같은 값을 적용한 것으로 읽고, 검증 과정에서 문서 자체를 다시 쓰지 않습니다. 이미지와 파일의 주소 필드에는 `property.format: "media"`가 지정되어 있어 편집기가 업로드를 제안할 수 있으며, 일반 주소도 그대로 유효합니다. 자세한 내용은 [편집기 매니페스트](/ko/sets/editor/blocks/#편집기-매니페스트)를 참고하세요.
