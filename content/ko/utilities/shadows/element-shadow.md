---
title: "요소 그림자"
description: "페이지 표면, 살짝 떠 있는 요소, 팝업, 창 중 요소가 놓인 깊이에 맞는 그림자를 지정합니다."
---

# 요소 그림자

`shadow-{깊이 단계}` 클래스는 페이지 표면, 살짝 떠 있는 요소, 팝업, 창 중 한 단계의 그림자를 적용합니다. 그림자만 필요할 때 사용하세요. 페이지보다 위에 있는 요소에는 해당 단계의 배경도 추가하세요. 예: `bg-surface-popup shadow-overlay`([배경](/ko/guide/colour/surfaces/) 참고).

## 예제

### 네 가지 깊이 단계

각 예제 아래에 그림자 클래스를 표시했습니다. 테마를 바꿔 보세요. 어두운 테마에서는 그림자가 짧아지고 표면 색상으로 깊이가 드러납니다.

:::example {id="utilities/shadows/element-shadow" label="shadow-flat … shadow-modal"}
:::

### 포인터를 올렸을 때

`hover:` 접두사가 붙으면 포인터를 올릴 때 그림자가 바뀝니다. 카드에 포인터를 올리면 살짝 떠 보입니다.

:::example {id="utilities/shadows/element-shadow-hover" label="hover:shadow-raised"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `shadow-flat` | `--sf-place-shadow: 0 0 transparent; box-shadow: var(--sf-ring-shadow, var(--sf-shadow-flat))` | — |
| `shadow-raised` | `--sf-place-shadow: 0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color), 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |
| `shadow-overlay` | `--sf-place-shadow: 0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color), 0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |
| `shadow-modal` | `--sf-place-shadow: 0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color), 0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 없으며 `hover:` 상태를 지원합니다. 예: `hover:shadow-flat`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-ring-shadow` | 테마에서 지정 |
| `--sf-shadow-flat` | `none` |
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-shadow-key-color` | `light-dark(var(--sf-black--alfa-16), var(--sf-black--alfa-28))` |
| `--sf-a8` | `0.5rem` |
| `--sf-shadow-ambient-color` | `light-dark(var(--sf-black--alfa-8), var(--sf-transparent))` |
| `--sf-a4` | `0.25rem` |
| `--sf-b6` | `1rem` |
| `--sf-c6` | `2rem` |

## 사용 방법

| 클래스 | 위치 | 용도 |
| :--- | :--- | :--- |
| `shadow-flat` | 페이지 표면 | 그림자 제거. 요소 경계에는 `--sf-outline-variant` 선 적용 |
| `shadow-raised` | 살짝 떠 있는 요소 | 마우스를 올린 링크 카드, 스크롤 중인 헤더, 손잡이, 작은 표시판 |
| `shadow-overlay` | 팝업 | 메뉴, 드롭다운, 팝오버, 도구 설명, 알림 |
| `shadow-modal` | 창 | 어두운 배경 위의 대화상자와 시트 |

각 클래스는 두 테마 색상으로 짧은 주 그림자 `--sf-shadow-key-color`와 넓게 퍼지는 그림자 `--sf-shadow-ambient-color`를 만듭니다. 오프셋과 흐림은 크기 척도의 단계를 따릅니다. 값과 각 컴포넌트의 깊이는 [표면과 그림자](/ko/guide/colour/elevation/)에서 확인하세요.

```html
<a class="block bg-surface-card radius-surface p-3 border border-outline-variant hover:shadow-raised transition" href="/catalog/">…</a>
```

## 제약 사항

- 어두운 테마에는 넓게 퍼지는 그림자가 없고 짧은 주 그림자만 남습니다. 높은 패널에는 표면과 그림자 한 쌍인 `bg-surface-popup shadow-overlay`를 사용하세요. 어두운 테마에서 더 밝은 표면이 깊이를 보여 줍니다.
- 그림자와 [링](/ko/utilities/outline/ring/)는 같은 `box-shadow` 속성을 사용하므로 한 요소에서는 CSS에 나중에 선언된 값만 적용됩니다.
- 화면 너비 접두사를 지원하지 않습니다.

## 관련 문서

- [배경색](/ko/utilities/background/background-color/)
- [드롭 섀도](/ko/utilities/shadows/drop-shadow/)
- [표면과 그림자](/ko/guide/colour/elevation/)
