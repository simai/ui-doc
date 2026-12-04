---
title: "크기 조절"
description: "사용자가 텍스트 영역이나 블록의 모서리를 끌어 크기를 바꿀 수 있는지 지정합니다."
---

# 크기 조절

`resize-*` 클래스는 `resize` 속성으로 오른쪽 아래 모서리를 끌어 크기를 바꿀 수 있는지, 어느 방향으로 바꿀 수 있는지 지정합니다. 텍스트 영역이나 스크롤되는 블록에 사용하세요.

## 예제

### 텍스트 영역

각 필드의 오른쪽 아래 모서리를 끌어 보세요. 아래에 적용한 클래스가 표시됩니다.

:::example {id="utilities/forms/resize" label="resize, resize-x, resize-y, resize-none"}
:::

### 블록

일반 블록에서 크기 조절 손잡이가 보이려면 `overflow`가 `visible` 이외의 값이어야 합니다.

:::example {id="utilities/forms/resize-block" label="resize 다음을 적용한 블록: overflow-auto 적용하지 않은 경우"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `resize-none` | `--sf-resize: none; resize: var(--sf-resize)` | — |
| `resize-y` | `--sf-resize: vertical; resize: var(--sf-resize)` | — |
| `resize-x` | `--sf-resize: horizontal; resize: var(--sf-resize)` | — |
| `resize` | `--sf-resize: both; resize: var(--sf-resize)` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

| 클래스 | 방향 |
| :--- | :--- |
| `resize` | 두 축 모두 |
| `resize-y` | 높이만 |
| `resize-x` | 너비만 |
| `resize-none` | 크기 조절 불가 |

폼의 텍스트 영역은 보통 높이만 바꾸도록 둡니다. 너비는 폼 그리드가 정하기 때문입니다.

```html
<textarea class="resize-y w-full" rows="4"></textarea>
```

이 클래스는 선택한 값을 요소 자체의 `--sf-resize` 변수에 저장하고 그 값을 참조합니다.

## 제약 사항

- 블록에는 클래스 외에 [`overflow-*`](/ko/utilities/layout/overflow/) 값으로 `auto`, `hidden` 또는 `scroll`가 필요합니다. `textarea`에는 이미 설정되어 있습니다.
- `resize-x` 또는 `resize`가 있는 요소는 부모보다 크게 늘릴 수 있습니다. `max-w-*`로 너비를 제한하세요.
- 모바일 브라우저 중에는 마우스로 끌 수 있는 크기 조절 손잡이를 표시하지 않는 경우도 있습니다.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [넘치는 콘텐츠 처리](/ko/utilities/layout/overflow/)
- [입력 필드](/ko/components/forms/inputs/)
