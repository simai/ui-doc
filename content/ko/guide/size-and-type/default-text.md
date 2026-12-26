---
title: "기본 본문 스타일"
description: "클래스가 없는 텍스트의 글꼴과 줄 높이, 단락과 제목의 여백, 텍스트 역할별 크기를 지정하는 변수를 설명합니다."
---

# 기본 본문 스타일

코어는 클래스를 추가하지 않은 텍스트에도 스타일을 적용합니다. `body`의 글꼴, 글자 크기, 줄 높이는 변수에서 가져옵니다. 단락과 목록에는 아래쪽 여백이 생기고, `h1`부터 `h6`까지는 단계별 제목 스타일이 적용됩니다. 프로젝트 전체의 텍스트를 조정하려면 이 변수들을 변경하세요.

## 언제 사용하나요?

클래스가 없는 텍스트가 예상과 다르게 표시되거나, 모든 페이지의 글꼴, 제목 굵기 또는 단락 사이 간격을 한 번에 바꿀 때 참고하세요. 텍스트의 용도에 따라 역할을 선택하는 방법은 [타이포그래피](/ko/guide/size-and-type/typography/)에서 설명합니다.

## 텍스트 변수

`body`는 글꼴 스타일, 글자 크기, 줄 높이, 굵기, 글꼴군, 자간을 여섯 개의 변수에서 읽습니다. 하위 요소에 별도 설정이 없으면 이 값들을 상속합니다.

| 변수 | 기본값 | 용도 |
| :--- | :--- | :--- |
| `--sf-text--size` | `var(--sf-text--size-1)` | 본문 글자 크기 |
| `--sf-text--height` | `var(--sf-text--height-1)` | 본문 줄 높이 |
| `--sf-text--family` | `"Inter Variable", "Inter Fallback", system-ui, …` | 본문 글꼴군 |
| `--sf-text--weight` | `400` | 본문 굵기 |
| `--sf-text--style` | `inherit` | 일반체 또는 기울임꼴 |
| `--sf-text--tracking` | `inherit` | 자간 |
| `--sf-heading--family` | 본문과 같은 글꼴 목록 | 제목 글꼴군 |
| `--sf-heading--weight` | `700` | 제목 굵기 |
| `--sf-display--family` | 본문과 같은 글꼴 목록 | 대형 문구 글꼴군 |
| `--sf-display--weight` | `300` | 대형 문구 굵기 |

제목과 대형 문구는 각각 자체 글꼴 변수를 사용합니다. 기본 글꼴 목록이 본문과 같아도 이 변수들이 본문 변수를 참조하는 것은 아니므로, 프로젝트 전체의 글꼴을 바꿀 때는 세 변수 모두에 값을 지정하세요.

`--sf-text--size-1`과 `--sf-text--height-1`은 화면 너비에 따라 달라집니다. 따라서 마크업에 화면 너비 조건을 추가하지 않아도 넓은 화면에서 기본 본문의 글자 크기와 줄 높이가 커집니다.

## 텍스트 요소의 여백

단락, 목록, 표, 인용문, 제목 사이의 여백은 간격 변수로 정합니다. 각 단계의 값은 [간격](/ko/guide/size-and-type/spacing/)을 참고하세요.

| 요소 | 위쪽 여백 | 아래쪽 여백 |
| :--- | :--- | :--- |
| `p`, `table`, `ol`, `ul`, `q`, `blockquote` | — | `--sf-text--space-bottom` |
| `h1`, `.sf-h-1` | `0` | `--sf-heading--space-bottom` |
| `h2`–`h6`, `.sf-h-2` … `.sf-h-6` | `--sf-heading--space-top` | `--sf-heading--space-bottom` |
| `.sf-display-1` … `.sf-display-6` | `0` | `--sf-heading--space-bottom` |
| `.sf-body-large`, `.sf-body-medium`, `.sf-body-small` | `0` | `--sf-text--space-bottom` |

`--sf-text--space-bottom`과 `--sf-heading--space-bottom`은 모두 `--sf-content--space-text`를 사용합니다. `--sf-heading--space-top`에는 `--sf-content--space-section`을 사용하므로 단락 사이보다 새 섹션 제목 앞의 여백이 더 큽니다.

## 텍스트 역할

역할 클래스 하나로 글자 크기와 줄 높이를 함께 지정할 수 있습니다. `h1`부터 `h6`까지는 태그만으로 역할이 적용되며 다른 요소에는 클래스를 지정합니다.

| 클래스 또는 태그 | 글자 크기 | 줄 높이 |
| :--- | :--- | :--- |
| `h1`, `.sf-h-1` | `--sf-heading-1--size` | `--sf-heading-1--height` |
| `h2`–`h6`, `.sf-h-2` … `.sf-h-6` | `--sf-heading-{n}--size` | `--sf-heading-{n}--height` |
| `.sf-display-1` … `.sf-display-6` | `--sf-display-{n}--size` | `--sf-display-{n}--height` |
| `.sf-body-large`, `.text-large` | `--sf-text-large--size` | `--sf-text-large--height` |
| `.sf-body-medium`, `.text`, `.text-medium` | `--sf-text-medium--size` | `--sf-text-medium--height` |
| `.sf-body-small`, `.text-small` | `--sf-text-small--size` | `--sf-text-small--height` |
| `.sf-label-large`, `.label-large` | `--sf-label-large--size` | `--sf-label-large--height` |
| `.sf-label-medium`, `.label`, `.label-medium` | `--sf-label-medium--size` | `--sf-label-medium--height` |
| `.sf-label-small`, `.label-small` | `--sf-label-small--size` | `--sf-label-small--height` |

전체 이름을 사용하는 `.sf-…` 클래스는 글꼴과 굵기도 지정합니다. 제목과 대형 문구에는 각각의 역할 변수가 적용됩니다. 본문과 레이블은 본문 글꼴과 굵기 `400`을 사용하며, 본문 클래스는 단락의 아래쪽 여백도 지정합니다. 짧은 클래스인 `.text-*`와 `.label-*`는 글자 크기와 줄 높이만 바꾸고 글꼴과 굵기는 상속합니다.

대형 문구에는 짧은 이름도 있습니다. `.display1`부터 `.display6`까지, 그리고 `.d1`부터 `.d6`까지는 각각 `.sf-display-1`부터 `.sf-display-6`까지와 같습니다.

역할 변수는 다음과 같이 공통 척도를 참조합니다.

| 역할 | 글자 크기 | 줄 높이 |
| :--- | :--- | :--- |
| `heading-1` … `heading-6` | `--sf-text--size-6`, `-5`, `-3`, `-2`, `-1`, `-1` | `--sf-title--height-6`, `-5`, `-3`, `-2`, `-1`, `-1` ([제목 크기 단계](/ko/guide/size-and-type/typography/#제목-척도)) |
| `display-1` … `display-6` | `--sf-text--size-12` … `--sf-text--size-7` | `--sf-title--height-12` … `--sf-title--height-7` |
| `text-large` | `--sf-text--size-2` | `--sf-text--height-2` |
| `text-medium` | `--sf-text--size-1` | `--sf-text--height-1` |
| `text-small` | `--sf-text--size-1/2` | `--sf-text--height-1/2` |
| `label-large` | `--sf-b4` | `--sf-c0` |
| `label-medium` | `--sf-text--size-1/3` | `--sf-text--height-1/3` |
| `label-small` | `--sf-text--size-1/4` | `--sf-text--height-1/4` |

역할 클래스에는 화면 너비나 상태 접두사가 붙는 변형이 없습니다. 제목, 대형 문구와 본문은 넓은 화면에서 척도 변수가 바뀌어 자동으로 커집니다. 레이블 크기는 화면 너비에 관계없이 유지됩니다.

## 예제

다음 예제에서 클래스가 없는 텍스트와 역할 클래스를 적용한 텍스트를 비교해 보세요.

:::example {id="guide/fundamentals/default-text" label="기본 텍스트와 역할 클래스"}
:::

프로젝트 전체의 글꼴과 제목 굵기를 바꾸려면 `:root`에 변수를 지정합니다.

```css
:root {
    --sf-text--family: "Noto Sans KR", system-ui, sans-serif;
    --sf-heading--family: "Noto Sans KR", system-ui, sans-serif;
    --sf-display--family: "Noto Sans KR", system-ui, sans-serif;
    --sf-heading--weight: var(--sf-weight--semi-bold);
}
```

제목 태그가 아닌 요소에도 제목과 같은 시각적 스타일을 적용할 수 있습니다.

```html
<p class="sf-h-4">카드 부제목</p>
<span class="text-1/4">어제 업데이트됨</span>
```
