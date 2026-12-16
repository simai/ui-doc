---
title: "SVG 이미지 크기"
description: "텍스트 크기 척도에 따라 아이콘의 너비와 높이를 지정합니다."
---

# SVG 이미지 크기

`svg-*` 클래스는 텍스트 크기 척도로 요소의 너비와 높이를 지정합니다. `svg-3`의 크기는 `text-3`의 글꼴 크기와 같습니다. SVG 아이콘을 옆의 텍스트 크기에 맞출 때 사용하세요.

## 예제

### 흐림 단계

`svg-1/4`부터 `svg-12`까지의 단계입니다.

:::example {id="utilities/svg/svg-image-size" label="크기 척도"}
:::

### 텍스트 옆의 아이콘

같은 척도 단계의 아이콘과 텍스트는 크기가 같습니다.

:::example {id="utilities/svg/svg-image-size-text" label="svg-* 나란히 배치한 text-*"}
:::

### 화면 너비

너비 접두사는 지정한 너비부터 적용됩니다. 뷰포트 너비를 늘리면 `md`부터 아이콘이 커지고 `xl`부터 한 번 더 커집니다.

:::example {id="utilities/svg/svg-image-size-responsive" label="화면 너비별 크기"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `svg-1/4` | `width: var(--sf-text-size-1/4); height: var(--sf-text-size-1/4); line-height: var(--sf-text-height-1/4)` | — |
| `svg-1/3` | `width: var(--sf-text-size-1/3); height: var(--sf-text-size-1/3); line-height: var(--sf-text-height-1/3)` | — |
| `svg-1/2` | `width: var(--sf-text-size-1/2); height: var(--sf-text-size-1/2); line-height: var(--sf-text-height-1/2)` | — |
| `svg-1` | `width: var(--sf-text-size-1); height: var(--sf-text-size-1); line-height: var(--sf-text-height-1)` | — |
| `svg-2` | `width: var(--sf-text-size-2); height: var(--sf-text-size-2); line-height: var(--sf-text-height-2)` | — |
| `svg-3` | `width: var(--sf-text-size-3); height: var(--sf-text-size-3); line-height: var(--sf-text-height-3)` | — |
| `svg-4` | `width: var(--sf-text-size-4); height: var(--sf-text-size-4); line-height: var(--sf-text-height-4)` | — |
| `svg-5` | `width: var(--sf-text-size-5); height: var(--sf-text-size-5); line-height: var(--sf-text-height-5)` | — |
| `svg-6` | `width: var(--sf-text-size-6); height: var(--sf-text-size-6); line-height: var(--sf-text-height-6)` | — |
| `svg-7` | `width: var(--sf-text-size-7); height: var(--sf-text-size-7); line-height: var(--sf-text-height-7)` | — |
| `svg-8` | `width: var(--sf-text-size-8); height: var(--sf-text-size-8); line-height: var(--sf-text-height-8)` | — |
| `svg-9` | `width: var(--sf-text-size-9); height: var(--sf-text-size-9); line-height: var(--sf-text-height-9)` | — |
| `svg-10` | `width: var(--sf-text-size-10); height: var(--sf-text-size-10); line-height: var(--sf-text-height-10)` | — |
| `svg-11` | `width: var(--sf-text-size-11); height: var(--sf-text-size-11); line-height: var(--sf-text-height-11)` | — |
| `svg-12` | `width: var(--sf-text-size-12); height: var(--sf-text-size-12); line-height: var(--sf-text-height-12)` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:svg-1/4`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-text-size-1/4` | `var(--sf-text--size-1\/4)` |
| `--sf-text-height-1/4` | `var(--sf-text--height-1\/4)` |
| `--sf-text-size-1/3` | `var(--sf-text--size-1\/3)` |
| `--sf-text-height-1/3` | `var(--sf-text--height-1\/3)` |
| `--sf-text-size-1/2` | `var(--sf-text--size-1\/2)` |
| `--sf-text-height-1/2` | `var(--sf-text--height-1\/2)` |
| `--sf-text-size-1` | `var(--sf-text--size-1)` |
| `--sf-text-height-1` | `var(--sf-text--height-1)` |
| `--sf-text-size-2` | `var(--sf-text--size-2)` |
| `--sf-text-height-2` | `var(--sf-text--height-2)` |
| `--sf-text-size-3` | `var(--sf-text--size-3)` |
| `--sf-text-height-3` | `var(--sf-text--height-3)` |
| `--sf-text-size-4` | `var(--sf-text--size-4)` |
| `--sf-text-height-4` | `var(--sf-text--height-4)` |
| `--sf-text-size-5` | `var(--sf-text--size-5)` |
| `--sf-text-height-5` | `var(--sf-text--height-5)` |
| `--sf-text-size-6` | `var(--sf-text--size-6)` |
| `--sf-text-height-6` | `var(--sf-text--height-6)` |
| `--sf-text-size-7` | `var(--sf-text--size-7)` |
| `--sf-text-height-7` | `var(--sf-text--height-7)` |
| `--sf-text-size-8` | `var(--sf-text--size-8)` |
| `--sf-text-height-8` | `var(--sf-text--height-8)` |
| `--sf-text-size-9` | `var(--sf-text--size-9)` |
| `--sf-text-height-9` | `var(--sf-text--height-9)` |
| `--sf-text-size-10` | `var(--sf-text--size-10)` |
| `--sf-text-height-10` | `var(--sf-text--height-10)` |
| `--sf-text-size-11` | `var(--sf-text--size-11)` |
| `--sf-text-height-11` | `var(--sf-text--height-11)` |
| `--sf-text-size-12` | `var(--sf-text--size-12)` |
| `--sf-text-height-12` | `var(--sf-text--height-12)` |

CSS에서 클래스 이름의 슬래시는 `var(--sf-text-size-1\/4)`처럼 이스케이프합니다.

## 사용 방법

### 단계

`svg-{단계}`는 `text-{단계}`의 글꼴 크기를 정하는 토큰 `--sf-text-size-{단계}`에서 너비와 높이를 가져옵니다. 따라서 텍스트 척도가 바뀌어도 같은 단계의 아이콘과 텍스트는 크기가 일치합니다.

```html
<span class="flex items-center gap-1 text-2">
  <svg class="svg-2 fill-current" viewBox="0 0 24 24" aria-hidden="true">…</svg>
  즐겨찾기
</span>
```

모든 요소의 크기를 정하므로 SVG 파일을 사용하는 `<img>`에도 적용할 수 있습니다.

## 제약 사항

- 너비와 높이에 같은 값을 지정합니다. 가로세로 비율이 다른 아이콘은 자체 `viewBox`에 따라 정사각형 안에 맞춰집니다.
- 텍스트 단계의 `line-height`도 지정하지만 `<svg>` 요소 자체에는 영향을 주지 않습니다.
- 상태 접두사를 지원하지 않습니다.

## 관련 문서

- [채우기 색상](/ko/utilities/svg/svg-fill-color/)
- [선 굵기](/ko/utilities/svg/svg-stroke-width/)
