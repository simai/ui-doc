---
title: "스크롤 안쪽 여백"
description: "스크롤 영역의 대상 위치를 가장자리에서 안쪽으로 옮겨 고정 헤더나 피드 시작 부분에 여백을 둡니다."
---

# 스크롤 안쪽 여백

`scroll-p*` 클래스는 `scroll-padding`를 지정합니다. 앵커 링크나 `scrollIntoView` 또는 스크롤 스냅으로 대상에 이동할 때 고려하는 스크롤 영역 안쪽의 여백입니다. 고정 헤더가 있는 페이지처럼 모든 항목에 같은 여백이 필요하면 컨테이너에 적용하세요.

## 예제

두 피드를 가로로 스크롤하세요. 클래스가 없으면 카드가 피드 가장자리에 붙습니다. 피드에 `scroll-p-inline-start-4`를 적용하면 줄 시작 쪽에 여백을 두고 멈춥니다.

:::example {id="utilities/overscroll/scroll-padding" label="피드 가장자리의 스냅 여백"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `scroll-p-{값}` | `scroll-padding: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-top-{값}` | `scroll-padding-top: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-inline-end-{값}` | `scroll-padding-inline-end: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-bottom-{값}` | `scroll-padding-bottom: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-inline-start-{값}` | `scroll-padding-inline-start: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-x-{값}` | `scroll-padding-inline-end: var(--sf-space-{값}); scroll-padding-inline-start: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-y-{값}` | `scroll-padding-top: var(--sf-space-{값}); scroll-padding-bottom: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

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

### 컨테이너 여백과 개별 요소 여백

`scroll-padding`는 스크롤 영역에 적용하며 모든 항목에 영향을 줍니다. [스크롤 바깥 여백](/ko/utilities/overscroll/scroll-margin/)는 개별 요소에 적용합니다. 고정 헤더가 있는 페이지에서는 루트 요소에 클래스 하나를 적용하는 편이 간단합니다.

```html
<html class="scroll-p-top-8">
```

### 방향과 척도

| 패턴 | 방향 |
| :--- | :--- |
| `scroll-p-{값}` | 모든 방향 |
| `scroll-p-top-{값}`, `scroll-p-bottom-{값}` | 위쪽 또는 아래쪽 |
| `scroll-p-y-{값}` | 위아래 |
| `scroll-p-inline-start-{값}`, `scroll-p-inline-end-{값}` | 줄의 시작과 끝 |
| `scroll-p-x-{값}` | 줄의 시작과 끝 |

이름은 일반 여백 `p-*`와 같은 방식으로 구성됩니다. `scroll-pt-*`, `scroll-pb-*`, `scroll-py-*`, `scroll-pl-*`, `scroll-pr-*`, `scroll-px-*`는 기본 척도의 기존 축약형이며 2027-01-01까지 동작합니다.

기본 척도의 여백 단계는 `0`, `1/4`, `1/3`, `1/2`, `1` … `8`입니다. 토큰 `--sf-space-*`는 넓은 화면에서 커집니다. 확장 척도는 고정된 크기 토큰 `a0` … `i9`를 사용하며 음수 클래스 `-scroll-p-*`도 포함합니다. 줄 방향은 `scroll-p-inline-start-*`와 `scroll-p-inline-end-*`로 표기하며 `scroll-py-*`와 `scroll-px-*` 클래스는 없습니다.

```html
<div class="overflow-auto snap-x snap-mandatory scroll-p-inline-start-c6">…</div>
```

## 제약 사항

- `scroll-p-inline-start-*`와 `scroll-p-inline-end-*`는 왼쪽과 오른쪽이 아닌 논리 방향(`scroll-padding-inline-start`와 `-end`)을 지정하므로 오른쪽에서 왼쪽으로 쓰면 방향이 바뀝니다.
- 이 여백은 요소로 스크롤할 때만 적용됩니다. 내부 콘텐츠 배치에는 영향을 주지 않습니다. 블록 안쪽의 여백에는 [안쪽 여백](/ko/utilities/indents/padding/)를 사용하세요.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [스크롤 바깥 여백](/ko/utilities/overscroll/scroll-margin/)
- [스크롤 스냅 유형](/ko/utilities/overscroll/scroll-snap-type/)
