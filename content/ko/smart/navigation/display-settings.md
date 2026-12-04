---
title: "표시 설정"
description: "사이트 전체의 글자 크기, 배색, 간격, 이미지, 움직임을 선택하는 버튼과 설정 패널입니다."
---

# 표시 설정

:badge[sf-display-settings]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

표시 설정은 기기 설정에서 필요한 옵션을 찾기 어려운 방문자에게 더 큰 글자, 다른 배색, 넓은 간격, 회색조 또는 숨긴 이미지, 움직임 중지를 제공합니다. 패널은 선택을 저장하고 SIMAI Framework 코어가 패널이 없는 페이지를 포함한 사이트 전체에 적용합니다. 저시력 사용자를 위한 보기를 제공하는 학교, 도서관, 공공기관이나 글자 크기와 대비를 선택하게 하려는 사이트에 적합합니다. 목적과 접근성 준수의 범위는 [표시 설정](/ko/guide/accessibility/display-settings/)에서 설명합니다.

## 예제

예제는 헤더, 소식, 메시지, 카드, 표, 폼, 코드가 있는 도서관 페이지입니다. 헤더 위의 ‘저시력용 보기’를 열고 ‘A+’, ‘넓게’ 또는 이미지 ‘숨기기’를 선택하면 페이지 전체가 바뀝니다. `Escape`로 패널을 닫습니다. JavaScript 탭에서 코드를 확인할 수 있습니다.

:::example {id="smart-components/display-settings/overview" label="헤더 위에 설정 패널이 있는 사이트 페이지" preview=sandbox log="sf-display-settings-change" log_console=true log_open=false}
:::

이 예제의 프레임에서는 문서 자체 색상이 전달되어 예제의 배색보다 우선하므로 배색이 정확하게 보이지 않습니다. 실제 사이트에서는 텍스트, 테두리, 버튼, 상태 표시, 링크 전체에 선택한 배색이 적용됩니다.

## 마크업

```html
<sf-display-settings label="저시력용 보기"></sf-display-settings>
```

- `label`는 버튼 레이블이자 패널 이름입니다. 기본값은 ‘표시 설정’입니다. 방문자가 기존 명칭으로 버튼을 찾는 러시아 사이트에서는 ‘저시력용 보기’에 해당하는 레이블을 사용합니다.
- 추가 설정 없이 패널이 사용자의 브라우저에 선택을 저장하고 코어가 각 페이지에 적용합니다.

## 변형

### 버튼 또는 고정 패널

`layout` • 기본값 `disclosure` • [참조 문서](#속성)

| 값 | 사용 시점 |
|:---|:---|
| `disclosure` | 헤더 또는 푸터에 있는 버튼 아래에서 패널이 열립니다. |
| `panel` | 별도 설정 페이지나 푸터에 버튼 없이 열린 패널을 배치합니다. |

:::example {id="smart-components/display-settings/panel" label="페이지에 배치한 패널" preview=sandbox}
:::

### 글꼴 및 링크

`show-font`, `show-links` • 기본값: 꺼짐 • [참조 문서](#속성)

사이트 작성자가 두 그룹을 활성화할 수 있습니다. ‘글꼴’에서는 사이트 글꼴, 산세리프, 세리프 중에서 선택하고 ‘링크’에서는 밑줄을 켭니다. 지정한 배색이 적용된 상태에서는 링크에 항상 밑줄을 표시합니다.

:::example {id="smart-components/display-settings/extra" label="글꼴 및 링크 옵션을 포함한 패널" preview=sandbox}
:::

## 동작

### 패널 구성

| 그룹 | 변형 |
|:---|:---|
| 텍스트 | 100%, 125%, 150%, 175%, 200%. 브라우저 글자 크기를 기준으로 배율을 적용합니다 |
| 색상 | 사이트 기본값, 흰색 바탕에 검은색, 검은색 바탕에 흰색, 검은색 바탕에 노란색, 연한 파란색 바탕에 파란색, 크림색 바탕에 갈색 |
| 간격 | 기본 또는 넓게. WCAG 1.4.12에 따른 줄, 단락, 글자, 단어 간격 |
| 이미지 | 컬러, 회색조 또는 숨김. 숨긴 이미지의 위치에는 `alt` 설명을 표시합니다 |
| 애니메이션 | 시스템 설정을 따르거나 중지. 중지하면 애니메이션과 전환 효과가 멈춥니다 |
| 기본 보기 | 사이트 기본 모양으로 복원하고 저장한 선택을 지웁니다 |

시스템에서 고대비 색(`forced-colors`)을 사용하면 ‘색상’ 그룹이 비활성화되고 ‘시스템이 색상을 설정합니다’라고 표시합니다. 기기에서 이미 움직임을 줄인 경우에는 ‘움직임’ 그룹에 이를 표시합니다.

### 선택 저장 위치

사용자의 브라우저 `localStorage`에만 저장하며 쿠키를 사용하거나 서버로 보내지 않습니다. 코어는 `<html>`의 `data-sf-scheme`, `data-sf-text-scale`, `data-sf-text-spacing`, `data-sf-images`, `data-sf-motion`, `data-sf-font`, `data-sf-links` 속성에 선택을 기록합니다. 사이트에서도 직접 설정할 수 있습니다. 스크립트에서 [`SF.displaySettings`](/ko/guide/functions/person/display-settings/)로 읽거나 변경합니다.

### 이벤트와 재설정

사용자가 설정을 바꾸면 `{settings, previous, setting}`가 포함된 `sf-display-settings-change` 이벤트가 발생합니다. `setting`는 바뀐 항목(`scheme`, `textScale`, `textSpacing`, `images`, `motion`, `font`, `links`) 또는 `reset`입니다. 선택한 모양이 페이지에 적용된 뒤 발생합니다. `settings`는 현재 선택을 제공하는 읽기 전용 속성이고 `reset()` 메서드는 ‘기본 보기’와 같은 동작입니다.

```js
const panel = document.querySelector('sf-display-settings');
panel.addEventListener('sf-display-settings-change', (event) => {
  console.log(event.detail.setting, event.detail.settings);
});
```

### 외형

공개 변수는 `--sf-display-settings-background`(패널 배경), `--sf-display-settings-border-color`(테두리), `--sf-display-settings-label-color`(그룹 레이블), `--sf-display-settings-gap`(그룹 사이 간격), `--sf-display-settings-group-gap`(그룹 안 간격)입니다.

## 접근성

- `aria-expanded`가 있는 버튼이 패널을 엽니다. `Escape`로 닫으면 버튼으로 포커스가 돌아갑니다.
- 패널은 `label`로 이름을 지정한 그룹입니다. 각 설정은 레이블이 있는 그룹이며 선택지는 `aria-pressed`가 있는 토글 버튼입니다. ‘A−’와 ‘A+’에는 ‘글자 작게’, ‘글자 크게’라는 이름이 있습니다.
- 이 패널은 읽기 편의를 위한 기능입니다. 레이블이나 주변 텍스트에서 접근성 표준을 준수한다고 단정하지 마세요. 사이트 자체가 WCAG를 충족해야 합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `label` | 문자열 | — | — | 버튼 레이블 및 패널 이름입니다. 기본값은 ‘표시 설정’입니다. 기존 명칭으로 버튼을 찾는 러시아 사이트는 ‘저시력용 보기’를 사용합니다. |
| `layout` | 문자열 | `disclosure` | `disclosure`, `panel` | `disclosure`는 버튼 아래에 패널을 엽니다(`aria-expanded`). Escape로 닫으면 버튼으로 포커스가 돌아갑니다. `panel`는 별도 페이지나 푸터에 버튼 없이 열린 패널을 표시합니다. |
| `open` | 예/아니요 | 아니요 | — | `disclosure` 형태의 패널이 열려 있는지 나타냅니다. 버튼으로 전환하고 Escape로 닫습니다. |
| `show-font` | 예/아니요 | 아니요 | — | 사이트 기본 글꼴, 산세리프, 세리프 중 고르는 ‘글꼴’ 그룹을 표시합니다(시스템 `--sf-sans`와 `--sf-serif`). 기본적으로 꺼져 있으며 사이트 작성자가 켭니다. |
| `show-links` | 예/아니요 | 아니요 | — | ‘링크에 밑줄 표시’를 제공합니다. 기본적으로 꺼져 있으며 사이트 작성자가 켭니다. 지정 배색에서는 링크에 항상 밑줄을 표시합니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `reset()` | 객체 | ‘기본 보기’입니다. 모든 설정을 사이트 기본 모양으로 되돌리고 저장된 선택을 지웁니다. `setting` `reset`가 담긴 `change`를 보냅니다. 변경한 적이 없으면 `{reason: unchanged}`로 거부합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-display-settings-change` | `{ settings: object, previous: object, setting: string }` | 사용자가 설정을 변경하거나 ‘기본 보기’를 선택했습니다. 페이지에 적용하고 브라우저에 저장한 후 발생합니다. 외부로 전송하지 않습니다. 변경을 감지할 페이지는 이 이벤트를 구독하세요. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-display-settings>`, 계약 `smart.display-settings` 버전 `1.3.0` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더는 그룹으로 읽습니다. 레이블 또는 `aria-label`가 필요합니다. Tab으로 열기 버튼과 패널의 각 버튼에 접근하고 Enter 또는 스페이스로 누릅니다. 열린 `disclosure` 형태의 패널에서 Escape를 누르면 닫히고 버튼으로 포커스가 돌아갑니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/display-settings` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-display-settings` |

## 함께 보기

- [표시 설정](/ko/guide/accessibility/display-settings/) — 패널의 목적과 적용 범위.
- [`SF.displaySettings`](/ko/guide/functions/person/display-settings/) — 스크립트에서 설정 선택.
- [설정](/ko/smart/navigation/settings/) — 테마, 언어, 글자 크기를 포함한 제품 설정 메뉴.
- [언어 선택](/ko/smart/navigation/language/)
