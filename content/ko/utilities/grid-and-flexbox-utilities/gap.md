---
title: "항목 사이 간격"
description: "Framework 여백 척도에 따라 그리드 및 플렉스 항목 사이의 간격을 지정합니다."
---

# 항목 사이 간격

`gap-*`, `col-gap-*`, `row-gap-*` 클래스는 여백 척도에 따라 두 축 또는 한 축의 항목 간격을 지정합니다. 개별 바깥 여백 대신 사용하면 컨테이너 가장자리에는 여백이 생기지 않고 이웃 항목 사이에만 공간이 생깁니다.

## 예제

### 흐림 단계

네 열, 두 행의 그리드입니다. 예제 위의 레이블은 컨테이너 클래스입니다.

:::example {id="utilities/grid-and-flexbox-utilities/gap" label="gap-0 … gap-8"}
:::

### 축

`col-gap-*`는 열 간격, `row-gap-*`는 행 간격을 설정합니다. `gap-*`와 함께 쓰면 축 클래스는 해당 축만 재정의합니다. 줄바꿈하는 플렉스 컨테이너에서도 동일합니다.

:::example {id="utilities/grid-and-flexbox-utilities/gap-axes" label="col-gap-4, row-gap-4, gap-1 col-gap-6 및 플렉스 컨테이너"}
:::

### 화면 너비

너비 접두사가 붙으면 지정한 너비부터 적용됩니다. 뷰포트 너비를 늘리면 `md`부터, 다시 `lg`부터 간격이 커집니다.

:::example {id="utilities/grid-and-flexbox-utilities/gap-responsive" label="gap-1/4 md:gap-2 lg:gap-6"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `gap-{값}` | `gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `gap-x-{값}` | `column-gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `gap-y-{값}` | `row-gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:gap-0`.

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

CSS에서 클래스 이름의 슬래시는 `var(--sf-space-1\/4)`처럼 이스케이프합니다.

## 사용 방법

### 흐림 단계

각 단계는 `--sf-space-*` 토큰의 값을 사용합니다. `lg`부터 대부분의 단계가 커집니다.

| 클래스 | `lg` 미만 | `lg` 이상 |
| :--- | ---: | ---: |
| `gap-0` | 0 | 0 |
| `gap-1/4` | 4px | 4px |
| `gap-1/3` | 8px | 8px |
| `gap-1/2` | 8px | 12px |
| `gap-1` | 12px | 16px |
| `gap-2` | 16px | 20px |
| `gap-3` | 16px | 24px |
| `gap-4` | 24px | 32px |
| `gap-5` | 32px | 40px |
| `gap-6` | 32px | 48px |
| `gap-7` | 40px | 64px |
| `gap-8` | 48px | 80px |

표의 값은 `1rem = 16px` 기준입니다. `lg` 미만에서는 인접 단계 `1/3`와 `1/2`, `2`와 `3`, `5`와 `6`가 각각 같습니다.

### 공통 간격과 축별 간격

같은 조건에서는 축 클래스가 공통 클래스보다 우선합니다. `gap-1 col-gap-6`에서는 클래스 순서와 관계없이 행 간격이 `1`, 열 간격이 `6`입니다. `col-gap-2 col-gap-6`처럼 같은 축에 다른 값을 둘 이상 지정하지 마세요.

```html
<div class="grid grid-col-3 gap-2 row-gap-4">
  <!-- 열 간격 단계 2, 행 간격 단계 4 -->
</div>
```

### 별칭

- `g-*`는 `gap-*`와 같습니다.
- `gap-x-*`와 `g-x-*`는 `col-gap-*`와 같습니다.
- `gap-y-*`와 `g-y-*`는 `row-gap-*`와 같습니다.

마크업에는 `gap-*`, `col-gap-*`, `row-gap-*`를 사용하세요.

## 제약 사항

- 간격은 항목 사이에만 생깁니다. 컨테이너 가장자리 여백은 `p-*` 안쪽 여백 클래스로 설정합니다.
- 음수 값은 지원하지 않습니다. 간격은 쓰기 방향에 관계없이 같으며 `dir="rtl"`에서도 달라지지 않습니다.
- `col-gap-*`는 `column-gap`를 지정하므로 여러 단으로 구성된 텍스트의 단 사이 간격에도 적용됩니다.

## 관련 문서

- [그리드 열 템플릿](/ko/utilities/grid/grid-template-columns/)
- [플렉스 줄바꿈](/ko/utilities/flex/flex-wrap/)
- [여백](/ko/guide/size-and-type/spacing/)
