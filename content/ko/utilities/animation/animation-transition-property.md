---
title: "공통 전환 속성"
description: "색상, 그림자, 변형, 크기 중 선택한 속성 그룹에 테마의 지속 시간과 곡선을 적용해 부드럽게 전환합니다."
---

# 공통 전환 속성

`transition-*` 클래스는 부드럽게 바뀔 속성을 선택하고 전환에 테마의 지속 시간과 곡선을 적용합니다. 포인터를 올리거나 포커스를 주거나 클래스를 바꿀 때 색상, 그림자, 변형, 크기를 전환하려면 이 클래스를 사용하세요.

## 예제

### 속성 그룹

각 예제에 포인터를 올리면 글자색, 테두리, 그림자, 크기 배율이 바뀝니다. 레이블에 표시된 클래스에 포함된 속성만 부드럽게 바뀌며 나머지는 즉시 바뀝니다.

:::example {id="utilities/animation/animation-transition-property" label="부드럽게 전환되는 속성"}
:::

### 크기

막대에 포인터를 올리거나 Tab 키로 포커스를 옮기면 너비와 높이가 커집니다. 클래스 이름에 지정한 크기만 부드럽게 바뀝니다.

:::example {id="utilities/animation/animation-transition-property-size" label="너비와 높이 전환"}
:::

### 화면 너비

화면 너비 접두사가 붙은 클래스는 지정한 너비부터 적용됩니다. 뷰포트 너비를 바꿔 보세요. 좁은 화면에서 즉시 바뀌던 색상이 `md`부터 부드럽게 전환됩니다.

:::example {id="utilities/animation/animation-transition-property-responsive" label="화면 너비에 따른 전환"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `transition-none` | `transition-property: none` | — |
| `transition-all` | `transition-property: all; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition` | `transition-property: color, background-color, border-color, fill, stroke, opacity, box-shadow, -webkit-text-decoration-color, -webkit-transform, -webkit-filter, -webkit-backdrop-filter; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter, -webkit-text-decoration-color, -webkit-transform, -webkit-filter, -webkit-backdrop-filter; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-colors` | `transition-property: color, background-color, border-color, fill, stroke, -webkit-text-decoration-color; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, -webkit-text-decoration-color; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-opacity` | `transition-property: opacity; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-shadow` | `transition-property: box-shadow; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-transform` | `transition-property: -webkit-transform; transition-property: transform; transition-property: transform, -webkit-transform; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-width` | `transition-property: width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-height` | `transition-property: height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-size` | `transition-property: width, height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-width` | `transition-property: max-width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-height` | `transition-property: max-height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-size` | `transition-property: max-width, max-height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-flex` | `transition-property: flex, flex-basis; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-flex-basis` | `transition-property: flex-basis; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-layout` | `transition-property: flex-grow, flex-shrink, flex-basis, width, min-width, max-width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:transition-none`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` |
| `--sf-duration-normal` | `0.3S` |

## 사용 방법

### 속성 그룹 선택하기

`transition-none`를 제외한 각 클래스는 지속 시간 `--sf-duration-normal`(0.3초)와 곡선 `--sf-ease-move`를 지정합니다.

| 클래스 | 전환되는 속성 |
| :--- | :--- |
| `transition` | 색상, 불투명도, 그림자, 변형 및 필터 |
| `transition-colors` | 글자색, 배경색, 테두리색, 밑줄 색상, 채우기 및 윤곽선 색상 |
| `transition-opacity` | 불투명도 |
| `transition-shadow` | 그림자 |
| `transition-transform` | 변형 |
| `transition-all` | 모든 속성 |
| `transition-none` | 없음: 전환 비활성화 |

필요한 속성만 지정하면 `transition-all`에 비해 브라우저가 처리할 일이 줄고 전환 결과를 예측하기 쉽습니다.

```html
<button type="button" class="transition-colors hover:color-primary">버튼</button>
<div class="transition hover:shadow-overlay hover:scale-105">카드</div>
```

### 크기와 플렉스

| 클래스 | 전환되는 속성 |
| :--- | :--- |
| `transition-width`, `transition-height`, `transition-size` | 너비, 높이 또는 둘 다 |
| `transition-max-width`, `transition-max-height`, `transition-max-size` | `max-*` 제한 |
| `transition-flex`, `transition-flex-basis` | `flex`와 `flex-basis` |
| `transition-layout` | `flex-grow`, `flex-shrink`, `flex-basis`, `width`, `min-width`, `max-width` |

`transition-layout`는 고정 너비와 `flex-1` 사이에서 전환하는 패널에 적합합니다.

### 지속 시간 바꾸기

클래스의 지속 시간과 곡선은 토큰으로 지정합니다. 블록 하나에만 다른 값을 적용하려면 그 블록에서 토큰을 재정의하세요.

```css
.my-panel {
  --sf-duration-normal: var(--sf-duration-slow);
}
```

## 제약 사항

- `duration-*` 및 `ease-*` 클래스는 `transition-*`와 같은 명시도로 같은 속성을 지정하므로 최종 결과는 스타일시트 순서에 따라 달라집니다. `transition-*`를 적용한 요소에서는 토큰으로 지속 시간과 곡선을 바꾸세요.
- 부드러운 전환을 위해서는 시작값과 끝값이 모두 숫자여야 합니다. `auto`, `fit-content`, `max-content`로 바뀌거나 이 값에서 다른 값으로 바뀌면 즉시 전환됩니다.
- 이 클래스는 시스템의 모션 감소 설정(`prefers-reduced-motion`)을 반영하지 않습니다.
- 상태 접두사를 지원하지 않습니다.

## 관련 문서

- [전환 지속 시간](/ko/utilities/animation/animation-transition-duration/)
- [전환 타이밍 함수](/ko/utilities/animation/animation-transition-timing-function/)
- [전환 지연](/ko/utilities/animation/animation-transition-delay/)
- [크기 배율](/ko/utilities/transform/transform-scale/)
