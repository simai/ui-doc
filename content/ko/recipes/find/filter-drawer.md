---
title: "패널 안의 필터"
description: "목록 옆의 패널에서 여러 조건을 설정합니다. 결과 수를 미리 보고, 적용한 필터는 목록 위에서 하나씩 해제할 수 있습니다."
---

# 패널 안의 필터

조건이 많으면 필터를 옆 패널에 배치하고, 그 옆에는 목록을 계속 표시합니다. 적용 버튼에는 조건에 맞는 레코드 수를 미리 보여 줍니다. 적용한 조건은 목록 위에 태그로 표시해 한 번에 하나씩 해제할 수 있도록 합니다.

## 예제

필터 옵션을 선택하고 "결제됨" 및 "배송 담당"을 선택하거나, "까지" 가격을 입력하세요. 그러면 패널에서 주문 수를 계산합니다. "보기"를 클릭하면 필터를 적용하고 패널을 닫습니다. 목록 상단의 태그는 하나씩 제거됩니다.

:::example {id="recipes/filter-drawer/overview" label="주문" preview=sandbox log="sf-tag-close sf-drawer-opened sf-drawer-closed" log_console=true log_open=false}
:::

## 언제 사용하나요?

- 3가지 이상의 특징을 선택하고, 이들을 조합합니다.
- 목록이 길고 필터를 자주 변경하지 않을 때 사용합니다.

하나의 특징은 두에서 다섯 개의 의미를 가지는 것입니다. 목록 위에 표시되는 [세그먼트 스위치](/ko/smart/actions/segmented/)처럼, [기록 목록](/ko/recipes/find/resource-list/)에서 볼 수 있는 것입니다. 사람이 기억하고 다시 선택하는 것 – [데이터 제시](/ko/sets/view/table/)에서 볼 수 있는 저장된 형태입니다.

## 상태

활성화된 필터는 가림 없이 표시됩니다. "필터" 버튼과 각 조건 레이블을 모두 제거할 수 있습니다. 필터에 해당하는 내용이 없을 경우, "필터 초기화" 버튼이 표시됩니다. 목록이 업데이트되는 동안, 적용 버튼은 사용 중입니다.

:::example {id="recipes/filter-drawer/states" label="상태" preview=sandbox}
:::

## 모바일

전화에 "필터" 버튼이 있으며, 검색 옆에 아이콘으로 표시됩니다. 슬라이더는 화면 전체의 폭으로 아래에서 열립니다. 선택된 조건의 표시가 검색 아래에 있습니다. 예를 전체 화면으로 열고, 전화의 너비를 선택하세요.

:::example {id="recipes/filter-drawer/phone" label="전화번호" preview=sandbox}
:::

## 밀도

관리자 인터페이스의 필터는 간결하게 구성되어 있습니다: `data-sf-density="compact"` 단계별로 플래그, 스위치 및 슬라이더를 축소합니다.

:::example {id="recipes/filter-drawer/density" label="밀도" preview=sandbox}
:::

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 검색 | [텍스트 상자](/ko/smart/forms/inputs/) | `input-type="search"`, `icon-start="search"`, `aria-label` |
| 필터 버튼 | [버튼](/ko/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"` `icon-start="filter_list"`, `data-drawer="toggle"`, `aria-controls` - `id` 패널 |
| 패널 | [슬라이드 패널](/ko/smart/overlays/drawer/) | `modal="false"` `placement="inline-end"` `size="1/2"`, `heading="필터"` |
| 여러 가지 특징 | [체크 표시](/ko/smart/forms/checkbox/) | `fieldset` `legend` |
| 단일한 특징 | [라디오 버튼](/ko/smart/forms/radio/) | `fieldset`에서 첫 번째 옵션은 “모든” 입니다. |
| 가격 (범위) | [범위 슬라이더](/ko/smart/forms/range-slider/) | `field`, `label="가격, ₽"`, `measure-narrow` 블록에서, 화면 전체에 걸쳐 전화의 두 필드(“시작”과 “끝”)를 동일하게 배치하고, 단위는 레이블에 적용; `lower-label`, `upper-label` |
| 패널의 답변 | [버튼](/ko/smart/actions/buttons/) | ‘주문 N개 보기’는 기본 버튼 스타일을 사용하고 선택이 바뀔 때마다 개수를 다시 계산합니다. ‘초기화’에는 `appearance="ghost"` `scheme="on-surface"`를 사용합니다. |
| 선택한 필터 | [태그](/ko/smart/content/tags/) | `kind="default"` `closable`, `close-label` 제목; 그 뒤 "모두 지우기" `appearance="ghost"` `size="1/2"` |
| 아무것도 마음에 들지 않네요. | [텅 빈 상태](/ko/smart/feedback/empty-state/) | `empty` 항목의 `kind="nothing-found"`, "필터 초기화" 기능 |

## 접근성

- ‘필터’ 버튼은 패널을 연다는 정보(`aria-controls`)와 적용한 조건 수를 함께 전달합니다. 예를 들어 “필터, 2개 선택됨”이라고 읽습니다.
- 패널은 제목이 ‘필터’인 대화상자입니다. `Escape`를 누르면 닫히고 포커스가 필터 버튼으로 돌아갑니다.
- 조건 그룹 – `fieldset` 및 `legend`.
- 두 개의 펜 가격이 모두 명시되어 있으며, 두 개의 지역도 "가격 범위"로 표시되어 있습니다.
- "‘취소: 지불 완료’ 버튼을 누르면 마킹이 제거됩니다. 검색된 주문 건수가 적용 후 표시됩니다."

## 구현 방법

:::example {id="recipes/filter-drawer/do-dont" label="구현 방법"}
:::

- **적용한 조건을 보여 줍니다.** 목록 위에 활성 필터를 태그로 표시하세요. 그렇지 않으면 왜 일부 레코드만 보이는지 알기 어렵습니다.
- **적용 전에 결과 수를 계산합니다.** ‘주문 3건 보기’는 결과를 예고하고 ‘해당 주문 없음’은 빈 목록을 열 필요가 없음을 알려 줍니다.
- **두 동작의 우선순위를 구분합니다.** ‘보기’는 주요 버튼으로, ‘초기화’는 덜 강조한 버튼으로 둡니다.
- **패널을 열어도 목록을 가리지 않습니다.** 비모달 패널(`modal="false"`)을 사용해 옆의 목록이 어두운 배경에 가려지지 않게 합니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework «“블라인드 필터” 에피소드 ui-1ed6b6c9a040.
규칙:
1. 패널 — sf-drawer modal="false" placement="inline-end" size="1/2" heading="필터"; 버튼 — sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" data-drawer="toggle" aria-controls="<id 패널>".
2. 여러 가지 의미를 나타내는 특징 — sf-checkbox (없음) fieldset 초 legend; 하나에서 — sf-radio (없음) fieldset, 첫 번째 버전 "어떤’.
3. 패널 하단에 있는 답변: "보여 주세요" N <개 레코드>» (기본 보기, N 선택할 때마다 다시 계산됩니다. 0일 경우 — «<기록> (이것을 취소하고)와 (초기화하기)» appearance="ghost" scheme="on-surface". “적용” 하지 마세요.».
4. 사용된 필터는 목록 위에 있습니다.: sf-tag kind="default" closable 초 close-label, 그 다음 sf-button appearance="ghost" scheme="on-surface" size="1/2" ‘모두 초기화’. 활성 필터가 없으면 이 행을 표시하지 않습니다.
5. 아무것도 마음에 들지 않네요. — sf-empty-state slot="empty" kind="nothing-found" ‘필터 초기화’ 동작과 함께 표시’.
6. 패널은 내용을 이동할 수 있습니다. 이벤트 발생 시, 관련 필드를 찾고, 청취자는 document.
7. 가격 — sf-slider-range field label="가격, ₽" lower-label="최저 가격" upper-label="최고 가격": 블록 안에 class="measure-narrow" 패널과 휴대전화 전체 화면 모두에서 최솟값과 최댓값 입력란은 트랙 아래에 둡니다. 단위는 다음 속성 대신 레이블에 적습니다: suffix. 경계선 외의 가격은 "도" 표시입니다. 5,000 RUB». -->
<div data-sf-overlay-container data-sf-density="compact">
  <div class="flex flex-wrap gap-2 items-cross-center">
    <sf-input root-class="flex-1 min-w-0" input-type="search" icon-start="search" placeholder="주문 번호 또는 구매자" aria-label="주문 검색"></sf-input>
    <sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="필터" data-drawer="toggle" aria-controls="orders-filters"></sf-button>
  </div>
  <div class="flex flex-wrap gap-1 items-cross-center" role="group" aria-label="선택한 필터">
    <sf-tag kind="default" closable text="결제 완료" close-label=""결제된 필터 제거"»"></sf-tag>
    <sf-button appearance="ghost" scheme="on-surface" size="1/2" text="모두 초기화"></sf-button>
  </div>
  <sf-list id="orders" label="주문">
    <sf-empty-state slot="empty" kind="nothing-found" size="1/2" text="이 조건에 맞는 주문이 없습니다."></sf-empty-state>
  </sf-list>
  <sf-drawer id="orders-filters" modal="false" placement="inline-end" size="1/2" heading="필터">
    <form id="filters-form" class="flex flex-col gap-3">
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-1">
        <legend class="p-0 m-bottom-1 weight-medium">상태</legend>
        <sf-checkbox name="status" value="new" label="신규"></sf-checkbox>
        <sf-checkbox name="status" value="paid" label="결제 완료" checked></sf-checkbox>
      </fieldset>
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-1">
        <legend class="p-0 m-bottom-1 weight-medium">배송</legend>
        <sf-radio name="delivery" value="any" label="전체" checked></sf-radio>
        <sf-radio name="delivery" value="courier" label="택배 배송"></sf-radio>
      </fieldset>
      <div class="measure-narrow"><sf-slider-range label="가격, ₽" min="0" max="20000" step="500" value="0,20000" field lower-label="최저 가격" upper-label="최고 가격" name="price"></sf-slider-range></div>
      <div class="flex flex-wrap gap-2">
        <sf-button id="filters-apply" text="표시 3 건"></sf-button>
        <sf-button id="filters-clear" appearance="ghost" scheme="on-surface" text="초기화"></sf-button>
      </div>
    </form>
  </sf-drawer>
</div>
```

## 관련 문서

- [레코드 목록](/ko/recipes/find/resource-list/) 한 표지판에 따라 선택
- [빈 화면에서 첫 작업 안내](/ko/recipes/progress/empty-state/)
