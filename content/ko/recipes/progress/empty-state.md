---
title: "빈 화면에서 첫 작업 안내"
description: "빈 목록의 원인을 알려 주고 사용자가 바로 수행할 수 있는 행동 하나를 제시합니다."
---

# 빈 화면에서 첫 작업 안내

새 섹션의 첫 화면에서는 비어 있는 이유와 ‘상품 추가’, ‘사이트 만들기’, ‘멤버 초대’처럼 지금 할 수 있는 작업 하나를 알려 줍니다. 준비 중인 데이터, 필터 결과 없음, 네트워크 끊김, 로딩 실패, 권한 부족도 목록이 비어 보이는 이유입니다. 원인에 따라 문구와 행동을 구분하세요.

## 예제

"‘추가’ 버튼을 누르면 첫 번째 상품이 나타납니다. 제목에는 숫자와 ‘추가’ 버튼이 표시됩니다. ‘처음부터 다시’를 누르면 빈 화면으로 돌아갑니다."

:::example {id="recipes/empty-state/overview" label="첫 상품" preview=sandbox log_console=true log_open=false}
:::

## 언제 사용하나요?

| 왜 텅 비어 있지 | `kind` | 행동 |
|:---|:---|:---|
| 아직 기록이 없습니다. | `no-data` | 첫 번째 단계 : 첫 번째 기록을 만들기 |
| 첫 번째 섹션 열립니다. | `first-use` | 1개의 글과 1개의 글: “첫 사이트 만들기” |
| 데이터 준비 | `processing` | 무슨 일이 일어나고 얼마나 기다릴 것인가 |
| 필터 또는 검색은 아무것도 찾을 수 없습니다. | `nothing-found` | ‘필터를 던져라’ 또는 ‘모든 것을 보여주라’ |
| 연결 끊김 | `offline` | 무엇을 확인하고 “다시” |
| 데이터는 로딩되지 않았다. | `error` | “다시” - 구성 요소가 스스로 그것을 넣어 |
| 옳지 않다 | `no-access` | 액세스 요청 또는 " 액세스 요청" |

빈 화면의 섹션 – 프레임 안에서 `2` 크기로 표시. 패널과 표에서는 `1/2`, 드롭다운 및 검색은 한 줄 (`layout="inline"`)로 표시됩니다.

## 상태

공허는 다양한 형태로 나타나며, 각각은 다른 의미를 전달합니다. 처음에는 설명과 하나의 행동을 의미합니다. 데이터 준비 단계에서, 어떤 과정이 진행되고 얼마나 기다려야 하는지 알려줍니다. 아무것도 찾을 수 없는 경우, 검색에 어떤 부분을 수정해야 하는지 알려줍니다. 연결이 없는 경우, 오류 발생 시 "다시 시도" 알림이 나타납니다.

:::example {id="recipes/empty-state/states" label="상태" preview=sandbox}
:::

## 모바일

전화 화면에 빈 상태가 표시되고, 액션 버튼은 전체 너비로 나타납니다. 예를 전체 화면으로 열고, 전화의 전체 너비를 선택하세요.

:::example {id="recipes/empty-state/phone" label="전화번호" preview=sandbox}
:::

## 밀도

관리 페이지가 비어 있는 상태로, 컴팩트한 형태로: `data-sf-density="compact"` 그림, 텍스트 및 버튼이 제거되었습니다.

:::example {id="recipes/empty-state/density" label="밀도" preview=sandbox}
:::

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 섹션 제목 | [페이지 헤더](/ko/smart/composite/page-header/) | 레코드가 없을 때는 `count`와 `actions` 안의 버튼을 숨깁니다. 빈 상태 화면에서 한 가지 작업만 제공합니다. |
| 빈 스크린 | [텅 빈 상태](/ko/smart/feedback/empty-state/) | `kind="no-data"` `size="2"` `heading-level="2"`, 자신의 `heading` 및 `text` |
| 첫 행동 | [버튼](/ko/smart/actions/buttons/) | 슬롯에 `actions`묵묵의 모습을 보며 |
| 공간 | 프레임 워크 | `radius-surface border border-outline-variant` 미래의 목록에 |
| 첫 번째 기록 | [목록](/ko/smart/content/list/) | 빈 화면을 대체하고, "추가" 버튼이 제목으로 변경됩니다. |

## 접근성

- 제목: 빈 상태의 제목 – 섹션 제목 (`heading-level`), 내레이터는 제목을 통해 이를 찾습니다.
- 그림은 장식적인 것이며, 디렉터에게 보이지 않도록 숨겨져 있습니다. 제목과 텍스트가 의미를 전달합니다.
- 액션 버튼은 "추가"를 생성하는 것을 나타내며, "생성"이 아닌.
- 처음 기록이 나타나면, 시선은 그 기록에 집중됩니다.

## 구현 방법

:::example {id="recipes/empty-state/do-dont" label="구현 방법"}
:::

- **행동 하나를 제시합니다.** 빈 화면에는 다음 단계 하나를 둡니다. 가져오기와 도움말은 본문 링크로 제공하거나 첫 레코드가 생긴 후 표시하세요. 세 개의 동등한 버튼을 늘어놓지 않습니다.
- **실제 원인을 알립니다.** 필터로 목록이 비었다면 그렇게 설명하고 초기화 방법을 제공합니다. 이때 ‘아직 상품이 없습니다’라고 쓰면 상품이 사라졌다고 오해할 수 있습니다.
- **버튼을 중복 배치하지 않습니다.** 목록이 비어 있을 때는 빈 상태 영역에서만 ‘추가’를 제공합니다. 첫 레코드가 생기면 헤더로 옮깁니다.
- **로딩 실패와 빈 결과를 구분합니다.** 데이터를 가져오지 못했다면 ‘아직 항목이 없습니다’ 대신 `kind="error"`와 ‘다시 시도’를 표시합니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework ‘빈 섹션 및 첫 번째 행동, 출판 ui-1ed6b6c9a040.
규칙:
1. kind 이유: 기록이 없습니다 — no-data; 섹션이 처음으로 열렸다. — first-use (한 가지 행동은 ‘창조’이다.…»); 데이터 준비 — processing (행동 없이는 어떤 일이 일어나고 얼마나 기다려야 할까요; 필터 또는 검색 — nothing-found; 연결이 없음 — offline (다시 한 번 반복하십시오; 로딩되지 않습니다 — error (재개를 반복하십시오 구성 요소); 권리가 없습니다 — no-access.
2. 비어있는 공간 — sf-empty-state size="2" heading-level="2" 틀 안에 radius-surface border border-outline-variant 에서 목록; 패널에서 — size="1/2"; 드롭다운 목록 안에 배치합니다 — layout="inline".
3. 한 가지 행동은 slot="actions": sf-button 묵묵의 종류를 위해 no-data; appearance="outline" scheme="on-surface" — ‘필터를 꺼내기 위해서 nothing-found.
4. 기록이 없을 때까지, sf-header-page 아니요 count 그리고 버튼을 actions; 처음 기록 후, "추가" 버튼이 제목으로 이동합니다.. sf-header-page 시작 시 슬롯을 가져옵니다. 화면이 재부팅 없이 변경될 경우, 제목 버튼은 바로 레이아웃에 위치합니다. <div slot="actions" hidden> — 빼앗기고 있는 것처럼 보인다. hidden. -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="상품">
      <sf-breadcrumbs slot="path" aria-label="페이지 경로" items='[{"label":"상점","href":"/shop/"},{"label":"상품"}]'></sf-breadcrumbs>
    </sf-header-page>
    <div class="flex flex-col items-cross-center p-y-4 radius-surface border border-outline-variant">
      <sf-empty-state kind="no-data" size="2" heading-level="2" heading="아직 상품이 없습니다" text="첫 상품을 추가하면 주문을 받을 수 있습니다.">
        <sf-button slot="actions" icon-start="add" text="상품 추가" href="/shop/products/new/"></sf-button>
      </sf-empty-state>
    </div>
  </div>
</div>
```

## 관련 문서

- [레코드 목록](/ko/recipes/find/resource-list/) 검색 후 빈
- [패널 안의 필터](/ko/recipes/find/filter-drawer/) - 필터 후 빈
