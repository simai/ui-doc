---
title: "최대 너비"
description: "크기 척도, 화면 너비, 읽기 편한 줄 길이 또는 부모 너비로 요소의 최대 너비를 정합니다."
---

# 최대 너비

최대 너비 클래스는 `max-width`를 지정합니다. 요소는 지정한 값보다 좁아질 수 있지만 넓어질 수는 없습니다. 넓은 화면의 블록, 본문 줄 길이 또는 부모 안의 이미지 너비를 제한할 때 사용하세요.

## 예제

### 크기 척도

`max-w-a0` … `max-w-i9`는 크기 척도의 값으로 너비를 제한합니다. 막대는 `w-full`로 가용 너비를 채우되 상한을 넘지 않습니다. 상한이 열보다 넓으면 열 전체를 채웁니다.

:::example {id="utilities/sizes/max-width" label="크기 척도에 따른 제한"}
:::

### 화면 너비 이름을 사용하는 상한

`max-w-sm` … `max-w-xxl`는 화면 너비에서 이름을 따온 상한입니다. 상한이 열보다 넓으면 열을 채웁니다. 뷰포트 너비를 바꿔 차이를 확인하세요.

:::example {id="utilities/sizes/max-width-container" label="max-w-sm … max-w-xxl"}
:::

### 줄 길이

`max-w-prose`는 텍스트 줄을 읽기 편한 길이로 제한하고 `max-w-none`는 제한을 제거합니다.

:::example {id="utilities/sizes/max-width-prose" label="max-w-prose 및 max-w-none"}
:::

### 부모와 콘텐츠의 너비

점선은 부모입니다. `max-w-full`는 너비를 지정한 요소가 부모를 넘지 않게 합니다. `max-w-min`는 가장 긴 단어 너비로, `max-w-fit`는 텍스트 길이로 블록을 줄입니다.

:::example {id="utilities/sizes/max-width-content" label="max-w-full, max-w-min 및 max-w-fit"}
:::

### 화면 너비

너비 접두사는 지정한 너비부터 적용됩니다. 좁은 화면에서 전체 너비를 차지하던 막대가 `md`부터 제한됩니다. 뷰포트 너비를 바꿔 보세요.

:::example {id="utilities/sizes/max-width-responsive" label="화면 너비에 따른 상한"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `max-w-full` | `max-width: 100%` | — |
| `max-w-screen` | `max-width: 100vw` | — |
| `max-w-min` | `max-width: -webkit-min-content; max-width: -moz-min-content; max-width: min-content` | — |
| `max-w-max` | `max-width: -webkit-max-content; max-width: -moz-max-content; max-width: max-content` | — |
| `max-w-fit` | `max-width: -webkit-fit-content; max-width: -moz-fit-content; max-width: fit-content` | — |
| `max-w-0` | `max-width: 0` | — |
| `max-w-none` | `max-width: none` | — |
| `max-w-measure-{값}` | `max-width: var(--sf-measure-{값})` | `20`, `28`, `36`, `44`, `52`, `64`, `80`, `96` |
| `max-w-sm` | `max-width: var(--sf-g6)` | — |
| `max-w-md` | `max-width: var(--sf-h1)` | — |
| `max-w-lg` | `max-width: var(--sf-h5)` | — |
| `max-w-xl` | `max-width: var(--sf-h8)` | — |
| `max-w-xxl` | `max-width: var(--sf-i0)` | — |
| `max-w-{값}` | `max-width: var(--sf-{값})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:max-w-full`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
| `--sf-g6` | `32rem` |
| `--sf-h1` | `44rem` |
| `--sf-h5` | `60rem` |
| `--sf-h8` | `72rem` |
| `--sf-i0` | `80rem` |
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-b1` | `0.6875rem` |
| `--sf-b2` | `0.75rem` |
| `--sf-b3` | `0.8125rem` |
| `--sf-b4` | `0.875rem` |
| `--sf-b5` | `0.9375rem` |
| `--sf-b6` | `1rem` |
| `--sf-b7` | `1.0625rem` |
| `--sf-b8` | `1.125rem` |
| `--sf-b9` | `1.1875rem` |
| `--sf-c0` | `1.25rem` |
| `--sf-c1` | `1.375rem` |
| `--sf-c2` | `1.5rem` |
| `--sf-c3` | `1.625rem` |
| `--sf-c4` | `1.75rem` |
| `--sf-c5` | `1.875rem` |
| `--sf-c6` | `2rem` |
| `--sf-c7` | `2.125rem` |
| `--sf-c8` | `2.25rem` |
| `--sf-c9` | `2.375rem` |
| `--sf-d0` | `2.5rem` |
| `--sf-d1` | `2.75rem` |
| `--sf-d2` | `3rem` |
| `--sf-d3` | `3.25rem` |
| `--sf-d4` | `3.5rem` |
| `--sf-d5` | `3.75rem` |
| `--sf-d6` | `4rem` |
| `--sf-d7` | `4.25rem` |
| `--sf-d8` | `4.5rem` |
| `--sf-d9` | `4.75rem` |
| `--sf-e0` | `5rem` |
| `--sf-e1` | `5.5rem` |
| `--sf-e2` | `6rem` |
| `--sf-e3` | `6.5rem` |
| `--sf-e4` | `7rem` |
| `--sf-e5` | `7.5rem` |
| `--sf-e6` | `8rem` |
| `--sf-e7` | `8.5rem` |
| `--sf-e8` | `9rem` |
| `--sf-e9` | `9.5rem` |
| `--sf-f0` | `10rem` |
| `--sf-f1` | `11rem` |
| `--sf-f2` | `12rem` |
| `--sf-f3` | `13rem` |
| `--sf-f4` | `14rem` |
| `--sf-f5` | `15rem` |
| `--sf-f6` | `16rem` |
| `--sf-f7` | `17rem` |
| `--sf-f8` | `18rem` |
| `--sf-f9` | `19rem` |
| `--sf-g0` | `20rem` |
| `--sf-g1` | `22rem` |
| `--sf-g2` | `24rem` |
| `--sf-g3` | `26rem` |
| `--sf-g4` | `28rem` |
| `--sf-g5` | `30rem` |
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h9` | `76rem` |
| `--sf-i1` | `88rem` |
| `--sf-i2` | `96rem` |
| `--sf-i3` | `104rem` |
| `--sf-i4` | `112rem` |
| `--sf-i5` | `120rem` |
| `--sf-i6` | `128rem` |
| `--sf-i7` | `136rem` |
| `--sf-i8` | `144rem` |
| `--sf-i9` | `152rem` |

## 사용 방법

### 값 선택하기

- 블록 너비는 크기 척도 `w-full` … `max-w-h0` 또는 `max-w-md` 같은 화면 너비 이름의 상한으로 제한하세요.
- 기사 본문: `max-w-prose`.
- 고유 너비가 있는 이미지나 요소는 부모와 함께 줄어들도록 `max-w-full`를 적용하세요.
- `max-w-none`는 최대 너비 제한을 해제합니다. 예를 들어 넓은 화면에서 사용할 수 있습니다.

```html
<form class="w-full max-w-g0">…</form>

<article class="max-w-prose">…</article>

<img class="max-w-full" src="photo.jpg" alt="">
```

### 가운데 정렬된 블록

너비를 제한한 블록을 가운데 놓으려면 가로 바깥 여백을 자동으로 설정하세요.

```html
<main class="w-full max-w-lg m-inline-auto">…</main>
```

### 화면 너비에 따른 상한

```html
<div class="max-w-none md:max-w-f6">…</div>
```

## 제약 사항

- `max-w-sm` … `max-w-xxl`는 릴리스 CSS에서 픽셀로 정한 고정값이므로 테마 변수로 바뀌지 않습니다.
- `max-w-screen`에는 세로 스크롤바를 포함한 뷰포트 너비가 적용됩니다.
- 최대 너비가 너비보다 우선합니다. `w-full max-w-f6`에서는 요소가 `max-w-f6`보다 넓어지지 않습니다. 최소 너비는 이 상한보다 우선합니다.
- 상태 접두사와 음수 값은 지원하지 않습니다.

## 관련 문서

- [너비](/ko/utilities/sizes/width/)
- [최소 너비](/ko/utilities/sizes/min-width/)
- [컨테이너](/ko/utilities/layout/container/)
- [컨테이너 최대 크기](/ko/utilities/layout/max-container/)
- [크기 척도](/ko/guide/size-and-type/scales/#기본-단위와-기본-척도)
