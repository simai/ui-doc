---
title: "상품 카탈로그"
description: "내장 유형과 외부 데이터 바인딩으로 상품 카탈로그를 구성합니다."
---

# 상품 카탈로그

별도의 **카탈로그 유형**을 만들지 않고 내장 유형과 외부 데이터를 다음과 같이 연결합니다.

- 섹션에 제목과 소개 문단을 넣습니다.
- 첫 번째 열에는 필터를, 두 번째 열에는 상품 카드를 배치할 자리를 둡니다.
- 섹션을 `project/catalog`가 소유한 `products` 데이터 세트의 리비전 `42`에 연결합니다.

예제는 네트워크 요청 없이 데이터 참조와 레이아웃 구조를 보여 줍니다. 상품 조회와 접근 권한 확인은 프로젝트가 담당합니다. 카탈로그를 Recipe 템플릿인 [블록](/ko/guide/layouts/building/block/)으로 저장하면 문서에는 같은 외부 참조가 유지됩니다.

이 방식은 CMS나 애플리케이션에 카탈로그를 통합할 때 유용합니다. 상품을 조회하는 방식을 바꾸더라도 인터페이스 구조를 따로 관리할 수 있습니다.

## 브라우저에서 실행하기

‘카탈로그’를 선택하세요. 첫 번째 열은 필터 영역이고 두 번째 열은 상품 카드 영역입니다. 실제 상품을 불러오지 않아도 두 열의 구조와 데이터 참조를 확인할 수 있습니다. 문서와 검증 보고서의 `bindings` 필드를 비교해 보세요.


:::internal_preview {size="tall" title="레이아웃 예제 미리보기"}
[데모 열기](/ko/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.ko.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.ko.js" lang="javascript" title="index.js"}
:::
