---
title: "팝오버"
description: "버튼 옆에 필터, 설정, 목록 등의 작은 패널을 열고 닫은 후에는 포커스를 되돌립니다."
---

# 팝오버

:badge[sf-popover]{variant=outline scheme=on-surface size=1/2} :badge[1.12.0]{variant=outline scheme=on-surface size=1/2}

팝오버는 필터, 필드 설정, 추가할 항목 목록 등을 버튼 옆에 표시합니다. `Escape`를 누르거나 바깥을 클릭하면 닫히고 버튼으로 포커스가 돌아갑니다. 객체 작업 메뉴에는 [컨텍스트 메뉴](/ko/smart/navigation/context-menu/)를, 폼 값 선택에는 [드롭다운 목록](/ko/smart/navigation/dropdown/)를, 사용자의 집중을 요구하는 작업에는 [모달 창](/ko/smart/overlays/modal/)를 사용하세요.

## 예제

:::example {id="smart-components/popover/overview" label="결과"}
:::

## 마크업

`<sf-popover>` 안에 버튼과 패널을 배치합니다.

```html
<sf-popover label="상태 필터">
  <sf-button slot="trigger" text="상태"></sf-button>
  <div slot="content" class="p-2">…</div>
</sf-popover>
```

버튼에는 `slot="trigger"`를, 패널에는 `slot="content"`를 지정합니다. 컴포넌트는 둘을 이동하지 않으므로 원하는 템플릿에서 원래 위치에 렌더링할 수 있습니다. 버튼 어느 부분을 눌러도 패널이 열리거나 닫힙니다. 패널 안의 클릭은 각 콘텐츠가 처리합니다.

패널에는 배경, 모서리 반경, 그림자가 적용됩니다. 내용이 가용 높이를 넘으면 내부를 스크롤할 수 있습니다. 콘텐츠가 안쪽 여백을 지정하며 패널 자체는 가장자리 요소의 포커스 링을 자르지 않도록 `--sf-focus-room`(4px)만 확보합니다. 스크롤할 때도 같은 여백을 유지합니다.

## 변형

### 적합한 형태 선택하기

툴팁, 물음표 도움말, 콘텐츠 패널은 같은 팝업 배치 방식을 사용합니다. 트리거 옆에 놓이고 화면 경계를 넘지 않으며 `Escape`로 닫힙니다. 여는 동작과 표시할 내용에 따라 적절한 형태를 선택합니다.

| 필요한 기능 | 사용할 컴포넌트 | 여는 방법 |
|:---|:---|:---|
| 아이콘 버튼이나 숫자의 이름, 단축키 등 짧은 설명 | [도구 설명](/ko/smart/feedback/tooltip/) | 포인터를 올리거나 포커스를 준 뒤 0.5초 후 열림. 휴대전화에서는 길게 누름 |
| 필드 또는 설정 레이블 설명 | [물음표 도움말](/ko/smart/feedback/help-mark/) | 레이블 밖에 나란히 배치된 별도 ‘?’ 버튼 누르기 |
| 필터, 설정, 목록, 여러 필드로 구성한 폼 | 팝오버 `sf-popover` | 버튼을 누르면 포커스가 안으로 이동하고 패널을 닫으면 돌아옴 |

툴팁 안에는 링크와 버튼을 넣지 않습니다. 클릭할 요소는 물음표 도움말이나 팝오버에 넣으세요.

:::example {id="smart-components/popover/which" label="툴팁, 물음표 도움말, 패널"}
:::

### 위치

`placement`로 버튼의 어느 가장자리에서 패널을 열지 지정합니다. `bottom-end`(기본값), `bottom-start`, `top-start`, `top-end`, `inline-start`, `inline-end` 중 하나입니다. 논리적 위치는 오른쪽에서 왼쪽으로 쓰는 문서에서 반대로 적용됩니다.

:::example {id="smart-components/popover/placement" label="여섯 가지 열림 위치"}
:::

패널은 페이지 최상위 레이어로 이동하지 않고 버튼 옆의 문서 흐름에 남습니다. 조상 요소의 `overflow: hidden`가 패널을 자를 수 있으므로 버튼 아래 공간을 확보하거나 다른 방향으로 여세요.

### 너비

`width`를 생략하면 가장 긴 줄에 맞춰 패널 너비를 정합니다. 길이가 다른 목록 항목이 있으면 `width`에 `width="20rem"` 같은 값을 지정하세요.

:::example {id="smart-components/popover/width" label="너비"}
:::

## 동작

### 열기와 닫기

`open`는 현재 패널의 열림 상태를 반영하며 읽거나 설정할 수 있습니다. 코드에서는 `show()`, `close()`, `toggle(force)`를 사용하고 `returnFocus()`로 버튼에 포커스를 되돌립니다. 열기 전에는 취소 가능한 `sf-popover-open`가, 닫기 전에는 `{reason, unsaved}`가 포함된 취소 가능한 `sf-popover-close`가 발생합니다. 열린 후 `sf-popover-opened`가, 닫힌 후 `{reason}`가 담긴 `sf-popover-closed`가 발생합니다. 닫힌 이유는 `escape`, `outside`, `close`(버튼을 다시 누름), `api` 중 하나입니다.

기본적으로 `Escape` 또는 바깥 클릭으로 닫습니다. `dismissible="false"`는 두 방식을 모두 끕니다. 이 경우 마법사 단계가 끝났을 때처럼 페이지에서 `close()`를 호출해 닫으세요.

```js
const popover = document.querySelector('sf-popover');

popover.addEventListener('sf-popover-opened', () => {
  popover.querySelector('[slot="content"] input')?.focus();
});
popover.addEventListener('sf-popover-closed', () => {
  applyFilter();
});
```

예제에서는 패널이 열린 뒤 검색 필드로 포커스를 옮기고 닫힌 뒤 목록을 필터링합니다.

:::example {id="smart-components/popover/focus-field" label="패널을 열 때 필드에 포커스 주기" preview=sandbox log="sf-popover-opened sf-popover-closed" log_open=false}
:::

## 접근성

- 패널에는 접근 가능한 이름이 필요합니다. `<sf-popover>`의 `label`가 패널의 `aria-label`로 전달됩니다. `surface-role`로 `dialog`(기본값), `menu`, `listbox`, `group` 중 역할을 지정합니다. `<sf-popover>` 자체에 `role` 속성을 지정하면 컴포넌트가 이를 패널로 옮기고 콘솔에 경고를 출력합니다.
- 버튼에 접근 가능한 이름을 지정하세요. 컴포넌트는 현재 패널 상태와 역할에 따라 `aria-expanded` 및 `aria-haspopup`를 자동 설정합니다.
- 열 때 포커스는 버튼에 남습니다. 사용자가 키보드로 패널을 사용한다면 첫 필드로 포커스를 옮기세요. 닫으면 버튼으로 돌아갑니다.
- `Escape`로 패널을 닫습니다. 내부에 열린 달력이나 목록이 있으면 첫 번째 키 입력은 그것만 닫습니다. `Escape`는 항상 가장 안쪽의 열린 레이어가 처리합니다. `dismissible="false"`이면 패널에 별도 닫기 버튼이 필요합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `placement` | 문자열 | `bottom-end` | `bottom-start`, `bottom-end`, `top-start`, `top-end`, `inline-start`, `inline-end`, `bottom`, `top`, `start`, `start-start`, `start-end`, `end`, `end-start`, `end-end` | 버튼 기준 패널 위치입니다. top, bottom, start, end는 버튼 중앙에 맞추고 -start 또는 -end를 붙이면 시작 또는 끝 가장자리에 맞춥니다(inline-start와 inline-end는 start-start와 end-start에 해당). start와 end는 쓰기 방향을 따릅니다. 창 경계에서는 버튼 가장자리를 따라 이동하거나 반대쪽으로 뒤집힙니다. |
| `label` | 문자열 | 비어 있음 | — | 패널의 접근 가능한 이름입니다. 역할만 있고 이름이 없으면 이름 없는 패널로 읽습니다. |
| `width` | 문자열 | 비어 있음 | — | 패널 너비입니다. 지정하지 않으면 가장 긴 줄에 맞추므로 이름 목록의 너비가 커지고 일정하지 않을 수 있습니다. |
| `offset` | 문자열 | 비어 있음 | — | 버튼과 패널 사이의 간격입니다. 토큰(var(--sf-space-1\/3))이나 CSS 길이로 지정합니다. 비워 두면 패널이 버튼에 닿고 화살표가 있으면 화살표 돌출 길이만큼 띄웁니다. |
| `arrow` | 예/아니요 | 아니요 | — | 버튼을 향한 화살표입니다. 기본적으로 꺼져 있습니다. 필터가 패널과 화살표 전체에 그림자를 적용합니다. 화살표를 사용하면 패널 자체는 스크롤하지 않으며 offset을 달리 지정하지 않는 한 간격은 화살표 돌출 길이(space 1/2)입니다. |
| `dismissible` | 예/아니요 | 예 | — | Esc와 바깥 클릭으로 닫습니다. 이를 직접 처리하는 소비자는 이 동작을 끄고 원하는 시점에 close()를 호출합니다. |
| `surface-role` | 문자열 | `dialog` | `dialog`, `menu`, `listbox`, `group` | 스크린 리더가 패널을 인식할 역할입니다(dialog, menu, listbox, group). sf-popover에 설정하면 패널에 role, 트리거에 aria-haspopup가 지정됩니다. |
| `unsaved` | 예/아니요 | 아니요 | — | — |
| `open` | 예/아니요 | 아니요 | — | 패널이 보이는지 나타냅니다. 속성에도 반영되므로 읽거나 설정할 수 있습니다. |
| `anchor` | 객체 | `null` | — | 트리거 대신 패널 위치의 기준으로 사용할 요소입니다. 칩, 열 머리글, 셀 등 원하는 컨트롤을 지정할 수 있습니다. 닫으면 그 요소에 포커스가 돌아갑니다. 열려 있을 때 그 요소를 누르면 닫힙니다(`reason` `close`). 없으면 호스트와 해당 트리거 옆에 배치합니다. 프로퍼티 전용입니다. |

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
| `toggle(args?: object\|boolean)` | 예/아니요 | 패널을 열거나 닫습니다. 불리언 값으로 특정 상태를 강제할 수 있습니다. |
| `show()` | 예/아니요 | 엽니다. |
| `close(args?: object)` | 예/아니요 | 닫습니다. |
| `returnFocus()` | 비어 있음 | 트리거로 포커스를 되돌립니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-popover-open` | 빈 객체 | `show()`, `toggle()` 또는 트리거 버튼으로 열기 전에 발생하는 취소 가능한 요청입니다. `preventDefault()`를 호출하면 닫힌 상태로 남고 호출 결과는 `refused`입니다. 열리면 `sf-popover-opened`가 발생합니다. |
| `sf-popover-opened` | 빈 객체 | 패널이 열렸습니다. `show()` 호출이나 페이지의 속성 지정으로 `open`가 `true`가 된 뒤 발생합니다. |
| `sf-popover-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | `close()`, `toggle()`, 트리거 버튼, Escape, 바깥 클릭으로 닫기 전의 취소 가능한 요청입니다. `preventDefault()`를 호출하면 열린 상태로 남습니다. `detail.reason`는 닫기 이유이며 닫힌 후 `sf-popover-closed`가 발생합니다. |
| `sf-popover-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | 패널이 닫혔습니다. `open`가 `false`가 된 뒤 발생하며 `detail.reason`는 닫힌 이유입니다(페이지가 설정을 변경한 경우 `api`). |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-popover>`, 계약 `smart.popover` 버전 `1.12.0` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/popover` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-popover` |

## 함께 보기

- [컨텍스트 메뉴](/ko/smart/navigation/context-menu/) — 객체의 작업 메뉴.
- [사이드 패널](/ko/smart/overlays/drawer/) — 작업 공간의 사이드 패널.
- 레시피: [‘알림 목록’](/ko/recipes/notify/notifications/)
