---
title: "테마"
description: "인터페이스를 밝은 테마나 어두운 테마로 전환하거나 시스템 설정으로 되돌립니다."
profile: reference
---

# 테마

:badge[sf-theme-button]{variant=outline scheme=on-surface size=1/2} :badge[1.3.2]{variant=outline scheme=on-surface size=1/2}

테마는 인터페이스 전체의 밝거나 어두운 색상을 결정합니다. 저장된 선택이 없으면 프레임워크는 사용자의 시스템 설정을 따릅니다. 테마 버튼을 사용하면 원하는 모드를 직접 선택할 수 있습니다.

## 예제

:::example {id="components/theme/overview" label="어두운 테마 버튼" preview=sandbox}
:::

이 사이트에서는 문서 설정 패널이 테마를 제어합니다. 따라서 미리보기의 버튼은 마크업을 보여 주며 사이트 테마를 바꾸지 않습니다. 일반 페이지에서는 Core가 로드되면 추가 코드 없이 버튼이 동작합니다.

## 마크업

위 예제는 기본 마크업을 보여 줍니다. 배경이 없는 아이콘 버튼에 `sf-theme-button` 클래스를 추가하고 아이콘을 비워 두세요. 프레임워크가 이름과 아이콘, 툴팁을 자동으로 설정합니다.

- `sf-theme-button` 클래스는 일반 버튼과 아이콘 버튼 모두에 추가할 수 있습니다. 이 클래스는 자체 스타일을 적용하지 않습니다.
- `data-theme`이 없는 버튼은 `<sf-button-icon theme-cycle>`처럼 밝은 테마와 어두운 테마를 전환합니다. 아이콘은 현재 테마를 나타냅니다. 어두운 페이지에는 달, 밝은 페이지에는 해가 표시됩니다. 접근 가능한 이름은 현재 상태(‘테마: 어두움’)를, 툴팁은 클릭 결과(‘테마: 어두움. 클릭하면 밝은 테마로 전환합니다’)를 알려 줍니다. 이 버튼은 눌린 상태를 사용하지 않습니다. 프레임워크가 처음 로드될 때와 테마를 전환할 때 아이콘과 이름, 툴팁을 갱신합니다. 빈 아이콘과 두 기본 아이콘만 교체하므로 사용자 지정 아이콘은 유지됩니다.
- `data-theme="system"`, `"light"` 또는 `"dark"`을 지정한 버튼은 해당 모드를 선택합니다.
- 프레임워크는 `html` 요소에 `theme-light` 또는 `theme-dark` 클래스를 지정하여 테마를 설정합니다. 컴포넌트와 유틸리티의 색상은 해당 클래스를 따릅니다.

## 변형

### 모드 선택

시스템, 밝게, 어둡게 중에서 직접 선택하려면 [세그먼트 선택기](/ko/smart/actions/segmented/) `<sf-segmented theme-switch>`를 사용하세요. 버튼 높이의 트랙에 현재 모드를 표시합니다. 클래스로 구현할 때는 `data-theme` 속성이 있는 `sf-theme-button` 버튼을 8만큼의 간격(`gap-1/3`)으로 배치하세요. 현재 모드와 값이 같은 버튼이 선택됩니다. 사용자가 선택한 값이 없으면 기본값은 `system`입니다. `data-theme`이 없는 단일 버튼은 사이트 헤더에 적합합니다. 시스템 설정으로 되돌리는 기능이 필요한 헤더나 설정 페이지에는 모드 선택기를 사용하세요.

:::example {id="components/theme/preferences" label="모드 선택" preview=sandbox}
:::

## 적용

### 프로필 설정에서 테마 선택

공간이 충분하면 아이콘과 레이블이 있는 `sf-theme-button` 버튼 세 개가 단일 버튼보다 이해하기 쉽습니다. 시스템 설정으로 돌아가려면 이러한 모드 선택이 필요합니다. 이 사이트는 자체 테마를 유지하므로(`SF_BOOT_CONFIG.theme = false`) 예제는 선택한 테마를 카드에 적용합니다. 일반 페이지에서는 SIMAI Framework가 페이지 전체의 테마를 변경하므로 예제 코드는 필요하지 않습니다.

:::example {id="components/theme/settings-card" label="설정 화면의 테마"}
:::

테마가 주 기능이 아닌 헤더에는 버튼 하나를 배치하세요. 시스템 설정으로 되돌릴 수 있어야 하는 헤더에는 `theme-switch`를 지정한 [세그먼트 선택기](/ko/smart/actions/segmented/)를, 설정 페이지에는 레이블이 있는 버튼 그룹을 사용하세요.

## 접근성

- 프레임워크는 로드 시점과 테마가 바뀔 때마다 `data-theme`이 있는 선택 버튼에 `role="radio"`와 `aria-checked`을 설정합니다. 나중에 추가된 버튼도 처리합니다. 여러 값 중 하나를 선택하는 라디오 그룹이므로 `role="radiogroup"`와 `aria-label`(‘테마 선택’)를 지정한 요소로 감싸세요.
- 프레임워크는 선택한 버튼에 `aria-checked`과 함께 `active` 클래스를 추가하여 현재 모드를 시각적으로도 표시합니다. Smart 버튼에서는 내부 버튼에 적용합니다.
- `data-theme`이 없는 버튼에는 페이지 언어에 맞춰 ‘테마: 어두움’ 또는 ‘테마: 밝음’이라는 이름이 지정됩니다. `title` 툴팁은 클릭 결과를 설명하며 `aria-pressed`은 설정하지 않습니다.
- 테마를 변경해도 포커스는 이동하지 않습니다.

## JavaScript

`SF.Loader.setTheme(preference)`은 `system`, `light`, `dark`를 허용하며 그 밖의 값에는 `false`를 반환합니다. 사용자가 직접 선택한 테마는 경로가 `/`이고 도메인이 지정되지 않은 `sf-theme` 쿠키에 30일 동안 저장됩니다. 현재 호스트의 모든 페이지가 선택을 공유하며 하위 도메인에는 적용되지 않습니다. `setTheme('system')`은 쿠키를 삭제하고 시스템 설정을 다시 따릅니다. 프레임워크는 이 설정의 변경을 감지합니다. `SF.Loader.changeTheme()`은 `data-theme`이 없는 버튼과 마찬가지로 밝은 테마와 어두운 테마를 전환합니다.

테마를 바꾸면 `window`에서 `sf-theme-change` 이벤트가 발생합니다. `detail`의 `theme` 필드는 현재 적용된 테마(`light` 또는 `dark`), `preference` 필드는 선택한 모드(`system`, `light` 또는 `dark`)를 나타냅니다.

```js
window.addEventListener('sf-theme-change', (event) => {
  chart.setColors(event.detail.theme);
});
```

다른 방식으로 페이지 테마를 관리한다면 Core가 시작되기 전에 `SF_BOOT_CONFIG.theme = false`을 지정하세요. 프레임워크가 테마 클래스를 변경하거나 저장된 선택을 읽지 않습니다.

## 관련 문서

- [밝은 테마와 어두운 테마](/ko/guide/colour/themes/#테마)
- [모든 변수](/ko/guide/colour/all-tokens/)
