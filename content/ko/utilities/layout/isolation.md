---
title: "쌓임 맥락"
description: "요소에 독립적인 쌓임 맥락을 만들어 내부 색상이 외부 배경과 섞이지 않도록 합니다."
---

# 쌓임 맥락

`isolate` 클래스는 `isolation: isolate`를 설정하여 쌓임 맥락을 만듭니다. 자식 요소의 색상 혼합과 `z`축 쌓임 순서는 이 맥락 안에서 결정됩니다. [`mix-blend-*`](/ko/utilities/filters/mix-blend-mode/)의 혼합 범위를 그룹 안으로 제한하거나, 자식 요소의 `z-index`가 페이지의 다른 레이어에 영향을 주지 않게 할 때 사용하세요.

## 예제

두 예제 모두 색이 있는 배경 위에 그룹을 놓고 그 안에 `mix-blend-multiply` 블록을 배치했습니다. 각 예제 위에는 그룹에 적용한 클래스가 표시됩니다. 독립적인 쌓임 맥락이 없으면 블록의 색상이 그룹 바깥 배경과 섞입니다. `isolate`를 적용하면 바깥 배경과 섞이지 않습니다.

:::example {id="utilities/layout/isolation" label="isolation-auto 및 isolate"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `isolate` | `isolation: isolate` | — |
| `isolation-auto` | `isolation: auto` | — |
| `auto` | `isolation: auto` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:isolate`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 색상 혼합 범위 제한하기

혼합할 레이어의 가장 가까운 공통 부모에 `isolate`를 적용하세요. 그룹 안의 레이어끼리만 색상이 섞이고 그룹 뒤의 배경은 그대로 유지됩니다.

```html
<div class="bg-primary color-on-primary p-3">
  <div class="isolate">
    <div class="mix-blend-multiply bg-tertiary p-2">그룹 안에서만 색상 혼합</div>
  </div>
</div>
```

### z-index 범위 제한하기

`isolate`를 적용한 요소에서는 자식의 [`z-index`](/ko/utilities/layout/z-index/) 값이 서로에게만 영향을 줍니다. `isolate`를 적용한 카드 내부의 레이어는 `z-index` 값이 더 커도 위치가 지정된 페이지 헤더 위로 올라가지 않습니다.

### 기본 동작으로 되돌리기

`isolation-auto`로 기본값을 복원할 수 있습니다. 다음 예제는 특정 화면 너비에서 기본값을 복원합니다.

```html
<div class="isolate md:isolation-auto"></div>
```

## 제약 사항

- 1보다 작은 `opacity`, `transform`, `filter`, `z-index`와 함께 사용한 `position` 등도 쌓임 맥락을 만듭니다. 이런 요소에 `isolation-auto`를 적용해도 쌓임 맥락은 유지됩니다.
- `auto`는 `isolation-auto`의 별칭이며 값도 같습니다. 어떤 속성을 변경하는지 이름에서 알 수 있는 `isolation-auto`를 사용하세요.
- 이 유틸리티에는 상태 접두사가 없습니다.

## 관련 문서

- [색상 혼합](/ko/utilities/filters/mix-blend-mode/)
- [Z축 쌓임 순서](/ko/utilities/layout/z-index/)
