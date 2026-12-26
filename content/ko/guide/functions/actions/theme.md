---
title: "테마"
description: "SF.Loader에서 밝은 테마, 어두운 테마, 시스템 설정을 선택하고 현재 테마를 읽거나 테마 변경 이벤트를 수신합니다."
---

# 테마

로더는 페이지에 밝은 테마나 어두운 테마를 적용하고 사용자의 선택을 기억합니다. 기기 설정을 따르게 할 수도 있습니다. 페이지 스크립트에서도 기본 테마 선택기와 같은 API로 테마를 지정하거나 전환하고, 적용된 테마를 읽거나 변경을 감지할 수 있습니다.

## 호출 방법

```js
SF.Loader.setTheme('dark');   // 사용자가 선택한 테마 저장
SF.Loader.setTheme('system'); // 다시 기기 설정 따르기
SF.Loader.changeTheme();      // 밝은 테마와 어두운 테마 전환

SF.Loader.theme;              // 현재 적용된 'light' 또는 'dark'
SF.Loader.themePreference;    // 사용자 선택: 'system', 'light', 'dark'

window.addEventListener('sf-theme-change', (event) => {
  const {theme, preference} = event.detail;
});
```

| 멤버 | 동작 |
|:---|:---|
| `setTheme(preference)` | `'light'`와 `'dark'`는 `sf-theme` 쿠키에 저장합니다. `'system'`은 쿠키를 지우고 기기 설정을 따릅니다. 성공하면 `true`, 지원하지 않는 값이거나 로더가 테마를 관리하지 않으면 `false`를 반환합니다. |
| `changeTheme()` | 현재 보이는 테마를 반대쪽 테마로 전환합니다. 반환값은 `setTheme`과 같습니다. |
| `theme` | 현재 페이지에 적용된 테마입니다. |
| `themePreference` | 사용자의 선택입니다. `system`이면 시스템 설정을 따릅니다. |

시작할 때 `window`에서 `sf-theme-change`가 한 번 발생하고, 이후 적용된 테마나 사용자의 선택이 바뀔 때마다 다시 발생합니다.

## 사용할 수 있는 시점

테마 함수는 `sf-loader-init` 이벤트 이후 `SF.Loader`와 함께 사용할 수 있습니다. 시작 시 로더가 테마를 선택하면 `theme`와 `themePreference`의 값이 설정됩니다. [`await SF.ready`](/ko/guide/functions/loading/ready/)로 로더를 기다리세요.

## 예제

문서의 테마는 사이트가 관리하고 아래 예제 프레임의 테마는 로더가 관리합니다. 버튼은 `setTheme`과 `changeTheme`을 호출합니다. 버튼 아래에는 `theme`과 `themePreference`의 실제 값이, 로그에는 `sf-theme-change`가 표시됩니다. 프레임에서는 쿠키를 사용할 수 없어 새로 고칠 때까지만 선택이 유지됩니다.

:::example {id="guide/functions/theme" label="스크립트에서 테마 전환하기" theme_switch=true log_console=true}
:::

로더가 있는 페이지에서는 다음 클래스 기반 버튼으로도 테마를 선택할 수 있습니다.

```html
<button type="button" class="sf-theme-button" data-theme="system">시스템 설정</button>
<button type="button" class="sf-theme-button" data-theme="light">밝게</button>
<button type="button" class="sf-theme-button" data-theme="dark">어둡게</button>
```

[테마 안내](/ko/guide/colour/themes/)와 이 문서의 헤더에서도 테마 선택기를 사용할 수 있습니다.

## 주의할 점

- `window.SF_BOOT_CONFIG = {theme: false}`로 로더의 테마 관리를 끄면 함수들은 `false`를 반환합니다. 이 경우 프로젝트가 `<html>`의 테마 클래스를 설정합니다.
- 격리된 프레임처럼 쿠키를 사용할 수 없는 문서에서는 현재 페이지 세션 동안만 선택을 기억합니다.
- `system`을 선택하면 기기의 설정을 바꾸는 즉시 테마가 바뀝니다.

## 관련 문서

- [테마 안내](/ko/guide/colour/themes/) — 페이지와 개별 영역의 테마 설정입니다.
- [분할 선택기](/ko/smart/actions/segmented/) — 테마 선택에 사용할 수 있는 컴포넌트입니다.
