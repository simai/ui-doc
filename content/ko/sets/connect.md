---
title: "세트 연결"
description: "SIMAI Framework Core 스크립트의 data-sf-sets 속성 한 줄로 세트를 연결합니다. 이 속성에서 버전을 고정하거나 세트를 여러 개 지정할 수 있으며, 직접 제공하는 주소도 설정할 수 있습니다."
---

# 세트 연결

SIMAI Framework Core 스크립트에 세트 이름을 값으로 지정한 `data-sf-sets` 속성 한 줄을 추가합니다. Loader가 호환되는 릴리스를 찾고 페이지에 실제로 쓰이는 세트 컴포넌트만 로드합니다.

SIMAI Framework `5.20261103.2154`(`core.runtime` 1.25.0) 이상의 Loader에서 `data-sf-sets` 속성을 지원합니다.

## 한 줄로 연결하기

다음 예제는 SIMAI Framework `5.20261128.1600` 릴리스에 효과 세트를 연결하고 페이지에 효과 하나를 추가합니다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/core/css/core.min.css">
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/core/js/core.min.js" data-sf-sets="effects"></script>

<sf-effect effect="aurora-curtain" speed="200"></sf-effect>
```

실제 프로젝트에서는 `5.20261128.1600` 자리에 프로젝트가 고정한 `@simai-studio/ui` 패키지 버전을 지정합니다. `5.20261103.2154` 이상이 필요합니다([버전](/ko/guide/connection/versions/) 참고). Loader는 공통 릴리스 카탈로그에서 해당 SIMAI Framework와 호환되는 가장 최신 세트 릴리스를 선택합니다. 예제에서는 `effects` 1.0.0을 찾아 jsDelivr에서 로드합니다.

## 세트 버전 고정

페이지에서 같은 버전을 계속 사용하려면 세트 이름 뒤에 `@`를 붙여 버전을 적습니다.

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="effects@1.0.0"></script>
```

버전을 고정하면 Loader는 릴리스 카탈로그를 조회하지 않고 npm의 `@simai-studio/effects@1.0.0` 패키지에서 세트를 직접 가져옵니다. 운영 프로젝트에서는 이 방식으로 연결합니다. 프로젝트에서 고정 버전을 바꿀 때만 세트 버전이 달라집니다.

## 여러 세트 연결

세트 이름을 공백으로 구분합니다. 세트마다 버전을 따로 지정할 수 있습니다.

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view chat@1.1.1"></script>
```

세트가 다른 세트의 컴포넌트를 사용하는 경우에는 두 세트 모두 페이지에 지정합니다. 예를 들어 채팅은 `view` 세트의 컴포넌트로 대화를 표시합니다. Loader는 두 번째 세트를 자동으로 연결하지 않습니다.

## 자체 서버나 로컬 복사본 사용

CDN 대신 자체 서버나 로컬 복사본에서 세트를 가져올 수 있습니다. Core 스크립트보다 앞에서 `SF_BOOT_CONFIG`에 주소를 지정합니다.

```html
<script>
  window.SF_BOOT_CONFIG = {packages: {effects: '/assets/sets/effects/dist/smart'}};
</script>
<script src=".../distr/core/js/core.min.js"></script>
```

`SF_BOOT_CONFIG.packages`에서는 다음 중 하나로 세트를 지정할 수 있습니다.

| 설정값 | 의미 |
|:---|:---|
| `effects: true` | `data-sf-sets="effects"`와 마찬가지로 카탈로그에서 릴리스를 선택합니다. |
| `effects: '1.0.0'` | 지정한 npm 패키지 버전을 사용하며 카탈로그는 조회하지 않습니다. |
| `effects: '/assets/sets/effects/dist/smart'` | 지정한 주소에서 세트를 가져옵니다. |

`SF_BOOT_CONFIG`와 `data-sf-sets` 양쪽에 같은 세트를 지정하면 `SF_BOOT_CONFIG`의 설정을 적용합니다.

## 연결 문제 해결

세트 연결에 실패해도 페이지의 다른 컴포넌트는 계속 작동합니다. Loader는 브라우저 콘솔에 경고를 표시합니다.

| 문제 | 동작 |
|:---|:---|
| 페이지에 세트를 지정하지 않음 | 세트 컴포넌트의 태그가 정의되지 않은 채로 남습니다. `SF.package('effects')`는 오류와 함께 추가할 설정을 알려 줍니다. |
| 카탈로그에 세트가 없거나 현재 SIMAI Framework와 호환되는 릴리스가 없음 | 이유가 담긴 경고가 표시되고 해당 세트 컴포넌트는 로드되지 않습니다. 버전을 고정하거나 자체 주소를 지정하세요. |
| `data-sf-sets`에 세트 이름이 아닌 값이 들어감 | 해당 값을 건너뛰고 경고를 표시합니다. |
| 세트 파일을 로드하지 못함 | 주소가 담긴 경고를 표시하며 해당 세트의 컴포넌트는 로드되지 않습니다. |
| 세트에 필요한 다른 세트가 페이지에 연결되어 있지 않음 | 디버그 모드(`?sf-debug`)에서는 Loader가 빠진 세트 이름을 알려 줍니다. |
