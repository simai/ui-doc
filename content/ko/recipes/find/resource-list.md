---
title: "레코드 목록"
description: "사이트, 주문, 사용자 등 같은 유형의 레코드를 제목, 검색, 필터와 함께 목록으로 표시합니다."
---

# 레코드 목록

관리자 화면에서 자주 쓰는 구성은 같은 유형의 레코드를 한 페이지에 모은 목록입니다. 예를 들어 사이트, 주문, 사용자 또는 메일을 나열합니다. 상단에는 레코드 수가 붙은 제목과 주요 동작 하나를 둡니다. 아래에 검색, 필터, 목록 행을 차례로 배치합니다. 행을 누르면 해당 레코드가 열리고 나머지 동작은 행의 메뉴에 둡니다.

## 예제

검색에 "블로그"를 입력하거나 "문제 있음"을 선택하면 검색 결과가 없으면 빈 상태로 표시되고 "모두 보기" 버튼이 있습니다. 이 항목은 클릭을 통해 나타나며, 각 항목에는 "⋯" 메뉴가 있습니다.

:::example {id="recipes/resource-list/overview" label="사이트" preview=sandbox log="sf-list-open sf-list-apply change" log_console=true log_open=false}
:::

## 언제 사용하나요?

- 한 종류의 기록이 화면에 표시될 수 있는 양보다 많고, 사용자는 원하는 기록을 찾아서 열려고 합니다.
- 각 항목에는 제목과 짧은 두 번째 줄이 있습니다: 도메인 및 유형, 작성자 및 날짜, 금액 및 고객.

많은 열을 기준으로 기록을 비교할 때 목록을 사용하지 마세요 – 관련 항목들이 함께 있는 경우, 이 데이터는 [데이터 표현](/ko/sets/view/table/) 표 형식입니다. 세~다섯 개의 항목으로 목록을 생성하여 검색하지 않고 사용하는 것은 페이지 제목 없이 [목록](/ko/smart/content/list/)로 표시됩니다.

## 상태

다음 목록은 네 가지 상태를 거칩니다. 아직 기록이 없으면 빈 상태이며 "생성"이라는 동작이 있습니다. 검색 결과가 없으면 검색어와 "돌아가기" 버튼이 표시됩니다. 목록이 로딩되는 동안, 빈 텍스트 줄이 표시되며, 로딩 애니메이션은 표시되지 않습니다. 목록이 로딩되지 않으면 오류 알림과 "다시 시도" 버튼이 표시됩니다.

:::example {id="recipes/resource-list/states" label="상태" preview=sandbox}
:::

## 모바일

전화 화면에서, 기록 수를 표시하고 "생성" 아이콘이 표시됩니다. 검색창은 전체를 차지하며, 스위치 버튼은 바로 아래에 전체 너비로 표시됩니다. 목록의 줄들은 동일하게 유지됩니다. 화면 예시를 전체 화면으로 열고, 전화의 너비를 선택하세요.

:::example {id="recipes/resource-list/phone" label="전화번호" preview=sandbox}
:::

## 밀도

관리자 화면은 간결한 구성으로 설계되었습니다: `data-sf-density="compact"` 화면의 루트에서 필드, 스위치, 버튼 및 행을 계단 형태로 배치합니다.

:::example {id="recipes/resource-list/density" label="밀도" preview=sandbox}
:::

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 제목, 경로 및 숫자 | [페이지 제목](/ko/smart/composite/page-header/) | `heading`, `count`; 길은 [빵 부스러기](/ko/smart/navigation/breadcrumbs/) 슬롯 `path` 안에서 이루어집니다. |
| 핵심 행동 | [버튼](/ko/smart/actions/buttons/) | `actions` 슬롯에서 기본적으로, 기본 색상으로 채워진 이미지가 한 장 표시됩니다. |
| 두 번째 단계 | [버튼](/ko/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"` |
| 검색 | [텍스트 상자](/ko/smart/forms/inputs/) | `input-type="search"`, `icon-start="search"`, `aria-label` |
| 선별 | [세그먼트 스위치](/ko/smart/actions/segmented/) | `count`를 적용한 짧은 옵션 두세 개를 선택 트랙에 배치합니다. 휴대전화에서도 한 줄에 들어가야 합니다. |
| 행 | [목록](/ko/smart/content/list/) | 스크립트에서만 표시되는 줄: `text`, `supporting`, `icon`, `badge` (문제 있는 레코드에만 해당), 줄 메뉴: `actions` |
| 검색 결과가 없습니다. | [텅 빈 상태](/ko/smart/feedback/empty-state/) | `empty` 항목의 `kind="nothing-found"`에, "모두 보기"라는 동작이 있습니다. |

관리 화면은 효율적인 방식으로 구성됩니다: `data-sf-density="compact"` 루트 화면에서 모든 요소를 한 단계 아래로 이동합니다 ([밀도](/ko/guide/size-and-type/density/)).

## 접근성

- 검색 상자에 "사이트 검색"이라는 이름으로 검색이 수행되었습니다. 검색 결과: "3개의 사이트가 발견되었습니다."
- “전체/문제” 전환기 – 전환기 및 화살표 ← → 그룹
- 이 줄은 하나의 정지점입니다. `Tab`: `Enter`는 기록을 시작하고, 메뉴 “⋯” – 웹사이트와 상호 작용하는 데 사용되는 별도의 버튼을 나타냅니다.
- 배지 문제 – 단순히 색깔이 아닌 텍스트: “인증서”, “사본 없음”.
- 키보드 경로: 페이지 경로 → “내보내기” → “사이트 만들기” → 검색 → 전환 → 줄들.

## 구현 방법

:::example {id="recipes/resource-list/do-dont" label="구현 방법"}
:::

- **채움형 주요 버튼은 하나만 둡니다.** ‘만들기’에만 기본색을 채우고 ‘내보내기’와 ‘가져오기’는 테두리형으로 표시합니다. 두 버튼을 나란히 강조하면 주요 동작이 눈에 띄지 않습니다.
- **문제가 있는 레코드에만 배지를 붙입니다.** 중지된 사이트, 만료를 앞둔 인증서, 백업 누락 등을 표시합니다. 정상인 행마다 초록색 ‘운영 중’을 붙이면 오히려 문제를 찾기 어렵습니다.
- **행을 누르면 레코드가 열립니다.** 행 안에 ‘열기’ 버튼을 반복하지 마세요. 다른 작업과 위험한 작업은 모두 ‘⋯’ 메뉴에 둡니다.

## AI에 전달하기

전체 블록을 복사하세요. 여기에는 화면 레이아웃과 이를 구성하는 방식이 포함되어 있습니다.

```html
<!-- 레시피 SIMAI Framework ‘레코드 목록’, 버전 ui-1ed6b6c9a040.
규칙:
1. 관리자 화면의 기본/핵심 코드 — data-sf-density="compact".
2. sf-header-page: heading — 기록의 종류, count — 그들의 수; 길 — sf-breadcrumbs (없음) slot="path".
3. (없음) slot="actions" 단일 활성화된 버튼 (기본 보기) – 주요 기능; 나머지 appearance="outline" scheme="on-surface".
4. 검색 — sf-input input-type="search" icon-start="search" root-class="flex-1 min-w-0" 초 aria-label; 선택 — sf-segmented, 두 가지 또는 세 가지 짧은 옵션 count (전화나 메시지를 한 줄로 작성).
5. 행 — sf-list: text — 제목, supporting — "한 줄 '도메인" · 종류’; badge {text, tone} 문제 기록만 간단히 한두 단어로 설명합니다..
6. 클릭 (sf-list-open) 녹화 기능을 시작합니다. "열기" 버튼이 줄에 표시되지 않았으며, 다른 기능들도 적용되지 않았습니다. — list.actions.
7. 무(무과) — sf-empty-state slot="empty" kind="nothing-found" 한 가지 행동으로 모든 기록을 되돌리는.
8. 삭제는 확인을 요청합니다 – 레시피 “삭제”». -->
<div class="flex flex-col gap-3" data-sf-density="compact">
  <sf-header-page heading="사이트" count="9">
    <sf-breadcrumbs slot="path" aria-label="페이지 경로" items='[{"label":"호스팅","href":"/hosting/"},{"label":"사이트"}]'></sf-breadcrumbs>
    <sf-button slot="actions" appearance="outline" scheme="on-surface" icon-start="download" text="내보내기"></sf-button>
    <sf-button slot="actions" icon-start="add" text="사이트 만들기"></sf-button>
  </sf-header-page>
  <div class="flex flex-col md:flex-row gap-2 md:items-cross-center">
    <sf-input root-class="flex-1 min-w-0" input-type="search" icon-start="search" placeholder="이름 또는 도메인" aria-label="사이트 검색"></sf-input>
    <sf-segmented aria-label="표시할 사이트" value="all" items='[{"value":"all","label":"전체","count":9},{"value":"problems","label":"문제가 있는 사이트","count":4}]'></sf-segmented>
  </div>
  <sf-list id="sites" label="사이트">
    <sf-empty-state slot="empty" kind="nothing-found" size="1/2" text="검색어를 변경하거나 모든 사이트를 표시하세요."></sf-empty-state>
  </sf-list>
</div>
<script type="module">
  const list = document.querySelector('#sites');
  await customElements.whenDefined('sf-list');
  list.actions = [{id: 'visit', text: '사이트 열기', icon: 'open_in_new'}];
  list.setItems({items: [
    {id: 's1', text: '노스윈드 상점', supporting: 'nord-wind.ru · 상점', icon: 'storefront'},
    {id: 's3', text: '여행 블로그', supporting: 'travel-notes.ru · 블로그', icon: 'article', badge: {text: '인증서', tone: 'warning'}},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => { location.href = `/sites/${event.detail.id}/`; });
</script>
```

## 관련 문서

- [레코드 상세 화면](/ko/recipes/edit/record-card/) — 줄을 시작하는 것
- [비어있는 목록](/ko/recipes/progress/empty-state/) — 비디오가 아직 없는 첫 화면
- [패널 안의 필터](/ko/recipes/find/filter-drawer/) 한 표지판을 선택할 때는 적게
- [삭제](/ko/recipes/remove/delete/)
