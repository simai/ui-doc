---
title: "줄무늬"
description: "요소 배경에 가는 세로선, 가로선, 격자 또는 대각선을 그립니다."
---

# 줄무늬

`stripe-1`부터 `stripe-4`까지의 클래스는 요소 배경에 1px 두께의 세로선, 가로선, 격자 또는 대각선을 그립니다. 선 색상은 [줄무늬 색상](/ko/utilities/stripes/stripes-color/), 간격은 [줄무늬 간격](/ko/utilities/stripes/stripes-size/)로 지정합니다. 자리표시자, 드롭 영역, 눈금 배경 등에 사용하세요.

## 예제

### 패턴

각 예제 아래에 패턴 클래스를 표시했습니다. 간격은 `stripe-size-4`로 지정했고 색상은 기본값입니다.

:::example {id="utilities/stripes/stripes" label="stripe-1 … stripe-4"}
:::

### 화면 너비

너비 접두사를 붙이면 지정한 너비부터 클래스가 적용됩니다. 뷰포트 너비를 조절해 보세요. 세로줄이 `md`부터 격자로, `xl`부터 대각선으로 바뀝니다.

:::example {id="utilities/stripes/stripes-responsive" label="화면 너비별 패턴"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `stripe-1` | `background-image: repeating-linear-gradient(90deg, var(--sf-stripe--color) 0 var(--sf-px), transparent var(--sf-px) var(--sf-stripe--size))` | — |
| `stripe-2` | `background-image: repeating-linear-gradient(0deg, var(--sf-stripe--color) 0 var(--sf-px), transparent var(--sf-px) var(--sf-stripe--size))` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:stripe-1`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-stripe--color` | `var(--sf-surface-state-select)` |
| `--sf-px` | `1px` |
| `--sf-stripe--size` | `var(--sf-space-1\/2)` |

## 사용 방법

| 클래스 | 선 |
| :--- | :--- |
| `stripe-1` | 세로 |
| `stripe-2` | 가로 |
| `stripe-3` | 가로선과 세로선으로 만든 격자 |
| `stripe-4` | 135° 대각선 |

패턴 클래스와 간격 클래스를 함께 적용하세요. 간격 클래스가 없으면 선이 겹쳐 단색으로 보입니다.

```html
<div class="stripe-3 stripe-size-4 stripe-surface-container-strong h-f0 radius-surface">
  차트 자리
</div>
```

색상 클래스를 생략하면 선은 `surface-inverse` 색상을 사용합니다. 밝은 테마에서는 어둡고 어두운 테마에서는 밝습니다.

## 제약 사항

- 기본 간격이 선의 굵기(1px)와 같으므로 `stripe-size-*` 클래스가 없으면 줄무늬 색상으로 요소 전체가 채워집니다.
- 이 클래스는 `background-image`를 지정하므로 같은 요소의 기존 배경 이미지나 그라데이션을 대체합니다. 선 사이에는 배경색이 보입니다.
- 이 유틸리티에는 상태 접두사가 없습니다.

## 관련 문서

- [줄무늬 색상](/ko/utilities/stripes/stripes-color/)
- [줄무늬 간격](/ko/utilities/stripes/stripes-size/)
- [배경 패턴](/ko/utilities/background/background-pattern/)
