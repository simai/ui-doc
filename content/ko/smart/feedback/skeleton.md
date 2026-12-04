---
title: "스켈레톤"
description: "데이터를 불러오는 동안 콘텐츠와 같은 모양으로 자리를 확보합니다."
---

# 스켈레톤

:badge[sf-skeleton]{variant=outline scheme=on-surface size=1/2} :badge[1.3.3]{variant=outline scheme=on-surface size=1/2}

스켈레톤은 텍스트 줄, 아바타, 이미지, 카드처럼 아직 로드 중인 콘텐츠의 자리를 회색 도형으로 채웁니다. 데이터가 도착해도 레이아웃이 밀리지 않고 독자는 페이지 구성을 미리 파악할 수 있습니다. 레이아웃을 모르면 [스피너](/ko/smart/feedback/spinner/)를, 완료된 비율을 알면 [진행 막대](/ko/smart/feedback/progress-bar/)를 사용하세요.

같은 형태를 클래스로 구현하려면 [스켈레톤](/ko/components/feedback/skeleton/)을 참고하세요. 이 요소도 해당 컴포넌트의 클래스를 사용하며 JavaScript 없는 정적 마크업에도 적용할 수 있습니다.

## 예제

:::example {id="smart-components/skeleton/overview" label="작성자 카드 로딩 중"}
:::

## 마크업

텍스트 한 줄은 속성 없는 태그로 표시합니다.

```html
<sf-skeleton></sf-skeleton>
```

데이터를 기다리는 영역의 콘텐츠 위치에 스켈레톤을 배치하고 해당 영역에 `aria-busy="true"`를 지정하세요(‘접근성’ 참고).

## 변형

### 폼

`kind` • 기본값 `text` • [참조 문서](#속성)

`kind`는 도형의 형태를 지정합니다. `text`는 텍스트 줄(기본값), `circle`는 원, `square`는 버튼이나 썸네일 자리의 정사각형, `rounded`는 카드나 이미지 자리의 블록입니다. 텍스트 줄과 정사각형 모서리는 버튼과 필드처럼(`--sf-radius--ui`), 블록 모서리는 카드처럼(`--sf-radius--surface`) 둥글게 표시합니다. `width`와 `height`가 없으면 원, 정사각형, 블록은 각 크기 단계의 정사각형 영역을 차지합니다. `1` 크기에서는 버튼 및 아바타와 높이가 같습니다. ‘예제’에서처럼 `type` 없는 원으로 아바타 자리를 확보할 수 있습니다. `type="icon"`는 도형을 현재 단계의 아이콘 크기로 만듭니다.

:::example {id="smart-components/skeleton/kind" label="도형의 형태"}
:::

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`size`는 텍스트 크기 척도에서 정한 각 도형의 높이입니다. 범위는 `1/7`부터 `7`까지이고 기본값은 `1`입니다. 들어갈 텍스트와 같은 단계를 선택하세요.

:::example {id="smart-components/skeleton/sizes" label="텍스트 크기에 따른 도형 높이"}
:::

### 행

`count`, `width`, `height` • [참조 문서](#속성)

`count`(1~20)은 요소 하나에 표시할 도형 수입니다. `width`와 `height`는 쉼표로 구분한 값을 받아 도형에 차례로 적용하고 끝에 도달하면 처음부터 반복합니다. 길이가 다른 세 줄도 요소 하나로 표현할 수 있습니다(`width="100%,80%,60%"`). 백분율, 크기 토큰 이름(`a8`, `b4`) 또는 `var(--sf-…)`를 사용하세요. 다른 값은 무시합니다.

:::example {id="smart-components/skeleton/lines" label="행"}
:::

### 애니메이션

`animation` • 기본값 `pulse` • [참조 문서](#속성)

`animation`는 애니메이션을 선택합니다. `pulse`는 투명도를 부드럽게 바꾸고(기본값), `wave`는 도형 위로 빛이 지나가고, `none`는 움직임을 끕니다. 시스템에서 동작 줄이기를 설정하면 도형은 정지 상태로 표시됩니다.

:::example {id="smart-components/skeleton/animation" label="도형 애니메이션"}
:::

## 동작

### 실제 콘텐츠로 교체하기

데이터가 준비되었는지는 애플리케이션이 판단합니다. 콘텐츠 자리에 스켈레톤을 표시해 두었다가 응답을 받으면 교체하세요.

```js
const region = document.querySelector('#author');
region.setAttribute('aria-busy', 'true');
const author = await api.getAuthor(id);
region.replaceChildren(renderAuthor(author));
region.removeAttribute('aria-busy');
```

예제는 1.5초 후 응답을 받습니다. 버튼을 누르면 스켈레톤이 다시 표시되고 카드를 새로 불러옵니다.

:::example {id="smart-components/skeleton/replace" label="응답을 받은 후 표시하는 카드" preview=sandbox}
:::

## 접근성

- 도형 자체는 정보를 전달하지 않으므로 스크린 리더에서 숨기며 포커스를 받지 않습니다.
- 스켈레톤이 있는 영역에 `aria-busy="true"`를 설정해 로딩 상태를 알리고 콘텐츠가 표시되면 해당 속성을 제거하세요.
- 오래 걸리는 경우 `role="status"`를 사용해 대기 안내를 텍스트로 한 번만 알려 주세요.
- 오류 또는 빈 결과를 안내할 때는 스켈레톤 대신 상황을 설명하는 텍스트를 표시하세요.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `size` | 문자열 | `1` | `1/7`, `1/6`, `1/5`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7` | — |
| `width` | 문자열 | `100%` | — | 각 도형의 너비입니다. 쉼표로 구분한 값이 차례로 반복 적용됩니다. 백분율, `a0`~`a9` 또는 `b0`~`b9` 범위의 크기, `var(--sf-...)`를 허용하며 그 밖의 값은 무시합니다. 기본값은 100%입니다. |
| `height` | 문자열 | 비어 있음 | — | 각 도형의 높이입니다. 쉼표로 구분한 값이 차례로 반복 적용됩니다. 백분율, `a0`~`a9` 또는 `b0`~`b9` 범위의 크기, `var(--sf-...)`를 허용하며 그 밖의 값은 무시합니다. 비워 두면 크기 단계의 높이를 사용합니다. `type="icon"` 형태에는 너비와 높이 모두 적용되지 않습니다. |
| `count` | 정수 | `1` | 1~20 | — |
| `animation` | 문자열 | `pulse` | `pulse`, `wave`, `none` | — |
| `kind` | 문자열 | `text` | `text`, `circle`, `square`, `rounded` | 자리표시자의 형태입니다. 텍스트 줄, 원, 정사각형, 둥근 블록 중 하나를 사용합니다. |
| `type` | 문자열 | 비어 있음 | 빈 값, `icon` | `type="icon"`는 아이콘 자리를 위한 자리표시자이며 모든 `kind`와 조합할 수 있습니다. |
| `items` | 문자열 | 비어 있음 | — | — |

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
| `setState(nextState: object)` | 객체 | 각 키를 케밥 표기법 속성으로 기록합니다. false, null, undefined, 빈 문자열은 속성을 제거하고 true는 값이 비어 있는 속성을 설정합니다. 나머지 값은 문자열로 변환합니다. |

### 이벤트

고유 이벤트가 없습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-skeleton>`, 계약 `smart.skeleton` 버전 `1.3.3` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더 전용 역할은 없습니다. 레이블 또는 `aria-label` 사용을 권장합니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/skeleton` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-skeleton` |

## 함께 보기

- [스켈레톤](/ko/components/feedback/skeleton/) — 클래스로 구현하는 로딩 자리표시자.
- [스피너](/ko/smart/feedback/spinner/) — 레이아웃을 알 수 없을 때의 로딩 표시.
- 레시피: [‘카드로 선택하기’](/ko/recipes/find/choice-cards/), [‘페이지의 첫 화면’](/ko/recipes/progress/first-paint/)
