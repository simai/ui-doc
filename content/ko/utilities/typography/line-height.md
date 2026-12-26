---
title: "줄 높이"
description: "글꼴 크기에 대한 배수 또는 척도 값으로 줄 높이를 지정합니다."
---

# 줄 높이

`line-*` 클래스는 줄 높이를 정합니다. 이름 있는 값(`line-tight`, `line-relaxed` 등)은 글꼴 크기의 배수이고 숫자 값(`line-1` … `line-12`)은 텍스트 척도의 단계입니다. 제목은 촘촘하게, 긴 문단은 넉넉하게 표시할 때 사용하세요.

## 예제

### 배수

배수로 지정한 줄 높이는 글꼴 크기와 함께 커집니다. 배경으로 줄의 높이를 확인할 수 있습니다.

:::example {id="utilities/typography/line-height" label="line-none … line-loose"}
:::

### 흐림 단계

척도 단계는 글꼴 크기에 관계없이 줄 높이를 지정합니다.

:::example {id="utilities/typography/line-height-scale" label="line-1/2 … line-8"}
:::

### 화면 너비

뷰포트 너비를 바꾸면 `md`부터 줄 간격이 넓어집니다.

:::example {id="utilities/typography/line-height-responsive" label="line-tight md:line-loose"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `line-1/4` | `line-height: var(--sf-text--height-1/4)` | — |
| `line-1/3` | `line-height: var(--sf-text--height-1/3)` | — |
| `line-1/2` | `line-height: var(--sf-text--height-1/2)` | — |
| `line-1` | `line-height: var(--sf-text--height-1)` | — |
| `line-2` | `line-height: var(--sf-text--height-2)` | — |
| `line-3` | `line-height: var(--sf-text--height-3)` | — |
| `line-4` | `line-height: var(--sf-text--height-4)` | — |
| `line-5` | `line-height: var(--sf-text--height-5)` | — |
| `line-6` | `line-height: var(--sf-text--height-6)` | — |
| `line-7` | `line-height: var(--sf-text--height-7)` | — |
| `line-8` | `line-height: var(--sf-text--height-8)` | — |
| `line-9` | `line-height: var(--sf-text--height-9)` | — |
| `line-10` | `line-height: var(--sf-text--height-10)` | — |
| `line-11` | `line-height: var(--sf-text--height-11)` | — |
| `line-12` | `line-height: var(--sf-text--height-12)` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:line-1/4`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-text--height-1/4` | `0.75rem; 적용 시작 너비 lg: var(--sf-b2)` |
| `--sf-text--height-1/3` | `1rem; 적용 시작 너비 lg: var(--sf-b6)` |
| `--sf-text--height-1/2` | `1rem; 적용 시작 너비 lg: 1.25rem` |
| `--sf-text--height-1` | `var(--sf-c0); 적용 시작 너비 lg: var(--sf-c2)` |
| `--sf-text--height-2` | `var(--sf-c2); 적용 시작 너비 lg: var(--sf-c4)` |
| `--sf-text--height-3` | `var(--sf-c2); 적용 시작 너비 lg: var(--sf-c8)` |
| `--sf-text--height-4` | `var(--sf-c4); 적용 시작 너비 lg: var(--sf-d0)` |
| `--sf-text--height-5` | `var(--sf-c6); 적용 시작 너비 lg: var(--sf-d2)` |
| `--sf-text--height-6` | `var(--sf-c8); 적용 시작 너비 lg: var(--sf-d3)` |
| `--sf-text--height-7` | `var(--sf-d0); 적용 시작 너비 lg: var(--sf-d5)` |
| `--sf-text--height-8` | `var(--sf-d2); 적용 시작 너비 lg: var(--sf-d8)` |
| `--sf-text--height-9` | `var(--sf-d3); 적용 시작 너비 lg: var(--sf-e0)` |
| `--sf-text--height-10` | `var(--sf-d5); 적용 시작 너비 lg: var(--sf-e2)` |
| `--sf-text--height-11` | `var(--sf-d6); 적용 시작 너비 lg: var(--sf-e3)` |
| `--sf-text--height-12` | `var(--sf-d8); 적용 시작 너비 lg: var(--sf-e5)` |
| `--sf-text-height-1/4` | `var(--sf-text--height-1\/4)` |
| `--sf-text-height-1/3` | `var(--sf-text--height-1\/3)` |
| `--sf-text-height-1/2` | `var(--sf-text--height-1\/2)` |
| `--sf-text-height-1` | `var(--sf-text--height-1)` |
| `--sf-text-height-2` | `var(--sf-text--height-2)` |
| `--sf-text-height-3` | `var(--sf-text--height-3)` |
| `--sf-text-height-4` | `var(--sf-text--height-4)` |
| `--sf-text-height-5` | `var(--sf-text--height-5)` |
| `--sf-text-height-6` | `var(--sf-text--height-6)` |
| `--sf-text-height-7` | `var(--sf-text--height-7)` |
| `--sf-text-height-8` | `var(--sf-text--height-8)` |
| `--sf-text-height-9` | `var(--sf-text--height-9)` |
| `--sf-text-height-10` | `var(--sf-text--height-10)` |
| `--sf-text-height-11` | `var(--sf-text--height-11)` |
| `--sf-text-height-12` | `var(--sf-text--height-12)` |

CSS에서 클래스 이름의 슬래시는 `var(--sf-text--height-1\/4)`처럼 이스케이프합니다.

## 사용 방법

| 클래스 | 배수 | 용도 |
|:---|:---|:---|
| `line-none` | 1 | 한 줄: 아이콘, 숫자, 버튼 |
| `line-tight` | 1,25 | 큰 제목 |
| `line-snug` | 1,375 | 소제목 |
| `line-normal` | 1,5 | 일반 본문 |
| `line-relaxed` | 1,625 | 긴 문단 |
| `line-loose` | 2 | 넓은 행간의 텍스트나 레이블 |

`text-*` 크기 클래스는 글꼴 크기와 줄 높이를 함께 지정합니다. 같은 번호의 `line-*`는 `text-*`와 줄 높이가 같습니다.

```html
<h1 class="text-10 line-tight">여러 줄 제목</h1>
<p class="line-relaxed measure">긴 기사 문단…</p>
```

## 제약 사항

- `text-*`와 `line-*`가 같은 레이어에서 `line-height`를 지정하므로 명시도가 같으면 뒤에 로드된 규칙이 우선합니다. 촘촘한 제목에는 `title-*` 또는 `text-* heading`가 더 안정적입니다.
- `line-1/3`와 `line-1/2`, `line-2`와 `line-3`는 각각 줄 높이가 같습니다.

## 관련 문서

- [텍스트 크기](/ko/utilities/typography/text-size/)
- [제목 크기](/ko/utilities/typography/title-size/)
- [타이포그래피](/ko/guide/size-and-type/typography/)
