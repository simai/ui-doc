---
title: "관리자 화면 구조"
description: "관리자 화면의 왼쪽 탐색 메뉴와 페이지 제목 위의 이동 경로를 구성합니다. 휴대전화에서는 메뉴를 패널로 엽니다."
---

# 관리자 화면 구조

왼쪽에는 섹션 메뉴, 본문 상단에는 이동 경로와 페이지 제목을 배치합니다. 사용자는 현재 위치와 이동할 수 있는 곳을 확인할 수 있습니다. 앱 전체에 컴팩트 밀도를 사용합니다. 휴대전화에서는 메뉴 열을 숨기고 메뉴 버튼과 같은 쪽에서 패널이 열리게 합니다.

## 예제

라레나 상점 관리자 인터페이스입니다. 열에서 원하는 섹션을 선택하면 해당 섹션으로 이동하고 페이지 제목이 변경됩니다. "카탈로그"는 하위 항목을 표시합니다. 예를 들어, "전화"로 제한하면 열이 메뉴 버튼처럼 작동합니다.

:::example {id="recipes/admin-frame/overview" label="매장 관리자" preview=sandbox log="sf-menu-navigate" log_console=true log_open=false}
:::

## 언제 사용하나요?

| 상황 | 권장 구성 |
|:---|:---|
| 앱 기능: 관리자 페이지, SIMAI Pro, 개인 계정 | 이 레시피 |
| 웹사이트, 상점, 설명서 | 사이트 헤더 레시피: 섹션을 헤더 안에 가로로 배치합니다 |
| 인접한 그룹과 지점을 두 열로 배치 | 아직 구현하지 않음: 두 레벨의 열 |

## 상태

구조는 모든 상태에서 고정되어 있습니다. 메뉴는 작동하고, 페이지의 내용은 변경됩니다.

:::example {id="recipes/admin-frame/states" label="골조 상태" preview=sandbox}
:::

## 모바일

화면의 전화 크기로 첫 번째 예제를 엽니다. 열거는 없습니다. 왼쪽에는 메뉴 버튼이 있습니다. 클릭하면 동일한 메뉴가 있는 패널이 열립니다. 패널이 닫힙니다. 제목 위쪽의 경로가 "… › 부모"로 줄어듭니다.

## 밀도

어드민 인터페이스는 간결하며, 이러한 디자인이 그들의 특징입니다. 메뉴 줄과 버튼의 크기는 32픽셀, 텍스트 크기는 14픽셀입니다. 일반적인 밀도는 제품이 그렇게 결정했을 때, 예를 들어 웹사이트의 개인 계정에서만 적용됩니다. 메뉴 열의 크기는 두 가지 밀도에서 모두 16rem입니다.

:::example {id="recipes/admin-frame/density" label="기본형과 컴팩트형" preview=sandbox}
:::

## 문구 작성

- 분류: “페이지”, “주문”, “백업”.
- 메뉴 그룹 – 의미에 따른: “사이트”, “관리”.
- 길은 부모님을 통해서만, 현재 페이지는 이미 제목에 있습니다.
- 페이지의 주요 버튼은 "페이지 만들기"라는 기능을 나타냅니다.
- 서버가 응답하지 않고, 다른 기능들은 정상적으로 작동합니다.

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 분류 섹션 열 | [메뉴](/ko/smart/navigation/menu/) | `appearance="navigation"`를 사용하고 그룹에는 `{group: true, label, items}`를 지정합니다. 아이콘은 첫 번째 수준에만 표시합니다. 현재 항목에는 `current`, 검색에는 `search`를 사용합니다. |
| 열 너비 | 페이지 규칙 | `16rem` 두 덩어리; 이미 60rem - 메뉴 및 패널 버튼 |
| 길 | [빵 부스러기](/ko/smart/navigation/breadcrumbs/) | `slot="path"`, `current="none"` – 부모님들 |
| 제목, 개수, 작업 | [페이지 헤더](/ko/smart/composite/page-header/) | `heading`, `count`, `actions` 슬롯의 주요 버튼 |
| 공백과 오류 | [비어있는 공간](/ko/smart/feedback/empty-state/) | `kind="no-data"`, `kind="error"` |
| 메뉴 버튼과 패널 | [아이콘이 있는 버튼](/ko/smart/actions/icon-buttons/), [슬라이드 패널](/ko/smart/overlays/drawer/) | `aria-controls` – 패널의 ID; `placement="inline-start"`, `controlled` |
| 밀도 | `data-sf-density="compact"` | 전 앱 전체에 적용 |

## 접근성

키보드 탐색 순서:

1. Tab의 초기 메뉴 항목들은 첫 번째 화면입니다. 현재 항목은 현재 페이지로 표시됩니다.
2. "메뉴(카탈로그)를 보기 위해 엔터 키 또는 버튼의 공백을 누르세요. 그 후에는 링크를 따라 일반적인 탐(Tab)을 사용하세요."
3. 다음 경로, 페이지 제목 “새 페이지 만들기”, 내용.
4. 전화에 메뉴 버튼이 표시되고, 해당 패널이 포커스를 유지합니다. Esc 키를 누르면 패널이 닫히고, 다시 메뉴 버튼으로 포커스가 돌아갑니다.

| 요소 | 화면 낭독기로 듣는 내용 | 출처 |
|:---|:---|:---|
| 메뉴 | 관리 페이지 내 이동 | `label` 메뉴에 |
| “‘주문’의 숫자” | 주문 12 | 필드 `count` 포인트 |
| 메뉴 버튼 | 섹션이 숨겨짐 | `aria-label`, `aria-controls` |
| 패널 | "shop.example.ru" 대화 | `heading` 벽돌에 |

## 구현 방법

:::example {id="recipes/admin-frame/do-dont" label="구현 방법" preview=sandbox}
:::

- **현재 섹션에는 배경색과 굵은 글자를 적용합니다.** 사용자가 현재 위치를 바로 확인할 수 있습니다.
- **화면의 틀은 유지합니다.** 로딩이나 오류는 본문 영역에만 표시하고 메뉴와 헤더는 같은 위치에 둡니다.
- **패널은 메뉴 버튼과 같은 쪽에서 엽니다.** 손과 시선을 화면 반대편으로 옮기지 않아도 됩니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework «“관리자 인터페이스의 기본”, 1회판 ui-1ed6b6c9a040.
규칙:
1. 전체 앱 — data-sf-density="compact".
2. 왼쪽에 열이 있습니다. 16rem 초 sf-menu appearance="navigation": 그룹들 {group: true, label, items}, 단일 레벨의 배지만 존재하며, 두 번째 레벨의 배지는 없습니다., current — 현재 섹션; 여러 섹션 — search.
3. 제목 위 sf-header-page — sf-breadcrumbs slot="path" current="none": 부모님들만. 기록 횟수 — count, 핵심 행동 — sf-button slot="actions".
4. 이미 60rem 열거할 내용이 없습니다.: sf-button-icon icon="menu" aria-label="섹션" aria-controls="<id 패널>" 및 sf-drawer placement="inline-start" controlled 동일한 메뉴를 제공하며, 해당 메뉴 섹션을 선택하면 패널이 닫힙니다..
5. 공백과 오류 — sf-empty-state 콘텐츠 영역에 표시하고 메뉴와 헤더는 유지합니다. 첫 렌더링: — sf-skeleton 행의 크기. -->
<div class="frame" data-sf-density="compact">
  <aside class="frame-side" aria-label="관리자 메뉴">
    <sf-menu appearance="navigation" label="관리자 메뉴" current="pages" items='[{"group":true,"label":"사이트","items":[{"id":"pages","label":"페이지","href":"/admin/pages","icon":"description"},{"id":"orders","label":"주문","href":"/admin/orders","icon":"shopping_bag","count":12}]}]'></sf-menu>
  </aside>
  <main>
    <sf-header-page heading="페이지" count="148">
      <sf-breadcrumbs slot="path" current="none" items='[{"label":"사이트","href":"/admin"}]'></sf-breadcrumbs>
      <sf-button slot="actions" icon-start="add" text="페이지 만들기"></sf-button>
    </sf-header-page>
  </main>
</div>
<sf-drawer id="nav-panel" placement="inline-start" controlled heading="shop.example.ru">…</sf-drawer>
<style>
.frame { display: grid; grid-template-columns: 16rem minmax(0, 1fr); }
@media (max-width: 60rem) { .frame { grid-template-columns: minmax(0, 1fr); } .frame-side { display: none; } }
</style>
```

## 사용처

| 제품 | 화면 |
|:---|:---|
| Larena 관리자 화면 | 모든 웹사이트 및 상점의 모든 섹션 |
| SIMAI Pro | 이 앱 전체 |
| 심아이(simai.io) 플랫폼 | 개인 사무실 (일반적인 밀도) |

## 유의 사항

전화의 패널 가장자리에 있는 크로스 버튼은 현재 섹션을 강조하기 위해 `appearance="navigation"`처럼 메뉴에서 현재 섹션을 강조하는 방식과 동일하게 사용됩니다.

## 관련 문서

- [메뉴](/ko/smart/navigation/menu/) - 그룹, 수준, 검색
- [페이지 헤더](/ko/smart/composite/page-header/) — 경로, 개수, 작업
- [슬라이드 패널](/ko/smart/overlays/drawer/) — 휴대폰의 패널
