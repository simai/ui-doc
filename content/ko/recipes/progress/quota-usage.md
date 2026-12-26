---
title: "요금제 잔여 용량"
description: "요금제 한도의 사용량과 잔여량을 표시하고 한도에 가까워지면 취할 수 있는 조치를 안내합니다."
---

# 요금제 잔여 용량

요금제에는 사이트 5개, 저장 공간 10GB, 사용자 20명처럼 한도가 있습니다. 현재 사용량과 남은 양을 보여 주고 한도에 가까워지기 전에 다음 행동을 안내하세요. 사용 비율은 시간이 흐르면 완료되는 작업이 아니므로 막대에 측정값을 나타내는 역할(`meter`)을 사용합니다.

## 예제

““자리 예약” 슬라이더를 조정하세요. 80%의 지표와 숫자는 경고로 표시되고, 95%는 오류로 표시되며, 카드 아래의 줄에는 남은 수를 나타냅니다. 코드는 JavaScript 탭에서 확인할 수 있습니다.”

:::example {id="recipes/quota-usage/overview" label="비즈니스 요금제" preview=sandbox}
:::

## 언제 사용하나요?

| 상황 | 권장 구성 |
|:---|:---|
| 가격 또는 저장소 페이지의 한계 비율 | 카드: `sf-progress-bar meter text-position="top"`, 라인 아래의 단위 |
| 설정 줄의 일부, 사용자의 메뉴 내, 목록의 끝 또는 표의 셀에 위치 | 스트리트 : `sf-progress-bar meter inline` |
| ‘5개 사이트 중 3개’에 해당되는 글 1건 | 진행 막대를 사용하되 ‘5개 중 3개’처럼 수치도 옆에 표시합니다 |
| 경계가 없음 | 단지 숫자: "12 사이트 · 제한 없음" |
| 일자리가 늘어날 때까지 일자리가 늘어날 때까지 | [장시간 작업](/ko/recipes/progress/long-job/) |
| 평가: “5명 중 4명” | [분할을 가진 계단](/ko/components/feedback/progress-scale/)끈이 아닌 |

## 단일 줄

설정 메뉴의 개인 설정 항목과 표에서 ‘도’ 항목은 줄 끝에 위치합니다 (`inline`): 이 도의 너비는 64이고 두께는 4이며, 앞에는 “72 %”가 표시됩니다. 이 도의 너비는 공간을 차지하지 않으므로, 줄이 일정한 열로 표시됩니다. 현관의 색상은 도와 숫자를 모두 사용합니다. 이름과 단위는 줄의 시작 부분에 위치하며, 공간이 부족할 경우 이름 대신 줄을 사용합니다.

:::example {id="recipes/quota-usage/rows" label="설정 라인, 사람 메뉴, 사이트 테이블" preview=sandbox}
:::

## 문구 작성

| 어디서 | 권장 구성 | 그렇지 않아요. |
|:---|:---|:---|
| %의 | 72% - 끊임없는 격차 | «72%» |
| 단위 | "7.4 10GB 중", "5 중 3" - 바 또는 라인 아래 | ‘74 %’에 불과하다 |
| 가까운 곳에 | 얼마나 남았는지 : “1.4GB 무료” | “제한이 거의 넘어가고 있다” |
| 한계 | 다음과 같은 기능이 작동하지 않을 것입니다: "공간이 없습니다: 새로운 파일이 저장되지 않습니다." | ‘수수료의 실수’ |
| 버튼 | ‘변경’ ‘변경’ ‘변경’ | “구매” 그리고 “더 자세히” |

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 카드에 있는 부분 | [진보의 흐름](/ko/smart/feedback/progress-bar/) | `meter`, `text-position="top"`, `label`, `value-text` 단위와 함께 |
| 라인의 비율 | [진보의 흐름](/ko/smart/feedback/progress-bar/) | `meter`, `inline`; 도로의 폭 - `--sf-progress-bar-track-size` |
| 임계값 | [진보의 흐름](/ko/smart/feedback/progress-bar/) | `warning-at="80"`, `error-at="95"` |
| 메뉴 스트리트 | [목록의 요소](/ko/smart/content/list-item/) | 슬롯에 있는 끈 `trailing` |
| 표 | [표](/ko/utilities/tables/) | 클래스 `table` |
| 타이퍼 버튼 | [버튼](/ko/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"` `size="1/2"` |

## 접근성

- `meter`는 "계산자"의 역할을한다 : 그것은 작업의 과정이 아닌 한계의 비율입니다.
- `value-text`에 “74%, 10GB 중 7.4GB”처럼 작성하면 스크린 리더가 백분율과 단위를 모두 읽습니다. `label`는 진행 표시줄의 이름입니다. 표에서는 사이트와 열 이름을 사용합니다.
- 시각적인 요소뿐만 아니라, 숫자가 항상 표시됩니다. "1.4GB 자유" 또는 "공간 없음"과 같은 문구가 표시됩니다.
- 이 부분에 초점이 없습니다. 각 변경 시 비율이 명시되지 않습니다.

## 구현 방법

- **백분율 옆에 실제 단위를 표시합니다.** ‘74%’만 쓰지 말고 ‘10GB 중 7.4GB 사용’을 함께 보여 주세요.
- **페이지는 임계값을 정하고 막대는 색상을 결정합니다.** 색을 직접 지정하지 마세요. `warning-at`와 `error-at`를 통해 사용 비율에 맞는 상태 색상을 적용합니다.
- **한도가 없으면 막대도 생략합니다.** 무제한 요금제에 0% 막대를 표시하면 실제 사용량을 잘못 전달합니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework ‘요금제 잔여 용량’.
규칙:
1. 국경의 비율 — sf-progress-bar meter (역할 meter, 아니요 progressbar); value — %의, label — 이름, value-text — «74 %, 7,4 / 10 GB».
2. 임계값 — warning-at="80" error-at="95"; 색깔을 묻지 않는다..
3. 카드 — text-position="top", 끈 아래의 단위: «7,4 / 10 GB · 사용 가능 2,6 GB».
4. 설정 행, 사용자 메뉴 (sf-list-item slot="trailing"), 테이블 세포 — inline: 길이 64 × 4, 그녀 앞에 있는 숫자; text-position 필요하지 않음.
5. 숫자 없음, 숫자 없음, 숫자 없음. -->
<sf-progress-bar meter text-position="top" value="74" warning-at="80" error-at="95" label="공간" value-text="74 %, 7,4 / 10 GB"></sf-progress-bar>
<div class="flex items-cross-center gap-2">
  <div class="flex flex-col flex-1 min-w-0"><span>공간</span><span class="text-1/2 color-on-surface-variant">7,4 / 10 GB</span></div>
  <sf-progress-bar inline meter value="74" warning-at="80" error-at="95" label="공간" value-text="74 %, 7,4 / 10 GB"></sf-progress-bar>
</div>
```

## 관련 문서

- [진보의 흐름](/ko/smart/feedback/progress-bar/) 모든 종류의 끈.
- [장시간 작업](/ko/recipes/progress/long-job/) 그 자체로 성장하는 부분이 있다.
