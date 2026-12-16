---
title: "마크업과 템플릿"
description: "기본 템플릿의 문법, Lit 컴파일, 마크업에 상태를 반영하는 방법, 서버가 출력한 정적 HTML을 브라우저에서 이어 사용하는 과정을 설명합니다."
---

# 마크업과 템플릿

표준이 지향하는 방식은 SIMAI Framework의 CSS 클래스로 HTML 템플릿을 작성하고 빌드할 때 컴파일하는 것입니다. 현재 배포되는 스마트 컴포넌트는 JavaScript(`js/templates/`)에서 마크업을 생성하고 초기 화면을 스냅샷으로 제공합니다. [첫 화면과 지연 로딩](/ko/guide/smart-components/first-paint/)에서 현재 구현을 확인할 수 있습니다.

## 기본 템플릿이 컴포넌트의 마크업입니다

`default` 템플릿은 SIMAI Framework의 CSS 클래스로 작성한 컴포넌트 마크업입니다. 스마트 컴포넌트도 같은 클래스로 모양을 구성하므로 새로운 스마트 컴포넌트를 만들기 전에 별도의 클래스 기반 컴포넌트를 먼저 구현할 필요가 없습니다.

## 템플릿 문법

| 표기 | 동작 |
|:---|:---|
| `{{name}}` | 텍스트 또는 속성값의 일부를 삽입합니다. |
| `:attr="name"` | 값에 따라 속성을 설정합니다. 값이 `false`, `null` 또는 빈 문자열이면 속성을 제거합니다. `checked`, `value`, `disabled`는 DOM 프로퍼티도 설정합니다. |
| `@event="action"` | `behaviour.js`에 정의한 동작을 실행합니다. |
| `if="name"` | 값이 참인 동안만 요소를 표시합니다. |
| `each="item in name" key="item.id"` | 레코드마다 요소를 반복합니다. `key`는 필수입니다. |
| `<x-include name="…">` | 공통 기능이 제공하는 템플릿 조각을 삽입합니다. |

- 이름은 설정, 값 또는 `behaviour.js`의 계산값을 가리킵니다. `!name`과 `a || b`를 쓸 수 있으며 더 복잡한 식은 계산값으로 정의합니다.
- 반복 안에서 다른 목록을 대상으로 `each="column in columns"`처럼 다시 반복할 수 있습니다.
- 반복문 안에서 `{{row.x}}`, `:attr="row.x"`, `@event="action(row)"`는 현재 레코드를 참조합니다. 레코드 상태는 `{{row.@current}}`로 읽습니다.
- 사용자가 입력하는 텍스트 필드에는 포커스가 없을 때만 `:value`를 적용합니다. 그러면 입력 도중 커서가 이동하지 않습니다.
- 기존 컴포넌트는 전환 과정에서 JavaScript 안의 Lit 템플릿을 사용합니다.

**빌드 시 템플릿을 Lit로 컴파일합니다.** 표준은 템플릿 문법을 정의합니다. 현재는 Lit가 화면 갱신, 키 기반 반복, 이벤트 처리, 속성과 프로퍼티 설정을 담당합니다. 빌드가 다른 렌더링 엔진을 대상으로 바뀌더라도 매니페스트와 템플릿은 그대로 사용할 수 있습니다. 표준 자체에는 렌더링 엔진이 없습니다.

다음 예제는 템플릿 문법을 보여 줍니다. 배포본의 `sf-switch`가 사용하는 실제 마크업은 아래의 스냅샷 예제에서 확인하세요.

```html
<label class="sf-switch flex items-cross-center gap-1/2">
  <input type="checkbox" class="sf-switch-input" role="switch"
         :name="name" :value="value" :checked="checked" :disabled="disabled">
  <span class="sf-switch-track"></span>
  <span class="sf-switch-label" if="label">{{label}}</span>
</label>

<ul class="sf-list">
  <li each="row in items" key="row.id" :aria-current="row.@current">
    <button type="button" @click="open(row)">{{row.title}}</button>
  </li>
</ul>
```

## 상태를 마크업에 반영하기

상태별 모양은 `:checked`, `[disabled]`, `[aria-*]` 또는 템플릿에서 출력한 속성과 클래스로 결정합니다. 나중에 스크립트가 클래스를 추가해야만 상태가 보이는 방식은 피하세요.

- 범위의 최솟값·최댓값에 도달했거나, 값을 상속했거나, 요소 위로 항목을 드래그하고 있는 상태처럼 **눈에 보이지만 컴포넌트 값은 아닌 상태**는 호스트 속성으로 선언합니다.

  ```json
  "host-states": {"data-at-min": "boolean", "data-at-max": "boolean", "data-inherited": "boolean"}
  ```

  이 상태들은 값의 변경을 나타내지 않으므로 `change`를 보내지 않습니다.
- 이런 상태에 따라 모양이 바뀌면 호스트에 상태를 반영하고 `host-states`에 선언해야 합니다. 스크립트가 직접 상태 클래스를 추가하면 검증을 통과하지 못합니다.
- 포커스 테두리는 `:focus-visible`로 표시합니다.

## 정적 마크업

**빌드 과정.** 빌더는 모든 컴포넌트의 각 예제를 브라우저에서 열고 렌더링된 HTML을 스냅샷으로 저장합니다. 스냅샷은 소스와 함께 커밋되며 컴포넌트에 포함되어 배포됩니다. [빌드 시 스냅샷 생성](/ko/guide/smart-components/first-paint/#빌드-시-스냅샷-생성)을 참고하세요.

| 파일 | 내용 |
|:---|:---|
| `static/<템플릿>/<예제>.html` | 렌더링이 끝난 예제의 마크업 |
| `static/<템플릿>/<예제>.skeleton.html` | 데이터를 나중에 받는 컴포넌트의 로딩용 스켈레톤 |
| `static/sheets.json` | 마크업에 필요한 스타일시트(코어, 컴포넌트, 아이콘, 유틸리티 그룹)와 `<html>`에 테마 클래스가 필요한지 여부 |

예를 들어 스위치에는 `core.css` 외에도 스타일시트 10개가 필요하며, `<html>`에 `theme-light` 또는 `theme-dark`를 지정해야 합니다.

**정적 HTML을 출력하는 곳.** 서버(Larena, Bitrix), Docara의 정적 페이지, 클래스 기반 컴포넌트의 문서가 정적 마크업을 초기 화면으로 출력합니다. 서버에서 사용해도 안전하다고 표시한 설정으로 템플릿을 직접 렌더링할 수도 있습니다.

**정적으로 렌더링할 수 있는 템플릿.** 템플릿에서 참조하는 이름이 모두 다음 중 하나여야 합니다.

- 설정
- 기본값이 있는 값
- 설정에만 의존하는 순수 계산값. 예를 들어 `"computed": {"state-classes": {"from": ["checked", "disabled"]}}`처럼 선언하고, 템플릿 문법으로 한 번 작성하거나 JavaScript와 서버에 각각 구현합니다.

목록과 객체는 호스트 안의 `<script type="application/json" data-sf-settings>`에 JSON으로 넣습니다. 요소는 처음 렌더링하기 전에 이를 읽습니다. 크기, 포커스, 포트 데이터처럼 브라우저에서만 알 수 있는 정보가 필요하면 `skeleton.html`을 정적 대체 화면으로 사용합니다. 스켈레톤의 외곽 크기는 로딩이 끝난 컴포넌트와 같아야 합니다. [첫 화면과 지연 로딩](/ko/guide/smart-components/first-paint/)

## 브라우저에서 정적 마크업 이어 쓰기

정적 마크업 위에서 활성화되는 요소는 다음 규칙을 따릅니다.

1. 첫 렌더링의 한 프레임 안에서 `data-sf-static` 표시가 있는 **정적 자식을 재사용하거나 교체**합니다. 그 옆에 같은 요소를 중복으로 그리지 않습니다.
2. **설정이 같으면 같은 DOM**을 생성합니다.
3. **초기값은 호스트 속성에서 읽습니다.** 정적 자식의 값과 차이가 있더라도 컴포넌트 상태가 뒤집히지 않습니다.
4. 폼에 제출하는 값은 정적 마크업이 제출하는 값과 같습니다.

이 처리는 스마트 요소의 공통 기반에 구현되어 있습니다. 서버가 출력한 부모 안의 자식도 자기 마크업을 이어 사용하므로 중복 렌더링되지 않습니다. 코어는 정적 마크업이나 스켈레톤이 있는 페이지를 숨기지 않습니다. 아직 정의되지 않은 요소에 둘 다 없는 경우에만 해당 요소를 숨길 수 있습니다.

다음은 배포되는 `sf-switch`의 `reference` 예제 스냅샷입니다(`static/default/reference.html`). 서버는 앞의 문법 예제로 마크업을 재구성할 필요 없이 이 파일을 출력합니다.

```html
<sf-switch style="display: contents;">
  <label class="sf-switch sf-switch--size-1 flex" data-sf-switch-bound="1" data-sf-static>
    <span class="sf-switch-toggler transition flex items-cross-center content-main-start">
      <input type="checkbox" role="switch" value="on">
      <span class="sf-switch-inner transition" aria-hidden="true"></span>
    </span>
  </label>
</sf-switch>
```

먼저 마크업만으로 상태를 표시할 수 있어야 정적 렌더링도 가능합니다. 스위치가 켜진 상태를 스크립트로만 표시한다면 초기 HTML에서는 꺼진 것처럼 보입니다.

## 이메일용 템플릿

SIMAI Framework 스타일시트는 `@layer`, `var()`, `:has()`, `light-dark()`를 사용합니다. 이메일 클라이언트는 폼과 함께 이런 스타일을 제거합니다. 이메일에서 정보를 표시할 컴포넌트는 별도 빌드 단계에서 인라인 스타일을 적용한 전용 템플릿을 생성합니다.

## 함께 보기

- [스마트 컴포넌트의 모양](/ko/guide/smart-components/look/)에서 새 템플릿이 필요한 경우와 설정 변경으로 충분한 경우를 비교하세요.
- [레코드의 행과 노드](/ko/guide/smart-components/entries/)에서 `row.@current` 상태를 확인하세요.
- [검증](/ko/guide/smart-components/quality/)에서 정적 마크업과 브라우저 활성화 검증을 확인하세요.
