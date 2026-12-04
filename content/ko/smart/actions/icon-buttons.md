---
title: "아이콘 버튼"
description: "작동을 간단한 버튼과 하나의 아이콘 및 사용 가능한 이름으로 시작합니다."
---

# 아이콘 버튼

:badge[sf-button-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.14.2]{variant=outline scheme=on-surface size=1/2}

아이콘이 있는 버튼은 텍스트 대신 하나의 아이콘으로 동작을 실행합니다. 텍스트가 너무 길어 패널이나 표의 행에 사용될 때, 아이콘의 의미가 명확한 경우에 사용합니다. 의문이 있다면 [버튼과 함께 있는 텍스트](/ko/smart/actions/buttons/)을 사용하세요.

JavaScript가 필요 없는 정적 마크업에서는 클래스 기반 [아이콘 버튼](/ko/components/actions/icon-buttons/)을 사용하세요.

## 예제

:::example {id="smart-components/icon-buttons/overview" label="아이콘이 있는 버튼"}
:::

버튼에는 아이콘과 이름이 필요합니다.

```html
<sf-button-icon icon="edit" aria-label="수정"></sf-button-icon>
```

아이디어를 입력하지 않으면, `aria-label`이 필수입니다. 새로운 아이디어를 입력한 후에도 변경할 수 있으며, 버튼이 즉시 이를 반영합니다.

## 사용 시점

- 아이콘이 설명 없이도 명확합니다. 연필, 장바구니, 십자 표시, 세 개의 점 – 모두 그렇습니다. 아이콘을 추측해야 한다면 [버튼과 함께 있는 텍스트](/ko/smart/actions/buttons/)을 참조하세요.
- 공간이 부족합니다. 도구 패널, 표 행, 카드 헤더.
- 반복적인 동작입니다. 표의 각 행마다 같은 버튼이 더 빠르게 인식됩니다.
- 이름은 동작과 객체를 나타냅니다. “삭제”라고 말하는 것이 “쓰레기통”이라고 말하는 것보다 더 정확합니다.

## 외형

형태, 색상, 크기 및 형태는 독립적인 속성으로, [버튼](/ko/smart/actions/buttons/#외형)과 같습니다.

### 모양

`appearance` • 기본값 `default` • [참조 문서](#속성)

이 장면은 어떤 행동이 다른 것들과 비교했을 때 얼마나 중요한지 보여줍니다.

:::example {id="smart-components/icon-buttons/appearance" label="모양" preview=inline}
:::

| 값 | 사용 시점 |
|:---|:---|
| `default` | 주요 기능 |
| `tonal` | 중요하지만, 가장 중요한 것은 아닙니다. |
| `outline` | 주요한 것과 함께 있는 |
| `ghost` | 가장 간단한 형태: 배경이나 테두리가 없는 상태로, 누군가가 추가하기 전까지; 표의 행, 창의 헤더 또는 카드 안의 텍스트 옆 |
| `plain` | 배경이나 프레임 없이 어떤 상태에서도 변경되며, 아이콘의 색상만 변합니다: 다른 요소 내의 아이콘 – 필드 액션, 도움말 표시, 코드 블록 복사, 테이블 헤더의 열 설정 기호 |
| `toggle` | 목록 보기, 패널, 즐겨찾기 같은 도구 모음용 토글입니다. 끄면 배경이 없고 켜면(`pressed`) 연한 기본색 배경과 얇은 테두리가 나타납니다. 아이콘은 윤곽선으로 유지됩니다. |

### 색상 및 상태

`scheme`, `status` • 기본값 `scheme="primary"` • [참조 문서](#속성)

색은 강조 행위를 중립적인 것과 구분하고, 상태는 위험한 것을 나타냅니다.

:::example {id="smart-components/icon-buttons/scheme" label="색" preview=inline}
:::

| 값 | 사용 시점 |
|:---|:---|
| `primary` | 특정 강조 효과 |
| `on-surface` | 무관심한 동작, 줄과 패널에서 |
| `on-surface-variant` | 조금 숨겨진 버튼, 패널의 필드 또는 패널 상단에 위치; `default`과 같은 형태, `on-surface`과 동일 |

`status="danger"`은 삭제 또는 되돌릴 수 없는 동작의 버튼을 오류 색상인 빨간색으로 표시합니다. 동작은 일반 버튼과 같습니다.

### 아이콘

`icon`, `filled`, `kind` • 기본값 `icon="add"` • [참조 문서](#속성)

아이콘은 동작을 나타냅니다. 채워진 아이콘은 활성화된 상태를 표시하고, 닫기 버튼은 자체적인 표시를 만듭니다.

:::example {id="smart-components/icon-buttons/content" label="아이콘" preview=inline}
:::

| 속성 | 기능 |
|:---|:---|
| `icon` | 아이콘 이름 및 재료 상징 |
| `filled` | 동일한 아이콘의 다른 버전: 즐겨찾기에 표시된 |

자식 요소가 `slot="icon"`을 전달합니다.

닫기 버튼은 별도 컴포넌트입니다. [`<sf-button-close>`](/ko/smart/actions/close/)을 참고하세요.

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

크기가 해당 버튼과 버튼이 위치한 필드와 행에 맞춰 조정됩니다.

:::example {id="smart-components/icon-buttons/sizes" label="크기" preview=inline}
:::

| 값 | 사용 시점 |
|:---|:---|
| `1/3` | 가장 빽빽한 부분: 표의 행, 셀 |
| `1/2` | 도구 패널과 컴팩트한 디자인 |
| `1` | 형태, 대화, 패널 |
| `2` | 페이지에서 눈에 띄는 행동 |
| `3` | 가장 중요한 것은 빈 화면의 기능입니다. |

동일한 높이의 아이콘이 있는 버튼과, 동일한 크기의 레이블과 입력 필드가 있습니다.

### 모서리 반경

`radius` • [참조 문서](#속성)

버튼을 인접 요소의 형태에 맞게 조정합니다.

:::example {id="smart-components/icon-buttons/radius" label="모서리 반경" preview=inline}
:::

`square`은 모서리를 직각으로 만들고 `rounded`는 원형 버튼을 만듭니다. 생략하면 다른 컨트롤과 같은 둥근 모서리를 사용합니다.

### 버튼 그룹

`segment` • [참조 문서](#속성)

연관된 동작들이 순차적으로 연결되어 있으며, 마치 여러 부분으로 이루어진 하나의 버튼처럼 보입니다. 각 버튼은 이러한 그룹 내에서 각각의 역할을 수행합니다.

:::example {id="smart-components/icon-buttons/segments" label="버튼에 아이콘이 함께 있는 것"}
:::

`segment`과 접근 규칙은 [버튼](/ko/smart/actions/buttons/#버튼-그룹)에서 설명되어 있습니다. 버튼에서 하나의 옵션을 선택하는 경우, 예를 들어 텍스트 정렬을 선택하는 경우, [세그먼트 컨트롤](/ko/smart/actions/segmented/)을 참조하세요.

### 카운터 및 점

`badge-count`, `badge-dot`, `badge-cap`, `badge-label` • [참조 문서](#속성)

구석에 있는 계산기는 새로워진 것을 알려주고, 점은 새로워진 것이 있는지 알려줍니다.

:::example {id="smart-components/icon-buttons/badge" label="카운터 및 점" preview=inline}
:::

| 속성 | 기능 |
|:---|:---|
| `badge-count` | `0`보다 크고, `0`이 비거나, 비어 있지 않음 |
| `badge-dot` | 숫자가 없는 점: 새로운 것이 있습니다. |
| `badge-cap` | 기본값: `99` 숫자가 기준값을 넘으면 `99+`로 표시됩니다. |
| `badge-label` | 자신의 단어를 ’미리 읽지 않은 것’ 대신 사용하기 위한 형태: `\|`과 `{count}`를 숫자의 위치에 넣기 |

계수가 버튼과 함께 증가하며, `1/3`과 `1/2` 크기에는 점으로 표시됩니다.

:::example {id="smart-components/icon-buttons/badge-sizes" label="크기별 계수" preview=inline}
:::

정확한 숫자는 버튼 이름에 항상 포함됩니다: ’알림, 3개의 읽지 못한 알림’. 카운터 장치 - [기준 요소에 연결한 배지](/ko/components/feedback/badges/#기준-요소에-연결한-배지)

## 상태

버튼을 누르고, 초점 조절 및 작동 상태는 자동으로 표시됩니다. 나머지 상태는 속성을 통해 정의됩니다.

### 비활성

`disabled` • [참조 문서](#속성)

이 버튼은 현재 작업을 수행할 수 없음을 나타냅니다.

:::example {id="smart-components/icon-buttons/state-disabled" label="접근 불가" preview=inline}
:::

그녀는 선택되지 않고, 탭 목록에서 사라졌습니다. 어떤 이유로 동작이 불가능한지 설명해주세요.

### 로딩

`loading` • [참조 문서](#속성)

진행 중인 작업이 진행되는 동안, 버튼은 아이콘의 위치에 스피너를 표시하고, 다시 클릭할 수 없습니다.

:::example {id="smart-components/icon-buttons/loading" label="크기별 다운로드" preview=inline}
:::

스핀너의 크기는 아이콘과 동일하므로 버튼의 크기가 변하지 않습니다. 버튼의 이름은 그대로 유지됩니다. 버튼의 모양은 [스피너](/ko/smart/feedback/spinner/) 모양입니다.

### 켜짐과 꺼짐

`pressed`, `label-pressed` • [참조 문서](#속성)

설정 전환 버튼: 굵은 글씨, 즐겨찾기

:::example {id="smart-components/icon-buttons/toggle" label="토글 버튼" preview=sandbox log_console=true log_open=false}
:::

`pressed` - 버튼이 켜져 있고, `pressed="false"` - 꺼져 있습니다. 속성 없이는 버튼은 스위치가 없습니다. 상태 버튼 자체는 변경되지 않습니다: 페이지가 스위치합니다.

보기나 패널을 전환하는 버튼 모음에는 `appearance="toggle"`을 사용하세요. 켜진 버튼은 연한 기본색 배경과 안쪽의 1px `primary` 테두리로 표시하며 아이콘은 윤곽선을 유지합니다. 색상 외에 테두리로도 상태를 구별할 수 있습니다.

```html
<sf-button-icon appearance="toggle" pressed icon="view_list" aria-label="목록"></sf-button-icon>
<sf-button-icon appearance="toggle" pressed="false" icon="grid_view" aria-label="카드"></sf-button-icon>
```

버튼 이름이 상태를 나타내면, `label-pressed` “추가”는 “제거”로 변경됩니다. 버튼이 활성화된 동안에 말이죠. 버튼의 눌린 상태는 유지되지만, 화면 안내는 “눌림” 대신 새로운 이름을 읽습니다.

```html
<sf-button-icon pressed="false" icon="star" aria-label="즐겨찾기에 추가하기" label-pressed="선택에서 제거하기"></sf-button-icon>
```

```js
const bold = document.querySelector('#bold');

bold.onClick(() => {
  bold.pressed = !bold.pressed;
  editor.setBold(bold.pressed);
});
```

### 몇 가지 개념들이 반복되는 것

`cycle`, `theme-cycle`, `value` • [참조 문서](#속성)

하나의 버튼이 여러 값을 순환합니다. 각 클릭은 다음 값으로 이동하며, 마지막 값 다음은 다시 첫 번째로 돌아갑니다. 이는 목록의 반복, 페이지의 주제를 나타냅니다. 예를 들어 버튼을 누르면 ’`change`’ 이벤트가 표시됩니다.

:::example {id="smart-components/icon-buttons/cycle" label="버튼 루프" preview=sandbox log_console=true log_open=false}
:::

사이트의 설명서에서 예시를 통해 주제를 제공하기 때문에, 예시 내의 ’주제’ 버튼은 실제 주제를 변경하지 않으며, `change`은 아무것도 보내지 않습니다. 여러분의 페이지에서 각 클릭은 다음 주제를 설정합니다.

`cycle`은 `{value, label, icon, pressed?}` 값 목록이고 `value`은 현재 값입니다. 이름과 아이콘은 현재 값(예: ‘반복: 한 곡’)을, 툴팁은 현재 값과 다음 값을 알려 줍니다. 순환에는 `aria-label`가 필요하지 않습니다. 누르면 `{previous, value, item}`을 포함한 `change` 이벤트가 발생합니다.

```html
<sf-button-icon value="off" cycle='[{"value":"off","label":"재부팅: 꺼짐","icon":"repeat"},{"value":"one","label":"반복: 한 곡","icon":"repeat_one","pressed":true}]'></sf-button-icon>
<sf-button-icon theme-cycle></sf-button-icon>
```

`theme-cycle` — 페이지 테마 전환 기능, [버튼](/ko/smart/actions/buttons/#몇-가지-개념들이-반복되는-것)와 동일한 방식. `pressed`와 `label-pressed`는 `cycle` 근처에서 작동하지 않습니다.

## 코드에서 사용하기

JavaScript를 사용하여 일반적인 요소처럼 버튼을 생성하고, 듣고, 설정합니다.

### 클릭

`native-type` • 기본값 `button` • [참조 문서](#속성)

누르면 `click` 이벤트가 발생합니다. `native-type="submit"`가 있는 버튼은 일반 제출 버튼처럼 폼을 제출합니다.

:::example {id="smart-components/icon-buttons/press" label="압력과 형태" preview=sandbox log_console=true log_open=false}
:::

`onClick(handler)`은 `click` 이벤트를 구독하고 요소를 반환합니다.

### 특성 및 방법

| 특성 또는 방법 | 기능 |
|:---|:---|
| `loading`, `disabled`, `pressed` | 상황: `true` 또는 `false` |
| `setDisabled(true)` | 버튼을 비활성화하고 요소를 반환합니다. |
| `dataAttributes` | 태그에 작성한 `data-*` 속성 |

나머지는 [참조 자료](#메서드)에 있습니다.

```js
const remove = await SF.createAsync('icon-button', {
  icon: 'delete',
  appearance: 'ghost',
  scheme: 'on-surface',
  ariaLabel: '행을 삭제하세요.',
});
row.querySelector('.row-actions').append(remove);
remove.onClick(() => deleteRow(row));
```

## 접근성

각 버튼에는 `aria-label`에서 이름을 지정해야 합니다. 아이콘만으로는 충분하지 않습니다. 버튼이 여러 개인 경우, 각 버튼의 대상도 함께 명시해야 합니다. 예를 들어 ’행 삭제’라고 명시하는 것이 ’쓰레기통’이라고 말하는 것보다 좋습니다. 화면 음성 안내 기능에서는 아이콘은 숨겨져 있습니다.

내부의 버튼이 포커스를 받습니다. Tab, Enter, 그리고 스페이스바를 누르면 해당 버튼에 포커스가 고정됩니다. 키보드 사용 시 포커스가 보이지만, 마우스로 클릭하면 나타나지 않습니다. 코드에서 제공하는 메서드를 사용하여 포커스를 설정합니다.

```js
document.querySelector('sf-button-icon').focus();
```

버튼은 상태를 `aria-pressed`을 통해 알려주므로, 켜졌을 때 이름이 변경되지 않습니다.

버튼은 이름을 SIMAI Framework 툴팁으로 표시합니다. 포인터를 멈추고 0.5초가 지나거나 키보드 포커스를 받는 즉시, 또는 터치로 길게 누르면 열리고 `Escape`로 숨깁니다. `tooltip`는 툴팁 텍스트를 지정하고 `tooltip="off"`은 이름이 옆에 표시된 버튼 등의 툴팁을 끕니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `kind` | 문자열 | `icon` | `icon`, `close` | 버튼의 기능: `icon` — 일반적인 동작, `close` — 닫기. |
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 아이콘 크기와 요소의 크기 단계입니다. 기본값은 `1`입니다. 본문 행의 값 옆에서는 그 행의 단계를 지정하세요(`1/2` 텍스트 옆의 `size="1/2"`는 32, 아이콘 20이며 `1` 텍스트 옆의 `1`는 40, 아이콘 24입니다). 버튼 행이나 필드 안에서는 해당 크기를 따르며 밀도를 바꾸면 행과 함께 크기가 바뀝니다(C103). |
| `height` | 문자열 | `default` | `low`, `default`, `high`, `highest` | `sf-button`과 같은 높이 체계입니다. `size`는 아이콘과 내부 배율을, `height`은 `low`, `default`, `high`, `highest` 중 높이 단계를 지정합니다. 기본 크기와 그 전후 단계이며 네 방향에 같은 여백이 적용되어 버튼은 정사각형입니다. 데스크톱에서는 1/3이 24/28/32/40, 1/2이 28/32/40/48, 1이 32/40/48/56, 2가 40/48/56/68, 3이 48/56/68/80입니다. 휴대전화에서는 각각 20/24/28/36, 24/28/36/44, 28/36/44/52, 36/44/52/64, 44/52/64/76입니다. 조밀한 영역(`data-sf-density`)에서는 한 단계 낮아집니다. `kind="close"`도 같은 높이를 사용하며 목록에 없는 값은 `default`으로 처리합니다. |
| `appearance` | 문자열 | `default` | `default`, `tonal`, `outline`, `ghost`, `plain`, `toggle` | 아이콘 버튼의 종류: `default` (채우기가 있는), `tonal`, `outline`, `ghost` (채우기나 테두리가 없이, 지시자나 키보드가 없을 때), 그리고 `plain` (채우기나 테두리가 없이, 어떤 상태에서도 변경되는 아이콘 – `on-surface-variant` 휴식 상태, `on-surface` 지시자에 의해, `primary` 클릭 시 – 다른 요소 내의 아이콘, 필드 동작, 제목의 도움말 표시, 코드 블록 복사); `plain` 버튼은 모든 디자인과 상태에서 중립적입니다. `toggle` – 제어 줄에 있는 ’켜기/끄기’ 버튼, 배경으로 상태를 표시하며 아이콘 대신 사용; 꺼진 상태 – 중립적 `ghost` (채우기 없음, 아이콘 `on-surface-icon`, 지시자에 의해 표시), 켜진 상태 (`pressed`) – 부드러운 `primary-container` 및 내부 1px의 얇은 테두리 `primary`; 모든 디자인과 상태에서 중립적입니다. `link` – 이전 이름 `ghost`; `surface` 제거되고 `tonal`, `on-surface` 디자인을 사용하여 표시됩니다. 위험한 아이콘 버튼 – `default`, `outline` 또는 `ghost`: `tonal` 및 `surface`, `danger` 상태로 `outline`까지, 2027-01-01까지 경고 메시지가 콘솔에 표시됩니다. |
| `scheme` | 문자열 | `primary` | `primary`, `on-surface`, `on-surface-variant` | 버튼 색상 (C15): `primary` – 기본, `on-surface` – 중립, 텍스트 색상, `on-surface-variant` – 부드러운 중립: 창의 헤더, 테이블 행, 필드 지우기; 마우스를 올리면 아이콘이 어두워집니다 (`on-surface`). `on-surface-variant`로 채워진 버튼은 `on-surface`와 같이 그려집니다: 어두운 배경에서는 더 어겨질 수 없습니다. `secondary`는 제거되고 `on-surface-variant`와 같이 그려집니다. 어떤 동작을 나타내는지 `status`가 알려줍니다. 설정된 상태가 색상보다 중요합니다. |
| `status` | 문자열 | 비어 있음 | 빈 값, `danger` | 위험 버튼: 위험은 삭제, 제거, 또는 영구적인 변화를 일으키는 버튼입니다. 오류를 나타내는 버튼은 빨간색으로 표시되며, 주요 버튼과 정확히 동일하게 작동합니다. ’error’는 버튼의 이전 이름이며, ’danger’는 버튼 아이콘의 유일한 상태입니다. 성공, 경고, 정보 버튼은 존재하지 않으며, ’danger’는 다른 단어로 상태를 나타내고, 한 번 페이지에 경고합니다. |
| `segment` | 문자열 | 비어 있음 | 비어 있음, `start`, `middle`, `end` | 그룹 내 버튼의 위치; 그룹이 자동으로 설정합니다. |
| `icon` | 문자열 | `add` | — | 예시로 ’`edit`’이라는 이름의 버튼 아이콘. |
| `filled` | 예/아니요 | 아니요 | — | 채색된 아이콘 대신 선명한 아이콘을 사용합니다. |
| `radius` | 문자열 | 비어 있음 | 비어 있음, `default`, `square`, `rounded` | 모서리 처리: `square` – 직선, `rounded` – 완전히 둥근. |
| `loading` | 예/아니요 | 아니요 | — | 로딩 중입니다: 아이콘 대신 회전하는 표시가 나타나고, 버튼을 누를 수 없습니다. |
| `disabled` | 예/아니요 | 아니요 | — | 버튼이 사용 불가능합니다. |
| `native-type` | 문자열 | `button` | `button`, `submit`, `reset` | 버튼의 기능은 다음과 같습니다: `button` – 아무것도 없음, `submit` – 전송, `reset` – 초기화. |
| `href` | 문자열 | 비어 있음 | — | 주소: 버튼 아이콘이 `<a href>`의 방식으로 링크를 그립니다. 이는 sf-button의 `href`와 동일합니다 (표의 끝에 있는 ’다운로드 &lt;이름&gt;’ - 실제 파일 링크). 상대적 주소, 애노, HTTP(S), mailto 또는 tel; 다른 모든 방식은 버튼을 그립니다. native-type, pressed 및 루프는 작동하지 않습니다. 링크가 disabled 또는 loading 상태일 경우, `href`가 없고 `aria-disabled`를 사용합니다. 이름은 `aria-label`과 같습니다. |
| `target` | 문자열 | 비어 있음 | — | 링크가 열리는 곳은 일반 링크의 `target`와 같습니다: `_blank` - 새 탭에서. |
| `rel` | 문자열 | 비어 있음 | — | 링크의 동작 방식은 `<a rel>`과 같습니다. 새 탭에서 열리는 링크는 (_blank)를 사용하지만, ’noopener noreferrer’을 지정하지 않으면 ’noopener noreferrer’으로 표시됩니다. 버튼에는 아무것도 표시되지 않습니다. |
| `download` | 문자열 | 비어 있음 | — | 링크(href)를 사용하여 파일을 다운로드하는 경우, `<a download>`: 저장될 이름 또는 서버에서 지정된 이름으로 저장됩니다. 버튼에는 내용이 표시되지 않습니다. |
| `badge-count` | 문자열 | 비어 있음 | — | 버튼 배지에 표시할 숫자입니다(예: `5`). `0`이거나 비어 있으면 배지를 숨깁니다. `badge-cap`보다 크면 ‘99+’처럼 표시합니다. 화면 낭독기와 툴팁은 정확한 숫자를 제공합니다. `1/3` 및 `1/2` 크기의 버튼에는 숫자 대신 점이 표시됩니다. |
| `badge-dot` | 예/아니요 | 아니요 | — | 버튼 위의 표시 – ’새로운 것’, 숫자는 없음. `badge-count`이 지정되면, 해당 위치에 표시됩니다. 화면 안내는 ’새로운 것이 있습니다’라고 말합니다. 다른 내용은 `badge-label`에서 설정합니다. |
| `badge-cap` | 정수 | `99` | 1부터 | 배지 최대 표시값입니다. 초과하면 ‘99+’처럼 더하기 기호를 붙입니다. |
| `badge-label` | 문자열 | 비어 있음 | — | 스크린 리더와 도움말에서 사용할 배지 문구입니다. 점은 ‘새 항목 있음’처럼 전체 문구를 지정합니다. 숫자는 `{count}`을 숫자 자리에 두고 언어별 수량 표현을 ‘\|’로 나눕니다(예: `{count} 새 항목\|{count} 새 항목\|{count} 새 항목`). |
| `pressed` | 예/아니요 | 아니요 | — | 토글 버튼을 켰는지 지정합니다. 내부 버튼은 `aria-pressed`을 제공하고 눌림 상태에서는 `primary-container` 배경과 해당 글자색을 사용합니다. `outline` 토글의 테두리는 유지되며 `ghost`에는 테두리가 없습니다. 아이콘은 채워집니다. 중립색 토글에는 `outline` 또는 `ghost`을 적용하며 채워진 버튼(`default`)은 모든 색상 테마에서 해당 눌림 색상과 채운 아이콘을 사용합니다. `toggle` 유형을 켜면 `primary-container`와 1px 안쪽 `primary` 테두리를 적용하고 아이콘은 윤곽선을 유지합니다. 다른 유형은 `aria-pressed`과 함께 원래의 모양을 유지하고 토글이 아니라는 콘솔 메시지를 한 번 표시합니다. 여러 항목 중 하나를 고를 때는 sf-segmented을 사용하세요. `pressed="false"`는 꺼짐이며 속성이 없으면 일반 버튼이므로 토글 상태를 알리지 않습니다. |
| `label-pressed` | 문자열 | 비어 있음 | — | 화면 안내 문구 제목, 전환 상태일 때 사용될 예시: ’선택 해제’ 대신 ’선택 추가’. 상태가 설정되어 있다면, 해당 이름이 자동으로 표시됩니다. |
| `tooltip` | 문자열 | 비어 있음 | — | 아이콘 버튼은 Framework 툴팁(C160 (1))으로 이름을 표시합니다. 포인터가 0.5초간 멈추거나 키보드 포커스를 받거나 터치로 길게 누르면 버튼 아래에 나타납니다. 화면 아래쪽에서는 위로 열리며 Escape 또는 버튼 누르기로 닫힙니다. 문구는 이름(`aria-label`, 켜진 토글의 이름, 순환 옵션의 현재 값과 다음 값) 또는 페이지가 지정한 호스트의 `title`입니다. 후자의 경우 브라우저 기본 툴팁을 표시하지 않습니다. 툴팁은 처음 포인터를 올리거나 포커스를 주거나 길게 누를 때 생성합니다. 페이지가 `data-tooltip`로 자체 툴팁을 연결했으면 그대로 사용합니다. `"off"`는 툴팁을 끕니다. 이름이 옆에 표시되거나 자체 설명을 여는 버튼(sf-help-mark의 ‘?’)에 사용합니다. |
| `theme-cycle` | 문자열 | 비어 있음 | — | 준비된 테마 전환 기능: 누르면 다음 테마로 이동합니다. 빈 속성은 소유자 순서대로 세 가지 값을 가집니다: 첫째, 현재 보이는 테마의 반대, 둘째, 다른 테마, 그리고 “시스템과 동일” (D11d); `"light dark"` – 두 개의 값, 각 누름은 현재 보이는 테마를 변경합니다. `contrast`, `light_mode` 및 `dark_mode` 아이콘은, 단어는 페이지 언어 (“테마: 밝은. 누르면 어두운”). `cycle` 근처에서는 작동하지 않습니다. |
| `value` | 문자열 | 비어 있음 | — | 현재 루프의 값 (`value`); 누르는 동작은 다음 값을 기록합니다. 속성에서 읽거나 `change`: 속성 `value`에서 계속해서 설정 객체를 제공합니다. |
| `aria-label` | 문자열 | 비어 있음 | — | 화면 안내 문구 |
| `button-attributes` | 객체 | — | — | 자신만의 프로젝트 템플릿에서 버튼의 속성을 정의합니다. 이 속성은 기본적으로 내장된 디자인을 사용하지 않습니다. |
| `cycle` | 목록 | `[]` | 예: `[{"value":"off","label":"꺼짐","icon":"repeat"},{"value":"all","label":"전체 목록","icon":"repeat","pressed":true},{"value":"one","label":"한 곡","icon":"repeat_one","pressed":true}]` | 하나의 버튼, 여러 가지 값 (D11d): 목록 `{value, label, icon, pressed?}`, 버튼을 누르면 계속 회전합니다. `value`는 현재 값입니다. 이름과 아이콘은 현재와 다음 값을 나타냅니다. 버튼을 누르면 새로운 값이 정중하게 알리고, 그 다음 `change`와 `{previous, value, item}`가 옵니다. 이것은 스위치(전환기)가 아닙니다. `pressed`와 `label-pressed`는 이 버튼 옆에 영향을 미치지 않습니다. 콘솔에는 하나의 경고 메시지가 표시됩니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 버튼을 위한 CSS 클래스. |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `setButtonAttributes(attributes?: object)` | 객체 | 자신만의 프로젝트 템플릿에서 버튼의 속성을 정의하지만, 내장된 방식으로 표시하지 않습니다. 태그를 반환합니다. |
| `onClick(handler: function, options?: object\|boolean)` | 객체 | 태그의 `click`를 구독합니다. 태그를 반환합니다. |
| `onFocus(handler: function, options?: object\|boolean)` | 객체 | 태그의 `focusin`를 구독합니다. 태그를 반환합니다. |
| `onBlur(handler: function, options?: object\|boolean)` | 객체 | 태그의 `focusout`를 구독합니다. 태그를 반환합니다. |
| `onMouseEnter(handler: function, options?: object\|boolean)` | 객체 | 태그의 `mouseenter`를 구독합니다. 태그를 반환합니다. |
| `onMouseLeave(handler: function, options?: object\|boolean)` | 객체 | 태그의 `mouseleave`를 구독합니다. 태그를 반환합니다. |
| `setDisabled(nextValue?: boolean)` | 객체 | 버튼을 사용할 수 없는 버튼 (`true`) 또는 다시 사용할 수 있는 버튼 (`false`)으로 만듭니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `change` | `{ previous: string, value: string, item: object\|null }` | 사용자가 누르면, (`cycle` 또는 `theme-cycle`) 버튼의 순환이 다음 값으로 이동하며, `press` 이후 나타난 후 나타납니다. 테마의 순환이 적용된 후 버튼을 보냅니다. 순환이 적용되지 않은 경우 버튼을 보내지 않습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-button-icon>`, 계약 `smart.button-icon` 버전 `1.14.2` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 쉽게 누르듯이 작동합니다. 서명이나 `aria-label`이 필요합니다. 키보드에서: `Tab`, `Enter`, `스페이스` |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/button-icon` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-button-icon` |

### 개발자에게

데이터 속성. `data-*` 속성은 내부 버튼 내부에 위치하며, 크기, 포커스 및 클릭 기능을 가지고 있습니다. 따라서 `[data-…]` 선택자는 정확히 해당 버튼만을 찾습니다. 자체 영역의 태그는 없으며, `closest('sf-button-icon')`으로 연결됩니다. 버튼 내부에서만 제거되는 속성은 다음 렌더링 시 복구됩니다. 제거는 `removeHostDataAttribute` 메서드를 사용하여 수행합니다.

```js
const inner = menu.querySelector('[data-search-toggle]'); // 내부 버튼
const tag = inner.closest('sf-button-icon');              // 스스로 테이그
tag.dataAttributes.searchToggle;                          // 속성 값
```

`focus()`과 `blur()`은 태그 내부에 있는 버튼을 통해 전달됩니다.

## 함께 보기

- [버튼](/ko/smart/actions/buttons/) — 레이블이 있는 버튼입니다.
- [닫기 버튼](/ko/smart/actions/close/) — 창, 패널 또는 메시지를 닫는 × 버튼입니다.
- [클래스에 아이콘이 있는 버튼](/ko/components/actions/icon-buttons/) - 정적 표시에 있는 동일한 버튼.
- 활용 예제: [‘관리자 화면 골격’](/ko/recipes/navigate/admin-frame/), [‘게시물 카드’](/ko/recipes/edit/record-card/), [‘복사’](/ko/recipes/notify/copy/), [‘알림 목록’](/ko/recipes/notify/notifications/), [‘삭제’](/ko/recipes/remove/delete/), [사이트 헤더](/ko/recipes/navigate/site-header/)
