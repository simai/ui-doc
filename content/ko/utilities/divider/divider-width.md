---
title: "구분선 두께"
description: "나란히 배치된 목록이나 행의 항목 사이에 선을 그리고 두께를 지정합니다."
---

# 구분선 두께

`divider-y-{n}`와 `divider-x-{n}`는 컨테이너에 적용하며 이웃한 자식 요소 사이에 선을 그립니다. `divider-y-*`는 세로로 쌓인 항목 사이에, `divider-x-*`는 가로로 나열된 항목 사이에 선을 그립니다. 목록, 메뉴, 버튼 그룹에서 항목마다 테두리를 지정할 필요가 없습니다.

## 예제

### 세로로 쌓인 항목 사이

각 목록 아래에는 컨테이너의 두께 클래스를 표시했습니다. 선 색상은 `divider-outline`로 지정했습니다.

:::example {id="utilities/divider/divider-width" label="divider-y-1 … divider-y-4"}
:::

### 가로로 나열된 항목 사이

:::example {id="utilities/divider/divider-width-x" label="divider-x-1 … divider-x-4"}
:::

### 역순

역순 컨테이너(`flex-col-reverse`)에서는 선이 반대쪽에 그려져 맨 위 항목 위에 불필요한 선이 생깁니다. `divider-y-reverse`를 적용하면 선이 항목의 반대편으로 옮겨집니다.

:::example {id="utilities/divider/divider-width-reverse" label="divider-y-reverse"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `divide-x-1` (`.divide-x-1 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-line--border) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-line--border) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-1` (`.divide-y-1 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-line--border) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-line--border) * var(--sf-divide-y-reverse))` | — |
| `divide-x-2` (`.divide-x-2 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-line--indicator) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-line--indicator) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-2` (`.divide-y-2 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-line--indicator) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-line--indicator) * var(--sf-divide-y-reverse))` | — |
| `divide-x-3` (`.divide-x-3 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-a4) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-a4) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-3` (`.divide-y-3 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-a4) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-a4) * var(--sf-divide-y-reverse))` | — |
| `divide-x-4` (`.divide-x-4 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-a8) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-a8) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-4` (`.divide-y-4 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-a8) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-a8) * var(--sf-divide-y-reverse))` | — |
| `divide-x-0` (`.divide-x-0 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-0) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-0) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-0` (`.divide-y-0 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-0) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-0) * var(--sf-divide-y-reverse))` | — |
| `divide-y-reverse` (`.divide-y-reverse > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse: 1` | — |
| `divide-x-reverse` (`.divide-x-reverse > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse: 1` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a4` | `0.25rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-0` | `0` |

## 사용 방법

### 흐림 단계

| 클래스 | `1rem = 16px`일 때의 두께 |
| :--- | :--- |
| `divider-y-1`, `divider-x-1` | 1px |
| `divider-y-2`, `divider-x-2` | 2px |
| `divider-y-3`, `divider-x-3` | 4px |
| `divider-y-4`, `divider-x-4` | 8px |

### 선이 그려지는 위치

첫 번째 항목을 제외한 보이는 각 자식 요소의 테두리가 구분선이 됩니다. `divider-y-*`는 위쪽에, `divider-x-*`는 줄 시작 쪽에 그립니다. `hidden` 속성으로 숨긴 자식은 건너뜁니다. `divider-y-reverse`와 `divider-x-reverse`는 각각 아래쪽이나 줄 끝 쪽으로 옮깁니다.

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant">
  <li class="p-y-2">프로필</li>
  <li class="p-y-2">알림</li>
  <li class="p-y-2">보안</li>
</ul>
```

### 색상과 스타일

색상 클래스가 없으면 선은 글자색을 사용합니다. 색상은 [구분선 색상](/ko/utilities/divider/divider-color/), 선 모양은 [구분선 스타일](/ko/utilities/divider/divider-style/) 클래스로 지정합니다.

각 클래스에는 `divider-` 대신 `divide-`를 사용하는 별칭이 있습니다. `divide-y-1`와 `divider-y-1`는 같습니다. 마크업에서는 `divider-`를 사용하세요.

### 코어 클래스 divider와 divider-none

두 클래스는 두께나 색상 클래스를 따로 지정하지 않고도 항목 사이 구분선을 켜거나 끕니다. 척도 클래스와 마찬가지로 컨테이너에 적용하며 첫 번째를 제외한 보이는 자식 요소에 영향을 줍니다.

| 클래스 | 첫 번째 이후 항목의 CSS |
| :--- | :--- |
| `divider` | `border: var(--sf-px) var(--sf-outline-variant) solid` |
| `divider-none` | `border-width: var(--sf-0)` |

`divider`는 영역의 테두리 색으로 1픽셀 선을 그립니다. `divider-none`는 항목 테두리의 두께를 없애 구분선을 제거합니다. 이 클래스에는 화면 너비나 상태 접두사가 없습니다.

```html
<ul class="flex flex-col divider">
  <li class="p-y-2">프로필</li>
  <li class="p-y-2">알림</li>
</ul>
```

## 제약 사항

- 이 릴리스에서 `divider-y-0`와 `divider-x-0`는 선을 없애지 않고 브라우저의 중간 두께(약 3px)로 그립니다. 단위 없는 값이 테두리 두께에 유효하지 않기 때문입니다. 선을 없애려면 `divider-none`를 사용하세요.
- 코어 클래스 `divider`는 첫 번째를 제외한 각 항목의 네 면 모두에 1px 테두리를 그립니다. 항목 사이에만 선을 그리려면 `divider-y-1` 또는 `divider-x-1`를 색상 클래스와 함께 사용하세요.
- 선은 항목 크기에 포함되어 공간을 차지합니다.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [구분선 색상](/ko/utilities/divider/divider-color/)
- [구분선 스타일](/ko/utilities/divider/divider-style/)
- [구분선 투명도](/ko/utilities/divider/divider-opacity/)
- [테두리 두께](/ko/utilities/border/border-width/)
