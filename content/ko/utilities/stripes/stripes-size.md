---
title: "줄무늬 간격"
description: "줄무늬 배경에서 선과 선 사이의 간격을 2~5픽셀로 지정합니다."
---

# 줄무늬 간격

`stripe-size-{n}` 클래스는 [줄무늬](/ko/utilities/stripes/stripes/)로 그린 패턴의 간격, 즉 한 선에서 다음 선까지의 거리를 지정합니다. 선의 굵기는 1px로 유지됩니다. 격자를 눈에 띄게 하려면 넓은 간격을, 촘촘한 질감에는 좁은 간격을 사용하세요.

## 예제

### 흐림 단계

각 예제 아래에 간격 클래스를 표시했습니다. 패턴과 색상은 `stripe-1 stripe-primary`로 설정했습니다.

:::example {id="utilities/stripes/stripes-size" label="stripe-size-1 … stripe-size-4"}
:::

### 화면 너비

화면 너비 접두사를 붙이면 지정한 너비부터 클래스가 적용됩니다. 뷰포트 너비를 넓혀 보세요. `md`부터 격자 간격이 커집니다.

:::example {id="utilities/stripes/stripes-size-responsive" label="화면 너비에 따른 간격"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `stripe-size-1` | `--sf-stripe--size: var(--sf-space-1/4)` | — |
| `stripe-size-2` | `--sf-stripe--size: var(--sf-space-1/3)` | — |
| `stripe-size-3` | `--sf-stripe--size: var(--sf-space-1/2)` | — |
| `stripe-size-4` | `--sf-stripe--size: var(--sf-space-1)` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:stripe-size-1`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-space-1/4` | `0.25rem; 적용 시작 너비 lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; 적용 시작 너비 lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; 적용 시작 너비 lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); 적용 시작 너비 lg: var(--sf-b6)` |

CSS에서 클래스 이름의 슬래시는 `var(--sf-space-1\/4)`처럼 이스케이프합니다.

## 사용 방법

| 클래스 | `1rem = 16px`일 때의 간격 |
| :--- | :--- |
| `stripe-size-1` | 2px |
| `stripe-size-2` | 3px |
| `stripe-size-3` | 4px |
| `stripe-size-4` | 5px |

간격 단위는 `rem`이므로 글꼴 크기가 커지면 간격도 넓어집니다. 클래스는 `--sf-stripe--size` 변수를 설정합니다.

```html
<div class="stripe-3 stripe-size-4 stripe-surface-container-strong h-f0"></div>
```

## 제약 사항

- 간격 클래스가 없으면 간격이 선 굵기(1px)와 같아 줄무늬가 단색으로 보입니다.
- 이 유틸리티에는 상태 접두사가 없습니다.

## 관련 문서

- [줄무늬](/ko/utilities/stripes/stripes/)
- [줄무늬 색상](/ko/utilities/stripes/stripes-color/)
