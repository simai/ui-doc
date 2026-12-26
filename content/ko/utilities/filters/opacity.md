---
title: "투명도"
description: "콘텐츠를 포함한 요소 전체를 반투명하게 만듭니다."
---

# 투명도

`opacity-*` 클래스는 배경, 텍스트, 테두리, 자식 요소를 포함한 전체 요소의 불투명도를 지정합니다. 요소를 흐리게 표시하거나 포인터를 올렸을 때 나타나게 할 수 있습니다.

## 예제

### 흐림 단계

단계 번호에 10을 곱하면 불투명도의 백분율이 됩니다. `opacity-3`는 30%, `opacity-full`는 100%입니다.

:::example {id="utilities/filters/opacity" label="불투명도 단계"}
:::

### 포인터를 올렸을 때

버튼에 포인터를 올리면 불투명해집니다.

:::example {id="utilities/filters/opacity-hover" label="hover:opacity-full"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `opacity-1` | `opacity: var(--sf-opacity-10, 0.1)` | — |
| `opacity-2` | `opacity: var(--sf-opacity-20, 0.2)` | — |
| `opacity-3` | `opacity: var(--sf-opacity-30, 0.3)` | — |
| `opacity-4` | `opacity: var(--sf-opacity-40, 0.4)` | — |
| `opacity-5` | `opacity: var(--sf-opacity-50, 0.5)` | — |
| `opacity-6` | `opacity: var(--sf-opacity-60, 0.6)` | — |
| `opacity-7` | `opacity: var(--sf-opacity-70, 0.7)` | — |
| `opacity-8` | `opacity: var(--sf-opacity-80, 0.8)` | — |
| `opacity-9` | `opacity: var(--sf-opacity-90, 0.9)` | — |
| `opacity-full` | `opacity: 1` | — |
| `opacity-0` | `opacity: 0` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 없으며 `hover:` 상태를 지원합니다. 예: `hover:opacity-1`.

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

### 흐림 단계

| 클래스 | 토큰 | 불투명도 |
| :--- | :--- | ---: |
| `opacity-0` | — | 0 |
| `opacity-1` … `opacity-9` | `--sf-opacity-10` … `--sf-opacity-90` | 10% … 90% |
| `opacity-full` | — | 1 |

### 요소의 투명도와 색상의 투명도

`opacity-*`를 적용하면 텍스트를 포함한 콘텐츠 전체가 투명해집니다. 배경만 반투명하게 하려면 반투명한 배경 역할(`bg-*-state-*`, `bg-*-container`)을 사용하세요. 이렇게 하면 텍스트는 불투명하게 유지되어 대비가 줄지 않습니다.

```html
<button class="opacity-6 hover:opacity-full transition" type="button">자세히 보기</button>
```

## 제약 사항

- 투명한 요소는 `opacity-0`를 적용해도 공간을 차지하며 클릭과 포커스를 받고 스크린 리더에도 노출됩니다. 클릭을 막으려면 [`pointer-events-none`](/ko/utilities/forms/pointer-events/)를 추가하세요. 완전히 숨기려면 문서 흐름과 접근성 트리에서 모두 제거하세요.
- 반투명 요소의 텍스트는 대비가 줄어듭니다. 밝은 테마와 어두운 테마에서 모두 확인하세요.
- `1`보다 작은 값은 요소에 새로운 쌓임 맥락을 만듭니다.

## 관련 문서

- [요소 투명도](/ko/utilities/filters/filter-opacity/)
- [투명도](/ko/guide/colour/transparency/)
- [색상 혼합](/ko/utilities/filters/mix-blend-mode/)
