---
title: "사이트 헤더"
description: "사이트의 로고, 탐색, 검색과 언어·테마 설정을 헤더에 배치합니다. 좁은 화면에서도 검색과 장바구니는 바로 사용할 수 있습니다."
---

# 사이트 헤더

로고와 섹션, 도구를 한 줄에 배치하면 방문자는 현재 위치를 확인하고 다른 섹션으로 이동하거나 검색, 언어 전환, 테마 변경을 할 수 있습니다. 휴대전화에서는 섹션을 메뉴로 옮기고 검색과 장바구니는 헤더에 남깁니다.

## 예제

펌프 상점의 헤더입니다. ‘카탈로그’ 옆의 화살표로 하위 섹션을 열 수 있습니다. 돋보기 버튼이나 ⌘K / Ctrl+K로 검색창을 열어 ‘펌프’를 검색하세요. ‘검색 사용 불가’를 켜면 검색창 안에 오류가 표시되고 헤더의 나머지 기능은 계속 작동합니다.

:::example {id="recipes/site-header/overview" label="아쿠아부르 상점" preview=sandbox log="sf-menu-navigate sf-search-navigate sf-language-change" log_console=true log_open=false}
:::

## 언제 사용하나요?

| 상황 | 권장 구성 |
|:---|:---|
| 웹사이트, 상점, 설명서, 포털 | 이 레시피 |
| 앱 내의 기능 – 관리자 페이지, 개인 계정 | "관리 페이지의 '골격' 레시피: 왼쪽의 메뉴 섹션 열을 만드는 방법" |
| 상위 레벨의 카테고리가 7개 이상 있습니다. | 메뉴에 `overflow="more"`를 사용합니다. 너비가 부족한 항목은 ‘더 보기’로 이동하지만 현재 페이지가 속한 섹션은 메뉴 줄에 남습니다. |
| 단일 언어 사이트 | 언어 선택에 대한 강요는 없습니다. |
| 상점이 아닙니다. | 장바구니 없음: 검색 · 언어 · 주제 |

## 상태

:::example {id="recipes/site-header/states" label="헤더 상태" preview=sandbox}
:::

검색 오류 - 검색 창의 상태이며, 제목이 아닙니다. "검색 불가"로 변경하고 검색을 열어 주세요.

## 모바일

휴대전화 너비로 예제를 열어 보세요. 섹션과 언어 선택기는 메뉴 안으로 이동하고 헤더에는 검색 · 테마 · 장바구니 · ☰가 남습니다. 태블릿과 컴퓨터에서는 검색 · 언어 · 테마 · 장바구니 순서입니다. 언어 선택기는 메뉴 버튼(`mode="menu"`)입니다. 헤더에서는 `tools` 슬롯에 `hidden sm:inline-flex` 클래스로 배치하고, 메뉴 안의 두 번째 언어 선택기는 `actions` 슬롯에 `sm:hidden` 클래스로 배치합니다. 메뉴 버튼은 기본적으로 왼쪽에 있지만 사이트에서 위치를 정할 수 있습니다. 이 상점은 장바구니 다음인 오른쪽 끝에 둡니다. 패널은 버튼과 같은 쪽에서 열리며 닫기 버튼은 메뉴 버튼 자리에 표시됩니다.

:::example {id="recipes/site-header/phone" label="왼쪽과 오른쪽의 메뉴 버튼" preview=sandbox}
:::

## 밀도

사이트들은 일반적인 밀도로 제공됩니다. 카탈로그나 설명서의 검색 결과는 제한된 공간에서 효율적인 정보를 제공합니다.

:::example {id="recipes/site-header/density" label="기본형과 컴팩트형" preview=sandbox}
:::

## 문구 작성

- 섹션 제목들은 페이지 자체와 같은 명사입니다: “카탈로그”, “배송”, “문의”.
- 검색 용어는 "펌프, 필터 또는 기사를 찾기"라고 명시합니다.
- 텍스트 없는 버튼에 대한 디렉터의 이름은 “찾기”, “장바구니”; 장바구니에 있는 숫자는 그게 무엇을 의미하는지: “장바구니 안의 상품”.
- 검색에만 문제가 있고 헤더는 계속 사용할 수 있음을 알려 주세요. 예: “검색을 사용할 수 없습니다. 잠시 후 다시 시도하세요.”

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 헤더 | [사이트 헤더](/ko/smart/composite/site-header/) | 슬롯 `brand`, `nav`, `tools`; 상점에서 `menu-placement="inline-end"` |
| 로고 | 링크 | `slot="brand"`, 메인 페이지로 이동합니다. |
| 섹션 | [메뉴](/ko/smart/navigation/menu/) | `orientation="horizontal"` `appearance="navigation"`; 하위 항목 – 화살표 아래 패널; 현재 – `current` |
| 도구 | [아이콘이 있는 버튼](/ko/smart/actions/icon-buttons/), [언어](/ko/smart/navigation/language/) | 슬롯 `tools` 순서대로: 검색 · 언어 · 주제 · 장바구니; 메뉴 버튼 - 마지막; 그 사이 `gap-1/3` |
| 전화의 언어 | [언어](/ko/smart/navigation/language/) | `actions` 슬롯의 `sm:hidden` 클래스: 섹션과 함께 ☰ 메뉴에 들어갑니다. 헤더의 언어 선택기에는 `hidden sm:inline-flex` 클래스를 사용합니다. |
| 테마 | [아이콘이 있는 버튼](/ko/smart/actions/icon-buttons/) | `theme-cycle`: 하나의 버튼, 원 모양 – 보이는 것의 반대쪽, 그리고 시스템 내에 있는 또 다른 버튼. |
| 검색 | [검색](/ko/smart/composite/search/) | 창 `sf-search`, 데이터를 통해 `provider`; ⌘K / Ctrl+K |

## 접근성

키보드 탐색 순서:

1. Tab 키로 로고, 섹션, 검색, 언어, 테마, 장바구니 순으로 이동합니다. 휴대전화에서는 언어 선택기가 ☰ 메뉴 안에 있습니다. 하위 항목이 있는 섹션에는 링크와 화살표 버튼을 각각 둡니다.
2. 섹션 슬라이더를 Enter 또는 스페이스바로 열고, Esc 키를 누르면 닫히고 포커스가 슬라이더로 돌아갑니다.
3. 어디서든 ⌘K / Ctrl+K로 검색창을 엽니다. Escape를 한 번 누르면 입력이 지워지고 다시 누르면 창이 닫힙니다.
4. 전화기에 메뉴 버튼이 표시되어, 패널이 열려 있는지 알려줍니다. 패널은 포커스를 유지하며, 'X' 버튼을 클릭하면 패널을 닫고 다시 메뉴 버튼으로 포커스를 돌려줍니다.

| 요소 | 화면 낭독기로 듣는 내용 | 출처 |
|:---|:---|:---|
| 현재 섹션 | "카탈로그, 현재 페이지" | `current` 메뉴에 |
| 장바구니 | 장바구니, 2개 상품이 장바구니에 있습니다. | `aria-label` 및 `badge-label` |
| 테마 | 제목: 밝은. 클릭하면 어두워요. | `theme-cycle` |
| 언어 | 웹사이트 언어: 러시아어 | `label` 언어 선택에 대하여 |
| 검색 창 | “매장 내 검색” | `label` 검색에 대하여 |

## 구현 방법

:::example {id="recipes/site-header/do-dont" label="구현 방법" preview=sandbox}
:::

- **테마 버튼은 하나만 둡니다.** 순환형 버튼은 한 칸만 차지하며 누르면 무엇이 바뀌는지 이름으로 알립니다.
- **장바구니는 헤더 끝에 둡니다.** 검색과 화면 설정 다음에 상점의 주요 동작인 장바구니를 배치하고 휴대전화의 메뉴 버튼은 그 뒤에 둡니다.
- **로고를 누르면 홈페이지로 이동합니다.** 같은 곳으로 연결되는 ‘홈’ 메뉴를 따로 추가할 필요가 없습니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework ‘사이트 헤더’, 버전 ui-1ed6b6c9a040.
규칙:
1. 헤더 — sf-header-site; 로고 - 메인 페이지 링크 slot="brand".
2. 섹션 — sf-menu orientation="horizontal" appearance="navigation", current 현재의; 7개 이상의 섹션 — overflow="more".
3. 도구들 slot="tools", 순서대로: 검색 · 언어 · 주제 · 장바구니; 상점이 없으면 검색 · 언어 · 주제. 간격 gap-1/3.
4. 테마 — sf-button-icon theme-cycle ((단 하나의 버튼). 언어 — sf-language mode="menu"; 단일 언어의 웹사이트에 적용하지 마십시오..
5. 전화기에 언어가 메뉴로 이동합니다. ☰: (없음) slot="tools" 해당 요소를 감싸는 컨테이너에 배치합니다 class="hidden sm:inline-flex", 두 번째 sf-language — (없음) slot="actions" 초 class="sm:hidden". 태블릿과 컴퓨터에서 텍스트가 줄 형태로 표시됩니다..
6. 스마트폰의 메뉴 버튼: 기본적으로 왼쪽; 상점의 경우 menu-placement="inline-end" — 바구니 뒤에, 마지막으로.
7. 텍스트 없는 버튼 aria-label; 바구니 안의 숫자 badge-label.
8. 검색 — sf-search 초 provider; 검색 오류는 검색창 안에서 표시하고 헤더는 계속 사용할 수 있게 합니다. -->
<sf-header-site menu-placement="inline-end">
  <a slot="brand" href="/">아쿠아부르</a>
  <sf-menu label="상점 메뉴" orientation="horizontal" appearance="navigation" current="catalog" items='[{"id":"catalog","label":"카탈로그","href":"/catalog/"},{"id":"delivery","label":"배송","href":"/delivery/"},{"id":"contacts","label":"연락처","href":"/contacts/"}]'></sf-menu>
  <span slot="tools" class="flex items-cross-center gap-1/3">
    <sf-button-icon icon="search" appearance="ghost" scheme="on-surface" aria-label="검색"></sf-button-icon>
    <span class="hidden sm:inline-flex"><sf-language languages="ko en" mode="menu" label="사이트 언어"></sf-language></span>
    <sf-button-icon theme-cycle appearance="ghost" scheme="on-surface"></sf-button-icon>
    <sf-button-icon icon="shopping_cart" appearance="ghost" scheme="on-surface" aria-label="장바구니" badge-count="2" badge-label="개 상품이 장바구니에 있습니다"></sf-button-icon>
  </span>
  <div slot="actions" class="sm:hidden"><sf-language languages="ko en" mode="menu" label="사이트 언어"></sf-language></div>
</sf-header-site>
<sf-search label="상점 검색" placeholder="펌프, 필터 또는 게시글 검색"></sf-search>
```

## 사용처

| 제품 | 화면 |
|:---|:---|
| 시마이.io 및 SIMAI 사이트들 | 모든 페이지의 공통 헤더 |
| Larena, 웹사이트 및 상점 | 사이트 테마의 헤더 |
| Docara | 문서 헤더(메뉴 버튼은 왼쪽) |
| ui-effects | 효과 카탈로그의 헤더 |

## 언어 버튼

언어 버튼에는 아이콘과 현재 언어 코드(예: ‘KO ▾’)를 표시합니다. 휴대전화에서는 언어 선택기를 ☰ 메뉴로 옮기고 좁은 헤더에는 검색, 테마, 장바구니만 남깁니다.

## 관련 문서

- [사이트 헤더](/ko/smart/composite/site-header/) — 헤더의 전체 설정
- [메뉴](/ko/smart/navigation/menu/) - 부서 및 부서의 일련
- [검색](/ko/smart/composite/search/) — 검색 기능 및 데이터
