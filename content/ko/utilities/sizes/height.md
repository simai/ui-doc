---
title: "높이"
description: "크기 척도, 부모 높이의 일부, 콘텐츠 높이 또는 뷰포트 높이의 일부로 요소의 높이를 지정합니다."
---

# 높이

높이 클래스는 `height` 속성을 설정합니다. 크기 척도의 값, 높이가 정해진 부모의 일정 비율, 콘텐츠 높이 또는 뷰포트 높이가 필요할 때 사용하세요.

## 예제

### 크기 척도

`h-a0` … `h-i9` 클래스는 크기 척도의 값을 사용합니다. 문자는 그룹, 숫자는 그룹 안의 단계입니다. 각 막대 아래에는 높이 클래스가 표시됩니다.

:::example {id="utilities/sizes/height" label="크기 척도에 따른 높이"}
:::

### 부모 크기에 대한 비율

분수는 부모 높이에 대한 비율입니다. 부모 높이가 지정된 경우에만 적용됩니다. 예제의 점선 부모 프레임에는 `h-f0`가 있습니다.

:::example {id="utilities/sizes/height-fractions" label="부모 높이에 대한 비율"}
:::

### 콘텐츠 기준

가로 플렉스 행에서는 `h-auto` 요소가 행 높이로 늘어납니다. `h-fit`, `h-min`, `h-max`는 콘텐츠 높이를 사용해 늘어나지 않게 합니다.

:::example {id="utilities/sizes/height-content" label="h-auto, h-fit, h-min 및 h-max"}
:::

### 뷰포트에 대한 비율

`h-screen-1/4` … `h-screen-3/4`는 뷰포트 높이의 일부입니다. 창 높이를 바꾸면 막대 높이도 바뀝니다.

:::example {id="utilities/sizes/height-screen" label="뷰포트 높이에 대한 비율"}
:::

### 화면 너비

너비 접두사는 지정한 너비부터 적용됩니다. 뷰포트 너비를 늘리면 `md`부터 막대가 높아지고 `xl`에서 한 번 더 높아집니다.

:::example {id="utilities/sizes/height-responsive" label="화면 너비별 높이"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `h-auto` | `height: auto` | — |
| `h-1/2` | `height: 50%` | — |
| `h-1/3` | `height: 33.333333%` | — |
| `h-2/3` | `height: 66.666667%` | — |
| `h-1/4` | `height: 25%` | — |
| `h-3/4` | `height: 75%` | — |
| `h-1/5` | `height: 20%` | — |
| `h-2/5` | `height: 40%` | — |
| `h-3/5` | `height: 60%` | — |
| `h-4/5` | `height: 80%` | — |
| `h-1/6` | `height: 16.666667%` | — |
| `h-5/6` | `height: 83.333333%` | — |
| `h-full` | `height: 100%` | — |
| `h-screen` | `height: 100vh` | — |
| `h-screen-{값}` | `height: var(--sf-viewport-height-{값})` | `small`, `large`, `dynamic` |
| `h-screen-1/2` | `height: 50vh` | — |
| `h-screen-1/3` | `height: 33.333333vh` | — |
| `h-screen-2/3` | `height: 66.666667vh` | — |
| `h-screen-1/4` | `height: 25vh` | — |
| `h-screen-3/4` | `height: 75vh` | — |
| `h-{값}` | `height: -webkit-{값}-content; height: -moz-{값}-content; height: {값}-content` | `min`, `max`, `fit` |
| `h-px` | `height: 1px` | — |
| `h-0` | `height: 0` | — |
| `h-{값}` | `height: var(--sf-{값})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:h-auto`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-viewport-height-small` | `100vh` |
| `--sf-viewport-height-large` | `100vh` |
| `--sf-viewport-height-dynamic` | `100vh` |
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
| `--sf-g6` | `32rem` |
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h1` | `44rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h5` | `60rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h8` | `72rem` |
| `--sf-h9` | `76rem` |
| `--sf-i0` | `80rem` |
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

- 막대, 아이콘, 미리보기의 정확한 높이는 `h-d6` 같은 크기 척도 클래스로 지정하세요. 단계 값은 [크기 척도](/ko/guide/size-and-type/scales/#기본-단위와-기본-척도)에 있습니다.
- 높이가 지정된 블록 안에서는 `h-1/2` … `h-5/6` 분수나 `h-full`를 사용하세요.
- 콘텐츠 높이는 기본값 `h-auto`입니다. 플렉스나 그리드처럼 요소가 높이 방향으로 늘어날 수 있는 곳에서는 `h-fit`, `h-min` 또는 `h-max`를 사용합니다.
- 권장 이름은 `h-min`와 `h-max`입니다. `h-content-min`와 `h-content-max`도 각각 같은 값을 적용합니다.

```html
<div class="h-f0">
  <div class="h-1/2">부모 높이의 절반</div>
</div>
```

### 뷰포트 높이

`h-screen`는 뷰포트 높이(`100vh`)이며 `h-screen-1/2` 등은 그 일부입니다. 모바일 브라우저에서는 주소 표시줄이 나타나거나 사라지면 뷰포트 높이가 바뀝니다. `h-screen-small`, `h-screen-large`, `h-screen-dynamic`는 테마 변수를 통해 작은 뷰포트, 큰 뷰포트, 현재 뷰포트 높이(`svh`, `lvh`, `dvh`)를 사용합니다. 이 단위를 지원하지 않으면 뷰포트 높이로 대체됩니다.

```html
<section class="h-screen-dynamic">첫 화면</section>
```

콘텐츠가 창보다 길어질 수 있으면 고정 높이 대신 최소 높이 [`min-h-screen`](/ko/utilities/sizes/min-height/)를 사용하세요.

### 화면 너비별 높이

```html
<div class="h-d6 md:h-e6">배너</div>
```

## 제약 사항

- 부모 높이가 지정되지 않으면 `h-1/2`나 `h-full` 같은 비율이 적용되지 않고 콘텐츠에 따라 높이가 결정됩니다.
- Framework는 모든 요소에 `box-sizing: border-box`를 지정하므로 높이에 안쪽 여백과 테두리가 포함됩니다.
- 콘텐츠가 지정한 높이를 넘으면 요소 밖으로 표시됩니다. 스크롤하거나 자르려면 [넘치는 콘텐츠 처리](/ko/utilities/layout/overflow/) 클래스를 추가하세요.
- 상태 접두사와 음수 값은 지원하지 않습니다.

## 관련 문서

- [최소 높이](/ko/utilities/sizes/min-height/)
- [최대 높이](/ko/utilities/sizes/max-height/)
- [너비](/ko/utilities/sizes/width/)
- [크기 척도](/ko/guide/size-and-type/scales/#기본-단위와-기본-척도)
- [넘치는 콘텐츠 처리](/ko/utilities/layout/overflow/)
