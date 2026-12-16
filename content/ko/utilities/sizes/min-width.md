---
title: "최소 너비"
description: "부모나 콘텐츠 너비보다 좁아지지 않도록 설정하거나 플렉스의 자동 최소 너비를 해제합니다."
---

# 최소 너비

최소 너비 클래스는 `min-width`를 지정합니다. 요소는 더 넓어질 수 있지만 지정한 값보다 좁아지지 않습니다. 플렉스 항목을 줄여 긴 텍스트를 말줄임표로 표시하려면 보통 `min-w-0`를 사용합니다.

## 예제

### 플렉스 행에서 말줄임표 표시

플렉스 항목은 기본적으로 콘텐츠보다 좁아지지 않습니다. 따라서 긴 파일 이름이 줄지 않고 레이블을 밖으로 밀어냅니다. `min-w-0`를 적용하면 항목이 줄어들고 텍스트에 말줄임표가 표시됩니다.

:::example {id="utilities/sizes/min-width" label="min-w-0 플렉스 행에서"}
:::

### 콘텐츠와 부모의 너비

점선 프레임은 부모입니다. 모든 예제의 너비는 `w-0`이고 실제 너비는 최솟값으로 정해집니다. `min-w-min`는 가장 긴 단어, `min-w-max`는 부모보다 길어도 전체 텍스트 한 줄, `min-w-fit`는 부모를 넘지 않는 텍스트 줄, `min-w-full`는 부모 너비를 따릅니다.

:::example {id="utilities/sizes/min-width-content" label="min-w-min, min-w-max, min-w-fit 및 min-w-full"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `min-w-min` | `min-width: -webkit-min-content; min-width: -moz-min-content; min-width: min-content` | — |
| `min-w-max` | `min-width: -webkit-max-content; min-width: -moz-max-content; min-width: max-content` | — |
| `min-w-fit` | `min-width: -webkit-fit-content; min-width: -moz-fit-content; min-width: fit-content` | — |
| `min-w-full` | `min-width: 100%` | — |
| `min-w-0` | `min-width: 0` | — |
| `min-w-measure-20` | `min-width: var(--sf-measure-20)` | — |
| `min-w-measure-28` | `min-width: var(--sf-measure-28)` | — |
| `min-w-measure-36` | `min-width: var(--sf-measure-36)` | — |
| `min-w-measure-44` | `min-width: var(--sf-measure-44)` | — |
| `min-w-measure-52` | `min-width: var(--sf-measure-52)` | — |
| `min-w-measure-64` | `min-width: var(--sf-measure-64)` | — |
| `min-w-measure-80` | `min-width: var(--sf-measure-80)` | — |
| `min-w-measure-96` | `min-width: var(--sf-measure-96)` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:min-w-min`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |

## 사용 방법

### 값 선택하기

- 줄이거나 줄바꿈해야 하는 텍스트가 있는 플렉스 또는 그리드 항목: `min-w-0`.
- 텍스트가 줄바꿈되면 안 되는 버튼이나 레이블: `min-w-max`.
- 스크롤 컨테이너 안의 표처럼 부모보다 좁아지면 안 되는 요소: `min-w-full`.

```html
<div class="flex items-center gap-2">
  <img class="w-c0 h-c0" src="file.svg" alt="">
  <div class="flex-1 min-w-0">
    <p class="truncate">아주 긴 파일 이름.pdf</p>
  </div>
  <span>PDF</span>
</div>

<div class="overflow-x-auto">
  <table class="min-w-full">…</table>
</div>
```

### 화면 너비에 따른 하한

화면 너비 접두사가 있으면 지정한 너비부터 클래스가 적용됩니다.

```html
<div class="min-w-0 md:min-w-max">…</div>
```

## 제약 사항

- 이 그룹에는 크기 척도 단계가 없습니다. 정확한 너비는 [너비](/ko/utilities/sizes/width/) 클래스로 지정하세요.
- 최소 너비는 너비 및 최대 너비보다 우선합니다.
- `min-w-max`와 `min-w-full`는 요소가 부모 밖으로 넘치게 할 수 있습니다. 좁은 화면에서는 가로 스크롤이 생깁니다.
- 이 유틸리티에는 상태 접두사가 없습니다.

## 관련 문서

- [너비](/ko/utilities/sizes/width/)
- [최대 너비](/ko/utilities/sizes/max-width/)
- [최소 높이](/ko/utilities/sizes/min-height/)
- [텍스트 자르기](/ko/utilities/typography/text-overflow/)
- [플렉스 속성 조합](/ko/utilities/flex/flexibility/)
