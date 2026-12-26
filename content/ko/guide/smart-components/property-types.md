---
title: "속성 타입 갤러리"
description: "SF.fieldRenderers가 지원하는 모든 속성 타입과 변형을 조회 모드와 편집 모드로 나란히 비교합니다."
---

# 속성 타입 갤러리

레코드 카드와 테이블, Larena의 사이트 설정, 다른 제품의 폼은 모두 같은 [속성 타입별 필드 렌더러](/ko/guide/smart-components/field-renderers/)를 사용합니다. 아래 갤러리에서는 각 타입과 변형에 대해 값을 읽을 때와 편집할 때의 모습을 나란히 볼 수 있습니다. 목록은 `SF.fieldRenderers.registry`에서 가져오므로 새 릴리스에 추가된 타입도 자동으로 표시됩니다.

## 모든 타입

‘읽기 전용’을 켜면 값을 바꿀 수 없을 때 각 필드가 어떻게 표시되는지 확인할 수 있습니다. 필드를 편집하면 `setFieldValue`를 통해 변경값이 호스트 페이지에 전달됩니다. 표 아래에는 호스트가 받은 값이 표시됩니다.

:::example {id="guide/property-types/gallery" label="모든 타입"}
:::

## 갤러리 읽는 법

- **타입** 열에는 이름과 `propertyType` 코드가 표시됩니다. 변형이 있으면 구분점 뒤에 `variant`가 표시됩니다.
- **조회** 열은 `renderViewField`로 레코드 카드에 표시할 값을 렌더링합니다. 빈 값은 대시로 표시합니다.
- **편집** 열은 `renderEditField`로 크기 `1/2`의 입력 컨트롤을 렌더링합니다. 레코드 선택 필드(`user`, `record`, `relation`)는 호스트에서 짧은 후보 목록을 받고, `lookup`은 `options`에서 후보를 가져옵니다.
- 갤러리에서는 기존 파일을 표시합니다. 업로드를 사용하려면 호스트가 `startFieldUpload`와 `getFieldUploads`를 구현해야 합니다.

각 타입이 받거나 반환하는 값은 [타입별 값](/ko/guide/smart-components/field-renderers/#타입별-값)과 [호스트와 변경 처리](/ko/guide/smart-components/field-renderers/#호스트와-변경-사항)에서 확인하세요.
