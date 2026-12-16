---
title: "구간별 진행률 표시줄"
description: "작업 진행률을 10% 단위의 열 구간으로 표시합니다."
profile: reference
---

# 구간별 진행률 표시줄

:badge[sf-progress-scale]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

전체 진행률을 10%씩 열 구간으로 나눕니다. 프로필 완성도나 설정 단계처럼 일반 막대보다 구간을 표시하는 것이 이해하기 쉬운 경우에 적합합니다. 값이 연속적으로 변하면 [진행 막대](/ko/components/feedback/progress-bar/)를 사용하세요. `data-steps` 속성을 지정하면 ‘5단계 중 4’처럼 2~10개 구간의 수준 표시기가 됩니다.

## 예제

:::example {id="components/progress-scale/basic" label="진행률: 60 %"}
:::

## 마크업

기본 마크업은 속성이 지정된 빈 `sf-progress-scale` 블록 하나입니다. 스크립트가 열 개의 `sf-progress-scale-block` 구간을 담은 `sf-progress-scale-container`와 백분율 레이블 `sf-progress-scale-text`를 만듭니다.

- `data-value`로 0~100 값을 지정합니다. 구간은 10 단위로 내림하여 채웁니다. 31%에서는 세 구간이 채워지며 40%부터 네 번째가 채워집니다.
- `data-meter="true"`을 지정하면 작업 진행률 대신 범위 내 측정값(`role="meter"`)을 표시합니다.
- `data-size`은 크기, `data-tone`는 상태를 지정합니다. 스크립트가 `sf-progress-scale--size-*`, `sf-progress-scale--<상태>`, `sf-progress-scale--<10 단위>` 클래스를 설정하고 다른 값을 제거하므로 이 클래스는 직접 작성하지 마세요.
- `data-steps`에 2~10을 지정하면 그 개수만큼의 단계로 표시합니다. [수준](#수준)를 참고하세요.
- `data-warning-at` 및 `data-error-at`는 백분율 임계값입니다. `data-tone`으로 더 심각한 상태를 지정하지 않았다면 첫 값부터 경고색, 두 번째 값부터 오류색이 적용됩니다.
- `data-show-text="false"`은 수치 레이블을 숨깁니다.
- `data-label`은 척도의 이름이며 `data-value-text`는 스크린 리더가 수치 대신 읽을 텍스트입니다.

## 변형

### 상태

상태에 따라 채워진 구간의 색상이 달라집니다. 기본값은 테마의 기본 강조색입니다. `data-tone`에는 `neutral`(회색), `info`, `success`, `warning`, `error`을 지정할 수 있습니다.

:::example {id="components/progress-scale/status" label="척도 상태"}
:::

### 수준

`sf-progress-scale--level` • [참조](#클래스)

`data-steps`에 2~10을 지정하면 백분율 대신 해당 구간 수의 수준을 표시합니다. `data-steps="5"` 및 `data-value="80"`을 지정하면 네 구간이 채워지고 끝에 ‘5개 중 4개’가 표시됩니다. 스크린 리더도 같은 값을 읽습니다. 구간 수는 백분율과 같이 내림하여 계산합니다. `data-value-text`로 비밀번호 강도의 ‘양호’ 같은 텍스트를 수치 대신 표시할 수 있습니다. 스크립트가 `sf-progress-scale--level` 클래스를 자동 지정합니다.

:::example {id="components/progress-scale/level" label="다섯 구간의 수준 표시"}
:::

### 크기

`data-size`의 다섯 단계 `1/3`, `1/2`, `1`, `2`, `3`은 구간 높이와 레이블 크기를 변경하고 구간 수는 유지합니다. 기본값은 `1`입니다.

:::example {id="components/progress-scale/sizes" label="척도 크기"}
:::

### 텍스트 줄 안에서

`sf-progress-scale--line-1/2`, `sf-progress-scale--line-1`, `sf-progress-scale--line-2` • [참조](#클래스)

`sf-progress-scale--line-1/2`, `sf-progress-scale--line-1` 및 `sf-progress-scale--line-2`은 같은 단계의 텍스트 줄 안에 척도를 배치합니다. 블록 높이는 줄 높이와 같고 레이블은 구간 오른쪽에 표시되어 표나 목록 행의 높이가 변하지 않습니다.

:::example {id="components/progress-scale/line" label="텍스트 줄에 배치한 척도"}
:::

## 접근성

- 스크립트는 블록에 `role="progressbar"`, `aria-valuemin="0"`, `aria-valuemax="100"` 및 `aria-valuenow`를 설정하고 구간 컨테이너를 `aria-hidden="true"`로 숨깁니다.
- `data-label` 또는 보이는 레이블을 가리키는 `aria-labelledby`로 이름을 제공하세요. 없으면 스크린 리더는 숫자만 읽습니다.
- 백분율만으로 충분하지 않으면 ‘10단계 중 3단계’처럼 `data-value-text`을 지정하세요. 해당 값이 `aria-valuetext`에 적용됩니다.

## JavaScript

스크립트는 페이지 로드 시와 새 마크업이 추가될 때 `.sf-progress-scale` 블록을 찾습니다. 기존 척도를 갱신하려면 `SF.ProgressScale.setState(element, state)`를 호출하세요. `value`, `size`, `status`, `showText`, `label`, `valueText`, `meter`, `steps`, `warningAt`, `errorAt` 필드는 각 속성과 같은 설정을 변경합니다. `SF.ProgressScale.getState(element)`은 현재 값을 반환합니다.

:::example {id="components/progress-scale/update" label="스크립트로 값 변경"}
:::

```js
const scale = document.querySelector('#profile-progress');
SF.ProgressScale.setState(scale, {value: 80});
```

컴포넌트는 `ProgressScale` 클래스를 등록합니다. `window`에서 `sf-loader-init` 이벤트가 발생하면 `SF.Loader`를 사용할 수 있으며 `SF.Loader.ready('ProgressScale', callback)`는 등록된 클래스를 전달합니다.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ProgressScale', (ProgressScale) => {
  const scale = new ProgressScale({param: {value: 30, size: '1', label: '프로필 완성도'}});
  document.querySelector('#profile').append(scale.render());
}));
```

매개변수는 `value`, `size`, `status`, `showText`, `label`, `valueText`, `meter`, `steps`, `warningAt`, `errorAt`입니다. 별도 이벤트는 발생시키지 않습니다.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-progress-scale` |
| 구성 요소 | `sf-progress-scale-block`, `sf-progress-scale-container`, `sf-progress-scale-text` |
| 수정자 | `sf-progress-scale--10`, `sf-progress-scale--100`, `sf-progress-scale--20`, `sf-progress-scale--30`, `sf-progress-scale--40`, `sf-progress-scale--50`, `sf-progress-scale--60`, `sf-progress-scale--70`, `sf-progress-scale--80`, `sf-progress-scale--90`, `sf-progress-scale--error`, `sf-progress-scale--info`, `sf-progress-scale--level`, `sf-progress-scale--line-1`, `sf-progress-scale--line-1/2`, `sf-progress-scale--line-2`, `sf-progress-scale--neutral`, `sf-progress-scale--success`, `sf-progress-scale--warning` |
| 크기 | `sf-progress-scale--size-1`, `sf-progress-scale--size-1/2`, `sf-progress-scale--size-1/3`, `sf-progress-scale--size-2`, `sf-progress-scale--size-3` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-progress-scale`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-progress-scale-fill-color` | 채워진 구간의 색상입니다. 이 변수를 생략하면 상태 색상, 상태가 없으면 기본 강조색을 사용합니다. | `var(--sf-primary)`. 상태에 따라 다릅니다. |
| `--sf-progress-scale-track-color` | 아직 채워지지 않은 구간 | `var(--sf-surface-container)` |
| `--sf-progress-scale-segment-gap` | 열 구간 사이 간격 | `var(--sf-a2)` |
| `--sf-progress-scale-radius` | 각 구간의 모서리 반경 | `var(--sf-radius-1/3)` |
| `--sf-progress-scale-color` | 화면에 표시하는 백분율 | `var(--sf-on-surface-variant)` |
| `--sf-progress-scale-gap` | 구간과 백분율 사이 간격 | `var(--sf-space-1/4)`. 크기에 따라 다릅니다. |

```css
.sf-progress-scale {
  --sf-progress-scale-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-progress-scale`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-progress-scale--fill-color` | `var(--sf-progress-scale-fill-color, var(--sf-primary))` | `background-color` |
| `--sf-progress-scale--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-progress-scale--size-1/3`의 값은 `var(--sf-text-size-1/4)`입니다. | `font-size` |
| `--sf-progress-scale--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-progress-scale--size-1/3`의 값은 `var(--sf-progress-scale-gap, var(--sf-space-1/4))`입니다. | `gap` |
| `--sf-progress-scale--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-progress-scale--size-1/3`의 값은 `var(--sf-text-height-1/4)`입니다. | `line-height` |
| `--sf-progress-scale-container--height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-progress-scale--size-1/3 .sf-progress-scale-container`의 값은 `var(--sf-a4)`입니다. | `height` |

## 관련 문서

- [진행률 표시줄](/ko/components/feedback/progress-bar/)
- [단계별 진행 Smart 컴포넌트](/ko/smart/feedback/progress-scale/)
