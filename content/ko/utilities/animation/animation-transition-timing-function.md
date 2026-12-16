---
title: "전환 타이밍 함수"
description: "전환이 일정한 속도를 유지할지, 가속하거나 감속할지, 가속과 감속을 모두 적용할지 지정합니다."
---

# 전환 타이밍 함수

`ease-*` 클래스는 시간에 따른 변화량을 결정하는 곡선인 `transition-timing-function`를 지정합니다. 움직임이 부드럽게 시작되거나 멈춰야 할 때, 또는 일정한 속도를 유지해야 할 때 사용하세요.

## 예제

트랙 위에 포인터를 올리거나 Tab 키로 포커스를 옮겨 보세요. 모든 점이 0.5초(`duration-slow`) 동안 움직입니다. 레이블은 곡선을 지정한 클래스입니다.

:::example {id="utilities/animation/animation-transition-timing-function" label="네 가지 전환 곡선"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `ease-enter` | `transition-timing-function: var(--sf-ease-enter)` | — |
| `ease-exit` | `transition-timing-function: var(--sf-ease-exit)` | — |
| `ease-move` | `transition-timing-function: var(--sf-ease-move)` | — |
| `ease-linear` | `transition-timing-function: linear` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` |
| `--sf-ease-exit` | `cubic-bezier(.65, 0, .4, 1)` |
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` |

## 사용 방법

### 곡선 선택하기

| 클래스 | 사용 시점 |
| :--- | :--- |
| `ease-linear` | 일정한 변화: 진행 표시기, 회전 |
| `ease-in` | 요소가 사라질 때: 감속 없이 가속 |
| `ease-out` | 요소가 나타날 때: 빠르게 시작해 부드럽게 멈춤 |
| `ease-in-out` | 위치 간 이동: 부드럽게 시작하고 멈춤 |

```html
<div class="duration-normal ease-out hover:shadow-overlay">카드</div>
```

### 테마 곡선

`transition-*` 클래스와 `animation` 클래스는 이 타이밍 클래스 대신 테마 곡선 `--sf-ease-move`와 `--sf-animation`를 사용합니다. 테마에는 등장 효과용 `--sf-ease-enter`와 퇴장 효과용 `--sf-ease-exit`도 있습니다. 별도 클래스는 없으며 프로젝트 CSS에서 직접 사용할 수 있습니다.

```css
.my-drawer {
  transition: transform var(--sf-duration-normal) var(--sf-ease-enter);
}
```

## 제약 사항

- `ease-*`와 `transition-*` 클래스는 같은 명시도로 같은 속성을 지정하므로 결과가 스타일시트 순서에 따라 달라집니다. 한 요소에 함께 사용하지 마세요.
- 곡선은 전환에만 적용됩니다. `animation` 클래스의 CSS 애니메이션에는 영향을 주지 않습니다.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [전환 지속 시간](/ko/utilities/animation/animation-transition-duration/)
- [전환 지연](/ko/utilities/animation/animation-transition-delay/)
- [공통 전환 속성](/ko/utilities/animation/animation-transition-property/)
