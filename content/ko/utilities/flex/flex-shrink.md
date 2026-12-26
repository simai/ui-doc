---
title: "플렉스 항목 축소"
description: "컨테이너의 공간이 부족할 때 플렉스 항목이 줄어들 수 있는지 지정합니다."
---

# 플렉스 항목 축소

`shrink`와 `shrink-none` 클래스는 `flex-shrink`를 지정해 공간이 부족할 때 항목을 기준 크기보다 작게 만들 수 있는지 결정합니다. 아이콘, 아바타, 버튼처럼 크기를 유지해야 하는 요소에는 `shrink-none`를 사용하세요.

## 예제

### shrink와 shrink-none

너비 `w-f0`인 항목 세 개를 합하면 컨테이너보다 넓습니다. `shrink`를 적용하면 함께 줄어들지만 `shrink-none`가 있는 항목은 너비를 유지하고 이웃 항목만 줄어듭니다.

:::example {id="utilities/flex/flex-shrink" label="shrink 및 shrink-none"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `shrink` | `flex-shrink: 1` | — |
| `shrink-none` | `flex-shrink: 0` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:shrink`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `shrink`는 항목이 줄어들 수 있게 하는 기본값입니다. 다른 화면 너비에서 해제한 축소를 다시 허용하려면 이 클래스를 사용하세요.
- `shrink-none`는 항목이 기준 크기보다 작아지지 않게 합니다.

### 긴 텍스트 옆의 아이콘

```html
<div class="flex gap-1 items-cross-center">
  <img class="shrink-none w-d0 h-d0" src="avatar.png" alt="">
  <span class="min-w-0">줄바꿈하는 긴 사용자 이름</span>
</div>
```

## 제약 사항

- 플렉스 항목은 기본적으로 가장 긴 단어나 이미지보다 작아지지 않습니다. 콘텐츠보다 작아지게 하려면 `min-w-0`를, `flex-col`에서는 `min-h-0`를 추가하세요.
- 플렉스 컨테이너의 직계 자식에만 적용됩니다.

## 관련 문서

- [플렉스 항목 확장](/ko/utilities/flex/flex-grow/)
- [플렉스 속성 조합](/ko/utilities/flex/flexibility/)
- [플렉스 기준 크기](/ko/utilities/flex/flex-basis/)
