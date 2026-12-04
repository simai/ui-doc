---
title: "너비"
description: "크기 척도, 부모에 대한 분수나 백분율, 콘텐츠 너비 또는 뷰포트 너비로 요소의 너비를 지정합니다."
---

# 너비

너비 클래스는 `width`를 지정합니다. 크기 척도의 값, 부모 너비의 일부, 콘텐츠 또는 뷰포트 너비에 맞출 때 사용하세요.

## 예제

### 크기 척도

`w-a0` … `w-i9`는 크기 척도의 값을 사용합니다. 문자는 그룹, 숫자는 그룹 안의 단계입니다. 각 막대 위에는 너비 클래스가 표시됩니다.

:::example {id="utilities/sizes/width" label="크기 척도에 따른 너비"}
:::

### 부모 크기에 대한 비율

분수의 기준은 부모 너비입니다. 5, 6, 12등분한 너비를 조합해 한 행의 열을 구성할 수 있습니다.

:::example {id="utilities/sizes/width-fractions" label="부모 너비에 대한 비율"}
:::

### 백분율

`w-1` … `w-99`는 부모 너비에 대한 백분율을 1% 단위로 지정합니다.

:::example {id="utilities/sizes/width-percent" label="백분율 너비"}
:::

### 콘텐츠 기준

점선 프레임은 부모입니다. `w-auto`는 부모 너비를 채우고 `w-fit`와 `w-max`는 텍스트 길이, `w-min`는 가장 긴 단어 길이를 따릅니다.

:::example {id="utilities/sizes/width-content" label="w-auto, w-fit, w-min 및 w-max"}
:::

### 화면 너비

너비 접두사를 붙이면 지정한 너비부터 적용됩니다. 좁은 화면에서 전체 너비인 막대가 `md`부터 절반, `xl`부터 3분의 1이 됩니다.

:::example {id="utilities/sizes/width-responsive" label="화면 너비별 요소 너비"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `w-auto` | `width: auto` | — |
| `w-1/2` | `width: 50%` | — |
| `w-1/3` | `width: 33.333333%` | — |
| `w-2/3` | `width: 66.666667%` | — |
| `w-1/4` | `width: 25%` | — |
| `w-3/4` | `width: 75%` | — |
| `w-1/5` | `width: 20%` | — |
| `w-2/5` | `width: 40%` | — |
| `w-3/5` | `width: 60%` | — |
| `w-4/5` | `width: 80%` | — |
| `w-1/6` | `width: 16.666667%` | — |
| `w-5/6` | `width: 83.333333%` | — |
| `w-1/12` | `width: 8.333333%` | — |
| `w-5/12` | `width: 41.666667%` | — |
| `w-7/12` | `width: 58.333333%` | — |
| `w-11/12` | `width: 91.666667%` | — |
| `w-full` | `width: 100%` | — |
| `w-screen` | `width: 100vw` | — |
| `w-screen-{값}` | `width: var(--sf-viewport-width-{값})` | `small`, `large`, `dynamic` |
| `w-{값}` | `width: -webkit-{값}-content; width: -moz-{값}-content; width: {값}-content` | `min`, `max`, `fit` |
| `w-px` | `width: 1px` | — |
| `w-0` | `width: 0` | — |
| `w-measure-{값}` | `width: var(--sf-measure-{값})` | `20`, `28`, `36`, `44`, `52`, `64`, `80`, `96` |
| `w-{값}` | `width: var(--sf-{값})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:w-auto`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-viewport-width-small` | `100vw` |
| `--sf-viewport-width-large` | `100vw` |
| `--sf-viewport-width-dynamic` | `100vw` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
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

- 아이콘, 아바타, 입력 필드, 고정 열의 정확한 너비에는 `w-e8` 같은 크기 척도 클래스를 사용하세요. 단계 값은 [크기 척도](/ko/guide/size-and-type/scales/#기본-단위와-기본-척도)에서 확인하세요.
- 한 행의 열 너비는 `w-1/2`, `w-1/3`, `w-3/12` 같은 분수로 지정합니다. `w-1/1`와 `w-full`는 값이 같습니다.
- 원하는 백분율은 `w-1` … `w-99`, 전체 너비는 `w-full`를 사용하세요.
- `w-fit`는 텍스트에 너비를 맞추되 콘텐츠나 부모보다 넓어지지 않습니다. `w-max`는 텍스트를 한 줄로 표시하므로 긴 텍스트는 부모 밖으로 넘칩니다.
- `w-auto`는 기본 너비를 복원합니다. 예를 들어 더 좁은 화면에서 지정한 값을 해제할 때 사용하세요.

```html
<div class="flex">
  <aside class="w-3/12">메뉴</aside>
  <main class="w-9/12">콘텐츠</main>
</div>

<img class="w-d6 h-d6" src="avatar.png" alt="">
```

### 뷰포트 너비

`w-screen`는 뷰포트 너비입니다. `w-screen-small`, `w-screen-large`, `w-screen-dynamic`는 테마 변수에서 작은 뷰포트, 큰 뷰포트, 현재 뷰포트 너비(`svw`, `lvw`, `dvw`)를 가져옵니다. 이 단위를 지원하지 않는 브라우저에서는 뷰포트 너비를 사용합니다.

### 화면 너비별 요소 너비

기본 클래스는 좁은 화면의 너비를 정하고 접두사 클래스는 지정한 너비부터 적용됩니다.

```html
<div class="w-full md:w-1/2 xl:w-1/3">카드</div>
```

## 제약 사항

- Framework는 모든 요소에 `box-sizing: border-box`를 설정하므로 너비에 안쪽 여백과 테두리가 포함됩니다.
- 분수와 백분율은 부모 너비를 기준으로 합니다. 인라인 요소에는 너비가 적용되지 않으므로 `inline-block` 같은 클래스로 블록 요소로 만드세요.
- 세로 스크롤바가 있는 창에서 `w-screen`는 페이지 영역보다 넓어 가로 스크롤이 생길 수 있습니다.
- 상태 접두사와 음수 값은 지원하지 않습니다.

## 관련 문서

- [최소 너비](/ko/utilities/sizes/min-width/)
- [최대 너비](/ko/utilities/sizes/max-width/)
- [높이](/ko/utilities/sizes/height/)
- [크기 척도](/ko/guide/size-and-type/scales/#기본-단위와-기본-척도)
- [요소의 표시 방식](/ko/utilities/layout/display/)
