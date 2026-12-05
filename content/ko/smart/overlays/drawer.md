---
title: "사이드 패널"
description: "화면 가장자리에서 열리는 모달 패널, 비모달 패널, 고정 열, 바텀 시트를 제공합니다."
profile: reference
---

# 사이드 패널

:badge[sf-drawer]{variant=outline scheme=on-surface size=1/2} :badge[1.22.2]{variant=outline scheme=on-surface size=1/2}

드로어는 화면 가장자리에서 열리는 패널입니다. 기본 모달 패널은 페이지를 어둡게 덮고, `modal="false"`은 비모달, `docked`는 페이지의 고정 열, `placement="bottom"`는 바텀 시트입니다. 필터, 레코드 상세, 폼 도움말, 페이지 편집기의 블록 라이브러리 및 속성에 사용합니다. `modal`는 별도 모드가 아닌 일반 설정입니다.

`sf-modal`에 `position="inline-start"`, `"inline-end"` 또는 `"bottom"`를 지정하는 방식은 패널과 바텀 시트의 이전 이름입니다. 2027-01-01까지 지원하며 `SF.deprecations.list()`에 기록됩니다. 새 패널에는 `sf-drawer`을 사용하세요.

## 예제

:::example {id="smart-components/drawer/overview" label="비모달 패널" preview=sandbox}
:::

## 마크업

패널에 `id`, 제목, 모드를 지정합니다. 버튼은 별도 코드 없이 패널을 엽니다.

```html
<button type="button" data-drawer="toggle" aria-controls="help">도구 설명</button>
<sf-drawer id="help" modal="false" placement="inline-end" heading="도구 설명">
  <p>브라우저 탭에 표시되는 제목입니다.</p>
</sf-drawer>
```

버튼에는 `data-drawer="toggle"`, `open` 또는 `close`과 패널의 `id` 값을 가진 `aria-controls`가 필요합니다. `<sf-drawer>`에 `open`을 지정하면 즉시 표시합니다. 머리글의 닫기 버튼은 패널이 생성합니다. `show-close="false"`은 숨기고 `close-placement="outside"`는 가장자리 바깥에 두며 `close-label`은 이름을 바꿉니다. `close-on-esc` 및 `close-on-overlay`는 `Escape`와 배경 클릭으로 닫는 동작을 제어합니다.

기본 모달 패널은 페이지를 어둡게 하고 스크롤을 차단하며 포커스를 가둡니다. 닫으면 연 요소로 포커스가 돌아갑니다. 열 때는 `autofocus`이 있는 요소, 본문의 첫 입력 필드, 패널 자체 순으로 포커스를 둡니다. 읽기용 레코드, 복사 버튼이 있는 값, 링크 목록 등 필드가 없는 콘텐츠는 첫 버튼에 포커스를 주지 않습니다. `modal="false"`는 비모달로 열어 배경, 스크롤 차단, 포커스 가두기를 모두 끕니다. `overlay="false"`은 모달 패널의 어두운 배경만 숨깁니다.

닫기 버튼은 [닫기 버튼](/ko/smart/actions/close/) `sf-button-close`입니다.

`heading`은 표시할 제목이며 `label`는 제목이 없을 때의 접근성 이름입니다.

## 변형

### 열리는 방향

`placement`에 `inline-start` 또는 `inline-end`를 지정합니다. RTL 문서에서는 방향이 바뀝니다. `placement="bottom"`는 [바텀 시트](#바텀-시트)를 엽니다.

:::example {id="smart-components/drawer/placement" label="열리는 방향" preview=sandbox}
:::

### 크기

`size="1/2"`, `"1"`, `"2"`은 각각 44자, 52자, 64자 너비입니다(`--sf-measure-44/52/64`: 글자 크기 16에서 352, 416, 512px이며 글자 크기에 비례). `full`는 모서리를 둥글리지 않는 전체 너비이고 기본값은 `1`입니다. 단계는 바깥 너비를 뜻하며 데스크톱에서 양쪽 20px 안쪽에 콘텐츠가 놓입니다. 별도 너비가 필요하면 `1/2`과 `2` 사이에서 [너비 조절 손잡이](/ko/smart/overlays/resizer/)을 사용하세요. `width`에 단계 밖의 너비를 지정하는 방식은 2027-01-01까지 표시하지만 콘솔과 `SF.deprecations.list()`에 한 번 알립니다.

레코드 섹션이나 목차 등의 보조 열 너비는 `aside-width`에 선언합니다. 이 값을 기본 단계에 더하므로 필드의 공간이 줄지 않습니다. `1` 크기에 `aside-width="240px"`이면 416 + 240px입니다. 창 너비를 넘지 않으며 모바일에서는 열 너비를 더하지 않습니다.

44rem 미만의 모바일에서는 모든 사이드 패널이 테두리와 둥근 모서리 없이 전체 화면을 차지합니다. 가장자리 방향으로 스와이프하면 패널이 손가락을 따르다가 너비의 1/4을 이동하거나 빠르게 스와이프한 경우 닫힙니다. 필드, 버튼, 자체 가로 스크롤 요소의 동작을 가로채지 않습니다.

아래 예제는 1280px 데스크톱 너비로 그리며 열 안에서 가로 스크롤할 수 있습니다. 실제 44rem 미만 화면에서는 네 패널 모두 전체 화면이 됩니다.

:::example {id="smart-components/drawer/sizes" label="크기" preview=sandbox viewport=desktop}
:::

### 고정 패널

`docked`은 패널을 페이지 옆 `role="region"` 열로 만들고 배경, 스크롤 차단, 포커스 가두기를 끕니다. 페이지 컨테이너에 `data-sf-drawer-dock-host`을 지정하면 SIMAI Framework가 양쪽에 열린 고정 패널의 너비 합계에 맞춰 왼쪽과 오른쪽 여백을 동시에 조정합니다.

:::example {id="smart-components/drawer/docked" label="고정 패널 예제" preview=sandbox}
:::

`data-sf-drawer-dock-host` 호스트 너비가 임계값 이상이면 고정 패널이 페이지를 밀어 공간을 차지하고 미만이면 위에 겹칩니다. 호스트가 없으면 창 너비를 사용하며 크기가 변할 때 다시 계산합니다. 예제 호스트는 임계값보다 좁습니다. 반응형 미리보기에서 Desktop 너비로 열면 페이지가 밀리는 모습을 볼 수 있습니다.

### 바텀 시트

`placement="bottom"`은 아래에서 전체 너비로 올라오는 공통 시트입니다. 위쪽 모서리는 둥글고 손잡이 막대는 모든 화면에서 24 × 4px입니다. 최대 너비는 44rem이며 중앙에 놓습니다. 모바일 메뉴, 설정, 팝업 폼, 대화상자의 바텀 시트도 같은 모양과 아래로 스와이프하는 동작을 사용합니다.

- `snap="auto|half|full"`은 기본 높이입니다. 콘텐츠 높이(앱 머리글 아래 공간 이내), 사용 가능 높이의 절반 또는 전체를 지정합니다.
- 손잡이는 1/2 단계 컨트롤 높이의 버튼입니다. 클릭 또는 `Enter`로 절반과 전체 높이를 전환합니다. 위아래 방향키는 `auto`, `half`, `full` 사이에서 이동합니다. 변경마다 `sf-drawer-snapped`가 발생하고 코드에서는 `setSnap()`으로 높이를 설정합니다.
- 손잡이나 머리글을 아래로 스와이프하면 닫히고 `full`에서는 `half`로 내려갑니다. 위로 스와이프하면 전체 높이로 펼쳐집니다. 시트는 손가락을 따라 움직입니다.
- 모달 시트는 포커스를 내부에 유지하고 닫으면 복귀시킵니다. `Escape`은 맨 위 레이어만 닫습니다.
- 화면 아래 안전 영역을 유지하고 줄어든 모션 설정에서는 애니메이션 없이 나타납니다.

바텀 시트에는 `docked`이 적용되지 않습니다. 시트는 항상 페이지 위에 표시됩니다.

:::example {id="smart-components/drawer/sheet" label="바텀 시트" preview=sandbox}
:::

## 동작

### 고정 전환 임계값

기본값은 48rem입니다. 패널의 `dock-breakpoint` 속성 또는 루트, 호스트, 조상의 `--sf-drawer-dock-breakpoint` 변수로 재정의하며 속성이 우선합니다. 값은 `rem`, `em` 또는 `px` 길이이며 패널마다 독립적으로 계산합니다. 양쪽에 패널이 있는 읽기 열은 넓은 임계값을 지정하여 좁은 화면에서 본문을 누르는 대신 겹치게 하세요. 루트의 `--sf-drawer-dock-breakpoint: 64rem`은 모든 패널에, `dock-breakpoint="80rem"`은 한 패널에 적용합니다.

열은 `--sf-surface-page` 배경과 테두리를 사용하고 그림자는 없습니다. 공간이 부족해 페이지 위에 겹치면 떠 있는 표면과 그림자로 바뀝니다. 루트의 `data-sf-drawer-column="true"` 또는 `"false"` 속성으로 현재 모양을 확인할 수 있습니다. 두 모양의 배경은 `--sf-drawer-background`로 바꿉니다.

열린 패널 너비는 `--sf-drawer-dock-inline-start`과 `--sf-drawer-dock-inline-end`로 제공되며 위쪽 머리글 높이는 `--sf-drawer-dock-block-start`에 지정합니다.

### 앱 머리글 아래의 패널

기본 패널은 창 상단에서 시작해 뒤로 가기, 제목, 작업이 있는 앱 머리글을 덮습니다. `--sf-drawer-block-start`에 머리글 높이를 지정하면 모든 슬라이드 패널, 모달, 바텀 시트와 배경이 그 아래에서 시작해 머리글을 계속 이용할 수 있습니다. `block-start`는 패널 하나의 오프셋입니다. 고정 패널 위의 머리글에는 `--sf-drawer-dock-block-start`을 쓰고 없으면 `--sf-drawer-block-start`을 따릅니다.

```html
<html style="--sf-drawer-block-start: var(--app-bar-height)">
<sf-drawer id="structure" modal="false" placement="inline-start" heading="구조">…</sf-drawer>
<sf-drawer id="preview" block-start="4rem" placement="inline-end" heading="미리보기">…</sf-drawer>
```

### 외부 토글로 여닫는 패널

모바일 하단 탐색이나 머리글 버튼 등 외부 토글로 여닫는다면 자체 닫기 버튼이 중복될 수 있습니다. `controlled`을 지정하면 패널 밖에서 `aria-controls`에 패널의 `id` 값이 설정된 요소가 보이는 동안 닫기 버튼을 숨깁니다. 다른 레이아웃에서 토글이 사라지면 버튼이 돌아옵니다. `Escape`로도 닫을 수 있습니다. 항상 숨기려면 `show-close="false"`를 지정하세요.

```html
<nav><button type="button" aria-controls="structure" data-drawer="toggle">구조</button></nav>
<sf-drawer id="structure" controlled modal="false" placement="inline-start" heading="구조">…</sf-drawer>
```

같은 토글로 고정 패널을 숨기면 페이지가 공간을 되찾습니다. 토글의 `aria-expanded`은 보이면 `true`, 숨기면 `false`입니다. `controlled`가 없으면 고정 패널의 닫기 버튼도 남습니다.

```html
<button type="button" data-drawer="toggle" aria-controls="chats">채팅</button>
<sf-drawer id="chats" docked open controlled placement="inline-start" label="채팅">…</sf-drawer>
```

### 푸터

버튼은 패널 아래에 고정되어 본문과 따로 스크롤되는 `slot="footer"` 바닥글에 둡니다. 주 버튼을 먼저, ‘취소’를 그다음에 행 시작에 놓으며 간격은 8px(조밀한 모드 4px)입니다. 필터라면 ‘적용(N)’, ‘초기화’ 순입니다. 레코드 자체에 대한 작업(`data-apart`)은 반대쪽 끝에 놓습니다. 모바일에서는 두 버튼이 너비를 나눕니다. 바닥글 위 구분선은 그 아래에 콘텐츠가 있을 때만, 머리글 아래 구분선은 콘텐츠가 머리글 밑으로 스크롤되었을 때만 보입니다.

```html
<sf-drawer id="filters" heading="필터" size="1/2">
  …필드…
  <div slot="footer">
    <sf-button text="적용 (3)"></sf-button>
    <sf-button text="초기화" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
</sf-drawer>
```

:::example {id="smart-components/drawer/footer" label="바닥글이 있는 필터" preview=sandbox}
:::

### 머리글과 본문의 제목

패널 제목(`heading`)은 굵은 대화상자 제목 크기로 데스크톱 20px, 모바일 16px이며 밀도에 따라 바뀌지 않습니다.

본문 제목은 패널 제목보다 한 단계 작으며 제목 수준과 관계없이 같은 크기로 보입니다. 데스크톱은 패널 20px, 본문 16px이고 태블릿과 휴대전화는 각각 16px, 14px입니다. 본문과 바닥글의 `h1`은 `h5`, `h2`~`h4`는 `h6` 단계로 그립니다. 시각적 크기만 바뀌며 제목의 의미 수준과 스크린 리더 동작은 유지됩니다. 여백과 순서로 섹션을 구분하고 페이지가 명시한 크기는 보존합니다.

머리글에는 제목과 닫기 외에 레코드 상세의 ‘편집’ 같은 `slot="header-action"` 작업 하나를 둘 수 있습니다. 작업과 `edge` 슬롯 버튼은 닫기와 같은 `1/3` 크기여야 합니다. 페이지가 `size="1/3"`로 크기를 지정하지 않으면 일반 버튼이 닫기보다 높게 보입니다. 작업이 여러 개이면 바닥글로 옮기세요. 터치 화면의 닫기, 뒤로, 작업 버튼은 44px 터치 영역을 사용합니다.

### 가장자리 버튼

`edge` 슬롯의 ‘전체 보기’, ‘링크 복사’ 등은 닫기(`close-placement="outside"`)와 함께 바깥에 세로로 놓이며 양쪽 테마에서 어두운 원과 흰 아이콘으로 표시됩니다. 공간이 있을 때만 바깥에 둡니다. 전체 화면(모바일 또는 `size="full"`)이거나 세로 버튼 열이 들어갈 공간이 없으면 머리글 안에 일반 아이콘 버튼으로 표시하고 닫기를 마지막에 놓습니다.

```html
<sf-drawer id="record" heading="주문 1042" size="1" close-placement="outside">
  <sf-button-icon slot="header-action" icon="edit" size="1/3" appearance="ghost"
    scheme="on-surface" aria-label="수정"></sf-button-icon>
  <sf-button-icon slot="edge" icon="open_in_full" size="1/3" appearance="tonal"
    scheme="on-surface" aria-label="전체 보기"></sf-button-icon>
  …
</sf-drawer>
```

### 패널 안에서 다른 패널 열기

같은 가장자리의 패널에서 새 패널을 열면 기존 패널 안의 콘텐츠만 바뀌고 머리글에 뒤로 가기 화살표가 생깁니다. 뒤로 가기 또는 `Escape`은 이전 콘텐츠로 돌아가고 닫기, 배경 클릭, 스와이프는 패널 전체를 닫습니다. 배경은 항상 하나입니다. 다른 가장자리이거나 [모달 창](/ko/smart/overlays/modal/) 창으로 열 때만 새 패널이 생깁니다.

예제의 주문 상세에는 머리글 작업과 가장자리 버튼이 있습니다. ‘세베르 유한회사’를 누르면 같은 패널에 고객 상세가 열립니다.

:::example {id="smart-components/drawer/record" label="가장자리 버튼과 중첩 패널이 있는 상세 보기" preview=sandbox}
:::

### 토글 위치에 맞춘 닫기 버튼

버튼의 `aria-controls` 또는 `data-drawer`가 대상 패널을 지정하고 버튼이 열리는 쪽 화면 가장자리이자 해당 행의 끝 요소(예: 머리글의 ☰)이면 닫기 버튼은 패널 머리글에서 그 버튼과 같은 축에 놓입니다. 시작 쪽 패널은 닫기, 제목 순이고 RTL에서는 반대입니다. 토글이 반대편에 있거나 스크립트의 `open()` 또는 목록 행처럼 대상 버튼 없이 열면 닫기는 머리글 끝에 남습니다. 바텀 시트, 중첩 패널, 고정 열, 외부 닫기 버튼은 이 규칙을 적용하지 않습니다.

```html
<header><sf-button-icon icon="menu" aria-label="섹션" aria-controls="nav" data-drawer="toggle"></sf-button-icon>…</header>
<sf-drawer id="nav" placement="inline-start" heading="섹션">…</sf-drawer>
```

### 머리글과 본문의 안쪽 여백

머리글과 본문은 같은 안쪽 여백으로 시작점을 맞춥니다. 넓히려면 `gutter`에 `gutter="var(--sf-space-3)"` 같은 값을 지정하거나 테마의 `--sf-drawer-gutter` 변수를 사용하세요. 본문에만 여백을 추가하면 제목과 축이 어긋납니다. 각 부분의 클래스는 `overlay-class`, `panel-class`, `header-class`, `body-class`, `close-class`, 패널 변수는 `panel-style`로 지정합니다.

### 블록 안의 패널

기본 패널은 `body` 끝에 위치해 전체 페이지 위에 놓입니다. `<sf-drawer>`가 `data-sf-overlay-container` 속성 요소 안에 있으면 패널을 그 요소 안에 배치하고 경계와 높이를 따르며 요소에 `contain: layout`가 설정됩니다. 블록 내부 모달 패널은 페이지 스크롤을 차단하지 않습니다. 이 페이지의 두 예제처럼 편집기나 문서 예제에서 자기 영역 안에 드로어를 열 수 있습니다. 같은 속성은 [모달 창](/ko/smart/overlays/modal/#블록-내부의-대화상자)도 블록 안에 둡니다.

```html
<div data-sf-overlay-container class="h-e6">
  <sf-drawer id="preview" open modal="false" heading="도구 설명">…</sf-drawer>
</div>
```

높이는 페이지가 지정하며 패널이 그 높이를 채웁니다.

### 메서드와 이벤트

`open()`, `close()`, `toggle()`, `getState()`, `setState(state)`는 같은 인스턴스를 제어합니다. `sf-drawer-open` 및 `sf-drawer-close`은 취소할 수 있고 `sf-drawer-opened` 및 `sf-drawer-closed`는 전환 완료 후, `drawer:ready` 및 `drawer:update`은 렌더링 후에 발생합니다.

다른 `sf-*` 이벤트처럼 `document`까지 버블링되며 `event.detail.drawerId`이 보낸 패널을 가리킵니다. `onBeforeOpen()`, `onAfterOpen()`, `onBeforeClose()`, `onAfterClose()` 헬퍼는 자체 패널 이벤트만 받지만 바깥 패널의 일반 리스너는 중첩 패널 이벤트도 받으므로 `event.detail.drawerId`을 확인하세요.

예제는 `unsaved`로 저장되지 않은 변경을 표시하고 `onBeforeClose()`로 저장 또는 취소하기 전까지 닫기 버튼, Escape, 배경 클릭을 막습니다. 아래 로그에서 닫기 요청과 그 사유를 볼 수 있습니다.

:::example {id="smart-components/drawer/unsaved" label="저장하지 않은 변경 사항이 있는 패널" preview=sandbox log="sf-drawer-close sf-drawer-closed" log_open=true}
:::

## 접근성

- `heading`은 표시 제목이자 접근성 이름이 되며 제목 없이 이름을 지정할 때는 `label`를 사용합니다.
- 모달 패널은 포커스를 가두고 페이지 스크롤을 차단합니다. 닫으면 연 요소로 포커스가 돌아갑니다.
- 비모달 또는 고정 패널은 포커스를 가두거나 페이지를 차단하지 않습니다. `Tab`으로 패널과 페이지 사이를 이동할 수 있습니다. 열 때 포커스는 버튼에 남고 닫으면 열기 전 위치로 돌아갑니다.
- `Escape`은 맨 위 패널을 닫지만 편집기나 드래그 동작이 처리한 `Escape`를 가로채지 않습니다. 내부 팝오버(`sf-popover`)가 열렸으면 `Escape`는 이를 먼저 닫습니다. `Escape` 한 번은 가장 안쪽의 달력, 목록, 도움말만 닫아 패널과 필드에 입력한 텍스트를 유지합니다.
- 러시아어 페이지에서 닫기 버튼은 러시아어로 ‘패널 닫기’라고 읽습니다.
- 위치는 문서 방향을 따르며 `prefers-reduced-motion`일 때 애니메이션이 꺼집니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `placement` | 문자열 | `right` | `left`, `right`, `inline-start`, `inline-end`, `bottom` | `inline-start`과 `inline-end`은 문서 방향을 따르므로 기본적으로 권장합니다. `left`과 `right`는 물리 방향입니다. 기본 `right`는 RTL에서도 오른쪽입니다. `bottom`은 바텀 시트입니다. |
| `snap` | 문자열 | `auto` | `auto`, `half`, `full` | 바텀 시트의 기본 높이입니다. 콘텐츠 높이, 앱 바 아래 공간의 절반 또는 전체입니다. |
| `overlay` | 예/아니요 | 예 | — | 모달 패널 뒤에 어두운 배경을 표시합니다. 비모달에서는 표시하지 않습니다. |
| `modal` | 예/아니요 | 예 | — | 기본 모달 패널은 공통 배경으로 페이지를 덮고 포커스를 가두며 스크롤을 막고 닫힌 뒤 포커스를 복원합니다. 모달 여부는 일반 옵션입니다(C157 (1): 가장자리 패널은 모두 sf-drawer). `false`는 페이지를 계속 사용할 수 있는 비모달 패널입니다. 고정 패널은 공간이 충분할 때 비모달입니다. |
| `docked` | 예/아니요 | 아니요 | — | 고정 컨테이너 또는 창이 `dock-breakpoint` 이상이면 페이지가 공간을 내주는 레이아웃 열이 되고 좁으면 페이지 위에 겹칩니다. |
| `size` | 문자열 | `1` | `1/2`, `1`, `2`, `full` | 너비 단계는 `1/2` 44자, 기본 `1` 52자, `2` 64자(`--sf-measure-44/52/64`: 글자 크기 16에서 352, 416, 512px이며 글자 크기에 비례) 및 `full` 전체 화면입니다. 단계가 바깥 너비이므로 `--sf-space-2` 여백(데스크톱 양쪽 20px, 조밀한 모드 및 모바일 16px)을 제외한 콘텐츠 너비는 데스크톱에서 312, 376, 472px입니다. 별도 너비는 `1/2`~`2` 범위의 sf-resizer로 조절하세요. `width`이 단계를 대체합니다. |
| `close-on-esc` | 예/아니요 | 예 | — | 닫을 수 있는 맨 위 패널을 Escape로 닫습니다. |
| `close-on-overlay` | 예/아니요 | 예 | — | 닫을 수 있는 맨 위 패널을 배경 클릭으로 닫습니다. |
| `preserve-scroll-gap` | 예/아니요 | 예 | — | 모달이 페이지를 차단하는 동안 스크롤바 너비만큼 끝 여백을 더해 콘텐츠가 밀리지 않게 합니다. `false`은 여백을 변경하지 않습니다. |
| `show-close` | 예/아니요 | 예 | — | 닫기 버튼을 표시합니다. 제어 패널의 외부 토글이 화면에 보이면 숨깁니다. 단, 열린 패널이 토글을 가리고 본문에도 닫기 버튼이 없으면 표시합니다(C104). |
| `controlled` | 예/아니요 | 아니요 | — | `aria-controls`로 패널을 지정한 외부 토글로 여닫습니다. 토글이 화면에 보이고 열린 패널에 가려지지 않으면 닫기 버튼을 숨깁니다. |
| `close-placement` | 문자열 | `inside` | `inside`, `outside` | 닫기 버튼은 머리글 안이나 패널 가장자리 바깥의 어두운 배경에 둡니다. 외부 버튼은 사진 위 컨트롤처럼 sf-button-close `appearance="media"`(어두운 원, 흰 ×, 흰 포커스 링)로 표시합니다. 전체 화면이거나 가장자리 컨트롤 공간이 부족하면 머리글 안에 일반 아이콘 버튼으로 옮기고 닫기를 마지막에 놓습니다(C14). |
| `heading` | 문자열 | 비어 있음 | — | 머리글 제목은 대화상자 제목 단계(h4: 데스크톱 20px, 모바일 16px, 굵게)를 따릅니다(C157 (7), sf-modal과 동일, C159 (5)). 밀도는 크기를 바꾸지 않습니다(C44). `label`가 비어 있으면 제목이 접근성 이름이 됩니다. |
| `label` | 문자열 | 비어 있음 | — | 패널의 접근성 이름(`aria-label`)입니다. 비어 있으면 제목을 사용합니다. |
| `close-label` | 문자열 | — | — | 비어 있으면 페이지 언어의 문구를 사용합니다(영어 ‘Close drawer’). |
| `width` | 문자열 | 비어 있음 | — | 패널 너비의 CSS 길이로 `--sf-drawer-width`을 설정합니다. 비우면 크기 단계를 사용합니다. 44·52·64자 또는 전체 화면 밖의 너비는 2027-01-01까지 지원하며 요소마다 콘솔 및 `SF.deprecations.list()`에 한 번 알립니다. 개별 너비는 `1/2`~`2` 사이의 sf-resizer을 사용하세요. |
| `aside-width` | 문자열 | 비어 있음 | — | 보조 열에 선언한 CSS 너비이며 가능한 경우 시스템 값을 사용합니다. 콘텐츠 패널의 단계(또는 `width`)에 더합니다. `1` 크기에 `aside-width` 240px이면 416 + 240px이며 기본 너비는 여전히 52자입니다. 데스크톱에서 `--sf-space-2` 여백은 양쪽 20px(조밀·모바일 16px)이며 글자 크기 16에서 352, 416, 512px 단계의 콘텐츠 너비는 각각 312, 376, 472px입니다. `--sf-drawer-aside-width`를 설정합니다. 창 너비를 넘지 않으며 모바일에서는 전체 화면이고 열 너비를 더하지 않습니다. 단계 밖 너비 경고가 발생하지 않습니다. |
| `stack-offset` | 문자열 | 비어 있음 | — | 호환성을 위해 남아 있지만 같은 가장자리 패널 사이에는 적용되지 않습니다(C157 (6)). 새 패널은 같은 패널 내부에 뒤로 가기와 함께 표시합니다. 이전에는 아래 패널이 위 패널 뒤에서 얼마나 보일지 지정했습니다. |
| `dock-breakpoint` | 문자열 | 비어 있음 | — | 고정 패널이 열이 되는 고정 컨테이너(없으면 창) 너비입니다. 이보다 좁으면 겹쳐 표시하고 `modal=false`이 아니면 모달이 됩니다. rem, em, px 길이입니다. 비우면 패널 위치의 `--sf-drawer-dock-breakpoint`, 없으면 48rem을 사용합니다. |
| `block-start` | 문자열 | 비어 있음 | — | 상단 오프셋(앱 바 높이)입니다. --sf-drawer-block-start으로 모든 패널에 지정합니다. |
| `gutter` | 문자열 | 비어 있음 | — | 머리글과 본문 정렬을 위한 공통 안쪽 여백이며 var(--sf-space-3) 같은 길이를 지정합니다. 비어 있으면 패널 가장자리에서 --sf-space-2(20px, 조밀한 모드 및 휴대전화 16px)를 취합니다. 테마에서 --sf-drawer-gutter으로도 지정할 수 있습니다. |
| `z-index` | 문자열 | 비어 있음 | — | 공통 레이어 단계 대신 사용할 패널 `z-index`입니다. 기본값은 스택 깊이만큼 올린 `var(--sf-drawer-z-index)`입니다. |
| `overlay-class` | 문자열 | 비어 있음 | — | 어두운 배경의 클래스입니다. |
| `panel-class` | 문자열 | 비어 있음 | — | 패널의 클래스입니다. |
| `panel-style` | 문자열 | 비어 있음 | — | 패널의 배경, 반경, 그림자 등을 위한 사용자 지정 속성을 패널 자체에 선언합니다. 본문만 다른 색으로 칠하면 머리글과 필드는 패널 색으로 남습니다. |
| `header-class` | 문자열 | 비어 있음 | — | 패널 머리글의 클래스입니다. |
| `body-class` | 문자열 | 비어 있음 | — | 패널 본문의 클래스입니다. |
| `close-class` | 문자열 | 비어 있음 | — | 닫기 버튼의 CSS 클래스입니다. |
| `unsaved` | 예/아니요 | 아니요 | — | 저장하지 않은 변경이 있음을 표시합니다. 닫기 요청 `sf-drawer-close`에 `detail.unsaved`로 전달되어 페이지가 닫기를 승인하기 전에 확인할 수 있습니다. |
| `dismissible` | 예/아니요 | 예 | — | `false`이면 Escape 및 배경 클릭으로 닫히지 않습니다. 닫기 버튼, `close()` 및 페이지 버튼은 닫을 수 있습니다. |
| `open` | 예/아니요 | 아니요 | — | — |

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
| `open()` | 객체 | 패널을 열거나 이미 열렸으면 맨 앞으로 이동합니다. options.emit이 false가 아니면 취소 가능한 sf-drawer-open과 이어서 sf-drawer-opened를 보냅니다. 태그를 반환합니다. |
| `close(args?: object)` | 객체 | 패널을 닫습니다. 맨 위 레이어라면 연 요소로 포커스를 복원하고 다른 레이어 아래에서 닫히면 이동하지 않습니다. options.emit이 false가 아니면 취소 가능한 sf-drawer-close과 sf-drawer-closed를 보냅니다. options.reason은 close, escape, outside, cancelled, api 중 하나이고 기본값은 api입니다. 태그를 반환합니다. |
| `toggle()` | 객체 | 열려 있으면 close(), 닫혀 있으면 open()을 호출합니다. 태그를 반환합니다. |
| `setState(state?: object)` | 객체 | `open` 키는 패널을 열거나 닫고 다른 키는 태그 속성이 됩니다. 태그를 반환합니다. |
| `getState()` | 객체 | 현재 템플릿 컨텍스트와 열림 상태를 반환합니다. |
| `onBeforeOpen(handler: function, options?: object\|boolean)` | 객체 | 이 드로어가 발생시킨 `sf-drawer-open` 이벤트만 태그에서 구독합니다. 태그를 반환합니다. |
| `onAfterOpen(handler: function, options?: object\|boolean)` | 객체 | 이 드로어가 발생시킨 `sf-drawer-opened` 이벤트만 태그에서 구독합니다. 태그를 반환합니다. |
| `onBeforeClose(handler: function, options?: object\|boolean)` | 객체 | 이 드로어가 발생시킨 `sf-drawer-close` 이벤트만 태그에서 구독합니다. 태그를 반환합니다. |
| `onAfterClose(handler: function, options?: object\|boolean)` | 객체 | 이 드로어가 발생시킨 `sf-drawer-closed` 이벤트만 태그에서 구독합니다. 태그를 반환합니다. |
| `setSnap(snap: string)` | 객체 | 바텀 시트의 기본 높이(auto, half, full)를 설정하고 바뀌면 sf-drawer-snapped을 보냅니다. 태그를 반환합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-drawer-open` | `{ drawerId: string }` | — |
| `sf-drawer-opened` | `{ drawerId: string }` | — |
| `sf-drawer-close` | `{ drawerId: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | — |
| `sf-drawer-closed` | `{ drawerId: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | — |
| `sf-drawer-snapped` | `{ drawerId: string, snap: "auto" \| "half" \| "full" }` | — |
| `drawer:ready` | `{ component?: any, drawer?: any, drawerId?: string, root?: any }` | 포털 표면이 준비되었습니다. composed 이벤트로 버블링되며 detail.drawer는 보낸 드로어입니다. |
| `drawer:update` | `{ component?: any, drawer?: any, drawerId?: string, root?: any }` | 포털 표면이 갱신되었습니다. composed 이벤트로 버블링되며 detail.drawer는 보낸 드로어입니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-drawer>`, 계약 `smart.drawer` 버전 `1.22.2` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 다음 릴리스에서 변경될 수 있으며 제품에서 사용 중입니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 대화상자로 읽힙니다. 레이블 또는 `aria-label`이 필요합니다. 키보드에서는 `Tab`, `Shift+Tab`, `Esc`를 사용합니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/drawer` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-drawer` |

## 함께 보기

- [모달 창](/ko/smart/overlays/modal/)은 모달 사이드 패널과 대화상자입니다.
- [팝오버](/ko/smart/overlays/popover/)은 버튼 옆에 표시하는 작은 패널입니다.
- 레시피: [‘관리자 화면 골격’](/ko/recipes/navigate/admin-frame/), [‘서랍 패널의 필터’](/ko/recipes/find/filter-drawer/)
