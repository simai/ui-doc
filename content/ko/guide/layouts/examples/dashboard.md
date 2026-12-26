---
title: "대시보드"
description: "섹션과 열, 컴포넌트, 스마트 컴포넌트를 트리로 조합해 대시보드를 설계합니다."
---

# 대시보드

지표 대시보드, 사용자 계정 화면, 운영자 작업 화면을 설계할 때는 먼저 화면 영역과 데이터 흐름을 정합니다. 그다음 계약이 확인된 유형을 연결해 섹션, 열, 컴포넌트, 스마트 컴포넌트로 이루어진 트리를 구성합니다.

대시보드를 요약 섹션과 표 섹션으로 나눕니다. 요약에는 프로젝트에서 만든 지표 카드를 배치합니다. 표는 [선언적 계약](/ko/guide/layouts/building/smart-component/#선언적-계약)을 갖는 스마트 컴포넌트입니다. 한 표에서 선택한 항목을 다른 표의 컨텍스트로 전달하려면 [레이아웃의 복합 컴포넌트](/ko/guide/layouts/building/composite-smart-component/)에서 설명하는 `layout.scope`를 사용합니다. 헤더, 탐색 메뉴, 본문처럼 고정된 부분은 [페이지 영역](/ko/guide/layouts/building/slots/#페이지-영역)으로 정의하면 편리합니다.

이렇게 나누면 하나의 거대한 컴포넌트가 화면 렌더링부터 데이터 조회와 권한 관리까지 모두 맡는 일을 피할 수 있습니다.

## 브라우저에서 실행하기

‘복합 인터페이스’를 선택하세요. 예제의 두 섹션에는 요약과 최근 활동이 고정된 값으로 표시됩니다. 실제 표나 카드는 별도로 등록한 유형으로 연결합니다. 유형을 등록하기 전에도 문서의 구조를 검증할 수 있으며, 프로젝트는 확인된 노드에 데이터를 연결합니다.


:::internal_preview {size="tall" title="레이아웃 예제 미리보기"}
[데모 열기](/ko/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.ko.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.ko.js" lang="javascript" title="index.js"}
:::
