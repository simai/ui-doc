---
title: "제목 크기"
description: "어떤 요소에든 제목용 글자 크기와 촘촘한 줄 높이를 적용합니다."
---

# 제목 크기

`title-1`부터 `title-12`까지는 `text-*`의 같은 단계와 글자 크기는 같고, 여러 줄의 큰 제목에 맞게 줄 높이가 더 낮습니다. `title-7`부터 `title-12`까지는 `h1`보다 큰 단계로 배너나 첫 화면에 적합합니다. 제목의 크기, 글꼴, 굵기, 여백까지 모두 적용하려면 `sf-h-1`부터 `sf-h-6`까지의 클래스를 사용하세요.

## 예제

### 흐림 단계

왼쪽 레이블은 예제에 적용된 클래스입니다.

:::example {id="utilities/typography/title-size" label="title-1 … title-12"}
:::

### 본문 크기와 비교

글자 크기는 같지만 `title-5`의 줄 간격은 더 좁습니다.

:::example {id="utilities/typography/title-size-compare" label="text-5 및 title-5"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `title-1` | `font-size: var(--sf-text--size-1); line-height: var(--sf-title--height-1)` | — |
| `title-2` | `font-size: var(--sf-text--size-2); line-height: var(--sf-title--height-2)` | — |
| `title-3` | `font-size: var(--sf-text--size-3); line-height: var(--sf-title--height-3)` | — |
| `title-4` | `font-size: var(--sf-text--size-4); line-height: var(--sf-title--height-4)` | — |
| `title-5` | `font-size: var(--sf-text--size-5); line-height: var(--sf-title--height-5)` | — |
| `title-6` | `font-size: var(--sf-text--size-6); line-height: var(--sf-title--height-6)` | — |
| `title-7` | `font-size: var(--sf-text--size-7); line-height: var(--sf-title--height-7)` | — |
| `title-8` | `font-size: var(--sf-text--size-8); line-height: var(--sf-title--height-8)` | — |
| `title-9` | `font-size: var(--sf-text--size-9); line-height: var(--sf-title--height-9)` | — |
| `title-10` | `font-size: var(--sf-text--size-10); line-height: var(--sf-title--height-10)` | — |
| `title-11` | `font-size: var(--sf-text--size-11); line-height: var(--sf-title--height-11)` | — |
| `title-12` | `font-size: var(--sf-text--size-12); line-height: var(--sf-title--height-12)` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-text--size-1` | `var(--sf-b4); 적용 시작 너비 lg: var(--sf-b6)` |
| `--sf-title--height-1` | `var(--sf-b6); 적용 시작 너비 lg: var(--sf-b8)` |
| `--sf-text--size-2` | `var(--sf-b6); 적용 시작 너비 lg: var(--sf-c0)` |
| `--sf-title--height-2` | `var(--sf-b8); 적용 시작 너비 lg: var(--sf-c2)` |
| `--sf-text--size-3` | `var(--sf-b8); 적용 시작 너비 lg: var(--sf-c2)` |
| `--sf-title--height-3` | `var(--sf-c0); 적용 시작 너비 lg: var(--sf-c4)` |
| `--sf-text--size-4` | `var(--sf-c0); 적용 시작 너비 lg: var(--sf-c4)` |
| `--sf-title--height-4` | `var(--sf-c2); 적용 시작 너비 lg: var(--sf-c6)` |
| `--sf-text--size-5` | `var(--sf-c1); 적용 시작 너비 lg: var(--sf-c6)` |
| `--sf-title--height-5` | `var(--sf-c3); 적용 시작 너비 lg: var(--sf-c8)` |
| `--sf-text--size-6` | `var(--sf-c2); 적용 시작 너비 lg: var(--sf-c8)` |
| `--sf-title--height-6` | `var(--sf-c4); 적용 시작 너비 lg: var(--sf-d0)` |
| `--sf-text--size-7` | `var(--sf-c4); 적용 시작 너비 lg: var(--sf-d0)` |
| `--sf-title--height-7` | `var(--sf-c6); 적용 시작 너비 lg: var(--sf-d2)` |
| `--sf-text--size-8` | `var(--sf-c6); 적용 시작 너비 lg: var(--sf-d2)` |
| `--sf-title--height-8` | `var(--sf-c8); 적용 시작 너비 lg: var(--sf-d4)` |
| `--sf-text--size-9` | `var(--sf-c8); 적용 시작 너비 lg: var(--sf-d4)` |
| `--sf-title--height-9` | `var(--sf-d0); 적용 시작 너비 lg: var(--sf-d6)` |
| `--sf-text--size-10` | `var(--sf-d0); 적용 시작 너비 lg: var(--sf-d6)` |
| `--sf-title--height-10` | `var(--sf-d2); 적용 시작 너비 lg: var(--sf-d9)` |
| `--sf-text--size-11` | `var(--sf-d1); 적용 시작 너비 lg: var(--sf-d8)` |
| `--sf-title--height-11` | `var(--sf-d3); 적용 시작 너비 lg: var(--sf-e0)` |
| `--sf-text--size-12` | `var(--sf-d2); 적용 시작 너비 lg: var(--sf-e0)` |
| `--sf-title--height-12` | `var(--sf-d4); 적용 시작 너비 lg: var(--sf-e2)` |

## 사용 방법

`h1`부터 `h6`까지의 요소에는 기본 크기가 있습니다. `h1`은 `title-6`, `h2`는 `title-5`, `h3`은 `title-3`, `h4`는 `title-2`, `h5`과 `h6`는 `title-1`([제목 크기 척도](/ko/guide/size-and-type/typography/#제목-척도))에 해당합니다. 문서 구조에 맞춰 제목 수준을 고르세요. 다른 수준의 제목처럼 보이게 하려면 `sf-h-1`부터 `sf-h-6`까지의 클래스를 사용하세요. `title-*`는 글자 크기와 줄 높이만 바꿉니다. 다음은 큰 배너 제목의 예입니다.

```html
<h2 class="title-8 weight-bold">랜딩 페이지의 섹션 제목</h2>
<p class="sf-h-3">3단계 제목처럼 표시한 캡션</p>
```

`h1`부터 `h6`까지의 크기와 줄 높이는 `--sf-heading-{N}--size`와 `--sf-heading-{N}--height` 토큰으로 지정합니다. 프로젝트 전체의 제목을 바꾸려면 테마에서 이 토큰을 재정의하세요. 기본 스타일의 `sf-h-1`부터 `sf-h-6`까지는 해당 수준 제목의 크기, 글꼴, 굵기, 여백을 모두 적용합니다.

## 제약 사항

- 클래스는 모양만 바꿉니다. 화면 읽기 프로그램은 `h1`부터 `h6`까지의 태그로 제목을 구분합니다.
- 화면 너비 및 상태 접두사는 없습니다.

## 관련 문서

- [텍스트 크기](/ko/utilities/typography/text-size/)
- [줄 높이](/ko/utilities/typography/line-height/)
- [타이포그래피](/ko/guide/size-and-type/typography/)
