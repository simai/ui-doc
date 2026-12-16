---
title: "보고서 기간"
description: "보고서의 시작일과 종료일을 하나의 필드에서 선택합니다. 자주 조회하는 기간은 빠른 선택 옵션으로 제공합니다."
---

# 보고서 기간

‘최근 7일’, ‘지난달’ 또는 직접 지정한 날짜로 보고서 기간을 선택합니다. 기간은 빠른 선택 옵션이 있는 ‘시작일–종료일’ 필드 하나로 받습니다. 호텔의 체크인과 체크아웃처럼 서로 다른 결정을 내려야 할 때는 필드 두 개를 사용합니다.

## 예제

라레나 관리자 페이지의 매장 주문 보고서입니다. "기간" 필드를 열고, 빠른 옵션을 선택하거나 달력을 사용하여 두 날짜를 선택하면 보고서의 숫자들이 다시 계산됩니다. "일별", "주별", "월별"은 보고서의 간격을 변경합니다.

:::example {id="recipes/report-period/overview" label="주문 보고서" preview=sandbox log="sf-input-date-change change" log_console=true log_open=false}
:::

## 언제 사용하나요?

| 상황 | 권장 구성 |
|:---|:---|
| 보고서, 로그, 목록 필터 (날짜 기준) | 단 한 번의 레시피, 빠른 옵션으로 |
| 예약: 투숙 및 출전은 게스트의 다른 선택입니다. | 두 개의 캠핑 장소를 예약했습니다. 출발은 도착 전에 해야 합니다. “3박” 캠핑 |
| 하나의 날 | [날짜 선택](/ko/smart/forms/datepicker/) 없음 `range` |
| 한 달 또는 한 해 | `context="month"` 또는 `context="year"` |

빠른 보고 옵션: “오늘”, “어제”, “7일”, “30일”, “이번 달”, “지난 달”. 기본 설정은 7일입니다. “이번 주”는 보고에 포함되지 않습니다: 월요일에는 거의 비어 있습니다.

## 변형

### 입장 및 출전

이 일정의 출발 및 도착 날짜를 선택하면, 다음 날의 날짜보다 더 빨리 선택할 수 없고, 밤의 수를 표시하게 됩니다.

:::example {id="recipes/report-period/variants" label="호텔 객실 예약" preview=sandbox log="sf-input-date-change" log_console=true log_open=false}
:::

## 상태

:::example {id="recipes/report-period/states" label="상태" preview=sandbox}
:::

## 모바일

처음 예시를 휴대폰 너비로 열고 필드를 터치하세요. 기간은 아래의 슬라이드에서 선택합니다: 주간 날짜가 고정되어 있고, 월 단위로 표시되며, 아래에는 선택된 기간과 "확인"이 표시됩니다.

## 밀도

관리자 시스템의 보고는 간결하며, 예약 사이트는 일반적인 해상도에서 제공됩니다.

:::example {id="recipes/report-period/density" label="기본형과 컴팩트형" preview=sandbox}
:::

## 문구 작성

- 필드 레이블은 “기간”, 예약 시에는 “체류”와 “출발” 및 “도착”으로 표시됩니다.
- 빠른 옵션은 간단히 말해서 “7일”, “30일”과 같이, “최근 7일”이 아닌 것들입니다.
- 오류는 한계와 앞으로 어떻게 진행할지에 대한 정보를 제공합니다: “1년 이내: 2년 동안의 보고는 ‘요약’ 섹션에 있습니다.”
- 비어 있습니다. 선택할 기간을 더 길게 선택하거나 “지난달”을 선택하세요.
- 예약된 지역 아래에는 "3박"이라고 표시되어 있습니다.

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 기간 | [날짜 선택](/ko/smart/forms/datepicker/) | `range`; `start-value`, `end-value`붉은 언어의 마스크를 입고, 주말에 빨간색 |
| 공휴일과 대체 근무일 | [날짜 선택](/ko/smart/forms/datepicker/) | `holidays` — 사이트의 특별한 날 `{date, kind, name?}`: `holiday`와 `day-off`는 휴일 색, `working-day`는 평일 색이며 각각 숫자 아래 점과 그리드 아래 이름을 표시. Framework는 국가별 달력을 제공하지 않음 |
| 빠른 옵션 | [날짜 선택](/ko/smart/forms/datepicker/) | `presets` 속성에는 ‘7일’, ‘30일’처럼 짧은 이름을 가진 `{id, label, relative}` 항목을 넣습니다. `preset="last-7-days"` |
| 보고서 집계 단위 | [세그먼트 스위치](/ko/smart/actions/segmented/) | “매일,” “매주,” “매달”; 그와 같은 높이로 |
| 한계 | [날짜 선택](/ko/smart/forms/datepicker/) | `max-date` - 오늘; `invalid` 및 `error-message` 너무 긴 기간 |
| 보고서의 숫자 | [숫자를 표시하는 지표 카드](/ko/smart/content/tile-metric/) | `label`, `value`; 이들은 `aria-live`을 통해 공지됩니다. |
| 입장 및 출전 | [날짜 선택](/ko/smart/forms/datepicker/) | 두 개의 밭; 숙소 선택은 `min-date` 숙소 선택 |

## 접근성

키보드 탐색 순서:

1. 탭 입력 필드: 날짜는 키보드에서 언어 형식을 사용하여 입력합니다 (“08.11.2026 – 14.11.2026”). Alt + ↓ 또는 날짜 선택 버튼을 클릭하면 창이 나타납니다.
2. 창에 표시되는 것은 먼저 빠른 옵션, 그 다음 날짜 목록입니다. 화살표는 날짜를 기준으로 이동하며, PageUp과 PageDown은 월 단위로 이동하고, Enter 키는 처음으로 이동하며, 두 번째 Enter 키는 끝으로 이동합니다. Esc 키는 창을 닫고 입력 필드로 포커스를 되돌립니다.
3. 새로운 데이터가 보고서에서 자동으로 나타나고, 오류는 필드의 설명으로 표시됩니다.

| 요소 | 화면 낭독기로 듣는 내용 | 출처 |
|:---|:---|:---|
| 들판 | 2026년 11월 8일부터 14일까지의 기간 | `label`, 의미 |
| 일정의 하루 | 토요일, 11월 15일, 휴일 | 날짜 선택 |
| 다시 계산하는 동안 | 주문: 217 | 지역 `aria-live="polite"` |
| 밤의 수 | "3 밤" | `role="status"` |

## 구현 방법

:::example {id="recipes/report-period/do-dont" label="구현 방법" preview=sandbox}
:::

- **보고서 기간은 필드 하나로 받습니다.** 호텔 체크인과 체크아웃처럼 날짜를 별개로 결정할 때만 두 필드를 사용합니다.
- **보고서의 마지막 날짜는 오늘입니다.** `max-date`를 오늘로 설정하세요. 데이터가 없는 미래 날짜까지 열어 두면 혼동을 줍니다.
- **읽기 전용이면 달력을 열지 않습니다.** 바꿀 수 없는 날짜에는 선택 창이 필요하지 않습니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework «“보고서 발표를 위한 기간”, 1회 ui-1ed6b6c9a040.
규칙:
1. 입력 필드 하나로 보고서 기간 선택 sf-input-date range 초 label="기간"; 키보드 입력으로 언어 마스크에 따른 입력 (locale).
2. 빠른 보고서 옵션 – 속성 presets: 오늘, 어제, 7일, 30일, 이번 달, 지난 달 ({id, label, relative}); 기본적으로 preset="last-7-days". ‘이번 주에는 하지 마세요..
3. max-date — 오늘; 이 기간은 한 해보다 길다 — invalid 및 error-message 어디로 가야 할지.
4. 보고서 집계 단위 — sf-segmented ‘일별 / 주별 / 월별로.
5. 보고서의 숫자 관련 aria-live="polite"; 다시 계산 중에는 같은 크기의 스켈레톤을 표시합니다. 빈 상태: — sf-empty-state kind="nothing-found".
6. 예약 기간은 필드 두 개로 입력 sf-input-date «“도착”과 “출발”; 출발을 선택하는 것은 min-date 다음 날 출출; 들판 아래 – 밤의 수.
7. 관리자 화면의 좁은 행 간격 — data-sf-density="compact". -->
<div data-sf-density="compact">
  <sf-input-date range label="기간" presets="today,yesterday,last-7-days,last-30-days,this-month,last-month" preset="last-7-days" locale="ko"></sf-input-date>
  <sf-segmented aria-label="보고서 집계 단위" value="day" items="day::일별|week::주별|month::월별"></sf-segmented>
  <div aria-live="polite">
    <sf-tile-metric label="주문" value="217"></sf-tile-metric>
    <sf-tile-metric label="매출" value="950460" unit="₽"></sf-tile-metric>
  </div>
</div>
<script>
  document.querySelector('sf-input-date[range]').presets = [
    {id: 'today', label: '오늘', relative: 'today'}, {id: 'yesterday', label: '어제', relative: 'yesterday'},
    {id: 'last-7-days', label: '7일', relative: 'last-7-days'}, {id: 'last-30-days', label: '30일', relative: 'last-30-days'},
    {id: 'this-month', label: '이번 달', relative: 'this-month'}, {id: 'last-month', label: '지난달', relative: 'last-month'}];
</script>
```

## 사용처

| 제품 | 화면 |
|:---|:---|
| Larena 관리자 화면 | 주문 보고서, 작업 로그, 날짜별 목록 필터 |
| 라레나와 비트릭스 호텔 웹사이트 | 예약: 입실 및 출실 |
| SIMAI Pro | 저장된 기록 및 데이터 (특정 기간) |

## 유의 사항

달력은 기본적으로 토요일과 일요일을 주말로 표시합니다. 다른 요일을 지정하려면 `weekend`를 사용합니다.

## 관련 문서

- [날짜 선택](/ko/smart/forms/datepicker/) — 필드 및 달력의 모든 설정
- [세그먼트 스위치](/ko/smart/actions/segmented/) - 보고서의 단계
- [개요](/ko/recipes/notify/dashboard/) — 보고서의 숫자 위치
