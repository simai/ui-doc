---
title: "지표 카드가 있는 대시보드"
description: "관리자 첫 화면에는 확인이 필요한 항목을 먼저 배치합니다. 이어서 핵심 지표 서너 개를 비교 기준과 함께 카드로 표시하고, 마지막에 최근 활동을 보여 줍니다."
---

# 지표 카드가 있는 대시보드

섹션이나 관리자 화면의 첫 페이지에서 먼저 ‘어디에 문제가 있는가?’, 이어서 ‘현재 상황은 어떤가?’에 답합니다. 상단에는 확인이 필요한 항목만 모읍니다. 모두 정상이면 이 목록을 생략합니다. 그 아래에는 핵심 지표 서너 개와 이전 기간과의 비교를 카드로 표시합니다. 임계값을 넘긴 지표만 색상을 강조합니다. 하단에는 최근 활동을 둡니다.

## 예제

“‘계속’ 버튼을 누르면 문제가 목록에서 사라집니다. ‘복사’와 ‘열기’는 해당 보고서로 연결됩니다. 예를 들어, 일기 항목으로 이동합니다.”

:::example {id="recipes/dashboard/overview" label="매장 리뷰" preview=sandbox log="sf-list-attention-apply" log_console=true log_open=false}
:::

## 언제 사용하나요?

- 하루에 들어와서 모든 것이 괜찮은지 확인하는 곳.
- 관찰하는 숫자는 몇 개 되지 않고, 최대 4개 정도 일 수 있습니다.

사람이 검사가 완료되었음을 확인해야 한다면, 다음 목록 `empty="line"`을 제공하세요: 간단히 말해서, "모든 것이 괜찮습니다"라는 조용한 줄을 보여줄 수 있습니다.

여러 숫자를 기간 동안 비교하는 보고서는 타일이 아닌 표 또는 그래프입니다. 하나의 기록에 대한 정보는 [레코드 상세 화면](/ko/recipes/edit/record-card/) 입니다.

## 상태

데이터가 로딩되는 동안, 타일들은 원래 위치를 유지합니다. 0은 숫자로 표시됩니다 – 비어있는 타일은 손상된 것처럼 보입니다. 특별한 주의가 필요하지 않을 때는, "주의 필요" 블록은 화면을 차지하지 않습니다. 데이터 요약이 로딩되지 않으면, 전체 화면에 하나의 알림만 표시되고, 개별 타일에 오류가 표시되지 않습니다.

:::example {id="recipes/dashboard/states" label="상태" preview=sandbox}
:::

## 모바일

전화 화면에는 두 줄로 타일이 배치되어 있으며, "주의를 요합니다"가 그 위에, 사건들은 그 아래에 표시됩니다. 전체 화면의 예시를 열어 휴대폰의 너비를 선택하세요.

:::example {id="recipes/dashboard/phone" label="전화번호" preview=sandbox}
:::

## 밀도

관리자 화면에서 간결한 레이아웃: `data-sf-density="compact"`은 타일, 숫자 및 이벤트 줄을 단계별로 축소합니다.

:::example {id="recipes/dashboard/density" label="밀도" preview=sandbox}
:::

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 제목 | [페이지 제목](/ko/smart/composite/page-header/) | `heading="개요"` 그리고 그들이 관찰하는 것의 길 |
| 문제 | [확인 필요](/ko/smart/feedback/list-attention/) | 페이지에 그대로 표시, 목록 카드에 표시되지 않음: 빈 목록은 공간을 차지하지 않음; 문제 `status`, `title`, 하나의 `action` |
| 숫자 | [지표 블록](/ko/smart/content/tile-metric/) | `div.sf-tile-metric-grid`에서 열 너비는 `--sf-tile-metric-min-width` (여기서 `var(--sf-f6)`: 네 개의 타일이 두 개씩, 세 개가 아닌, 한 개로 배열됨); `previous`와 `period-text`는 비교; `max`, `warning-at`, `error-at`는 진입구; `href`는 보고서 |
| 이러한 사건들 | [시간 순서](/ko/smart/content/list-timeline/) 및 [카드](/ko/components/content/card/) | `size="1/2"` `density="compact"` `group="none"` |

## 접근성

- 플래그는 자세한 섹션으로 연결됩니다. 제목은 다음과 같습니다: "주문 214건, 지난주 대비 9% 감소".
- 변화의 방향은 단순히 색깔이나 화살표뿐만 아니라 단어에 의해 나타납니다.
- “주의가 필요한 목록” – 이름이 포함된 목록; 줄에 있는 버튼은 동작을 나타냅니다.
- 키보드 경로: "주의 필요" → 키패드 순서대로 → 이벤트.

## 구현 방법

:::example {id="recipes/dashboard/do-dont" label="구현 방법"}
:::

- **색상은 신호로 사용합니다.** 지표가 임계값(`warning-at`, `error-at`)을 넘으면 카드가 색상을 바꿉니다. 모든 값에 초록색 ‘정상’을 붙이면 색상의 의미가 약해집니다.
- **수치에는 비교 기준을 붙입니다.** ‘주문 214건’에 ‘지난주보다 9% 감소’를 추가하면 현재 상황을 해석할 수 있습니다. 부하, 오류, 대기열처럼 증가가 좋지 않은 지표에는 `better="down"`를 사용합니다.
- **문제는 하나의 목록에 모읍니다.** ‘확인 필요’ 목록에 문제를 한 줄씩 쓰고 가장 심각한 항목을 맨 앞에 놓습니다. 화면 위에 여러 색상의 배너를 쌓으면 새 문제가 생길 때마다 화면 전체가 아래로 밀립니다.
- **한 줄에는 카드 네 개까지만 배치합니다.** 그 밖의 지표는 상세 보고서에서 제공합니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework ‘지표 카드가 있는 대시보드’, 버전 ui-1ed6b6c9a040.
규칙:
1. 순서: sf-header-page, sf-list-attention, 지표 카드 행, 최근 활동.
2. sf-list-attention — 페이지에서, 개별 항목이 아닌 곳에서는 그림을 그리지 않습니다. 문제에 대해 status (error, warning, info), title, 하나 action: {label, href} 또는 {label, event}.
3. 지표 카드 — sf-tile-metric (없음) div.sf-tile-metric-grid, 네, 최대 네 개까지.; --sf-tile-metric-min-width: var(--sf-f6), 네, 각 조각이 3개와 1개로 이루어지는 것을 방지하기 위해 previous 및 period-text; 제한 사항에 대해 — max, warning-at, error-at. 작은 키 — better="down". status 수동으로 – 단지 hint 문제에 대해. href — 보고서.
4. 이러한 사건들 — sf-list-timeline size="1/2" density="compact" group="none" (없음) section.sf-card 초 h2 class="m-0 text-1 weight-medium".
5. (단 하나의 것) sf-alert 화면에서, 모든 타일에는 녹색 상태가 없습니다.. -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="개요"></sf-header-page>
    <sf-list-attention label="확인 필요">
      <script type="application/json" data-sf-settings>{"items": [
        {"id": "backup", "status": "error", "title": "백업을 만들지 못했습니다", "text": "오늘, 04:00 · 디스크 공간이 부족합니다", "action": {"label": "백업 열기", "href": "/backups/"}}
      ]}</script>
    </sf-list-attention>
    <div class="sf-tile-metric-grid" style="--sf-tile-metric-min-width: var(--sf-f6)">
      <sf-tile-metric label="방문자" value="12480" previous="11020" format="integer" period-text="지난주 대비" href="/reports/visitors/"></sf-tile-metric>
      <sf-tile-metric label="주문" value="214" previous="236" format="integer" period-text="지난주 대비" href="/reports/orders/"></sf-tile-metric>
      <sf-tile-metric label="매출" value="1284000" previous="1190000" format="currency-RUB" period-text="지난주 대비" href="/reports/revenue/"></sf-tile-metric>
      <sf-tile-metric label="디스크" value="91" max="100" format="integer" unit="GB" warning-at="80" error-at="95" hint="백업 공간이 부족합니다" href="/disk/"></sf-tile-metric>
    </div>
    <section class="sf-card" aria-labelledby="overview-events">
      <h2 id="overview-events" class="m-0 text-1 weight-medium">최근 활동</h2>
      <sf-list-timeline size="1/2" density="compact" group="none" label="최근 활동">
        <script type="application/json" data-sf-settings>{"items": [
          {"id": "e1", "time": "2026-11-10T11:42:00+03:00", "title": "새 주문 1042", "text": "3,490 RUB"}
        ]}</script>
      </sf-list-timeline>
    </section>
  </div>
</div>
```

## 관련 문서

- [레코드 상세 화면](/ko/recipes/edit/record-card/)
- [알림 목록](/ko/recipes/notify/notifications/) 사람을 대상으로 하는 사건
