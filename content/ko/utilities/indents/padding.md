---
title: "안쪽 여백"
description: "콘텐츠와 요소 가장자리 사이의 거리를 모든 면, 한 면 또는 축별로 지정합니다."
---

# 안쪽 여백

`p-*` 클래스는 `padding` 속성으로 콘텐츠와 요소 가장자리 사이의 공간을 지정합니다. 이 영역은 요소의 테두리 안쪽에 있으며 배경이 칠해집니다. 카드, 버튼, 셀처럼 콘텐츠가 경계에 붙지 않아야 하는 블록에 사용하세요.

## 예제

### 여백 척도

점선은 클래스가 적용된 요소의 테두리이고 어두운 블록은 콘텐츠입니다. 그 사이의 밝은 띠가 안쪽 여백입니다.

:::example {id="utilities/indents/padding" label="p-0 … p-4"}
:::

### 한 방향 또는 한 축

`p-top-*`와 `p-bottom-*`는 위와 아래, `p-inline-start-*`와 `p-inline-end-*`는 줄의 시작과 끝에 여백을 지정합니다. `p-x-*`와 `p-y-*`는 인라인 축과 블록 축 양쪽에 각각 적용합니다.

:::example {id="utilities/indents/padding-sides" label="방향과 축"}
:::

### 줄의 시작과 끝

`inline-start`와 `inline-end`는 텍스트 방향을 따릅니다. `dir="rtl"`에서는 줄 시작이 오른쪽이므로 여백도 오른쪽에 생깁니다.

:::example {id="utilities/indents/padding-direction" label="p-inline-start 안의 LTR 및 RTL"}
:::

### 고정 척도

`p-a4`, `p-c4` 형태의 클래스는 `--sf-a0` … `--sf-i9` 크기 척도의 값을 사용하므로 화면 너비에 따라 바뀌지 않습니다.

:::example {id="utilities/indents/padding-ext" label="p-a4 … p-d0"}
:::

### 화면 너비

너비 접두사가 붙은 클래스는 지정한 너비부터 적용됩니다. 뷰포트 너비를 조절하면 `md`부터 프레임 안쪽 여백이 넓어집니다.

:::example {id="utilities/indents/padding-responsive" label="p-1 md:p-5"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `p-{값}` | `padding: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-top-{값}` | `padding-top: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-inline-end-{값}` | `padding-inline-end: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-bottom-{값}` | `padding-bottom: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-x-{값}` | `padding-inline-start: var(--sf-space-{값}); padding-inline-end: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-y-{값}` | `padding-top: var(--sf-space-{값}); padding-bottom: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-inline-start-{값}` | `padding-inline-start: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:p-0`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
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

기본 척도 `p-0` … `p-8`는 `--sf-space-*` 토큰을 참조합니다. `m-*`, `gap-*` 및 `space-*`와 조화를 이루며 `lg`부터 커집니다. 좁은 화면에서는 `1/3`와 `1/2`, `2`와 `3`, `5`와 `6`가 각각 같은 여백을 만듭니다.

고정 척도(`p-a0` … `p-i9`)는 화면 너비와 관계없이 같은 척도의 크기에 여백을 맞춰야 할 때 사용합니다. `p-{크기}`와 네 방향을 지원하지만 축 클래스 `p-x-*`와 `p-y-*`는 없습니다.

### 방향

좌우 여백에는 `inline-start`, `inline-end` 또는 `p-x-*`를 쓰세요. 오른쪽에서 왼쪽으로 쓰는 문서에서도 마크업을 그대로 사용할 수 있습니다.

```html
<div class="p-2">카드</div>
<button type="button" class="p-x-3 p-y-1">버튼</button>
<div class="p-top-4 p-inline-end-1/2">방향별 여백</div>
<div class="p-e2">고정 척도의 여백</div>
```

### 화면 너비별 여백

```html
<section class="p-2 md:p-4">
  좁은 화면에서는 촘촘하게, 지정한 너비부터는 넉넉하게 md
</section>
```

## 제약 사항

- 안쪽 여백에는 음수를 사용할 수 없습니다. `padding` 값은 0 이상이어야 합니다.
- 이 클래스에는 상태 접두사가 없습니다. `hover:p-1`와 같은 클래스는 존재하지 않습니다.

## 관련 문서

- [바깥 여백](/ko/utilities/indents/margin/)
- [항목 사이 간격](/ko/utilities/indents/space/)
