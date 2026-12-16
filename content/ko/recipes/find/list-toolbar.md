---
title: "목록 도구 모음"
description: "긴 목록 위에서 검색, 필터, 열 설정, 저장된 보기, 새 레코드 만들기를 한 도구 모음으로 제공합니다."
---

# 목록 도구 모음

긴 레코드 목록 위에 도구 모음 하나를 둡니다. 이름 검색, 조건 필터링, 열 선택, 저장된 보기 열기, 표·목록 전환, 레코드 생성을 여기서 수행합니다. 자주 쓰는 ‘상품 추가’는 바로 누를 수 있게 하고 ‘섹션 추가’와 ‘파일에서 가져오기’는 같은 버튼의 메뉴에 둡니다.

## 예제

검색에 "푸어"를 입력하고, 필터 또는 카테고리를 선택하여 "모든 상품" 버튼에서 저장된 뷰를 선택하세요. 예시 옆의 스위치는 패널과 표가 다른 상태에서 어떻게 보이는지 보여줍니다.

:::example {id="recipes/list-toolbar/overview" label="상품" preview=sandbox log="sf-button-select sf-settings-change sf-settings-reset sf-view-table-apply" log_console=true log_open=false}
:::

표 – Pro 세트의 [데이터 표시](/ko/sets/view/table/) 구성 요소입니다. 이에는 패널이 비활성화되어 있습니다 (`toolbar="false"`), 그리고 그 위에 페이지를 표시합니다.

## 언제 사용하나요?

| 상황 | 권장 구성 |
|:---|:---|
| 한 화면에 표시할 수 있는 것보다 레코드가 많아 검색이 필요할 때 | 검색 및 필터 |
| 사람은 자신의 샘플로 돌아갑니다. | 저장된 항목 – 필터 및 열 적용 후 나타나는 메뉴의 버튼 |
| 두 가지 또는 세 가지 유형의 기록을 만들고, 그 중 하나는 자주 발생합니다. | “... 추가하기” (메뉴에서) |
| 20페이지 분량의 기록 | 검색을 그만하세요. 필터와 스피커는 필요 없습니다. |
| 전체 제품 검색 | 목록 위가 아닌 페이지 헤더에 검색을 배치할 때 |
| 선택된 줄들 | 옵션 선택의 대신 패널: [행 선택과 일괄 작업](/ko/recipes/remove/bulk-actions/) |

## 상태

:::example {id="recipes/list-toolbar/states" label="상태" preview=sandbox}
:::

## 모바일

전화에는 목록만 있습니다. 검색은 전체 줄을 차지하며, 필터, 열, 그리고 "추가" 버튼은 아이콘으로 표시되며, 패널은 아래에서 내려오는 슬라이드를 통해 열립니다. 화면 전체를 보여주는 예시를 열고, 전화의 너비를 선택하세요.

:::example {id="recipes/list-toolbar/phone" label="전화번호" preview=sandbox}
:::

## 밀도

관리 화면의 목록은 효율적인 구성으로: `data-sf-density="compact"` 화면의 기본 부분, 버튼 및 패널 간격을 최소화합니다.

:::example {id="recipes/list-toolbar/density" label="밀도" preview=sandbox}
:::

## 문구 작성

- **검색 힌트** — ‘이름 또는 품번으로 찾기’처럼 검색 기준을 알려 줍니다.
- **주요 버튼** — ‘상품 추가’처럼 생성할 대상을 명시합니다. ‘섹션 추가’와 ‘파일에서 가져오기’는 메뉴에 둡니다.
- **저장된 보기** — ‘내 초안’, ‘품절’처럼 사용자가 정한 이름을 표시합니다.
- **빈 검색 결과** — “결과가 없습니다. 필터 조건을 해제해 보세요”처럼 무엇을 찾지 못했고 다음에 할 수 있는 일이 무엇인지 설명합니다.

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 검색은 쏟아진 들판 | [텍스트 상자](/ko/smart/forms/inputs/) | `appearance="filled"` `icon-start="search"` `input-type="search"`, `aria-label` |
| 필터: "적용 (N)" 및 "초기화" | [설정](/ko/smart/navigation/settings/) | `look="panel"` `apply="button"`; 내부의 버튼은 진입을 의미합니다. |
| 스피커: 표시, 순서, 고정, 검색; 즉시 사용 | [설정](/ko/smart/navigation/settings/) | `look="panel"` `search`포인트 `type: 'fields'` |
| 저장된 음질 – 필터 및 스피커 설정 후 | [버튼](/ko/smart/actions/buttons/) | `menu`. 선택한 보기는 `text`에 표시하고 ‘보기로 저장…’은 마지막에 둡니다. |
| 표 또는 목록 | [세그먼트 스위치](/ko/smart/actions/segmented/) | `layout` 표를 변경합니다. 저장 방식은 다음과 같습니다. |
| “상품 추가” 메뉴 | [버튼](/ko/smart/actions/buttons/) | `split`, `menu` – 드물게 일어나는 일 |
| 표 | [데이터 표시](/ko/sets/view/table/) | `toolbar="false"`, `quick-actions`, `row-actions-visible="hover"` |
| 간격 | 페이지 | 그룹 버튼을 통해 8 (`gap-1/3`), 그룹을 통해 16 (`gap-1`) |

## 접근성

- 검색 상자에 "상품 검색"이라는 이름으로 설정되어 있습니다. 결과는 "12개의 상품이 발견되었습니다"로 표시됩니다.
- 메뉴에서 “상품 추가”를 선택하면, 두 번의 터치: 터치로 메뉴를 열고, 화살표는 메뉴를 열었다는 것을 나타냅니다.
- 선택 모드 전환 – ← → 스위치 그룹
- 패널은 버튼으로 열리고, "Esc" 키를 누르면 닫고 버튼으로 다시 포커스를 돌려줍니다.
- 키보드 경로: 검색 → 필터 → 열 → 목록 보기 → "추가" → 메뉴 화살표 → 표.

## 구현 방법

- **도구 모음에는 주요 버튼을 하나만 둡니다.** 나머지는 테두리형으로 표시하고 드물게 쓰는 생성 동작은 주요 버튼의 메뉴에 넣습니다.
- **보기에 이름을 표시합니다.** 버튼에 ‘보기’만 표시하지 말고 현재 활성 보기의 이름을 씁니다.
- **같은 그룹의 버튼 간격은 8, 그룹 사이는 16입니다.** 검색, 목록 설정, 생성은 서로 다른 세 그룹입니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework ‘목록 상의 패널, 1화 ui-1ed6b6c9a040.
규칙:
1. 순서: 검색 (sf-input appearance="filled" icon-start="search") → 필터 (sf-settings look="panel" apply="button") → 스피커 (sf-settings look="panel" search, type fields) → 저장된 종들 (sf-button 초 menu, 현재 화면 이름) → 목록의 종류 (sf-segmented) → ‘추가 …» (sf-button split + menu).
2. 그룹 버튼 — gap-1/3 (8), 그룹들 — gap-1 (16); 제작이 끝에 밀착되었습니다..
3. 활성화된 필터 - "필터" · N» “초기화”».
4. 표 Pro sf-view-table toolbar="false": 그녀의 패널이 꺼져 있습니다. 패널이 페이지를 수집하고 있습니다..
5. 전화에는 단순히 목록만 있고, 필터, 스피커, 그리고 "추가" 아이콘과, 아래에서 내려오는 패널만 있습니다.. -->
<div class="flex flex-wrap items-cross-center gap-1">
  <div class="grow min-w-0 max-w-g6"><sf-input appearance="filled" icon-start="search" input-type="search" placeholder="상품명 또는 품번으로 검색" aria-label="상품 검색"></sf-input></div>
  <div class="flex flex-wrap gap-1/3">
    <sf-settings look="panel" apply="button" label="필터"><sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="필터"></sf-button></sf-settings>
    <sf-settings look="panel" search label="열 및 목록 보기"><sf-button-icon icon="view_column" appearance="outline" scheme="on-surface" aria-label="열 및 목록 보기"></sf-button-icon></sf-settings>
    <sf-button appearance="outline" scheme="on-surface" icon-end="arrow_drop_down" text="전체 상품"
      menu='[{"id":"all","text":"전체 상품"},{"id":"drafts","text":"내 초안"},{"kind":"separator"},{"id":"save","text":"보기로 저장…"}]'></sf-button>
  </div>
  <div class="flex flex-wrap gap-1/3 m-inline-start-auto">
    <sf-segmented aria-label="목록 보기" value="table" items='[{"value":"table","label":"표"},{"value":"list","label":"목록"}]'></sf-segmented>
    <sf-button text="상품 추가" icon-start="add" split
      menu='[{"id":"section","text":"섹션 추가"},{"id":"import","text":"파일에서 가져오기"}]'></sf-button>
  </div>
</div>
<sf-view-table toolbar="false" layout="table" quick-actions="edit,view,delete"></sf-view-table>
```

## 사용처

- 라레나 관리자 페이지의 기록 목록: 상품, 뉴스, 페이지.
- SIMAI Pro 표.

## 유의 사항

상황에 따라, 표가 일반적인 상태에서도 간결하게 동작 메뉴가 표시됩니다. 자체 데이터 표시 패널은 검색 및 설정을 자신만의 방식으로 제공하기 때문에, 레시피에서는 비활성화됩니다.

## 관련 문서

- [행 선택과 일괄 작업](/ko/recipes/remove/bulk-actions/)
- [레코드 목록](/ko/recipes/find/resource-list/), [패널 안의 필터](/ko/recipes/find/filter-drawer/)
- [설정](/ko/smart/navigation/settings/), [데이터 표시](/ko/sets/view/table/)
