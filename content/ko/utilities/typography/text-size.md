---
title: "텍스트 크기"
description: "텍스트 척도에 따라 글자 크기와 줄 높이를 함께 지정합니다."
---

# 텍스트 크기

`text-*` 클래스는 `text-1/4`부터 `text-12`까지 텍스트 척도에 따라 글자 크기와 줄 높이를 함께 지정합니다. `text-1`는 기본 본문 크기입니다.

## 예제

### 텍스트 크기 척도

왼쪽 레이블은 예제에 적용된 클래스입니다.

:::example {id="utilities/typography/text-size" label="text-1/4 … text-12"}
:::

### 제목

`heading`를 `text-1`부터 `text-12`까지의 클래스와 함께 사용하면 같은 크기 단계의 제목에 해당하는 촘촘한 줄 높이가 적용됩니다.

:::example {id="utilities/typography/text-size-heading" label="text-6 및 text-6 heading"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `text-1/4` | `font-size: var(--sf-text--size-1/4); line-height: var(--sf-text--height-1/4)` | — |
| `text-1/3` | `font-size: var(--sf-text--size-1/3); line-height: var(--sf-text--height-1/3)` | — |
| `text-1/2` | `font-size: var(--sf-text--size-1/2); line-height: var(--sf-text--height-1/2)` | — |
| `text-1` | `font-size: var(--sf-text--size-1); line-height: var(--sf-text--height-1); .text-1.heading { line-height: var(--sf-title--height-1) }` | — |
| `text-2` | `font-size: var(--sf-text--size-2); line-height: var(--sf-text--height-2); .text-2.heading { line-height: var(--sf-title--height-2) }` | — |
| `text-3` | `font-size: var(--sf-text--size-3); line-height: var(--sf-text--height-3); .text-3.heading { line-height: var(--sf-title--height-3) }` | — |
| `text-4` | `font-size: var(--sf-text--size-4); line-height: var(--sf-text--height-4); .text-4.heading { line-height: var(--sf-title--height-4) }` | — |
| `text-5` | `font-size: var(--sf-text--size-5); line-height: var(--sf-text--height-5); .text-5.heading { line-height: var(--sf-title--height-5) }` | — |
| `text-6` | `font-size: var(--sf-text--size-6); line-height: var(--sf-text--height-6); .text-6.heading { line-height: var(--sf-title--height-6) }` | — |
| `text-7` | `font-size: var(--sf-text--size-7); line-height: var(--sf-text--height-7); .text-7.heading { line-height: var(--sf-title--height-7) }` | — |
| `text-8` | `font-size: var(--sf-text--size-8); line-height: var(--sf-text--height-8); .text-8.heading { line-height: var(--sf-title--height-8) }` | — |
| `text-9` | `font-size: var(--sf-text--size-9); line-height: var(--sf-text--height-9); .text-9.heading { line-height: var(--sf-title--height-9) }` | — |
| `text-10` | `font-size: var(--sf-text--size-10); line-height: var(--sf-text--height-10); .text-10.heading { line-height: var(--sf-title--height-10) }` | — |
| `text-11` | `font-size: var(--sf-text--size-11); line-height: var(--sf-text--height-11); .text-11.heading { line-height: var(--sf-title--height-11) }` | — |
| `text-12` | `font-size: var(--sf-text--size-12); line-height: var(--sf-text--height-12); .text-12.heading { line-height: var(--sf-title--height-12) }` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-text--size-1/4` | `0.625rem; 적용 시작 너비 lg: var(--sf-b0)` |
| `--sf-text--height-1/4` | `0.75rem; 적용 시작 너비 lg: var(--sf-b2)` |
| `--sf-text--size-1/3` | `0.75rem; 적용 시작 너비 lg: var(--sf-b2)` |
| `--sf-text--height-1/3` | `1rem; 적용 시작 너비 lg: var(--sf-b6)` |
| `--sf-text--size-1/2` | `0.75rem; 적용 시작 너비 lg: 0.875rem` |
| `--sf-text--height-1/2` | `1rem; 적용 시작 너비 lg: 1.25rem` |
| `--sf-text--size-1` | `var(--sf-b4); 적용 시작 너비 lg: var(--sf-b6)` |
| `--sf-text--height-1` | `var(--sf-c0); 적용 시작 너비 lg: var(--sf-c2)` |
| `--sf-text--size-2` | `var(--sf-b6); 적용 시작 너비 lg: var(--sf-c0)` |
| `--sf-text--height-2` | `var(--sf-c2); 적용 시작 너비 lg: var(--sf-c4)` |
| `--sf-text--size-3` | `var(--sf-b8); 적용 시작 너비 lg: var(--sf-c2)` |
| `--sf-text--height-3` | `var(--sf-c2); 적용 시작 너비 lg: var(--sf-c8)` |
| `--sf-text--size-4` | `var(--sf-c0); 적용 시작 너비 lg: var(--sf-c4)` |
| `--sf-text--height-4` | `var(--sf-c4); 적용 시작 너비 lg: var(--sf-d0)` |
| `--sf-text--size-5` | `var(--sf-c1); 적용 시작 너비 lg: var(--sf-c6)` |
| `--sf-text--height-5` | `var(--sf-c6); 적용 시작 너비 lg: var(--sf-d2)` |
| `--sf-text--size-6` | `var(--sf-c2); 적용 시작 너비 lg: var(--sf-c8)` |
| `--sf-text--height-6` | `var(--sf-c8); 적용 시작 너비 lg: var(--sf-d3)` |
| `--sf-text--size-7` | `var(--sf-c4); 적용 시작 너비 lg: var(--sf-d0)` |
| `--sf-text--height-7` | `var(--sf-d0); 적용 시작 너비 lg: var(--sf-d5)` |
| `--sf-text--size-8` | `var(--sf-c6); 적용 시작 너비 lg: var(--sf-d2)` |
| `--sf-text--height-8` | `var(--sf-d2); 적용 시작 너비 lg: var(--sf-d8)` |
| `--sf-text--size-9` | `var(--sf-c8); 적용 시작 너비 lg: var(--sf-d4)` |
| `--sf-text--height-9` | `var(--sf-d3); 적용 시작 너비 lg: var(--sf-e0)` |
| `--sf-text--size-10` | `var(--sf-d0); 적용 시작 너비 lg: var(--sf-d6)` |
| `--sf-text--height-10` | `var(--sf-d5); 적용 시작 너비 lg: var(--sf-e2)` |
| `--sf-text--size-11` | `var(--sf-d1); 적용 시작 너비 lg: var(--sf-d8)` |
| `--sf-text--height-11` | `var(--sf-d6); 적용 시작 너비 lg: var(--sf-e3)` |
| `--sf-text--size-12` | `var(--sf-d2); 적용 시작 너비 lg: var(--sf-e0)` |
| `--sf-text--height-12` | `var(--sf-d8); 적용 시작 너비 lg: var(--sf-e5)` |
| `--sf-title--height-1` | `var(--sf-b6); 적용 시작 너비 lg: var(--sf-b8)` |
| `--sf-title--height-2` | `var(--sf-b8); 적용 시작 너비 lg: var(--sf-c2)` |
| `--sf-title--height-3` | `var(--sf-c0); 적용 시작 너비 lg: var(--sf-c4)` |
| `--sf-title--height-4` | `var(--sf-c2); 적용 시작 너비 lg: var(--sf-c6)` |
| `--sf-title--height-5` | `var(--sf-c3); 적용 시작 너비 lg: var(--sf-c8)` |
| `--sf-title--height-6` | `var(--sf-c4); 적용 시작 너비 lg: var(--sf-d0)` |
| `--sf-title--height-7` | `var(--sf-c6); 적용 시작 너비 lg: var(--sf-d2)` |
| `--sf-title--height-8` | `var(--sf-c8); 적용 시작 너비 lg: var(--sf-d4)` |
| `--sf-title--height-9` | `var(--sf-d0); 적용 시작 너비 lg: var(--sf-d6)` |
| `--sf-title--height-10` | `var(--sf-d2); 적용 시작 너비 lg: var(--sf-d9)` |
| `--sf-title--height-11` | `var(--sf-d3); 적용 시작 너비 lg: var(--sf-e0)` |
| `--sf-title--height-12` | `var(--sf-d4); 적용 시작 너비 lg: var(--sf-e2)` |

CSS에서 클래스 이름의 슬래시는 `var(--sf-text--size-1\/4)`처럼 이스케이프합니다.

## 사용 방법

텍스트 척도의 각 단계는 다음과 같습니다.

| 클래스 | 용도 |
|:---|:---|
| `text-1/4` … `text-1/2` | 작은 레이블, 개수 표시, 각주 |
| `text-1` | 일반 본문 |
| `text-2` … `text-4` | 큰 본문, 소제목 |
| `text-5` … `text-8` | 제목 |
| `text-9` … `text-12` | 대형 제목, 상품 목록에서 강조하는 숫자 |

제목의 크기, 줄 높이, 굵기는 함께 지정하면 편리합니다.

```html
<h2 class="text-6 heading weight-bold">섹션 제목</h2>
<p class="text-1">일반 단락의 본문.</p>
<span class="text-1/2 color-on-surface-variant">캡션</span>
```

프로젝트 전체의 크기 척도를 바꾸려면 테마에서 `--sf-text--size-*` 및 `--sf-text--height-*` 토큰을 재정의하세요.

## 제약 사항

- `text-*`는 화면 너비 접두사를 지원하지 않습니다. `md:text-6` 클래스는 없습니다.
- `text-1/3`와 `text-1/2`는 글자 크기와 줄 높이가 같습니다.
- `text-*`와 `line-*`는 같은 캐스케이드 레이어에서 `line-height`를 지정합니다. 함께 쓰면 나중에 불러온 규칙이 적용됩니다.

## 관련 문서

- [제목 크기](/ko/utilities/typography/title-size/)
- [줄 높이](/ko/utilities/typography/line-height/)
- [타이포그래피](/ko/guide/size-and-type/typography/)
- [크기 척도](/ko/guide/size-and-type/scales/#기본-단위와-기본-척도)
