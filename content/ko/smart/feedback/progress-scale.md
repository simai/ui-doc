---
title: "단계형 진행 표시"
description: "알려진 진행률을 눈금으로 표시합니다. 백분율에는 눈금 10개를 쓰고 수준을 나타낼 때는 2~10개를 씁니다."
---

# 단계형 진행 표시

:badge[sf-progress-scale]{variant=outline scheme=on-surface size=1/2} :badge[1.5.1]{variant=outline scheme=on-surface size=1/2}

진행률 눈금은 완료 비율을 10칸으로 표시합니다. `steps`를 설정하면 2~10칸으로 수준을 나타냅니다. 프로필 완성도, 준비 단계, 공간 사용량처럼 1% 단위의 값보다 큰 단위의 진행 상황을 보여 줄 때 적합합니다. 부드럽게 변화하는 로딩 진행률에는 [진행 막대](/ko/smart/feedback/progress-bar/)를 사용하세요.

같은 형태를 클래스로 구현하려면 [단계형 진행 표시](/ko/components/feedback/progress-scale/)을 참고하세요. 이 요소도 해당 컴포넌트의 클래스를 사용하며 JavaScript 없는 정적 마크업에도 적용할 수 있습니다.

## 예제

:::example {id="smart-components/progress-scale/overview" label="프로필과 디스크 공간"}
:::

## 마크업

눈금에는 값과 접근 가능한 이름이 필요합니다.

```html
<sf-progress-scale label="프로필 완성도" value="40"></sf-progress-scale>
```

`value`는 `0`부터 `100`까지의 완료 비율입니다. 범위를 벗어난 값은 가장 가까운 경곗값으로 조정합니다. 눈금은 백분율을 10 단위로 내림해 채웁니다. `41`이면 10칸 중 4칸이 채워지고 `50`부터 다섯 번째 칸을 채웁니다. 레이블 및 `aria-valuenow`에는 정확한 값이 유지됩니다.

## 변형

### 값 레이블

`show-text` • [참조 문서](#속성)

`show-text`는 기본적으로 켜져 있어 백분율을 표시합니다. `show-text="false"`를 지정하면 눈금만 남습니다.

:::example {id="smart-components/progress-scale/show-text" label="레이블 표시 및 숨기기"}
:::

### 상태

`status` • [참조 문서](#속성)

`status`로 공통 상태인 `neutral`(회색), `info`, `success`, `warning`, `error`를 지정합니다. 상태를 지정하지 않으면 테마의 기본색을 사용합니다. 값이 백분율 임계값 `warning-at` 또는 `error-at`에 도달하면 경고나 오류로 바뀝니다. 예를 들어 사용률 83%인 디스크에 `warning-at="80"`를 설정할 수 있습니다. 애플리케이션에서 임계값을 정하고 컴포넌트는 값만 비교합니다.

:::example {id="smart-components/progress-scale/status" label="눈금 상태"}
:::

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`size`는 `1/3`, `1/2`, `1`, `2`, `3` 중 하나의 크기 단계입니다.

:::example {id="smart-components/progress-scale/sizes" label="눈금 크기"}
:::

### 텍스트 줄 안에 배치하기

`line` • [참조 문서](#속성)

표 셀이나 필드 행에서는 `line`(`1/2`, `1`, `2`)를 지정하세요. 눈금과 값이 해당 양식 크기의 텍스트 한 줄에 맞춰집니다.

:::example {id="smart-components/progress-scale/line" label="텍스트 줄 안에 배치하기"}
:::

### 수준

`steps` • [참조 문서](#속성)

`steps`를 2~10으로 지정하면 해당 칸 수를 사용해 백분율 대신 수준을 표시합니다. `steps="5"`와 `value="80"`이면 4칸이 채워지고 행 끝에 ‘5개 중 4개’라고 표시되며 스크린 리더도 같은 값을 읽습니다. 칸 수는 내림해 계산합니다. `value-text`로 암호 강도의 ‘양호’처럼 숫자를 대체할 문구를 지정할 수 있습니다.

:::example {id="smart-components/progress-scale/level" label="다섯 칸으로 표시한 수준"}
:::

## 동작

### 스크립트로 업데이트하기

`value`를 변경하면 다시 렌더링할 필요 없이 눈금이 업데이트됩니다. 현재 값은 `value`에서 읽습니다.

:::example {id="smart-components/progress-scale/steps" label="프로필 작성 단계" preview=sandbox}
:::

## 접근성

- 눈금의 역할은 `role="progressbar"`이며 값은 `0`부터 `100`까지입니다. `label`로 무엇을 측정하는지 알려 주는 접근 가능한 이름을 지정하세요.
- 백분율만으로 의미가 명확하지 않을 때는 `value-text`로 ‘90% 사용 중, 2GB 남음’처럼 숫자를 설명 문구로 대체할 수 있습니다.
- 상태를 색으로만 표시하지 마세요. `value-text` 또는 옆의 텍스트로 경고를 명시하세요.
- 눈금은 포커스를 받지 않으며 변경 사항을 자동으로 알리지 않습니다. 완료 등 중요한 변화는 `role="status"`를 사용해 별도의 텍스트로 알리세요.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | — |
| `line` | 문자열 | 비어 있음 | 비어 있음, `1/2`, `1`, `2` | 지정한 텍스트 크기의 한 줄 높이입니다. 표 셀 또는 여러 필드가 있는 행의 높이를 유지할 때 사용합니다. |
| `value` | 숫자 | `0` | 0~100, 패턴 `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | — |
| `steps` | 숫자 | — | 2~10 | N단계 수준(C185 (5))입니다. 눈금 수를 2~10으로 정하고 값이 도달한 칸까지 내림해 채웁니다(5칸에서 80%는 4칸). 생략하면 10칸 아래에 백분율을 표시합니다. 지정하면 행 끝에 ‘5개 중 4개’ 또는 `value-text`의 수준 이름이 표시되며 `aria-valuemax`와 `aria-valuenow`는 칸 수를 기준으로 계산합니다. |
| `show-text` | 예/아니요 | 예 | — | — |
| `status` | 문자열 | 비어 있음 | 빈 값, `neutral`, `info`, `success`, `warning`, `error` | 공통 상태 어휘를 사용해 값의 의미를 표시합니다. 빈 값(기본값)은 테마의 primary, neutral은 sf-dot 및 sf-badge와 같은 회색을 쓰며 info, success, warning, error는 각각의 의미 색을 사용합니다. 이전 값 primary도 기본값과 같은 의미로 허용합니다. warning-at 또는 error-at을 지정하면 지정한 상태와 도달한 임계값 중 심각도가 높은 쪽을 사용합니다. |
| `warning-at` | 숫자 | — | 0~100 | 경고로 바뀌는 백분율 임계값입니다. 예를 들어 warning-at이 80이면 디스크 사용률 83%에서 경고를 표시합니다. 페이지가 임계값을 정하고 컴포넌트는 값만 비교합니다. 생략하면 임계값이 없습니다. |
| `error-at` | 숫자 | — | 0~100 | 오류로 바뀌는 백분율 임계값입니다. 예를 들어 error-at이 80이면 디스크 사용률 83%에서 오류를 표시합니다. 페이지가 임계값을 정하고 컴포넌트는 값만 비교합니다. 생략하면 임계값이 없습니다. 두 임계값을 모두 설정할 때는 warning-at보다 크게 지정하세요. |
| `meter` | 예/아니요 | 아니요 | — | 할당량 사용량이나 디스크 점유율처럼 한도가 있는 수량을 나타낼 때는 progressbar 대신 meter 역할을 사용합니다. meter에는 항상 값이 있으므로 미확정 상태가 없습니다. 모양은 동일합니다. |
| `label` | 문자열 | 비어 있음 | — | — |
| `value-text` | 문자열 | 비어 있음 | — | — |
| `aria-label` | 문자열 | 비어 있음 | — | — |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `chunk(args: object)` | 객체 | chunk 동작입니다. |
| `getProgress()` | 숫자 | 값을 0~100 범위의 숫자로 반환합니다. 숫자가 아닌 값은 0으로 처리합니다. |
| `setProgress(nextValue: number\|string)` | 객체 | value 속성을 설정합니다. null 또는 undefined이면 속성을 제거합니다. |

### 이벤트

고유 이벤트가 없습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-progress-scale>`, 계약 `smart.progress-scale` 버전 `1.5.1` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더는 진행률 표시기로 읽습니다. 레이블 또는 `aria-label`가 필요합니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/progress-scale` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-progress-scale` |

## 함께 보기

- [단계형 진행 표시](/ko/components/feedback/progress-scale/) — 클래스를 사용한 진행률 눈금.
- [진행 막대](/ko/smart/feedback/progress-bar/) — 연속형 진행률 막대.
