---
title: "태그"
description: "분류, 선택한 값, 필터 또는 상태를 작은 레이블로 표시합니다."
profile: reference
---

# 태그

:badge[sf-tag]{variant=outline scheme=on-surface size=1/2} :badge[1.10.0]{variant=outline scheme=on-surface size=1/2}

태그는 분류, 선택한 값, 필터 또는 상태를 간결하게 표시합니다. 기본은 텍스트 레이블이며 선택할 수 있는 태그만 버튼으로 만듭니다. 제거할 수 있는 값에는 별도의 제거 버튼을 넣으세요. 다른 요소의 모서리에 숫자나 상태를 표시하려면 [배지](/ko/components/feedback/badges/)를 사용합니다.

## 예제

:::example {id="components/tags/overview" label="섹션 태그"}
:::

## 마크업

기본 마크업은 블록 `sf-tag`, 콘텐츠(`sf-tag--default`) 및 크기(`sf-tag--size-1`) 클래스가 있는 요소에 레이블 `<span class="sf-tag-container">`를 넣습니다.

- 배치는 `inline-flex flex-row flex-nowrap items-center` 유틸리티로 지정합니다.
- 정적인 태그에는 역할과 Tab 정지점을 추가하지 않은 `<div>` 또는 `<span>`를 사용합니다.
- 선택할 수 있는 필터에는 `sf-tag--interactive` 및 `aria-pressed`이 있는 HTML `<button type="button">`을 사용합니다.
- 제거할 수 있는 값은 `sf-tag--removable`을 지정한 정적 태그 안에 제거 버튼 하나를 넣습니다. 같은 태그에서 선택과 제거를 함께 제공하지 마세요.
- 레이블이 이미 의미를 전달하면 아이콘, 색상 표시, 아바타 및 체크 표시를 `aria-hidden="true"`로 보조 기술에서 숨기세요.
- 자체 JavaScript는 없습니다. 선택과 제거는 애플리케이션이 처리합니다.

## 변형

### 콘텐츠

`sf-tag--default`, `sf-tag--checkbox`, `sf-tag--icon` • [참조](#클래스)

콘텐츠 수정자는 레이블 앞에 표시할 요소를 정합니다. `sf-tag--default`은 텍스트만, `sf-tag--checkbox`는 선택 가능한 필터로 선택할 때만 체크 표시 `sf-tag-check`이 나타납니다. `sf-tag--icon`는 아이콘 `sf-icon`, `sf-tag--color`은 배경 유틸리티로 색상을 지정하는 표시 `sf-tag-color-icon`, `sf-tag--avatar`은 크기 `1/4`의 아바타입니다.

:::example {id="components/tags/types" label="태그 콘텐츠"}
:::

### 상태

`sf-tag--info`, `sf-tag--success`, `sf-tag--warning`, `sf-tag--error` • [참조](#클래스)

`sf-tag--info`, `sf-tag--success`, `sf-tag--warning`, `sf-tag--error`는 태그에 상태 색상을 적용하고 레이블 앞의 점 [`sf-dot`](/ko/components/feedback/dot/)에도 같은 색상을 사용합니다. 중립 상태는 `sf-tag--default`입니다. 색상만으로 의미를 전달하지 말고 레이블에 상태를 적으세요.

태그는 사용자가 선택, 추가 또는 제거할 수 있는 값입니다. 눌러도 바뀌지 않고 상태만 전달하는 경우에는 옅은 배경의 [상태 레이블](/ko/components/feedback/badges/)을 사용하세요.

:::example {id="components/tags/statuses" label="태그 상태"}
:::

### 보기

`sf-tag--appearance-outline`, `sf-tag--appearance-ghost` • [참조](#클래스)

스타일은 독립된 속성입니다. 기본 태그는 중립색 배경을 사용합니다. `sf-tag--appearance-outline`은 유색 배경이나 사진 위에서 [중립 색상 체계](/ko/guide/colour/palettes/)의 옅은 배경과 한 단계 더 진한 외곽선을 사용합니다. `sf-tag--appearance-ghost`은 투명하며 선택 가능한 태그는 호버 시 배경이 나타납니다. 이 스타일은 중립 태그(`default`, `icon`, `color`, `avatar`, `checkbox`)에 적용하고 상태 태그는 원래 색상을 유지합니다. `outline` 외곽선은 안쪽 그림자이므로 태그 높이가 달라지지 않습니다.

:::example {id="components/tags/appearance" label="태그 스타일"}
:::

### 크기

`1/3`, `1/2`, `1`, `2` 및 `3` 크기가 텍스트와 여백을 함께 조정합니다. 모서리 반경은 모든 크기에서 컨트롤 반경 `--sf-radius--ui`을 사용합니다. 필드 밖에서는 같은 크기 버튼과 높이(28, 32, 40, 48, 56px)가 일치하므로 나란히 배치할 때 같은 크기를 선택하세요. 필드 안에서는 해당 필드의 줄 높이를 따릅니다. 태그 그룹의 가로·세로 간격은 4px(`gap-1/4`)입니다.

:::example {id="components/tags/sizes" label="태그 크기"}
:::

### 높이

`sf-tag--height-low`, `sf-tag--height-high`, `sf-tag--height-highest` • [참조](#클래스)

높이는 버튼과 마찬가지로 위아래 여백만 바꿉니다. `sf-tag--height-low`은 기본보다 낮고, 클래스가 없으면 기본 높이이며 `sf-tag--height-high`와 `sf-tag--height-highest`은 더 높습니다. 글자 크기와 모서리 반경은 유지됩니다.

:::example {id="components/tags/spacing" label="태그 높이"}
:::

### 링크 및 색상 점

`sf-tag--link`, `sf-tag-color-icon--hue` • [참조](#클래스)

페이지로 이동하는 태그에는 `sf-tag--link` 클래스의 링크 `<a>`을 사용하세요. 체크 및 닫기 기호는 없으며 호버하면 레이블에 밑줄이 표시됩니다. 데이터의 색상은 레이블 앞의 점으로 나타내고 태그 자체는 중립색으로 유지합니다. `<span class="sf-tag-color-icon sf-tag-color-icon--hue sf-hue-teal">`은 두 테마 모두 해당 팔레트의 선명한 색을 사용합니다. 점의 크기는 태그 크기 1/3에서 6px, 1/2에서 8px, 1과 2에서 12px, 3에서 16px입니다.

:::example {id="components/tags/link-and-dot" label="링크 태그와 색상 점이 있는 태그"}
:::

### 카운터 및 제거

`sf-tag--removable` • [참조](#클래스)

레이블 뒤의 `sf-tag-count`은 작업 수와 같은 보조 숫자를 표시합니다. `sf-tag--removable`는 제거 버튼을 넣을 공간을 만듭니다. 크기 `1/3`의 [닫기 버튼](/ko/components/actions/close/)을 넣고 접근 가능한 이름에 제거할 값을 포함하세요.

:::example {id="components/tags/actions" label="카운터 태그와 제거 가능한 태그"}
:::

### 줄 안에 배치

`sf-tag--inline`, `sf-tag--line-1/2` • [참조](#클래스)

`sf-tag--inline`은 태그를 텍스트, 표 셀, 드롭다운 필드 등 다른 요소의 줄에 맞춥니다. 위아래 여백이 사라지고 제거 버튼 높이가 줄 높이와 같아집니다. 본문에서는 보통 주변 텍스트보다 한 단계 작은 태그를 사용합니다. 줄 높이는 `sf-tag--line-1/2`, `--line-1`, `--line-2` 또는 요소의 `--sf-tag--line` 변수로 지정하세요. `sf-tag--height-low`을 함께 적용하면 해당 크기의 조밀한 레이블이 됩니다. 드롭다운 필드의 선택값이 이 방식을 사용합니다.

:::example {id="components/tags/inline" label="본문 안의 태그"}
:::

### 긴 텍스트

태그 너비는 20rem과 컨테이너 너비를 넘지 않습니다. 긴 레이블은 말줄임표로 표시되어 가로 스크롤이 생기지 않으며 인접 태그를 위해 태그 자체가 축소되지는 않습니다. 그룹의 줄바꿈과 간격은 컨테이너 유틸리티로 지정하세요.

:::example {id="components/tags/wrapping" label="긴 텍스트"}
:::

## 상태

선택할 수 있는 태그는 호버와 누름 상태를 자동으로 표시합니다.

### 선택됨

`active` 클래스와 `aria-pressed="true"`를 함께 사용해 선택한 필터를 표시합니다. 레이블 앞에 `sf-icon sf-tag-icon sf-tag-check` 체크 아이콘이 나타납니다. 선택 전에는 체크 표시나 그 공간이 없습니다. 선택 상태는 `aria-pressed`가 보조 기술에 전달합니다.

:::example {id="components/tags/state-active" label="선택됨"}
:::

### 비활성

`disabled`은 태그를 회색 배경과 흐린 텍스트로 표시합니다. 필터 버튼의 포커스 및 실행을 막으려면 HTML 기본 속성 `disabled`도 지정하세요.

:::example {id="components/tags/state-disabled" label="비활성 태그"}
:::

### 포커스

Tab 키로 탐색하면 선택 가능한 태그와 제거 버튼에 `:focus-visible`에 따른 포커스 링이 표시되며 고대비 모드에서도 보입니다. 예제의 `focus-visible` 클래스는 CSS에서 `:focus-visible`과 동일하게 처리됩니다.

:::example {id="components/tags/state-focus" label="포커스를 받은 태그"}
:::

## 접근성

- 정적 태그에는 역할이나 Tab 정지점을 지정하지 않습니다.
- 선택 가능한 필터는 `aria-pressed`를 지정한 `<button>`입니다. 필터 그룹을 `role="group"`와 공통 이름이 있는 요소로 감싸세요.
- 제거 버튼에는 ‘중요 태그 제거’처럼 대상을 명시하세요. 제거한 뒤에는 인접 태그나 입력 필드로 포커스를 옮깁니다.
- 색상 외에도 레이블의 텍스트로 상태를 설명하세요.
- 레이블 앞 표시와 제거 버튼은 논리적 방향을 따라 오른쪽에서 왼쪽으로 쓰면 위치가 반전됩니다.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-tag` |
| 구성 요소 | `sf-tag-action`, `sf-tag-check`, `sf-tag-color-icon`, `sf-tag-color-icon--hue`, `sf-tag-container`, `sf-tag-count` |
| 수정자 | `sf-tag--appearance-ghost`, `sf-tag--appearance-outline`, `sf-tag--appearance-surface`, `sf-tag--avatar`, `sf-tag--checkbox`, `sf-tag--color`, `sf-tag--default`, `sf-tag--error`, `sf-tag--icon`, `sf-tag--info`, `sf-tag--inline`, `sf-tag--interactive`, `sf-tag--line-1`, `sf-tag--line-1/2`, `sf-tag--line-2`, `sf-tag--link`, `sf-tag--removable`, `sf-tag--success`, `sf-tag--warning` |
| 크기 | `sf-tag--size-1`, `sf-tag--size-1/2`, `sf-tag--size-1/3`, `sf-tag--size-2`, `sf-tag--size-3` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-tag`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-tag-background-color` | 기본 태그 배경색입니다. 호버, 누름, 선택 및 비활성 상태에는 별도 색상이 적용됩니다. | `var(--sf-surface-container)`. 스타일과 상태에 따라 다릅니다. |
| `--sf-tag-color` | 기본 레이블과 카운터의 색상입니다. 비활성 상태에는 별도 색상을 사용합니다. | `var(--sf-on-surface)`. 상태에 따라 다릅니다. |
| `--sf-tag-radius` | 모서리 반경 | `var(--sf-radius--ui)` |
| `--sf-tag-padding-inline` | 콘텐츠의 인라인 시작 및 끝 여백입니다. 줄 안에서는 상위 요소의 여백을 유지합니다. | `var(--sf-ui-1--space-x)`. 크기에 따라 다릅니다. |
| `--sf-tag-padding-block` | 콘텐츠 위아래 여백입니다. 줄 안에서는 상위 요소의 여백을 유지합니다. | `var(--sf-ui-1--space-y-tightness-default)`. 크기와 spacing에 따라 다릅니다. |
| `--sf-tag-gap` | 태그 구성 요소 사이 간격입니다. 각 크기는 0으로 지정하며 레이블 자체의 여백이 간격을 결정합니다. | `0`. 크기에 따라 다릅니다. |

```css
.sf-tag {
  --sf-tag-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-tag`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-tag--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`의 값은 `var(--sf-tag-background-color, var(--sf-surface-container))`입니다. | `background-color` |
| `--sf-tag--block` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag.sf-tag--size-1/3`의 값은 `var(--sf-tag-padding-block, var(--sf-ui-1/3--space-y-tightness-default))`입니다. | `padding-top`, `padding-bottom`, `--sf-tag--picture-pad` |
| `--sf-tag--box-shadow` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag:is(.sf-tag--appearance-outline, .sf-tag--appearance-surface):is(.sf-tag--color, .sf-tag--icon, .sf-tag--default, .sf-tag--avatar, .sf-tag--checkbox)`의 값은 `inset 0 0 0 var(--sf-px) var(--sf-surface-state-select)`입니다. | `box-shadow` |
| `--sf-tag--close-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag.sf-tag--size-1/3`의 값은 `var(--sf-micro--cross-1/3)`입니다. | `--sf-close-icon--height`, `--sf-close-icon--width` |
| `--sf-tag--dot` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag.sf-tag--size-1/3`의 값은 `var(--sf-micro--point-1/3)`입니다. | `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width` |
| `--sf-tag--edge` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag.sf-tag--size-1/3`의 값은 `var(--sf-a8)`입니다. | `--sf-tag--inline-start`, `--sf-tag--inline-end` |
| `--sf-tag--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag.sf-tag--size-1/3`의 값은 `var(--sf-text-size-1/3)`입니다. | `font-size` |
| `--sf-tag--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag.sf-tag--size-1/3`의 값은 `var(--sf-tag-gap, 0)`입니다. | `gap` |
| `--sf-tag--inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag.sf-tag--size-1/3`의 값은 `var(--sf-tag-padding-inline, var(--sf-tag--edge))`입니다. | `padding-inline-end` |
| `--sf-tag--inline-line` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag.sf-tag--inline.sf-tag--inline`의 값은 `var(--sf-tag--line)`입니다. | `line-height` |
| `--sf-tag--inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag.sf-tag--size-1/3`의 값은 `var(--sf-tag-padding-inline, var(--sf-tag--edge))`입니다. | `padding-inline-start` |
| `--sf-tag--label-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag.sf-tag--inline.sf-tag--inline`의 값은 `0`입니다. | `padding-inline-end` |
| `--sf-tag--label-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag.sf-tag--inline.sf-tag--inline`의 값은 `0`입니다. | `padding-inline-start` |
| `--sf-tag--line` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag.sf-tag--line-1/2`의 값은 `var(--sf-text-height-1/2)`입니다. | `--sf-tag--picture`, `line-height`, `--sf-tag--inline-line`, `min-height`, `min-block-size`, `height`, `block-size`, `width`, `inline-size`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height` |
| `--sf-tag--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag.sf-tag--size-1/3`의 값은 `var(--sf-text-height-1/3)`입니다. | `--sf-tag--picture`, `line-height`, `min-height`, `min-block-size`, `height`, `block-size`, `width`, `inline-size`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height` |
| `--sf-tag--padding-bottom` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`의 값은 `var(--sf-ui-1--space-y-tightness-default)`입니다. | `padding-bottom` |
| `--sf-tag--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3)`의 값은 `var(--sf-ui-1--space-x)`입니다. | `padding-inline-end` |
| `--sf-tag--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3)`의 값은 `var(--sf-ui-1--space-x)`입니다. | `padding-inline-start`, `--sf-tag-container--padding-inline-start` |
| `--sf-tag--padding-top` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`의 값은 `var(--sf-ui-1--space-y-tightness-default)`입니다. | `padding-top`, `--sf-tag--picture-pad` |
| `--sf-tag--picture` | `calc(var(--sf-tag--line-height) + 2 * var(--sf-tag--picture-pad) - 2 * var(--sf-space-1/4))` | `--sf-tag--picture`, `--sf-tag--picture-pull`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--line-height`, `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-tag--picture-pad` | `var(--sf-tag--block, var(--sf-tag-padding-block, var(--sf-tag--padding-top)))` | `--sf-tag--picture`, `--sf-tag--picture-pull` |
| `--sf-tag--picture-pull` | `calc(var(--sf-space-1/4) - var(--sf-tag--picture-pad))` | `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-tag-color-icon--border-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag.sf-tag--color .sf-tag-color-icon`의 값은 `var(--sf-radius-circle)`입니다. | `border-radius` |
| `--sf-tag-color-icon--height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-color-icon`의 값은 `var(--sf-text-height-1)`입니다. | `height` |
| `--sf-tag-color-icon--opacity` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag.sf-tag--color.disabled .sf-tag-color-icon`의 값은 `var(--sf-opacity-30)`입니다. | `opacity` |
| `--sf-tag-color-icon--width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-color-icon`의 값은 `var(--sf-text-height-1)`입니다. | `width`, `margin-inline-start` |
| `--sf-tag-container--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag .sf-tag-container`의 값은 `transparent`입니다. | `background-color` |
| `--sf-tag-container--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag.sf-tag--color .sf-tag-container`의 값은 `var(--sf-tag-color, var(--sf-on-surface))`입니다. | `color` |
| `--sf-tag-container--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-tag-container--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`의 값은 `var(--sf-text-size-1)`입니다. | `font-size` |
| `--sf-tag-container--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-tag-container--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`의 값은 `var(--sf-text-height-1)`입니다. | `line-height` |
| `--sf-tag-container--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`의 값은 `var(--sf-ui-1--space-x)`입니다. | `padding-inline-end` |
| `--sf-tag-container--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`의 값은 `var(--sf-ui-1--space-x)`입니다. | `padding-inline-start` |
| `--sf-tag-count--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag.sf-tag--default .sf-tag-count`의 값은 `transparent`입니다. | `background-color` |
| `--sf-tag-count--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag.sf-tag--default .sf-tag-count`의 값은 `var(--sf-tag-color, var(--sf-on-surface))`입니다. | `color` |
| `--sf-tag-count--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-tag-count--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`의 값은 `var(--sf-text-size-1)`입니다. | `font-size` |
| `--sf-tag-count--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-tag-count--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`의 값은 `var(--sf-text-height-1)`입니다. | `line-height` |
| `--sf-tag-count--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-count`의 값은 `var(--sf-space-1/3)`입니다. | `padding-inline-end` |

## 관련 문서

- [배지](/ko/components/feedback/badges/)
- [아바타](/ko/components/content/avatars/)
- [태그 Smart 컴포넌트](/ko/smart/content/tags/)
