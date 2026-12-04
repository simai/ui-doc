---
title: "세그먼트 컨트롤"
description: "여러 가지 옵션 중 정확히 하나의 옵션을 선택할 수 있습니다: 기간, 목록 유형, 필터, 테마 – 버튼이나 트랙의 섹션을 통해."
---

# 세그먼트 컨트롤

:badge[sf-segmented]{variant=outline scheme=on-surface size=1/2} :badge[1.8.4]{variant=outline scheme=on-surface size=1/2}

세그먼트 전환은 여러 개의 옵션 중에서 정확히 하나의 옵션을 선택하고 즉시 적용하는 기능을 제공합니다: 보고 기간, 목록 유형, 필터, 테마 스타일 등이 있습니다. 이 기능은 두 가지 형태로 제공됩니다. 첫 번째는 선택된 세그먼트 아래에 패널이 나타나는 기본 형태이고, 두 번째는 선택된 옵션이 색으로 채워진 버튼 형태로 제공됩니다. 두 형태 모두 선택, 키보드 입력, 이벤트 및 폼 작업이 동일합니다.

독립적인 동작, 어떤 조합으로든 사용 가능한 것은 [밀착형 버튼](/ko/smart/actions/buttons/#버튼-그룹)입니다. 클래스에서 선택 없이, 하나의 키 조합으로 [버튼 그룹](/ko/components/actions/button-group/)를 사용합니다.

## 예제

:::example {id="smart-components/button-group/overview" label="작업 목록 유형" preview=sandbox log_console=true log_open=false}
:::

:::example {id="smart-components/segmented/overview" label="보고 기간"}
:::

스위치에는 이름, 변형, 그리고 선택된 값을 필요로 합니다. `appearance` 그렇지 않으면, 선으로 표시되며, 버튼들은 일치시켜 설정합니다. `appearance="buttons"`

```html
<sf-segmented aria-label="보고 기간" value="week"
  items="day::일|week::주|month::월"></sf-segmented>

<sf-segmented appearance="buttons" aria-label="보고 기간" value="week"
  items="day::일|week::주|month::월"></sf-segmented>
```

`value`이 없는 전환 컨트롤은 아무 옵션도 강조하지 않습니다.

## 사용 시점

- 두 가지 중 하나의 값 – 다섯 가지 옵션. 보고 기간, 목록 유형, 모드, 필터 – 선택 사항이 즉시 페이지를 변경합니다.
- 버튼 또는 터치패드. 버튼은 더 눈에 띄기 때문에, 주요 선택이 화면에서 이루어지는 경우에 사용하세요. 터치패드는 주요 행동과 함께 부수적인 선택에 적합합니다.
- 간결한 설명을 사용하세요. 긴 설명이나 여러 가지 옵션은 [드롭다운 목록](/ko/smart/navigation/dropdown/) 또는 [스위치](/ko/smart/forms/radio/)에 있습니다.
- **옵션을 바꾸면 패널이 전환되는 경우**에는 콘텐츠 패널을 제공하는 [탭](/ko/smart/navigation/tabs/)을 사용하세요.
- 독립적인 행동은 단순히 스위치를 전환하는 것이 아니라, [밀착형 버튼](/ko/smart/actions/buttons/#버튼-그룹)
- 하나의 버튼으로 작동하는 설정. 값이 순환 형태로 진행될 경우 (속도, 정렬 순서, 주제), [버튼 루프](/ko/smart/actions/buttons/#몇-가지-개념들이-반복되는-것)을 사용합니다: 각 버튼 클릭은 다음 값을 설정합니다.

## 자주 하는 작업

### 테마 전환

`theme-switch` • [참조 문서](#속성)

간편한 테마 전환 기능: 세 가지 옵션만으로 아이콘과 함께 – 밝은 모드와 어두운 모드.

:::example {id="smart-components/segmented/theme-switch" label="스위치" preview=sandbox log_console=true log_open=false}
:::

사이트의 설명서에서 예시를 직접 제공하기 때문에, 여기서는 선택이 바뀌지 않고 `change`이 나타나지 않습니다. 여러분의 페이지에서 테마 전환이 즉시 이루어집니다.

`items`은 필요하지 않습니다. 레이블과 ‘테마’라는 이름은 페이지 언어를 따릅니다. 선택한 테마를 즉시 페이지에 적용하고 저장하며 `change` 이벤트는 변경 후에 발생합니다. ‘시스템 설정 따르기’를 선택하면 시스템이 어두운 테마여도 선택값은 ‘어둡게’로 바뀌지 않습니다. 페이지의 다른 위치에서 변경한 테마도 반영합니다.

만약 해당 주제에 한 개의 버튼만 할당되어 있다면, `theme-cycle` 또는 [버튼](/ko/smart/actions/buttons/#몇-가지-개념들이-반복되는-것) 또는 [버튼-아이콘](/ko/smart/actions/icon-buttons/#몇-가지-개념들이-반복되는-것)를 선택하세요. 각 클릭은 다음 주제로 이동합니다.

### 두 개의 언어가 모자 안에 있다.

두 가지 언어 메뉴는 별도로 필요하지 않습니다. 전환기에는 두 언어가 동시에 표시되며, 선택은 한 번의 터치로 가능합니다. 예를 들어, 전환기는 메뉴의 헤드 부분의 언어를 변경합니다.

:::example {id="smart-components/segmented/language" label="RU 및 EN 모자 안에" preview=sandbox log_console=true log_open=false}
:::

첨부 - 언어 코드 (`RU`, `EN`): 짧고 페이지의 언어에 영향을 받지 않습니다. 특정 이벤트 (`change`)는 페이지가 `SF.language.use(value)`를 호출하고 문서에 `lang`를 추가합니다.

### 숫자 형태

`items` • 필드 `count` • [참조 문서](#속성)

서명 후의 숫자는 각 필터의 기록 수를 나타냅니다.

:::example {id="smart-components/segmented/counts" label="숫자 필터" preview=sandbox log_console=true log_open=false}
:::

숫자가 변수의 이름에 포함되어 있으며, `event.detail.item`에서 사용됩니다. JSON 배열로 `items`에서만 지정됩니다.

## 외형

형태, 색상, 크기 및 형태는 독립적인 속성으로, [버튼](/ko/smart/actions/buttons/#외형)과 같습니다.

### 모양

`appearance` • 기본값 `track` • [참조 문서](#속성)

어떤 종류의 장치를 선택하느냐에 따라 스위치의 모양과 키보드가 같습니다.

:::example {id="smart-components/button-group/appearance" label="모양" preview=inline}
:::

| 값 | 사용 시점 |
|:---|:---|
| `track` | 선택된 옵션에 대한 경로: 조용한 선택, 기본 설정 |
| `buttons` | 맞춤 버튼과 프레임, 선택된 색상: 선택 사항이 다른 버튼 옆에 명확하게 표시됨 |

### 색상

`scheme` • 기본값 `primary` • [참조 문서](#속성)

선택된 버튼의 채우기 색상과, 슬라이드 형태로 표시되는 색상을 의미합니다.

:::example {id="smart-components/button-group/scheme" label="색" preview=inline}
:::

| 값 | 사용 시점 |
|:---|:---|
| `primary` | 겉으로 보이는 선택이지만, 핵심적인 행동은 보이지 않는다. |
| `secondary` | 주위의 조용한 선택, 주요 행동과 가까이; 길가의 (`appearance="track"`) |
| `on-surface` | 무난한 색상 없는 디자인 |

### 선택 표시

`plate` • 기본값 `raised` • 트랙 전용 • [참조 문서](#속성)

선택한 세그먼트를 색상이나 살짝 떠 있는 배경으로 표시합니다.

:::example {id="smart-components/segmented/plate" label="선택 표시와 색상" preview=inline}
:::

| 값 | 사용 시점 |
|:---|:---|
| `raised` | 중립적인 배경에 그림자가 있고, 기본적으로 색상은 주요 동작에 적용됩니다. |
| `scheme` | `scheme` 색상의 패널: 특정 스위치에 대한 화면상의 강조 표시 |

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

스위치가 주변의 필드와 버튼에 맞춰져 있습니다. 스케일은 버튼과 동일합니다.

:::example {id="smart-components/button-group/sizes" label="크기" preview=inline}
:::

동일한 높이의 길과 동일한 크기의 버튼이 함께 배열될 수 있도록, 길은 버튼과 같은 줄에 놓입니다. 길 안의 각 부분은 버튼보다 한 단 낮고, 길의 간격은 그 차이만큼입니다.

:::example {id="smart-components/segmented/sizes" label="버튼 옆의 길" preview=inline}
:::

### 높이

`height` • 기본값 `default` • [참조 문서](#속성)

`height`은 [버튼](/ko/smart/actions/buttons/)와 마찬가지로 `low`, `default`, `high`, `highest` 중에서 높이 단계를 선택합니다. 텍스트와 아이콘 크기는 그대로이고 높이와 좌우 여백이 바뀝니다. 동일한 크기와 높이의 버튼과 트랙이 같은 높이를 사용하므로 한 행에 나란히 맞출 수 있습니다.

:::example {id="smart-components/segmented/height" label="네 가지 높이" preview=inline}
:::

### 밀도

`data-sf-density` • [밀도](/ko/guide/size-and-type/density/)

화면이나 패널 루트에 `data-sf-density="compact"`을 지정해 조밀한 밀도를 적용하면 버튼, 필드 및 전환 컨트롤이 함께 한 단계 작아집니다. 전환 컨트롤 전용 밀도 속성은 없습니다.

:::example {id="smart-components/segmented/density" label="일반적이고, 컴팩트한" preview=inline}
:::

### 모서리 반경

`radius` • [참조 문서](#속성)

스위치의 외부 모서리는 둥글게 처리됩니다. 속성이 없으면 둥글게 처리되지만, 모든 제어 요소와 동일하게 처리됩니다. `square` 이 기능을 제거하면 둥글기가 사라지고, `rounded` 모든 모서리를 완전히 원형으로 만듭니다.

:::example {id="smart-components/button-group/radius" label="버튼 모서리를 둥글게 만들기" preview=inline}
:::

길가 모서리와 길은 서로 겹쳐 있습니다: `square`은 모서리를 직사각형으로 만들고, `rounded`은 길과 길을 ’정제된 형태’로 만듭니다.

:::example {id="smart-components/segmented/radius" label="길을 둥글게 만들기"}
:::

### 방향

`orientation` • 기본값 `horizontal` • [참조 문서](#속성)

옵션들은 행 또는 열로 배열됩니다. 양쪽 축의 화살표는 모든 방향에서 작동합니다.

:::example {id="smart-components/button-group/options" label="방향" preview=inline}
:::

:::example {id="smart-components/segmented/vertical" label="줄지어 놓인 길" preview=inline}
:::

### 아이콘

`items` • 필드 `icon`, `icon-only` • [참조 문서](#속성)

아이콘은 서명 대신 사용되거나, 서명 앞에 위치합니다.

:::example {id="smart-components/segmented/icons" label="아이콘" preview=inline}
:::

`icon-only`을 지정하면 레이블을 시각적으로 숨깁니다. 각 항목에 `aria-label`도 지정해 화면 낭독기가 읽을 이름을 제공하세요. 목록, 격자, 테마처럼 익숙한 기호만 아이콘 단독으로 사용하세요.

### 전체 너비

`full-width` • 트랙 전용 • [참조 문서](#속성)

길이 컨테이너의 폭만큼 길어지는 길입니다. 구간들이 균등하게 길을 나누어, 스위치가 카드 제목 아래에 위치하도록 합니다.

:::example {id="smart-components/segmented/full-width" label="전체 폭으로" preview=inline}
:::

### 좁은 컨테이너

이 요소는 페이지 크기를 늘리지 않고, 이동하지 않습니다. 요소들이 페이지 안에 맞지 않을 경우, 요소들이 페이지 내에서 자동으로 스크롤됩니다.

:::example {id="smart-components/segmented/narrow" label="여섯 개의 옵션이 좁은 열에 있습니다." preview=inline}
:::

스크롤은 대체 방법입니다. 옵션이 계속 표시되지 않으면, 설명을 줄이거나, 아이콘을 사용하거나, 드롭다운 목록을 활용하세요.

### 자신의 색

도로의 색상, 구간 및 플래그는 `<sf-segmented>` 또는 모든 부모 노드에서 공용 변수를 설정합니다.

:::example {id="smart-components/segmented/variables" label="자신의 변수"}
:::

| 변수 | 지정하는 내용 |
|:---|:---|
| `--sf-button-group-background-color` | 길 포장 |
| `--sf-button-group-padding` | 트랙의 간격, 즉 세그먼트 사이의 공간 |
| `--sf-button-group-radius` | 세그먼트와 플래크를 반올림; 길의 여유 공간 추가 |
| `--sf-button-group-color` | 선택되지 않은 부분의 캡션과 아이콘 |
| `--sf-button-group-plate-background-color` | 플라스틱 삽입 |
| `--sf-button-group-plate-color` | 표지판에 있는 글자, 아이콘, 그리고 숫자 |
| `--sf-button-group-count-color` | 선택되지 않은 구간의 수 |

고정 색상 대신 테마 역할(`--sf-secondary-container`, `--sf-on-secondary`)을 사용해야 양쪽 테마에서 읽을 수 있습니다. 미선택 세그먼트의 레이블과 트랙 배경 간 명암비는 4.5:1 이상이어야 합니다. `radius` 속성이 `--sf-button-group-radius` 변수보다 우선합니다.

## 상태

조작, 클릭, 그리고 렌더 전환은 자체적으로 표시됩니다. 나머지 상태는 속성 및 옵션 필드를 통해 정의됩니다.

### 비활성

`disabled` • [참조 문서](#속성)

컨트롤의 `disabled`은 전체를 비활성화하고 옵션의 `disabled` 플래그는 해당 옵션만 비활성화합니다.

:::example {id="smart-components/button-group/state-disabled" label="접근 불가" preview=inline}
:::

선택 가능한 옵션은 표시되지 않으며, 커서 이를 건너갑니다.

### 로딩 중

`items` • 필드 `loading` • [참조 문서](#속성)

선택 옵션이 준비되는 동안, 옵션은 스피너를 보여주며 클릭되지 않습니다.

:::example {id="smart-components/button-group/loading" label="업로드 옵션" preview=inline}
:::

:::example {id="smart-components/segmented/disabled" label="로딩 중" preview=inline}
:::

스핀너가 아이콘의 위치에 고정되어 있어, 아이콘이 없는 경우에도 텍스트 위로 이동합니다. 따라서 옵션의 너비는 변하지 않습니다. 부하를 해제하려면 `items`을 다시 `loading` 없이 전달하세요.

## 코드에서 사용하기

JavaScript를 사용하여 버튼을 만들고, 듣고, 변경합니다. 일반적인 요소처럼 작동합니다.

### 변형

`items` • [참조 문서](#속성)

변환 데이터는 `items`에서 짧은 기록 또는 JSON 배열 형태로 전달됩니다.

:::example {id="smart-components/button-group/items" label="변형 예시" preview=inline}
:::

간략한 기록 – 여러 옵션이 `|`으로 구분된 문자열이며, 각 옵션은 `::`: 값, 서명 및 플래그 (콤마로 구분) 형태로 존재합니다. 예를 들어 `day::일|year::년::disabled`과 같습니다. 플래그 `icon=이름`는 아이콘을 추가합니다.

| JSON 형식의 필드 | 기능 |
|:---|:---|
| `value`, `label` | 의미와 서명 |
| `icon`, `icon-only` | 서명 전이나 대신에 사용되는 아이콘 |
| `count` | 서명 후의 숫자 |
| `aria-label` | 아이콘만 있는 변형 |
| `disabled`, `loading` | 접근 불가능한 버전과 다운로드 가능한 버전 |
| `lang` | 서명 내용이 페이지의 언어가 아닌 경우: “독일어”는 독일어로 읽힙니다. |

중복되는 값은 반복되지 않습니다. 이미 사용된 값은 무시됩니다.

### 선택

`value` • [참조 문서](#이벤트)

클릭 또는 화살표를 선택하고, 팝업 이벤트를 전송합니다. `change`. `select({value})` 및 `clear()` 방법은 코드에서 선택을 변경하고 동일한 이벤트를 전송합니다.

:::example {id="smart-components/button-group/events" label="선택된 코드" preview=sandbox log_console=true log_open=false}
:::

| `detail` 필드 | 콘텐츠 |
|:---|:---|
| `previous` | 변화 전의 의미; 선택이 없을 경우 빈 문자 |
| `value` | 새로운 의미; `clear()` – 빈 줄 |
| `item` | 선택된 옵션의 데이터; `clear()` – `null` |

현재 선택을 다시 선택하거나 이용 불가능한 항목을 선택해도 아무런 변화가 없습니다. 선택을 유지하고 적용하는 것은 페이지의 기능입니다.

```js
const group = await SF.createAsync('button-group', {
  ariaLabel: '보고 기간',
  appearance: 'segmented',
  items: 'day::일|week::주|month::월',
  value: 'week',
});
document.querySelector('#report-toolbar').append(group);

group.addEventListener('change', (event) => {
  loadReport({period: event.detail.value});
});
```

### 폼 안에서 사용

`name` • [참조 문서](#속성)

`name` 속성을 지정하면 폼을 제출할 때 선택한 값도 전송합니다.

:::example {id="smart-components/button-group/form" label="폼" preview=sandbox log_console=true log_open=false}
:::

폼은 선택한 옵션의 `name=value`을 받습니다. 초기화하면 마크업에 처음 지정한 값으로 돌아가며 비활성화된 컨트롤은 제출 대상에서 제외됩니다.

## 접근성

스위치에는 `aria-label`: 해당 옵션들이 대신할 수 없습니다. 기본적으로 ’테마’라는 이름의 스위치는 기본적으로 제공됩니다. 아이콘만 있는 옵션은 자체적인 레이블 또는 `aria-label`: 레이블은 숨겨져 있지만 화면 음성으로 읽힙니다.

하나의 라디오 그룹(`radiogroup`)으로 동작하며 선택한 옵션이 유일한 Tab 키 정지점입니다. 화살표로 사용 가능한 옵션을 순환하고 Home과 End로 처음이나 마지막 옵션으로 이동합니다. 이동한 옵션은 즉시 선택됩니다.

선택된 옵션은 단순히 색상뿐만 아니라, 화면 안내 시스템이 `aria-checked="true"`을 인식합니다. 트랙 내의 특정 영역에 초점 표시가 그려지며, 인접 영역을 가리지 않습니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `name` | 문자열 | 비어 있음 | — | 폼 필드의 이름: 선택된 값은 폼과 함께 이동하며, 폼을 초기화하면 원래 값으로 돌아갑니다. 접근 불가능한 그룹은 전송되지 않습니다. |
| `theme-switch` | 예/아니요 | 아니요 | — | 테마 전환 기능: 세 개의 아이콘 버튼 – 시스템 테마, 밝은 테마, 어두운 테마, 페이지 언어로 설명이 포함됨. 현재 테마를 표시하고 변경합니다. `items` 별도의 설정이 필요하지 않습니다. |
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 모든 버튼의 크기: `1/3` – 가장 작고, `3` – 가장 큽니다. |
| `height` | 문자열 | `default` | `low`, `default`, `high`, `highest` | `sf-button`과 같은 컨트롤 높이 체계입니다. `size`는 텍스트와 아이콘 크기 및 내부 배율을, `height`은 `low`, `default`, `high`, `highest` 중에서 높이를 지정합니다. 트랙은 같은 크기와 높이의 `sf-button`과 일치하며 버튼 모양은 해당 높이로 `sf-button`을 렌더링합니다. 지원하지 않는 값은 `default`으로 처리하고 콘솔에 경고를 한 번 표시합니다. |
| `scheme` | 문자열 | `primary` | `primary`, `secondary`, `on-surface` | `buttons` 유형의 선택 버튼과 트랙에서 `scheme` 모양을 사용하는 선택 표시의 색상 테마입니다. `buttons` 유형에서는 `secondary`를 `on-surface`로 렌더링하며 해당 이름은 sf-button입니다(C116). |
| `appearance` | 문자열 | `track` | `track`, `buttons` | 전환 컨트롤 모양(D11c)입니다. 기본값 `track`은 반투명 트랙에서 선택한 옵션의 배경을 강조합니다. `buttons`는 테두리 있는 버튼을 맞붙이고 선택한 버튼에 배경색을 채웁니다. 일반 배경의 폼과 패널에서 다른 버튼 옆에 배치하기에 적합합니다. 선택, 키보드 조작, 이벤트는 같습니다. `segmented`과 `default`는 각각 `track`와 `buttons`의 이전 이름입니다. |
| `plate` | 문자열 | `raised` | `raised`, `scheme` | 트랙에서 선택한 옵션 아래에 표시하는 배경입니다. `raised`(기본값)은 그림자를 드리운 중립색 표면으로 밝은 테마에서는 흰색, 어두운 테마에서는 눌림 단계의 배경색을 사용해 어느 위치에서든 트랙보다 밝습니다. `scheme`는 색상 테마로 채운 강조 배경이며 화면에서 이러한 전환 컨트롤 하나를 강조할 때 사용합니다. |
| `backdrop` | 문자열 | `surface` | `surface`, `color`, `media` | 트랙을 배치할 배경입니다. `surface`(기본값)은 페이지, 카드 또는 패널에 사용하며 트랙에 컨테이너 배경색을 적용합니다. `color`는 브랜드 헤더나 색상 막대에 사용하며 트랙과 레이블이 해당 위치의 텍스트 색을 따라갑니다. `media`은 사진 또는 영상에 사용합니다. 양쪽 테마에서 동일하게 흐림 효과가 있는 48% 검은색 트랙과 흰 레이블 및 선택 표시를 적용합니다. |
| `full-width` | 예/아니요 | 아니요 | — | 이 장치(또는 부품)는 트레이의 전체 폭을 차지하며, 옵션들을 균등하게 분배합니다. |
| `radius` | 문자열 | 비어 있음 | 비어 있음, `default`, `square`, `rounded` | 제어 요소의 둥글게 처리, `sf-button`과 유사하게 – 비어있는 경우. 슬라이드(도구)는 버튼과 동일한 값으로 둥글게 처리되며, 슬라이드는 `rounded`와 같이 더 넓은 간격으로 둥글게 처리됩니다 (모두 '알' 모양). |
| `orientation` | 문자열 | `horizontal` | `horizontal`, `vertical` | 방향: `horizontal` – 버튼이 줄을 이루고, `vertical` – 열을 이루도록. 키보드의 화살표도 같은 방식으로 진행됩니다. |
| `disabled` | 예/아니요 | 아니요 | — | 전체 그룹에 접속할 수 없습니다. |
| `invalid` | 예/아니요 | 아니요 | — | 표시된 오류 상태는 오류 그룹의 가장자리 (오류 테두리 또는 버튼 프레임)와 라디오 버튼 그룹의 `aria-invalid` 부분입니다. |
| `error-message` | 문자열 | 비어 있음 | — | 오류 상태일 때 컨트롤 아래에 오류색으로 표시하는 설명입니다. 같은 계열 필드(`sf-input`, `sf-input-choice`)처럼 무엇이 잘못되었는지 기본 컨트롤에 연결해 알려 줍니다. `invalid`가 없으면 표시하지 않습니다. |
| `value` | 문자열 | 비어 있음 | — | 선택된 버튼의 의미 |
| `aria-label` | 문자열 | 비어 있음 | — | 화면 독주를 위한 그룹 이름 |
| `items` | 목록: 객체 | `[]` | 예시 `[{"value":"list","label":"List","icon":"list"},{"value":"grid","label":"Grid","icon":"grid_view"}]`, `[{"value":"all","label":"전체","count":24},{"value":"light","label":"밝은","count":17},{"value":"dark","label":"어두운","count":7}]` | 그룹의 버튼들을 목록으로 표시: 각 `value`, `label`, 원하는 경우 `lang`, `icon`, `count`, `icon-only`, `disabled` 및 `loading`. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 그룹을 위한 CSS 클래스. |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `select(args: object)` | 객체 | 사용 가능한 경우, 값에 따라 버튼을 선택합니다. |
| `clear()` | 객체 | 선택을 촬영합니다. |
| `focus()` | 객체 또는 비어 있음 | 선택된 버튼에 집중하고, 선택이 없을 경우 첫 번째 사용 가능한 버튼으로 이동합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `change` | `{ previous: string, value: string, item: object\|null }` | 선택이 변경되었으며, `select()` 또는 `clear()`을 통해 변경되었습니다. 이러한 변화에 대한 정보도 놓치지 마세요. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-segmented>`, 계약 `smart.segmented` 버전 `1.8.4` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. Studio에서 동작하며 제품에서는 아직 검증하지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 이것은 스위치 그룹처럼 읽힙니다. 설명이 필요하거나 `aria-label`; 키보드에서: `Tab`, `←`, `→`, `↑`, `↓`, `Home`, `End` |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/segmented` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-segmented` |

### 개발자에게

코드 옵션. `items` 코드를 문자열 또는 JSON 배열로 전달하면 속성에 전달됩니다. `SF.create`에 전달된 배열은 공백을 기준으로 값으로 변환됩니다.

**주제:** 테마 전환 기능은 프레임워크 로더를 통해 테마를 변경합니다 (`SF.Loader.setTheme`). 로더가 없는 경우, 테마 변경이 이루어지지 않습니다.

트랙 클래스. 이 기능은 [그룹 버튼](/ko/components/actions/button-group/), `sf-button-group` 블록에 트랙을 그리고, 다음과 같은 클래스를 할당합니다: `sf-button-group--segmented` (형태), `sf-button-group-segment` (세그먼트), `sf-button-group-plate` (보드), `sf-button-group-count` (숫자), 그리고 트랙의 형태, 세그먼트, 보드, 숫자, 그리고 트랙의 형태, 세그먼트, 보드, 숫자 (`--primary`, `--secondary`, `--on-surface`, `--backdrop-color`, `--backdrop-media`, `--plate-raised`, `--radius-*`, `--size-*`, `--full-width`, `--folded`, `sf-button-group-narrow`). 이러한 값들은 `<sf-segmented>`의 속성을 통해 정의됩니다.

이전의 이름. 2027-01-01까지 이전의 `sf-button-group` 태그가 사용되고, `appearance`는 이전의 값 `segmented`와 `default`를 가지며, 새로운 레이아웃은 `sf-segmented`, `track` 및 `buttons`을 사용합니다.

## 함께 보기

- [버튼](/ko/smart/actions/buttons/) — 전환 컨트롤을 구성하는 버튼과 독립적인 동작을 위한 연결형 버튼입니다.
- [버튼 루프](/ko/smart/actions/buttons/#몇-가지-개념들이-반복되는-것) — 하나의 버튼을 누르면 다음 값을 설정합니다.
- [탭](/ko/smart/navigation/tabs/) — 선택에 따라 콘텐츠 패널을 전환하는 경우에 사용합니다.
- [클래스 내의 버튼 그룹](/ko/components/actions/button-group/) — 공통 테두리 안에 독립적인 동작을 배치하는 CSS 클래스입니다.
- [테마](/ko/components/tools/theme/) — 주제 및 버튼의 분류 `sf-theme-button`.
- 활용 예제: [‘스타일: 색상과 테마’](/ko/recipes/edit/brand-theme/), [’목록 상의 패널’](/ko/recipes/find/list-toolbar/), [‘보고서 기간’](/ko/recipes/find/report-period/), [‘시스템 알림 표시줄’](/ko/recipes/notify/system-bar/), [‘레코드 목록’](/ko/recipes/find/resource-list/), [‘알림 목록’](/ko/recipes/notify/notifications/)
