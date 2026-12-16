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

주문 목록에는 상태를 나타내는 토널 [배지](/ko/components/feedback/badges/)를 표시합니다. 여덟 가지 주문 단계를 의미에 따라 네 가지 상태 색으로 묶습니다. 사용자 조치가 필요하면 경고, 정상적으로 진행 중이면 정보, 배송이 끝나면 성공, 취소되면 오류 색을 사용합니다. 색상은 보조 수단이므로 단계 이름만 읽어도 상태를 알 수 있어야 합니다. 카탈로그 분류에는 상태 색과 섞이지 않는 정적 팔레트 색을 색조 클래스 `sf-badge--<hue>`로 지정합니다. [팔레트 색상을 적용한 배지](/ko/components/feedback/badges/#팔레트-색상)를 참고하세요.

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
| 주문 목록의 상태, 분류별 고유 색 | [배지](/ko/components/feedback/badges/) | `sf-badge--tonal`와 상태 클래스 조합. 분류에는 색조 클래스 `sf-badge--<hue>` |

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
<!-- SIMAI Framework 레시피 ‘주문 또는 신청 상태’, 릴리스 ui-1ed6b6c9a040.
규칙:
1. 단계는 navigation 없는 sf-steps layout="column". items[].text는 지난 단계의 날짜 또는 ‘<날짜> 예정’.
2. current는 현재 단계의 인덱스. 모든 단계가 끝나면 current는 단계 수와 같음.
3. 지연: items[current].state = 'error', 단계 위에 새 날짜와 이유를 담은 sf-alert status="warning".
4. 취소: 취소된 단계는 state: 'error'이고 text에 이유, 이후 단계는 state: 'skipped'(점선). 단계 위에 sf-alert status="error" ‘<날짜>에 주문 취소됨’과 이유, 결제 금액 처리 방법. 새 상태는 만들지 않음.
5. 조밀한 카드에서는 marker="dot" size="1/2".
6. 기록은 sf-list-timeline: actor, time, title, text 또는 change {label, before, after}. 연속 이벤트에는 collapse.
7. 주문 목록의 상태는 의미에 맞는 상태 클래스를 붙인 sf-badge sf-badge--tonal 배지: 사람의 조치 대기는 warning, 정상 진행은 info, 배송 완료는 success, 취소는 error. 분류는 팔레트 색조 클래스 sf-badge--<hue>(sf-badge--sky, sf-badge--pink). 직접 색상 코드를 넣지 않음. -->
<sf-alert status="error" heading="11월 12일 주문 취소됨"
  supporting-text="‘도자기 주전자’의 재고가 없습니다. 결제 금액은 3일 안에 카드로 환불됩니다."></sf-alert>
<sf-steps layout="column" aria-label="주문 상태" current="1" items='[
  {"label":"주문 접수","text":"11월 12일, 10:14"},
  {"label":"창고에서 포장","text":"취소됨: 재고 없음","state":"error"},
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
