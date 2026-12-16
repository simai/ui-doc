---
title: "주문 또는 요청 상태"
description: "주문이나 신청이 어디까지 진행되었는지, 이전 단계와 다음 예정 단계는 무엇인지 이력과 함께 보여 줍니다."
---

# 주문 또는 요청 상태

구매자가 주문을 열거나 직원이 신청을 확인하면 현재 단계, 이전 단계의 시각, 다음 예정 시점, 지연 또는 취소 사유를 바로 파악할 수 있어야 합니다. 아래에는 누가 무엇을 바꿨는지 이력으로 표시합니다. 단계는 선택 버튼이 아니라 처리 현황이므로 클릭할 수 있게 만들지 않습니다.

## 예제

서버에서 반환할 주문 상태를 선택해 보세요. 지연되거나 취소되면 상단에 사유가 표시됩니다. 취소된 단계는 오류로, 이후 단계는 점선으로 표시됩니다.

:::example {id="recipes/order-status/overview" label="주문 № 48 215" preview=sandbox log="sf-list-timeline-navigate sf-list-timeline-expand" log_console=true log_open=false}
:::

## 언제 사용하나요?

| 상황 | 권장 구성 |
|:---|:---|
| 3~6개 단계가 정해진 순서대로 진행되고 사용자는 다음 단계를 기다릴 때 | 이 레시피 |
| 완료일과 다음 단계의 예정일이 중요할 때 | 이 레시피를 사용하고 각 단계 아래에 날짜를 표시합니다. |
| 사용자가 직접 각 단계를 진행할 때 | [주문 및 결제](/ko/recipes/edit/checkout/) 또는 단계별 마법사 |
| 서버에서 작업을 처리하고 진행률을 알 수 있을 때 | [장시간 작업](/ko/smart/feedback/progress-run/) |
| 정해진 단계 없이 이벤트만 있을 때 | [이벤트 타임라인](/ko/smart/content/list-timeline/) 하나로 충분합니다. |

## 변형

### 취소된 주문

완료된 단계는 그대로 둡니다. 취소된 단계에 오류 표시를 붙이고 그 아래에 취소 사유를 적습니다. 이후 단계는 진행되지 않으므로 점선으로 표시합니다. 상단 알림에는 취소 사유와 후속 조치를 안내합니다.

:::example {id="recipes/order-status/variants" label="취소된 주문" preview=sandbox}
:::

### 공간이 좁은 신청 상세 카드

신청 상세 카드에서 상태가 여러 항목 중 하나라면 각 단계를 작은 점으로 표시합니다.

:::example {id="recipes/order-status/variants-2" label="휴가 신청" preview=sandbox}
:::

### 주문 목록의 상태 표시

주문 목록에는 상태를 나타내는 [배지](/ko/components/feedback/badges/)를 표시합니다. 여덟 가지 주문 단계를 의미에 따라 네 가지 상태 색으로 묶습니다. 사용자 조치가 필요하면 경고, 정상적으로 진행 중이면 정보, 배송이 끝나면 성공, 취소되면 오류 색을 사용합니다. 색상은 보조 수단이므로 단계 이름만 읽어도 상태를 알 수 있어야 합니다. 카탈로그 분류에는 상태 색과 구분되는 고정 팔레트 색을 사용합니다. `--sf-badge-background-color`로 색을 지정하는 방법은 [팔레트 색상을 적용한 배지](/ko/components/feedback/badges/#팔레트-색상)를 참고하세요.

| 단계 | 색상 |
|:---|:---|
| 결제 대기, 반품 | `warning` |
| 결제 완료, 상품 준비 중, 배송사 인계, 배송 중 | `info` |
| 배송 완료 | `success` |
| 취소됨 | `error` |

:::example {id="recipes/order-status/list-badges" label="주문 목록"}
:::

## 상태

:::example {id="recipes/order-status/states" label="상태" preview=sandbox}
:::

## 모바일

모바일에서도 단계는 세로로 나열하고 그 아래에 이력을 표시합니다. 예시를 전체 화면으로 열고 휴대전화 너비를 선택해 보세요.

:::example {id="recipes/order-status/phone" label="전화번호" preview=sandbox}
:::

## 밀도

관리자용 주문 카드는 좁은 간격으로 표시합니다. 화면의 루트 요소에 `data-sf-density="compact"`를 적용하면 단계 표시와 다른 요소의 크기가 함께 줄어듭니다.

:::example {id="recipes/order-status/density" label="밀도" preview=sandbox}
:::

## 문구 작성

| 공간 | 권장 구성 | 그렇지 않아요. |
|:---|:---|:---|
| 단계 | “배달 서비스에 전달” | ‘스파이프드’, ‘세트 3’ |
| 완료 일시 | “11월 12일, 15:40” | «12.11.2026 15:40:07» |
| 예정 일시 | 11월 15일 기다리고 있습니다.” | «ETA 15.11» |
| 지연 | “배송이 11월 17일로 연기되었습니다. 배송사 물류센터가 포화 상태입니다.” | “일단 지연 가능” |
| 취소 | “11월 12일에 주문을 취소했습니다.” · “카드 환불은 3일 이내에 처리됩니다.” | 주문 취소 » |

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 단계를 세로로 나열하고 각 단계 아래에 날짜 표시 | [발걸음](/ko/smart/navigation/steps/) | `layout="column"`, `items[].text`. 예정일은 ‘… 예정’으로 표시 |
| 완료, 현재, 예정, 오류, 건너뜀 | [발걸음](/ko/smart/navigation/steps/) | `current`, `items[].state`: `error`, `skipped` |
| 단계 표시에는 클릭 동작이 없음 | [발걸음](/ko/smart/navigation/steps/) | `navigation` 생략 |
| 공간이 좁은 카드에서는 단계를 점으로 표시 | [발걸음](/ko/smart/navigation/steps/) | `marker="dot"`, `size="1/2"` |
| 변경 이력에는 담당자, 변경 내용, 시각과 변경 전후 값을 표시하고 긴 연속 기록은 접어 둠 | [이벤트 타임라인](/ko/smart/content/list-timeline/) | `items[].actor`, `change`, `collapse` |
| 단계 목록 위에 지연 또는 취소 알림 표시 | [알림](/ko/smart/feedback/alert/) | `status="warning"` 또는 `"error"`를 사용하고 `supporting-text`에 사유 표시 |
| 주문 목록에는 상태 색을, 상품 분류에는 별도 색을 적용 | [배지](/ko/components/feedback/badges/) | `sf-badge--tonal`와 상태 클래스 조합. 분류에는 `--sf-badge-background-color: var(--sf-<망가진>-50--alfa-24)` 적용 |

## 접근성

- 단계는 ‘주문 상태’라는 이름의 순서 있는 목록으로 제공합니다. 현재 단계를 명시하고 각 단계에 ‘완료’, ‘현재’, ‘예정’, ‘오류’, ‘건너뜀’ 중 해당하는 상태를 텍스트로 표시합니다.
- 단계 표시는 클릭할 수 없으며 Tab 키로 이동하는 대상에서도 제외합니다.
- 변경 이력에는 이름이 있는 목록을 사용합니다. 스크린 리더는 각 기록의 날짜와 시각을 모두 읽을 수 있어야 합니다.
- 지연 또는 취소 알림은 포커스를 가져가지 않습니다. 단계 목록보다 먼저 읽을 수 있도록 그 위에 둡니다.

## 구현 방법

- **취소 사유를 작은 설명에 숨기지 않습니다.** 상단 알림에 사유와 환불 절차를 표시하고 취소한 단계는 오류 상태로 나타냅니다.
- **취소된 주문의 이후 단계는 점선으로 표시합니다.** 비어 있는 단계는 나중에 진행될 것처럼 보일 수 있습니다.
- **진행 단계는 버튼이 아닙니다.** 단계는 현재 처리 상태를 보여 주며 주문에 대한 동작은 상세 화면의 별도 버튼으로 제공합니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework ‘주문 또는 신청 상태’, 버전 ui-1ed6b6c9a040.
규칙:
1. 단계 — sf-steps layout="column" 없이는 navigation; items[].text — 날짜가 지나거나 ‘예상’이 <날짜>».
2. current — 현재의 인덱스; 모든 통과 — current 단계의 숫자.
3. 지연: items[current].state = 'error', 단계 위에 sf-alert status="warning" 새로운 날짜와 이유.
4. 취소: 취소 단계 state: 'error' 이유로 text, 다음과 같이 state: 'skipped' (단계 : 단계 위 sf-alert status="error" ‘주문 취소됨 <날짜>» 이유와 돈과 관련된 내용, 그리고 그 결과에 대해 설명합니다. 하지만 새로운 상태는 추가하지 않습니다..
5. 얇은 카드에 — marker="dot" size="1/2".
6. 기록 — sf-list-timeline: actor, time, title, text 또는 change {label, before, after}; collapse 시리즈에 대하여.
7. 주문 목록 상태 - 베이지 sf-badge sf-badge--tonal 인생의 의미를 바라보며, 인간은 — warning, 그들의 길을 따라 — info, 배송 완료 — success, 취소 — error. 색상 - 색상 - 색상 - 색상 - 색상 - 색상 - 색상 - 색상 - 색상 - 색상 - 색상 - 색상 - 색상 - 색상 - 색상 - 색상 - 색상: --sf-badge-background-color: var(--sf-<망가진>-50--alfa-24); --sf-badge-color: var(--sf-on-surface); 색상 코드를 입력하지 마십시오.. -->
<sf-alert status="error" heading="주문 취소됨 12 11월"
  supporting-text="도자기 주전자가 품절되었습니다. 카드 결제 금액은 다음 기간 내 환불됩니다 3 일."></sf-alert>
<sf-steps layout="column" aria-label="주문 상태" current="1" items='[
  {"label":"주문 접수","text":"12 11월, 10:14"},
  {"label":"포장 완료","text":"재고 부족으로 취소","state":"error"},
  {"label":"배송사에 인계","state":"skipped"},
  {"label":"수령 완료","state":"skipped"}]'></sf-steps>
<sf-list-timeline id="history" label="주문 기록" collapse="3"></sf-list-timeline>
<script type="module">
  const answer = await fetch('/api/orders/48215/history').then((response) => response.json());
  document.querySelector('#history').items = answer.items; // {id, icon, actor, time, title, text | change}
</script>
```

## 사용처

- 라레나 상점 주문 카드 – 고객과 담당자를 위한 것.
- 포털에 대한 신청 - 휴가, 휴가, 구매.

## 관련 문서

- [주문 및 결제](/ko/recipes/edit/checkout/)
- [발걸음](/ko/smart/navigation/steps/), [이벤트 타임라인](/ko/smart/content/list-timeline/)
- [메시지 형식 선택](/ko/recipes/notify/which-message/)
