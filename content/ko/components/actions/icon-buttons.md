---
title: "아이콘 버튼"
description: "텍스트 레이블 없이 아이콘으로 나타내는 동작을 실행합니다."
profile: reference
---

# 아이콘 버튼

:badge[sf-icon-button]{variant=outline scheme=on-surface size=1/2} :badge[1.22.0]{variant=outline scheme=on-surface size=1/2}

아이콘 버튼은 편집, 삭제, 설정 열기 같은 동작을 화면에 텍스트 없이 표시합니다. 공간이 부족하고 아이콘의 의미가 널리 알려진 경우에 사용하세요. 아이콘만으로 동작을 명확히 알 수 없으면 텍스트가 있는 [버튼](/ko/components/actions/buttons/)을 사용하세요.

## 예제

:::example {id="components/icon-buttons/overview" label="아이콘 버튼"}
:::

## 마크업

위 예제는 기본 마크업입니다. HTML `<button type="button">`에 블록 `sf-icon-button`, 콘텐츠(`sf-icon-button--icon`), 스타일(`sf-icon-button--default`), 색상 체계(`sf-icon-button--primary`), 크기(`sf-icon-button--size-1`) 클래스를 지정하고 안에 아이콘 `<i class="sf-icon" aria-hidden="true">`을 넣으세요.

- `aria-label`은 버튼의 접근 가능한 이름을 제공하므로 반드시 지정하세요.
- 스타일 및 색상 체계의 색상은 `sf-icon-button--icon` 또는 `sf-icon-button--close` 콘텐츠 클래스와 함께 사용해야 적용됩니다.
- 아이콘은 버튼에 맞춰 크기가 조정됩니다. 아이콘 자체에 크기 클래스를 지정할 필요가 없습니다.

## 변형

버튼은 스타일, 색상 체계, 콘텐츠, 크기, 모서리 반경 및 세그먼트라는 독립된 속성을 가집니다. 각 속성에서 하나의 값을 선택하세요.

### 보기

`sf-icon-button--default`, `sf-icon-button--tonal`, `sf-icon-button--outline`, `sf-icon-button--ghost` • [참조](#클래스)

[버튼](/ko/components/actions/buttons/)처럼 스타일은 동작의 시각적 중요도를 표현합니다. `default`는 주요 동작에, `tonal`은 중요하지만 주요 동작은 아닌 경우에, `outline`는 보조 동작에 사용합니다. 가장 가벼운 `ghost`는 호버할 때만 배경이 나타납니다.

:::example {id="components/icon-buttons/variants" label="아이콘 버튼 스타일"}
:::

### 배경 없음

`sf-icon-button--plain` • [참조](#클래스)

비밀번호 표시나 입력 지우기, 제목 옆 툴팁, 코드 블록 복사처럼 다른 요소 안에서 동작을 제공할 때는 배경 없는 버튼을 사용하세요. 어떤 상태에서도 배경이 없으며 아이콘만 바뀝니다. 기본 상태는 흐린 색(`--sf-on-surface-variant`), 호버 상태는 일반 색(`--sf-on-surface`), 누르거나 켜진 상태는 기본 강조색과 채워진 아이콘(`--sf-primary`)입니다. 포커스 링과 클릭 영역은 같은 크기의 아이콘 버튼과 같습니다. 항상 중립 색상을 사용하므로 색상 체계 클래스는 적용되지 않습니다. 위험하거나 유색인 동작에는 `ghost` 또는 `outline`를 사용하세요. 패널과 도구 모음에는 배경이 있는 스타일을 권장합니다. Smart 컴포넌트에서는 `appearance="plain"`에 해당합니다.

:::example {id="components/icon-buttons/plain" label="배경 없는 버튼"}
:::

### 스위치

`sf-icon-button--toggle` • [참조](#클래스)

보기 전환, 패널 표시 여부, 즐겨찾기처럼 도구 모음에서 값을 켜고 끄는 버튼입니다. 아이콘은 양쪽 상태 모두 윤곽선을 유지하며 배경이 상태를 나타냅니다. 꺼진 버튼은 테두리와 배경 없이 `--sf-on-surface-icon` 색상 아이콘으로 표시되고 호버 시 표면 컨테이너 배경이 나타납니다. 켜진 버튼(`aria-pressed="true"` 또는 `sf-icon-button--pressed`)은 부드러운 `--sf-primary-container` 배경과 안쪽의 1px `--sf-primary` 테두리가 표시되므로 크기가 변하지 않습니다. 배경과 테두리로 상태를 구분하므로 색상을 구별하지 않아도 됩니다. 스타일은 중립색으로 고정되며 색상 체계나 상태 클래스가 영향을 주지 않습니다. Smart 컴포넌트에서는 [sf-button-icon](/ko/smart/actions/icon-buttons/)의 `appearance="toggle"`에 해당합니다.

:::example {id="components/icon-buttons/toggle" label="토글 버튼"}
:::

### 색상 체계

`sf-icon-button--primary`, `sf-icon-button--on-surface`, `sf-icon-button--on-surface-variant`, `sf-icon-button--danger` • [참조](#클래스)

`primary`은 강조색, `on-surface`는 중립색, `on-surface-variant`은 한 단계 더 차분한 중립색, `danger`는 삭제처럼 위험하거나 되돌릴 수 없는 동작에 사용합니다. 위험한 동작의 버튼은 확인 절차를 시작해야 합니다. [모달 대화상자](/ko/smart/overlays/modal/)에서 확인한 후 실제 동작을 실행하세요. 작업 중에는 `disabled` 대신 `loading` 클래스를 사용해 대화상자가 원래 버튼으로 포커스를 돌려줄 수 있게 합니다([비활성](#비활성) 참조).

:::example {id="components/icon-buttons/schemes" label="스타일과 색상 체계의 조합"}
:::

`on-surface-variant`은 `on-surface`와 같은 배경과 테두리를 사용하지만 아이콘은 `--sf-on-surface-variant` 색상이며 호버 시 `on-surface`로 진해집니다. `sf-icon-button--on-surface`와 함께 사용하세요. `default` 스타일에서는 어두운 배경에서 대비를 유지하기 위해 `on-surface`와 같은 아이콘 색상을 사용합니다.

| 위치 | 스타일과 색상 체계 |
|:---|:---|
| 편집기 패널, 도구 모음 | `ghost` + `on-surface` |
| 표 행, 페이지 헤더 | `ghost` + `on-surface-variant` |
| 입력 필드, 제목 옆 또는 코드 블록의 아이콘 | `plain` |
| 목록 헤더의 ‘추가’ | `default` + `primary` |
| 항목 삭제 | `ghost` 또는 `outline` + `danger`, 실행 전 확인 |

### 콘텐츠

`sf-icon-button--icon`, `sf-icon-button--close` • [참조](#클래스)

`sf-icon-button--icon`은 `sf-icon` 글꼴의 아이콘을 사용하는 버튼입니다. `sf-icon-button--close`은 `sf-close` 클래스의 [닫기 기호](/ko/components/actions/close/)를 사용하는 버튼으로, 기호가 색상 체계에 맞춰 표시됩니다.

:::example {id="components/icon-buttons/content" label="아이콘과 닫기 기호"}
:::

### 크기

`1/3`, `1/2`, `1`, `2` 및 `3`는 버튼 영역과 아이콘의 크기를 함께 조정합니다. 같은 줄에 있는 입력 필드 및 일반 버튼과 크기를 맞추세요.

:::example {id="components/icon-buttons/sizes" label="아이콘 버튼 크기"}
:::

### 모서리 반경

기본 모서리 반경은 컨트롤의 의미 기반 토큰(`radius-ui`)을 따릅니다. `radius-square`는 모서리를 직각으로, `radius-rounded`은 버튼을 원형으로 만듭니다. 일반 버튼의 `--sf-button-radius`처럼 공유하는 반경 변수는 없습니다. 각 아이콘 버튼에 클래스를 직접 지정하세요.

:::example {id="components/icon-buttons/radius" label="아이콘 버튼 모서리 반경"}
:::

### 세그먼트

`segment-start`, `segment-middle` 및 `segment-end`은 인접한 버튼을 하나의 복합 요소로 연결합니다. 안쪽 모서리는 직각이 되고 접하는 테두리는 한 번만 그려집니다. 굵게, 기울임꼴, 밑줄처럼 독립적으로 켜고 끄는 토글에 사용할 수 있습니다. 그룹에는 `role="group"`와 그룹 전체의 접근 가능한 이름을 제공하세요. 일반적으로 [버튼 그룹](/ko/components/actions/button-group/)이 세그먼트를 자동으로 지정합니다. 정렬이나 목록 표시 방식처럼 여러 값 중 하나만 선택할 때는 [세그먼트 선택기](/ko/smart/actions/segmented/)를 사용하세요.

:::example {id="components/icon-buttons/segments" label="세그먼트"}
:::

## 상태

버튼이 호버와 누름 상태를 자동으로 표시합니다.

### 눌림

`active` 클래스와 `aria-pressed="true"`를 함께 지정하면 토글이 눌린 상태로 유지됩니다. 이 상태를 지원하는 버튼은 중립 체계의 `outline` 또는 `ghost`와 `on-surface`(또는 `on-surface-variant`)의 조합 및 배경 없는 버튼입니다. 누르면 부드러운 기본색 배경과 채워진 아이콘(`sf-icon--filled`)이 표시되어 색상 이외의 단서도 제공합니다. 채움, 옅은 채움, 위험 및 기본 강조색 버튼은 `aria-pressed`로 스타일이 바뀌지 않으며 토글이 아니라는 안내가 콘솔에 표시됩니다. 접근 가능한 이름은 유지하고 `aria-pressed`로 상태를 전달합니다.

:::example {id="components/icon-buttons/state-active" label="눌림"}
:::

### 비활성

HTML 기본 속성 `disabled`은 버튼을 흐리게 표시하고 포커스와 실행을 막습니다. `disabled` 클래스는 호버, 누름 및 포커스 효과만 끕니다. 작업 중에는 `loading` 클래스, `aria-busy="true"` 및 `aria-disabled="true"`를 지정하고 결과를 텍스트로 알려 주세요. `loading`은 아이콘 대신 스피너를 표시하고 포인터 입력을 막지만 포커스는 유지됩니다. `Enter`로 여전히 실행할 수 있으므로 처리기에서 `aria-busy`이 있는 동안 입력을 무시해야 합니다. 이때 `disabled`를 사용하면 포커스가 `body`로 이동하므로 확인 대화상자를 닫아도 원래 버튼으로 복귀할 수 없습니다.

:::example {id="components/icon-buttons/state-disabled" label="비활성 아이콘 버튼"}
:::

### 포커스

Tab 키로 버튼에 이동하면 `:focus-visible`에 따라 포커스 링이 표시됩니다. 마우스 클릭 시에는 표시되지 않습니다. 예제에 사용한 `focus-visible` 클래스는 CSS에서 `:focus-visible`과 동일하게 처리됩니다.

:::example {id="components/icon-buttons/state-focus" label="포커스를 받은 아이콘 버튼"}
:::

### 로딩

`loading sf-icon-button-state-loading` 클래스는 기존 아이콘과 같은 크기의 [스피너](/ko/components/feedback/spinner/)를 그 자리에 표시하고 포인터 입력을 막습니다. 생성자는 스피너를 자동으로 만듭니다. 마크업을 직접 작성할 때는 아이콘 자리에 스피너 블록을 넣으세요. `aria-label`의 접근 가능한 이름은 유지되며 `aria-busy="true"`가 진행 중임을 전달합니다. HTML 기본 속성 `disabled`을 지정하면 비활성 색상을 사용합니다. 다른 색상은 `--sf-loader--color`로 지정하세요. [스피너](/ko/components/feedback/spinner/)은 호 형태로 표시되며 동작 줄이기를 사용하면 링 전체가 32% 농도로 표시됩니다.

:::example {id="components/icon-buttons/state-loading" label="로딩"}
:::

```html
<button type="button" class="sf-icon-button sf-icon-button--icon sf-icon-button--tonal sf-icon-button--primary sf-icon-button--size-1 loading sf-icon-button-state-loading" disabled aria-busy="true" aria-label="새로 고침">
  <span class="sf-loader-container sf-loader--infinite sf-icon-button-spinner" data-infinite="true" aria-hidden="true"></span>
</button>
```

모든 크기의 로딩 상태를 일반 버튼과 함께 비교하려면 버튼 문서의 [로딩](/ko/components/actions/buttons/#로딩)를 참고하세요.

## 접근성

- `aria-label`에는 ‘휴지통’처럼 모양이 아닌 ‘행 삭제’처럼 동작과 대상을 작성하세요.
- 장식용 아이콘에는 `aria-hidden="true"`을 지정합니다.
- `title` 툴팁은 키보드나 터치로 볼 수 없으므로 `aria-label`를 대신할 수 없습니다.
- 토글 상태는 `aria-pressed`로 전달하세요. 색상에만 의존하지 마세요.
- 비활성 상태는 HTML 기본 속성 `disabled`로 지정하세요.
- 오른쪽에서 왼쪽으로 쓸 때 논리적 여백과 세그먼트 모서리는 좌우 반전됩니다.

## JavaScript

`sf-icon-button` 마크업은 스크립트 없이 작동합니다. `IconButtons` 클래스는 `icon`, `size`, `type`(스타일: `default`, `tonal`, `outline`, `ghost`, `plain`), `scheme`, `height`(`low`, `high`, `highest`), `radius`, `disabled`, `loading`(아이콘 대신 스피너를 표시하고 `aria-busy` 및 `disabled`을 설정)로 버튼을 만듭니다. `attrs`은 버튼으로 전달됩니다. 이벤트는 발생시키지 않습니다. `window`에서 `sf-loader-init` 이벤트가 발생하면 `SF.Loader`을 사용할 수 있고, `SF.Loader.ready('IconButtons', callback)`는 등록된 클래스를 전달합니다.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('IconButtons', (IconButtons) => {
  const button = new IconButtons({
    param: {icon: 'edit', type: 'ghost', scheme: 'on-surface', size: '1'},
    attrs: {'aria-label': '행 편집'},
  });
  document.querySelector('#row-actions').append(button.render());
}));
```

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-icon-button` |
| 구성 요소 | `sf-icon-button-spinner`, `sf-icon-button-state-loading` |
| 수정자 | `sf-icon-button--close`, `sf-icon-button--danger`, `sf-icon-button--default`, `sf-icon-button--ghost`, `sf-icon-button--height-high`, `sf-icon-button--height-highest`, `sf-icon-button--height-low`, `sf-icon-button--icon`, `sf-icon-button--outline`, `sf-icon-button--plain`, `sf-icon-button--pressed`, `sf-icon-button--primary`, `sf-icon-button--toggle`, `sf-icon-button--tonal` |
| 크기 | `sf-icon-button--size-1`, `sf-icon-button--size-1/2`, `sf-icon-button--size-1/3`, `sf-icon-button--size-2`, `sf-icon-button--size-3` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-icon-button`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-icon-button-background-color` | 기본 배경색입니다. 호버, 누름, 포커스 및 비활성 상태에는 각각 별도 색상이 적용됩니다. | `var(--sf-primary)`. 스타일과 색상 체계에 따라 다릅니다. |
| `--sf-icon-button-color` | 기본 아이콘 및 닫기 기호 색상입니다. 비활성 상태에는 별도 색상이 적용됩니다. | `var(--sf-on-primary)`. 스타일과 색상 체계에 따라 다릅니다. |
| `--sf-icon-button-border-color` | 기본 테두리 색상입니다. 테두리 두께가 0보다 클 때 표시됩니다. | `transparent`. 스타일에 따라 다릅니다. |
| `--sf-icon-button-border-width` | 네 변의 테두리 두께입니다. `outline` 및 `surface` 스타일에서는 `var(--sf-px)`입니다. | `0`. 스타일에 따라 다릅니다. |
| `--sf-icon-button-radius` | 모서리 반경 | `var(--sf-radius--ui)` |
| `--sf-icon-button-padding-inline` | 아이콘의 인라인 시작 및 끝 여백 | `var(--sf-ui-1--space-y-tightness-default)`. 크기와 spacing에 따라 다릅니다. |
| `--sf-icon-button-padding-block` | 아이콘 위아래 여백 | `var(--sf-ui-1--space-y-tightness-default)`. 크기와 spacing에 따라 다릅니다. |
| `--sf-icon-button-pressed-background-color` | 켜진 토글 버튼(`pressed`, `aria-pressed="true"`)의 배경색입니다. 호버, 누름 및 비활성 상태에는 각각 별도 색상이 적용됩니다. | `var(--sf-primary-container)` |
| `--sf-icon-button-pressed-color` | 켜진 토글 버튼의 아이콘 색상 | `var(--sf-on-primary-container)` |

```css
.sf-icon-button {
  --sf-icon-button-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-icon-button`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-icon-button--anchor-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon-button.radius-default`의 값은 `var(--sf-radius--ui)`입니다. | — |
| `--sf-icon-button--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary.sf-icon-button--icon`의 값은 `var(--sf-icon-button-background-color, var(--sf-primary))`입니다. | `background-color` |
| `--sf-icon-button--border-bottom-left-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon-button.segment-middle`의 값은 `var(--sf-radius-square)`입니다. | `border-end-start-radius` |
| `--sf-icon-button--border-bottom-right-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon-button.segment-start`의 값은 `var(--sf-radius-square)`입니다. | `border-end-end-radius` |
| `--sf-icon-button--border-bottom-width` | `var(--sf-icon-button-border-width, 0)` | `padding-bottom`, `border-bottom-width` |
| `--sf-icon-button--border-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon-button.sf-icon-button--outline.sf-icon-button--primary.sf-icon-button--icon`의 값은 `var(--sf-icon-button-border-color, var(--sf-outline))`입니다. | `border-color` |
| `--sf-icon-button--border-inline-end-width` | `var(--sf-icon-button-border-width, 0)` | `padding-inline-end`, `border-inline-end-width` |
| `--sf-icon-button--border-inline-start-width` | `var(--sf-icon-button-border-width, 0)` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-icon-button--border-style` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon-button--outline:where(:not(.sf-icon-button--close))`의 값은 `solid`입니다. | `border-style` |
| `--sf-icon-button--border-top-left-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon-button.segment-middle`의 값은 `var(--sf-radius-square)`입니다. | `border-start-start-radius` |
| `--sf-icon-button--border-top-right-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon-button.segment-start`의 값은 `var(--sf-radius-square)`입니다. | `border-start-end-radius` |
| `--sf-icon-button--border-top-width` | `var(--sf-icon-button-border-width, 0)` | `padding-top`, `border-top-width` |
| `--sf-icon-button--border-width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon-button--outline:where(:not(.sf-icon-button--close))`의 값은 `var(--sf-icon-button-border-width, var(--sf-px))`입니다. | `border-width` |
| `--sf-icon-button--box-shadow` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button--toggle:is(.sf-icon-button--pressed, [aria-pressed=true]):not(:disabled):not([aria-disabled=true]):not(.disabled)`의 값은 `inset 0 0 0 var(--sf-px) var(--sf-primary)`입니다. | `box-shadow` |
| `--sf-icon-button--focus-ink` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary:where(:not(.sf-icon-button--close))`의 값은 `var(--sf-on-primary)`입니다. | `--sf-icon-button--focus-inset` |
| `--sf-icon-button--focus-inset` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon-button:not(:disabled):not(.disabled).focus-visible`의 값은 `inset 0 0 0 var(--sf-focus--offset) var(--sf-icon-button--focus-ink, transparent)`입니다. | `box-shadow` |
| `--sf-icon-button--join-ink` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary`의 값은 `var(--sf-icon-button-color, var(--sf-on-primary))`입니다. | `border-inline-end-color` |
| `--sf-icon-button--on-place-ink` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon-button.sf-icon-button--default:is(.sf-icon-button--on-surface, .sf-icon-button--on-surface-variant, .sf-icon-button--secondary).sf-icon-button--icon`의 값은 `color-mix(in srgb, var(--sf-on-primary), var(--sf-place--ink) 0%)`입니다. | `--sf-icon--color`, `--sf-icon-button--join-ink` |
| `--sf-icon-button--padding-bottom` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon-button--size-1`의 값은 `var(--sf-icon-button-padding-block, var(--sf-ui-1--space-y-tightness-default))`입니다. | `padding-bottom` |
| `--sf-icon-button--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon-button--size-1`의 값은 `var(--sf-icon-button-padding-inline, var(--sf-ui-1--space-y-tightness-default))`입니다. | `padding-inline-end` |
| `--sf-icon-button--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon-button--size-1`의 값은 `var(--sf-icon-button-padding-inline, var(--sf-ui-1--space-y-tightness-default))`입니다. | `padding-inline-start` |
| `--sf-icon-button--padding-top` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon-button--size-1`의 값은 `var(--sf-icon-button-padding-block, var(--sf-ui-1--space-y-tightness-default))`입니다. | `padding-top` |
| `--sf-icon-button--radius` | `var(--sf-icon-button-radius, var(--sf-radius--ui))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-icon-button-spinner--size` | `var(--sf-icon-size-3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |

## 관련 문서

- [버튼](/ko/components/actions/buttons/)
- [닫기 버튼](/ko/components/actions/close/)
- [버튼 그룹](/ko/components/actions/button-group/)
- [아이콘 버튼 Smart 컴포넌트](/ko/smart/actions/icon-buttons/)
