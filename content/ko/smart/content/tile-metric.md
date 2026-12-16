---
title: "지표 타일"
description: "대시보드의 주요 수치 하나를 표시합니다. 레이블, 값, 기간별 변화, 한도 게이지, 상태와 짧은 설명을 담습니다."
---

# 지표 타일

:badge[sf-tile-metric]{variant=outline scheme=on-surface size=1/2} :badge[1.6.4]{variant=outline scheme=on-surface size=1/2}

지표 타일은 관리자 대시보드나 요약 페이지에서 중요한 수치 하나를 보여 줍니다. 서버 부하, 디스크 할당량 사용량, 지난주 대비 방문자 수, 대기열 길이, 라이선스 좌석 수 등이 그 예입니다. 타일에는 레이블과 단위가 있는 값, 기간별 변화, 한도 게이지, 상태 및 짧은 설명을 표시할 수 있습니다.

한 레코드의 여러 수치를 표시할 때는 타일을 나란히 놓기보다 [목록으로 표시하기](/ko/smart/content/list/) 또는 표를 사용하세요.

## 예제

:::example {id="smart-components/tile-metric/overview" label="지표 타일" preview=sandbox}
:::

## 마크업

타일의 데이터는 모두 속성으로 전달합니다. `value`에 수치를, `format`에 표시 형식을 지정하세요.

```html
<sf-tile-metric label="디스크" value="45.3" max="100" format="unit-gigabyte"
  warning-at="80" error-at="95"></sf-tile-metric>
```

여러 타일을 배치하려면 `sf-tile-metric-grid` 클래스가 있는 컨테이너 안에 넣으세요. 열의 최소 너비는 `--sf-tile-metric-min-width`(14rem)이며 휴대전화에서는 한 열로 표시합니다.

```html
<div class="sf-tile-metric-grid">
  <sf-tile-metric label="방문자" value="12480" previous="11020"
    format="integer" period-text="지난주 대비"></sf-tile-metric>
  <sf-tile-metric label="디스크" value="45.3" max="100"
    format="unit-gigabyte"></sf-tile-metric>
</div>
```

`format`은 페이지 언어로 값을 표시합니다. 지원하는 형식은 `number`, `integer`, `decimal-2`, `percent`(0~1 사이의 비율), `compact`(예: ‘120만’), `currency-RUB`, `unit-gigabyte`입니다. 다른 단위는 ‘요청/초’, ‘사이트’처럼 `unit`에 직접 지정하세요. 표시할 문자열을 페이지에서 만든 경우 `value-text`으로 전달하고 변화량과 게이지를 계산할 수 있도록 `value`에는 수치를 유지하세요.

## 변형

### 기간별 변화

`previous`, `delta`, `delta-format`, `period-text`, `better` • 기본값 `percent` 및 `up` • [참조 문서](#속성)

`previous`은 이전 기간의 값입니다. 타일이 변화를 계산하여 화살표와 ‘증가’, ‘감소’, ‘변화 없음’이라는 문구로 표시합니다. 이미 계산한 변화량은 `delta`로 전달하세요. `delta-format`은 변화를 백분율(`percent`), 차이(`absolute`) 또는 두 가지 모두(`both`)로 표시합니다. `period-text`에는 비교 대상을 적습니다.

변화의 색은 부호가 아니라 의미에 따라 정합니다. `better="up"`은 증가가 긍정적인 경우(방문자), `better="down"`는 증가가 부정적인 경우(부하, 오류, 대기열), `better="none"`은 중립인 경우입니다.

:::example {id="smart-components/tile-metric/change" label="기간별 변화" preview=sandbox}
:::

### 한도

`max`, `limit-text`, `warning-at`, `error-at` • [참조 문서](#속성)

`max`을 지정하면 디스크, 할당량, 라이선스 좌석 등의 값을 ‘100GB 중 45GB’처럼 표시하고 아래에 게이지를 그립니다. `limit-text`로 게이지 아래의 문구를 바꿀 수 있습니다. `warning-at` 및 `error-at`는 `max`에 대한 백분율 임계값입니다. 해당 수준에 도달하면 게이지와 타일이 경고 또는 오류 상태가 됩니다. 페이지가 임계값을 지정하고 타일은 비교만 수행합니다.

:::example {id="smart-components/tile-metric/limit" label="한도" preview=sandbox}
:::

### 상태와 설명

`status`, `hint` • 기본값 `neutral` • [참조 문서](#속성)

`status`은 페이지가 수치를 어떻게 평가하는지 나타냅니다. 값은 `success`, `info`, `warning`, `error` 또는 `neutral`입니다. 설명 `hint` 앞에 상태 아이콘이 표시됩니다. 임계값이 있을 때는 `status`과 도달한 임계값 중 더 심각한 상태를 사용합니다.

:::example {id="smart-components/tile-metric/status" label="상태와 설명" preview=sandbox}
:::

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`size`은 크기 단계입니다. 좁은 행에는 `1/2`, 기본은 `1`, 페이지의 주요 지표에는 `2`를 사용합니다. 레이블과 값 아래의 행은 한 단계 작게, 값은 두 단계 크게 표시합니다.

:::example {id="smart-components/tile-metric/sizes" label="크기 단계 1/2, 1 및 2" preview=sandbox}
:::

### 링크 또는 버튼

`href`, `openable` • [참조 문서](#속성)

`href`은 전체 타일을 링크 하나로 만들고 `openable`는 `sf-tile-metric-open`을 보내는 버튼 하나로 만듭니다. 타일 안에는 다른 링크나 버튼을 넣지 않습니다.

:::example {id="smart-components/tile-metric/target" label="링크 타일" preview=sandbox log_console=true log_open=false}
:::

### 차트

`chart` 슬롯

`chart` 슬롯은 수치 아래에 작은 차트를 놓을 공간입니다. 예를 들어 차트 패키지의 `sf-chart-sparkline`을 넣을 수 있습니다. 타일은 원본 요소를 그대로 옮기므로 나중에도 페이지가 해당 요소에 데이터를 전달할 수 있습니다.

```html
<sf-tile-metric label="요청" value="320" format="integer">
  <sf-chart-sparkline slot="chart"></sf-chart-sparkline>
</sf-tile-metric>
```

이 예제는 차트 위치에 간단한 SVG 선을 표시합니다.

:::example {id="smart-components/tile-metric/chart" label="차트가 있는 타일" preview=sandbox}
:::

## 상태

`loading`은 값을 불러오는 중임을 나타냅니다. 레이블은 보이고 값, 변화, 게이지 자리에는 스켈레톤 막대를 그려 데이터가 도착해도 타일이 움직이지 않습니다. `value`가 없으면 ‘—’를 표시합니다.

:::example {id="smart-components/tile-metric/states" label="로딩 및 값 없음" preview=sandbox}
:::

## 접근성

- 일반 타일은 `label`에서 이름을 가져오는 그룹입니다. 이름이 없으면 러시아어 페이지에서는 ‘지표’에 해당하는 러시아어 이름을, 그 밖의 페이지에서는 ‘Metric’을 사용합니다.
- 링크 타일과 버튼 타일은 `Tab` 탐색에서 각각 한 번만 멈춥니다. `Enter`는 링크를 열며 `Enter` 또는 `스페이스`는 버튼을 누릅니다. 포커스 테두리는 타일 전체를 둘러쌉니다.
- 변화는 화살표와 색상 외에 단어로도 표시합니다. 한도는 ‘100GB 중 45GB’와 같은 값이 있는 게이지로 읽힙니다.
- 로딩 중이면 타일은 처리 중 상태를 알립니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `label` | 문자열 | 비어 있음 | — | ‘디스크’, ‘스왑’, ‘방문자’처럼 수치를 짧게 설명합니다. 스크린 리더도 이 이름을 읽으며 비어 있으면 기본 이름 ‘지표’를 사용합니다. |
| `value` | 숫자 | — | — | 수치입니다. 생략하면 ‘—’가 표시됩니다. |
| `value-text` | 문자열 | 비어 있음 | — | 숫자의 기본 형식 대신 페이지가 작성한 ‘83%’, ‘120만’과 같은 문자열을 표시합니다. 변화와 게이지는 여전히 `value`으로 계산합니다. |
| `format` | 문자열 | `number` | — | 값, 변화량, 한도를 페이지 언어로 표시하는 형식입니다(`SF.format.number`의 이름 사용). `number`, `integer`, `decimal-<n>`, `percent`(0~1 비율), `compact`, `currency-<CODE>`, `unit-<단위 Intl>`(`unit-gigabyte`, `unit-percent`)을 지원합니다. 형식과 정밀도 사이는 공백으로 구분합니다. 금액은 기본적으로 정수 단위로 표시합니다(`currency-RUB`: ‘1,111,111 RUB’). 소수 단위는 `decimal-2`(`currency-RUB decimal-2`)로, ‘110만 RUB’처럼 축약하려면 `compact`(`currency-RUB compact`)로 지정합니다. 좁은 타일에는 `1/2`을 사용합니다(C168 (2)). |
| `unit` | 문자열 | 비어 있음 | — | `format`에서 지원하지 않는 단위를 값 뒤에 표시합니다. 예를 들어 ‘요청/초’나 ‘사이트’입니다. 값과 같은 줄에 작은 글자로 표시됩니다. |
| `previous` | 숫자 | — | — | 이전 기간의 값입니다. `delta`이 없으면 이 값을 기준으로 변화량을 계산합니다. |
| `delta` | 숫자 | — | — | 페이지에서 미리 계산한 변화량입니다. `previous`보다 우선합니다. |
| `delta-format` | 문자열 | `percent` | `percent`, `absolute`, `both` | `percent`는 이전 값 대비 백분율, `absolute`는 차이, `both`는 둘 다 표시합니다. 이전 값이 없으면 차이로 표시합니다. |
| `period-text` | 문자열 | 비어 있음 | — | 변화량 뒤에 표시할 비교 기준입니다. 예를 들어 ‘지난주 대비’입니다. |
| `better` | 문자열 | `up` | `up`, `down`, `none` | 증가의 의미입니다. `up`은 긍정적(방문자), `down`는 부정적(부하, 오류, 대기열), `none`은 중립입니다. 수치의 부호와 관계없이 이 의미에 맞춰 색상을 정합니다. |
| `max` | 숫자 | — | — | 한도입니다. 디스크, 할당량, 라이선스 좌석 등에서 `max`을 기준으로 현재 값을 게이지와 함께 표시합니다. |
| `limit-text` | 문자열 | 비어 있음 | — | ‘100GB 중 45GB’ 대신 게이지 아래에 표시할 문구입니다. |
| `warning-at` | 숫자 | — | 0~100 | `max`에 대한 백분율 경고 임계값입니다. 이 값부터 게이지와 타일이 경고 상태가 됩니다. 페이지가 임계값을 지정하고 타일은 비교만 수행합니다. |
| `error-at` | 숫자 | — | 0~100 | `max`에 대한 백분율 오류 임계값입니다. 이 값부터 게이지와 타일이 오류 상태가 됩니다. |
| `status` | 문자열 | `neutral` | `neutral`, `success`, `warning`, `error`, `info` | 수치에 대한 페이지의 평가입니다. `success`, `info`, `warning`, `error` 또는 `neutral` 중 하나입니다. 설명 앞에 상태 아이콘을 표시합니다. 임계값이 있으면 지정한 상태와 도달한 임계값 중 더 심각한 쪽을 사용합니다. |
| `hint` | 문자열 | 비어 있음 | — | ‘서버 메모리가 부족합니다’처럼 상태 옆에 표시할 짧은 설명입니다. 설명이 없으면 neutral을 제외한 상태는 status-*에 지정된 ‘주의’, ‘오류’ 등의 단어를 표시합니다. |
| `href` | 문자열 | 비어 있음 | — | 타일 전체를 지정한 주소로 이동하는 링크 하나로 만듭니다. |
| `openable` | 예/아니요 | 아니요 | — | `href`이 없을 때 타일 전체를 `sf-tile-metric-open` 이벤트를 보내는 버튼 하나로 만듭니다. |
| `loading` | 예/아니요 | 아니요 | — | 값을 불러오는 동안 레이블은 그대로 표시하고, 이후 표시될 각 행의 자리에 맥동하는 스켈레톤 막대와 블록을 그립니다. 값, 변화 표시(`previous`, `delta`, `period-text` 또는 `max` 생략), 게이지와 설명(`max`), 상태 행(`status` 또는 `hint`)이 대상입니다. `aria-busy`은 `true`입니다. |
| `size` | 문자열 | `1` | `1/2`, `1`, `2` | 타일 크기입니다. `1/2`은 조밀한 행, `1`는 일반 타일, `2`은 페이지의 주요 지표에 사용합니다. 레이블과 값의 크기 및 여백이 달라집니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

공개 메서드가 없습니다.

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-tile-metric-open` | `{ id: string }` | 사용자가 `openable`이 있는 타일을 클릭하거나 `Enter` 또는 `스페이스`을 눌렀습니다. `id`에는 요소의 `id`이 들어 있습니다. 상세 화면은 페이지가 엽니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-tile-metric>`, 계약 `smart.tile-metric` 버전 `1.6.4` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 그룹으로 읽히며 레이블이나 `aria-label`이 필요합니다. 링크 타일과 버튼 타일은 `Tab`으로 한 번에 포커스를 받습니다. `Enter`은 링크를 열고 `Enter` 또는 `스페이스`는 버튼을 누릅니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/tile-metric` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-tile-metric` |

## 함께 보기

- [진행 막대](/ko/smart/feedback/progress-bar/)은 임계값이 있는 같은 게이지를 독립적으로 표시합니다.
- [배지](/ko/smart/feedback/badges/)은 타일 안의 변화 표시입니다.
- 레시피: [‘타일형 개요’](/ko/recipes/notify/dashboard/), [‘보고서 기간’](/ko/recipes/find/report-period/)
