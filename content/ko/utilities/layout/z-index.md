---
title: "Z축 쌓임 순서"
description: "위치가 지정된 요소가 겹칠 때 어느 요소를 위에 표시할지 결정합니다."
---

# Z축 쌓임 순서

`z-*` 클래스는 위치가 지정된 요소의 쌓임 순서를 정합니다. 서로 겹치면 단계가 높은 요소가 위에 표시됩니다. 카드 위에 배지를 올리거나 콘텐츠 위에 고정 막대를 배치할 때 사용하세요.

## 예제

하나의 블록 안에 레이어 세 개가 겹쳐 있습니다. `z-2`가 맨 위에, `z-1`가 가운데에 표시됩니다. `z-0`는 마크업에서 마지막에 있지만 맨 아래에 표시됩니다.

:::example {id="utilities/layout/z-index" label="레이어 순서"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `z-auto` | `z-index: auto` | — |
| `z--1` | `z-index: var(--sf-z-index--1)` | — |
| `z-1` | `z-index: var(--sf-z-index-1)` | — |
| `z-2` | `z-index: var(--sf-z-index-2)` | — |
| `z-3` | `z-index: var(--sf-z-index-3)` | — |
| `z-4` | `z-index: var(--sf-z-index-4)` | — |
| `z-5` | `z-index: var(--sf-z-index-5)` | — |
| `z-6` | `z-index: var(--sf-z-index-6)` | — |
| `z-7` | `z-index: var(--sf-z-index-7)` | — |
| `z-8` | `z-index: var(--sf-z-index-8)` | — |
| `z-9` | `z-index: var(--sf-z-index-9)` | — |
| `z-0` | `z-index: var(--sf-z-index-0)` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:z-auto`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-z-index--1` | `-1` |
| `--sf-z-index-1` | `10` |
| `--sf-z-index-2` | `20` |
| `--sf-z-index-3` | `30` |
| `--sf-z-index-4` | `40` |
| `--sf-z-index-5` | `50` |
| `--sf-z-index-6` | `60` |
| `--sf-z-index-7` | `70` |
| `--sf-z-index-8` | `80` |
| `--sf-z-index-9` | `90` |
| `--sf-z-index-0` | `0` |

## 사용 방법

### 요소를 이웃 요소 위로 올리기

위치를 지정한 요소(`relative`, `absolute`, `fixed`, `sticky`) 또는 플렉스나 그리드 항목에 클래스를 적용하세요.

```html
<div class="relative">
  <img src="product.jpg" alt="안락의자 ‘포근함’">
  <span class="absolute top-0 inline-end-0 z-1">할인 20 %</span>
</div>
```

### 콘텐츠 뒤에 배치하기

`z--1`은 같은 쌓임 맥락 안에서 요소를 이웃 요소 뒤에 놓습니다. 텍스트 뒤에 장식용 배경을 배치할 때 사용할 수 있습니다.

### 레이어 범위를 블록으로 제한하기

단계는 같은 쌓임 맥락 안에서만 비교됩니다. 블록에 [`isolate`](/ko/utilities/layout/isolation/)를 적용하면 내부 레이어의 순서를 페이지의 다른 레이어와 별도로 지정할 수 있습니다.

## 제약 사항

- 플렉스나 그리드 항목이 아닌 정적 요소에는 `z-index`가 적용되지 않습니다.
- 자식 요소는 자체 쌓임 맥락을 벗어날 수 없습니다. `z-1`를 적용한 블록의 자식은 그 블록과 나란히 놓인 `z-2` 요소 위로 올라갈 수 없습니다.
