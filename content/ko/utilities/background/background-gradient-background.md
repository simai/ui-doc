---
title: "배경 그라데이션"
description: "테마 역할을 사용하는 gr1-, gr2-, gr3- 클래스로 그라데이션의 색상 정지점을 지정합니다."
---

# 배경 그라데이션

`gr1-*`, `gr2-*`, `gr3-*` 클래스는 배경 그라데이션의 첫 번째, 두 번째, 세 번째 정지점 색상을 지정합니다. 실제 그라데이션은 `gr-line-*`, `gr-radial-*`, `gr-conic-*` 또는 `bg-gradient-to-*` 유형 클래스가 그립니다. 테마 역할에서 그라데이션 색상을 가져올 때 사용하세요.

## 예제

### 두 정지점

여러 색상 조합으로 `gr-line-2` 선형 그라데이션을 그렸습니다. 아래에 색상 클래스를 표시했습니다.

:::example {id="utilities/background/background-gradient-background" label="gr1- 및 gr2- 초 gr-line-2"}
:::

### 세 정지점

같은 세 색상을 선형, 방사형, 원뿔형 그라데이션에 적용했습니다.

:::example {id="utilities/background/background-gradient-background-three" label="gr1-, gr2- 및 gr3- 세 정지점 그라데이션과 함께 사용"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-2` | `light-dark(var(--sf-neutral-95), var(--sf-neutral-15))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## 사용 방법

### 동작 방식

색상 클래스가 변수에 값을 쓰면 유형 클래스가 그 변수를 읽습니다.

| 색상 클래스 | 변수 | 정지점 |
| :--- | :--- | :--- |
| `gr1-*` | `--sf-gradient--color-1` | 첫 번째 |
| `gr2-*` | `--sf-gradient--color-2` | 두 번째 |
| `gr3-*` | `--sf-gradient--color-3` | 세 번째 |

`from-*`, `via-*`, `to-*` 클래스도 같은 변수를 설정합니다. 한 페이지에서는 한 표기 방식을 일관되게 사용하세요.

```html
<div class="gr-line-2 gr1-primary gr2-tertiary h-e0"></div>
<div class="gr-radial-3 gr1-primary gr2-warning gr3-success h-e0"></div>
```

### 사용 가능한 색상

`transparent`, `current`, `inherit`, 표면 `surface-0` … `surface-2`, `on-surface`, 강조 `primary`, `secondary`, `tertiary`와 그 컨테이너, 상태 `success`와 `warning`입니다.

## 제약 사항

- 유형 클래스가 없으면 색상 클래스만으로 그라데이션을 그리지 않습니다.
- 그라데이션 변수는 상속됩니다. 중첩 요소에 유형만 지정하면 부모의 색상을 사용합니다.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [그라데이션 유형](/ko/utilities/background/background-gradient-type/)
- [그라데이션 정지점](/ko/utilities/background/background-gradient-stops/)
- [배경 클리핑](/ko/utilities/background/background-clip/)
