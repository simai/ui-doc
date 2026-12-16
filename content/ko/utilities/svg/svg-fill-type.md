---
title: "채우기 규칙"
description: "중첩되거나 교차하는 SVG 경로의 안쪽을 어떤 규칙으로 채울지 정합니다."
---

# 채우기 규칙

`fill-nonzero`와 `fill-evenodd` 클래스는 도형의 안쪽을 판별하는 `fill-rule`를 지정합니다. 안쪽 경로를 채우지 않고 구멍으로 표시하려면 `fill-evenodd`를 사용하세요.

## 예제

### 규칙

사각형 안에 작은 사각형을 넣은 도형과 하나의 경로로 그린 오각별입니다.

:::example {id="utilities/svg/svg-fill-rule" label="fill-nonzero 및 fill-evenodd"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `fill-nonzero` | `fill-rule: nonzero` | — |
| `fill-evenodd` | `fill-rule: evenodd` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 채우기 규칙 선택하기

| 클래스 | 채워지는 영역 |
| :--- | :--- |
| `fill-nonzero` | 경로가 둘러싼 영역을 진행 방향에 따라 판별(기본값) |
| `fill-evenodd` | 홀수 개의 경로에 둘러싸인 영역. 안쪽 경로는 구멍으로 표시 |

```html
<svg class="svg-4 fill-primary fill-evenodd" viewBox="0 0 120 120" aria-hidden="true">
  <path d="M10 10h100v100h-100z M40 40h40v40h-40z"/>
</svg>
```

속성은 상속됩니다. `<svg>`에 클래스를 적용하면 내부 도형 전체에 적용됩니다.

## 제약 사항

- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [채우기 색상](/ko/utilities/svg/svg-fill-color/)
