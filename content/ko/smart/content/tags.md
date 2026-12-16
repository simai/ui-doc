---
title: "태그"
description: "카테고리, 필터, 선택값 또는 상태를 짧은 태그로 표시합니다. 태그 전환과 삭제를 지원합니다."
---

# 태그

:badge[sf-tag]{variant=outline scheme=on-surface size=1/2} :badge[1.13.2]{variant=outline scheme=on-surface size=1/2}

태그는 카테고리, 선택값, 필터 또는 상태 하나를 짧게 표시합니다. 정적으로 표시하거나 눌러서 선택 상태를 바꾸게 할 수 있고 별도의 삭제 버튼도 제공할 수 있습니다. 객체 옆에 상호작용이 없는 표시만 필요하면 [배지](/ko/smart/feedback/badges/)을 사용하세요.

클래스로 같은 요소를 구현하려면 [태그](/ko/components/content/tags/)을 참고하세요. 컴포넌트가 사용하는 클래스로 JavaScript 없는 정적 마크업도 작성할 수 있습니다.

## 예제

:::example {id="smart-components/tags/overview" label="필터" preview=sandbox log="change sf-tag-close" log_console=true log_open=false}
:::

## 마크업

태그에 레이블을 지정하세요.

```html
<sf-tag text="디자인"></sf-tag>
```

`text`은 화면에 보이는 레이블입니다. `leading`, `text`, `count`, `avatar`, `close` 슬롯으로 해당 부분의 마크업을 교체합니다. 장식 요소는 `Tab` 순서에서 제외하고 `close` 슬롯에는 접근성 이름이 있는 네이티브 버튼을 정확히 하나 넣으세요.

## 변형

### 콘텐츠

`kind`, `count`, `icon` • [참조 문서](#속성)

`kind`로 내용과 동작을 선택합니다.

- `default`은 레이블과 선택 사항인 숫자 `count`를 표시하는 기본 모양입니다. 별도 설정이 없는 `<sf-tag>`는 클래스 기반 구현과 같은 일반 태그입니다.
- `checkbox`는 체크박스가 있는 토글입니다. 명시적으로 설정합니다.
- `icon`은 레이블 앞에 `icon`의 아이콘을 표시합니다.
- `color`는 색상 표시입니다. `color-class`에 배경 유틸리티로 색을 지정합니다.
- `avatar`는 `avatar-image-url`의 아바타 또는 `avatar-text`의 이니셜을 표시합니다.

:::example {id="smart-components/tags/kinds" label="다섯 가지 값 kind"}
:::

### 상태

`status` • [참조 문서](#속성)

`status`은 공통 상태 어휘인 `info`, `success`, `warning`, `error`로 의미를 나타냅니다. 생략하면 중립 태그입니다.

:::example {id="smart-components/tags/status" label="상태"}
:::

### 모양

`appearance` • 기본값 `default` • [참조 문서](#속성)

`appearance`은 배경을 알 수 없을 때 중립 태그의 모양을 지정합니다. `default`와 `surface`은 연한 채움과 테두리를, `ghost`는 마우스를 올릴 때만 배경을 표시합니다. 상태 태그는 색으로 의미를 전달하므로 별도의 모양을 지정하지 않습니다.

:::example {id="smart-components/tags/appearance" label="모양 default, surface 및 ghost"}
:::

### 크기

`size` • 기본값 `1/2` • [참조 문서](#속성)

`size`은 `1/3`, `1/2`, `1`, `2`, `3` 중 하나이며 기본값은 `1/2`입니다. 삭제 버튼은 레이블의 줄에 맞춰 태그 높이를 늘리지 않습니다. 클릭 영역은 24 × 24px를 유지하고 닫기 아이콘만 태그 크기에 맞게 커집니다.

:::example {id="smart-components/tags/sizes" label="크기 범위 1/3 까지 3"}
:::

### 밀도

`spacing` • 기본값 `normal` • [참조 문서](#속성)

`spacing`(`compact`, `normal`, `comfortable`, `spacious`)은 버튼처럼 세로 여백을 조절합니다.

:::example {id="smart-components/tags/spacing" label="네 가지 값 spacing"}
:::

### 카운터 및 제거

`count`, `closable`, `icon` • [참조 문서](#속성)

`count`은 `default` 태그의 레이블 뒤에 표시할 숫자입니다. `closable`는 별도의 삭제 버튼을 추가합니다. `icon`, `color`, `avatar`에는 기본적으로 있고 `closable="false"`로 숨길 수 있습니다. `checkbox`과 `default`에는 `closable`을 지정해야 나타납니다.

:::example {id="smart-components/tags/count-close" label="카운터 및 제거"}
:::

### 문장 안에 표시하기

`inline`, `line` • [참조 문서](#속성)

`inline`은 세로 여백 없이 다른 컨트롤과 같은 줄에 태그를 배치합니다. 표 셀에는 `line`(`1/2`, `1`, `2`)를 지정하세요. 태그가 한 단계 작아져 해당 크기의 텍스트 한 줄에 들어가므로 표의 행이 높아지지 않습니다.

:::example {id="smart-components/tags/inline" label="문장 안에 표시하기"}
:::

## 상태

### 선택됨

`active`, `kind` • [참조 문서](#속성)

`active`은 `kind="checkbox"` 태그의 선택 상태를 설정합니다.

:::example {id="smart-components/tags/state-active" label="체크박스 태그: 속성 없음 active 및 설정 active"}
:::

### 사용 불가

`disabled` • [참조 문서](#속성)

`disabled`은 클릭, 토글, 삭제 및 관련 이벤트를 비활성화합니다.

:::example {id="smart-components/tags/state-disabled" label="비활성 태그"}
:::

## 동작

### 선택

`kind="checkbox"` 태그는 토글 버튼입니다. 누르면 `active`가 바뀌고 버블링되는 `change` 이벤트를 보냅니다. `event.detail.active`는 새 상태이고 태그 자체는 `event.target`입니다.

:::example {id="smart-components/tags/filter" label="문서 필터" preview=sandbox log="change" log_open=false}
:::

### 삭제

삭제 버튼을 누르면 버블링되는 `sf-tag-close` 이벤트를 보냅니다. `event.detail`는 비어 있고 태그 자체는 `event.target`입니다. 삭제가 승인되면 앱이 태그를 제거합니다.

```js
tags.addEventListener('sf-tag-close', (event) => {
  removeValue(event.target.getAttribute('text'));
  event.target.remove();
});
```

[예제](#예제)의 둘째 줄이 이렇게 동작합니다. 닫기 아이콘으로 태그를 제거하면 가장 가까운 버튼 있는 태그로 포커스가 이동합니다.

`onToggle()`과 `onClose()` 메서드로 스크립트에서 태그 상태를 전환하거나 삭제 이벤트를 보낼 수 있습니다.

### 메뉴 등을 여는 태그

`interactive`은 `checkbox`을 제외한 유형에서 레이블을 버튼으로 만들고 삭제 버튼은 그 옆에 따로 둡니다. 필터 칩에서는 레이블을 눌러 조건 메뉴를 열고 닫기 아이콘을 눌러 필터를 제거합니다. 태그의 `click` 핸들러는 레이블 클릭을 받으며 닫기 아이콘은 `sf-tag-close` 이벤트를 보냅니다.

## 접근성

- 정적 태그는 텍스트로 표시되며 포커스를 받지 않습니다. 토글, 대화형 레이블, 삭제 버튼과 같은 네이티브 버튼만 `Tab` 순서에 포함됩니다.
- 토글은 `aria-pressed`로 상태를 전달합니다. 접근성 이름은 화면의 레이블이며 축약된 레이블에는 `aria-label`로 설명을 보완합니다.
- 삭제 버튼은 ‘카잔 삭제’처럼 무엇을 삭제하는지 밝혀야 합니다. `close-label`로 이름을 지정하세요. 기본값은 러시아어 페이지에서는 러시아어 ‘삭제’, 나머지 페이지에서는 ‘Remove’입니다.
- `Enter`와 스페이스바로 포커스가 있는 버튼을 누릅니다. 키보드 탐색 시 포커스가 표시되며 태그 크기는 변하지 않습니다.
- 태그를 제거한 뒤에는 인접 태그 또는 값을 선택하는 필드로 포커스를 옮기세요.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `kind` | 문자열 | `default` | `checkbox`, `icon`, `default`, `color`, `avatar` | 레이블만 있는 단순 태그(`default`, 클래스 기반 구현과 같음: C280), 체크박스(명시적으로 지정하는 필터 토글), 아이콘, 색상 또는 아바타를 선택합니다. 호환성 값 `quantity`도 허용되며 `default`과 같습니다. 2027-01-01까지는 `kind`이 없어도 페이지가 `change`를 수신하거나 선택 가능한 sf-tag-group에 두어 토글로 사용하던 태그는 계속 전환되며 `SF.deprecations`에 표시됩니다. |
| `status` | 문자열 | 비어 있음 | 빈 값, `info`, `success`, `warning`, `error` | 공통 상태 어휘를 사용합니다. 누르거나 삭제할 수 있는 태그(interactive 또는 closable)는 같은 상태의 배지와 같은 색조를 사용합니다. 둘 다 아닌 정적 태그는 해당 상태의 톤 배지로 표시됩니다. 전달할 상태가 없으면 비워 두세요. |
| `appearance` | 문자열 | `default` | `default`, `outline`, `ghost`, `surface` | kind와 별개로 중립색 투명도 모양을 설정합니다. outline은 연한 배경과 얇은 테두리, ghost는 마우스를 올리기 전까지 투명한 배경입니다. surface는 2027-01-01까지 지원하는 outline의 이전 이름이며 같은 모양입니다. 중립 태그에서만 사용합니다. 상태 태그는 색 자체가 의미를 전달합니다. |
| `size` | 문자열 | `1/2` | `1/3`, `1/2`, `1`, `2`, `3` | 텍스트 크기와 여백을 결정하는 크기 단계입니다. |
| `line` | 문자열 | 비어 있음 | 비어 있음, `1/2`, `1`, `2` | 표 셀에서 행 높이를 늘리지 않도록 한 단계 작은 태그를 지정한 크기의 텍스트 한 줄에 맞춥니다. `size`과 `inline`보다 우선합니다. |
| `height` | 문자열 | `default` | `low`, `default`, `high`, `highest` | sf-button처럼 높이를 지정합니다. 밀도는 low, default, high, highest이며 기본 크기 단계와 이웃한 높이 단계에 해당합니다. sf-tag--height-&lt;height&gt; 클래스로 반영되며 default에는 클래스가 없습니다. 목록에 없는 값은 default로 처리합니다. |
| `inline` | 예/아니요 | 아니요 | — | 다른 필드의 텍스트와 한 줄에 표시합니다. 위아래 여백을 없애고 삭제 버튼 높이를 줄 높이에 맞춥니다. `--sf-tag--line`로 줄 높이를 지정할 수 있습니다. |
| `text` | 문자열 | 비어 있음 | — | 화면에 보이는 태그 레이블입니다. |
| `href` | 문자열 | 비어 있음 | — | 태그의 이동 주소입니다. 체크 표시나 닫기 아이콘이 없는 일반 링크 하나로 표시되며 마우스를 올리면 밑줄이 나타납니다(C145 (6)). 상대 주소를 유지하며 스킴이 있는 주소는 `http`, `https`, `mailto`, `tel`만 허용합니다. |
| `key` | 문자열 | 비어 있음 | — | sf-tag-group에서 태그를 구분하는 ID입니다(`selected` 및 `selected-ids`에 사용). 비어 있으면 태그 텍스트를 사용합니다. |
| `count` | 문자열 | 비어 있음 | — | 레이블 뒤에 표시할 수량입니다. 숫자 또는 99+와 같은 상한 표기를 사용합니다. |
| `icon` | 문자열 | 비어 있음 | — | 장식용 Framework 아이콘 이름입니다. |
| `color-class` | 문자열 | 비어 있음 | — | 표시 점의 색상을 지정하는 배경 클래스입니다(예: `bg-primary`). |
| `color` | 문자열 | 비어 있음 | — | `kind` `color`에 사용할 데이터 색상입니다. 정적 팔레트의 이름(`red`, `teal`, `violet` 등)이나 16진수 색상을 전달합니다. 16진수 값은 팔레트에서 가장 가까운 색으로 표시합니다. 태그는 중립색을 유지하고 레이블 앞에 점 크기 단계에 해당하는 표시를 둡니다(기본 `1/2` 태그는 8px, C145 (7)). |
| `avatar-image-url` | 문자열 | 비어 있음 | — | 아바타 이미지 URL입니다. 화면의 텍스트가 접근성 이름으로 유지됩니다. |
| `avatar-text` | 문자열 | 비어 있음 | — | 이미지가 없을 때 표시할 아바타 이니셜입니다. |
| `avatar-status` | 문자열 | 비어 있음 | — | 사용자 지정 템플릿을 위한 아바타 상태입니다. 기본 템플릿은 표시하지 않습니다. |
| `disabled` | 예/아니요 | 아니요 | — | 토글과 닫기 동작을 비활성화합니다. |
| `closable` | 예/아니요 | 아니요 | — | 속성이 없으면 icon, color, avatar만 삭제할 수 있습니다. checkbox 및 default를 포함한 모든 유형은 이 속성을 설정하면 삭제할 수 있습니다. |
| `interactive` | 예/아니요 | 아니요 | — | 무언가 여는 태그(예: 필터 칩의 메뉴)에서 삭제 버튼 옆의 레이블을 버튼으로 표시합니다. 체크박스 태그에서는 무시됩니다. `kind`이 없는 대화형 태그는 선택 가능한 `sf-tag-group` 안에 있어도, `change` 핸들러가 있어도 토글이 되지 않습니다. |
| `close-label` | 문자열 | — | — | 삭제 작업의 접근성 이름입니다. 기본값은 `sf-input-lookup`의 칩 문구와 태그 이름을 조합합니다(예: ‘Remove Moscow’, 러시아어 페이지에서는 러시아어로 ‘모스크바 삭제’). 환경의 `remove-named` 문구를 사용하며 태그에 텍스트와 `aria-label`가 없으면 ‘Remove’ 또는 러시아어 ‘삭제’만 읽습니다. |
| `active` | 예/아니요 | 아니요 | — | 체크박스 태그가 선택된 상태입니다. 태그가 값을 전환하고 `change`로 알립니다. |
| `aria-label` | 문자열 | 비어 있음 | — | 선택 가능한 태그의 접근성 이름을 재정의합니다. 선택 사항입니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 템플릿 이름 |
| `root-class` | 문자열 | 비어 있음 | — | 요소에 추가할 CSS 클래스입니다. |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `onToggle()` | — | 활성화된 체크박스 태그를 전환하고 새 선택 상태를 보냅니다. |
| `onClose()` | — | 삭제 가능한 활성 태그의 삭제 요청을 보냅니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `change` | `{ active: boolean }` | 체크박스 태그의 선택 상태가 바뀌었습니다. |
| `sf-tag-close` | 빈 객체 | — |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-tag>`, 계약 `smart.tag` 버전 `1.13.2` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 다음 릴리스에서 변경될 수 있으며 제품에서 사용 중입니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 레이블 또는 `aria-label`이 필요합니다. 키보드에서는 `Tab`, `Enter`, `스페이스`를 사용합니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/tag` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-tag` |

## 함께 보기

- [태그](/ko/components/content/tags/)은 클래스 기반 태그입니다.
- [배지](/ko/smart/feedback/badges/)는 상호작용이 없는 상태 또는 수량 표시입니다.
- 레시피: [‘서랍 패널의 필터’](/ko/recipes/find/filter-drawer/)
