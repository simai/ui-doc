---
title: "색상"
description: "SIMAI Framework 팔레트, 제품 색상 또는 사용자 지정 색을 선택하고 상속 색으로 되돌릴 수 있습니다. 브랜드 색상으로 사이트 테마도 만듭니다."
---

# 색상

:badge[sf-input-color]{variant=outline scheme=on-surface size=1/2} :badge[1.20.1]{variant=outline scheme=on-surface size=1/2}

색상 필드는 선택한 색을 견본과 코드로 표시합니다. 누르면 이름이 붙은 Framework 팔레트, 제품 색상, 최근 사용한 색, 직접 지정하는 ‘사용자 지정’이 있는 선택 창이 열립니다. 레이블, 차트 계열, 사이트 디자인 색상을 선택하거나 헤더와 디자인 설정에서 테마의 브랜드 색상을 정할 때 사용하세요.

## 예제

:::example {id="smart-components/color/overview" label="결과" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## 마크업

레이블을 지정하고 폼에 넣을 때는 필드 이름도 지정하세요.

```html
<sf-input-color name="accent" label="강조 색" value="blue"></sf-input-color>
```

`label`은 일반 폼처럼 필드 위에 표시하며 접근 가능한 이름으로도 쓰입니다. 표 행이나 패널처럼 레이블을 표시하지 않으면 `aria-label`로 이름을 지정하세요. `value`은 팔레트 이름(`blue`, `green`) 또는 사용자 지정 코드 `#rrggbb`입니다. `#rgb` 같은 짧은 표기는 소문자 전체 코드로 확장해 저장합니다.

## 변형

### 모양

`appearance` • 기본값 `bordered` • [참조 문서](#속성)

견본 가장자리 모양은 얇은 선(`bordered`, 기본), 필드 테두리(`outlined`), 테두리 없음(`plain`) 중 하나입니다. 색 채움은 항상 경계 안에 유지됩니다.

:::example {id="smart-components/color/appearance" label="샘플 종류"}
:::

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

필드 크기 단계 `1/3`, `1/2`, `1`, `2`, `3` 중 인접 필드와 같은 크기를 선택해 높이를 맞추세요.

:::example {id="smart-components/color/sizes" label="크기 1/2, 1 및 2"}
:::

### 색상 팔레트와 나만의 색

`palette`, `custom` • 둘 다 기본값 `true` • [참조 문서](#속성)

색상 창은 이름이 붙은 SIMAI Framework 팔레트로 열립니다. 팔레트 색은 언어와 관계없이 같은 이름(`blue`)으로 저장되고 실제 색조는 테마가 결정합니다. 예를 들어 ‘파란색’은 어두운 테마에서 더 밝아 두 테마 모두에서 레이블을 읽을 수 있습니다.

‘사용자 지정’에서는 채도·밝기 영역, 색조 슬라이더, 브라우저가 지원하는 스포이트 및 코드 입력(HEX, RGB, HSL, HSB)을 사용할 수 있습니다. 선택한 색은 최근 사용자 지정 색상에 추가됩니다.

`custom="false"`은 팔레트만 표시합니다. 별도 색상이 필요 없는 레이블과 차트 계열에 적합합니다. `palette="false"`는 팔레트를 숨기고 곧바로 ‘사용자 지정’을 엽니다.

:::example {id="smart-components/color/palette" label="오직 색상 팔레트와 그 색상 팔레트의 색상"}
:::

### 제품의 색

`swatches` • [참조 문서](#속성)

첫 줄에는 제품에서 이미 사용하는 색을 표시합니다. 색을 눈대중으로 맞추지 않고 선택할 수 있습니다. `#hex`, `#hex|이름` 또는 팔레트 이름을 쉼표로 구분합니다(`#3375d9|파란색, green|녹색`). 표시 이름에는 공백을 넣을 수 있습니다.

예제에서는 차트 계열마다 필드를 하나씩 사용합니다. 제품 색이나 사용자 지정 색을 고르면 해당 계열의 막대 색이 바뀝니다.

:::example {id="smart-components/color/swatches" label="색상 시리즈 (그래픽)" preview=sandbox}
:::

### 투명성

`alpha` • 기본값 `false` • [참조 문서](#속성)

`alpha`을 켜면 사용자 지정 색에 투명도 슬라이더와 불투명도 백분율 입력란이 나타나며 `#rrggbbaa` 값을 사용할 수 있습니다. 반투명 견본은 왼쪽에 불투명한 원래 색을, 오른쪽에 체크무늬 위의 실제 색을 표시해 옅은 색도 식별할 수 있습니다.

`alpha`이 없으면 반투명 코드는 색만 유지하고 알파를 제거합니다.

:::example {id="smart-components/color/alpha" label="투명도를 가진 색"}
:::

### 테마 색

`variant` • 기본값 `field` • [참조 문서](#속성)

`variant="theme"`은 사이트 헤더처럼 현재 색의 원만 표시하며 같은 선택 창을 엽니다. 색을 움직이는 동안 테마를 즉시 갱신하고 선택을 마치면 확정합니다.

`clearable`을 지정하면 원 옆에 ‘원래 테마 색상 복원’ 버튼이 추가됩니다. 필드를 적용하기 전 페이지의 테마 색으로 돌아가며 사이트가 색을 지정하지 않았다면 SIMAI Framework 색으로 복원합니다.

:::example {id="smart-components/color/theme" label="사이트 상단의 테마 색"}
:::

### 브랜드 색

`variant`, `target` • [참조 문서](#속성)

`variant="brand"`은 ‘디자인’ 설정 화면용입니다. 버튼 텍스트의 대비가 낮거나 오류색과 비슷하거나 거의 회색인 경우, 버튼이 더 밝거나 어두운 색조를 사용할 경우 등 알아야 할 사항을 아래에 한 줄씩 표시합니다. 원형 전환기와 동일하게 테마를 갱신합니다.

브랜드 색은 테마 팔레트 네 개와 헤더·표지 채움(`--sf-brand`, `--sf-on-brand`)에 적용됩니다. 오류, 경고, 성공, 정보 상태색은 유지됩니다. `target`은 테마를 적용할 영역의 CSS 선택자입니다. 예를 들어 설정 화면의 미리 보기에만 지정하면 관리자 UI 색은 유지됩니다. `target`가 없으면 전체 페이지에 적용합니다. `theme` 및 `brand` 값은 항상 불투명한 코드입니다.

단일 색으로 테마 팔레트를 만드는 방법은 [팔레트](/ko/guide/colour/palettes/#한-색상으로-팔레트-생성하기)를 참조하세요.

:::example {id="smart-components/color/brand" label="브랜드 색상과 챙에 있는 원" preview=sandbox log="change" log_open=false}
:::

## 상태

### 상속 받은 색

`value`, `inherited-value`, `clearable` • [참조 문서](#속성)

직접 색을 선택하지 않았을 때는 테마나 상위 설정에서 온 `inherited-value`이 적용되고 `value`는 비어 있습니다. 필드는 ‘상속됨’을 표시합니다. 같은 색을 명시적으로 선택한 경우와 구분되며 테마가 바뀔 때는 상속 상태만 따라갑니다.

`clearable`이면 선택한 색 옆의 아이콘으로 ‘상속 색상 복원’을 실행합니다. 브랜드 색(`variant="brand"`)에서는 ‘SIMAI 색상 복원’입니다. 텍스트 필드의 지우기·비밀번호 표시 아이콘처럼 평소에 배경이 없고 안내 색을 사용하며 호버 시 텍스트 색, 키보드 포커스 시 아이콘 둘레에 링을 표시합니다. 테마 원(`variant="theme"`)의 복원 버튼은 필드 밖의 배경 있는 버튼입니다. 복원 전에 취소 가능한 `sf-field-reset`를 보냅니다. `preventDefault()`를 호출하면 기존 선택을 유지합니다. 코드에서는 `clear()`을 사용합니다.

:::example {id="smart-components/color/state-inherited" label="상속 받은 색"}
:::

### 오류

`invalid`, `error-message`, `hint` • [참조 문서](#속성)

`hint`은 필드 아래 도움말입니다. `invalid`이면 테두리와 아래 선이 오류색으로 바뀌고 도움말 대신 `error-message`를 표시합니다.

:::example {id="smart-components/color/state-invalid" label="설명과 오류"}
:::

### 사용 불가

`disabled` • [참조 문서](#속성)

해당 필드가 색을 표시하지만, 창이 열리지 않습니다.

:::example {id="smart-components/color/state-disabled" label="비활성 필드"}
:::

## 동작

### 색깔의 창

견본을 누르거나 포커스가 있을 때 `Enter` 또는 `Space`로 창을 엽니다. 방향키, `Home`, `End`로 색을 이동하고 `Enter` 또는 `Space`로 선택합니다. `Escape`은 선택하지 않고 닫습니다. 팔레트 또는 제품 색을 고르면 창이 바로 닫힙니다. [색상 팔레트와 나만의 색](#색상-팔레트와-나만의-색) 예제에서 확인하세요.

견본(`choose-label`)과 복원 버튼(`clear-label`) 레이블은 페이지 언어를 따르며 필요하면 직접 지정합니다.

### 값과 이벤트

색상 영역이나 슬라이더를 드래그할 때마다 버블링하는 `input`가 발생합니다. 색을 확정하면 `change`을 한 번 보냅니다. 팔레트·제품 색 선택, 드래그 종료, 코드 필드에서 포커스 이동이나 `Enter` 입력, 상속값 복원이 해당합니다. 두 이벤트의 `event.detail`는 같습니다.

| 필드 | 콘텐츠 |
|:---|:---|
| `value` | 팔레트 이름 또는 색상 코드. 빈 문자열이면 상속 색상 적용 |
| `name` | `name` 속성값 |
| `theme`, `variables`, `css`, `checks` | `theme` 및 `brand`에 색이 있으면 테마, 변수, `:root`용 CSS 규칙과 색상 검사 결과 |

[브랜드 색](#브랜드-색) 예제의 로그에서 이벤트를 확인하세요. `setValue(value)`는 사용자 선택과 같이 색을 설정하고 바뀌면 `change`을 보냅니다. `clear()`는 `setValue('')`와 같습니다.

### 폼에서 전달되는 값

`name`을 지정하면 같은 이름의 숨은 필드에 선택 색상을 담습니다. 상속 중에는 빈 문자열이므로 폼에서 별도 코드 없이 ‘미지정’을 제출할 수 있습니다. 페이지 첫 예제에서 확인하세요.

```js
const accent = document.querySelector('sf-input-color[name="accent"]');
accent.addEventListener('change', (event) => {
  saveTheme({accent: event.detail.value || null});
});
```

### 코드 내의 주제

브랜드 색상을 한 번 저장한 뒤에는 페이지에 필드를 계속 둘 필요가 없습니다. `change` 이벤트의 `detail` 안에 있는 `css`이 완성된 테마 규칙입니다. 사이트 CSS(관례상 `@layer project`)에 저장하면 모든 페이지에 적용됩니다.

코드에서도 같은 계산을 할 수 있습니다. `theme` 또는 `brand` 색상 필드를 불러올 때 `SF.ThemePalette`도 제공됩니다.

```js
const theme = SF.ThemePalette.themeFromColor('#2e7d32');
const css = SF.ThemePalette.themeToCss(theme, ':root');
```

| 함수 | 동작 |
|:---|:---|
| `themeFromColor(color, options)` | `#rgb` 또는 `#rrggbb` 색으로 만든 테마 |
| `themeFromHct({hue, chroma}, options)` | 톤과 색상의 주제 |
| `colorToHct(color)` | 색상 가독성 검사: `{hex, hue, chroma, tone}` |
| `themeVariables(theme)` | `{이름: 의미}` 테마 변수: 색조와 반투명 단계 |
| `themeToCss(theme, selector)` | 같은 변수를 지정 선택자(기본 `:root`)에 적용하는 CSS 규칙 |
| `applyTheme(theme, target)` | `target`의 인라인 스타일에 변수를 쓰고 해제 함수를 반환합니다. |

SIMAI 프레임워크의 동일한 기능이, `src/core/js/theme-palette.js` 오픈 저장소의 파일 [`simai/ui-source`](https://github.com/simai/ui-source) 및 HCT 모델 (Google의 `material-color-utilities` 패키지, Apache-2.0 라이선스)에서 나타납니다.

## 접근성

- 그룹 – 그것은 `label`이라는 이름으로 존재하며, 명확한 표시 없이도 `aria-label`로 나타납니다.
- 샘플 - 버튼: `Tab` 해당 버튼으로 화면을 이동, `Enter` 또는 `Space` 창을 엽니다, `Escape` 창을 닫습니다.
- 필드 안 복원 아이콘은 값 다음 `Tab` 정지점입니다. 이름과 툴팁은 ‘상속 색상 복원’ 또는 브랜드 색의 ‘SIMAI 색상 복원’입니다. `clear-label`로 문구를 바꿀 수 있습니다.
- 색상 창의 버튼은 ‘파란색’, ‘사용자 지정 색 #1f6feb’처럼 이름이 있고 선택 상태를 표시합니다. 채도 영역과 색조·투명도 슬라이더는 ‘색조 210°’, ‘불투명도 50%’처럼 값을 알립니다.
- `brand`의 검사 결과는 필드 아래 일반 텍스트이며 화면 낭독기가 필드와 함께 읽습니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | sf-input과 같은 크기 단계(1/3, 1/2, 1, 2, 3)로 인접 입력 필드의 높이에 맞춥니다. |
| `appearance` | 문자열 | `bordered` | `bordered`, `outlined`, `plain` | 견본의 경계입니다. bordered는 얇은 outline-variant 선, outlined는 더 뚜렷한 필드 테두리, plain은 테두리 없음입니다. 채움은 항상 경계 안에 있습니다. |
| `variant` | 문자열 | `field` | `field`, `theme`, `brand` | field는 견본, 값, 펼침 아이콘이 있는 표준 필드입니다. theme는 헤더용 원형 견본으로 같은 선택 창을 열고 텍스트나 테마 설명 행은 없습니다. brand는 디자인 설정 화면에서 코어의 themeChecks 결과를 아래에 표시합니다. theme와 brand는 색 변경 중 target에 테마를 적용하고 확정할 때 저장합니다(SF.ThemePalette, 동적 팔레트 네 개 및 헤더·표지의 브랜드 채움 --sf-brand, --sf-on-brand). 상태 팔레트는 변경하지 않습니다. 값은 항상 알파 없는 코드입니다. |
| `target` | 문자열 | 비어 있음 | — | theme 또는 brand에서 인라인 CSS 변수를 적용할 요소의 선택자입니다. 관리자 UI를 유지하려면 미리 보기 영역으로 한정하세요. 빈 값은 문서 루트, 일치하는 요소가 없는 선택자는 어디에도 적용하지 않음을 뜻합니다. |
| `swatches` | 문자열 | 비어 있음 | — | 제품 색상을 쉼표로 구분합니다. #hex, #hex\|이름 또는 blue\|이름 같은 팔레트 이름을 쓸 수 있습니다. 이름에 공백을 넣을 수 있으며 이름 없는 항목은 공백으로 여러 색을 나눌 수 있습니다. 창의 팔레트 첫 줄에 나타납니다. |
| `palette` | 예/아니요 | 예 | — | 팔레트 탭에서 정적 팔레트의 16가지 색조를 표시할지 정합니다. 값은 언어 중립적인 이름(blue)으로 저장하고 번역된 이름을 표시합니다. 테마가 색조를 정합니다(밝은 테마 50, 어두운 테마 70). palette=’false’면 제품 견본 또는 ‘사용자 지정’만 사용합니다. |
| `custom` | 예/아니요 | 예 | — | 사용자 지정 탭 제공 여부입니다. 색상 영역, 지원 브라우저의 스포이트, 색조 슬라이더, 아래쪽 코드 입력과 ‘적용’ 버튼이 있습니다. `custom="false"`은 팔레트만 남깁니다. 팔레트가 없으면 항상 사용자 지정을 제공합니다. |
| `alpha` | 예/아니요 | 아니요 | — | 사용자 지정 색에 투명도를 허용합니다. 투명도 슬라이더와 백분율 필드를 표시하며 #rrggbbaa를 쓸 수 있습니다. 꺼져 있으면 알파를 제거하고 최근 반투명 색도 숨깁니다. |
| `clearable` | 예/아니요 | 아니요 | — | 선택 색을 상속값으로 되돌릴 수 있는지 정합니다. `theme`이면 두 번째 버튼이 수정 전 페이지 테마로 복원합니다. 사이트가 색을 지정하지 않았으면 SIMAI Framework 색입니다. |
| `disabled` | 예/아니요 | 아니요 | — | — |
| `readonly` | 예/아니요 | 아니요 | — | sf-input의 `readonly`처럼 읽기만 가능합니다. 견본과 이름 또는 코드를 본문 색으로 표시하고 영역선(`outline-variant`)을 사용합니다. 펼침 아이콘, 선택 창, 복원 버튼, 별도 Tab 정지점이 없습니다. 화면 낭독기는 필드와 함께 ‘이름: 값’을 읽으며 폼으로 제출됩니다. 레코드 카드 보기(`module.smart-field-renderers`)가 이 모양을 사용합니다. `disabled`는 현재 사용할 수 없는 필드를 뜻합니다. |
| `name` | 문자열 | 비어 있음 | — | 폼 필드 이름입니다. 숨은 input이 선택값을 보내며 상속 중에는 빈 문자열입니다. |
| `label` | 문자열 | 비어 있음 | — | `sf-input`와 같은 상단 레이블이며 색상 선택 필드 이름이 됩니다. 보이는 레이블 없이 이름을 지정하려면 `aria-label`를 쓰세요. |
| `hint` | 문자열 | 비어 있음 | — | sf-input와 같은 필드 아래 안내입니다. 레이블 글꼴을 쓰고 필드 텍스트보다 한 단계 작습니다. |
| `help` | 문자열 | 비어 있음 | — | 레이블 텍스트(C153 (8)) 뒤의 물음표(sf-help-mark, 모양 C133)를 누르면 설명이 열립니다. sf-input의 `help`처럼 레이블과 같은 크기이며 값보다 한 단계 작습니다. 레이블 행의 높이는 유지됩니다. 도움말의 접근성 이름은 주제에 따라 ‘자세히 보기: &lt;레이블&gt;’가 됩니다. 설명이나 레이블이 비어 있으면 물음표를 표시하지 않습니다. |
| `invalid` | 예/아니요 | 아니요 | — | 오류 상태입니다. 테두리와 아래 선이 오류색으로 바뀝니다. |
| `error-message` | 문자열 | 비어 있음 | — | 필드가 오류 상태인 동안 도움말 대신 아래에 표시할 오류 문구입니다. |
| `choose-label` | 문자열 | — | — | 색상 샘플에 있는 단어입니다. 요소 속성은 페이지 언어의 텍스트를 사용합니다 (영어: ’선택하세요’). |
| `clear-label` | 문자열 | — | — | 상속 색상 복원 컨트롤의 문구입니다. 기본적으로 페이지 언어를 따릅니다. `variant` `theme`에서는 테마 문구를, `variant` `brand`에서는 브랜드 문구(‘SIMAI 색상 복원’)를 사용합니다. |
| `value` | 문자열 | 비어 있음 | — | 팔레트 이름(red, orange, amber, yellow, lime, green, teal, cyan, sky, blue, indigo, violet, purple, pink, brown, gray) 또는 사용자 지정 #rrggbb 코드입니다. 투명도를 지원하면 #rrggbbaa도 가능합니다. #rgb 및 #rgba는 소문자 전체 형식으로 저장합니다. 비어 있으면 상속값이 적용됩니다. theme와 brand는 코드를 저장합니다. |
| `inherited-value` | 문자열 | 비어 있음 | — | 아무것도 선택하지 않을 때 적용할 색입니다. ‘상속됨’ 상태는 같은 색을 직접 선택한 것과 구분되며 테마 변경을 따릅니다. |
| `inherited-text` | 문자열 | 비어 있음 | — | 선택 사항이 없는 경우에 표시되는 텍스트입니다. 값이 지정되지 않은 경우, 페이지의 언어를 사용합니다. |
| `reset-label` | 문자열 | 비어 있음 | — | 상속 색상 복원 버튼의 접근 가능한 이름입니다. `clear-label`로도 지정할 수 있습니다. 생략하면 페이지 언어의 기본값(영어: Reset to inherited)을 사용합니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 그림에 사용되는 템플릿. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `clear()` | 예/아니요 | setValue(’’)처럼 상속 색상으로 되돌리고 변경 여부를 반환합니다. |
| `setValue(value: string)` | 예/아니요 | 사용자가 선택한 것처럼 색상을 정규화해 value에 반영합니다. 기존 확정값과 다르면 input 다음 change를 보내고 변경 여부를 반환합니다. |
| `resetToInherited()` | 예/아니요 | 재설정 버튼처럼 필드를 상속값으로 되돌립니다. 취소 가능한 `sf-field-reset`를 보낸 다음 자체 값을 지우고 필드로 포커스를 옮깁니다. 재설정할 값이 없거나 필드가 비활성 또는 읽기 전용이거나 이벤트를 취소하면 `false`를 반환합니다. |
| `openPicker(options?: object)` | 예/아니요 | 현재 색상 출처의 탭이나 {view: 'palette' \| 'own'}로 창을 엽니다. {anchor}이면 페이지의 지정 요소 옆에 열고 닫을 때 해당 요소에 포커스를 돌려줍니다. 열림 여부를 반환하며 비활성 상태에서는 false입니다. |
| `closePicker(options?: object)` | 예/아니요 | 색상 창을 닫고 버튼에 포커스를 되돌립니다({restoreFocus: false} 제외). true를 반환합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `change` | `{ value: string, name: string, theme: object, variables: object, css: string, checks: array }` | 팔레트 선택, 드래그 종료, 코드 필드에서 포커스 이동이나 Enter, 슬라이더 키 입력 종료, 지우기 시 한 번씩 값을 확정합니다. 값과 폼 이름을 담고 빈 값은 상속 상태를 뜻합니다. theme 또는 brand에 값이 있으면 테마와 변수(네 팔레트 및 브랜드 채움), :root CSS, 검사 결과도 sf-theme-generator 이벤트와 같은 이름으로 전달합니다. |
| `input` | `{ value: string, name: string, theme: object, variables: object, css: string, checks: array }` | 드래그의 각 단계, 코드 입력이 유효한 색이 되는 각 키, change 직전에 발생합니다. 값 및 폼 이름을 전달하며 theme와 brand는 change처럼 테마, 변수, css, 검사 결과도 전달합니다. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | 사용자가 ‘상속값으로 재설정’을 눌렀습니다. 이 이벤트는 해당 필드 전체에 공통이며 폼은 `detail.tag`로 필드를 구분합니다. 자체 값을 지우기 전에 발생하고 `preventDefault()`를 호출하면 기존 값을 유지합니다. 그 밖에는 필드를 비우고 일반 `change`를 보낸 뒤 상속값을 다시 표시하고 포커스를 받습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-input-color>`, 계약 `smart.input-color` 버전 `1.20.1` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 그룹으로 읽습니다. 레이블 또는 `aria-label`을 권장합니다. 키보드: `Tab`, `Enter`, `스페이스`, `Esc`. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-color` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-color` |

## 함께 보기

- [팔레트](/ko/guide/colour/palettes/) — 팔레트 색과 한 색으로 만드는 테마 팔레트
- [주제](/ko/guide/colour/themes/) — 밝은 테마, 어두운 테마와 프로젝트 테마
- 레시피: [‘스타일: 색상과 테마’](/ko/recipes/edit/brand-theme/)
