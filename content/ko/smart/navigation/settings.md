---
title: "설정"
description: "간편한 설정 패널: 스위치, 옵션 및 슬라이더를 사용하여 사용자가 현지 또는 페이지 내의 버튼에서 설정을 변경할 수 있습니다."
---

# 설정

:badge[sf-settings]{value=1.13.4 variant=outline scheme=on-surface size=1/2}

설정 – 여러 가지 설정을 포함하는 간결한 패널로, 사용자가 현장에서 직접 변경할 수 있습니다. 여기에는 리더의 텍스트 테마 및 크기, 채팅의 표 밀도, 오디오 설정 등이 포함됩니다. 이러한 설정은 데이터로 설정되며, 자체적으로 값을 저장합니다. 여기서 ’어두운 테마’ 또는 ’밀도 있는 표’와 같은 값의 의미는 페이지에 적용됩니다. 설정 패널은 설정을 위한 적절한 위치를 제공합니다. 일반적으로 메뉴의 한두 가지 설정을 표시하는 것은 [컨텍스트 메뉴](/ko/smart/navigation/context-menu/)으로 표시됩니다.

## 예제

:::example {id="smart-components/settings/overview" label="설정" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

## 마크업

설정은 `items` 목록입니다. 서버에서는 요소 내부의 JSON 블록으로 출력하고 스크립트에서는 `settings.items = [...]` 프로퍼티로 설정합니다. 패널을 여는 버튼은 `slot` 속성이 없는 자식 요소입니다.

```html
<sf-settings look="drill" label="읽기 설정">
  <sf-button-icon icon="tune" appearance="ghost" scheme="on-surface" size="1/2" aria-label="읽기 설정"></sf-button-icon>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "theme", "type": "choice", "text": "테마", "icon": "contrast", "value": "system", "options": [
        {"id": "system", "text": "시스템 설정 따르기", "icon": "computer"},
        {"id": "light", "text": "밝게", "icon": "light_mode"},
        {"id": "dark", "text": "어둡게", "icon": "dark_mode"}]},
      {"id": "sound", "type": "switch", "text": "소리", "icon": "volume_up", "value": true}
    ]}
  </script>
</sf-settings>
```

`type` 필드가 행 모양을 결정합니다.

| `type` | 행 | `value` |
|:---|:---|:---|
| `switch` | 제목과 전환 | `true` 또는 `false` |
| `choice` | 제목과 `options: [{id, text, icon?}]` 옵션 | 선택한 옵션의 `id` |
| `range` | 제목 및 숫자 슬라이더; `min`, `max`, `step`, `unit` | 숫자 |
| `color` | 현재 색상 견본과 이름, 팔레트 색조와 ‘사용자 지정 색상…’을 표시하는 하위 화면, `options`, `custom` | 색조 이름(`blue`) 또는 `#rrggbb` 코드 |
| `heading` | 제목 | — |
| `separator` | 구분선 | — |
| `group` | 설정 블록 `items`, `text` 제목 아래 | — |

각 설정에는 이벤트와 메서드에서 참조하는 `id`, 레이블 `text`와 선택 사항인 `icon`, `caption`(제목 아래 보조 텍스트), `disabled`가 있습니다. 값은 해당 설정 자체에만 저장됩니다. `values` 프로퍼티는 모든 값을 `{theme: 'dark', font: 'm', sound: true}` 형식의 맵으로 제공합니다.

이 컴포넌트는 [컨텍스트 메뉴](/ko/smart/navigation/context-menu/)에서 가져온 요소로 구성되어 있으며, 자체적으로 그림을 그리지 않습니다. 메뉴의 문자열, 스위치, 옵션, 슬라이더, 키보드 – 메뉴 항목 문자열입니다. 메뉴 변수들은 패널로 전달됩니다.

## 변형

### 모양

`look` • 기본값 `drill` • [참조 문서](#속성)

`look`로 언급된 속성은 동일한 데이터를 두 가지 방식으로 표시합니다. `panel`는 목록 설정 패널의 별도 기능입니다. 이전 이름 `tiles`는 2027년 1월 1일까지 `drill`로 표시됩니다.

#### 진입

기본 보기. ’미니’라는 이름으로 현재 값을 표시하고, 줄의 끝에 화살표를 표시합니다. 클릭하면 동일 패널에서 옵션이 나타나고, 되돌아가기 기능도 함께 제공됩니다. 선택된 옵션은 줄의 부드러운 채우기로 표시되며, 체크 표시 없이, 옵션 줄은 패널 전체의 폭을 차지합니다. 스위치는 원래 위치에 머무릅니다. 많은 옵션이나 긴 옵션이 있는 경우에 유용합니다: 주제, 언어, 텍스트 크기.

:::example {id="smart-components/settings/drill" label="들어가기" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

#### 행 – 줄

제목이 첫 줄에, 제어는 마지막에: 간단한 옵션들 연속으로, 스위치, 슬라이더. 모든 것이 한눈에 보여, 전환 없이; 표 또는 목록의 형태에 적합합니다.

:::example {id="smart-components/settings/rows" label="행" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

#### 목록 설정 패널

`look`, `apply`, `search` • [참조 문서](#속성)

`look="panel"` — 목록 또는 표의 표시 설정을 본인의 패널 내의 버튼: 필터, 열, 정렬. 이 버튼을 `sf-settings` 안에 배치하고, 패널은 페이지 위에 아래쪽에 나타납니다. (스마트폰의 경우, 아래에서 내려오는 슬라이드 형태로 표시됩니다.)

- **섹션 또는 탭.** 그룹(`type: 'group'`)은 하나의 스크롤 영역에 섹션으로 배치됩니다. 패널에 검색 기능이 있고 그룹에 필드 목록이 있으면 그룹을 탭으로 표시합니다.
- **필드 목록.** `type: 'fields'` — 긴 목록으로, 예를 들어 표의 열을 표시하기 위한 것입니다. 표시된 필드는 테마의 밝은 채우기와 줄의 끝에 있는 체크 표시를 갖습니다. `sortable`는 연필로 줄의 시작 부분에서 또는 `Alt`로, 화살표를 사용하여 변경할 수 있습니다. `pinnable`는 줄의 맨 위에 클립으로 고정합니다.
- **검색.** `search`은 행 위에 검색 필드를 추가하고 입력할 때마다 목록을 거릅니다. 10행 이상인 패널에 권장합니다.
- **즉시 또는 버튼으로 적용.** `apply="instant"`(기본값)은 변경을 즉시 적용하며 하단에는 ‘초기화’가 있습니다. `apply="button"`는 필터처럼 ‘적용(N)’을 누를 때까지 변경을 보류합니다. 적용하지 않고 닫으면 변경 사항을 버립니다.

:::example {id="smart-components/settings/panel" label="필터와 스피커" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-open sf-settings-close" log_console=true log_open=false}
:::

```html
<sf-settings look="panel" apply="button" label="필터">
  <sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="필터"></sf-button>
</sf-settings>
```

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

메뉴의 크기 단계: `1`(기본값)은 행 높이 40 px, `1/2`는 32 px입니다. 조밀한 화면은 `size`가 아니라 영역이 정합니다(아래 ‘밀도’ 참조). 패널 너비는 크기와 관계없습니다.

:::example {id="smart-components/settings/sizes" label="크기 1/2 및 1" preview=sandbox}
:::

### 밀도

`data-sf-density` • [밀도](/ko/guide/size-and-type/density/)

조밀한 밀도(화면 또는 패널의 루트에 `data-sf-density="compact"`)에서는 패널의 행이 버튼, 필드와 함께 한 단계 내려갑니다. 별도의 밀도 속성은 없으며, 명시한 `size`가 밀도보다 우선합니다. 휴대전화에서는 밀도가 적용되지 않으므로 두 예시가 같습니다.

:::example {id="smart-components/settings/density" label="기본과 조밀" preview=inline}
:::

## 상태

### 비활성

설정의 `disabled`은 해당 행을 비활성화합니다. 화살표 키로 이동할 때 건너뛰고 값을 변경할 수 없습니다. 선택 옵션의 `disabled`는 그 옵션만 비활성화합니다.

:::example {id="smart-components/settings/state-disabled" label="비활성" preview=sandbox}
:::

## 동작

### 버튼이나 흐름에

버튼이 있으면 패널은 페이지 위에 뜹니다. 버튼은 `slot` 속성이 없는 자식 요소(`trigger` 슬롯)이거나 `for`에서 하나의 `id` 또는 공백으로 구분한 여러 `id`로 지정한 페이지 요소입니다. 패널은 최상위 레이어에서 버튼 아래에 열려 스크롤 영역에 잘리지 않습니다. `Escape` 또는 패널 밖 클릭으로 닫으면 포커스가 버튼으로 돌아갑니다.

```html
<sf-button id="table-view-settings" icon-start="tune" text="모양"></sf-button>
<sf-settings for="table-view-settings" look="rows" label="표의 종류">…</sf-settings>
```

:::example {id="smart-components/settings/for" label="버튼" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

버튼이 없고 `for` 기호가 없는 경우, 페이지 흐름에서 패널이 열린 상태로 표시됩니다. 사이드바 또는 설정 페이지에서 나타날 수 있습니다.

### 주제와 색

`type: color` • [참조 문서](#속성)

테마와 강조색을 같은 소형 메뉴에 배치합니다. 색상 행은 현재 색상 견본으로 시작하고 제목 아래에 색상 이름을 표시합니다. 하위 화면에는 팔레트의 색조 10개와 ‘사용자 지정 색상…’이 있습니다. 이 항목을 누르면 메뉴를 닫고 [색](/ko/smart/forms/color/) 창의 ‘사용자 지정’을 바로 엽니다. 값은 색조 이름(`blue`) 또는 사용자 지정 색상 코드(`#00838f`)입니다. `options`로 팔레트를 바꾸고 `custom: false`로 ‘사용자 지정 색상…’을 숨깁니다.

메뉴는 단순히 값을 저장합니다. 페이지는 테마와 색상을 설정합니다. 테마는 `theme-light` 또는 `theme-dark` 클래스를 사용하여 설정하고, 색상은 `SF.ThemePalette`에서 생성된 테마를 사용합니다. 코드는 JavaScript 탭에서 확인할 수 있습니다.

:::example {id="smart-components/settings/theme-color" label="설정 메뉴의 테마와 색상" preview=sandbox log="sf-settings-change sf-settings-changed" log_console=true log_open=false}
:::

### 너비

패널의 너비는 항상 280px입니다. 긴 이름은 두 번째 줄로 이동하고, 긴 값은 점으로 잘립니다. 전체 값은 팁에서 확인할 수 있습니다. 너비는 메뉴 변수 `--sf-context-menu-inline-size`를 사용하여 변경합니다.

:::example {id="smart-components/settings/long" label="긴 제목과 값들" preview=sandbox}
:::

### 전화와 컴퓨터

`device` • 기본값 `auto` • [참조 문서](#속성)

항목, 선택 옵션, 목록 필드를 `devices: ['phone']` 또는 `devices: ['desktop']` 레이아웃에만 표시할 수 있습니다. 다른 레이아웃에서는 숨겨지지만 값은 `values`, 초기화 및 `remember`에서 유지됩니다. 메뉴는 가장 가까운 크기 컨테이너(없으면 페이지)의 너비를 측정합니다. 600px 미만은 `phone`, 600px 이상은 `desktop`입니다([터치스크린](/ko/guide/size-and-type/touch-screens/) 참고). 레이아웃을 이미 아는 호스트는 `device="phone"` 또는 `device="desktop"` 속성으로 지정할 수 있습니다.

데스크톱과 휴대전화 열은 `phoneSwitch: true`을 지정한 하나의 필드 목록으로 관리합니다. 필드 체크박스는 데스크톱 표시 여부를, 각 행의 ‘휴대전화에서’ 스위치는 휴대전화 표시 여부(옵션의 `phone`)를 정하며 순서는 공유합니다. 이때 목록 값은 `[{id, checked, pinned, phone}]`입니다. `phoneSwitch: false`가 지정된 시스템 열에는 스위치가 없지만 그 공간은 유지됩니다. 터치 화면에서 스위치의 터치 영역은 44px입니다.

:::example {id="smart-components/settings/phone-columns" label="컴퓨터와 휴대폰용 스피커" preview=sandbox log="sf-settings-change sf-settings-changed" log_console=true log_open=false}
:::

```js
settings.items = [{type: 'group', text: '열', items: [{
  id: 'columns', type: 'fields', text: '열', sortable: true, phoneSwitch: true,
  options: [
    {id: 'title', text: '주문', checked: true, phone: true, sortable: false, phoneSwitch: false},
    {id: 'client', text: '고객', checked: true, phone: true},
    {id: 'manager', text: '매니저', checked: true},
  ],
}]}, {id: 'nowrap', type: 'switch', text: '단일 줄 텍스트', value: false, devices: ['desktop']}];
```

### 변화

변화는 처음에는 요청으로 시작하고, 그 후에는 현실로 나타나는 현상입니다.

| 이벤트 | 발생 시점 |
|:---|:---|
| `sf-settings-change` | 사용자가 설정 변경을 요청합니다. 기록 전에 발생하며 취소할 수 있습니다. `{id, value, previous, item}` |
| `sf-settings-changed` | 값이 설정에 기록되어 행에 표시됩니다. `{id, value, previous, item}` |
| `sf-settings-reset` | 공지된 값을 되돌리도록 요청하고, 이벤트는 취소될 수 있습니다. |

이 페이지는 `sf-settings-changed` 설정을 사용합니다. 값을 먼저 서버에서 저장해야 하는 경우, `sf-settings-change`를 취소하고 서버가 동의할 때 `setValue`에 응답하십시오. 응답이 없을 때까지, 이 줄은 이전 값을 표시합니다. 메뉴의 이벤트는 외부로 전송되지 않습니다.

```js
settings.addEventListener('sf-settings-change', async (event) => {
  event.preventDefault();
  const {id, value} = event.detail;
  if (await save(id, value)) settings.setValue(id, value);
});
```

서버는 모든 기능에 동의하지만, 푸시 알림 기능은 꺼진 상태로 유지됩니다.

:::example {id="smart-components/settings/server" label="서버" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

### 메서드

| 메서드 | 동작 | 답변 |
|:---|:---|:---|
| `setValue(id, value)` | 설정 내에 값을 기록하지만, 이벤트는 발생시키지 않습니다. | `applied`; `refused` 와 `not-found` (이 기능은 제공되지 않음) 또는 `invalid` (이 값은 적합하지 않음) |
| `setAll(values)` | 저장소에서 패널을 복원할 때처럼 `{id: 값}` 맵 전체를 한 번에 기록합니다. 이벤트는 발생하지 않습니다. | `{outcome: 'applied', count}`. 일치하는 `id`가 하나도 없으면 `not-found`을 포함한 `refused`입니다. |
| `show(id)` | 팝업 패널을 열고, `drill` – 원하는 설정에 맞는 레벨을 표시하고, 해당 패널에 포커스를 둡니다. | `applied`; `refused`과 `not-found`; `unavailable`과 `no-trigger`; `cancelled`, 만약 계획이 취소되었다 |
| `reset()` | `sf-settings-reset`에 대해 질문하고, 선언된 값을 반환하며, 각 설정이 변경될 때 `sf-settings-changed`를 발생시킵니다. | `{outcome: 'applied', count}` 또는 `cancelled` |

표시된 값들은 페이지가 `items`으로 정의된 값들입니다.

:::example {id="smart-components/settings/api" label="메서드" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

### 기억하기

`remember="<이름>"`은 `SF.Preferences`의 `sf-settings/<이름>` 키에 값을 사용자 환경설정으로 저장합니다. 브라우저에서는 `localStorage`에 `sf-pref:sf-settings/<이름>` 이름으로 보관하며 사용자 환경설정을 관리하는 호스트(`SF.Preferences.useHost`)도 값을 받습니다. 변경할 때마다 저장하고 첫 렌더링 전에 값을 복원해 초기값이 잠깐 나타나는 일을 방지합니다. 이때 이벤트는 없으며 페이지는 요소가 정의된 후 `values`을 읽습니다.

```js
await customElements.whenDefined('sf-settings');
applyTheme(settings.values.theme);
```

설정을 변경하고 ’다시 그리기’를 클릭하세요: 기존에 선언된 값과 동일한 새로운 요소가 저장된 값을 표시합니다.

:::example {id="smart-components/settings/remember" label="값" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

## 접근성

- 패널은 `label`에서 이용 가능한 이름으로 구성된 메뉴입니다. 스위치는 `menuitemcheckbox`, 선택 옵션은 `menuitemradio`, 슬라이더는 `slider`입니다.
- 버튼은 `aria-haspopup="menu"`과 `aria-expanded`을 받습니다. 팝업 패널은 초반 행에 포커스를 설정하고, 닫힐 때 다시 버튼에 포커스를 돌려줍니다. 사용자가 있는 위치에서 포커스가 유지됩니다.
- `↓`와 `↑`는 줄 단위로 이동합니다. `Home`와 `End`는 첫 번째와 마지막으로 이동합니다. `Enter`와 `Space`는 전환하고, 옵션을 선택하며, `drill` 형태로 옵션 선택을 제공합니다. `→`는 레벨 아래로 이동하고, `←`와 `Escape`는 레벨 위로 되돌아갑니다. 상단 레벨에서는 `Escape`로 팝업 패널을 닫습니다. `←`와 `→`는 슬라이더에서 숫자를 한 단계씩 변경합니다. `Tab`는 패널에서 빠져나와 팝업을 닫습니다.
- 단 하나의 아이콘이 있는 버튼은 `aria-label`과 같이, 예시에서와 같은 방식으로 필요합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `look` | 문자열 | `drill` | `drill`, `rows`, `panel` | 설계. `drill` — 현재 이름과 십자 모양의 값, 옵션들은 동일한 패널에서 이전으로 돌아가는 옵션과 함께 표시됩니다. `rows` — 이름이 먼저 표시되고, 제어 요소가 뒤에 표시됩니다: 다양한 옵션, 스위치, 슬라이더; 옵션이 이름과 함께 표시될 수 없는 경우, 해당 옵션 자체가 텍스트로 표시됩니다. `drill` — 이름 아래의 값, 옵션이 더 깊은 수준으로 표시됩니다 (C176 (3)). `panel` (C106) — 목록 보기 설정: 패널 내에서 섹션을 그룹으로 나누어 한 번의 스크롤 또는 탭으로 표시하며, 패널에 검색 기능이 있는 경우, 각 그룹 내의 필드 목록을 표시합니다. 선택된 필드는 테마의 밝은 배경과 끝에 체크 표시를 갖습니다. 단일 항목 선택 시에는 배경만 표시됩니다. 휴대폰의 경우, 페이지 위에 팝업 창이 나타납니다. `tiles` — 이전 이름 `drill` (2027-01-01 이전) (C176 (5)): 해당 전환기는 텍스트로 표시되고, 노후에 대한 정보를 요청하는 페이지는 한 번만 해당 정보를 인식합니다. 휴대폰의 메뉴는 팝업(C157 (5)). |
| `apply` | 문자열 | `instant` | `instant`, `button` | 변경 기능을 적용하는 패널의 작동 방식은 다음과 같습니다. 즉시 적용 – 모든 종류의 변경 사항이 즉시 적용됩니다: 변경, 변경됨. 지하층에는 ’초기화’ 버튼이 있습니다 (기본 설정으로 되돌림). 버튼은 필터와 유사하게 작동합니다: 패널 내에서 변경 사항이 ’적용’ (N - 선택된 필드 및 활성화된 스위치)까지 기다렸다가 적용되고, 그 후 ’변경’ 및 ’변경됨’ 형태로 전환되고 패널이 닫힙니다. ’초기화’ 버튼은 패널을 기본 설정으로 되돌리고, 닫힘은 적용되지 않은 상태를 취소합니다. 다른 종류의 패널은 즉시 적용됩니다. |
| `search` | 예/아니요 | 아니요 | — | panel 유형의 행 검색입니다. 행 수와 관계없이 설정으로 켜며 10행 이상에서 권장합니다. 본문 위의 필드에 입력하면 행의 텍스트, 레이블, 키워드로 검색합니다. 대소문자를 구분하지 않고 러시아어의 두 e 계열 글자를 같은 것으로 처리합니다. 검색이 켜져 있고 그룹에 필드 목록이 있으면 그룹은 탭이 됩니다. 아래쪽 화살표로 필드에서 행으로 이동합니다. |
| `size` | 문자열 | `1` | `1/2`, `1` | 메뉴 크기 단계입니다. `1`에서 행 높이는 40px입니다(기본값, C22에서 사이트와 문서는 일반 크기이며 조밀함은 영역의 밀도 `data-sf-density="compact"`로 제어합니다). `1/2`은 32px입니다. 제목 아래 값이 있으면 한 줄 높이만큼 늘어납니다. |
| `for` | 문자열 | 비어 있음 | — | `id` 페이지의 요소 또는 여러 `id` (공백을 통해) 클릭하면 패널이 나타납니다. 또 다른 방법은 `trigger` 슬롯을 이용하는 것입니다. 어떤 방법이든 페이지 흐름에서 패널은 항상 열려 있습니다. |
| `remember` | 문자열 | 비어 있음 | — | 저장되는 값들을 담고 있는 이름: 이는 개인의 설정(이름 SF.Preferences sf-settings/&lt;name&gt;;)입니다. 브라우저의 localStorage sf-pref:sf-settings/&lt;name&gt; 및 사용자의 설정을 저장하는 호스트는 이를 받습니다. 각 변경 후 전체 값을 기록하고, 첫 번째 렌더링 전까지 이전 값으로 되돌립니다. 저장된 값은 열린 형식(C438 (5)): {&lt;id&gt;: &lt;value&gt;} 형태의 JSON, 스위치의 ID, 선택 옵션 ID, 색상의 범위 숫자, 또는 #rrggbb 형태의 색상 목록, [{id, checked, pinned}] 형태의 필드 목록입니다. 따라서 사이트는 첫 번째 렌더링 전, core에서 sfPreference('sf-settings/&lt;name&gt;')를 읽어 해당 객체 또는 null을 반환합니다. (core/js/preferences.js PREPAINT_READER를 사용). |
| `device` | 문자열 | `auto` | `auto`, `phone`, `desktop` | 항목을 표시할 레이아웃(Core `SF.device`)입니다. `auto`는 가장 가까운 크기 컨테이너나 페이지의 너비를 측정하여 600px 미만이면 `phone`, 이상이면 `desktop`를 사용합니다. 레이아웃을 아는 호스트는 `phone` 또는 `desktop`을 직접 지정합니다. `devices`을 지정한 항목은 해당 레이아웃에서만 표시됩니다. |
| `label` | 문자열 | — | — | 접근 가능한 패널 이름입니다. 설정이 지정되지 않았을 경우, 페이지 언어에 따라 “설정” 또는 “Settings”으로 표시됩니다. |
| `apply-count` | 숫자 | — | — | ’페이지가 필터 또는 조건을 사용하여 '적용 (N)' 버튼의 패널 적용 수를 나타내는 숫자입니다 (이 필터의 항목이 아닌 패널의 항목). 0부터 시작합니다. 값이 지정되지 않은 경우, 패널은 자체적으로 선택된 필드와 활성화된 스위치를 계산합니다.’ |
| `close-label` | 문자열 | — | — | 플래시 패널과 페이지 내에 있는 패널의 버튼 이름은 다음과 같습니다 (sf-modal, sf-drawer, &lt;dialog&gt;) – 이 패널에는 자체적인 ’닫기’ 버튼이 없지만, 페이지의 언어에 따라 ’닫기’ 또는 ’Close’로 표시됩니다 (C438 (1)). |
| `reset-label` | 문자열 | — | — | 하단 패널의 초기화 버튼 텍스트 (C438 (3)); 페이지 언어로 ’초기화’ / ’Reset’ |
| `search-placeholder` | 문자열 | — | — | 검색창의 내용과 이름; 만약 설정되지 않았다면, 페이지 언어에서 ’찾기’ |
| `empty-text` | 문자열 | — | — | 패널이 검색 결과가 아무것도 없는 경우, ’검색 결과가 없습니다’ 또는 ’결과가 없습니다’라고 표시합니다. |
| `pin-label` | 문자열 | — | — | 무주석 행의 고정 버튼의 설명: 해당 행의 설명과 텍스트 앞의 이름 (“고정: 만료”) ; 설정되지 않은 경우 “고정” / 페이지 언어에서 “핀” |
| `unpin-label` | 문자열 | — | — | 고정된 행의 버튼 이름은 ’고정’입니다. 만약 설정되지 않았다면, 페이지에서 ’해제’ 또는 ’Unpin’으로 표시됩니다. |
| `move-label` | 문자열 | — | — | 다음 목록을 정렬하는 방법에 대한 안내: (어떤 행을 이동시킬지 지정되지 않은 경우, ’Alt 키와 상/하 화살표를 사용하면 순서를 변경할 수 있습니다.’를 페이지 언어로 사용). |
| `items` | 목록 | `[]` | — | 각 설정이 고유한 값을 가집니다. 형식은 {id, type: switch, text, value: true}, {id, type: choice, text, value: `<id 변형>`, options: [{id, text, icon?, swatch?}]}입니다. `swatch`는 CSS 색상 또는 `{light, dark}` 쌍을 받습니다. 유효한 색은 어떤 표시 방식에서든 옵션 이름 앞에 원으로 나타나며 아이콘보다 우선합니다. 유효하지 않은 색은 표시하지 않습니다. 다른 형식으로는 {id, type: range, text, value, min, max, step, unit}, {id, type: color, text, value: &lt;팔레트 색조 이름 또는 #rrggbb&gt;, options?: [색조 이름], custom?: false}, {type: heading, text}, {type: separator}, {type: group, text, items}입니다. 색상 행에는 현재 색상의 견본이 표시되며 하위 화면에는 기본 10가지 색조와 sf-input-color 창의 사용자 지정 탭을 여는 항목이 있습니다. 설정에는 icon과 caption을, 설정이나 옵션에는 disabled를 지정합니다. tiles 유형이 없어 `tile`은 읽지 않습니다. 프로퍼티 또는 서버가 출력하는 JSON으로 지정합니다. panel 유형은 표의 열처럼 긴 체크 목록에 {id, type: fields, text, options: [{id, text, checked, pinned, disabled}], sortable, pinnable}도 지원합니다. sortable이면 핸들이나 Alt+화살표로 순서를 바꾸고 pinnable이면 맨 위에 고정합니다. 값은 고정 항목이 먼저 나오는 순서의 [{id, checked, pinned}]입니다. panel의 선택 목록(`choice`)도 저장된 필터처럼 정렬 및 고정을 지원합니다. 선택은 배경으로 표시하고 핸들은 앞에, 고정 버튼은 끝에 배치합니다. 값은 선택한 옵션 ID이고 순서는 arrange 및 arranged 이벤트에서 [{id, pinned}]로 전달됩니다. 시스템 열처럼 sortable: false 또는 pinnable: false인 옵션에서는 해당 컨트롤 공간만 남기며 다른 항목을 이동해도 위치가 유지됩니다. 항목, 그룹 안의 항목, 필드나 선택 목록의 옵션에 devices: [‘phone’] 또는 [‘desktop’](Core `SF.device`)을 지정하면 해당 레이아웃에서만 표시하고 다른 레이아웃에서도 값을 보존합니다. phoneSwitch: true를 사용하면 필드마다 ‘휴대전화에서’ 스위치(옵션의 phone)가 생겨 하나의 목록으로 데스크톱과 휴대전화 열을 설정합니다. 값은 [{id, checked, pinned, phone}]이며 phoneSwitch: false인 옵션은 스위치 공간만 유지합니다. |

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
| `setValue(args: object)` | 객체 | 설정 하나의 값을 기록합니다. 취소된 `change`에 대한 페이지의 응답이나 로드 시 복원한 값을 적용할 수 있습니다. 이벤트는 발생하지 않습니다. `not-found`는 해당 `id`의 설정이 없음을, `invalid`는 값이 유효하지 않음을 뜻합니다. |
| `setAll(args: object)` | 객체 | 설정에서 `id` – 패널로부터 복구된 `{id: 값}` 값 차트 한 번 호출로 생성합니다. 이벤트는 발생하지 않습니다. `not-found` – 어떤 `id` 값 차트는 설정에 속하지 않습니다. |
| `show(args: object\|string)` | `Promise<object>` | 특정 설정으로 이동합니다. 팝업 패널은 연결된 버튼에서 열리고 `drill` 유형은 해당 설정까지의 단계를 연 뒤 행에 포커스를 줍니다. `not-found`는 해당 `id`의 설정이 없음을, `no-trigger`가 포함된 `unavailable`는 페이지에 팝업 버튼이 없음을, `cancelled`은 메뉴 열기가 취소되었음을 뜻합니다. |
| `reset()` | 객체 | 설정으로 전달된 이전 값들을 반환합니다. 페이지가 먼저 `reset` 설정을 요청한 후, `changed`는 이동한 각 설정에 대해 한 번씩 전달됩니다. `reset`를 취소하는 핸들러는 현재 값을 유지합니다. |
| `open(args?: object)` | `Promise<object>` | `panel` 창을 첫 트리거 버튼에서 버튼을 눌렀을 때처럼 엽니다. 그룹이 탭이면 지정한 번호의 탭을 열며 패널이 열려 있으면 그 탭으로 전환합니다. 다른 유형이나 페이지 흐름 안의 패널이면 `not-popup`, 페이지에 트리거가 없으면 `no-trigger`을 반환합니다. 페이지가 `open`을 취소하면 열기도 취소됩니다. |
| `close()` | 객체 | 열린 창 `panel`을 스크립트 (`close`, 원인 `api`으로) 닫습니다. `apply="button"`에서 보관하던 초안이 초기화됩니다. 창이 열려있지 않을 경우 `not-open`로 거부합니다. 페이지가 `close`를 취소했을 경우 취소됩니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-settings-change` | `{ id: string, value: any, previous: any, item: object }` | 사용자가 설정을 변경해달라고 요청했지만, 기록되기 전에 요청이 들어왔기 때문에 거부되었습니다. 기록될 때까지 이전의 값이 유지됩니다. `setValue` |
| `sf-settings-changed` | `{ id: string, value: any, previous: any, item: object }` | 사실: 설정에 값이 기록되어 있으며, 해당 줄에서 저장되었습니다. 이 페이지는 설정을 적용합니다. `remember` 각 변경된 설정에 대해 반복적으로 적용합니다. `reset` 및 `setValue` 및 `setAll`는 적용하지 않습니다. |
| `sf-settings-reset` | 빈 객체 | 공지된 값을 되돌리도록 요청합니다 (`reset`): 요청. 취소됨 – 현재 값이 유지됩니다. |
| `sf-settings-open` | 빈 객체 | panel 유형의 팝업 패널이 열리도록 요청합니다 (해당 버튼, show): 이 요청은 패널이 그려지기 전에 옵니다. 만약 이 요청을 취소하면, 패널은 닫혀 있습니다. 다른 유형들은 자체의 sf-menu-context을 열도록 합니다. |
| `sf-settings-opened` | 빈 객체 | 패널 보기의 부동 패널이 표시되고 그려졌습니다. |
| `sf-settings-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | 팝업 패널은 ’패널’ 표시를 통해 닫기를 요청합니다: ’외부’, ’닫기’ (닫기 버튼 또는 다시 호출 버튼), 또는 API (’적용’, 탭으로 이동, 스크립트). 저장되지 않은 내용은 적용 시 내용이 변경되었음을 알려줍니다. 이벤트가 취소되면 패널은 열린 상태로 유지됩니다. 페이지 창 내에 있는 스트림 패널도 자체의 닫기 버튼을 통해 동일한 요청을 합니다 (원인: C438 (1)); 이벤트가 취소되지 않으면 창은 자체적으로 닫힙니다. |
| `sf-settings-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | 팝업 패널은 ’패널’로 설정되어 닫혀 있습니다. 이 패널은 페이지의 창 내에 있으며, 자체의 닫기 버튼을 통해 닫히도록 설정되었습니다 (원인: close). |
| `sf-settings-arrange` | `{ id: string, order: array, previous: array, value: any, item: object }` | 사용자가 선택한 옵션을 유지하거나 적용하며, 이는 `sortable` 또는 `pinnable`, `panel` 유형에 따라 정렬됩니다. (필터 템플릿): 이벤트가 정렬이 완료되기 전에 발생합니다. 이 기능을 취소하면 기존대로 유지됩니다. 필드 목록의 순서는 다음과 같습니다: `change` 및 `changed`. |
| `sf-settings-arranged` | `{ id: string, order: array, previous: array, value: any, item: object }` | 사실: 새로운 선택 방식은 그의 옵션에 기록되어 있으며, 해당 줄에서 표시됩니다. `remember`은 단지 선택된 옵션 값만 저장하며, 순서는 저장하지 않습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-settings>`, 계약 `smart.settings` 버전 `1.13.4` |
| 배포 | Framework 릴리스 `ui-87018fb0417e` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 이것은 메뉴처럼 읽히는 인터페이스입니다. `Tab` 키보드에서, 이 명령은 패널에 포커스를 설정합니다 (한 번의 클릭만). `Home`와 `End`은 각각 첫 번째와 마지막 항목으로 이동합니다. `Enter` 또는 `스페이스`은 옵션이나 중첩 목록을 전환하거나 선택합니다. `→`은 내부로 이동하고, `←`과 `Esc`은 이전으로 돌아갑니다. 슬라이더는 `←`과 `→`으로 이동하며, `Esc`은 상단 레벨에서 패널을 닫고 버튼으로 포커스를 되돌립니다. |
| 소스 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/settings` |
| 클래스 규칙 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-settings` |

## 함께 보기

- [컨텍스트 메뉴](/ko/smart/navigation/context-menu/) — 패널을 구성하는 메뉴와 여러 유형이 섞인 메뉴용 값 표시 행입니다.
- [언어 선택](/ko/smart/navigation/language/) — 별도 스위치로 사이트 언어를 선택합니다.
- [아이콘 버튼](/ko/smart/actions/icon-buttons/) — 패널을 여는 버튼입니다.
- 레시피: [’목록 상의 패널’](/ko/recipes/find/list-toolbar/)
