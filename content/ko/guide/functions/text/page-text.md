---
title: "컴포넌트 문구"
description: "SF.pageLanguage로 노드에 적용되는 언어를 확인하고 SF.pageText로 해당 언어의 컴포넌트 문구를 가져옵니다."
---

# 컴포넌트 문구

페이지에 추가하는 레이블, 메시지, 프로젝트 컴포넌트에도 주변 Framework 컴포넌트와 같은 언어를 적용할 수 있습니다. `SF.pageLanguage(node)`는 노드의 언어를 반환합니다. `SF.pageText`는 그 언어로 된 문구를 사전에서 찾으며, 페이지가 `SF.language.register`로 등록한 번역도 반영합니다.

## 호출 방법

```js
const WORDS = {ko: {empty: '아직 항목이 없습니다'}, en: {empty: 'Nothing yet'}};

SF.pageLanguage(node);                          // 'ko'
SF.pageText(WORDS, 'empty', node);              // '아직 항목이 없습니다'
SF.pageText(WORDS, 'empty', node, 'shop-cart'); // shop-cart에 등록한 번역도 적용
```

| 함수 | 반환값 |
|:---|:---|
| `SF.pageLanguage(node)` | 지역 코드를 뺀 언어 코드(`ko`, `pt` 등)입니다. 먼저 `<html>` 아래에서 노드에 가장 가까운 `[lang]`을 찾습니다. 없으면 `SF.language.use()`로 선택한 언어, `<html lang>`, `en` 순으로 결정합니다. |
| `SF.pageText(dictionary, key, node, component)` | 노드의 언어에 해당하는 `key`의 문구입니다. 해당 언어로 `component`에 등록한 문구를 먼저 찾고, 이어서 `dictionary`를 확인합니다. 없으면 지역 코드를 뺀 언어와 영어에 대해 같은 순서를 적용합니다. `component`의 기본값은 노드 자체의 태그 이름입니다. |

## 사용할 수 있는 시점

코어의 `core.js` 실행 직후부터 사용할 수 있습니다.

## 예제

같은 사전과 키를 사용해도 두 영역의 `lang`이 다르면 장바구니 안내 문구가 각각 한국어와 영어로 표시됩니다. 버튼을 누르면 `SF.language.register`로 한국어 문구만 바꾸고 두 영역의 결과를 다시 표시합니다.

:::example {id="guide/functions/page-text" label="노드의 언어로 문구 표시하기" preview=sandbox log_console=true}
:::

## 주의할 점

- 어느 언어에서도 문구를 찾지 못하면 키 자체를 반환합니다.
- `lang`은 섀도 트리 경계를 넘어 찾습니다. 스마트 요소 내부의 노드에도 해당 요소를 감싸는 영역의 언어가 적용됩니다.

## 관련 문서

- [페이지 언어](/ko/guide/functions/text/language/) — 언어를 선택하고 번역을 추가하는 방법입니다.
- [인터페이스 언어](/ko/guide/size-and-type/language/) — 컴포넌트에서 번역 문구를 찾는 순서입니다.
