---
title: "주문 및 결제"
description: "장바구니 확인부터 배송, 결제, 주문 확인까지 단계별로 진행합니다. 입력한 내용과 주문 합계는 단계가 바뀌어도 유지됩니다."
---

# 주문 및 결제

고객은 장바구니를 확인하고 배송 방법과 날짜를 선택한 뒤 연락처와 주소를 입력하고 결제 방법을 골라 주문을 확정합니다. 남은 단계를 표시하고 이전 단계로 돌아가도 입력값을 유지하세요. 각 배송 방법의 가격과 기간을 같은 줄에 놓고, 실제 배송할 수 있는 날짜만 선택할 수 있게 합니다. 주문 합계는 데스크톱에서는 오른쪽 열에, 휴대전화에서는 주요 버튼 안에 표시합니다.

## 예제

‘다음’ 버튼으로 진행하거나 단계 표시줄에서 완료한 단계를 선택해 돌아가세요. 배송 방법을 바꾸면 합계가 다시 계산됩니다. 예시를 휴대전화 너비로 줄이면 합계 열이 사라지고 ‘다음’ 버튼에 금액이 표시됩니다.

:::example {id="recipes/checkout/overview" label="차 전문점" preview=sandbox log="sf-steps-change change" log_console=true log_open=false}
:::

## 언제 사용하나요?

| 상황 | 권장 구성 |
|:---|:---|
| 고객이 쇼핑몰에서 직접 주문할 때 | 이 레시피 |
| 배송 또는 결제 방법이 2~6가지이고 비용이나 소요 기간이 다를 때 | 선택지마다 가격과 소요 기간을 같은 행에 표시하고 하나의 테두리로 묶습니다. |
| 배송을 선택할 수 없는 날짜가 있을 때 | 선택할 수 있는 날짜를 제한한 달력 |
| 이전 주문을 한 번에 다시 주문할 때 | 버튼 하나와 확인 단계 |
| 관리자가 관리 화면에서 주문을 입력할 때 | [양식 저장과 오류 처리](/ko/recipes/edit/save-and-errors/) |
| 결제 후 주문이 처리되는 단계를 보여 줄 때 | [주문 상태](/ko/recipes/progress/order-status/) |

## 장바구니

상품 왼쪽에는 개별 선택 체크박스를, 같은 제조사의 상품 위에는 제조사별 체크박스를, 목록 위에는 ‘전체 선택’을 둡니다. ‘선택 항목 삭제’로 체크한 상품을 한 번에 삭제합니다. 수량 입력란에서도 개별 상품을 삭제할 수 있습니다. 수량이 1이면 빼기 버튼이 휴지통 버튼으로 바뀝니다. 장바구니에서 삭제한 상품은 복구할 수 있으므로 확인을 요구하지 않고 바로 삭제한 뒤 메시지에 ‘실행 취소’를 제공합니다.

제조사를 선택하면 그 제조사의 모든 상품이 선택됩니다. 그중 상품 하나의 선택을 해제하면 제조사와 ‘전체 선택’ 체크박스가 부분 선택 상태로 바뀝니다. ‘선택 항목 삭제’를 누른 다음 메시지에서 ‘실행 취소’를 선택해 보세요.

:::example {id="recipes/checkout/cart" label="장바구니" preview=sandbox log="change sf-input-quantity-remove" log_console=true log_open=false}
:::

## 상태

:::example {id="recipes/checkout/states" label="상태" preview=sandbox}
:::

## 모바일

휴대전화에서는 단계 표시줄이 ‘4단계 중 2단계’처럼 간략하게 바뀌고 필드는 한 열로 배치됩니다. 별도 합계 열 대신 ‘다음 · 5,070 RUB’처럼 주요 버튼에 금액을 표시합니다. 예시를 전체 화면으로 열고 휴대전화 너비를 선택해 보세요.

:::example {id="recipes/checkout/phone" label="전화번호" preview=sandbox}
:::

## 밀도

쇼핑몰의 주문 화면은 기본 간격을 사용합니다. 관리자가 관리 화면에서 같은 항목을 선택하는 경우에만 좁은 간격을 사용하세요.

:::example {id="recipes/checkout/density" label="밀도" preview=sandbox}
:::

## 문구 작성

- **장바구니** — ‘모두 선택’과 ‘선택 항목 삭제’를 제공합니다. 삭제 후에는 “장바구니에서 상품 2개를 삭제했습니다” 또는 “장바구니에서 찻잔 80mL를 삭제했습니다”처럼 대상을 명시하고 ‘되돌리기’를 제공합니다.
- **배송 방법** — 고객이 무엇을 선택하는지 ‘택배 배송’, ‘방문 수령’, ‘러시아 우체국’처럼 명확히 씁니다. 필요한 경우 “원하는 시간대에 배송합니다”라는 설명을 덧붙입니다.
- **기간**은 ‘2~3일’, ‘내일’처럼 쓰고,**가격**은 ‘350 RUB’, ‘무료’처럼 표시합니다.
- **오류** — “결제 방법을 선택하세요”, “전화번호 전체를 입력하세요”처럼 사용자가 할 일을 알려 줍니다.
- **마지막 단계의 주요 버튼** 에는 ‘다음’ 대신 ‘주문하기’를 씁니다. 휴대전화에서는 ‘다음 · 5,070 RUB’처럼 합계도 표시합니다.

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 개별 상품, 제조사별 상품, 전체 상품 선택 | [체크 표시](/ko/smart/forms/checkbox/) | `checked`; 부분적으로 선택 - `indeterminate` |
| 선택한 상품 일괄 삭제 | [버튼](/ko/smart/actions/buttons/) | “선택된 사람을 제거하라” - `appearance="ghost"` `scheme="on-surface"` `icon-start="delete"`; 선택 없이 - `disabled` |
| 상품 한 개의 수량 변경 및 삭제 | [수량](/ko/smart/forms/quantity/) | `min="1"`, `removable`, `remove-label="장바구니에서 삭제"`; 행은 이벤트 페이지 `sf-input-quantity-remove`에 따라 삭제됩니다. |
| 삭제 후 복구 | [알림](/ko/smart/feedback/toast/) | `SF.notify({action: {label: '되돌리기', onSelect}})` |
| 단계: 이전에 완료한 단계로 돌아가기 | [발걸음](/ko/smart/navigation/steps/) | `navigation="visited"`, `current`; 휴대폰에서 `layout="count"` |
| 배송 및 결제 정보를 한 줄에 통합하고, 가격과 기간을 줄의 끝에 표시합니다. | [카드로 옵션 선택](/ko/smart/forms/input-choice/) | `layout="list"`, `items[].price`, `term`, `caption`, `badge` |
| 단순히 가능한 것들로만 이루어진 날입니다. | [날짜](/ko/smart/forms/datepicker/) | `min-date`, `max-date` |
| 달력의 공휴일 또는 창고 휴무일 | [날짜](/ko/smart/forms/datepicker/) | `holidays` — `{date, kind, name?}`: 해당 날짜에 점을 표시하고 이름은 그리드 아래 행에 표시 |
| 전화기에 국가 코드와 함께 플래그가 있습니다. | [전화번호](/ko/smart/forms/country-code/) | `iso2="kr"`, `preferred` |
| 입력 필드는 한 열에 배치 | 페이지 레이아웃 | `max-w-g8` |
| 시작에서 "이전", 끝에서 "다음" | [버튼](/ko/smart/actions/buttons/) | “이전” – `appearance="ghost"` `scheme="on-surface"`; “다음” – 메인 |
| 오른쪽 주문 요약; 휴대폰 - 메인 버튼에서 확인 | 페이지 카드 | 콜론 `bg-surface-card`; 버튼의 텍스트 "다음 · &lt;금액&gt;" |
| 주문 전 요약 | [설명](/ko/smart/content/list-description/) | `items[].label`, `value` |

## 접근성

- 상품 태그는 해당 상품 이름으로 표시되고, 제조업체 태그는 제조업체 이름으로 표시됩니다. 부분 선택은 "부분적으로 표시됨"으로 읽힙니다.
- 장바구니에서 항목의 수량을 표시하는 필드에, 탭 순서에서 "장바구니에서 삭제"라는 별도의 버튼이 있으며, "0" 또는 엔터 키를 입력해도 해당 항목을 삭제합니다.
- 초점이 "모두 선택"으로 이동하고, "취소" 메시지는 정중하게 표시됩니다.

- 방법들은 다음과 같은 전환 스위치로 구성되어 있습니다: 화살표 ↑↓은 선택을, Tab은 다음 필드로 이동합니다.
- 다음은 번호 매긴 목록입니다. 현재 단계는 표시되어 있으며, 완료된 단계는 버튼으로 표시되어 이전으로 돌아갈 수 있습니다.
- 키보드에서 캘린더를 열면, 선택되지 않은 날들은 선택되지 않고 표시됩니다.
- 결론은 “주문 내역” 영역입니다. 금액이 매번 변경되지 않으며, 주문 확인 시에만 변경됩니다. 전화에서 금액은 “계속, 5,070 RUB” 버튼을 통해 확인됩니다.

## 구현 방법

- **가격과 기간을 같은 행에서 보여 줍니다.** 각 옵션을 열지 않아도 비교할 수 있어야 합니다.
- **사용할 수 없는 방법도 이유와 함께 표시합니다.** 배송이 불가능한 주소라면 해당 옵션을 목록에서 지우지 말고 비활성화한 뒤 이유를 설명하세요.
- **결제 금액은 계속 보여 줍니다.** 좁은 화면에서는 접힌 패널 안에 숨기지 말고 주요 버튼에 표시하세요.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework «“주문 처리”, 발행 ui-1ed6b6c9a040.
규칙:
1. 전개 — sf-steps navigation="visited" 초 items 장바구니, 배송, 결제, 확인; 매우 좁은 — layout="count".
2. 배송 방법 및 결제 방식 — sf-input-choice layout="list": label, caption, price, term, badge; 접근 불가능한 — disabled 이유로 caption.
3. 날 — sf-input-date 초 min-date 및 max-date; 전화 — sf-input-country iso2="kr".
4. 열 개의 열은 한 줄의 폭만큼 넓지 않습니다. max-w-g8. ‘이전’ — ghost on-surface 처음에는, 주요 버튼은 끝에 있습니다. 마지막 단계에서 "주문 완료"».
5. 결론은 오른쪽 열입니다. 좁은(작은) 44rem) 스피커 없음, 메인 버튼의 합계: “다음” · 5,070 RUB».
6. 장바구니: 상품의 왼쪽에 sf-checkbox 상품 이름; 제조업 제품 위 — sf-checkbox 제조사 전체에 적용되는 – “모두 선택”; 부분 선택 — indeterminate. ‘선택 항목 삭제’ — sf-button ghost on-surface icon-start="delete", 선택의 여지가 없음 disabled.
7. 수량 — sf-input-quantity min="1" removable remove-label="장바구니에서 삭제"; 이 사건에 대해 sf-input-quantity-remove 페이지에서 해당 줄을 삭제합니다..
8. 삭제 후 즉시, 다음 SF.notify 초 action «“반환 기능으로, 상품을 원래 위치로 돌려보내는 기능”. -->
<sf-steps aria-label="주문 및 결제" navigation="visited" current="1"
  items='[{"label":"장바구니"},{"label":"배송"},{"label":"결제"},{"label":"확인"}]'></sf-steps>
<sf-input-choice layout="list" label="배송 방법" name="delivery" required items='[
  {"value":"courier","label":"택배 배송","caption":"원하는 시간대에 배송합니다","price":"350 RUB","term":"2~3일"},
  {"value":"pickup","label":"방문 수령","caption":"더 보기 2 000 곳","price":"150 RUB","term":"1~2일","badge":"할인"}]'></sf-input-choice>
<sf-input-date label="배송일" min-date="2026-11-16" max-date="2026-11-30" required></sf-input-date>
<sf-input-country label="전화번호" iso2="kr" required></sf-input-country>
<sf-button id="next" text="다음"></sf-button>
<script type="module">
  const narrow = matchMedia('(width < 44rem)');
  const next = document.querySelector('#next');
  const label = () => next.setAttribute('text', narrow.matches ? '다음 · 5,070 RUB' : '다음');
  narrow.addEventListener('change', label);
  label();
</script>
```

## 사용처

Larena 쇼핑몰과 고객용 장바구니를 제공하는 온라인 상점들.

## 유의 사항

불가한 날들은 `min-date`과 `max-date`를 기준으로 정해지고, 휴일은 `weekend`로 표시됩니다.

## 관련 문서

- [주문 또는 요청 상태](/ko/recipes/progress/order-status/)
- [카드로 옵션 선택](/ko/smart/forms/input-choice/), [날짜](/ko/smart/forms/datepicker/), [전화번호](/ko/smart/forms/country-code/)
- [발걸음](/ko/smart/navigation/steps/)
