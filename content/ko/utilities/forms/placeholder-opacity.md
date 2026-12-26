---
title: "플레이스홀더 불투명도"
description: "안내 문구의 색상을 유지하면서 더 흐리거나 선명하게 표시합니다."
---

# 플레이스홀더 불투명도

`placeholder-opacity-*` 클래스는 플레이스홀더(`::placeholder`)의 불투명도를 `0`에서 `full`까지의 단계로 지정합니다. 역할 색상을 유지하면서 안내 문구를 흐리게 하거나 특정 상태에서 숨길 때 사용하세요.

## 예제

### 흐림 단계

같은 색상 `placeholder-primary`에 서로 다른 불투명도를 적용했습니다. 필드 아래에 적용한 클래스를 표시했습니다.

:::example {id="utilities/forms/placeholder-opacity" label="플레이스홀더 불투명도 단계"}
:::

### 포인터 및 포커스 상태

첫 번째 필드에 포인터를 올리면 안내 문구가 선명해집니다. 두 번째 필드를 클릭하면 흐려집니다.

:::example {id="utilities/forms/placeholder-opacity-states" label="hover:placeholder-opacity-* 및 focus:placeholder-opacity-*"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `placeholder-opacity-1` | `.placeholder-opacity-1::-webkit-input-placeholder { opacity: var(--sf-opacity-10, 0.1) }; .placeholder-opacity-1::-moz-placeholder { opacity: var(--sf-opacity-10, 0.1) }; .placeholder-opacity-1:-ms-input-placeholder { opacity: var(--sf-opacity-10, 0.1) }; .placeholder-opacity-1::-ms-input-placeholder { opacity: var(--sf-opacity-10, 0.1) }; .placeholder-opacity-1::placeholder { opacity: var(--sf-opacity-10, 0.1) }` | — |
| `placeholder-opacity-2` | `.placeholder-opacity-2::-webkit-input-placeholder { opacity: var(--sf-opacity-20, 0.2) }; .placeholder-opacity-2::-moz-placeholder { opacity: var(--sf-opacity-20, 0.2) }; .placeholder-opacity-2:-ms-input-placeholder { opacity: var(--sf-opacity-20, 0.2) }; .placeholder-opacity-2::-ms-input-placeholder { opacity: var(--sf-opacity-20, 0.2) }; .placeholder-opacity-2::placeholder { opacity: var(--sf-opacity-20, 0.2) }` | — |
| `placeholder-opacity-3` | `.placeholder-opacity-3::-webkit-input-placeholder { opacity: var(--sf-opacity-30, 0.3) }; .placeholder-opacity-3::-moz-placeholder { opacity: var(--sf-opacity-30, 0.3) }; .placeholder-opacity-3:-ms-input-placeholder { opacity: var(--sf-opacity-30, 0.3) }; .placeholder-opacity-3::-ms-input-placeholder { opacity: var(--sf-opacity-30, 0.3) }; .placeholder-opacity-3::placeholder { opacity: var(--sf-opacity-30, 0.3) }` | — |
| `placeholder-opacity-4` | `.placeholder-opacity-4::-webkit-input-placeholder { opacity: var(--sf-opacity-40, 0.4) }; .placeholder-opacity-4::-moz-placeholder { opacity: var(--sf-opacity-40, 0.4) }; .placeholder-opacity-4:-ms-input-placeholder { opacity: var(--sf-opacity-40, 0.4) }; .placeholder-opacity-4::-ms-input-placeholder { opacity: var(--sf-opacity-40, 0.4) }; .placeholder-opacity-4::placeholder { opacity: var(--sf-opacity-40, 0.4) }` | — |
| `placeholder-opacity-5` | `.placeholder-opacity-5::-webkit-input-placeholder { opacity: var(--sf-opacity-50, 0.5) }; .placeholder-opacity-5::-moz-placeholder { opacity: var(--sf-opacity-50, 0.5) }; .placeholder-opacity-5:-ms-input-placeholder { opacity: var(--sf-opacity-50, 0.5) }; .placeholder-opacity-5::-ms-input-placeholder { opacity: var(--sf-opacity-50, 0.5) }; .placeholder-opacity-5::placeholder { opacity: var(--sf-opacity-50, 0.5) }` | — |
| `placeholder-opacity-6` | `.placeholder-opacity-6::-webkit-input-placeholder { opacity: var(--sf-opacity-60, 0.6) }; .placeholder-opacity-6::-moz-placeholder { opacity: var(--sf-opacity-60, 0.6) }; .placeholder-opacity-6:-ms-input-placeholder { opacity: var(--sf-opacity-60, 0.6) }; .placeholder-opacity-6::-ms-input-placeholder { opacity: var(--sf-opacity-60, 0.6) }; .placeholder-opacity-6::placeholder { opacity: var(--sf-opacity-60, 0.6) }` | — |
| `placeholder-opacity-7` | `.placeholder-opacity-7::-webkit-input-placeholder { opacity: var(--sf-opacity-70, 0.7) }; .placeholder-opacity-7::-moz-placeholder { opacity: var(--sf-opacity-70, 0.7) }; .placeholder-opacity-7:-ms-input-placeholder { opacity: var(--sf-opacity-70, 0.7) }; .placeholder-opacity-7::-ms-input-placeholder { opacity: var(--sf-opacity-70, 0.7) }; .placeholder-opacity-7::placeholder { opacity: var(--sf-opacity-70, 0.7) }` | — |
| `placeholder-opacity-8` | `.placeholder-opacity-8::-webkit-input-placeholder { opacity: var(--sf-opacity-80, 0.8) }; .placeholder-opacity-8::-moz-placeholder { opacity: var(--sf-opacity-80, 0.8) }; .placeholder-opacity-8:-ms-input-placeholder { opacity: var(--sf-opacity-80, 0.8) }; .placeholder-opacity-8::-ms-input-placeholder { opacity: var(--sf-opacity-80, 0.8) }; .placeholder-opacity-8::placeholder { opacity: var(--sf-opacity-80, 0.8) }` | — |
| `placeholder-opacity-9` | `.placeholder-opacity-9::-webkit-input-placeholder { opacity: var(--sf-opacity-90, 0.9) }; .placeholder-opacity-9::-moz-placeholder { opacity: var(--sf-opacity-90, 0.9) }; .placeholder-opacity-9:-ms-input-placeholder { opacity: var(--sf-opacity-90, 0.9) }; .placeholder-opacity-9::-ms-input-placeholder { opacity: var(--sf-opacity-90, 0.9) }; .placeholder-opacity-9::placeholder { opacity: var(--sf-opacity-90, 0.9) }` | — |
| `placeholder-opacity-full` | `.placeholder-opacity-full::-webkit-input-placeholder { opacity: 1 }; .placeholder-opacity-full::-moz-placeholder { opacity: 1 }; .placeholder-opacity-full:-ms-input-placeholder { opacity: 1 }; .placeholder-opacity-full::-ms-input-placeholder { opacity: 1 }; .placeholder-opacity-full::placeholder { opacity: 1 }` | — |
| `placeholder-opacity-0` | `.placeholder-opacity-0::-webkit-input-placeholder { opacity: 0 }; .placeholder-opacity-0::-moz-placeholder { opacity: 0 }; .placeholder-opacity-0:-ms-input-placeholder { opacity: 0 }; .placeholder-opacity-0::-ms-input-placeholder { opacity: 0 }; .placeholder-opacity-0::placeholder { opacity: 0 }` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 없으며 `focus:` 및 `hover:` 상태를 지원합니다. 예: `focus:placeholder-opacity-1`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-opacity-10` | `10%` |
| `--sf-opacity-20` | `20%` |
| `--sf-opacity-30` | `30%` |
| `--sf-opacity-40` | `40%` |
| `--sf-opacity-50` | `50%` |
| `--sf-opacity-60` | `60%` |
| `--sf-opacity-70` | `70%` |
| `--sf-opacity-80` | `80%` |
| `--sf-opacity-90` | `90%` |

## 사용 방법

`placeholder-opacity-{n}` 단계의 불투명도는 `n × 10%`입니다. 예를 들어 `3`는 30%, `6`는 60%입니다. `placeholder-opacity-full`는 100%이고 `placeholder-opacity-0`는 안내 문구를 숨깁니다.

```html
<input class="placeholder-primary placeholder-opacity-6 focus:placeholder-opacity-3"
       placeholder="카탈로그 검색">
```

안내 문구 색상은 [`placeholder-*`](/ko/utilities/forms/placeholder-color/) 클래스로 정하고 그 위에 불투명도가 적용됩니다.

## 제약 사항

- 브라우저는 기본적으로 플레이스홀더에 자체 불투명도를 적용합니다. 클래스가 기본값을 대체하므로 `placeholder-opacity-full`에서는 클래스가 없을 때보다 더 선명해질 수 있습니다.
- 불투명도가 낮으면 대비가 줄어듭니다. `6`보다 낮은 단계에서는 배경과 구분하기 어려울 수 있습니다.
- 화면 너비 접두사를 지원하지 않습니다.

## 관련 문서

- [플레이스홀더 색상](/ko/utilities/forms/placeholder-color/)
- [투명도](/ko/utilities/filters/opacity/)
