---
title: "페이지 조립 과정"
description: "Recipe와 데이터 스냅샷에서 Document를 조립하고 Document에서 HTML을 생성하는 과정을 설명합니다."
---

# 페이지 조립 과정

Framework는 Recipe와 데이터 스냅샷으로 Document를 조립한 다음, Document를 HTML로 변환합니다. 이 과정에서 언제 데이터를 읽고, 무엇을 검증하며, 실패하면 어떤 결과를 반환하는지 살펴봅니다.

## 페이지가 만들어지는 순서

페이지는 다음 순서로 만들어집니다.

```text
Recipe + 설정 및 콘텐츠 스냅샷
              ↓ SF.Composition.resolveRecipe()
     Document + 의존성 목록
              ↓ SF.Composition.render()
        HTML + 리소스 + 상호작용 초기화 정보
```

1. **Recipe 해석.** Framework는 Recipe를 읽고, 제품에서 사용이 허용된 설정과 콘텐츠를 받아 선택된 템플릿과 변형만 펼칩니다.
2. **검증과 정규화.** 조립된 트리가 Document 규격에 맞는지 검사합니다. 검증된 트리를 표준 형식으로 정규화하고 해시를 계산합니다.
3. **렌더링.** 유형별 렌더러는 마크업을 생성하는 함수입니다. 렌더러가 Document를 HTML로 변환하고 필요한 리소스 목록을 만듭니다.

## 조립이 실패하면

어느 단계에서든 오류가 발생하면 조립 전체가 중단됩니다. 반환되는 `document`와 의존성 목록은 모두 `null`이고, 진단 정보에 원인이 기록됩니다. 부분적으로 조립한 Document를 게시할 수는 없습니다. 콘텐츠 접근 거부, 템플릿 리비전 불일치, 순환 참조, 한도 초과도 모두 조립 오류로 처리합니다.

미리보기, 게시, 템플릿이나 콘텐츠 변경 후의 재조립에도 같은 규칙이 적용됩니다. 결과를 만드는 데 어떤 데이터가 쓰였는지 확인할 수 있고, 미완성 페이지가 활성화되는 일도 없습니다.

## 렌더러가 사용하는 데이터

렌더러는 Document를 받은 뒤 **변형을 다시 선택하거나 데이터를 추가로 요청하지 않습니다.** 필요한 입력은 이미 문서 안에 있습니다. 따라서 서버와 브라우저가 같은 Document를 렌더링하면 같은 HTML을 얻습니다.

## 제품에서 Recipe를 생성하는 경우

제품이 자체 소스에서 Recipe를 만들 수도 있습니다. 예를 들어 정적 사이트 생성기는 Markdown과 사이트, 섹션, 페이지에서 상속한 설정을 읽어 Recipe를 생성하고 Framework의 공통 빌더에 전달합니다. 제품의 렌더러는 조립된 Document를 정적 HTML로 변환합니다.

```text
Markdown + 사이트 설정
             ↓ 제품 어댑터
           Recipe
             ↓ resolveRecipe()
          Document
             ↓ 제품 렌더러
           정적 HTML
```

소스 읽기와 설정 상속은 제품이 담당합니다. 공통 규격은 트리를 조립하고 검증하는 방식을 정의합니다. 페이지 보고서에는 Recipe와 Document의 해시가 함께 기록되므로 어떤 입력에서 결과가 나왔는지 추적할 수 있습니다.

서버에서도 Framework 소스 저장소 없이 조립할 수 있습니다. 배포 패키지 `ui`는 Core와 함께 `distr/core/js/composition/`에 ESM 모듈을 제공합니다. 브라우저에서는 Core(`core.min.js` 또는 읽기 쉬운 `core.js`)가 실행되면 바로 `SF.Composition`을 사용할 수 있습니다. [로더 이벤트](/ko/guide/connection/loader/#로더-이벤트)를 기다릴 필요가 없습니다.

서버나 Node.js 빌드에서는 배포 패키지에서 모듈을 가져옵니다. `index.mjs`는 `resolveRecipe`, `validate`, `normalize`, `render`, `extendRegistry`, `createRegistry`, `BUILTIN_TYPE_MANIFESTS`, `compositionTypeFromSmartManifest` 등 `SF.Composition`의 기능을 같은 이름으로 내보냅니다. 기본 내보내기는 `Composition` 객체 자체입니다.

```js
import { readFile } from 'node:fs/promises';
import { render, extendRegistry, compositionTypeFromSmartManifest } from './ui/distr/core/js/composition/index.mjs';

// 같은 배포 패키지의 스마트 컴포넌트 매니페스트에서 유형을 가져옵니다.
const button = JSON.parse(await readFile('./ui/distr/smart/button/smart.manifest.json', 'utf8'));
const doc = JSON.parse(documentJson); // simai.composition.document 형식의 문서
const result = await render(doc, { registry: extendRegistry([compositionTypeFromSmartManifest(button)]) });
```

문서에 스마트 노드가 있다면 결과 페이지에서 Core와 Loader를 불러오세요. 렌더러는 스마트 노드를 컴포넌트 태그로 출력하고 Loader가 해당 컴포넌트를 로드합니다. [레이아웃에서 스마트 컴포넌트 사용하기](/ko/guide/layouts/building/smart-component/)를 참고하세요.

모듈 자체는 `window`나 `document` 같은 브라우저 객체에 의존하지 않습니다. 필요한 전역 API는 `crypto.subtle`, `TextEncoder`, `URL`이며 Node.js 20 이상에서 사용할 수 있습니다. Framework 검증에는 Node.js 20을 사용합니다. 브라우저에서 `crypto.subtle`은 보안 컨텍스트(`https` 또는 `localhost`)에서만 제공됩니다. 사용할 수 없으면 `render()`가 `composition_crypto_unavailable` 오류를 던집니다.

## 관련 문서

- [템플릿, 삽입과 변형](/ko/guide/layouts/building/recipe-templates-and-variants/) — Recipe 작성에 사용하는 구성 요소
- [콘텐츠와 데이터](/ko/guide/layouts/content-and-data/) — 입력, 스냅샷, 의존성 목록
- [조립 및 렌더링 API](/ko/guide/layouts/reference/api/) — 호출 방법, 인수, 반환값
