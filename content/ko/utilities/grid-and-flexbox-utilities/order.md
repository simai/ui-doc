---
title: "항목 순서"
description: "마크업 순서는 유지하면서 플렉스 또는 그리드 항목이 화면에 보이는 순서를 바꿉니다."
---

# 항목 순서

`order-*` 클래스는 `order`를 설정해 항목이 이웃 항목 사이에서 몇 번째로 보일지 정합니다. 숫자가 작을수록 먼저 보입니다. 화면 너비에 따라 마크업을 바꾸지 않고 블록을 재배치할 때 사용하세요.

## 예제

### 순서

항목 번호는 마크업 순서이고 번호 옆에는 적용한 클래스가 있습니다. 클래스가 없으면 순서는 `0`입니다.

:::example {id="utilities/grid-and-flexbox-utilities/order" label="order-1 … order-last 및 order-none"}
:::

### 화면 너비

너비 접두사는 지정한 너비부터 적용됩니다. 좁은 화면에서는 1번 항목이 마지막이고 `md`부터 첫 번째입니다. 뷰포트 너비를 조절해 보세요.

:::example {id="utilities/grid-and-flexbox-utilities/order-responsive" label="order-last md:order-first"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `order-1` | `order: 1` | — |
| `order-2` | `order: 2` | — |
| `order-3` | `order: 3` | — |
| `order-4` | `order: 4` | — |
| `order-5` | `order: 5` | — |
| `order-6` | `order: 6` | — |
| `order-7` | `order: 7` | — |
| `order-8` | `order: 8` | — |
| `order-9` | `order: 9` | — |
| `order-10` | `order: 10` | — |
| `order-11` | `order: 11` | — |
| `order-12` | `order: 12` | — |
| `order-first` | `order: -9999` | — |
| `order-last` | `order: 9999` | — |
| `order-none` | `order: 0` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:order-1`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `order-1` … `order-12`는 이웃 사이의 순서입니다. 숫자가 같으면 마크업 순서를 따릅니다.
- `order-first`는 맨 앞에, `order-last`는 맨 뒤에 놓습니다.
- `order-none`는 기본 순서(`0`)입니다. 다른 너비에서 적용한 `order-*`를 해제할 때 사용하세요.

### 모바일에서 텍스트 아래에 놓이는 이미지

```html
<div class="flex flex-col md:flex-row gap-2">
  <img class="order-last md:order-first" src="photo.jpg" alt="사진">
  <p>모바일에서 먼저 표시되는 텍스트</p>
</div>
```

## 제약 사항

- 이 클래스는 화면 순서만 바꿉니다. 키보드 포커스와 스크린 리더는 마크업 순서를 따르므로 링크와 폼 필드의 순서는 마크업에서 변경하세요.
- 플렉스 또는 그리드 컨테이너의 직계 자식에만 적용됩니다.

## 관련 문서

- [플렉스 배치 방향](/ko/utilities/flex/flex-direction/)
- [그리드 자동 배치](/ko/utilities/grid/grid-auto-flow/)
