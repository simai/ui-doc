---
title: "아코디언"
description: "제목 아래에 있는 섹션 콘텐츠를 펼치거나 접습니다."
profile: reference
---

# 아코디언

:badge[sf-accordion]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

아코디언은 제목을 기준으로 콘텐츠를 펼치거나 접습니다. FAQ, 세부 정보, 설정처럼 서로 독립적인 섹션이 많을 때 문서 구조를 유지하면서 페이지 길이를 줄일 수 있습니다.

## 예제

:::example {id="components/accordion/overview" label="두 섹션으로 구성한 아코디언"}
:::

## 마크업

기본 구조는 `article.sf-accordion` 안에 제목 `sf-accordion-heading`와 패널 `sf-accordion-content`을 두고, 제목 안의 버튼 `sf-accordion-trigger`에 레이블 `sf-accordion-title`와 아이콘 `sf-icon`를 넣는 것입니다.

- 페이지 계층에 맞는 실제 HTML 제목 `<h2>`~`<h6>`를 사용하세요. CSS가 기본 여백과 글꼴 스타일을 재설정합니다.
- 버튼은 `aria-expanded`가 지정된 HTML `<button type="button">`입니다. 스크립트는 버튼에 `id`과 `aria-controls`를, `role="region"`가 있는 패널에 `aria-labelledby`을 지정해 둘을 연결합니다.
- 닫힌 패널에는 `hidden` 속성과 `hidden` 클래스를 지정하고 열린 패널에서는 제거합니다. 초기 상태는 마크업에서 설정하고 이후에는 스크립트가 관리합니다.
- 스크립트가 `sf-icon` 아이콘에 `chevron_right`를 채웁니다. 더하기 기호 스타일에서는 상태에 따라 `add` 또는 `remove`를 사용합니다.
- 스크립트는 페이지를 로드할 때와 이후에 아코디언이 삽입될 때 초기화합니다.

## 변형

### 표면

`sf-accordion--outline`, `sf-accordion--flush` • [참조](#클래스)

수정자가 없으면 아코디언은 배경이 있는 독립적인 카드입니다. 기존 표면 위에 배치할 때는 `sf-accordion--outline`으로 투명한 배경과 외곽선을 사용할 수 있습니다. 공통 컨테이너 안의 조밀한 목록에는 배경과 둥근 모서리를 없애고 아래쪽 구분선만 남기는 `sf-accordion--flush`가 적합합니다.

:::example {id="components/accordion/appearance" label="아코디언 표면"}
:::

### 크기

`sf-accordion--size-1/3`, `sf-accordion--size-1/2`, `sf-accordion--size-1` • [참조](#클래스)

크기 클래스가 없으면 본문 페이지에 맞춰 제목 여백이 넉넉합니다. 속성 패널이나 사이드바처럼 조밀한 화면에서는 각 `.sf-accordion`에 `sf-accordion--size-1/3`, `sf-accordion--size-1/2`, `sf-accordion--size-1`, `sf-accordion--size-2` 또는 `sf-accordion--size-3` 크기를 지정하세요.

- 제목 높이가 인접한 같은 크기의 필드나 버튼과 일치합니다. 긴 제목이 여러 줄로 표시될 때만 높이가 늘어납니다.
- 제목은 해당 크기의 글자 크기와 줄 높이를 사용하며 꺾쇠 아이콘의 높이는 한 줄과 같습니다.
- 제목의 좌우 안쪽 여백은 크기별 여백을 따르며 본문은 제목과 같은 위치에서 시작합니다.

크기는 상속되지 않습니다. 크기 클래스가 없는 중첩 아코디언은 기본 크기를 유지합니다. 크기 클래스가 여백을 설정하므로 사용자 지정 여백 변수는 그 뒤에 지정하세요.

:::example {id="components/accordion/sizes" label="아코디언 크기"}
:::

### 아이콘

`sf-accordion--plus-minus` • [참조](#클래스)

헤더 끝의 꺾쇠는 닫았을 때 아래, 열었을 때 위를 향합니다. 오른쪽 방향은 트리에 사용합니다. 제목 앞 아이콘에는 `sf-accordion-lead` 클래스를 지정하며 이 아이콘은 회전하지 않습니다. 꺾쇠 앞에는 `sf-accordion-summary`로 ‘2개 선택됨’이나 ‘택배’ 같은 짧은 요약을 보조 색상으로 표시할 수 있습니다. 꺾쇠는 메뉴, 계층 및 연속 단계에 적합합니다. 질문이나 세부 내용을 표시하고 숨길 때는 `sf-accordion--plus-minus`을 사용하면 닫힌 상태에서 더하기, 열린 상태에서 빼기 기호가 표시됩니다.

:::example {id="components/accordion/icon" label="꺾쇠 및 더하기·빼기"}
:::

### 한 섹션만 열기

기본적으로 각 섹션은 독립적으로 열립니다. `data-mode="single"`를 지정한 `.sf-accordion-group` 컨테이너에서는 다음 섹션을 열면 기존 섹션이 닫힙니다. 각 아코디언은 컨테이너의 직계 자식이어야 합니다.

:::example {id="components/accordion/single" label="한 섹션만 열기"}
:::

### 섹션 안의 아코디언

콘텐츠 안에 중첩한 아코디언은 지정한 스타일에 관계없이 배경, 테두리, 자체 좌우 여백 없이 선으로만 표시됩니다. 제목과 텍스트는 바깥 섹션 본문의 시작점에 맞춰집니다. 한 단계까지만 중첩하고 더 깊은 계층에는 [트리](/ko/components/navigation/tree/)를 사용하세요. 예제의 바깥 섹션에는 제목 앞 아이콘과 헤더 끝 요약이 있습니다.

:::example {id="components/accordion/nested" label="중첩 아코디언, 아이콘 및 요약이 있는 섹션"}
:::

### 단일 섹션

`sf-accordion--static` • [참조](#클래스)

`.sf-accordion-group` 안에 `.sf-accordion`이 하나뿐이거나 `sf-accordion--single` 클래스가 적용된 섹션이면 콘텐츠를 항상 표시합니다. 제목은 일반 제목이며 버튼 대신 `data-sf-accordion-static` 속성이 있는 `span.sf-accordion-trigger`를 사용하고 루트에는 `sf-accordion--static`을 지정합니다. 화살표, 호버 및 `Tab` 정지점은 없지만 제목 아래의 선과 크기별 헤더 높이는 유지됩니다. 두 번째 섹션을 추가하면 버튼이 돌아오며 기존 섹션은 열린 상태를 유지합니다. 다시 하나만 남으면 일반 섹션으로 바뀝니다. 나중에 항목이 추가될 목록처럼 섹션 하나도 접을 수 있어야 한다면 그룹에 `data-single-section="toggle"`을 지정하세요.

:::example {id="components/accordion/single-section" label="단일 섹션"}
:::

## 상태

제목은 호버 및 누름 상태를 자동으로 표시합니다.

### 열림

열린 섹션은 버튼에 `aria-expanded="true"`이 있고 패널에는 `hidden`가 없습니다. 스크립트가 아코디언에 `active` 클래스를 추가해 꺾쇠를 회전시키고 제목과 패널 사이에 구분선을 표시합니다.

:::example {id="components/accordion/state-open" label="닫힌 섹션과 열린 섹션"}
:::

### 포커스

Tab 키로 이동하면 제목 안쪽에 포커스 링이 표시되어 패널 경계에서 잘리지 않습니다. 패널 전체가 강조되지는 않습니다. 예제의 `focus-visible` 클래스는 CSS에서 `:focus-visible`와 동일하게 처리됩니다.

:::example {id="components/accordion/state-focus" label="포커스를 받은 아코디언 제목"}
:::

## 접근성

- 제목 안의 버튼이 역할, 이름 및 `aria-expanded` 상태를 제공합니다. Enter나 스페이스 키로 섹션을 전환합니다.
- 제목 레이블은 섹션 내용을 짧게 설명해야 합니다.
- 섹션 수가 적을 때만 패널에 `role="region"`을 지정하세요. 이러한 패널은 각각 페이지의 랜드마크가 됩니다.
- 각 제목은 별도의 Tab 정지점입니다. 방향키로 섹션을 전환하지 않습니다.
- 오른쪽에서 왼쪽으로 쓰면 꺾쇠가 반전됩니다. 동작 줄이기가 설정된 경우 아이콘 회전 애니메이션이 생략됩니다. 고대비 모드의 포커스 링은 텍스트 색상을 사용합니다.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-accordion` |
| 구성 요소 | `sf-accordion-content`, `sf-accordion-group`, `sf-accordion-heading`, `sf-accordion-lead`, `sf-accordion-summary`, `sf-accordion-title`, `sf-accordion-trigger` |
| 수정자 | `sf-accordion--flush`, `sf-accordion--legacy`, `sf-accordion--outline`, `sf-accordion--plus-minus`, `sf-accordion--single`, `sf-accordion--static` |
| 크기 | `sf-accordion--size-1`, `sf-accordion--size-1/2`, `sf-accordion--size-1/3`, `sf-accordion--size-2`, `sf-accordion--size-3` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-accordion`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-accordion-background-color` | 기본 섹션 배경색입니다. outline과 flush에는 기본 배경이 없으며 호버와 누름 상태는 각각의 배경색을 사용합니다. | `var(--sf-surface-container)`. 스타일에 따라 다릅니다. |
| `--sf-accordion-border-color` | outline 테두리와 flush 섹션 아래 구분선의 색상 | `var(--sf-outline-variant)`. 스타일에 따라 다릅니다. |
| `--sf-accordion-border-width` | 테두리, 섹션 아래 구분선 및 열린 섹션 헤더 아래 구분선의 두께 | `var(--sf-px)`. 스타일에 따라 다릅니다. |
| `--sf-accordion-radius` | 섹션 모서리 반경입니다. flush 스타일은 직각을 유지합니다. | `var(--sf-radius--surface)`. 스타일에 따라 다릅니다. |
| `--sf-accordion-title-color` | 헤더 안 섹션 제목의 색상 | `var(--sf-on-surface)` |
| `--sf-accordion-content-color` | 섹션 본문 색상 | `var(--sf-on-surface)` |
| `--sf-accordion-icon-color` | 상태 표시(꺾쇠 또는 더하기·빼기)와 제목 앞 아이콘 색상입니다. 비활성 섹션에는 별도 색상이 적용됩니다. | `var(--sf-on-surface-icon)` |
| `--sf-accordion-divider-color` | 열린 섹션 또는 유일한 섹션의 헤더 아래 구분선 색상 | `var(--sf-outline-variant)` |

```css
.sf-accordion {
  --sf-accordion-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-accordion`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-accordion--background-color` | `var(--sf-accordion-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-accordion--border-color` | `var(--sf-accordion-border-color, var(--sf-outline-variant))` | `border`, `border-bottom`, `border-block-end` |
| `--sf-accordion--border-width` | `var(--sf-accordion-border-width, var(--sf-px))` | `--sf-accordion--frame-block`, `border`, `border-bottom`, `border-block-end`, `height` |
| `--sf-accordion--content-padding` | `var(--sf-accordion--trigger-padding-inline)` | `padding`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-accordion--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition` |
| `--sf-accordion--easing` | `var(--sf-ease-move)` | `transition` |
| `--sf-accordion--frame-block` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-accordion.sf-accordion--outline`의 값은 `calc(var(--sf-accordion--border-width) * 2)`입니다. | `min-height`, `min-block-size`, `padding` |
| `--sf-accordion--icon-size` | `var(--sf-text-height-1)` | `font-size`, `height`, `width` |
| `--sf-accordion--radius` | `var(--sf-accordion-radius, var(--sf-radius--surface))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-accordion--text-height` | `var(--sf-text--height)` | `--sf-accordion--trigger-padding-block`, `line-height` |
| `--sf-accordion--text-size` | `var(--sf-text--size)` | `font-size` |
| `--sf-accordion--trigger-min-block-size` | `var(--sf-ui-3--control-height)` | `min-height`, `min-block-size` |
| `--sf-accordion--trigger-padding-block` | `max(calc(var(--sf-px) * 0), calc((var(--sf-ui-3--control-height) - var(--sf-accordion--text-height)) / 2))` | `padding` |
| `--sf-accordion--trigger-padding-inline` | `var(--sf-space-3)` | `--sf-accordion--content-padding`, `padding` |

## 관련 문서

- [콘텐츠 구분선](/ko/components/content/content-divider/)
