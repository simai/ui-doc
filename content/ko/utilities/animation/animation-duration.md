---
title: "애니메이션 지속 시간"
description: "테마의 시간 토큰을 사용해 요소가 나타나는 애니메이션의 속도를 빠르게, 보통 또는 느리게 설정합니다."
---

# 애니메이션 지속 시간

`animation-duration-*` 클래스는 세 가지 시간 토큰 중 하나로 CSS 애니메이션의 지속 시간을 설정합니다. 요소가 기본 속도보다 빠르게 또는 느리게 나타나게 하려면 [`animation`](/ko/utilities/animation/animation-type/) 클래스와 함께 사용하세요.

## 예제

같은 요소가 왼쪽에서 나타나는 애니메이션을 세 가지 속도로 반복합니다. 위의 레이블은 지속 시간 클래스입니다. 모든 예제에 `animation`, `animation-from-left`, `infinite`도 적용했습니다.

:::example {id="utilities/animation/animation-duration" label="세 가지 애니메이션 지속 시간"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `animation-duration-fast` | `animation-duration: var(--sf-duration-fast); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |
| `animation-duration-normal` | `animation-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |
| `animation-duration-slow` | `animation-duration: var(--sf-duration-slow); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-duration-fast` | `0.1S` |
| `--sf-duration-normal` | `0.3S` |
| `--sf-duration-slow` | `0.5S` |

## 사용 방법

### 지속 시간 선택하기

| 클래스 | 토큰 | 값 |
| :--- | :--- | :--- |
| `animation-duration-fast` | `--sf-duration-fast` | 0.1초 |
| `animation-duration-normal` | `--sf-duration-normal` | 0.3초 |
| `animation-duration-slow` | `--sf-duration-slow` | 0.5초 |

`animation`의 기본 지속 시간은 `--sf-duration-normal`입니다. `animation-duration-normal`는 앞서 바꾼 값을 기본 지속 시간으로 되돌릴 때 사용하세요. 도구 설명이나 아이콘처럼 작은 요소에는 짧은 시간을, 이동 거리가 긴 큰 블록에는 긴 시간을 사용하는 편이 적합합니다.

```html
<div class="animation animation-from-bottom animation-duration-slow">
  큰 블록
</div>
```

### 프로젝트 전체의 지속 시간

클래스는 시간 토큰을 참조합니다. 프로젝트 전체에서 애니메이션과 전환을 함께 빠르게 하거나 느리게 하려면 테마의 시간 토큰을 변경하세요.

## 제약 사항

- 이 클래스는 CSS 애니메이션(`animation-duration`)에만 적용됩니다. 포인터를 올리거나 포커스를 옮길 때의 전환 시간은 [전환 지속 시간](/ko/utilities/animation/animation-transition-duration/) 클래스로 지정합니다.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [애니메이션 종류](/ko/utilities/animation/animation-type/)
- [전환 지속 시간](/ko/utilities/animation/animation-transition-duration/)
