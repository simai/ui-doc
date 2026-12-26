---
title: "안쪽 링"
description: "넘치는 콘텐츠를 숨기는 컨테이너에서 링이 잘리지 않도록 요소 안쪽에 그립니다."
---

# 안쪽 링

`ring-inset` 클래스는 [링](/ko/utilities/outline/ring/)을 요소 안쪽에 그립니다. `overflow-hidden`가 적용된 컨테이너에서는 바깥 링이 잘리므로 그 안의 목록 항목, 셀, 탭에 사용하세요.

## 예제

넘치는 콘텐츠를 숨기는 컨테이너 안의 두 번째 항목에 링을 적용했습니다. 바깥 링은 컨테이너 가장자리에서 잘리지만 안쪽 링은 전체가 보입니다.

:::example {id="utilities/outline/ring-inset" label="ring-2 및 ring-2 ring-inset"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `ring-inset` | `--sf-ring-inset: inset` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 없으며 `focus-visible:`, `focus:`, `hover:` 상태를 지원합니다. 예: `focus-visible:ring-inset`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

`ring-inset`는 링 위치만 바꿉니다. 두께와 색상은 `ring-{n}`와 `ring-{색상}` 클래스로 정합니다. 상태 접두사를 붙이면 해당 상태에서만 안쪽에 그려집니다.

```html
<ul class="overflow-hidden radius-surface border border-outline-variant">
  <li tabindex="0" class="p-2 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset">항목</li>
</ul>
```

## 제약 사항

- 안쪽 링은 요소의 안쪽 여백 위에 그려집니다. 여백이 없으면 콘텐츠 가장자리를 덮을 수 있습니다.
- 화면 너비 접두사는 없으며 `hover:`, `focus:` 및 `focus-visible:` 상태를 지원합니다.

## 관련 문서

- [선택 링](/ko/utilities/outline/ring/)
- [넘치는 콘텐츠](/ko/utilities/layout/overflow/)
