---
title: "최대 높이"
description: "크기 척도, 부모 높이, 창 높이, 콘텐츠 높이를 기준으로 요소의 최대 높이를 지정합니다."
---

# 최대 높이

최대 높이 클래스는 `max-height`를 지정합니다. 콘텐츠에 따라 요소가 커질 수 있지만 지정한 값은 넘지 않습니다. 일정 범위를 벗어나면 안 되는 스크롤 목록, 패널, 드롭다운에 사용하세요.

## 예제

### 크기 척도

`max-h-a0` … `max-h-i9` 클래스는 크기 척도의 값으로 높이를 제한합니다. 예제에서는 `overflow-auto`를 함께 적용해 제한보다 큰 목록을 스크롤할 수 있게 했습니다.

:::example {id="utilities/sizes/max-height" label="크기 척도에 따른 제한"}
:::

### 부모 높이 및 0

점선 프레임은 `h-e6` 높이의 부모입니다. 제한이 없으면 목록이 부모 밖으로 넘치고 `max-h-full`가 있으면 안에서 스크롤됩니다. `max-h-0`와 `overflow-hidden`를 함께 쓰면 콘텐츠가 완전히 숨겨집니다.

:::example {id="utilities/sizes/max-height-full" label="max-h-full 및 max-h-0"}
:::

### 화면 너비

너비 접두사가 붙은 클래스는 지정한 너비부터 적용됩니다. 뷰포트 너비를 조절하면 `md`부터 목록 높이가 커집니다.

:::example {id="utilities/sizes/max-height-responsive" label="화면 너비에 따른 상한"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `max-h-full` | `max-height: 100%` | — |
| `max-h-screen` | `max-height: 100vh` | — |
| `max-h-min` | `max-height: -webkit-min-content; max-height: -moz-min-content; max-height: min-content` | — |
| `max-h-max` | `max-height: -webkit-max-content; max-height: -moz-max-content; max-height: max-content` | — |
| `max-h-fit` | `max-height: -webkit-fit-content; max-height: -moz-fit-content; max-height: fit-content` | — |
| `max-h-px` | `max-height: 1px` | — |
| `max-h-0` | `max-height: 0` | — |
| `max-h-{값}` | `max-height: var(--sf-{값})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:max-h-full`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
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

- 스크롤 목록이나 패널은 크기 척도의 상한과 `overflow-auto`를 함께 사용하세요.
- 부모 높이가 정해진 내부 블록: `max-h-full`.
- 대화상자 본문처럼 뷰포트보다 높아지면 안 되는 블록: `max-h-screen`.
- `max-h-min`, `max-h-max`, `max-h-fit`는 플렉스와 그리드처럼 요소가 늘어날 수 있는 배치에서 최대 높이를 콘텐츠 높이로 제한합니다.
- `max-h-px`는 요소를 1픽셀로, `max-h-0`는 0으로 줄입니다.

```html
<ul class="max-h-f0 overflow-auto">
  <li>…</li>
</ul>

<div class="max-h-screen overflow-auto">대화상자 본문</div>
```

### 화면 너비에 따른 상한

```html
<div class="max-h-e0 md:max-h-f0 overflow-auto">…</div>
```

## 제약 사항

- 최대 높이만으로 콘텐츠를 스크롤하거나 자르지 않습니다. [넘치는 콘텐츠 처리](/ko/utilities/layout/overflow/) 클래스가 없으면 콘텐츠가 밖으로 넘칩니다.
- 부모 높이가 지정되지 않으면 `max-h-full`는 적용되지 않습니다.
- `max-h-screen`는 뷰포트 높이(`100vh`)입니다. 모바일 브라우저의 주소 표시줄이 보일 때는 실제 보이는 영역보다 클 수 있습니다.
- 최소 높이가 최대 높이보다 우선합니다.
- 상태 접두사와 음수 값은 지원하지 않습니다.

## 관련 문서

- [높이](/ko/utilities/sizes/height/)
- [최소 높이](/ko/utilities/sizes/min-height/)
- [넘치는 콘텐츠 처리](/ko/utilities/layout/overflow/)
- [크기 척도](/ko/guide/size-and-type/scales/#기본-단위와-기본-척도)
