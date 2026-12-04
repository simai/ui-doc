---
title: "진행 막대"
description: "0~100% 범위의 진행률을 연속형 막대로 표시합니다."
---

# 진행 막대

:badge[sf-progress-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.7]{variant=outline scheme=on-surface size=1/2}

파일 업로드, 가져오기, 검사처럼 완료 비율을 알 수 있는 작업에는 진행률 막대를 사용하세요. 비율을 모르면 [스피너](/ko/smart/feedback/spinner/)를, 큰 단계로 나누어 보여 주려면 [단계형 진행 표시](/ko/smart/feedback/progress-scale/)를 사용합니다.

같은 형태를 클래스로 구현하려면 [진행 막대](/ko/components/feedback/progress-bar/)을 참고하세요. 이 요소도 해당 컴포넌트의 클래스를 사용하며 JavaScript 없는 정적 마크업에도 적용할 수 있습니다.

## 예제

:::example {id="smart-components/progress-bar/overview" label="업로드와 완료"}
:::

## 마크업

막대에는 값과 접근 가능한 이름이 필요합니다.

```html
<sf-progress-bar label="파일 업로드" value="40"></sf-progress-bar>
```

`value`는 `0`~`100` 범위의 완료 비율입니다. 범위를 벗어난 값은 가장 가까운 경곗값으로 조정합니다. `label`는 작업의 이름이고 `value-text`는 숫자를 설명 문구로 대체합니다.

## 변형

### 상태

`status` • 기본값: 빈 값 • [참조 문서](#속성)

`status`가 없으면 막대에는 테마의 기본색이 적용됩니다. `status`에 공통 상태를 지정하세요. `neutral`는 점이나 배지와 같은 회색이고, 그 밖에 `info`, `success`, `warning`, `error`가 있습니다. 컴포넌트는 백분율로 상태를 추론하지 않으므로 오류와 완료는 애플리케이션이 지정합니다. 한도가 있는 수량은 `warning-at`와 `error-at`의 임계값으로 상태를 지정할 수 있습니다. [사용량](#사용량)을 참고하세요.

:::example {id="smart-components/progress-bar/status" label="막대의 상태"}
:::

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`size`는 크기 단계에 따른 막대 두께입니다. `1/3`와 `1/2`는 4픽셀, `1`(기본값)와 `2`는 8픽셀, `3`는 12픽셀입니다. 양 끝은 둥글고 휴대전화에서도 두께는 같습니다.

:::example {id="smart-components/progress-bar/sizes" label="막대 두께"}
:::

### 값의 위치

`text-position` • 기본값 `none` • [참조 문서](#속성)

`text-position`로 막대 옆의 숫자를 표시합니다. `top`는 막대 위 한 줄에 레이블을 시작 쪽, 숫자를 끝 쪽에 표시합니다. `inline-end`는 막대와 같은 줄 끝에 숫자를 표시합니다. `none`(기본값)는 숫자를 숨깁니다.

:::example {id="smart-components/progress-bar/text-position" label="막대 옆의 숫자"}
:::

### 사용량

`meter`, `warning-at`, `error-at` • [참조 문서](#속성)

`meter`를 지정하면 디스크 사용량이나 소진한 할당량처럼 한도가 있는 수량을 표시합니다. 모양은 같지만 스크린 리더는 이를 작업 진행률이 아닌 수량으로 읽습니다. 백분율 임계값 `warning-at`와 `error-at`로 색이 자동 변경됩니다. 예를 들어 80%부터 경고, 95%부터 오류로 표시할 수 있습니다. `status`도 지정하면 더 심각한 상태가 적용됩니다.

:::example {id="smart-components/progress-bar/meter" label="사용 중인 공간"}
:::

## 상태

### 전체 작업량을 모를 때

`indeterminate` • [참조 문서](#속성)

`indeterminate`는 작업을 시작했지만 전체 작업량을 모르는 상태입니다. 막대 안에서 채워진 구간이 이동하고 숫자는 읽지 않습니다. 작업량을 확인한 뒤 페이지에서 속성을 제거하면 같은 막대에 실제 값이 표시됩니다.

:::example {id="smart-components/progress-bar/indeterminate" label="전체 작업량을 모를 때"}
:::

### 일시 정지

`paused` • [참조 문서](#속성)

`paused`는 작업이 멈췄음을 나타냅니다. 막대는 경고색으로 바뀌고 스크린 리더는 ‘35%, 일시 정지됨’처럼 읽습니다.

:::example {id="smart-components/progress-bar/states" label="일시 정지"}
:::

## 동작

### 스크립트로 업데이트하기

작업이 진행되면서 `value`를 변경하면 별도 렌더링 없이 막대와 `aria-valuenow`가 업데이트됩니다. 완료량과 전체량을 알면 `chunk({done, total})` 동작을 호출하세요. `total` 중 `done`의 비율을 백분율로 표시합니다(`total` 기본값 100). 현재 값은 `value`에서 읽습니다.

```js
const progress = document.querySelector('sf-progress-bar');
upload.addEventListener('progress', (event) => {
  progress.chunk({done: event.loaded, total: event.total});
});
upload.addEventListener('load', () => {
  progress.setAttribute('status', 'success');
  progress.setAttribute('value-text', '업로드한 파일');
});
```

예제에서는 업로드를 모의 실행해 `progress`와 `load`를 전달합니다. 막대는 `chunk()`를 통해 두 값을 받습니다.

:::example {id="smart-components/progress-bar/upload" label="업로드 진행률" preview=sandbox}
:::

## 접근성

- `meter`를 설정하면 막대의 역할이 `role="meter"`가 되어 스크린 리더가 사용량으로 읽습니다.
- 막대의 역할은 `role="progressbar"`이고 `aria-valuemin="0"`, `aria-valuemax="100"`, 현재 값 `aria-valuenow`를 제공합니다. `label`로 진행 중인 작업의 이름을 지정하세요. 없으면 스크린 리더는 숫자만 읽습니다.
- `value-text`로 숫자를 ‘파일 5개 중 3개 업로드됨’, ‘검사 완료’ 같은 문구로 대체합니다.
- 막대는 포커스를 받지 않으며 스크린 리더가 값 변경을 매번 알리지 않습니다. 완료 또는 오류는 `role="status"` 또는 [알림](/ko/smart/feedback/alert/)가 있는 별도 텍스트로 알리세요.
- 결과를 기다리는 영역에는 작업이 끝날 때까지 `aria-busy="true"`를 지정하세요.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | — |
| `value` | 숫자 | `0` | 0~100, 패턴 `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | — |
| `text-position` | 문자열 | `none` | `none`, `top`, `inline-end` | 백분율 위치입니다. top은 막대 위 한 줄의 시작과 끝에 각각 레이블과 값을, inline-end는 막대 줄 끝에 값을 표시합니다. none은 숨깁니다. 2027-01-01까지 이전 값 bottom과 right는 각각 top과 inline-end로 처리합니다. |
| `status` | 문자열 | 비어 있음 | 빈 값, `neutral`, `info`, `success`, `warning`, `error` | 공통 상태 어휘 중 값의 의미를 지정합니다. 빈 값(기본값)은 테마의 primary, neutral은 sf-dot 및 sf-badge와 같은 회색을 사용하며 info, success, warning, error는 각각의 의미 색을 사용합니다. 이전 값 primary도 기본값과 같은 의미로 허용합니다. warning-at 또는 error-at이 있으면 지정한 상태와 도달한 임계값 중 더 심각한 쪽을 사용합니다. |
| `warning-at` | 숫자 | — | 0~100 | 이 백분율에 도달하면 막대가 경고 상태로 바뀝니다. 예를 들어 디스크 사용량 83%에서 `warning-at="80"`를 지정한 경우입니다. 생략하면 임계값이 없습니다. |
| `error-at` | 숫자 | — | 0~100 | 이 백분율에 도달하면 막대가 오류 상태로 바뀝니다. 임계값을 둘 다 설정하면 이 값이 `warning-at`보다 커야 합니다. 생략하면 임계값이 없습니다. |
| `indeterminate` | 예/아니요 | 아니요 | — | 전체 작업량을 모르는 진행 상태입니다. 채워진 구간이 막대 안에서 이동하고 값은 읽지 않습니다(`aria-valuenow`가 설정되지 않음). 전체량을 확인한 후 페이지가 이 속성을 제거하면 같은 막대가 실제 값만큼 한 번 채워집니다. 동작 줄이기를 설정하면 구간은 정지 상태로 표시됩니다. |
| `paused` | 예/아니요 | 아니요 | — | 작업이 실제로 일시 정지되었을 때 페이지가 설정합니다. 별도 상태나 임계값에 따라 오류가 표시되는 경우를 제외하고 막대가 경고색으로 바뀝니다. 페이지에서 `value-text`를 제공하지 않으면 스크린 리더는 ‘35%, 일시 정지됨’처럼 읽습니다(C34). |
| `meter` | 예/아니요 | 아니요 | — | 할당량 사용량이나 디스크 점유율처럼 한도가 있는 수량을 나타낼 때는 progressbar 대신 meter 역할을 사용합니다. meter에는 항상 값이 있으므로 미확정 상태가 없습니다. 모양은 동일합니다. |
| `inline` | 예/아니요 | 아니요 | — | 설정 행, 표 셀, 목록 행 끝에 놓는 계량기 모양입니다(C203, 2026-11-15). 트랙 너비는 64이며 `--sf-progress-bar-track-size`로 조정합니다. 숫자는 트랙 공간을 차지하지 않습니다. 크기, 밀도, 너비와 관계없이 두께는 4입니다. ‘72%’처럼 숫자가 항상 트랙 앞에 표시되며 임계값에 도달하면 해당 상태 색으로 바뀝니다. `text-position`는 적용되지 않습니다. `meter`와 함께 사용하세요. 전체 너비 막대에는 C131이 적용됩니다. |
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
| `getProgress()` | 숫자 | value 속성을 숫자로 반환합니다. 속성이 없으면 0이며 값의 범위는 제한하지 않습니다. |
| `setProgress(nextValue: number\|string)` | 객체 | value 속성을 설정합니다. null 또는 undefined이면 속성을 제거합니다. |
| `setTextPosition(nextValue: string)` | 객체 | text-position을 설정합니다. null 또는 undefined이면 속성을 제거합니다. |

### 이벤트

고유 이벤트가 없습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-progress-bar>`, 계약 `smart.progress-bar` 버전 `1.5.7` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더는 진행률 표시기로 읽습니다. 레이블 또는 `aria-label`가 필요합니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/progress-bar` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-progress-bar` |

## 함께 보기

- [진행 막대](/ko/components/feedback/progress-bar/) — 클래스로 구현한 진행률 막대.
- [단계형 진행 표시](/ko/smart/feedback/progress-scale/) — 진행 상황을 열 단계로 표시.
- [스피너](/ko/smart/feedback/spinner/) — 완료 비율을 모를 때의 대기 표시.
- 레시피: [‘첫걸음’](/ko/recipes/progress/onboarding-checklist/)
