---
title: "진행률 표시줄"
description: "완료한 양을 백분율로 나타낼 수 있는 작업의 진행 상황을 표시합니다."
profile: reference
---

# 진행률 표시줄

:badge[sf-progress-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

진행 막대는 완료한 양을 0~100%로 표현할 수 있는 작업에 사용합니다. 백분율을 알 수 없는 작업에는 [스피너](/ko/components/feedback/spinner/)를, 단계를 구분할 때는 [단계별 진행 표시기](/ko/components/feedback/progress-scale/)를 사용하세요.

## 예제

:::example {id="components/progress-bar/basic" label="오른쪽에 값을 표시한 진행 막대"}
:::

## 마크업

기본 구조는 `sf-progress-bar` 안에 `sf-progress-bar-main` 트랙, 그 안에 `sf-progress-bar-progress` 채움 요소를 배치하는 것입니다.

- `data-value` 속성에는 0~100 값을 지정합니다. 스크립트가 채움 너비와 접근성 속성을 설정합니다. 스크립트가 없으면 막대는 비어 있습니다.
- 블록과 트랙은 행 너비를 채웁니다. 오른쪽에 값을 표시하면 그 숫자의 너비만큼 트랙이 줄어듭니다.
- 값의 위치를 지정하면 스크립트가 `sf-progress-bar-text`에 백분율을 표시합니다. 마크업에 숫자를 따로 작성할 필요가 없습니다.
- 모든 막대의 트랙은 해당 표면의 중립색 배경을 사용하며 두께와 관계없이 양 끝이 둥급니다.
- `data-meter="true"`을 지정하면 저장 공간 사용량이나 할당량처럼 일정 범위의 양을 나타내는 계기(`role="meter"`)가 됩니다. 이 경우 전체량이 알려져 있으므로 `data-meter="true"`과 함께 사용하면 `data-indeterminate`은 무시됩니다.
- `data-label`은 막대의 이름이며 `data-value-text`로 스크린 리더가 수치 대신 ‘파일 5개 중 3개’ 같은 문구를 읽도록 할 수 있습니다.

## 변형

### 상태

채움 색상은 상태에 따라 달라지며 속성이 없으면 테마의 기본 강조색입니다. `data-tone` 값으로 `neutral`(점 및 배지와 같은 회색), `info`, `success`, `warning`, `error`을 사용할 수 있습니다. 스크립트가 해당 `sf-progress-bar--<상태>` 클래스를 설정하고 나머지를 제거하므로 상태는 속성으로 지정하세요.

:::example {id="components/progress-bar/status" label="진행 상태"}
:::

### 크기

`sf-progress-bar--size-1/3`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1` • [참조](#클래스)

`sf-progress-bar--size-1/3`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1`, `sf-progress-bar--size-2`, `sf-progress-bar--size-3`의 다섯 단계로 트랙 두께와 숫자 크기를 조정합니다. 클래스가 없으면 스크립트가 `1`을 지정합니다.

:::example {id="components/progress-bar/sizes" label="진행 막대 크기"}
:::

### 값의 위치

`data-position` 속성으로 텍스트 위치를 지정합니다. `top`는 막대 위 한 줄에 이름과 값을 양 끝에, `inline-end`은 막대와 같은 줄의 끝에 값을 표시합니다. `none`는 막대만 표시합니다. 트랙 내부에는 텍스트가 없습니다. 정확한 값이 중요할 때 숫자를 표시하세요.

:::example {id="components/progress-bar/position" label="값의 위치"}
:::

## 상태

### 작업량을 알 수 없을 때

`sf-progress-bar--indeterminate` • [참조](#클래스)

전체 작업량을 모르면 `data-indeterminate="true"`을 지정하세요. 스크립트가 `sf-progress-bar--indeterminate`를 추가하면 숫자 없이 짧은 막대가 트랙 위로 움직입니다. 작업량을 알게 되면 이 속성을 제거하고 `data-value`을 지정합니다. 기존 막대가 값에 맞춰 채워집니다. 동작 줄이기 설정에서는 움직임을 멈춥니다.

:::example {id="components/progress-bar/indeterminate" label="작업량을 알 수 없을 때"}
:::

### 일시 정지

`sf-progress-bar--paused` • [참조](#클래스)

`data-paused="true"`을 지정하면 스크립트가 `sf-progress-bar--paused`를 추가하고 불확정 막대의 움직임이 멈춥니다. 더 낮은 우선순위의 상태는 경고색으로 바뀌지만 `error`은 오류색을 유지합니다. 스크린 리더가 ‘35%, 일시 정지’처럼 읽으므로 이를 위해 `data-value-text`를 지정할 필요가 없습니다. 중지 이유와 재개 방법은 인접 텍스트로 설명하세요.

:::example {id="components/progress-bar/paused" label="일시 정지한 작업"}
:::

## 접근성

- 스크립트는 블록에 `role="progressbar"`, `aria-valuemin="0"`, `aria-valuemax="100"`, `aria-valuenow`를 지정하고 값이 바뀔 때 함께 갱신합니다.
- 막대에 `data-label`(예: ‘보고서 업로드’)을 지정하거나 `aria-labelledby`로 보이는 레이블과 연결하세요. 이름이 없으면 스크린 리더는 숫자만 읽으므로 여러 막대를 구분할 수 없습니다.
- 백분율보다 구체적인 설명이 필요하면 `data-value-text`을 지정하세요. 이 텍스트가 `aria-valuetext`에 적용됩니다.
- 작업 완료를 기다리는 영역에는 완료될 때까지 `aria-busy="true"`을 지정하세요.

## JavaScript

스크립트는 페이지 로드 시 `.sf-progress-bar` 블록을 찾아 속성에 맞춰 표시합니다. 이미 표시된 막대를 변경하려면 `SF.ProgressBar.setState(element, state)`를 호출하세요. `value`, `status`, `textPosition`, `size`, `label`, `valueText`, `indeterminate`, `paused`, `meter` 필드는 같은 이름의 속성에 대응합니다. `SF.ProgressBar.getState(element)`는 현재 값을 반환합니다. 두 함수 모두 블록 자체나 그 안의 요소를 받습니다.

:::example {id="components/progress-bar/update" label="스크립트로 값 변경"}
:::

```js
const bar = document.querySelector('#upload-progress');
SF.ProgressBar.setState(bar, {value: 100, status: 'success'});
```

컴포넌트는 매개변수로 막대를 만드는 `ProgressBar` 클래스를 등록합니다. `window`에서 `sf-loader-init` 이벤트가 발생하면 `SF.Loader`를 사용할 수 있으며 `SF.Loader.ready('ProgressBar', callback)`가 등록된 클래스를 전달합니다.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ProgressBar', (ProgressBar) => {
  const bar = new ProgressBar({
    param: {value: 40, size: '1', textPosition: 'inline-end', label: '보고서 업로드'},
  });
  document.querySelector('#report').append(bar.render());
}));
```

매개변수는 `value`, `size`(`1/3`, `1/2`, `1`, `2`, `3`), `textPosition`, `status`, `label`, `valueText`, `indeterminate`, `paused`, `meter`입니다. 별도 이벤트는 발생시키지 않습니다.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-progress-bar` |
| 구성 요소 | `sf-progress-bar-head`, `sf-progress-bar-label`, `sf-progress-bar-main`, `sf-progress-bar-progress`, `sf-progress-bar-text` |
| 수정자 | `sf-progress-bar--error`, `sf-progress-bar--indeterminate`, `sf-progress-bar--info`, `sf-progress-bar--inline`, `sf-progress-bar--neutral`, `sf-progress-bar--paused`, `sf-progress-bar--success`, `sf-progress-bar--warning` |
| 크기 | `sf-progress-bar--size-1`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1/3`, `sf-progress-bar--size-2`, `sf-progress-bar--size-3` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-progress-bar`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-progress-bar-fill-color` | 채움 색상입니다. 이 변수를 생략하면 상태 색상을 사용하고 상태가 없으면 테마의 기본 강조색을 사용합니다. | `var(--sf-primary)`. 상태에 따라 다릅니다. |
| `--sf-progress-bar-track-color` | 채움 영역 아래의 트랙 배경 | `var(--sf-surface-container)` |
| `--sf-progress-bar-height` | 트랙 두께 | `var(--sf-a8)`. 크기에 따라 다릅니다. |
| `--sf-progress-bar-radius` | 트랙 및 채움 영역의 모서리 반경 | `var(--sf-radius-circle)` |
| `--sf-progress-bar-color` | 화면에 표시하는 백분율 | `var(--sf-on-surface-variant)` |
| `--sf-progress-bar-gap` | 트랙과 백분율 사이 간격 | `var(--sf-space-1/3)`. 크기에 따라 다릅니다. |
| `--sf-progress-bar-track-size` | 인라인 스타일의 기본 트랙 너비입니다. 생략하면 64이며 숫자는 트랙 위가 아니라 옆에 표시됩니다. | `var(--sf-d6)`. inline에 따라 다릅니다. |

```css
.sf-progress-bar {
  --sf-progress-bar-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-progress-bar`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-progress-bar--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-progress-bar.sf-progress-bar--size-1`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-progress-bar--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-progress-bar--size-1`의 값은 `var(--sf-progress-bar-gap, var(--sf-space-1/3))`입니다. | `gap` |
| `--sf-progress-bar--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-progress-bar.sf-progress-bar--size-1`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |
| `--sf-progress-bar--track-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-progress-bar.sf-progress-bar--inline`의 값은 `var(--sf-d6)`입니다. | `width` |
| `--sf-progress-bar-main--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-progress-bar .sf-progress-bar-main`의 값은 `var(--sf-progress-bar-track-color, var(--sf-surface-container))`입니다. | `background-color` |
| `--sf-progress-bar-main--border-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-progress-bar .sf-progress-bar-main`의 값은 `var(--sf-progress-bar-radius, var(--sf-radius-circle))`입니다. | `border-radius` |
| `--sf-progress-bar-main--height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-progress-bar--size-1 .sf-progress-bar-main`의 값은 `var(--sf-a8)`입니다. | `height` |
| `--sf-progress-bar-progress--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-progress-bar .sf-progress-bar-progress`의 값은 `var(--sf-progress-bar-fill-color, var(--sf-primary))`입니다. | `background-color` |
| `--sf-progress-bar-progress--border-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-progress-bar .sf-progress-bar-progress`의 값은 `var(--sf-progress-bar-radius, var(--sf-radius-circle))`입니다. | `border-radius` |

## 관련 문서

- [구간별 진행률 표시줄](/ko/components/feedback/progress-scale/)
- [스피너](/ko/components/feedback/spinner/)
- [진행 표시 Smart 컴포넌트](/ko/smart/feedback/progress-bar/)
