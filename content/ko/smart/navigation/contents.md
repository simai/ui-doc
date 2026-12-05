---
title: "목차"
description: "페이지 안의 섹션을 링크로 나열하고 스크롤 위치에 따라 현재 섹션을 표시합니다. 열, 접힌 행, 눈금, 앵커 탭으로 배치할 수 있습니다."
---

# 목차

:badge[sf-contents]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

목차는 한 페이지의 섹션으로 이동하는 링크를 제공하고 읽고 있는 섹션을 표시합니다. 문서, 도움말, 긴 글, 긴 설정 폼에 맞는 네 가지 모양을 제공합니다. 인접 페이지로 이동하려면 [페이지 이동](/ko/smart/navigation/pager/), 사이트 섹션을 탐색하려면 [메뉴](/ko/smart/navigation/menu/)를 사용하세요.

## 예제

:::example {id="smart-components/contents/overview" label="열거" preview=sandbox}
:::

## 마크업

태그 하나로 구성합니다.

```html
<sf-contents target="#article"></sf-contents>
```

기본적으로 페이지의 `<main>`에서 `h2` 및 `h3` 제목을 수집합니다. 해당 요소가 없으면 `<body>`를 사용합니다. `target`에 CSS 선택자를 지정하면 다른 블록에서 수집합니다. 글 옆에 목차를 놓을 때는 그리드 셀에 넣습니다. 페이지 마크업은 [고정 열에는 높이가 필요합니다](#고정-열에는-높이가-필요합니다)를 참조하세요.

- `levels`은 수집할 제목 단계입니다. 한 단계(`2`) 또는 범위(기본값 `2-3`)를 지정합니다. 하위 단계는 들여씁니다.
- `id`가 없는 제목에는 제목 텍스트로 생성한 값을 부여합니다. `[hidden]` 또는 `[data-sf-contents-skip]` 안의 제목은 제외합니다.
- `label`은 목록 제목과 탐색 영역 이름입니다. 기본값은 페이지 언어의 ‘이 페이지에서’입니다.

준비된 섹션 목록은 `items` 속성 또는 요소 안의 링크로 전달합니다. [어디에서 부류들이 생겨나나요?](#어디에서-부류들이-생겨나나요)를 참조하세요.

## 변형

`layout`는 목차를 표시하는 모양을 선택합니다. 목록과 탐색 동작은 같습니다.

| `layout` | 이게 뭐죠? | 위치 |
|:---|:---|:---|
| `column` | 기준선을 따라 제목과 목록을 표시하고 현재 섹션을 막대로 강조합니다. 스크롤할 때 고정됩니다. | 광범위한 화면에서의 설명서 및 도움말 |
| `sheet` | 현재 섹션과 읽기 진행선을 표시하는 버튼 하나로 목록을 엽니다. | 전화, 좁은 스피커 |
| `rail` | 가장자리에 섹션당 짧은 눈금을 표시합니다. 현재 섹션은 더 길며 호버나 포커스 시 이름이 나타납니다. | 제목이 독자들을 방해하지 않는 콘텐츠 (게시물, 랜딩 페이지 등) |
| `bar` | 고정된 앵커 탭 행입니다. 현재 항목에 밑줄이 표시됩니다. | 긴 양식과 설정 페이지 |
| `auto` | `collapse` 이상은 `column`, 그보다 좁으면 `sheet` | 어떤 너비의 문서 설명 페이지 |

페이지 맨 앞의 [예제](#예제)에서 열 배치를 볼 수 있습니다.

### 접은 문자

`layout` • 기본값 `auto` • [참조 문서](#속성)

`layout="sheet"`는 현재 섹션 이름과 읽기 진행선을 담은 버튼입니다. 누르면 전체 목록이 열립니다. 섹션 선택, `Escape` 또는 바깥 클릭으로 닫습니다.

:::example {id="smart-components/contents/sheet" label="버튼"}
:::

### 경계선 위의 세부 사항

`layout` • 기본값 `auto` • [참조 문서](#속성)

`layout="rail"`는 섹션마다 짧은 눈금을 표시하며 현재 섹션은 더 깁니다. 호버 또는 포커스 시 이름이 나타납니다. 화면 낭독기는 항상 링크 이름을 읽습니다.

:::example {id="smart-components/contents/rail" label="경계선 위의 세부 사항"}
:::

### 앵커 삽입 블록

`layout` • 기본값 `auto` • [참조 문서](#속성)

`layout="bar"`는 섹션 위에 앵커를 나열하고 현재 앵커에 밑줄을 표시합니다. 스크롤하면 행이 상단에 고정됩니다. 모든 섹션이 한 페이지에 있는 긴 폼에 적합합니다.

:::example {id="smart-components/contents/bar" label="앵커 삽입 블록"}
:::

행에 들어가지 않는 섹션은 원래 순서대로 끝의 ‘더 보기(n)’ 메뉴로 이동합니다. [태그](/ko/smart/navigation/tabs/)처럼 현재 섹션은 항상 행에 보입니다. `overflow="scroll"`는 메뉴 대신 가로 스크롤을 사용합니다.

:::example {id="smart-components/contents/bar-narrow" label="‘더 보기’가 있는 좁은 행"}
:::

### 폭넓은 선택

`layout`, `collapse` • [참조 문서](#속성)

`layout="auto"`(기본값)은 `collapse` 이상에서 열을, 그보다 좁으면 접힌 행을 표시합니다. `collapse`은 SIMAI Framework 그리드 분기점 `sm`(32rem), `md`(44rem), `lg`(기본 60rem), `xl`(72rem) 중 하나입니다. 컴포넌트 스타일의 `@media` 규칙으로 전환하므로 스크립트 없이도 처음부터 올바르게 표시됩니다. 예제는 `collapse="sm"`를 사용합니다. 화면을 좁히면 열이 버튼으로 바뀝니다.

:::example {id="smart-components/contents/auto" label="열거" preview=sandbox}
:::

### 크기

`size` • 기본값 `1/2` • [참조 문서](#속성)

`size`은 접힌 행의 텍스트와 버튼 크기입니다. `1/2`(기본값) 또는 `1`입니다.

:::example {id="smart-components/contents/sizes" label="두 가지 크기"}
:::

### 선

`line` • 기본값 `own` • [참조 문서](#속성)

열의 항목은 가는 선을 따라 놓이고 현재 섹션은 그 위의 짧은 막대로 표시됩니다. `own`이면 목차가 직접 선을 그립니다. `edge`이면 부모 열의 구분선을 사용하고 그 위에 현재 위치를 표시하므로 목차를 구분선에 붙여 놓습니다. `none`은 선 없이 색상으로만 표시합니다.

:::example {id="smart-components/contents/line" label="자체 기준선, 열 구분선, 기준선 없음"}
:::

### 들여쓰기

`expand` • 기본값 `all` • [참조 문서](#속성)

`expand="all"`은 모든 단계를 펼칩니다. `expand="current"`는 읽고 있는 가지의 하위 항목만 펼치고 나머지는 최상위 항목만 표시합니다. 긴 문서에서도 원하는 섹션을 쉽게 찾을 수 있습니다. 눈금과 앵커 행은 항상 모든 항목을 표시합니다.

:::example {id="smart-components/contents/expand" label="모든 레벨과 현재 경로만 표시합니다."}
:::

## 동작

### 고정 열에는 높이가 필요합니다

고정 요소는 부모의 범위 안에서만 움직입니다. 열, 눈금, 앵커 행을 계속 보이게 하려면 목차가 들어 있는 블록의 높이를 옆 본문과 맞추세요. 그리드 셀은 기본적으로 이 높이까지 늘어납니다. 셀에 `align-items: start` 또는 `align-self: start`를 적용하면 목록 높이만큼 줄어 목차도 페이지와 함께 스크롤됩니다.

```html
<style>
  .page { display: grid; grid-template-columns: minmax(0, 1fr) 14rem; gap: 1.5rem; }
  /* 없음 align-items: start: aside 글 높이에 맞춰 늘어남 */
</style>
<div class="page">
  <article id="article">…</article>
  <aside><sf-contents target="#article"></sf-contents></aside>
</div>
```

`flex` 행에도 같은 규칙이 적용됩니다. `aside`에는 `align-self: stretch`를 유지하세요. 열은 창 상단에서 `--sf-contents-inset-block-start` 아래(기본값 `--sf-space-1`)에 고정됩니다. 고정 헤더가 있는 페이지라면 이 값에 헤더 높이를 지정합니다. `sticky="false"`은 고정을 해제합니다.

### 어디에서 부류들이 생겨나나요?

다음 중 사용 가능한 첫 번째 출처에서 섹션을 가져옵니다.

1. `items`은 서버가 섹션을 이미 알고 있을 때 제공하는 `[{id, text, level?}]` 목록입니다(Docara가 출력). HTML 속성 대신 DOM 속성이나 요소 내부 JSON 블록으로 전달합니다. `level`은 제목 단계이며 기본값은 `2`입니다.
2. 요소 안에 넣은 링크 `<a href="#id">텍스트를 제공해주시면 번역해 드리겠습니다.</a>`입니다. 하위 단계에는 `data-level="3"` 또는 `aria-level`을 지정합니다. 한 번 읽어 목록으로 표시합니다.
3. 앞선 출처가 없으면 `target` 블록의 `levels` 범위에 속하는 제목을 사용합니다.

```html
<sf-contents layout="auto">
  <script type="application/json" data-sf-settings>{"items": [
    {"id": "intro", "text": "소개", "level": 2},
    {"id": "cdn", "text": "이후 CDN", "level": 3}
  ]}</script>
</sf-contents>
```

렌더링된 목록은 일반 링크(`<a href="#intro">`)이므로 스크립트 없이도 브라우저가 해당 섹션으로 이동합니다. 서버는 스냅샷(`static/default/*.html`)을 사용해 태그, JSON 블록, `data-sf-static` 표시가 있는 목록을 처음부터 출력합니다.

### 현재 섹션

현재 섹션은 스크롤 영역 상단에 닿았거나 그 위에 있는 마지막 섹션입니다. 끝까지 내리면 마지막으로 보이는 섹션을 선택합니다. 기준 위치는 스크롤 영역의 `scroll-padding-top`입니다. 고정 헤더가 있으면 `html { scroll-padding-top: … }`를 지정해 이동과 현재 표시의 기준을 맞춥니다. 섹션이 자체 스크롤 컨테이너 안에 있으면 가장 가까운 스크롤 가능 조상을 추적합니다. 이 페이지의 예제도 같은 방식입니다.

- 현재 섹션 링크에는 `aria-current="location"`가 있습니다.
- `current` 속성은 현재 섹션의 `id`입니다.
- 스크롤이나 선택으로 현재 섹션이 바뀌면 `detail: {id, previous}`를 담은 `sf-contents-change`가 발생합니다. 최초 섹션을 결정할 때는 발생하지 않습니다.

```js
const contents = document.querySelector('sf-contents');
contents.addEventListener('sf-contents-change', ({detail}) => {
  analytics.track('section', detail.id);
});
```

예제에서는 섹션 블록 자체를 스크롤합니다. 아래 행은 `sf-contents-change` 이벤트로 읽은 섹션을 기록합니다. 분석 도구에서도 같은 이벤트를 사용할 수 있습니다.

:::example {id="smart-components/contents/change" label="섹션 변경" preview=sandbox log="sf-contents-change" log_open=false}
:::

### 섹션으로 이동하고 URL:

링크를 선택하면 부드럽게 해당 섹션으로 이동하고 포커스를 줍니다. 동작 줄이기가 켜져 있으면 즉시 이동합니다. `tabindex` 없는 섹션은 `tabindex="-1"`를 받습니다. `hash`(기본값)에서는 `history.replaceState`를 통해 주소에 `#id`를 기록하므로 방문 기록 항목이 늘지 않습니다. 스크롤로 도달한 섹션도 해당 모드에서는 `id`를 기록합니다. `hash="false"`은 주소를 유지하며 이 페이지 예제에서 사용합니다. 보조 키와 함께 클릭하면 브라우저의 기본 동작을 따릅니다.

### 액션

- `refresh()` — 목차 렌더링 후 페이지 내용이 바뀌었을 때 제목을 다시 수집합니다.
- `toggle()` — 접힌 행의 목록을 열거나 닫습니다. 다른 배치에서는 요청이 거부됩니다.

### 외형

| 변수 | 변경 대상 | 기본값 |
|:---|:---|:---|
| `--sf-contents-color` | 링크의 색 | `--sf-on-surface-variant` |
| `--sf-contents-current-color` | 현재 링크와 해당 막대, 눈금 또는 밑줄 및 읽기 진행선 | `--sf-primary` |
| `--sf-contents-line-color` | 열의 기준선, 앵커 행의 경계, 읽기 진행선의 트랙 | `--sf-outline-variant` |
| `--sf-contents-background-color` | 앵커 행과 펼쳐진 목록의 배경 | `--sf-surface-page` / `--sf-surface-popup` |
| `--sf-contents-indent` | 하위 항목 들여쓰기 | `--sf-space-1/2` |
| `--sf-contents-gap` | 링크 사이의 거리 | `0`(열), `--sf-space-1/2`(눈금), `--sf-space-1/4`(앵커) |
| `--sf-contents-inset-block-start` | 고정 열, 눈금, 앵커 행의 상단 위치 | `--sf-space-1` |
| `--sf-contents-z-index` | 페이지 위의 앵커 행과 열린 목록의 쌓임 순서 | `--sf-z-index-5` |

## 접근성

- 요소는 `label`를 이름으로 하는 `<nav>` 탐색 랜드마크를 만듭니다. 다른 `<nav>`로 감싸지 마세요.
- `Tab`으로 각 링크를 차례대로 방문합니다. 현재 섹션 링크에는 `aria-current="location"`가 있습니다.
- 접힌 행 버튼 이름은 ‘목차 제목: 섹션’이며 `aria-expanded`를 알립니다. `Enter` 또는 `스페이스`으로 열고 `Escape`로 닫으면 포커스가 버튼으로 돌아갑니다. 바깥 클릭이나 섹션 선택으로도 닫힙니다.
- 눈금 형태에서는 호버 또는 포커스 전까지 이름을 숨기지만 접근 가능한 링크 이름으로는 유지합니다.
- 읽기 진행선은 장식이므로 보조 기술에서 숨깁니다.
- 섹션으로 이동한 뒤 포커스도 함께 이동해 `Tab`으로 해당 섹션 내용부터 탐색을 이어갑니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `layout` | 문자열 | `auto` | `auto`, `column`, `sheet`, `rail`, `bar` | 목차 배치입니다. column은 현재 섹션을 표시하는 세로 목록입니다. sheet는 현재 섹션과 읽기 진행률을 표시하는 버튼으로 목록을 엽니다. rail은 가장자리 눈금으로, 호버·포커스 또는 호버가 없는 환경의 터치로 이름을 표시합니다. bar는 고정 앵커 탭 행이며 넘치는 항목은 ‘더 보기(n)’에 들어갑니다. auto는 분기점 이상에서 column, 미만에서 sheet를 사용합니다. 미디어 쿼리로 적용되어 스크립트 없이도 초기 표시가 올바릅니다. md(44rem) 미만에서는 sheet 목록이 하단 패널로 열립니다. 휴대전화에서 한 번만 표시할 목차는 글 앞에 sticky=’false’인 column을 놓습니다. 기존 compact 값은 2027-01-01까지 sheet로 처리합니다. 밀도는 SF.deprecations에 지정하세요. |
| `collapse` | 문자열 | `lg` | `sm`, `md`, `lg`, `xl` | auto 배치에서 열을 접는 Framework 분기점입니다. sm 32rem, md 44rem, lg 60rem, xl 72rem 중 하나이며 그보다 좁으면 열이 접힙니다. |
| `target` | 문자열 | 비어 있음 | — | `items`가 없을 때 제목을 수집할 블록의 CSS 선택자입니다. 비어 있으면 페이지의 `main`, 없으면 `body`를 사용합니다. 제목에 `id`가 없으면 생성합니다. |
| `levels` | 문자열 | `2-3` | — | 수집할 제목 단계입니다. 단일 단계(`2`) 또는 범위(`2-3`)를 지정합니다. 하위 단계는 들여씁니다. |
| `size` | 문자열 | `1/2` | `1/2`, `1` | sheet 텍스트와 컨트롤의 크기 단계입니다. |
| `sticky` | 예/아니요 | 예 | — | 모든 배치를 스크롤 중에도 볼 수 있도록 --sf-contents-inset-block-start 아래에 position: sticky로 고정합니다. 열, 눈금, 앵커 행, 목록 버튼에 적용합니다. 버튼은 페이지 배경색을 사용해 아래 콘텐츠가 비치지 않습니다. |
| `line` | 문자열 | `own` | `own`, `edge`, `none` | 열과 앵커 행의 기준선입니다. own(기본값)은 자체 1px 선을 그립니다. edge는 부모의 구분선을 사용하며 현재 섹션을 나타내는 2px 막대를 시작 가장자리(앵커 행은 아래)에 겹칩니다. 부모의 안쪽 그림자나 테두리에 붙도록 첫 자식으로 배치합니다. none은 선과 막대를 없애고 글자색과 굵기로 현재 섹션을 구분합니다. 텍스트와 선 사이의 간격은 --sf-contents-inset-inline입니다. |
| `expand` | 문자열 | `all` | `all`, `current` | 열 및 sheet 목록에서 보이는 하위 항목입니다. all(기본값)은 모든 단계를 펼칩니다. current는 현재 최상위 섹션과 그 하위 항목만 펼치고 나머지는 최상위 항목만 남깁니다. 긴 문서에 적합합니다. 눈금과 앵커 행은 모든 항목을 표시합니다. |
| `overflow` | 문자열 | `more` | `more`, `scroll` | bar 배치가 넘치는 섹션을 처리하는 방식입니다. more(기본값)는 기존 순서대로 끝의 ‘더 보기(n)’에 넣습니다. sf-tabs처럼 현재 섹션은 항상 행에 남습니다. scroll은 스크롤 표시줄 없는 가로 스크롤을 사용합니다. |
| `hash` | 문자열 | `choose` | `choose`, `scroll`, `false` | 주소에 현재 섹션을 기록하는 시점입니다. history.replaceState로 방문 기록을 늘리지 않습니다. choose(기본값)는 선택할 때 #id를 기록하고, scroll은 스크롤로 이동할 때도 기록합니다. false는 주소를 변경하지 않습니다. true 및 빈 속성은 choose와 같습니다. |
| `label` | 문자열 | — | — | 목록 제목이자 탐색 영역의 접근 가능한 이름입니다. 생략하면 페이지 언어로 ‘이 페이지에서’를 표시합니다(영어: On this page). |
| `heading-level` | 정수 | `2` | 2~6 | 열에 표시하는 목록 제목의 단계(role heading, aria-level)입니다. 모든 배치에서 이 제목이 탐색 영역의 이름이 됩니다. |
| `items` | 목록 | `[]` | 예: `[{"id":"intro","text":"소개","level":2},{"id":"cdn","text":"이후 CDN","level":3,"count":2,"status":"error"}]` | 서버가 제공하는 섹션 목록 [{id, text, level?, count?, status?}]입니다. 이 경우 제목을 수집하지 않고 해당 id의 요소를 추적합니다. level은 제목 단계(기본 2)입니다. 양수 count와 status(error, warning, success)는 항목 텍스트 크기의 배지(sf-badge line=’text’)와 접근 가능한 이름을 만듭니다(예: ‘연락처: 오류 2개’). 오류가 있는 섹션으로 이동하면 첫 번째 잘못된 필드에 포커스를 둡니다. 내부 링크에는 data-count와 data-status를 사용합니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `refresh()` | 객체 | 목차를 표시한 뒤 페이지 내용이 바뀌었을 때 블록의 제목을 다시 수집합니다. |
| `toggle()` | 객체 | sheet 목록이 닫혀 있으면 열고 열려 있으면 닫습니다. 다른 배치에서는 기존 호환 이름인 not-compact를 이유로 거부합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-contents-change` | `{ id: any, previous: any }` | 스크롤이나 선택으로 현재 섹션이 바뀌면 `sf-contents-change`로 알립니다. 처음 섹션을 결정할 때는 보내지 않습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-contents>`, 계약 `smart.contents` 버전 `1.9.0` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 탐색 랜드마크로 읽습니다. 컴포넌트가 이름을 지정합니다. `Tab`은 링크를 차례로 이동하고 `Enter`는 선택한 섹션으로 스크롤한 뒤 포커스를 줍니다. 목록 버튼에서 Enter 또는 스페이스바로 열고 Escape로 닫으면 버튼에 포커스가 돌아옵니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/contents` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-contents` |

## 함께 보기

- [이전·다음 페이지 이동](/ko/smart/navigation/pager/) — 인접 페이지로 이동
- [메뉴](/ko/smart/navigation/menu/) — 사이트 섹션 탐색
- [탭](/ko/smart/navigation/tabs/) — 앵커 대신 같은 위치에 패널 표시
