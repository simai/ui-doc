---
title: "버튼"
description: "변경 사항 저장, 양식 제출, 선택 확인 등 현재 페이지의 동작을 실행합니다."
profile: reference
---

# 버튼

:badge[sf-button]{value=1.25.0 variant=outline scheme=on-surface size=1/2}

버튼은 변경 사항을 저장하거나 양식을 제출하거나 선택을 확인하는 등 현재 페이지에서 동작을 실행합니다. 다른 페이지로 이동할 때는 링크를, 레이블 없이 동작을 표시할 때는 [아이콘 버튼](/ko/components/actions/icon-buttons/)을 사용하세요.

## 예제

:::example {id="components/buttons/basic" label="기본 버튼"}
:::

## 마크업

위 예제의 기본 마크업에는 다음 두 요소가 필요합니다.

1. HTML `<button>`에 블록 `sf-button`, 스타일(`sf-button--default`), 색상 체계(`sf-button--primary`), 크기(`sf-button--size-1`) 클래스를 지정합니다.
2. `<span class="sf-button-text-container">`에는 화면에 표시할 레이블을 넣습니다.

- `type="button"`은 버튼이 실수로 양식을 제출하는 것을 방지합니다. 양식 제출 버튼에는 `type="submit"`, 초기화 버튼에는 `type="reset"`를 지정하세요.
- 아이콘 `<i class="sf-icon" aria-hidden="true">`은 레이블 컨테이너 앞이나 뒤에 배치합니다.
- `sf-button` 클래스는 Loader에 컴포넌트의 CSS와 JavaScript를 로드하라는 표시입니다.

### 버튼 또는 다른 요소 선택

| 작업 | 요소 |
|:---|:---|
| 현재 페이지에서 동작 실행 | `sf-button`를 지정한 `<button>` |
| 다른 페이지나 섹션으로 이동 | 링크 `<a href>`을 사용하세요. 버튼 모양이 필요하면 같은 링크에 `sf-button` 클래스와 구성 요소를 적용합니다([예제](/ko/guide/components/surfaces-and-accessibility/#컴포넌트와-마크업-작성자의-접근성-책임)). |
| 아이콘으로만 동작 표시 | 접근 가능한 이름이 있는 [아이콘 버튼](/ko/components/actions/icon-buttons/) |
| 한 가지 설정 켜기 및 끄기 | `aria-pressed`이 있는 토글 버튼 |

버튼처럼 보이게 하려는 이유만으로 링크를 버튼으로 바꾸지 마세요. 목적에 맞는 HTML 요소를 선택해야 키보드와 브라우저, 보조 기술이 예상대로 동작합니다.

## 변형

버튼의 스타일, 색상 체계, 크기, 아이콘, 밀도, 모서리 반경 및 세그먼트는 독립된 속성입니다. 각 속성별로 하나의 값을 선택하세요.

### 보기

`sf-button--{스타일}` 클래스는 동작의 시각적 중요도를 결정합니다. `default`는 화면의 주요 동작 하나에, `tonal`은 중요하지만 주요 동작은 아닌 경우에 사용하는 옅은 채움 스타일입니다. `outline`는 ‘내보내기’, ‘필터’, ‘뒤로’ 등 두 번째로 중요한 동작을 중립 체계인 `on-surface`로 표시합니다. `ghost`은 표 행, 카드 또는 텍스트 옆에 사용하는 가장 가벼운 스타일입니다. ‘취소’는 `outline` 대신 차분한 `ghost on-surface`을 사용합니다. `outline primary`는 사이트 첫 화면의 보조 행동 유도에만 사용하세요. 유색 배경이나 이미지 위에는 `surface`을 사용합니다. 배경과 테두리가 [중립 색상 체계](/ko/guide/colour/palettes/)의 반투명 단계를 사용하므로 양쪽 테마와 다양한 배경에서 같은 마크업이 동작합니다.

:::example {id="components/buttons/variants" label="버튼 스타일"}
:::

### 색상 체계

`sf-button--{색상 체계}` 클래스로 색상 체계를 지정합니다. `primary`는 강조 동작, `on-surface`은 중립 동작, `danger`는 ‘삭제’처럼 위험하거나 되돌릴 수 없는 동작으로 빨간 오류 색상을 사용합니다. 테두리에 색이 들어가는 체계는 `outline danger`뿐이며 나머지는 공통 회색 테두리를 사용합니다. 모든 스타일에서 `secondary`을 지원합니다.

:::example {id="components/buttons/schemes" label="스타일과 색상 체계의 조합"}
:::

필드 옆이나 패널 헤더에 놓는 차분한 버튼에는 `sf-button--on-surface sf-button--on-surface-variant` 두 클래스를 적용합니다. 배경, 테두리 및 상태는 `on-surface`를 따르고 텍스트와 아이콘에는 `--sf-on-surface-variant` 색상을 사용합니다. `default` 스타일은 반전된 색을 유지합니다.

보조 팔레트는 중립색에 가까워 `tonal on-surface` 옆의 `tonal secondary` 버튼도 회색처럼 보입니다. 옅은 유색 버튼에는 `tonal primary`을 사용하세요.

### 메뉴가 있는 버튼

분할 버튼은 기본 동작과 동일한 작업의 다른 옵션을 여는 화살표로 구성됩니다. `<span class="sf-button-split">` 래퍼 안에 `.sf-button`(동작)와 같은 크기의 정사각형 `.sf-icon-button`(아이콘 `expand_more`)을 둡니다. 화살표에는 `aria-haspopup="menu"`, `aria-expanded` 및 레이블 `aria-label`이 필요합니다. 두 부분은 맞붙어 있고 안쪽 모서리는 직각이며 사이에 1px 선이 있습니다. 주요 동작용 `default primary`과 일반 `outline on-surface` 두 스타일이 있습니다. `sf-button-split--full-width`과 전체 너비 버튼을 함께 사용하면 한 줄을 가득 채웁니다. Smart 컴포넌트에서는 `<sf-button menu split>`을 사용합니다.

:::example {id="components/buttons/split" label="분할 버튼"}
:::

### 크기

`1/3`, `1/2`, `1`, `2` 및 `3` 크기는 높이, 안쪽 여백, 텍스트 및 아이콘을 함께 조정합니다. 양식과 패널의 기본 크기는 `1`입니다. 같은 줄의 필드와 버튼은 크기를 맞추세요.

:::example {id="components/buttons/sizes" label="버튼 크기"}
:::

### 아이콘

아이콘은 레이블 앞, 뒤 또는 양쪽에 배치할 수 있습니다. 순서는 HTML 마크업이 정하고 크기는 버튼 크기를 따릅니다. 장식용 아이콘에는 `aria-hidden="true"`을 지정하세요.

:::example {id="components/buttons/icons" label="버튼 안의 아이콘"}
:::

### 높이

높이 클래스는 텍스트와 아이콘 크기를 유지하면서 버튼 높이만 변경합니다. 주변 컨트롤과 높이를 맞추거나 글자를 키우지 않고 동작을 강조할 때 사용하세요. 크기 클래스 `sf-button--size-*` 옆에 추가합니다. 높이 클래스를 생략하면 해당 크기의 표준 높이를 사용합니다.

:::example {id="components/buttons/height" label="버튼 높이"}
:::

| 클래스 | `sf-button--size-1`일 때 높이 | 사용 시점 |
|:---|:---|:---|
| `sf-button--height-low` | 32 | 밀도가 높은 표 및 패널 |
| 클래스 없음 | 40 | 대부분의 경우 |
| `sf-button--height-high` | 48 | 크게 강조할 단일 동작 |
| `sf-button--height-highest` | 56 | 가장 크게 강조할 단일 동작 |

각 단계는 버튼 크기의 [높이 체계](/ko/guide/size-and-type/size-ladder/)에서 한 단계에 해당합니다. 높이와 함께 좌우 여백도 조정되어 가장자리와 아이콘의 간격이 일관되게 유지됩니다. 조밀한 영역(`data-sf-density="compact"`)에서는 모든 단계가 한 단계 낮아집니다. `--sf-button-padding-block` 및 `--sf-button-padding-inline` 변수는 높이 클래스보다 우선합니다.

### 모서리 반경

버튼의 기본 모서리 반경은 컨트롤 토큰(`radius-ui`)을 따릅니다. `radius-square`는 직각 모서리, `radius-rounded`은 완전히 둥근 끝을 만듭니다. 호환성을 위해 유지되는 `radius-default`는 `--sf-radius--ui`와 같은 컨트롤 반경을 사용합니다. 다른 `radius-*` 클래스는 버튼에 영향을 주지 않습니다. ‘변수’에 나오는 `--sf-button-radius`은 `sf-icon-button` 아이콘 버튼에 적용되지 않습니다. 정사각형 아이콘 버튼을 만들려면 각 버튼에 `radius-square`를 지정하세요.

:::example {id="components/buttons/radius" label="버튼 모서리 반경"}
:::

### 세그먼트

`segment-start`, `segment-middle` 및 `segment-end`은 인접한 버튼을 안쪽 모서리가 직각인 복합 요소로 이어 주며 접한 경계선을 한 번만 표시합니다. `role="group"`와 그룹 전체의 접근 가능한 이름을 제공하세요. `on-surface` 색상 체계의 `outline`와 `aria-pressed`을 사용하면 각 세그먼트를 독립적으로 켜고 끌 수 있습니다. 보기, 기간, 테마 등 여러 값 중 하나만 선택하려면 [`sf-segmented`](/ko/smart/actions/segmented/)을 사용하세요.

:::example {id="components/buttons/segments" label="세그먼트 버튼"}
:::

## 상태

호버와 누름 효과는 버튼이 자동으로 표시합니다. 나머지 상태는 마크업에서 지정합니다. 상태 클래스는 요청 처리를 제어하지 않으므로 애플리케이션에서 작업 전에 클래스를 추가하고 완료 후 제거한 뒤 결과를 알려 주세요.

### 포커스

Tab 키로 이동하면 `:focus-visible`에 따라 포커스 링이 표시되며 마우스 클릭 시에는 나타나지 않습니다. 예제의 `focus-visible` 클래스는 컴포넌트 CSS에서 `:focus-visible`과 동일하게 처리됩니다.

:::example {id="components/buttons/state-focus" label="포커스를 받은 버튼"}
:::

### 눌림

토글 버튼에는 `aria-pressed="true"` 또는 `"false"`로 상태를 전달하고 레이블을 유지합니다. ‘즐겨찾기에 추가’에서 ‘즐겨찾기에 있음’처럼 레이블 자체가 바뀌면 `aria-pressed`을 생략하고 같은 눌림 모양을 표시하는 `sf-button--pressed` 클래스를 사용하세요. 이 속성과 클래스는 중립 색상 체계 `on-surface`에서 `outline` 또는 `ghost`인 토글 버튼에만 사용합니다(C211 결정). 채움, 옅은 채움 및 기본 강조 버튼은 동작 버튼입니다. `active` 클래스는 순간적으로 누르거나 현재 항목을 표시하는 용도입니다.

:::example {id="components/buttons/state-active" label="토글 버튼"}
:::

### 비활성

HTML 기본 속성 `disabled`을 지정하면 모든 스타일의 버튼이 비활성 회색으로 표시되며 포커스와 동작이 모두 차단됩니다. `disabled` 클래스는 호버, 누름 및 포커스 효과만 끄며 `sf-button--surface` 스타일에서만 비활성 모양을 적용합니다. `aria-disabled="true"` 속성만으로는 스타일이 바뀌거나 실행이 차단되지 않습니다.

:::example {id="components/buttons/state-disabled" label="접근 불가능한 버튼"}
:::

### 로딩

`loading sf-button-state-loading` 클래스에 HTML 기본 속성 `disabled` 및 `aria-busy="true"`을 함께 사용하면 중복 실행을 막을 수 있습니다. 작업 중에는 모든 스타일이 비활성 모양이 되며 아이콘과 같은 크기의 [스피너](/ko/components/feedback/spinner/)를 표시합니다.

- 아이콘이 있는 버튼에서는 앞쪽 아이콘 자리에 스피너를 표시합니다. 앞쪽 아이콘이 없으면 뒤쪽 아이콘을 대체합니다.
- 아이콘이 없는 버튼에서는 레이블 위에 스피너를 표시합니다. 레이블은 투명해지지만 자리를 유지하므로 버튼 너비는 변하지 않습니다.
- 아이콘만 있는 버튼([아이콘 버튼](/ko/components/actions/icon-buttons/))에서는 스피너가 아이콘을 대체합니다.

레이블은 마크업에 남아 버튼의 접근 가능한 이름을 유지하고 `aria-busy="true"`이 작업 중임을 알립니다. 스피너 색상은 비활성 버튼의 레이블 색을 따릅니다. 버튼이나 상위 요소의 `--sf-loader--color`로 색상을 변경할 수 있습니다. [스피너](/ko/components/feedback/spinner/)은 호 형태로 표시되며 동작 줄이기 설정에서는 링 전체가 32% 농도로 표시됩니다.

:::example {id="components/buttons/state-loading" label="로딩 중인 버튼"}
:::

각 크기에서 아이콘이 있는 버튼, 아이콘 없는 버튼과 같은 너비의 대기 상태 버튼, 아이콘만 있는 버튼의 로딩 상태를 비교합니다.

:::example {id="components/buttons/loading-sizes" label="모든 크기의 로딩 상태"}
:::

`Buttons` 생성자는 스피너를 자동으로 그립니다. 마크업을 직접 작성할 때는 아이콘 자리에 스피너 블록을 넣으세요. 아이콘이 없는 버튼은 `sf-button-spinner--overlay` 클래스의 레이블 앞에 넣습니다.

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1 loading sf-button-state-loading" disabled aria-busy="true">
  <span class="sf-loader-container sf-loader--infinite sf-button-spinner sf-button-spinner--overlay" data-infinite="true" aria-hidden="true"></span>
  <span class="sf-button-text-container">저장</span>
</button>
```

클래스 목록의 `sf-button--loading` 수정자는 로딩 상태가 아닙니다. `sf-button--default`와 `sf-button--primary` 또는 `sf-button--danger`를 조합할 때 배경만 제거하며 스피너를 그리지 않습니다. 로딩에는 `loading sf-button-state-loading` 클래스를 사용하세요.

## 접근성

- 레이블은 ‘예’처럼 응답만 표시하기보다 ‘저장’처럼 동작의 결과를 설명해야 합니다.
- 화면에 텍스트가 없는 버튼에는 `aria-label`로 접근 가능한 이름을 제공하세요. 이 경우 [아이콘 버튼](/ko/components/actions/icon-buttons/)를 사용할 수 있습니다.
- 토글에는 `aria-pressed`을, 이동에는 `<a>` 링크를 사용하세요.
- 비활성 상태는 색상이나 클래스에만 의존하지 말고 HTML 기본 속성 `disabled`로 지정하세요.
- 로딩 중에는 `aria-busy="true"`을 설정하고 레이블을 유지하세요. 스피너만으로 진행 상태를 알리지 마세요. 스피너 아래 레이블은 버튼의 접근 가능한 이름입니다.
- 비동기 작업이 끝나면 버튼 옆이나 상태 영역에 결과를 알리세요.
- Windows 고대비 모드에서는 모든 버튼 배경이 같은 색이 됩니다. 채움 및 옅은 채움 버튼은 외곽선 버튼과 구분하도록 1px 테두리를 그립니다. 테두리는 버튼 높이에 포함됩니다.
- 오른쪽에서 왼쪽으로 쓸 때(`dir="rtl"`) 논리적 여백과 세그먼트 모서리가 좌우 반전됩니다. 좁은 화면에서 줄바꿈과 너비 확장은 컨테이너 유틸리티로 지정합니다. 버튼 자체에는 화면 너비별 수정자가 없습니다.

## JavaScript

컴포넌트는 매개변수로 버튼을 생성하는 `Buttons` 클래스를 등록합니다. `window`에서 `sf-loader-init` 이벤트가 발생하면 `SF.Loader`를 사용할 수 있습니다. `SF.Loader.ready('Buttons', callback)`는 클래스가 이미 등록되었다면 즉시 전달하고, 그렇지 않으면 등록 후 전달합니다.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Buttons', (Buttons) => {
  const button = new Buttons({
    param: {text: '저장', type: 'default', scheme: 'primary', size: '1', icon: 'save'},
    attrs: {type: 'submit'},
  });
  document.querySelector('#actions').append(button.render());
}));
```

| `param` 매개변수 | 기본값 | 용도 |
|:---|:---|:---|
| `text` | 비어 있음 | 레이블 |
| `type` | `default` | 스타일: `default`, `tonal`, `outline`, `surface`, `ghost` |
| `scheme` | `primary` | 색상 체계 |
| `size` | `1` | 크기 |
| `icon`, `iconPosition` | —, `start` | 아이콘 및 위치: `start` 또는 `end` |
| `iconLeft`, `iconRight` | — | 레이블 앞뒤의 아이콘을 직접 지정합니다. |
| `height` | `default` | 높이: `low`, `default`, `high`, `highest`. `sf-button--height-{값}` 클래스를 지정합니다. |
| `radius` | — | `radius-{값}` 클래스를 추가합니다. |
| `loading` | `false` | `loading`, `aria-busy="true"`, `disabled`을 지정하고 스피너를 표시합니다. |
| `disabled` | `false` | HTML 기본 속성 `disabled`을 지정합니다. |

`attrs`은 `<button>`의 속성으로 전달됩니다. `attrs`에 `type`이 없으면 버튼에 `type="button"`를 설정합니다.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-button` |
| 구성 요소 | `sf-button-shortcut`, `sf-button-spinner`, `sf-button-spinner--overlay`, `sf-button-split`, `sf-button-split--full-width`, `sf-button-state-loading`, `sf-button-text-container` |
| 수정자 | `sf-button--danger`, `sf-button--default`, `sf-button--full-width`, `sf-button--ghost`, `sf-button--height-high`, `sf-button--height-highest`, `sf-button--height-low`, `sf-button--hyphens`, `sf-button--loading`, `sf-button--on-surface`, `sf-button--outline`, `sf-button--plain`, `sf-button--pressed`, `sf-button--primary`, `sf-button--tonal`, `sf-button--truncate` |
| 크기 | `sf-button--size-1`, `sf-button--size-1/2`, `sf-button--size-1/3`, `sf-button--size-2`, `sf-button--size-3` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-button`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-button-background-color` | 기본 배경색입니다. 호버, 누름 및 비활성 상태에는 별도 색상을 사용합니다. | `var(--sf-primary)`. 스타일과 색상 체계에 따라 다릅니다. |
| `--sf-button-color` | 기본 레이블 색상 | `var(--sf-on-primary)`. 스타일과 색상 체계에 따라 다릅니다. |
| `--sf-button-border-color` | 기본 테두리 색상입니다. 테두리 두께가 0보다 클 때 표시됩니다. | `transparent`. 스타일과 색상 체계에 따라 다릅니다. |
| `--sf-button-border-width` | 네 변의 테두리 두께입니다. outline 스타일에서는 var(--sf-px)입니다. | `0`. 스타일에 따라 다릅니다. |
| `--sf-button-radius` | 모서리 반경 | `var(--sf-radius--ui)` |
| `--sf-button-padding-inline` | 콘텐츠 앞뒤의 인라인 여백 | `var(--sf-ui-1--space-x)`. 크기에 따라 다릅니다. |
| `--sf-button-padding-block` | 콘텐츠 위아래 여백 | `var(--sf-ui-1--space-y-tightness-default)`. 크기와 spacing에 따라 다릅니다. |
| `--sf-button-max-width` | `overflow="truncate"`일 때 버튼의 최대 너비입니다. 이 너비를 넘으면 레이블을 말줄임표로 줄입니다. `max-width` 속성이 변수보다 우선하며 최댓값은 컨테이너 너비입니다. | `100%` |
| `--sf-button-pressed-background-color` | 켜진 토글 버튼(`pressed`, `aria-pressed="true"`)의 배경색입니다. 호버, 누름 및 비활성 상태에는 각각 별도 색상이 적용됩니다. | `var(--sf-primary-container)` |
| `--sf-button-pressed-color` | 켜진 토글 버튼의 레이블 및 아이콘 색상 | `var(--sf-on-primary-container)` |

```css
.sf-button {
  --sf-button-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-button`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-button--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button.sf-button--default.sf-button--primary`의 값은 `var(--sf-button-background-color, var(--sf-primary))`입니다. | `background-color` |
| `--sf-button--border-bottom-left-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button.segment-middle`의 값은 `var(--sf-radius-square)`입니다. | `border-end-start-radius` |
| `--sf-button--border-bottom-right-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button.segment-start`의 값은 `var(--sf-radius-square)`입니다. | `border-end-end-radius` |
| `--sf-button--border-bottom-width` | `var(--sf-button-border-width, 0)` | `padding-bottom`, `border-bottom-width` |
| `--sf-button--border-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button.sf-button--outline.sf-button--primary`의 값은 `var(--sf-button-border-color, var(--sf-outline))`입니다. | `border-color` |
| `--sf-button--border-inline-end-width` | `var(--sf-button-border-width, 0)` | `padding-inline-end`, `border-inline-end-width`, `--sf-button--padding-inline-end` |
| `--sf-button--border-inline-start-width` | `var(--sf-button-border-width, 0)` | `padding-inline-start`, `border-inline-start-width`, `--sf-button--padding-inline-start` |
| `--sf-button--border-style` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button--outline`의 값은 `solid`입니다. | `border-style` |
| `--sf-button--border-top-left-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button.segment-middle`의 값은 `var(--sf-radius-square)`입니다. | `border-start-start-radius` |
| `--sf-button--border-top-right-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button.segment-start`의 값은 `var(--sf-radius-square)`입니다. | `border-start-end-radius` |
| `--sf-button--border-top-width` | `var(--sf-button-border-width, 0)` | `padding-top`, `border-top-width` |
| `--sf-button--border-width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button--outline`의 값은 `var(--sf-px)`입니다. | `border-width` |
| `--sf-button--focus-ink` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button.sf-button--default.sf-button--primary`의 값은 `var(--sf-on-primary)`입니다. | `--sf-button--focus-inset` |
| `--sf-button--focus-inset` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button:not(:disabled):not(.disabled).focus-visible`의 값은 `inset 0 0 0 var(--sf-focus--offset) var(--sf-button--focus-ink, transparent)`입니다. | `box-shadow` |
| `--sf-button--join-ink` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button.sf-button--default.sf-button--primary`의 값은 `var(--sf-button-color, var(--sf-on-primary))`입니다. | `border-inline-end-color` |
| `--sf-button--on-place-ink` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button.sf-button--default:is(.sf-button--on-surface, .sf-button--secondary, .sf-button--surface:where(:not(.sf-button--danger):not(.sf-button--error)))`의 값은 `color-mix(in srgb, var(--sf-on-primary), var(--sf-place--ink) 0%)`입니다. | `--sf-button-text-container--color`, `--sf-icon--color`, `--sf-button--join-ink`, `--sf-button--focus-ink` |
| `--sf-button--padding-bottom` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button--size-1`의 값은 `var(--sf-button-padding-block, var(--sf-ui-1--space-y-tightness-default))`입니다. | `padding-bottom`, `--sf-button--padding-inline-end` |
| `--sf-button--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button--size-1`의 값은 `var(--sf-button-padding-inline, var(--sf-ui-1--space-x))`입니다. | `padding-inline-end`, `min-width`, `min-inline-size` |
| `--sf-button--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button--size-1`의 값은 `var(--sf-button-padding-inline, var(--sf-ui-1--space-x))`입니다. | `padding-inline-start`, `min-width`, `min-inline-size` |
| `--sf-button--padding-top` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button--size-1`의 값은 `var(--sf-button-padding-block, var(--sf-ui-1--space-y-tightness-default))`입니다. | `padding-top`, `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end` |
| `--sf-button--radius` | `var(--sf-button-radius, var(--sf-radius--ui))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-button-spinner--size` | `var(--sf-icon-size-3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-button-text-container--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button .sf-button-text-container`의 값은 `transparent`입니다. | `background-color` |
| `--sf-button-text-container--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut, .sf-button-spinner)`의 값은 `var(--sf-button-color, var(--sf-on-primary))`입니다. | `color` |
| `--sf-button-text-container--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary .sf-button-text-container`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-button-text-container--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut)`의 값은 `var(--sf-text-size-1)`입니다. | `font-size` |
| `--sf-button-text-container--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary .sf-button-text-container`의 값은 `var(--sf-font-weight-medium)`입니다. | `font-weight` |
| `--sf-button-text-container--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut)`의 값은 `var(--sf-text-height-1)`입니다. | `line-height` |
| `--sf-button-text-container--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button.sf-button--size-1 .sf-button-text-container`의 값은 `var(--sf-ui-1--text-space-x)`입니다. | `padding-inline-end` |
| `--sf-button-text-container--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button.sf-button--size-1 .sf-button-text-container`의 값은 `var(--sf-ui-1--text-space-x)`입니다. | `padding-inline-start` |

## 관련 문서

- [아이콘 버튼](/ko/components/actions/icon-buttons/)
- [버튼 그룹](/ko/components/actions/button-group/)
- [버튼 Smart 컴포넌트](/ko/smart/actions/buttons/)
