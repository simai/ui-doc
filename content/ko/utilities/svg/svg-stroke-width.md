---
title: "선 굵기"
description: "SVG 도형의 선 굵기를 0~10px 척도로 지정합니다."
---

# 선 굵기

`stroke-0` … `stroke-10` 클래스는 SVG 도형의 선 굵기인 `stroke-width`를 지정합니다. 선 아이콘, 도식, 차트에 사용하세요.

## 예제

### 흐림 단계

`1rem = 16px`일 때 단계 번호는 픽셀 단위 굵기입니다. 예제에서는 그림의 1픽셀이 화면의 1픽셀입니다.

:::example {id="utilities/svg/svg-stroke-width" label="선 굵기 척도"}
:::

### 화면 너비

너비 접두사가 붙으면 지정한 너비부터 적용됩니다. 뷰포트 너비가 `md`가 되면 선이 굵어지고 `xl`가 되면 한 번 더 굵어집니다.

:::example {id="utilities/svg/svg-stroke-width-responsive" label="화면 너비별 두께"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `stroke-1` | `stroke-width: var(--sf-line--border)` | — |
| `stroke-2` | `stroke-width: var(--sf-line--indicator)` | — |
| `stroke-3` | `stroke-width: var(--sf-a3)` | — |
| `stroke-4` | `stroke-width: var(--sf-a4)` | — |
| `stroke-5` | `stroke-width: var(--sf-a5)` | — |
| `stroke-6` | `stroke-width: var(--sf-a6)` | — |
| `stroke-7` | `stroke-width: var(--sf-a7)` | — |
| `stroke-8` | `stroke-width: var(--sf-a8)` | — |
| `stroke-9` | `stroke-width: var(--sf-a9)` | — |
| `stroke-10` | `stroke-width: var(--sf-b0)` | — |
| `stroke-0` | `stroke-width: var(--sf-0)` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:stroke-1`.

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

| 클래스 | 토큰 | 두께 |
| :--- | :--- | ---: |
| `stroke-0` | `--sf-0` | 0 |
| `stroke-1` … `stroke-9` | `--sf-a1` … `--sf-a9` | 1px … 9px |
| `stroke-10` | `--sf-b0` | 10px |

### 그림 배율

선 굵기는 CSS 단위지만 그려지는 기준은 SVG 좌표계입니다. `viewBox`가 요소 크기의 절반이면 선은 두 배 굵어 보입니다. 예를 들어 `viewBox="0 0 24 24"` 아이콘을 48px로 표시하고 `stroke-2`를 적용하면 선 두께가 4px입니다.

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

## 제약 사항

- 상태 접두사를 지원하지 않습니다.

## 관련 문서

- [선 색상](/ko/utilities/svg/svg-stroke-color/)
- [선 끝 모양](/ko/utilities/svg/svg-stroke-line-cap/)
- [선 연결 모양](/ko/utilities/svg/svg-stroke-line-join/)
