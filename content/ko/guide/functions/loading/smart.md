---
title: "프로젝트의 스마트 컴포넌트 만들기"
description: "SF.smart, SF.SfBaseElement, SF.html, SF.render, SF.nothing으로 프로젝트 전용 스마트 컴포넌트를 구현합니다."
---

# 프로젝트의 스마트 컴포넌트 만들기

프로젝트 전용 컴포넌트도 Framework 컴포넌트와 같은 기본 클래스를 상속하면 HTML 속성에서 설정을 읽고 페이지 언어를 사용하며 템플릿을 렌더링할 수 있습니다. 기본 클래스와 도우미 함수는 `SF.smart`에서 가져옵니다. 기본 클래스와 템플릿 함수는 `SF`에도 직접 노출됩니다.

## 호출 방법

```js
await SF.loadSmartBase();
const {SfBaseElement, html} = SF.smart;

class ProjectGreeting extends SfBaseElement {
  static get props() { return {name: {type: String, default: '방문자'}}; }
  template() { return html`<p>${this.getProp('name')}님, 안녕하세요!</p>`; }
}
ProjectGreeting.define('project-greeting');
```

| 이름 | 용도 |
|:---|:---|
| `SF.smart.SfBaseElement`, `SF.SfBaseElement` | 스마트 요소의 기본 클래스입니다. 하위 클래스에서 `static get props()`로 설정을 선언하고 `template()`으로 화면을 구성한 뒤 `define(tag)`로 태그를 등록합니다. |
| `SF.smart.html`, `SF.html` | 스마트 요소의 템플릿을 작성하는 Lit 템플릿 태그입니다. |
| `SF.smart.render`, `SF.render` | `render(템플릿, 노드)` 형식으로 지정한 DOM 노드에 템플릿을 렌더링합니다. |
| `SF.smart.nothing`, `SF.nothing` | 템플릿의 해당 위치에 아무것도 렌더링하지 않을 때 사용합니다. |
| `toBoolean`, `toNumber`, `normalizeEnum`, `parseJsonAttribute`, `toAttributeName` | 각각 불리언이나 숫자로 변환하고, 허용된 열거값을 확인하고, JSON 속성을 해석하거나, 프로퍼티 이름을 HTML 속성 이름으로 바꿉니다. |

## 사용할 수 있는 시점

페이지의 첫 번째 스마트 요소가 공통 기반을 불러오거나 [`await SF.loadSmartBase()`](/ko/guide/functions/loading/smart-base/)가 완료되면 사용할 수 있습니다. 둘 다 실행되지 않은 페이지에는 `SF.smart`가 없습니다.

## 예제

`project-greeting`은 HTML 속성에서 이름을 읽어 인사말을 표시합니다. 버튼으로 이름을 바꾸면 컴포넌트가 인사말을 다시 렌더링하고 로그에 새 이름이 표시됩니다.

:::example {id="guide/functions/smart" label="프로젝트의 스마트 컴포넌트" preview=sandbox log_console=true}
:::

## 주의할 점

- 프로젝트 태그에는 프로젝트 고유의 접두사를 사용하세요. `sf-`는 Framework 컴포넌트의 접두사입니다.
- 프로젝트에서 작성한 컴포넌트 스크립트는 직접 연결해야 합니다. 태그를 감지한 로더가 자동으로 불러오게 하려면 [컴포넌트 패키지](/ko/guide/connection/loader/#컴포넌트-패키지)로 구성하세요.

## 관련 문서

- [컴포넌트 모델](/ko/guide/smart-components/model/) — 스마트 컴포넌트의 구성 요소를 설명합니다.
- [프로젝트에 연결하기](/ko/guide/connection/project-setup/) — Framework와 프로젝트 컴포넌트의 역할을 설명합니다.
