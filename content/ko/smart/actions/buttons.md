---
title: "버튼"
description: "버튼, 레이블, 아이콘 및 로딩 상태로 동작을 시작합니다."
---

# 버튼

:badge[sf-button]{value=1.20.0 variant=outline scheme=on-surface size=1/2}

버튼은 저장, 제출, 창 열기 같은 동작을 실행합니다. 속성으로 모양, 색상, 크기, 아이콘, 로딩 표시를 설정하세요. 템플릿이나 코드에서 버튼을 만들고 실행 중에 상태를 변경할 때 사용합니다.

JavaScript가 필요 없는 정적 마크업에서는 클래스 기반 [버튼](/ko/components/actions/buttons/)을 사용하세요.

## 예제

:::example {id="smart-components/buttons/overview" label="나란히 배치한 버튼"}
:::

버튼을 만들려면 레이블만 지정하면 됩니다.

```html
<sf-button text="저장"></sf-button>
```

텍스트 안에 태그 내부에 전달하거나, `slot="text"` 요소를 사용하여 전달할 수 있습니다.

## 사용 시점

- 버튼 또는 링크. 저장, 전송, 창 열기 – 버튼. 다른 페이지로 이동 – 링크; 버튼처럼 보이도록 할 수 있습니다 ([링크를 버튼 형태로 제공](#링크-버튼) 참조).
- 한 가지 주요 기능이 화면에 표시됩니다. `default`은 이 화면을 열기 위한 특정 동작을 가지며, 다른 항목들은 `tonal`, `outline` 또는 `ghost`와 같은 더 간단한 형태로 제공됩니다.
- 설명 – 동사. “저장”, “보고 전송”, “OK” 또는 “예”가 아닌, 설명은 버튼을 누르면 일어날 일을 나타냅니다.
- 위험한 행동. `status="danger"`을 삭제하고, 삭제될 내용을 명시합니다: ’프로젝트 삭제’.

## 자주 하는 작업

### 저장 및 로딩

요청이 처리되는 동안, 버튼이 회전 표시를 하고 클릭할 수 없습니다.

```js
const save = document.querySelector('#save');

save.addEventListener('sf-button-press', async () => {
  save.loading = true;
  try {
    await saveProfile();
  } finally {
    save.loading = false;
  }
});
```

### 삭제

빨간색 `danger`과 함께 경고 문구가 표시되어, 해당 행동을 취소할 수 없음을 알려줍니다.

```html
<sf-button status="danger" icon-start="delete" text="프로젝트 삭제"></sf-button>
```

위험한 버튼은 세 가지 유형이 있습니다. 프레임 (`appearance="outline"`) - 단지 확인을 열 수있는 버튼입니다. 황금 (`default`) - 창의 마지막 확인입니다. 목록 또는 테이블의 라인에있는 표지판은 아이콘을 가진 `ghost`입니다.

### 메뉴가 있는 버튼

`menu` • [참조 문서](#속성)

버튼에 주요 기능이 없을 경우, 여러 선택지가 있을 때, `menu`은 메뉴 버튼으로 작동합니다. 클릭하면 [상황에 맞는 메뉴](/ko/smart/navigation/context-menu/) 아래에 나타나고, 버튼 끝에 화살표가 표시됩니다. 선택된 항목은 `sf-button-select`을 통해 `{id, entry}`에서 이벤트로 전달됩니다. `sf-button-press`와 같은 버튼은 아무것도 보내지 않습니다. 이러한 항목들은 컨텍스트 메뉴의 동일한 항목을 사용합니다.

```js
const exportButton = document.querySelector('#export');
exportButton.menu = [
  {id: 'xlsx', text: '표 Excel', icon: 'table_view'},
  {id: 'csv', text: '텍스트와 구분', icon: 'description'},
];
exportButton.addEventListener('sf-button-select', (event) => download(event.detail.id));
```

:::example {id="smart-components/buttons/menu" label="파일 형식 선택" preview=sandbox log="sf-button-select" log_console=true log_open=false}
:::

### 분할 버튼

`split`, `menu` • [참조 문서](#속성)

반복적인 작업과 드물게 사용되는 작업들을 위한 분할된 버튼입니다. 레이블이 있는 부분은 반복적인 작업을 수행하고 `sf-button-press`을 표시합니다. 화살표가 있는 부분은 드물게 사용되는 메뉴를 열고, 선택은 `sf-button-select`로 진행됩니다. 메뉴의 주요 기능은 중복되지 않습니다. 두 부분은 동일한 높이로 서로 맞닿아 1px의 간격을 가지며, 순차적으로 포커스를 받습니다.

주요 버튼과 일반 버튼으로 나뉩니다 (`default` 및 `primary`). 여러 번 반복되는 동작이 두 가지라면 두 개의 버튼을 사용하고, 그렇지 않은 경우 메뉴 버튼을 사용합니다 (`outline` 및 `on-surface`).

:::example {id="smart-components/buttons/split" label="’상품 추가’ 및 ’저장’과 다른 옵션" preview=sandbox log="sf-button-press sf-button-select" log_console=true log_open=false}
:::

### 링크 버튼

입력 시, 새 탭 생성, 또는 주소를 마우스 오버했을 때 링크처럼 작동합니다. 이 예시는 링크로 이동하는 것이 아니라, 해당 주소를 기록합니다.

:::example {id="smart-components/buttons/link" label="링크" preview=sandbox log_console=true log_open=false}
:::

```html
<sf-button href="/ko/guide/" appearance="outline" text="가이드"></sf-button>
```

링크는 상대 경로, 어, HTTP 및 HTTPS, 이메일 및 전화로 변경됩니다. 반면 FTP와 같은 다른 방식은 버튼만 남게 됩니다. 접근 불가능한 링크와 다운로드 링크는 클릭할 수 없습니다.

### 폼 전송

이 버튼은 자신의 이름과 값을 함께 전달합니다. 일반적인 버튼과 동일하게 작동합니다.

:::example {id="smart-components/buttons/form" label="폼" preview=sandbox log_console=true log_open=false}
:::

참고: `native-type="submit"` 버튼을 누르면 양식이 전송되지 않습니다 – 기본적으로 해당 버튼의 유형은 `button`입니다.

## 외형

버튼의 종류, 색상, 크기 및 형태는 독립적인 속성을 가집니다. 각 버튼마다 고유한 값을 가집니다.

### 모양

`appearance` • 기본값 `default` • [참조 문서](#속성)

이 장면은 어떤 행동이 다른 것들과 비교했을 때 얼마나 중요한지 보여줍니다.

:::example {id="smart-components/buttons/appearance" label="모양" preview=inline}
:::

| 값 | 사용 시점 |
|:---|:---|
| `default` | 주요: 화면의 핵심 기능, 일반적으로 하나 |
| `tonal` | 부드러운: 중요하지만, 가장 중요한 것은 아닙니다. |
| `outline` | 일반적인: 부차적인 행동, ’되돌아가’, ’변경’ |
| `ghost` | 조용하고, 배경이나 테두리가 없이 나타나는 것. 다른 옵션이 적용될 때까지는 표시되지 않으며, 표의 행이나 텍스트 옆에 나타납니다. |
| `plain` | 배경이나 프레임 없이, 어떤 상태에서도 – 심지어 마우스를 올릴 때에도: 텍스트 또는 필드 옆에 있는 간단한 텍스트 도구; 마우스를 서명 옆에 올리면 선이 나타납니다. |

도구 모음에, 색 배경 또는 이미지에서 `tonal`과 `scheme="on-surface"`를 사용하세요.

배경이 없는 작은 버튼, 어떤 상태에서도 – 예를 들어, 테이블 헤더의 오디오 설정 기호 –는 [버튼-아이콘](/ko/smart/actions/icon-buttons/#모양)과 `appearance="plain"`로 구성됩니다.

### 색상 및 상태

`scheme`, `status` • 기본값 `scheme="primary"` • [참조 문서](#속성)

색은 강조 행위를 중립적인 것과 구분하고, 상태는 위험한 것을 나타냅니다.

:::example {id="smart-components/buttons/scheme" label="색" preview=inline}
:::

| 값 | 사용 시점 |
|:---|:---|
| `primary` | 특정 강조 효과 |
| `on-surface` | 주요 기능 주변의 중립적인 동작: “취소” 형태로 `ghost`, 패널 |
| `on-surface-variant` | 필드가 비슷한 버튼: 필 근처에서 검색, `outline` 또는 `tonal` 형태로. `default` 형태는 `on-surface`와 동일합니다. |

`status="danger"` 모든 색상 위에 오류의 빨간색으로 버튼을 칠 : 제거 및 돌이킬 수없는 행동을 위해.

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

크기가 해당 버튼과 버튼이 위치한 필드와 행에 맞춰 조정됩니다.

:::example {id="smart-components/buttons/sizes" label="크기" preview=inline}
:::

| 값 | 사용 시점 |
|:---|:---|
| `1/3` | 가장 빽빽한 부분: 표의 행, 셀 |
| `1/2` | 도구 패널과 컴팩트한 디자인 |
| `1` | 형태, 대화, 패널 |
| `2` | 페이지에서 눈에 띄는 행동 |
| `3` | 주요 기능은 빈 화면 또는 프리뷰의 동작 |

동일한 크기와 높이를 가진 버튼과 입력 필드: 줄에서 필드에 동일한 크기를 사용하세요.

### 높이

`height` • 기본값 `default` • [참조 문서](#속성)

버튼의 높이는 변경되지만, 텍스트와 아이콘의 크기는 `size`에서 설정된 대로 유지됩니다. 버튼이 다른 높이의 버튼과 수평으로 맞추거나, 큰 텍스트 없이 눈에 띄게 하려면 사용하세요.

:::example {id="smart-components/buttons/height" label="높이" preview=inline}
:::

| 값 | `size="1"`일 때 높이 | 사용 시점 |
|:---|:---|:---|
| `low` | 32 | 밀도가 높은 표 및 패널 |
| `default` | 40 | 대부분의 경우 |
| `high` | 48 | 크게 강조할 단일 동작 |
| `highest` | 56 | 가장 크게 강조할 단일 동작 |

측면 여백은 높이가 증가함에 따라 함께 증가하기 때문에, 아이콘과 가장자리 사이의 거리는 변하지 않습니다. 좁은 영역 (`data-sf-density="compact"`)에서는 모든 단계가 한 칸 아래로 이동합니다. 높이는 클래스 버튼으로 설정됩니다: `height`는 `sf-button--height-{값}`로 설정되어 있으며, 이는 [버튼](/ko/components/actions/buttons/#높이) 페이지에서 설명되어 있습니다.

### 모서리 반경

`radius` • [참조 문서](#속성)

버튼을 인접 요소의 형태에 맞게 조정합니다.

:::example {id="smart-components/buttons/radius" label="모서리 반경" preview=inline}
:::

`square`는 회전을 제거하고, `rounded`는 끝을 완전히 회전합니다. 속성이없는 버튼은 모든 제어 요소처럼 회전합니다.

### 전체 너비

`full-width` • 기본값: 없음 • [참조 문서](#속성)

버튼은 컨테이너의 전체 너비를 차지하고, 텍스트와 아이콘은 중앙에 배치됩니다. 좁은 열에서 버튼들이 서로 아래에 위치하는 경우, 예를 들어 전화에서 입력 양식, 슬라이더 또는 카드에서 버튼들이 나란히 배치될 때 사용됩니다.

:::example {id="smart-components/buttons/full-width" label="전체적으로, 또는 최대한으로" preview=inline}
:::

이 높이는 변하지 않습니다. 버튼의 크기는 자체 레이블의 크기에 따라 결정됩니다.

### 아이콘

`icon-start`, `icon-end` • [참조 문서](#속성)

아이콘은 동작을 한눈에 파악할 수 있도록 도와줍니다. 서명 전이나 후에 위치합니다.

:::example {id="smart-components/buttons/icons" label="아이콘" preview=inline}
:::

| 속성 | 아이콘이 어디에 있나요? | 사용 시점 |
|:---|:---|:---|
| `icon-start` | 서명하기 전에 | 다음과 같은 방식으로 알 수 있습니다: ’다운로드’ 또는 ’추가’ 아이콘으로 표시됩니다. |
| `icon-end` | 텍스트 뒤 | 다음 버튼을 눌러 계속 진행하거나, 목록을 표시합니다: ’다음’, ’더 보기’ |

```html
<sf-button text="보고서 다운로드" icon-start="download"></sf-button>
```

하나의 아이콘은 더 간결하게 표현할 수 있습니다: `icon` 및 측면 `icon-position`. 해당 이미지는 자손 요소 `slot="icon-start"` 또는 `slot="icon-end"`를 통해 전달됩니다. 레이블 없는 버튼은 [아이콘 버튼](/ko/smart/actions/icon-buttons/)입니다.

### 버튼 그룹

`segment` • [참조 문서](#속성)

관련된 행동들은 서로 연결되어 있으며, 마치 여러 부분으로 이루어진 하나의 버튼처럼 보입니다.

:::example {id="smart-components/buttons/segments" label="버튼 그룹"}
:::

| 값 | 사용 시점 |
|:---|:---|
| `start` | 그룹의 첫 번째 버튼 |
| `middle` | 어떤 버튼이든 첫 번째와 마지막 버튼 사이의 어느 버튼이든. |
| `end` | 마지막 그룹 버튼 |

그룹에 필요한 `role="group"` 및 일반 이름은 `aria-label`입니다. `segment`의 속성은 행동에 적합합니다 : 각 버튼은 자신의. 그룹에서 하나의 옵션을 선택하는 경우, 준비된 [세그먼트 컨트롤](/ko/smart/actions/segmented/)를 취하십시오 : 그것은 이미 선택, 키보드 및 이벤트 `change`가 있습니다.

## 상태

버튼을 누르고, 초점 조절 및 작동 상태는 자동으로 표시됩니다. 나머지 상태는 속성을 통해 정의됩니다.

### 비활성

`disabled` • [참조 문서](#속성)

이 버튼은 현재 작업을 수행할 수 없음을 나타냅니다.

:::example {id="smart-components/buttons/state-disabled" label="접근 불가" preview=inline}
:::

그녀는 선택되지 않고, 탭 목록에서 사라졌습니다. 어떤 이유로 동작이 불가능한지 설명해주세요.

### 로딩

`loading` • [참조 문서](#속성)

진행 중인 작업이 진행되는 동안, 버튼은 회전 애니메이션을 표시하고 다시 클릭할 수 없습니다.

:::example {id="smart-components/buttons/loading" label="로딩" preview=inline}
:::

| 버튼 | 스핀너 어디 있어요? |
|:---|:---|
| 아이콘과 함께 | 아이콘의 위치: 시작 아이콘, 만약 없다면 종료 아이콘 |
| 아이콘 없음 | 서 아래에 서명; 버튼의 너비는 변경되지 않습니다. |
| [오직 아이콘과 함께](/ko/smart/actions/icon-buttons/) | 아이콘의 위치에 |

스핀너는 버튼과 함께 성장합니다.

:::example {id="smart-components/buttons/loading-sizes" label="크기별 다운로드" preview=inline}
:::

형태는 [스피너](/ko/smart/feedback/spinner/) 하나 – 호입니다.

### 켜짐과 꺼짐

`pressed`, `text-pressed` • [참조 문서](#속성)

설정 전환 버튼: 굵은 글씨, 즐겨찾기

:::example {id="smart-components/buttons/toggle" label="토글 버튼" preview=sandbox log_console=true log_open=false}
:::

`pressed` - 버튼이 켜져 있고, `pressed="false"` - 꺼져 있습니다. 속성 없이는 버튼은 스위치가 없습니다. 상태 버튼 자체는 변경되지 않습니다: 페이지가 스위치합니다.

만약 캡션이 상태를 나타낸다면, `text-pressed` “선택”은 “선택된 항목”으로 변경됩니다. 버튼이 활성화된 동안에는 버튼 상태가 유지되고, 화면 안내자가 “누름” 대신 새로운 캡션을 읽습니다.

```html
<sf-button id="bold" pressed="false" icon-start="format_bold" text="굵게"></sf-button>
<sf-button pressed="false" icon-start="star" text="즐겨찾기에 추가" text-pressed="즐겨찾기"></sf-button>
```

```js
const bold = document.querySelector('#bold');

bold.addEventListener('sf-button-press', () => {
  bold.pressed = !bold.pressed;
  editor.setBold(bold.pressed);
});
```

### 몇 가지 개념들이 반복되는 것

`cycle`, `theme-cycle`, `value` • [참조 문서](#속성)

하나의 버튼은 여러 값을 순환합니다. 각 버튼 누름은 다음 값으로 이동하며, 마지막 값 다음에는 첫 번째로 돌아갑니다. 재생 속도, 정렬 순서, 테마에 적합합니다. 예시에서 버튼을 누르면, 기록은 `change`의 이벤트를 보여줍니다. 재생 속도에 대한 값은 아이콘 옆에 있는 설명, 정렬에 대해서는 각 값에 대한 별도의 아이콘을 사용합니다.

:::example {id="smart-components/buttons/cycle" label="버튼 루프: 속도 및 정렬" preview=sandbox log_console=true log_open=false}
:::

테마 버튼은 페이지의 테마를 변경합니다. 이 예제는 자체 테마를 가지고 있으므로, 버튼을 누르면 해당 예제 내에서만 테마가 변경됩니다.

:::example {id="smart-components/buttons/cycle-theme" label="테마 버튼" theme_switch=true log_console=true log_open=false}
:::

`cycle` - 의미 목록 `{value, label, icon, pressed?}`, `value` - 현재. 서명과 표지판은 현재 값을 말하고, 힌트는 현재와 다음입니다. `icon` 서명은 버튼의 이름에 남아 있으며 아이콘만 볼 수 있으므로 다른 값에는 다른 문자가 있어야합니다. `icon` 텍스트에 표시된 의미의 서명; `icon-start` 버튼은 일반적인 표지판을 옆에 두고, 그리고 `aria-label` 이름의 시작: “속도 : 1.5×” `pressed: true` 눌러서 버튼을 그리며 그 값이 가치가 있는 동안 그 값을 그립니다. `change` C 이다 `{previous, value, item}`.

```html
<sf-button icon-start="speed" aria-label="속도" value="1" cycle='[{"value":"1","label":"1×"},{"value":"1.5","label":"1,5×","pressed":true}]'></sf-button>
<sf-button theme-cycle></sf-button>
```

`theme-cycle` - 페이지 테마의 준비 스위치 : 의미가없는 그것은 세 가지 테마를 시작하여 반대 눈에 보이는, 다음 ’시스템에서’에 따라; `theme-cycle="light dark"` 단지 빛과 어두운을 교체합니다.주기 버튼은 스위치가 아닙니다. `pressed` 그리고 `text-pressed` 옆에 있는 C `cycle` 그들은 작동하지 않습니다.

## 키보드 단축키

`shortcut`, `shortcut-listen` • [참조 문서](#속성)

버튼의 조합은 빠른 길을 제시하며, `shortcut-listen`은 키보드에서 버튼을 누릅니다. 예시에서는 Alt+K (Mac에서는 ⌥ K)를 누르면 검색 버튼이 활성화되고, 예시 아래의 로그는 해당 이벤트를 표시합니다.

:::example {id="smart-components/buttons/shortcut" label="키보드 단축키" preview=sandbox log_console=true log_open=false}
:::

| 항목 | Mac | 기타 운영체제 |
|:---|:---|:---|
| `mod+k` | ⌘ K | Ctrl K |
| `shift+mod+p` | ⇧ ⌘ P | Ctrl Shift P |
| `alt+n` | ⌥ N | Alt N |
| `escape` | Esc | Esc |

글자는 `+`로, 마지막 키를 사용하여 입력합니다. `mod`는 맥에서는 Cmd, 다른 시스템에서는 Ctrl 키를 사용합니다. 키는 [키보드 키](/ko/components/content/kbd/)의 기능에 의해 그려집니다.

| 항목 | 키보드 키 |
|:---|:---|
| `ctrl`, `alt`, `shift`, `meta` | 변환 요소 |
| `enter`, `escape`, `tab`, `space`, `backspace`, `delete` | 엔터, 이스케이프, 탭, 스페이스바, 백스페이스 |
| `up`, `down`, `left`, `right`, `home`, `end`, `pageup`, `pagedown` | 페이지 내의 링크와 탐색 기능 |
| `plus` | 키 + |

참고: 특수 기호(예: `/`)를 사용하려면 입력 필드에 커서가 있어야 합니다.

## 코드에서 사용하기

JavaScript를 사용하여 일반적인 요소처럼 버튼을 생성하고, 듣고, 설정합니다.

### 클릭

실행하려면 `sf-button-press`을 눌러야 합니다. (사람이 직접 눌러야 합니다.)

| 무슨 일이 일어났나요? | `sf-button-press` | `click` |
|:---|:---|:---|
| 클릭, 엔터 키 또는 공백을 버튼이나 링크에서 누르세요. | 예 | 예 |
| 조합 `shortcut-listen` | 예 | 예 |
| 도전 `click()` 코드에서 타이그 | 아니요 | 예 |
| 접근 불가능한 링크에 대한 클릭 | 아니요 | 예 |
| 버튼이 사용 불가능하거나 로딩 중입니다. (링크가 로딩 중입니다.) | 아니요 | 아니요 |

`detail`에서 `sf-button-press` - 빈 개체. `onClick(handler)` 방법은 `click`에 서명합니다.

### 특성 및 방법

가장 자주 사용되는 속성들; 각 속성은 camelCase 형식의 동일한 이름의 속성을 가지고 있습니다. ([참조 문서](#속성) 참조)

| 특성 | 기능 |
|:---|:---|
| `loading`, `disabled` | 불러오기 및 접근성: `true` 또는 `false` |
| `pressed` | `true`, `false` 또는 `undefined`, 버튼이 스위치로 작동하지 않을 경우 |
| `text` | 레이블 |
| `dataAttributes` | 태그에 기록된 속성 `data-*`, `data-add` — `.add` |

방법 - V [참조 자료](#메서드).

```js
const button = await SF.createAsync('button', {
  text: '수출',
  iconStart: 'download',
  appearance: 'outline',
});
document.querySelector('#toolbar').append(button);
```

## 접근성

버튼의 이름은 그 레이블입니다. 버튼에 아이콘만 있다면 `aria-label`에 이름이 필요하며, [아이콘 버튼](/ko/smart/actions/icon-buttons/)를 사용하는 것이 더 편리합니다.

```html
<sf-button-icon icon="close" aria-label="닫기"></sf-button-icon>
```

내부 버튼을 통해 집중이 이동합니다. Tab, Enter, 그리고 공백 키를 누르면 해당 버튼에 집중됩니다. 코드에서 설정된 태그 메서드를 통해 집중이 됩니다.

```js
document.querySelector('sf-button').focus();
```

행동이 불가능한 이유를 설명하고, 해당 버튼과 연결하여 설명해주세요.

```html
<sf-button text="보내기" disabled aria-describedby="send-hint"></sf-button>
<p id="send-hint">주소를 입력하여 보내세요..</p>
```

메뉴 또는 패널을 열어주는 버튼은 현재 열려 있는지 알려줍니다.

```js
menuButton.expanded = true; // aria-expanded="true" 버튼 안쪽에
```

그림으로 된 키 조합은 화면 해설에서 숨겨져 있습니다. 해설은 `aria-keyshortcuts`에서 버튼이 스스로 알아내어 조합을 파악합니다. 빨간색은 레이블을 대체하지 않습니다 – [삭제](#삭제)를 참조하세요.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 버튼 크기: `1/3` (가장 작게)부터 `3` (가장 크게)까지. |
| `height` | 문자열 | `default` | `low`, `default`, `high`, `highest` | 제어 요소의 높이 (C27 소유자 결정), 크기: 크기는 텍스트, 아이콘 및 내부 스케일을 설정하며, 높이는 인터페이스 높이 계층에서 계약에 따른 크기 계층의 높이에서 높이를 선택합니다. 컴퓨터: 1/3 – 24/28/32/40, 1/2 – 28/32/40/48, 1 – 32/40/48/56, 2 – 40/48/56/68, 3 – 48/56/68/80; 휴대폰: 1/3 – 20/24/28/36, 1/2 – 24/28/36/44, 1 – 28/36/44/52, 2 – 36/44/52/64, 3 – 44/52/64/76. 측 간격은 높이에 따라 절반씩 증가하므로, 아이콘과 가장자리 사이의 거리가 변하지 않습니다. 컴팩트 영역 (data-sf-density)은 계층을 한 단계 아래로 이동하며, 높이는 해당 위치의 이웃을 선택합니다. 이 값은 목록에서 읽히며, 콘솔에 경고 메시지가 표시됩니다. |
| `appearance` | 문자열 | `default` | `default`, `tonal`, `outline`, `ghost`, `plain` | 버튼 유형: `default` (그라데이션), `tonal`, `outline` 또는 `ghost` (호버 시에 테두리 없음), `plain` (어떤 상태에서도 테두리 없음, 버튼의 테두리는 내용: 메뉴 또는 필드 옆의 부드러운 텍스트; 레이블의 색상은 `ghost`으로, 호버, 클릭, 메뉴 열림 및 키보드 포커스 시 레이블 옆에 링크와 유사한 선이 나타남; 이는 `plain` 아이콘 버튼의 형태임). `link` – 이전 이름 `ghost`; 링크는 `href`이 아닌 버튼의 형태입니다. `surface` – 2027-01-01까지의 이전 이름: 부드러운 회색 버튼 (`tonal`과 `on-surface`의 디자인으로) 한 번 페이지당 경고합니다. 위험한 버튼: `default`, `outline` 또는 `ghost`: `tonal` 및 `surface`은 `danger` 상태로 2027-01-01까지 `outline`으로 그려집니다. |
| `scheme` | 문자열 | `primary` | `primary`, `on-surface`, `on-surface-variant` | 어떤 색상의 그룹이 버튼에서 사용되는지. 표면 변형 – 표면 그룹, 단계 아래: 채우기와 테 – 표면에서, 레이블과 아이콘 – sf-on-surface-variant (검색 버튼, 필드와 유사). 부가 – 이전 이름 (2027-01-01까지). 표면과 한 번에 페이지당 그려지고, 부가 색상은 레이블, 탭 및 섹션에 유지됩니다. 버튼의 목적 – 상태 축; 해당 상태가 우선입니다. |
| `status` | 문자열 | 비어 있음 | 빈 값, `danger` | 위험 버튼: 위험은 삭제, 제거, 또는 영구적인 변화를 일으키는 버튼입니다. 오류를 표시하기 위해 오류 버튼은 빨간색으로 표시되며, 주요 버튼과 동일하게 작동합니다. 오류는 버튼의 이전 이름입니다. 위험은 버튼의 유일한 상태이며, 성공, 경고, 정보 버튼은 존재하지 않으며, 다른 상태를 표시하지 않고 한 번의 경고 메시지를 페이지에 표시합니다. |
| `text-position` | 문자열 | `center` | `start`, `center`, `end`, `justify` | 버튼 내 서명 크기를 텍스트보다 넓게 표시: `start` – 시작 부분으로, `center` – 가운데로, `end` – 끝 부분으로. |
| `text` | 문자열 | 비어 있음 | — | 예시 버튼 텍스트 `저장` |
| `segment` | 문자열 | 비어 있음 | 비어 있음, `start`, `middle`, `end` | 연속된 그룹 내 버튼의 위치: `start`, `middle` 또는 `end`은 인접한 위치에서 직각을 만듭니다. 빈 경우, 별도의 버튼입니다. |
| `icon` | 문자열 | 비어 있음 | 예시 `home`, `settings`, `search`, `edit`, `check`, `close` | 예시로 ’`edit`’이라는 이름의 버튼 아이콘. |
| `icon-start` | 문자열 | 비어 있음 | 예시 `home`, `settings`, `search`, `edit`, `check`, `close` | 서명 앞의 아이콘, 예를 들어 `add`. |
| `icon-end` | 문자열 | 비어 있음 | 예시 `home`, `settings`, `search`, `edit`, `check`, `close` | 서명 후의 아이콘, 예를 들어 `arrow_forward`. |
| `icon-position` | 문자열 | `start` | `start`, `end` | 아이콘은 어디에 있는가 `icon`: `start` 서명하기 전에, `end` 그리고 그 후. |
| `radius` | 문자열 | 비어 있음 | 비어 있음, `default`, `square`, `rounded` | 모서리 처리: `square` – 직선, `rounded` – 완전히 둥근. |
| `full-width` | 예/아니요 | 아니요 | — | 요소는 `full-width`과 `sf-segmented`의 컨테이너를 채우고, 내용물은 가운데에 위치합니다. 버튼의 크기는 내용물에 맞춰, 높이는 변하지 않습니다. |
| `overflow` | 문자열 | `wrap` | `wrap`, `truncate` | 서명을 더 길게 만드는 것은 무엇입니까 (그것은 동일한 의미를 가지고 있기 때문에) `overflow` 에서 `sf-list-description`): `wrap`서명을 완전히 남기고, 서명을 완전히 남기고, `truncate` 한 줄에 묶여 있고 여러 줄로 묶여있다. `max-width` 또는 컨테이너의 폭에 따라 - 덜; 표지판, 메뉴 화살표 및 키가 크기를 유지합니다. 서명이 절단 될 때까지, 키보드에서 굴곡하고 초점을 맞추면 프레임 워크는 전체를 표시합니다 (또는 `title` 호스트, 페이지가 그것을 지정한 경우), 그리고 자신의 브라우저 팁에 따라 `title` 위에는 그림이 없습니다; 사용할 수있는 이름은 완전한 서명으로 남아 있습니다. 배치 된 서명은 힌트를 그리지 않습니다. |
| `max-width` | 문자열 | 비어 있음 | — | `overflow="truncate"` – 버튼의 최대 너비, 이 너비를 넘으면 텍스트가 잘립니다: CSS의 rem, vw 또는 `min()` 또는 `var(--sf-...)` 단위; 이는 공개 변수 `--sf-button-max-width`보다 강력하며, 페이지가 버튼 또는 부모 요소에 설정할 수 있습니다. 비어 있으면, 그렇지 않으면 컨테이너의 너비를 사용합니다. `;` `{` `}` `<` `>` `"` 또는 `\`의 값을 허용하지 않습니다. |
| `loading` | 예/아니요 | 아니요 | — | 다운로드 : 시작 아이콘 대신 아이콘 크기의 스핀러 (그렇지 않으면 - 최종 아이콘 대신); 아이콘이없는 서명 위에 누워 서명이 위치를 유지하여 폭이 변경되지 않습니다. 스핀러는 페이지의 모양 (`data-sf-spinner`)과 서명의 색상을 취합니다. 다운로드가 진행되는 동안 버튼은 사용할 수 없지만 스크립트의 색상을 유지합니다. 아직 끄는 버튼은 끄는 것처럼 보입니다. |
| `disabled` | 예/아니요 | 아니요 | — | 버튼이 사용 불가능합니다. |
| `native-type` | 문자열 | `button` | `button`, `submit`, `reset` | 버튼 유형: `button`, `submit` 또는 `reset`, 일반적인 버튼과 동일합니다. |
| `form` | 문자열 | 비어 있음 | — | `id` 형식은 버튼이 보내거나 제거하는; 그래서 버튼은 형식 이외의, 예를 들어, 마스터의 지하실에서, 그것을 보내. |
| `name` | 문자열 | 비어 있음 | — | 이름으로, `value` 버튼이 양식에서 빠져나갑니다. |
| `value` | 문자열 | 비어 있음 | — | 버튼이 `name`에 값을 보내는 방식은, 양식 제출 시 (`next`, `skip`) 해당 양식을 통해 제출될 때입니다. 이 경우, 반복문의 경우, 현재 항목의 값을 표시하고, 버튼을 누르면 다음 항목으로 이동합니다. |
| `href` | 문자열 | 비어 있음 | — | 이동 링크: 버튼이 링크로 변경되어 버튼의 모양으로 표시되고 일반 링크처럼 작동합니다. (`#앵커`, `http(s)`, `mailto`, `tel`)의 상대적인 주소를 사용하거나, 다른 주소를 사용할 경우 버튼으로 유지됩니다. 링크는 `native-type`, `expanded`, `pressed`이 적용되지 않습니다. 접근 불가능하거나 로딩 중인 링크는 이동하지 않습니다. |
| `target` | 문자열 | 비어 있음 | — | 링크가 열리는 곳은 일반 링크의 `target`와 같습니다: `_blank` - 새 탭에서. |
| `rel` | 문자열 | 비어 있음 | — | 일반 링크에서 `rel`와 같은 링크를 연결합니다. `rel`없이 새 탭 (`target="_blank"`)의 링크는 `noopener noreferrer`를 얻으므로 새 페이지가 이 링크를 관리 할 수 없습니다. |
| `shortcut` | 문자열 | 비어 있음 | — | 버튼 끝의 단축키를 kbd 컴포넌트의 차분한 키로 레이블 색상에 맞춰 표시합니다. 단어는 +로 연결합니다. 예: `mod+k`(Mac에서는 ⌘K, 다른 시스템에서는 Ctrl K), `shift+mod+p`(⇧⌘P, Ctrl Shift P), `shift+/`, `/` 또는 `escape`. `mod`는 Apple 플랫폼에서 Cmd, 그 밖에서는 Ctrl입니다. 이것이 유일한 입력 방법이며 페이지에서 키를 꾸밀 필요는 없습니다. 내부 버튼의 `aria-keyshortcuts`에도 기록됩니다. `SF.shortcuts`에 등록한 동작의 id(`block.duplicate`)를 지정하면 그 동작의 키를 표시합니다. 비어 있으면 키를 표시하지 않습니다. |
| `shortcut-listen` | 예/아니요 | 아니요 | — | 버튼이 페이지에서 자신의 단축키를 감지하고, 페이지 공통 등록부(`SF.shortcuts`)를 통해 클릭처럼 눌립니다. 같은 단축키를 가진 두 버튼 중에서는 누를 수 있는 버튼 가운데 나중 버튼만 눌립니다. 문자를 입력하는 단축키는 편집 가능한 필드에 포커스가 있는 동안 감지되지 않습니다. 동작 id는 표시만 되고 감지되지 않습니다. |
| `shrink` | 문자열 | `none` | `none`, `icon` | 버튼이 있는 막대에서 공간을 줄이는 방식입니다. `icon`은 `ghost` 모양으로 높이와 같은 너비의 정사각형에 아이콘만 표시합니다. 이름(`aria-label`이 없으면 버튼 텍스트), `aria-keyshortcuts` 및 텍스트와 단축키를 포함한 Framework 툴팁(예: ‘검색 ⌘K’)은 유지됩니다. `none`이면 줄이지 않습니다. `collapse="auto"`이 있는 `sf-header-site`은 탐색 영역을 줄이기 전에 호스트 상태 `data-shrunk`로 버튼에 먼저 축소를 요청합니다. 이 동작에는 아이콘이 필요합니다. |
| `expanded` | 예/아니요 | 아니요 | — | 버튼이 패널 또는 메뉴를 열 때: `true` – 열림, `false` – 닫힘. 화면 안내는 이를 알려줍니다. 아무 속성이 없으면 아무것도 알려주지 않습니다. |
| `pressed` | 예/아니요 | 아니요 | — | 이 스위치 버튼이 포함되어 있습니까: `aria-pressed` 내부 버튼과 눌러 보이는 - 삽입 `primary-container`, 그것의 색상, 스위치 프레임 `outline` 보존됩니다 ( 삽입 및 프레임; `ghost` 프레임 없음), 스위치 아이콘; 스위치: `outline` 또는 `ghost` 중립 스케줄에, 그리고 스위치 (`default`) 버튼의 모든 스케줄 - 자신의 스케줄, 색상과 스위치 아이콘을 누르는 단계에서; 다른 종류는 자신의 `aria-pressed`로 보존하고, 콘솔은 한 번 그것이 스위치가 아니라고 말한다; 몇 가지 선택 - sf-segmented. `pressed="false"` - 끄기; 아트리버트와 스위치는 아무것도 전달되지 않습니다. |
| `text-pressed` | 문자열 | 비어 있음 | — | 전구가 켜져 있을 때 표시가 나타나는 경우, 예를 들어 ’즐겨찾기’를 ’즐겨찾는’으로 변경하는 것과 같습니다. 상태가 자동으로 표시를 나타냅니다. |
| `theme-cycle` | 문자열 | 비어 있음 | — | 준비된 테마 전환 기능: 누르면 다음 테마로 이동합니다. 빈 속성은 소유자 순서대로 세 가지 값을 가집니다: 첫째, 현재 보이는 테마의 반대, 둘째, 다른 테마, 그리고 “시스템과 동일” (D11d); `"light dark"` – 두 개의 값, 각 누름은 현재 보이는 테마를 변경합니다. `contrast`, `light_mode` 및 `dark_mode` 아이콘은, 단어는 페이지 언어 (“테마: 밝은. 누르면 어두운”). `cycle` 근처에서는 작동하지 않습니다. |
| `split` | 예/아니요 | 아니요 | — | 메뉴 구성: 분할 버튼 (눌렀을 때 작동), 동일 높이의 사각형 버튼 (“기타 옵션: &lt;레이블&gt;”으로 표시되어 메뉴를 아래에 배치), 두 개의 탭 이동; 사각형 버튼에 엔터, 스페이스, 아래 화살표를 누르면 첫 번째 줄의 메뉴를 열고, 위 화살표는 마지막 줄로 이동합니다. Escape 키는 메뉴를 닫고 화살표로 포커스를 되돌립니다. 버튼들은 그룹으로 연결되며, 내부 각도는 직각이고, 실은 1px입니다. 메뉴 버튼으로, 콘솔에 경고 메시지가 하나 표시됩니다. 메뉴의 주요 기능은 중복되지 않습니다. 분할 메뉴 없이 일반 버튼으로 작동합니다. |
| `aria-label` | 문자열 | 비어 있음 | — | 스크린 디렉터에 대한 버튼 이름; 서명이없는 버튼이 필요합니다. |
| `cycle` | 목록 | `[]` | 예: `[{"value":"off","label":"꺼짐","icon":"repeat"},{"value":"all","label":"전체 목록","icon":"repeat","pressed":true},{"value":"one","label":"한 곡","icon":"repeat_one","pressed":true}]` | 하나의 버튼, 여러 가지 값 (D11d): 목록 `{value, label, icon, pressed?}`, 버튼을 누르면 계속 회전합니다. `value` – 현재 값. 이름과 아이콘은 현재 값을 나타냅니다 (“속도: 1.5x”). 힌트는 현재 값과 다음 값을 보여줍니다. 버튼을 누르면 새로운 값이 정중하게 표시되고, 그 다음 `change`과 `{previous, value, item}`가 나타납니다. 이것은 스위치(toggle)가 아닙니다. `pressed`와 `text-pressed`는 이 버튼 옆에 영향을 미치지 않습니다. 콘솔에는 하나의 경고 메시지가 표시됩니다. |
| `menu` | 목록 | `[]` | — | 이 버튼이 열리는 메뉴 포인트는 sf-menu-context의 형태로: {id, text, icon?, caption?, shortcut?, disabled?, status?}, 그리고 분할기와 제목. 하나의 메뉴 버튼 - 메뉴 버튼 : 눌러 메뉴를 개방하는 대신 이벤트 press, 버튼은 aria-haspopup=’menu’와 aria-expanded 말하고 끝에 expand_more를 그리며, 아이콘-end를 지정하지 않는 경우. 선택한 라인은 select {id, entry}를 보냅니다. 링크 (href)와 사이클 옆에 작동하지 않습니다, 콘솔에서 하나의 경고와 함께. |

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
| `sf-button-press` | 빈 객체 | 누르기: 버튼이나 링크의 클릭, 엔터 키 또는 공백, 또는 `shortcut-listen` 키. 버튼이 꺼져 있거나 로딩 중일 경우 적용되지 않습니다. |
| `change` | `{ previous: string, value: string, item: object\|null }` | 사용자가 누르면, (`cycle` 또는 `theme-cycle`) 버튼의 순환이 다음 값으로 이동하며, `press` 이후 나타난 후 나타납니다. 테마의 순환이 적용된 후 버튼을 보냅니다. 순환이 적용되지 않은 경우 버튼을 보내지 않습니다. |
| `sf-button-select` | `{ id: string\|null, entry: object\|null }` | 메뉴 항목이 선택되었습니다. 메뉴가 닫히고, 포커스가 메뉴를 열었던 버튼으로 돌아갑니다. 해당 컴포넌트에 나타나, 팝업 형태로 나타났다가 그림 계층에서 사라집니다. 자체 sf-menu-context-select 메뉴는 계속 내부에 있습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-button>`, 계약 `smart.button` 버전 `1.20.0` |
| 배포 | Framework 릴리스 `ui-87018fb0417e` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 짧게 누르는 듯한 느낌입니다. 서명이나 `aria-label`을 추가하면 좋고, 키보드에서: `Tab`, `Enter`, `스페이스`, `↓`, `↑`, `Esc`을 사용하면 됩니다. |
| [마케팅 문서](/ko/guide/layouts/building/smart-component/#선언적-계약) | `smart.button`; 특성 - 위의 테이블에서 속성, 제외하고 `root-class`, `root-style`, `cycle`, `menu` |
| 소스 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/button` |
| 클래스 규칙 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-button` |

### 개발자에게

데이터 속성. `data-*` 속성은 내부 버튼 내부에 위치하며, 크기, 포커스 및 클릭 기능을 갖습니다. 내부 버튼에서만 적용되는 속성은 다음 렌더링 시 다시 적용되며, `removeHostDataAttribute` 메서드를 사용하여 제거합니다.

```js
const inner = panel.querySelector('[data-action="save"]'); // 내부 버튼
const tag = inner.closest('sf-button');                    // 스스로 테이그
tag.dataAttributes.action;                                 // 'save'
```

버튼의 의미. 태그의 `value` 속성은 버튼 설정 객체를 나타내며, 폼의 값은 아닙니다. 폼은 `value` 속성을 사용합니다.

```js
const tag = document.querySelector('sf-button');
tag.value;                 // {size: '1', appearance: 'default', …}
tag.getAttribute('value'); // 'save' — 형태가 좋지 않게 됩니다.
```

다른 속성들. 설명서에 없는 속성은 버튼 내부로 복사됩니다. 예를 들어, `title`과 `aria-describedby`와 같은 속성은, 설명서에 있는 `class`, `style`, `id` 및 `slot` 속성은 태그에 그대로 유지됩니다.

## 함께 보기

- [아이콘 버튼](/ko/smart/actions/icon-buttons/) 단지 아이콘을 가진 버튼을 사용합니다.
- [세그먼트 컨트롤](/ko/smart/actions/segmented/) - 버튼이나 세그먼트에서 하나의 옵션을 선택합니다.
- [클래스 내의 버튼](/ko/components/actions/buttons/) - 정적 표시에 있는 동일한 버튼.
- [스피너](/ko/smart/feedback/spinner/) - 페이지에있는 스핀러의 종류.
- [키보드 키](/ko/components/content/kbd/) - 조합 키가 어떻게 그려지는지.
- 레시피: [‘카드로 선택하기’](/ko/recipes/find/choice-cards/), [‘행 선택 및 일괄 작업’](/ko/recipes/remove/bulk-actions/), [‘게시물 카드’](/ko/recipes/edit/record-card/), [‘복사’](/ko/recipes/notify/copy/), [‘목록 하단’](/ko/recipes/find/list-bottom/), [‘양식이 있는 창’](/ko/recipes/edit/dialog-form/), [‘주문하기’](/ko/recipes/edit/checkout/), [‘스타일: 색상과 테마’](/ko/recipes/edit/brand-theme/), [’목록 상의 패널’](/ko/recipes/find/list-toolbar/), [‘첫걸음’](/ko/recipes/progress/onboarding-checklist/), [‘페이지의 첫 화면’](/ko/recipes/progress/first-paint/), [‘사이트 첫 화면과 프로모션’](/ko/recipes/decorate/hero-and-promo/), [‘빈 섹션에서 시작하기’](/ko/recipes/progress/empty-state/), [‘양식 저장과 오류 처리’](/ko/recipes/edit/save-and-errors/), [‘레코드 목록’](/ko/recipes/find/resource-list/), [‘알림 목록’](/ko/recipes/notify/notifications/), [‘삭제’](/ko/recipes/remove/delete/), [‘서랍 패널의 필터’](/ko/recipes/find/filter-drawer/), [‘설정 양식’](/ko/recipes/edit/settings-form/)
