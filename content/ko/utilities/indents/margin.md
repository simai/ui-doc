---
title: "바깥 여백"
description: "요소 바깥의 여백을 모든 면, 한 면 또는 한 축에 지정합니다. 음수와 자동 여백도 지원합니다."
---

# 바깥 여백

`m-*` 클래스는 요소 바깥 공간인 `margin` 속성을 지정해 이웃 요소나 부모 경계와의 거리를 조절합니다. 블록 주변에 공간을 두거나 `auto`로 가장자리에 붙이거나 음수 여백으로 이동할 때 사용하세요.

## 예제

### 여백 척도

점선 프레임 안에 어두운 블록이 있습니다. 두 요소 사이의 밝은 띠가 바깥 여백입니다. 각 예제 위의 레이블은 어두운 블록에 적용한 클래스입니다.

:::example {id="utilities/indents/margin" label="m-0 … m-4"}
:::

### 한 방향 또는 한 축

`m-top-*`와 `m-bottom-*`는 위와 아래, `m-inline-start-*`와 `m-inline-end-*`는 줄의 시작과 끝에 여백을 지정합니다. `m-inline-*`와 `m-block-*`는 인라인 축과 블록 축 양쪽에 각각 적용합니다.

:::example {id="utilities/indents/margin-sides" label="방향과 축"}
:::

### 줄의 시작과 끝

`inline-start`와 `inline-end`는 텍스트 방향을 따릅니다. `dir="rtl"`에서는 줄 시작이 오른쪽이므로 여백도 오른쪽에 생깁니다.

:::example {id="utilities/indents/margin-direction" label="m-inline-start 안의 LTR 및 RTL"}
:::

### 음수 여백

이름 앞에 마이너스가 붙은 클래스는 요소를 이웃 블록과 겹치게 하거나 부모 경계 밖으로 끌어냅니다.

:::example {id="utilities/indents/margin-negative" label="-m-top-3 및 -m-inline-start-3"}
:::

### 자동 여백

`auto`는 해당 방향의 남은 공간을 차지합니다. 너비가 정해진 블록을 중앙에 놓거나 플렉스 항목을 반대쪽 가장자리에 붙일 수 있습니다.

:::example {id="utilities/indents/margin-auto" label="m-inline-auto, m-inline-start-auto, m-top-auto"}
:::

### 고정 척도

`m-a4`, `m-c4` 형태의 클래스는 `--sf-a0` … `--sf-i9` 크기 척도의 값을 사용하므로 화면 너비에 따라 바뀌지 않습니다.

:::example {id="utilities/indents/margin-ext" label="m-a4 … m-d0"}
:::

### 화면 너비

화면 너비 접두사를 붙이면 지정한 너비부터 클래스가 적용됩니다. 뷰포트 너비를 바꿔 보세요. `md`부터 블록 주변 여백이 넓어집니다.

:::example {id="utilities/indents/margin-responsive" label="m-1 md:m-5"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `m-{값}` | `margin: var(--sf-space-{값})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-top-{값}` | `margin-top: var(--sf-space-{값})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-end-{값}` | `margin-inline-end: var(--sf-space-{값})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-bottom-{값}` | `margin-bottom: var(--sf-space-{값})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-start-{값}` | `margin-inline-start: var(--sf-space-{값})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-{값}` | `margin-left: var(--sf-space-{값}); margin-right: var(--sf-space-{값}); margin-inline: var(--sf-space-{값})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-block-{값}` | `margin-top: var(--sf-space-{값}); margin-bottom: var(--sf-space-{값}); margin-block: var(--sf-space-{값})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-0` | `margin: calc(0rem - var(--sf-space-0))` | — |
| `-m-top-0` | `margin-top: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-end-0` | `margin-inline-end: calc(0rem - var(--sf-space-0))` | — |
| `-m-bottom-0` | `margin-bottom: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-start-0` | `margin-inline-start: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-0` | `margin-left: calc(0rem - var(--sf-space-0)); margin-right: calc(0rem - var(--sf-space-0)); margin-inline: calc(0rem - var(--sf-space-0))` | — |
| `-m-block-0` | `margin-top: calc(0rem - var(--sf-space-0)); margin-bottom: calc(0rem - var(--sf-space-0)); margin-block: calc(0rem - var(--sf-space-0))` | — |
| `-m-{값}` | `margin: calc(0rem - var(--sf-space-{값}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-top-{값}` | `margin-top: calc(0rem - var(--sf-space-{값}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-end-{값}` | `margin-inline-end: calc(0rem - var(--sf-space-{값}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-bottom-{값}` | `margin-bottom: calc(0rem - var(--sf-space-{값}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-start-{값}` | `margin-inline-start: calc(0rem - var(--sf-space-{값}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-{값}` | `margin-left: calc(0rem - var(--sf-space-{값})); margin-right: calc(0rem - var(--sf-space-{값})); margin-inline: calc(0rem - var(--sf-space-{값}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-block-{값}` | `margin-top: calc(0rem - var(--sf-space-{값})); margin-bottom: calc(0rem - var(--sf-space-{값})); margin-block: calc(0rem - var(--sf-space-{값}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:m-auto`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-space-auto` | `auto` |
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; 적용 시작 너비 lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; 적용 시작 너비 lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; 적용 시작 너비 lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); 적용 시작 너비 lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); 적용 시작 너비 lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); 적용 시작 너비 lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); 적용 시작 너비 lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); 적용 시작 너비 lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); 적용 시작 너비 lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); 적용 시작 너비 lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); 적용 시작 너비 lg: var(--sf-e0)` |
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

CSS에서 클래스 이름의 슬래시는 `var(--sf-space-1\/4)`처럼 이스케이프합니다.

## 사용 방법

### 척도 선택하기

기본 척도 `m-0` … `m-8`는 `--sf-space-*` 토큰을 참조합니다. `p-*`, `gap-*` 및 `space-*`와 조화를 이루며 `lg`부터 커지므로 접두사가 없어도 넓은 화면에서 여백이 늘어납니다. 좁은 화면에서는 일부 단계의 값이 같습니다. `1/3`와 `1/2`, `2`와 `3`, `5`와 `6`는 각각 같은 여백을 만듭니다.

고정 척도(`m-a0` … `m-i9`)는 화면 너비와 관계없이 같은 척도의 너비, 높이 또는 반경에 여백을 맞춰야 할 때 사용합니다. 네 방향과 음수 값을 지원하지만 축 클래스 `m-inline-*`와 `m-block-*`는 없습니다.

### 방향

좌우 여백은 물리 방향 대신 `inline-start`와 `inline-end`로 지정하세요. 그러면 오른쪽에서 왼쪽으로 쓰는 언어에서도 마크업을 바꾸지 않아도 됩니다.

```html
<div class="m-bottom-3">아래 여백이 있는 문단</div>
<span class="m-inline-start-1">텍스트 뒤의 아이콘</span>
<section class="m-block-4">위아래 여백이 있는 섹션</section>
```

### 가운데 정렬 및 가장자리에 붙이기

```html
<div class="w-f4 m-inline-auto">가운데 정렬된 블록</div>

<div class="flex gap-1">
  <a href="#">섹션</a>
  <a href="#">섹션</a>
  <button type="button" class="m-inline-start-auto">로그인</button>
</div>
```

### 음수 여백

음수 여백은 요소를 부모의 안쪽 여백 밖으로 이동시키거나 다른 요소와 겹치게 합니다. 카드 이미지를 카드 전체 너비로 표시할 때 쓸 수 있습니다. 너비 접두사는 마이너스 앞에 놓습니다. 예: `md:-m-top-2`.

```html
<div class="p-3">
  <img class="-m-inline-3 -m-top-3" src="cover.jpg" alt="">
  <p>카드 텍스트</p>
</div>
```

## 제약 사항

- `-m-auto`, `-m-top-auto`, `-m-inline-auto` 등 음수 `auto` 클래스는 CSS에 있지만 값이 유효하지 않아 브라우저가 선언을 무시하고 여백은 0이 됩니다. 이 클래스는 사용하지 마세요.
- 일반 흐름에서는 이웃 블록의 세로 바깥 여백이 상쇄되어 합계가 아닌 둘 중 큰 값만 남습니다. 플렉스 및 그리드 컨테이너에서는 바깥 여백이 상쇄되지 않습니다.
- 이 클래스에는 상태 접두사가 없습니다. `hover:m-1`와 같은 클래스는 존재하지 않습니다.

## 관련 문서

- [안쪽 여백](/ko/utilities/indents/padding/)
- [항목 사이 간격](/ko/utilities/indents/space/)
- [요소의 표시 방식](/ko/utilities/layout/display/)
