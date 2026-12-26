---
title: "강조 색상"
description: "선택한 체크박스와 라디오 버튼, 슬라이더의 채워진 부분에 테마의 역할 색상을 적용합니다."
---

# 강조 색상

`accent-*` 클래스는 `accent-color` 속성을 지정합니다. 브라우저가 체크된 체크박스, 선택된 라디오 버튼, 슬라이더의 채워진 부분, 진행 표시줄을 그릴 때 사용할 색상입니다. 별도의 스타일 없이 기본 폼 컨트롤을 인터페이스 색에 맞출 때 사용하세요.

## 예제

### 역할

각 체크박스와 라디오 버튼 쌍 아래에 적용한 클래스를 표시했습니다. `accent-current`는 폼 컨트롤의 글자색을 사용하므로 예제에서는 색상 클래스도 추가했습니다.

:::example {id="utilities/forms/accent-color" label="역할별 강조 색상"}
:::

### 포인터를 올렸을 때

`hover:` 접두사는 요소 위에 포인터가 있는 동안 색상을 바꿉니다. 체크박스와 슬라이더 위에 포인터를 올려 보세요.

:::example {id="utilities/forms/accent-color-states" label="hover:accent-*"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `accent-transparent` | `accent-color: var(--sf-transparent)` | — |
| `accent-current` | `accent-color: var(--sf-current)` | — |
| `accent-on-surface` | `accent-color: var(--sf-on-surface)` | — |
| `accent-primary` | `accent-color: var(--sf-primary)` | — |
| `accent-secondary` | `accent-color: var(--sf-secondary)` | — |
| `accent-tertiary` | `accent-color: var(--sf-tertiary)` | — |
| `accent-error` | `accent-color: var(--sf-error)` | — |
| `accent-warning` | `accent-color: var(--sf-warning)` | — |
| `accent-success` | `accent-color: var(--sf-success)` | — |
| `accent-info` | `accent-color: var(--sf-info)` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 없으며 `hover:` 상태를 지원합니다. 예: `hover:accent-transparent`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## 사용 방법

이 속성은 상속됩니다. 컨트롤에 클래스를 적용하면 해당 컨트롤만, 바깥 요소에 적용하면 내부의 체크박스와 라디오 버튼 전체에 적용됩니다. 체크 표시 색상은 지정한 강조색 위에서 잘 보이도록 브라우저가 정합니다.

```html
<label class="flex gap-2 items-center">
  <input type="checkbox" class="accent-primary" checked>
  알림 받기
</label>
```

약관 동의에는 `accent-success`, 위험한 동작에는 `accent-error`와 같은 상태 역할을 사용할 수 있습니다. 일반적인 선택에는 `accent-primary`를 사용하세요. 역할 색상은 테마에 따라 바뀌므로 같은 클래스를 밝은 테마와 어두운 테마에서 모두 사용할 수 있습니다.

## 제약 사항

- `accent-color`는 브라우저가 직접 그리는 `checkbox`, `radio`, `range`, `progress`에만 적용됩니다. `appearance-none` 요소나 자체 마크업을 사용하는 Framework 컴포넌트는 색상을 별도로 지정해야 합니다.
- 이 클래스는 표시 모양, 테두리 두께, 크기를 바꾸지 않습니다. 브라우저가 결정합니다.
- `accent-transparent`는 표시를 투명하게 만들어 선택 여부를 볼 수 없게 합니다. 다른 선택 표시가 없으면 사용하지 마세요.

## 관련 문서

- [기본 스타일 제거](/ko/utilities/forms/appearance/)
- [입력 캐럿 색상](/ko/utilities/forms/caret-color/)
- [글자색](/ko/utilities/text-formatting/text-color/)
- [체크박스](/ko/components/forms/checkbox/)
