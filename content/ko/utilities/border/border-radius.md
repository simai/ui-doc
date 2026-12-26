---
title: "모서리 반경"
description: "반경 척도나 의미 역할에 따라 요소의 모서리 전체, 한쪽 면 또는 한 모서리를 둥글게 처리합니다."
---

# 모서리 반경

`radius-*` 클래스는 Framework의 반경 척도로 요소 전체, 한쪽 면 또는 한 모서리의 `border-radius`를 지정합니다. 역할의 기본 반경과 다르게 표시하거나 페이지의 사용자 정의 블록을 컴포넌트처럼 둥글게 할 때 사용하세요.

## 예제

### 흐림 단계

단계는 직각에서 원형까지 이어집니다. 각 예제 아래에는 적용한 반경 클래스를 표시했습니다.

:::example {id="utilities/border/border-radius" label="반경 척도"}
:::

### 의미 역할별 반경

`radius-ui`는 컨트롤의 반경, `radius-surface`는 블록의 반경입니다. 중첩된 컨트롤은 바깥 블록보다 작은 반경을 사용합니다.

:::example {id="utilities/border/border-radius-semantic" label="의미 역할별 반경과 별칭"}
:::

### 방향

한쪽 면의 반경 클래스는 그 면의 두 모서리만 둥글게 하고 나머지는 직각으로 둡니다.

:::example {id="utilities/border/border-radius-sides" label="한쪽 면의 모서리 반경"}
:::

### 모서리

모서리 클래스는 한 모서리만 둥글게 합니다. 가로 방향에는 논리 이름을 사용하므로 오른쪽에서 왼쪽으로 쓰면 반대편 모서리에 적용됩니다.

:::example {id="utilities/border/border-radius-corners" label="개별 모서리 반경"}
:::

### 화면 너비

화면 너비 접두사가 붙은 클래스는 지정한 너비부터 적용됩니다. 뷰포트 너비를 바꿔 보세요. 좁은 화면에서 직각이던 모서리가 `md`부터 둥글어지고 `xl`부터는 막대가 캡슐 모양이 됩니다.

:::example {id="utilities/border/border-radius-responsive" label="화면 너비별 반경"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `radius-{값}` | `border-radius: var(--sf-radius-{값})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-ui` | `border-radius: var(--sf-radius--ui)` | — |
| `radius-surface` | `border-radius: var(--sf-radius--surface)` | — |
| `radius-top-{값}` | `border-start-start-radius: var(--sf-radius-{값}); border-start-end-radius: var(--sf-radius-{값})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-{값}` | `border-end-start-radius: var(--sf-radius-{값}); border-end-end-radius: var(--sf-radius-{값})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-inline-start-{값}` | `border-start-start-radius: var(--sf-radius-{값}); border-end-start-radius: var(--sf-radius-{값})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-inline-end-{값}` | `border-start-end-radius: var(--sf-radius-{값}); border-end-end-radius: var(--sf-radius-{값})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-inline-start-{값}` | `border-start-start-radius: var(--sf-radius-{값})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-inline-end-{값}` | `border-start-end-radius: var(--sf-radius-{값})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-inline-start-{값}` | `border-end-start-radius: var(--sf-radius-{값})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-inline-end-{값}` | `border-end-end-radius: var(--sf-radius-{값})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-ui` | `border-start-start-radius: var(--sf-radius--ui); border-start-end-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-ui` | `border-end-start-radius: var(--sf-radius--ui); border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-inline-start-ui` | `border-start-start-radius: var(--sf-radius--ui); border-end-start-radius: var(--sf-radius--ui)` | — |
| `radius-inline-end-ui` | `border-start-end-radius: var(--sf-radius--ui); border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-top-inline-start-ui` | `border-start-start-radius: var(--sf-radius--ui)` | — |
| `radius-top-inline-end-ui` | `border-start-end-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-inline-start-ui` | `border-end-start-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-inline-end-ui` | `border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-top-surface` | `border-start-start-radius: var(--sf-radius--surface); border-start-end-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-surface` | `border-end-start-radius: var(--sf-radius--surface); border-end-end-radius: var(--sf-radius--surface)` | — |
| `radius-inline-start-surface` | `border-start-start-radius: var(--sf-radius--surface); border-end-start-radius: var(--sf-radius--surface)` | — |
| `radius-inline-end-surface` | `border-start-end-radius: var(--sf-radius--surface); border-end-end-radius: var(--sf-radius--surface)` | — |
| `radius-top-inline-start-surface` | `border-start-start-radius: var(--sf-radius--surface)` | — |
| `radius-top-inline-end-surface` | `border-start-end-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-inline-start-surface` | `border-end-start-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-inline-end-surface` | `border-end-end-radius: var(--sf-radius--surface)` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:radius-0`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-radius-0` | `var(--sf-a0)` |
| `--sf-radius-1/3` | `0.125rem; 적용 시작 너비 lg: var(--sf-a2)` |
| `--sf-radius-1/2` | `0.25rem; 적용 시작 너비 lg: var(--sf-a4)` |
| `--sf-radius-1` | `var(--sf-a8)` |
| `--sf-radius-2` | `var(--sf-b2); 적용 시작 너비 lg: var(--sf-b6)` |
| `--sf-radius-3` | `var(--sf-b6); 적용 시작 너비 lg: var(--sf-c2)` |
| `--sf-radius-4` | `var(--sf-c2); 적용 시작 너비 lg: var(--sf-c6)` |
| `--sf-radius--ui` | `var(--sf-radius-1\/2)` |
| `--sf-radius--surface` | `var(--sf-radius-1)` |
| `--sf-radius-square` | `0` |
| `--sf-radius-rounded` | `1000px` |

CSS에서 클래스 이름의 슬래시는 `var(--sf-radius-1\/3)`처럼 이스케이프합니다.

## 사용 방법

### 흐림 단계

처음 네 단계는 화면 너비에 따라 바뀌지 않습니다. `radius-2` 단계부터는 `lg` 이상의 화면에서 반경이 커집니다.

| 클래스 | 토큰 | `lg` 미만 | `lg` 이상 |
| :--- | :--- | ---: | ---: |
| `radius-0` | `--sf-radius-0` | 0 | 0 |
| `radius-1/3` | `--sf-radius-1\/3` | 2px | 2px |
| `radius-1/2` | `--sf-radius-1\/2` | 4px | 4px |
| `radius-1` | `--sf-radius-1` | 8px | 8px |
| `radius-2` | `--sf-radius-2` | 12px | 16px |
| `radius-3` | `--sf-radius-3` | 16px | 24px |
| `radius-4` | `--sf-radius-4` | 24px | 32px |
| `radius-rounded` | `--sf-radius-rounded` | 1000px | 1000px |

표의 값은 `1rem = 16px` 기준입니다. 척도 단위가 `rem`이므로 글꼴 크기가 커지면 반경도 커집니다.

### 의미 역할별 반경

번호 대신 용도에 따라 선택하며 실제 값은 반경 척도에서 가져옵니다.

| 클래스 | 토큰 | 값 | 용도 |
| :--- | :--- | :--- | :--- |
| `radius-ui` | `--sf-radius--ui` | `radius-1/2` — 4px | 작은 컨트롤: 입력 필드, 버튼, 체크박스 |
| `radius-surface` | `--sf-radius--surface` | `radius-1` — 8px | 큰 블록: 카드, 패널, 모달 |

일반 컴포넌트에는 의미 역할의 기본 반경이 이미 있으므로 반경 클래스를 추가할 필요가 없습니다. 특정 요소만 기본 반경과 다르게 표시할 때 사용하세요.

```html
<section class="bg-surface-container p-3 radius-surface">
  <div class="bg-surface p-2 radius-ui">중첩 블록</div>
</section>
```

### 가장자리와 모서리

각 척도 값과 의미 역할의 반경에는 한쪽 면 또는 한 모서리에만 적용하는 변형이 있습니다. 가로 방향의 `inline-start`와 `inline-end`는 논리 방향이어서 오른쪽에서 왼쪽으로 쓰면 서로 바뀝니다.

| 패턴 | 둥글게 처리하는 위치 |
| :--- | :--- |
| `radius-top-{값}` | 위쪽 모서리 둘 |
| `radius-bottom-{값}` | 아래쪽 모서리 둘 |
| `radius-inline-start-{값}` | 줄 시작 쪽 모서리 둘 |
| `radius-inline-end-{값}` | 줄 끝 쪽 모서리 둘 |
| `radius-top-inline-start-{값}` | 줄 시작 쪽의 위 모서리 |
| `radius-top-inline-end-{값}` | 줄 끝 쪽의 위 모서리 |
| `radius-bottom-inline-start-{값}` | 줄 시작 쪽의 아래 모서리 |
| `radius-bottom-inline-end-{값}` | 줄 끝 쪽의 아래 모서리 |

카드 헤더와 푸터의 바깥쪽 모서리를 각각 둥글게 처리해 카드의 윤곽에 맞춥니다.

```html
<div class="radius-top-surface">카드 헤더</div>
<div class="radius-bottom-surface">카드 푸터</div>
```

### 별칭

- `radius-square`는 `radius-0`와 같습니다.

`radius-round`와 `radius-default` 클래스는 삭제되었습니다. `radius-round` 대신 `radius-rounded`를 사용하세요. `radius-default` 대신 블록에는 `radius-surface`, 컨트롤에는 `radius-ui`를 사용하세요.

## 제약 사항

- 면과 모서리 클래스는 `border-start-start-radius` 같은 논리 속성을 사용합니다. 이를 지원하지 않는 브라우저를 위해 이 릴리스는 조상의 `dir="rtl"` 속성을 기준으로 물리적 모서리도 지정합니다.
- 반경만으로는 콘텐츠가 잘리지 않습니다. 자식 이미지나 배경이 둥근 모서리 밖으로 나오면 같은 요소에 `overflow-hidden`를 적용하세요.
- 상태 접두사가 없으므로 포인터를 올리거나 포커스를 옮겨도 반경이 바뀌지 않습니다.

## 관련 문서

- [테두리 두께](/ko/utilities/border/border-width/)
- [테두리 색상](/ko/utilities/border/border-color/)
- [테두리](/ko/guide/size-and-type/borders-and-radii/#테두리)
