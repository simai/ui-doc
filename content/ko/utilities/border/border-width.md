---
title: "테두리 두께"
description: "요소 전체, 한 축 또는 한 면의 테두리 두께를 0~10픽셀로 정합니다."
---

# 테두리 두께

`border-{n}` 클래스는 모든 면, 한 축 또는 한 면의 `border-width`를 지정합니다. 주로 쓰는 두께는 `border-0`, `border-1`, `border-2`로 인터페이스의 테두리와 선에 사용합니다. `3`부터 `10`까지는 장식 테두리처럼 특별한 경우를 위한 확장 단계입니다.

## 예제

### 흐림 단계

각 예제 아래에 두께 클래스를 표시했습니다.

:::example {id="utilities/border/border-width" label="border-0 … border-10"}
:::

### 방향과 축

한 면의 클래스는 해당 면의 두께만 설정합니다.

:::example {id="utilities/border/border-width-sides" label="면과 축의 두께"}
:::

### 화면 너비

화면 너비 접두사를 붙이면 지정한 너비부터 클래스가 적용됩니다. 막대는 좁은 화면에서 테두리가 없다가 `md`부터 얇은 테두리, `xl`부터 두꺼운 테두리가 생깁니다. 카드는 좁은 화면에서 위아래에만 선이 있고 `sm`부터 네 면에 테두리가 생깁니다.

:::example {id="utilities/border/border-width-responsive" label="화면 너비별 두께"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `border-1` | `border-width: var(--sf-line--border)` | — |
| `border-2` | `border-width: var(--sf-line--indicator)` | — |
| `border-{값}` | `border-width: var(--sf-a{값})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-10` | `border-width: var(--sf-b0)` | — |
| `border-0` | `border-width: var(--sf-0)` | — |
| `border-top-1` | `border-top-width: var(--sf-line--border)` | — |
| `border-top-2` | `border-top-width: var(--sf-line--indicator)` | — |
| `border-top-{값}` | `border-top-width: var(--sf-a{값})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-top-10` | `border-top-width: var(--sf-b0)` | — |
| `border-top-0` | `border-top-width: var(--sf-0)` | — |
| `border-inline-end-1` | `border-inline-end-width: var(--sf-line--border)` | — |
| `border-inline-end-2` | `border-inline-end-width: var(--sf-line--indicator)` | — |
| `border-inline-end-{값}` | `border-inline-end-width: var(--sf-a{값})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-inline-end-10` | `border-inline-end-width: var(--sf-b0)` | — |
| `border-inline-end-0` | `border-inline-end-width: var(--sf-0)` | — |
| `border-bottom-1` | `border-bottom-width: var(--sf-line--border)` | — |
| `border-bottom-2` | `border-bottom-width: var(--sf-line--indicator)` | — |
| `border-bottom-{값}` | `border-bottom-width: var(--sf-a{값})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-bottom-10` | `border-bottom-width: var(--sf-b0)` | — |
| `border-bottom-0` | `border-bottom-width: var(--sf-0)` | — |
| `border-inline-start-1` | `border-inline-start-width: var(--sf-line--border)` | — |
| `border-inline-start-2` | `border-inline-start-width: var(--sf-line--indicator)` | — |
| `border-inline-start-{값}` | `border-inline-start-width: var(--sf-a{값})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-inline-start-10` | `border-inline-start-width: var(--sf-b0)` | — |
| `border-inline-start-0` | `border-inline-start-width: var(--sf-0)` | — |
| `border-x-1` | `border-inline-end-width: var(--sf-line--border); border-inline-start-width: var(--sf-line--border)` | — |
| `border-x-2` | `border-inline-end-width: var(--sf-line--indicator); border-inline-start-width: var(--sf-line--indicator)` | — |
| `border-x-{값}` | `border-inline-end-width: var(--sf-a{값}); border-inline-start-width: var(--sf-a{값})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-x-10` | `border-inline-end-width: var(--sf-b0); border-inline-start-width: var(--sf-b0)` | — |
| `border-x-0` | `border-inline-end-width: var(--sf-0); border-inline-start-width: var(--sf-0)` | — |
| `border-y-1` | `border-top-width: var(--sf-line--border); border-bottom-width: var(--sf-line--border)` | — |
| `border-y-2` | `border-top-width: var(--sf-line--indicator); border-bottom-width: var(--sf-line--indicator)` | — |
| `border-y-{값}` | `border-top-width: var(--sf-a{값}); border-bottom-width: var(--sf-a{값})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-y-10` | `border-top-width: var(--sf-b0); border-bottom-width: var(--sf-b0)` | — |
| `border-y-0` | `border-top-width: var(--sf-0); border-bottom-width: var(--sf-0)` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:border-1`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-0` | `0` |

## 사용 방법

### 흐림 단계

| 클래스 | `1rem = 16px`일 때의 두께 |
| :--- | :--- |
| `border-0` | 0 |
| `border-1` … `border-9` | 1~9px, 1px씩 증가 |
| `border-10` | 10px |

척도 단위가 `rem`이므로 글꼴 크기가 커지면 두께도 커집니다.

### 방향

| 패턴 | 설정 항목 |
| :--- | :--- |
| `border-top-{n}`, `border-bottom-{n}` | 위쪽 또는 아래쪽 |
| `border-inline-start-{n}`, `border-inline-end-{n}` | 줄의 시작 쪽 또는 끝 쪽 |
| `border-x-{n}` | 가로 방향의 양쪽 |
| `border-y-{n}` | 위쪽과 아래쪽 |

### 색상과 스타일

코어는 모든 요소에 실선 스타일을 적용하므로 두께 클래스만으로 선이 그려집니다. [테두리 색상](/ko/utilities/border/border-color/) 클래스를 추가하기 전까지 선은 글자색을 따릅니다.

```html
<div class="border-1 border-outline-variant radius-surface p-3">카드</div>
<h2 class="border-bottom-2 border-primary">섹션</h2>
<blockquote class="border-inline-start-4 border-tertiary p-x-3">인용문</blockquote>
```

### 코어의 border 클래스

`border`를 사용하면 두께, 색상, 스타일을 따로 지정하지 않고 테두리 전체를 적용할 수 있습니다. `border: var(--sf-px) var(--sf-outline-variant) solid`는 카드나 패널에 적합한 영역 테두리 색상의 1픽셀 실선입니다. 두께 단위는 `rem` 척도 대신 `--sf-px`이므로 글꼴 크기에 따라 커지지 않습니다. 화면 너비 접두사 `sm:`, `md:`, `lg:`, `xl:` 및 `hover:` 접두사를 지원합니다.

[테두리 스타일](/ko/utilities/border/border-style/) 그룹의 `border-none`로 테두리를 제거합니다. 예: `border-style: none`. 이 클래스는 접두사가 없으므로 좁은 화면에서만 필요한 테두리는 `border` 자체의 접두사로 지정합니다.

```html
<div class="border radius-surface p-3">테두리가 있는 카드</div>
<div class="md:border p-3">테두리를 표시할 최소 너비 md</div>
```

## 제약 사항

- 가로 방향은 논리 이름을 사용하므로 오른쪽에서 왼쪽으로 쓰면 `inline-start`와 `inline-end`가 서로 바뀝니다. 논리 속성을 지원하지 않는 브라우저에서는 조상의 `dir="rtl"` 속성을 기준으로 물리 방향을 적용합니다.
- 테두리는 요소 크기에 포함됩니다. 코어가 `box-sizing: border-box`를 적용하므로 테두리가 두꺼울수록 콘텐츠에 남는 공간이 줄어듭니다.
- 이 유틸리티에는 상태 접두사가 없습니다.

## 관련 문서

- [테두리 색상](/ko/utilities/border/border-color/)
- [테두리 스타일](/ko/utilities/border/border-style/)
- [모서리 반경](/ko/utilities/border/border-radius/)
- [테두리](/ko/guide/size-and-type/borders-and-radii/#테두리)
