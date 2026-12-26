---
title: "열 간격"
description: "여백 척도에 따라 열 사이의 거리를 정합니다."
---

# 열 간격

`col-gap-*` 클래스는 여백 척도(`--sf-space-*`)의 값으로 `column-gap` 속성을 지정합니다. 다단 블록([`layout-col-*`](/ko/utilities/layout-break/column/))의 단 사이 또는 그리드와 플렉스 컨테이너의 열 사이에 간격을 둘 때 사용하세요.

## 예제

### 흐림 단계

간격이 서로 다른 세 단입니다. 단 사이의 점선은 구분을 위한 예제 표시입니다. 위의 레이블은 적용한 간격 클래스입니다.

:::example {id="utilities/layout-break/column-gap" label="열 간격 척도"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:col-gap-0`.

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

### 여러 단으로 흐르는 텍스트

```html
<div class="layout-col-2 col-gap-4">
  <!-- 문단 -->
</div>
```

### 그리드와 플렉스

`col-gap-*`는 열 간격만 바꿉니다. 행 간격은 `row-gap-*`나 공통 `gap-*`로 지정합니다. 같은 조건에서 `col-gap-*`는 공통 `gap-*`의 열 간격을 재정의합니다. `gap-8 col-gap-2`에서 행 간격은 `8`, 열 간격은 `2`입니다.

```html
<div class="grid grid-col-3 gap-8 col-gap-2">
  <!-- 그리드 항목 -->
</div>
```

### 화면 너비

화면 너비 접두사가 있으면 지정한 너비부터 클래스가 적용됩니다.

```html
<div class="layout-col-2 col-gap-2 md:col-gap-6">
  <!-- 문단 -->
</div>
```

## 제약 사항

- 이 유틸리티는 단 사이에 구분선을 그리지 않습니다.
- 이 유틸리티에는 상태 접두사가 없습니다.

## 관련 문서

- [단](/ko/utilities/layout-break/column/)
- [그리드 열 템플릿](/ko/utilities/grid/grid-template-columns/)
