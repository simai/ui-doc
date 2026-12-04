---
title: "페이지 헤더"
description: "앱 작업 페이지의 경로, 제목, 뒤로 가기, 즐겨찾기, 페이지 작업 및 탭을 표시하는 머리글입니다."
---

# 페이지 헤더

:badge[sf-header-page]{variant=outline scheme=on-surface size=1/2} :badge[1.12.0]{variant=outline scheme=on-surface size=1/2}

앱의 작업 페이지 머리글은 경로, 제목, 즐겨찾기 별표, 페이지 작업과 탭을 표시합니다. 관리자 화면, SIMAI Pro, 메일처럼 사이드 메뉴가 있는 앱에서는 별도 상단 바 없이 [관리자 메뉴](/ko/sets/admin/admin-menu/) 옆 작업 영역의 머리글로 각 페이지를 시작합니다. 메뉴는 현재 섹션의 위치를, 머리글은 열린 페이지와 가능한 작업을 보여 줍니다. 일반 웹사이트에는 [사이트 머리글](/ko/smart/composite/site-header/)을 사용합니다.

## 예제

:::example {id="smart-components/page-header/overview" label="레코드 목록의 머리글"}
:::

## 마크업

제목을 지정하고 경로와 작업을 슬롯에 전달합니다.

```html
<sf-header-page heading="솔루션 카탈로그">
  <sf-breadcrumbs slot="path" aria-label="페이지 경로" items='[…]'></sf-breadcrumbs>
  <sf-button slot="actions" icon-start="add" text="만들기"></sf-button>
</sf-header-page>
```

`heading`은 페이지 이름입니다. 컴포넌트가 제목 크기 4단계(20/24, 모바일 16/18)의 `h1`로 표시합니다. 작업 페이지를 식별하는 제목이며 긴 이름은 한 줄에서 말줄임표로 자릅니다.

`count`는 폴더나 설정 섹션처럼 표 바닥글이 없는 페이지의 레코드 수입니다. 목록 페이지에서는 머리글에 수량을 표시하지 않고 표 바닥글에 ‘448개 중 1–50’처럼 표시합니다. 비어 있으면 수량을 표시하지 않습니다.

슬롯

- `path`은 제목 행 위의 페이지 경로이며 보통 [이동 경로](/ko/smart/navigation/breadcrumbs/)을 넣습니다.
- `actions`은 행 끝에 8px 간격으로 배치할 페이지 작업입니다. 페이지당 하나인 채움 스타일의 주 버튼은 맨 끝에 놓고 외곽선 및 보조 버튼은 페이지에 지정한 순서대로 그 앞에 놓습니다. 노드 자체를 이동하므로 읽기 및 `Tab` 순서가 화면과 일치합니다.
- `start`은 제목 앞의 요소입니다. 목록에서 여는 페이지에는 뒤로 가기(`arrow_back` 아이콘을 사용한 ghost 스타일 `sf-button-icon`), 모바일에는 ☰를 놓을 수 있습니다.
- `tabs`은 페이지의 보기 전환을 담당하며 `type="underline"`이 설정된 `sf-tabs`를 넣습니다. 탭의 밑줄이 머리글의 아래 가장자리입니다. 탭을 머리글 바깥에 따로 놓거나 중간에 간격을 추가하지 마세요.

`actions` 슬롯 버튼의 모양은 페이지가 정하고 머리글은 배치만 담당합니다. 즐겨찾기와 ‘모든 사이트’ 표시의 문구는 페이지 언어(러시아어 또는 영어)에서 가져오므로 전달할 필요가 없습니다.

## 변형

### 공간이 부족할 때의 작업

`overflow`, `priority` • 기본값 `more` • [참조 문서](#속성)

한 줄에 들어가지 않는 작업은 그 끝의 ⋯ ‘더 보기’ 메뉴로 이동합니다. 메뉴 버튼은 다른 작업과 같은 크기의 보조 아이콘 버튼입니다. 끝에서부터 숨기되 `priority`로 우선순위를 정할 수 있습니다. `1`가 가장 중요하고 숫자가 클수록 먼저 숨깁니다. `priority`이 없는 작업은 가장 먼저 숨기고 `priority="pin"`인 작업은 항상 남깁니다. 주 작업과 눌린 토글은 숨기지 않습니다. 제목 옆에 공간이 있는 한 같은 줄에 두고 반드시 남아야 할 작업도 들어가지 않을 때만 별도 줄로 옮깁니다. 너비 32rem 미만에서는 주 작업, 눌린 토글, `pin`만 남기고 나머지는 ‘더 보기’에 넣습니다. `overflow="wrap"`은 메뉴 대신 여러 줄로 줄바꿈합니다.

:::example {id="smart-components/page-header/overflow" label="넓은 머리글과 좁은 머리글"}
:::

### 뒤로 가기와 탭

`start`, `tabs`

목록에서 여는 페이지는 행 시작 부분에 뒤로 가기를 배치합니다. 보기 전환 탭은 `tabs` 슬롯에 두며 탭 아래 선이 머리글의 끝이 됩니다.

:::example {id="smart-components/page-header/back-tabs" label="뒤로 가기와 탭이 있는 주문 상세"}
:::

### 대화 머리글

`start`, `media`, `description`, `heading-level`

일대일 대화에서는 `start`에 뒤로 가기, 이름 앞의 `media` 슬롯에 상대방 아바타, `heading`에 이름, 그 아래 `description`에 ‘온라인’, ‘어제 접속’ 같은 접속 상태, `actions`에 대화 작업을 둡니다. `size`가 없는 아바타는 줄에 맞춰 `description` 옆에서는 `1`, 제목만 있으면 `1/2`를 사용합니다. 별도의 `h1`이 있는 페이지 안에 대화를 넣을 때는 `heading-level="2"`을 지정합니다. 태그만 달라지고 제목 모양은 같습니다. 제목 텍스트 대신 `heading` 슬롯에 AI 대화의 어시스턴트 선택기 같은 컨트롤을 넣을 수도 있습니다.

:::example {id="smart-components/page-header/conversation" label="대화 머리글"}
:::

### 모든 사이트에 적용되는 페이지

`level="install"`은 제목 옆에 ‘모든 사이트’ 표시를 붙입니다. 사용자, 패키지, 업데이트처럼 특정 사이트가 아닌 설치 전체에 적용되는 페이지에서 사용하세요. 기본값 `site`는 표시를 붙이지 않습니다.

:::example {id="smart-components/page-header/install" label="설치 전체 설정 페이지"}
:::

## 상태

### 즐겨찾기

`star`이 없으면 별표를 표시하지 않습니다. `off`(또는 `false`)는 꺼진 별표를, `on`(또는 `true`)는 켜진 별표를 표시합니다. 실제로 즐겨찾기에 추가할 수 있는 페이지에서만 사용하세요.

별표는 토글 버튼(`sf-button-icon appearance="toggle"`)입니다. 꺼져 있을 때는 배경 없이 표시하며 켜지면 연한 기본색 배경과 1px 안쪽 테두리가 생깁니다. 아이콘은 윤곽선을 유지합니다. 이름과 도움말은 ‘즐겨찾기’ 하나를 사용하고 `aria-pressed`로 현재 상태를 전달합니다.

:::example {id="smart-components/page-header/state-star" label="즐겨찾기 해제 및 설정 상태"}
:::

## 동작

### 상단 고정 머리글

`sticky` • 기본값 꺼짐 • [참조 문서](#속성)

`sticky`은 머리글을 스크롤하는 작업 영역의 맨 위에 고정하고 위아래에 반 단계 간격을 둡니다. 콘텐츠가 아래로 지나가는 동안 표면이 떠 보이고 그림자가 생기며 경로가 접혀 제목 행만 남습니다.

### 강조 스타일 머리글

`expressive` • [참조 문서](#속성)

`expressive`은 머리글에 아래로 갈수록 옅어지는 연한 기본색을 더합니다. 너비가 30rem 미만이면 기본 모양을 유지합니다. 루트 또는 컨테이너의 `data-sf-style="expressive"`는 내부 모든 머리글의 강조 스타일을 켜고 `data-sf-style="strict"`은 끕니다.

### 페이지 내 위치와 작업 크기

`actions` 슬롯 버튼에는 같은 페이지의 다른 컨트롤과 같은 크기 단계를 사용하세요. `sf-input--size-1` 필드 옆에는 크기 1 버튼을 둡니다(Smart 버튼은 `size="1"`, 클래스 기반 버튼은 `sf-button--size-1`). 아이콘만 있는 버튼에는 `<sf-button-copy>`의 `label` 또는 클래스 기반 버튼의 `aria-label`로 이름을 지정합니다.

머리글에는 자체 바깥쪽 여백이 없습니다. 경로, 제목, 작업이 창 가장자리에 붙지 않도록 다른 콘텐츠와 같은 여백을 가진 페이지 컨테이너 안에 배치하세요.

```html
<main class="p-4 flex flex-col gap-3">
  <sf-header-page heading="솔루션 설정">
    <sf-breadcrumbs slot="path">…</sf-breadcrumbs>
    <sf-button-copy slot="actions" value="https://larena.test/admin/solutions/42" icon="link" text="링크 복사" label="페이지 링크 복사" size="1"></sf-button-copy>
  </sf-header-page>
  <form>…</form>
</main>
```

### 즐겨찾기

`star`, `sf-header-page-toggle` 이벤트 • [참조 문서](#속성)

별표를 누르면 취소 가능한 `sf-header-page-toggle` 이벤트가 발생하며 `event.detail.on`에 요청한 상태가 들어 있습니다. 취소하지 않으면 컴포넌트가 `star`을 전환합니다. 서버가 상태를 저장하는 경우 이벤트를 취소하고 응답을 받은 뒤 `star`를 설정하세요. 저장되기 전에 별표가 바뀌는 일을 막을 수 있습니다.

:::example {id="smart-components/page-header/favourite" label="서버에 저장하는 즐겨찾기" preview=sandbox log="sf-header-page-toggle" log_open=true}
:::

관리자 메뉴에도 같은 페이지가 표시된다면 서버 응답 뒤에 `<sf-admin-menu>`의 `refresh()` 메서드를 호출하여 메뉴의 즐겨찾기를 다시 읽으세요.

## 접근성

- 머리글의 `h1`이 페이지 제목입니다. 머리글이 이미 페이지 이름을 제공하므로 두 번째 `h1`을 추가하지 마세요.
- 별표는 `aria-pressed`가 있는 버튼이며 일반 `Tab` 순서에 포함됩니다. 레이블은 ‘즐겨찾기에 추가’ 또는 ‘즐겨찾기에서 제거’처럼 수행할 작업을 알려 줍니다. `Enter` 또는 `Space`로 전환합니다.
- 마크업 순서에 따라 경로, 별표, 작업 순으로 포커스가 이동합니다. 아이콘 전용 작업 버튼에는 `aria-label`을 지정하세요.
- 경로에 `aria-label="페이지 경로"`과 같은 접근성 이름을 부여하세요.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `heading` | 문자열 | 비어 있음 | — | 페이지 제목입니다. 작업 페이지에서는 C21의 h1 크기 6단계 원칙에 대한 예외로 제목을 4단계(20/24)로 표시합니다(C161 (2)). 웹사이트 페이지는 고유한 h1을 유지합니다. |
| `heading-level` | 정수 | `1` | 1~6 | 제목 요소의 수준으로 1~6입니다. 기본 `h1`은 페이지 자체의 제목이며 `2`는 이미 `h1`이 있는 페이지에 넣은 머리글(예: 내장 대화)용입니다. 태그만 바뀌고 제목 크기 4단계는 그대로입니다. |
| `description` | 문자열 | 비어 있음 | — | 제목 아래에 표시할 보조색 문구입니다. 텍스트 단계는 `1/3`(12/16)이고 제목과 합치면 `1`입니다. 일대일 대화에서는 ‘온라인’, ‘어제 접속’처럼 상대방의 상태를 알려 줍니다. 비우면 보조 줄 없이 기존 머리글과 같습니다. |
| `count` | 문자열 | 비어 있음 | — | 페이지 레코드 수를 호스트가 원하는 형태(448, 약 1,200 등)로 전달합니다. 폴더, 설정 섹션처럼 표 바닥글이 없는 페이지용입니다. 목록에서는 표 바닥글이 합계를 제공하며 여기에 수를 쓰지 않습니다(C161 (6)). 비어 있으면 표시하지 않습니다. |
| `level` | 문자열 | `site` | `site`, `install` | `install`은 모든 사이트에 공통으로 적용되는 페이지임을 표시합니다. |
| `expressive` | 예/아니요 | 아니요 | — | 모서리가 둥글고 안쪽 여백이 있는 머리글에 primary 50 톤을 16(다크 테마는 24)으로 적용하고 아래 방향으로 투명하게 만듭니다. 30rem보다 좁으면 기본 모양이며 기본적으로 꺼져 있습니다. 루트 또는 컨테이너의 data-sf-style='expressive'는 내부 머리글 전체에 적용하고 data-sf-style='strict'는 해제합니다. |
| `overflow` | 문자열 | `more` | `more`, `wrap` | 작업이 한 줄에 들어가지 않을 때의 동작입니다(C155 (7), C161 (4)). 기본값 `more`은 한 줄을 유지하며 끝에서부터 넘치는 작업을 ⋯ ‘더 보기’에 넣습니다. 페이지가 `priority`를 지정하면 우선순위를 따릅니다(1이 가장 중요하고 `pin`은 항상 남음). 주 작업(채움 버튼)과 눌린 토글도 항상 남습니다. `wrap`는 작업을 다음 줄로 넘깁니다. |
| `sticky` | 예/아니요 | 아니요 | — | 스크롤되는 작업 영역(가장 가까운 스크롤 블록 또는 창)의 맨 위에 고정하고 행 위아래에 반 단계 여백을 둡니다. 스크롤 시작 위치에서는 평평하고 콘텐츠가 아래로 지나갈 때는 떠 보이며(C20) 경로를 숨깁니다(호스트 상태 `data-scrolled`). 기본값은 꺼짐입니다(C161 (7)). |
| `star` | 예/아니요 | 아니요 | — | 속성이 없으면 별표가 없습니다. `false`(또는 `off`)과 `true`(또는 `on`)은 각각 해당 상태의 별표를 표시합니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

공개 메서드가 없습니다.

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-header-page-toggle` | `{ on: boolean }` | 사용자가 별표를 눌러 페이지를 즐겨찾기에 추가(`on`)하거나 제거(`off`)하도록 요청했습니다. 앱이 직접 처리하면 이벤트를 취소하고 `star`을 기록합니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-header-page>`, 계약 `smart.header-page` 버전 `1.12.0` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 별도 스크린 리더 역할은 없고 이름은 컴포넌트가 지정합니다. `Tab`으로 별표와 작업에 이동하고 `Enter` 또는 `스페이스`으로 별표를 설정하거나 해제합니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/header-page` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-header-page` |

## 함께 보기

- [관리자 메뉴](/ko/sets/admin/admin-menu/)은 머리글 옆에 놓는 관리자 탐색 메뉴입니다.
- [이동 경로](/ko/smart/navigation/breadcrumbs/)은 `path` 슬롯에 넣는 페이지 경로입니다.
- 활용 예제: [‘관리자 화면 골격’](/ko/recipes/navigate/admin-frame/), [‘게시물 카드’](/ko/recipes/edit/record-card/), [‘타일형 개요’](/ko/recipes/notify/dashboard/), [‘빈 섹션에서 시작하기’](/ko/recipes/progress/empty-state/), [‘레코드 목록’](/ko/recipes/find/resource-list/), [‘설정 양식’](/ko/recipes/edit/settings-form/)
