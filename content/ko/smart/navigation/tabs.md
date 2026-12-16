---
title: "탭"
description: "동일 페이지 내의 관련 콘텐츠 패널을 전환합니다."
profile: reference
---

# 탭

:badge[sf-tabs]{value=1.7.3 variant=outline scheme=on-surface size=1/2}

여러 패널이 한 곳에 모여 표시되며, 사용자는 이 패널들을 번갈아 보게 됩니다. 이러한 패널들은 문자, 레이아웃 또는 데이터로 정의되며, 키보드 또는 화면 안내 기능을 통해 작업할 수 있습니다.

동일하게 클래스에서도 – [탭](/ko/components/navigation/tabs/): 클래스는 일반적인 구성 요소처럼 그룹을 정의합니다. JavaScript 없이 정적 레이아웃에 사용될 수 있습니다.

## 예제

:::example {id="components/tabs/smart-overview" label="결과" preview=sandbox log="sf-tabs-change sf-tabs-settings-change sf-tabs-settings-reset" log_console=true log_open=false}
:::

## 마크업

그룹에 필요한 이름, 항목, 그리고 패널이 필요합니다.

```html
<sf-tabs aria-label="프로젝트 자료" items="개요|팀">
  <p slot="panel-0">프로젝트에 대한 간략한 정보.</p>
  <p slot="panel-1">팀 구성원 및 역할.</p>
</sf-tabs>
```

`items`으로 구분된 줄을 통해 항목들을 나눕니다. 이 방법은 `|` 또는 `setData()`을 사용하여 수행됩니다. 항목들은 `panel-0`, `panel-1` 등과 같은 항목 슬롯과 연결됩니다. 패널 번호는 공시된 목록의 항목 번호이며, 사용자가 탭을 변경하거나 숨길 때 변경되지 않습니다. 컴포넌트는 `role`, `aria-selected`, `aria-controls`을 자동으로 배치하고, `Tab`의 순서대로 하나의 위치를 유지하며, 화살표를 사용하여 탭을 전환합니다. 초기 탭은 `active-index`으로 설정되며, 탭이 재배치된 후에도 목록의 항목 번호로 설정됩니다.

`::`에 언급된 항목들을 쉼표로 구분합니다. 아이콘은 `icon-start`와 `icon-end`의 항목을 나타냅니다.

```html
<sf-tabs items="개요::icon-start=home|설정::icon-start=settings"></sf-tabs>
```

`items`에는 오직 아이콘만 표시됩니다. `disabled`; `key`, `count`, `href` 및 `pinned`는 `setItems()`을 정의합니다 (참조: [아이콘, 카운터, 링크](#아이콘-카운터-링크)).

탭 행은 컴포넌트 코드가 렌더링하므로 코드가 로드되기 전에는 표시되지 않습니다. 슬롯 패널은 일반 페이지 요소입니다. 첫 로드에서는 로더의 시작 화면이 페이지를 가립니다([코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간) 참고). 나중에 추가된 탭의 패널들이 한꺼번에 보이지 않도록 프로젝트의 `@layer project` 레이어에 CSS 규칙 `sf-tabs:not(:defined) > [slot] { display: none; }`을 추가하세요. 탭 매니페스트가 선언하는 `block` 모양의 자리표시자는 행이 들어갈 공간을 확보합니다. 서버 마크업의 `<sf-tabs>`에 `data-sf-skeleton="block"`을 지정하고 `--sf-skeleton-block-size`로 높이를 설정합니다. 기본값은 크기 1 컨트롤의 높이입니다.

## 변형

### 모양

`type` • 기본 모양은 밑줄 • [참조 문서](#속성)

탭에는 두 가지 종류가 있습니다.

- **밑줄** — `type`을 생략했을 때의 기본 모양입니다. 레이블은 본문색으로 표시하고 선택한 레이블의 글자 너비만큼 기본색 2px 밑줄을 긋습니다. 선택한 레이블은 굵게 표시하며 굵은 글자 너비를 미리 확보하여 인접 탭이 밀리지 않습니다. 탭은 서로 맞닿고 탭의 행 전체를 클릭할 수 있습니다.
- **배경 강조** — `type="pills"`. 선택한 탭에 테마의 연한 배경색을 적용합니다. 다른 탭은 배경이나 테두리 없이 텍스트만 표시합니다.

:::example {id="components/tabs/smart-appearance" label="선과 가이드"}
:::

### 크기

`size`, `type` • [참조 문서](#속성)

`size` 값은 `1/2`, `1`(기본값), `2` 중 하나입니다. `type="underline"` 탭은 좌우 여백 없이 레이블 아래에 선을 표시합니다. 탭 사이 간격은 `size="1/2"`에서 20px, `size="1"`에서 24px, `size="2"`에서 32px입니다. 탭 높이는 해당 크기의 컨트롤과 같은 32, 40, 48px이며 높이 전체가 클릭 영역입니다. 선 두께는 각각 2, 2, 3px입니다.

:::example {id="smart-components/tabs/sizes" label="크기"}
:::

### 밀도

`data-sf-density` • [밀도](/ko/guide/size-and-type/density/)

조밀한 밀도(화면 또는 패널의 루트에 `data-sf-density="compact"`)에서는 탭이 버튼, 필드와 함께 한 단계 내려갑니다. 별도의 밀도 속성은 없으며, 명시한 `size`가 밀도보다 우선합니다. 휴대전화에서는 밀도가 적용되지 않으므로 두 예시가 같습니다.

:::example {id="smart-components/tabs/density" label="기본과 조밀" preview=inline}
:::

### 위치

`type` • [참조 문서](#속성)

`type="vertical"`을 사용하면 탭이 세로 메뉴처럼 배치됩니다. 현재 탭에 선택한 메뉴 항목의 배경색을 적용하고 레이블은 줄 시작에 맞춥니다. 위아래 화살표로 이동합니다. 휴대전화에서는 ‘더 보기’가 있는 가로 행으로 바뀝니다.

:::example {id="smart-components/tabs/vertical" label="수직 탭"}
:::

### 오직 아이콘들

`variant`, `items` • [참조 문서](#속성)

`variant="icons"`은 간단한 아이콘 형태의 요소를 보여줍니다. `items`에 언급된 이름은 해당 요소의 이름으로 유지됩니다.

:::example {id="smart-components/tabs/icons" label="아이콘과 기호들을 나타내는 작은 그림들"}
:::

## 상태

### 선택됨

`active-index` • 기본값 `0` • [참조 문서](#속성)

초기 탭은 `active-index`으로 표시됩니다. 이는 공시 목록에서 0부터 시작하여 순번을 나타냅니다.

:::example {id="smart-components/tabs/active" label="두 번째 탭이 열렸습니다."}
:::

### 비활성

`disabled` 해당 필드가 줄에서 제외됩니다.

:::example {id="smart-components/tabs/disabled" label="접근 불가능한 탭"}
:::

## 동작

### 키보드

그룹 내의 화살표는 탭을 전환하고 접근 불가능한 항목을 건너뜁니다. 수직 그룹의 축은 수직입니다. 모든 키에 대한 자세한 내용은 “접근성” 섹션에 있습니다.

:::example {id="components/tabs/smart-keyboard" label="결과"}
:::

### 두 가지 옵션의 스위치

각 탭마다 고유한 패널이 있습니다. 두~세 개의 패널이 없는 전환 버튼은 여러 개의 버튼 그룹 (`<sf-segmented appearance="track">`)을 나타냅니다.

```html
<sf-segmented appearance="track" aria-label="모양" value="edit"
  items='[{"value":"edit","label":"편집자"},{"value":"code","label":"코드"}]'></sf-segmented>
```

이것은 `radiogroup` 단일 경로 `Tab`로 구성되며, 화살표 `Home`와 `End`를 사용합니다. 이 경로의 높이는 `sf-button`와 동일한 `size`의 높이에 해당합니다. 따라서 이 그룹은 버튼과 같은 줄에 위치합니다. 약은 버튼의 높이와 일치하지 않고, 버튼 주변에서 높이가 일치하지 않습니다. 자세한 내용은 [세그먼트 컨트롤](/ko/smart/actions/segmented/)을 참조하십시오.

### 탭이 너무 많아서 공간이 부족할 때

`overflow="more"`(기본값)은 공간이 부족하면 탭을 행 끝의 ‘더 보기(n)’ 버튼으로 옮깁니다. `overflow="scroll"`은 행을 스크롤하고 `overflow="wrap"`은 탭을 다음 줄로 넘깁니다. ‘더 보기’를 누르면 이 탭들이 표준 메뉴로 열립니다. 현재 탭은 행에 남으며 메뉴에서 탭을 선택하면 해당 탭이 활성화됩니다. 고정된 탭도 좁은 화면에서 현재 탭과 함께 행에 남으며 다른 탭이 자리를 내줍니다. 화살표로 행 안의 탭을 이동하며 마지막 탭 다음에는 ‘더 보기’로 이동합니다. 이 버튼에서 뒤로 가면 행의 마지막 탭으로, 앞으로 가면 첫 번째 탭으로 이동합니다.

### 아이콘, 카운터, 링크

`setItems`로 설정된 탭에는 `icon`, `count` – 서명 후의 작은 카운터 – 과 `href`가 있습니다. 아이콘의 이름은 [아이콘 목록](/ko/components/content/icons/)에서 가져옵니다.

각 탭마다 `href`이 있을 때, 목록이 링크의 줄로 변합니다: `<nav>` 일반적인 동일 유형의 링크로, 패널 없이. 이는 각 기록 카드 섹션에서 사용되는 방식이며, 각 섹션마다 고유한 주소가 있습니다. 현재 링크는 `aria-current="page"`으로 표시되며, `Cmd` 또는 `Ctrl`를 클릭하면 브라우저 새 탭에서 링크가 열립니다. `key`는 탭의 고정 식별자이며, 그렇지 않은 경우 숫자를 사용합니다.

```js
tabs.setItems([
  {key: 'all', label: '전체', count: 128},
  {key: 'mine', label: '내 항목', count: 7, icon: 'person'},
  {key: 'archive', label: '보관함'},
]);
```

:::example {id="smart-components/tabs/links" label="링크 목록"}
:::

### 주소에 추가 정보

`hash` • [참조 문서](#속성)

`hash`을 사용하면 선택한 탭이 페이지 주소에 `#<key>` 형식으로 기록되고 브라우저 방문 기록에 항목이 추가됩니다. 뒤로 가기로 이전 탭으로 돌아갈 수 있으며 `#<key>`이 포함된 링크나 새로고침으로 같은 탭을 열 수 있습니다. 패널 안의 요소를 가리키는 링크도 해당 탭을 엽니다.

### 눈에 띄는 모습과 필요에 따른 패널

`sticky`, `lazy` • [참조 문서](#속성)

`sticky`을 사용하면 패널을 스크롤해도 탭 행이 보입니다. 긴 레코드 카드나 설정 화면에 적합합니다. 상단 여백은 `--sf-tabs-sticky-top`로 설정합니다. `lazy`을 사용하면 각 탭의 패널을 처음 열 때 렌더링하고 이후에는 유지합니다. 무거운 패널은 열기 전까지 로드하지 않습니다.

:::example {id="smart-components/tabs/sticky" label="주소의 입력 필드, 화면에 보이는 행" preview=sandbox}
:::

### 탭 설정

`configurable` 속성을 지정하면 행 끝에 ‘탭 설정’ 버튼이 나타납니다. 설정 메뉴에서 마우스, 터치 또는 키보드로 탭 순서를 바꾸거나 체크박스로 탭을 표시하고 숨길 수 있습니다. 고정된 탭(`pinned: true`)에는 체크박스 대신 고정 아이콘이 표시되며 숨길 수 없습니다. 고정 탭은 선언된 순서대로 맨 앞에 배치됩니다. 설정 목록에 드래그 핸들이 없고 다른 탭을 그 앞으로 옮길 수 없으며 `sf-tabs-settings-change`의 `order`은 고정 탭의 키로 시작합니다. 저장된 순서가 다르더라도 `setSettings()`는 고정 탭을 맨 앞에 표시합니다. 고정 탭은 ‘더 보기’로 이동하지 않습니다. 변경은 즉시 적용되며 메뉴 하단에는 ‘초기화’만 있습니다.

:::example {id="smart-components/tabs/configurable" label="더 보기"}
:::

이 컴포넌트는 선택 정보를 저장하지 않습니다. 대신 `sf-tabs-settings-change`, `{order, hidden}`, `sf-tabs-settings-reset`을 전송하고, 저장된 앱은 `setSettings({order, hidden})`를 반환합니다.

- 더 이상 파일에 포함되지 않은 키가 무시됩니다.
- 저장 순서에 포함되지 않은 페이지가 표시된 위치로 이동하고 나타납니다.
- 숨겨진 탭이 ’더 보기’ 옵션에 표시되지 않지만, 설정에서 다시 나타납니다. 하지만 숨겨진 탭이 활성화되어 있다면, 링크를 통해 또는 코드에서 열린 경우, 활성화된 동안 해당 위치에서 표시됩니다.
- 초기 데이터를 초기화한 후, 해당 컴포넌트는 선언된 순서를 표시합니다. 하지만 애플리케이션이 `setSettings` 응답할 때까지는 표시되지 않습니다. 응답은 `setSettings({order: [], hidden: []})`를 통해 가능하거나, 응답하지 않을 수도 있습니다.
- `sf-tabs-settings-change`의 `reason` 값은 탭 순서를 바꾸면 `order`, 탭을 표시하거나 숨기면 `visibility`입니다.
- `sf-tabs-settings-change` 이벤트가 발생한 시점에는 이미 선택이 화면에 반영되어 있습니다. 앱은 값을 저장하면 되며 `setSettings()`을 다시 호출할 필요가 없습니다.

처음 렌더링이 사람과 유사하게 되도록, `setSettings()`을 `setItems()` 바로 뒤에 호출하고, 동일한 작업에서 `customElements.whenDefined('sf-tabs')` 이후에 실행합니다. 이 선택 사항은 [개인별 보기 설정](/ko/guide/smart-components/view-preferences/)로도 저장할 수 있습니다. 앱은 `{v: 1, order, hidden}`를 `SF.Preferences.write('sf-tabs/<키>', …)`을 통해 쓰고, `SF.Preferences.read()`을 통해 읽습니다.

### 내부 탭

각 `<sf-tabs>`은 본인만의 직접적인 항목만을 관리하기 때문에, 중첩된 그룹은 독립적인 선택, 초점 및 패널을 유지합니다.

:::example {id="components/tabs/smart-nested" label="결과"}
:::

### 데이터와 자체적인 설명

`setData({data})`은 `data`에서 `tabs`과 `panels` 배열을 받습니다. 항목에 스마트 컴포넌트 설명자를 지정할 수 있습니다. 바깥쪽 탭 요소만 접근 가능한 이름과 포커스를 관리하고 내부 뷰는 장식 콘텐츠로 동작합니다.

:::example {id="components/tabs/smart-data" label="결과"}
:::

### 코드 전환

`goTo(index)`은 사용자가 탭 순서를 바꾼 뒤에도 선언된 목록의 인덱스(0부터 시작)로 탭을 엽니다. 비활성화된 탭으로는 전환하지 않습니다. 결과로 `{outcome: 'applied'}` 또는 `{outcome: 'refused', reason}`을 반환하며 이벤트는 보내지 않습니다. `sf-tabs-change`는 사용자 동작을 알리는 이벤트입니다. 사용자가 탭을 전환하면 요소는 `detail.previous`, `detail.current`, `detail.item`, `detail.items`을 포함한 버블링 이벤트 `sf-tabs-change`를 보냅니다. `previous`과 `current`은 선언된 목록의 인덱스이고 `item`는 `key`, `label`, `count`을 포함한 전체 항목입니다. `onTabChange(handler)`은 이벤트를 구독하고 새 탭의 인덱스를 핸들러의 첫 번째 인수로 전달합니다.

예시에서 버튼은 `goTo(2)`을 호출하고 그 원본을 표시하며, 탭 클릭은 `onTabChange`로 전송됩니다.

:::example {id="components/tabs/smart-go-to" label="코드 조각" preview=sandbox log="sf-tabs-change" log_open=true}
:::

만약 특정 탭을 `#`에 보관하는 대신 주소의 매개변수에 저장해야 한다면, 해당 탭은 `key`에 기록하고 다시 읽습니다. 키(스)를 누르면 탭이 한 번씩 전환되므로, 키에 적합한 `replaceState`이 적절하며, 클릭에는 `pushState`가 적합합니다.

```js
const keys = tabs.getData().tabs.map((item) => item.key);
const fromAddress = () => Math.max(0, keys.indexOf(new URL(location.href).searchParams.get('tab')));
tabs.goTo(fromAddress());
let byKeyboard = false;
tabs.addEventListener('keydown', () => { byKeyboard = true; });
tabs.addEventListener('pointerdown', () => { byKeyboard = false; });
tabs.addEventListener('sf-tabs-change', ({detail}) => {
  const url = new URL(location.href);
  if (url.searchParams.get('tab') === detail.item.key) return;
  url.searchParams.set('tab', detail.item.key);
  history[byKeyboard ? 'replaceState' : 'pushState'](null, '', url);
});
window.addEventListener('popstate', () => tabs.goTo(fromAddress()));
```

주소를 알고 있는 서버는 자동으로 `active-index`을 설정하고, 첫 번째 렌더링에서 원하는 탭을 보여줍니다.

## 접근성

- 각 그룹은 접근 가능한 이름을 필요로 합니다: `aria-label` 또는 `aria-labelledby`를 `<sf-tabs>`에서.
- 탭 그룹은 `Tab` 순서에서 한 번만 멈춥니다. 그룹 방향의 화살표를 누르면 현재 줄에 표시된 탭을 순환하며 포커스를 옮기고 해당 탭을 엽니다. 비활성화된 탭과 ‘더 보기’ 메뉴에 있는 탭은 건너뜁니다. 마지막 탭에서 앞으로 이동하면 ‘더 보기’ 버튼이 있을 때 이 버튼으로 이동합니다. ‘더 보기’와 설정 버튼은 `Tab` 키로도 각각 접근할 수 있습니다. 오른쪽에서 왼쪽으로 쓰는 가로 그룹에서는 좌우 화살표 방향이 반대입니다. `Home` 및 `End` 키는 각각 선택 가능한 첫 번째 탭과 마지막 탭으로 이동합니다.
- `variant="icons"`의 아이콘에 있는 레이블은 `items`에서 가져온 것이므로, 이 레이블은 보이지 않는 곳에서도 사용될 수 있습니다.
- 개수 표시(`count`)는 탭의 접근 가능한 이름에 포함됩니다. 예를 들어 ‘디스크’ 탭에 3이 표시되면 이름은 ‘디스크 3’입니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `type` | 문자열 | 비어 있음 | `underline`, `pills`, `full`, `vertical` | 종류: type 또는 밑줄 없음 – 선 (기본: 선택된 캡션 아래 2px primary 선, 표면 위 텍스트), 캡슐 – 패널 (기본 컨테이너의 선택된 탭), 수직 – 메뉴 열 (현재 메뉴 항목의 현재 탭, 시작 부분의 캡션; 휴대폰에서는 ’더 보기’ 선). 전체: 항상 fit으로 선을 그립니다 (SF.deprecations에서 2027-01-01까지). |
| `size` | 문자열 | `1` | `1/2`, `1`, `2` | — |
| `variant` | 문자열 | `buttons` | — | — |
| `top-position` | 문자열 | `start` | — | — |
| `active-index` | 정수 | `0` | 0 이상 | — |
| `top-class` | 문자열 | 비어 있음 | — | — |
| `panel-class` | 문자열 | 비어 있음 | — | — |
| `overflow` | 문자열 | `more` | `scroll`, `wrap`, `more` | 탭이 너무 많을 때, 다음 세 가지 방법으로 처리됩니다: (기본적으로) 너무 많은 탭이 ’더 보기 (n)’ 메뉴로 이동합니다. (활성 탭은 항상 줄에 유지됩니다), 스크롤 (줄을 스크롤합니다), 또는 탭을 묶습니다 (탭들이 한 줄에 여러 개로 나뉩니다). |
| `fit` | 문자열 | `auto` | `auto`, `always`, `never` | 모든 내용이 들어가면, 줄을 균등하게 나누어 분할하는 것이 가능한지 확인합니다 (C96): `auto` – 줄의 폭이 이미 44rem (h1 컨테이너의 폭)인 경우, 두 개 또는 네 개의 패널이 있는 경우 `always` 또는 `never`. 내용이 모두 들어가면, 남는 부분은 ’더 보기 (n)’으로 이동합니다. (수직 패널에는 적용되지 않습니다.) |
| `fold` | 문자열 | `auto` | `auto`, `never` | 수직 탭이 좁은 공간에서 ’더 보기’ 행으로 변환되나요: `auto` (기본값) – 이미 44rem의 위치를 차지하고, `never` – 수직 목록은 열의 너비를 스스로 정의하는 호스트에서 어떤 너비에서도 유지됩니다. `type="vertical"`에만 해당합니다. |
| `configurable` | 예/아니요 | 아니요 | — | 탭의 끝에 있는 “탭 설정” 기능은 기본 메뉴를 엽니다. 탭은 목록 형태로 드래그하여 표시할지 여부를 각 탭마다 표시할 수 있으며, 고정된 탭은 움직이지 않습니다. 또한, “초기화” 버튼이 하단에 있습니다. 이 기능은 앱의 설정을 저장합니다: sf-tabs-settings-change {순서, 숨김}, sf-tabs-settings-reset, setSettings({순서, 숨김). |
| `lazy` | 예/아니요 | 아니요 | — | 패널은 해당 탭을 처음 열 때 렌더링되며 이후 다른 탭으로 이동해도 상태를 유지합니다. 처음 열기 전에는 탭의 aria-controls가 가리킬 수 있도록 빈 패널을 숨겨 둡니다. 처음 열 때 sf-tabs-change은 패널이 렌더링된 후 발생합니다. 페이지 자체 패널 `<div role="tabpanel">`은 이미 페이지에 있으므로 이 동작의 대상이 아닙니다. |
| `hash` | 예/아니요 | 아니요 | — | 선택된 탭의 주소를 저장합니다. 탭을 선택하면 #&lt;id&gt;로 새로운 기록이 생성되고(경로는 저장됨), ’뒤로’는 이전 탭으로 돌아갑니다. 로드될 때, ’뒤로’와 ’앞으로’ 및 해당 #&lt;id&gt; 링크 – 또는 패널 내의 요소 –는 해당 탭을 엽니다. 모든 항목에 ID를 할당합니다. 기본적으로 비활성화되어 있습니다. 이 페이지는 sf-tabs에서 사용됩니다. 탭 탐색 기능에는 사용되지 않습니다. |
| `sticky` | 예/아니요 | 아니요 | — | 패널을 스크롤해도 탭 행은 페이지 표면에 고정되어 보입니다(position: sticky, 상단 위치 --sf-tabs-sticky-top, 기본값 0). 긴 레코드 카드나 설정 화면에 적합합니다. |
| `selected` | 문자열 | 비어 있음 | — | 선택된 탭의 ID (그것의 키, 또는 그 위치). |
| `aria-label` | 문자열 | 비어 있음 | — | — |
| `items` | 목록 | `[]` | — | 항목 (setItems를 통해 정의됨)은 key (설정의 고정 ID, 또는 인덱스), 아이콘, 카운트 (서명 후의 작은 카운터, 읽기는 해당 이름과 함께 - ’접근, 2 오류’), href (주소; 각 항목에 href가 있는 경우, 행이 링크 스트립으로 변환됨 - &lt;nav&gt; 내의 &lt;a&gt;를 사용하여, 현재 aria-current=’page’로 설정, tablist 및 화살표 없이, Tab 및 Enter는 링크와 동일하게 작동, 하나의 항목에 href가 있는 경우, 해당 항목이 주소로 이동), 그리고 pinned (절대로 숨지 않음, 설정에 고정됨), disabled (항목이 계속 포커스를 유지하며, aria-disabled를 설정하고 아무것도 선택하지 않음), 그리고 hint (프레임워크의 팝업 내의 짧은 텍스트, 해당 항목의 설명으로 읽음; 비활성화된 항목의 경우, 왜 비활성화되었는지 설명), 오류 (항목 내의 오류 수: 서명 후의 오류 카운터, 이름과 함께 읽기 - ’접근, 2 오류’; setErrors({id: n})을 사용하여 ID로 설정). 속성은 ’label::flags|label’ 또는 JSON 배열 형식으로 제공되며, 서명에 ’|’ 또는 ’::’이 포함된 경우 JSON으로 작성됩니다. |
| `settings` | 객체 | — | — | — |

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
| `setData(args: object)` | 객체 | 현재 데이터와 기존 데이터를 통합하여 업데이트하고 다시 그립니다. 탭이나 아이템은 탭으로, 패널이나 콘텐츠는 패널로 변경합니다. 객체가 아닌 값은 무시합니다. |
| `setPanels(args: object)` | 객체 | 데이터 내의 패널을 대체하고, 다시 그립니다. |
| `goTo(args: object\|number)` | 객체 | index 위치의 탭을 활성화합니다. 범위를 벗어나면 0을 사용합니다. 비활성화된 탭이나 현재 탭은 건너뜁니다. active-index를 설정하고 sf-tabs-change 이벤트를 보냅니다. |
| `goToError()` | 객체 | 첫 번째 항목을 열고, 이 항목에는 오류가 있으며, 해당 패널의 첫 번째 잘못된 필드에 포커스를 둡니다 ([aria-invalid=true], [invalid] 또는 :invalid) – 예를 들어, 유효성 검사 실패 후 ’저장’ 양식의 경우; 오류가 없는 경우, 오류 없음으로 이동합니다. 변경 사항은 알리지 않습니다. |
| `getData()` | 객체 | 설정된 데이터(탭, 패널 등)를 반환합니다. 초기 상태에서는 탭과 패널을 비웁니다. |
| `setItems(items: array\|function, reason?: string)` | 객체 | 데이터 내의 탭을 대체하고, 현재 탭을 가져와 다시 그립니다. |
| `setState(nextState: object)` | 객체 | 각 키를 kebab-case 형식으로 기록합니다. 배열은 ’label:flags’ 형태로 연결된 기록으로 시리얼화됩니다. false, null, undefined 또는 빈 값은 속성을 제거하고, true는 이를 비웁니다. |
| `onTabChange(handler: function, options?: object\|boolean)` | 객체 | sf-tabs-change 핸들러를 등록합니다. 핸들러는 (current, detail, event)를 인수로 받습니다. 함수가 아닌 값은 무시합니다. |
| `setSettings(settings: object)` | 객체 | 사용자 저장된 키보드 레이아웃을 적용합니다: {order: [키], 숨겨진: [키]}. 더 이상 목록에 없는 키는 무시됩니다. 순서에 명시되지 않은 항목은 표시된 위치로 이동합니다. 고정된 탭은 절대 숨겨지지 않습니다. 활성 탭은 숨겨져 있더라도 표시된 위치에 나타납니다. |
| `setErrors(errors: object)` | 객체 | 각 패널마다 기록 ID를 기준으로 오류를 발생시킵니다 ({profile: 0, access: 2}). 탭은 숫자와 함께 탭 이름을 표시합니다. 존재하지 않는 ID는 해당 항목에 자체 오류를 할당합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-tabs-change` | `{ selected: any, previous: number, current: number, item: object, items: array }` | — |
| `sf-tabs-settings-change` | `{ order: array, hidden: array, reason?: "order" \| "visibility" }` | 사용자가 설정에서 탭을 이동, 표시 또는 숨겼을 경우, 즉시 적용됩니다. 앱은 setSettings를 사용하여 선택 사항을 저장하고 다시 불러옵니다. |
| `sf-tabs-settings-reset` | 빈 객체 | 사용자가 선언된 상태를 되돌리도록 요청했습니다. 앱이 setSettings를 통해 응답할 때까지 이 상태를 보여줍니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-tabs>`, 계약 `smart.tabs` 버전 `1.7.3` |
| 배포 | Framework 릴리스 `ui-87018fb0417e` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 이것은 탭 형식으로 읽어지는 내용입니다. 설명이나 `aria-label`이 필요하며, 키보드에서 `Tab`, `←`, `→`, `↑`, `↓`, `Home`, `End`, `Enter`, `스페이스`을 사용해야 합니다. |
| 소스 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tabs` |
| 클래스 규칙 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tabs` |

## 함께 보기

- [탭](/ko/components/navigation/tabs/) — 스마트 요소 없이 CSS 클래스로 구성한 탭입니다.
- [세그먼트 컨트롤](/ko/smart/actions/segmented/) — 별도 패널 없이 두세 가지 옵션 사이를 전환합니다.
- [드롭다운 목록](/ko/smart/navigation/dropdown/) — 옵션이 많을 때 접힌 목록에서 선택합니다.
- 레시피: [‘양식 저장과 오류 처리’](/ko/recipes/edit/save-and-errors/)
