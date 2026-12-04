---
title: "페이지 언어"
description: "SF.language로 페이지 언어를 전환하고 컴포넌트에 새 언어의 문구를 추가하거나 기존 번역을 수정합니다."
---

# 페이지 언어

Framework 컴포넌트는 페이지 언어에 맞춰 문구를 표시합니다. 스크립트에서 `SF.language`로 페이지 언어를 바꿀 수 있습니다. [언어 선택기](/ko/smart/navigation/language/)를 사용하면 이 작업을 자동으로 처리합니다. 새 언어의 문구를 등록하거나 기존 번역 중 한 단어만 바꿀 수도 있습니다. 페이지의 컴포넌트에는 변경 사항이 자동으로 반영됩니다.

## 호출 방법

```js
SF.language.use('en');                                        // 페이지 전체를 영어로 전환
SF.language.register('sf-pager', 'ko', {next: '계속 읽기'});  // 한국어 레이블 하나 변경
SF.language.registerAll('de', {'sf-pager': {next: 'Weiter'}});
const stop = SF.language.onChange(() => redraw());
```

| 멤버 | 동작 |
|:---|:---|
| `current(node)` | 해당 노드에 적용되는 언어 태그를 반환합니다. 지역 코드가 있으면 함께 반환합니다. 기본 노드는 `<html>`입니다. |
| `use(language)` | 페이지 언어를 선택하고 `<html lang>`에 반영한 뒤 선택한 언어를 반환합니다. `use(null)`은 마크업에 지정된 언어로 되돌립니다. |
| `register(component, language, words)` | 한 컴포넌트의 한 언어에 문구를 추가하거나 기존 문구를 덮어씁니다. 지정하지 않은 문구는 유지됩니다. `words`에 `null`을 넘기면 해당 조합에 추가한 문구를 제거합니다. |
| `registerAll(language, {component: words})` | 여러 컴포넌트의 문구를 한 번에 등록합니다. |
| `known(component)` | 해당 컴포넌트에 문구가 등록된 언어 목록을 반환합니다. |
| `components()` | 추가 문구가 등록된 컴포넌트의 목록을 반환합니다. |
| `onChange(listener)` | 언어나 문구가 바뀌면 `listener`를 호출합니다. 반환된 함수를 호출하면 구독을 해제합니다. |
| `forget()` | 추가한 문구와 페이지 언어 선택을 초기화합니다. |

## 사용할 수 있는 시점

코어의 `core.js` 실행 직후부터 사용할 수 있습니다.

## 예제

한국어와 영어 버튼으로 페이지 언어를 전환해 보세요. 한국어를 선택한 상태에서 세 번째 버튼을 누르면 페이지 탐색기의 다음 링크 레이블이 ‘계속 읽기’로 바뀝니다. 언어나 문구가 바뀔 때마다 로그에 현재 언어가 표시됩니다.

:::example {id="guide/functions/language" label="페이지 언어 전환" preview=sandbox log_console=true}
:::

## 주의할 점

- 페이지 일부에 별도의 `lang`이 있으면 `use()` 호출 후에도 그 영역에는 자체 언어가 적용됩니다.
- 요소의 속성으로 문구를 직접 지정하면 언어를 바꾸거나 `register`를 호출해도 유지됩니다. 예를 들어 페이지 탐색기의 `next-label`이 여기에 해당합니다.
- `register` 호출 시 컴포넌트나 언어가 빠지면 `TypeError`가 발생합니다.

## 관련 문서

- [인터페이스 언어](/ko/guide/size-and-type/language/) — 컴포넌트가 언어와 문구를 결정하는 과정입니다.
- [언어 선택기](/ko/smart/navigation/language/) — 사이트 언어를 전환하는 컴포넌트입니다.
- [컴포넌트 문구](/ko/guide/functions/text/page-text/) — 프로젝트 코드에서 노드의 언어로 문구를 가져오는 방법입니다.
