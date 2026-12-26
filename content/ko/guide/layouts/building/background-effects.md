---
title: "배경 효과"
description: "영역별 배경 애니메이션을 구성합니다. effect.json 매니페스트와 테마, 효과 카탈로그의 무결성 검증, 마크업 및 SF.Effects 사용법과 검사 도구를 설명합니다."
---

# 배경 효과

**배경 효과**는 페이지의 특정 영역에 그리는 애니메이션입니다. 로그인 화면 한쪽의 일러스트, 큰 블록의 배경, 여러 카드의 창을 통해 이어지는 장면 등에 사용할 수 있습니다. 효과는 `effect.json` 매니페스트와 JavaScript 모듈 하나로 구성됩니다. 제품은 코드를 실행하기 전에 매니페스트만 읽어 효과를 목록에 표시하고, 설명을 보여 주고, 설정 폼을 생성할 수 있습니다. [`simai.effect` 1.5.0](#표준-요구-사항)이 규칙을 정의합니다. Framework는 매니페스트 스키마, 코어의 `SF.Effects`, 검사 도구를 제공합니다. 완성된 효과는 [효과 카탈로그](#효과-카탈로그)에 있으며 설치, 활성화, 설정 저장은 제품이 담당합니다.

## 매니페스트

```json
{
  "schema": "simai.effect",
  "schema_version": 1,
  "id": "sample-dots",
  "version": "1.0.0",
  "label": {"ko": "점", "en": "Dots"},
  "entry": "sample-dots.js",
  "surfaces": ["sign-in", "hero"],
  "schemes": ["dark", "light"],
  "capabilities": ["windows"],
  "settings": [
    {"key": "count", "type": "integer", "label": {"ko": "점 개수"}, "default": 24, "min": 4, "max": 200},
    {"key": "speed", "type": "number", "label": {"ko": "속도"}, "default": 1, "min": 0.25, "max": 4, "step": 0.25},
    {"key": "shape", "type": "choice", "label": {"ko": "모양"}, "default": "round",
      "options": [{"value": "round", "label": {"ko": "원"}}, {"value": "square", "label": {"ko": "정사각형"}}]}
  ],
  "needs": {"network": false}
}
```

| 필드 | 필수 여부 | 용도 |
|:---|:---|:---|
| `schema` | 필수 | 형식 이름 `simai.effect`를 `"schema_version": 1`과 함께 씁니다. `simai.effect.v1`도 허용되며 이때는 `schema_version`이 필요하지 않습니다. |
| `schema_version` | `simai.effect` 사용 시 필수 | 값은 `1`입니다. |
| `id` | 필수 | 효과 이름. 소문자 라틴 문자로 시작하며 뒤에 소문자, 숫자, 하이픈을 1~40자 씁니다. |
| `version` | 필수 | `<주 버전>.<부 버전>.<수정 버전>` 형식의 효과 버전 |
| `label` | 필수 | `{"ko": "…", "en": "…"}`처럼 언어별로 지정한 이름. 최대 200자 |
| `author` | 선택 | 작성자. 최대 200자 |
| `homepage` | 선택 | 작성자가 효과를 소개하는 페이지. 사용자 이름과 비밀번호가 없는 `http` 또는 `https` 주소 |
| `interactive` | 선택 | `true`이면 페이지 콘텐츠에 가려지지 않은 효과 노드가 호버, 클릭, 휠, 터치에 반응합니다. 생략하거나 `false`이면 영역이 포인터 입력을 받지 않습니다. |
| `entry` | 필수 | 매니페스트와 같은 디렉터리에 있는 `.js` 또는 `.mjs` 모듈 파일 |
| `styles` | 선택 | 같은 디렉터리에 있는 `.css` 파일 최대 8개 |
| `preview` | 선택 | 기본 색상 체계로 그린 목록용 이미지. `.png`, `.jpg`, `.jpeg`, `.webp` 지원 |
| `surfaces` | 필수 | `sign-in`처럼 이 효과를 선택할 수 있는 페이지 영역 |
| `schemes` | 선택 | 지원하는 색상 체계. `dark`, `light` 또는 둘 다 지정합니다. 첫 번째가 **기본 색상 체계**입니다. 생략하면 둘 다 지원합니다. |
| `pair` | 선택 | 같은 역할을 다른 색상 체계로 그리는 [짝 효과](#짝-효과) |
| `capabilities` | 선택 | `["windows"]`이면 [창 모드](#창-모드)로 그릴 수 있습니다. |
| `settings` | 필수 | 최대 40개의 설정. 빈 목록도 허용합니다. |
| `needs` | 필수 | 정확히 `{"network": false}`를 지정합니다. 효과는 네트워크 요청을 보내지 않습니다. |

그 밖의 필드는 허용하지 않습니다. 매니페스트 스키마 1.3.0은 `ui` 배포본의 `distr/core/contracts/effect.v1.schema.json`에 있습니다. `schemes`, `pair`, `capabilities`를 생략한 매니페스트도 검증할 수 있습니다.

### 짝 효과

`pair`는 같은 역할을 다른 색상 체계로 그리는 효과를 가리킵니다. 하나의 색상 체계만 지원하는 효과에서만 지정합니다. 짝 효과에도 본래 효과와 같은 검증 규칙이 적용됩니다.

- 식별자로 지정하면 같은 카탈로그에서 찾아 색인에 기록된 SHA-256 지문과 대조한 후 실행합니다.
- 고정된 카탈로그 밖의 `https://…/effect.json` 주소는 외부 효과로 취급해 [격리된 프레임](#격리된-프레임의-외부-효과)에서만 실행합니다. 외부 효과를 차단하면(`foreign: 'refuse'`) 이 짝이 필요한 배치는 `foreign-pair-needs-sandbox` 사유로 숨겨지고 `sf-effect-refused` 이벤트가 발생합니다.

신뢰된 효과도 신뢰되지 않은 짝 효과를 페이지에서 직접 실행할 수 없습니다.

## 설정

각 설정에는 `key`(라틴 문자로 시작하고 뒤에 문자나 숫자 최대 40자), `type`, `label`, `default`가 필요합니다. 기본값 자체도 해당 설정의 검증을 통과해야 합니다. `hint`, `unit`, `step`은 선택 사항입니다.

| `type` | 저장하는 값 | 필수 조건 |
|:---|:---|:---|
| `choice` | `options` 중 하나 | `options`는 `{value, label}` 목록 |
| `integer` | 범위 안의 정수 | `min`과 `max` |
| `number` | 범위 안의 숫자 | `min`과 `max` |
| `boolean` | 참 또는 거짓 | — |
| `string` | 줄바꿈 없는 문자열 | `max`는 최대 길이 |
| `text` | 여러 줄 텍스트 | `max`는 최대 길이 |
| `color` | `#rgb`, `#rrggbb`, `#rrggbbaa` 색상 | — |
| `file` | 제품이 검증한 사이트 파일의 주소나 식별자 또는 빈 값 | 필수 필드 없음. 선택적 `accept`에는 `image/webp` 같은 파일 유형을 지정합니다. |

범위를 벗어난 값은 경곗값으로 보정하지 않고 오류로 판정합니다. 저장값은 의미가 명확할 때만 변환합니다. 숫자 필드의 숫자 문자열이나 불리언 필드의 `"1"`, `"0"`, `"true"`, `"false"`가 해당합니다. 제품은 효과별 폼을 직접 작성하는 대신 `settings`를 읽고 자체 레코드 편집 UI로 설정 폼을 만듭니다.

### 조건부 설정

`simai.effect` 1.3부터는 같은 효과의 다른 설정이 지정한 값 중 하나일 때만 특정 설정을 표시하고 읽을 수 있습니다.

```json
{"key": "trail", "type": "boolean", "label": {"ko": "잔상"}, "default": false},
{"key": "trailLength", "type": "integer", "label": {"ko": "잔상 길이"}, "default": 8, "min": 1, "max": 40,
  "when": {"key": "trail", "is": [true]}}
```

- `when.key`는 자신이 아닌 다른 설정을 가리킵니다. `when.is`에는 그 설정에서 허용하는 값을 하나 이상 지정합니다. `choice`이면 선택지에 있는 값이어야 합니다. 조건을 연쇄적으로 연결할 수 있지만 순환은 허용되지 않습니다. 잘못된 조건은 `checkEffectManifest`와 검사 도구에서 거부합니다.
- 조건이 거짓이면 `effectSettings`는 해당 키를 반환하지 않고 저장값과 기본값도 읽지 않으며 `invalid`에도 포함하지 않습니다. 따라서 효과의 `mount`나 `update`에 전달되지 않습니다.
- 폼에는 현재 입력값을 기준으로 `effectSettings`가 반환한 키만 표시합니다. 값이 달라지면 다시 계산합니다. 숨겨진 설정의 값은 제품이 보관해 두었다가 조건이 참이 되면 다시 사용합니다.

## 색상 체계와 대비

어두운 색상 체계는 어두운 배경용으로, 밝은 색상 체계는 밝은 배경용으로 각각 그립니다. 한쪽의 이미지를 반전해서 다른 쪽을 만들지 않습니다. 효과 영역에는 페이지 테마와 상관없이 실제 색상 체계의 클래스(`theme-dark` 또는 `theme-light`)를 적용합니다. 효과 위에 놓인 텍스트와 컨트롤은 그 테마의 색상 역할을 사용합니다. 코어는 영역에 `sf-effect-area`도 추가해 `color: var(--sf-on-surface)`를 적용합니다. 따라서 밝은 페이지에서 어두운 효과 위에 놓인 텍스트는 별도의 클래스 없이 밝게 표시됩니다. 영역 자체에 지정한 색상 유틸리티가 있으면 그 값이 우선합니다. 효과가 로딩 중이거나 숨겨졌을 때의 배경은 `bg-surface` 등으로 직접 지정하세요([페이지 일부에 다른 테마 적용하기](/ko/guide/colour/themes/#페이지-일부에-다른-테마-적용하기)).

효과를 그릴 때는 **팔레트 톤**을 사용합니다. 이름은 `--sf-<팔레트>-<톤>` 형식이며, 예로 `--sf-primary-40`, `--sf-neutral-98`이 있습니다. 톤은 모든 테마에서 같은 프로젝트 색상을 나타내며 각 색상 체계에 맞는 톤은 효과가 선택합니다. `--sf-surface`, `--sf-on-surface` 같은 테마 역할은 영역 테마에 따라 달라지고 Framework 스타일시트가 없는 페이지에는 존재하지 않으므로 효과의 그림에 사용하지 않습니다. 임시 요소를 만들어 톤을 읽으면 `var()`와 `light-dark()`의 최종 색상을 구할 수 있습니다. 스타일시트가 없는 페이지를 위한 대체 색상을 준비하고 테마나 프로젝트 색상이 바뀌면 톤을 다시 읽으세요([색상 기본값과 팔레트](/ko/guide/colour/palettes/)).

기본 설정에서 가장 밝은 프레임에 겹쳐 표시하는 텍스트는 다음 대비를 충족해야 합니다.

| 텍스트 | 역할 | 최소 대비 |
|:---|:---|:---|
| 기본 | `--sf-on-surface` | 4.5:1 |
| 보조 | `--sf-on-surface-variant` | 3:1 |

효과 위에서 보조 텍스트는 WCAG가 3:1을 허용하는 큰 글자에만 사용합니다. 기준은 일반 24px 이상 또는 굵은 글씨 18.66px 이상입니다. 작은 글씨에는 기본 텍스트 역할을 사용하세요. 대비 보장은 효과의 기본 설정에 적용됩니다. 설정값을 높였다면 변경된 대비를 직접 확인해야 합니다.

기본 설정에서는 같은 장면이 재현되어야 합니다. 시드 없는 `Math.random`을 사용하지 마세요. 고정 시드나 설정에서 가져온 시드를 사용해야 실행할 때마다 대비 및 색상 체계 검사 결과가 달라지지 않습니다.

## 효과 모듈

모듈은 `mount(host, settings, context)` 함수 하나를 내보냅니다. 반환 객체에는 `update(settings, context)`, `pause()`, `resume()`, `destroy()`가 있어야 합니다. `context`의 필드는 다음과 같습니다.

| 필드 | 의미 |
|:---|:---|
| `reducedMotion` | 사용자가 모션 감소를 요청했는지 여부 |
| `locale` | 페이지 언어 |
| `scheme` | 현재 그리는 색상 체계. `dark` 또는 `light` |

```js
export function mount(host, settings, context) {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;inline-size:100%;block-size:100%';
  host.append(canvas);
  const ratio = Math.min(globalThis.devicePixelRatio || 1, 2);
  let values = settings;
  let scheme = context.scheme;
  let frame = 0;
  let running = false;
  const paint = () => { /* values, scheme의 팔레트 톤, ratio의 픽셀 밀도로 한 프레임을 그립니다. */ };
  const tick = () => { paint(); frame = requestAnimationFrame(tick); };
  const start = () => { if (running || context.reducedMotion) return; running = true; frame = requestAnimationFrame(tick); };
  const stop = () => { running = false; cancelAnimationFrame(frame); };
  paint();
  start();
  return {
    update(next, nextContext) { values = next; scheme = nextContext.scheme; paint(); },
    pause: stop,
    resume: start,
    destroy() { stop(); canvas.remove(); }
  };
}
```

효과는 `host` 안에 자신의 `canvas`나 `video`를 추가하고 그 안에서만 그립니다. 픽셀 밀도는 최대 2로 제한합니다. `reducedMotion`이면 정지 프레임 하나만 그리고 추가 프레임을 요청하지 않습니다. 새 설정과 색상 체계는 재마운트 없이 `update(settings, context)`로 받습니다. `destroy` 이후에는 노드, 프레임 요청, 관찰자, 이벤트 리스너가 남지 않아야 합니다.

## 효과 카탈로그

[공식 카탈로그](https://effects.simai.io/)에서 효과와 지원 색상 체계, 설정을 볼 수 있습니다. 카탈로그 소스와 파일은 `simai/ui-effects` 저장소에 있습니다. 페이지는 브랜치 이름 대신 특정 커밋을 넣은 주소로 카탈로그를 연결합니다. 이 문서의 예제는 `e3a6c512f562e214bb33cab79cfac0c8ad1ead4e`에 고정되어 있으며 이 버전의 효과에는 짝이 없습니다.

```text
https://cdn.jsdelivr.net/gh/simai/ui-effects@e3a6c512f562e214bb33cab79cfac0c8ad1ead4e/
```

| 색상 체계 | 효과 |
|:---|:---|
| 둘 다 | 기본이 어두운 효과: `constellation-net`, `hex-conduits`, `glyph-tide`. 기본이 밝은 효과: `contour-map`, `halftone-tide` |
| 어두운 체계만 | `aurora-curtain`, `comet-flow`, `nebula-mesh`, `neon-horizon`, `abyss-caustics`, `rain-glass`, `liquid-chrome` |
| 밝은 체계만 | `mist-gradient`, `daylight-caustics`, `leaf-shadows`, `paper-facets`, `paper-hills` |

17개 모두 `capabilities: ["windows"]`를 선언합니다. `core.js`보다 먼저 카탈로그를 설정하세요.

```html
<script>
  window.SF_BOOT_CONFIG = {
    effects: {
      catalogue: 'https://cdn.jsdelivr.net/gh/simai/ui-effects@e3a6c512f562e214bb33cab79cfac0c8ad1ead4e/',
      indexSha256: '41dc65f33c5dd5bc519b153bd289de91e4dcf9e1632b0403edfc2f0ad018e2e2',
    },
  };
</script>
<script src="…/core/js/core.js"></script>
```

| `SF_BOOT_CONFIG.effects` 키 | 필수 여부 | 용도 |
|:---|:---|:---|
| `catalogue` | 필수 | 커밋을 포함한 카탈로그 주소 |
| `index` | 선택 | 카탈로그 주소를 기준으로 한 색인 경로. 기본값은 `catalogue/index.json` |
| `indexSha256` | 선택 | 색인 파일 자체를 검증할 SHA-256 지문 |
| `foreign` | 선택 | 외부 효과 처리 방식. `sandbox`(기본값)는 [격리된 프레임](#격리된-프레임의-외부-효과)에서 실행하고 `refuse`는 거부합니다. |

코어는 `effect.json`, 모듈, `styles`에 열거한 파일을 각각 한 번만 내려받습니다. 실행 전에 각 파일의 SHA-256을 카탈로그 색인의 `effects[].files[].sha256`과 비교합니다. 모듈은 검증한 바이트에서 직접 실행하므로 다시 다운로드하지 않습니다. 지문 검증에는 `crypto.subtle`이 필요하므로 페이지는 `https` 또는 `localhost`의 보안 컨텍스트에서 열어야 합니다. 고정된 카탈로그 밖의 주소는 외부 효과로 분류해 [격리된 프레임](#격리된-프레임의-외부-효과)에서만 실행합니다.

## 격리된 프레임의 외부 효과

고정된 카탈로그 밖의 `effect.json` 주소나 카탈로그 효과가 URL로 지정한 짝 효과는 페이지에서 직접 실행하지 않습니다. 코어가 별도 프레임에서 실행합니다.

```js
window.SF_BOOT_CONFIG = {
  effects: {
    foreign: 'sandbox', // 기본값. 'refuse'는 외부 효과를 거부합니다.
  },
};

const effect = await SF.Effects.loadEffect('https://example.com/fx/aurora/effect.json');
effect.sandboxed; // true

const placement = await SF.Effects.placeEffect(section, {effect: 'https://example.com/fx/aurora/effect.json'});
placement.sandboxed; // true
```

- **색인이 없으므로 프레임이 신뢰 경계가 됩니다.** 페이지는 쿠키와 페이지 주소를 보내지 않고 매니페스트와 그 안의 파일을 한 번씩 내려받습니다. 비교할 지문은 없지만 매니페스트에는 `checkEffectManifest`를 적용합니다. 모듈 코드는 페이지에서 실행하지 않습니다. 효과 서버는 CORS를 허용하고 페이지의 `connect-src`는 해당 서버를 허용해야 합니다. 주소는 `https`이거나 페이지와 출처가 같아야 하며 `/effect.json`으로 끝나야 합니다. 아니면 `invalid-reference`로 거부합니다.
- **프레임.** 효과 영역과 같은 크기의 `<iframe sandbox="allow-scripts">`를 사용합니다. `allow-same-origin`이 없어 프레임의 출처는 불투명하며 페이지의 쿠키, 저장소, 문서에 접근할 수 없습니다. `allow-top-navigation`, `allow-popups`, `allow-forms`, `allow-modals`도 부여하지 않습니다. 최상위 창 이동은 오류를 일으키고 `window.open`은 `null`을 반환하며 대화상자와 폼은 동작하지 않습니다. 프레임은 접근성 트리에서 제외되고 포인터 입력을 받지 않습니다.
- **프레임 정책.** 지문으로 허용한 코어 실행 스크립트, `blob:`에서 불러온 효과 모듈, 인라인 스타일, `data:`와 `blob:`의 이미지·오디오·글꼴만 허용합니다. 네트워크 요청, 워커, 중첩 프레임, 외부 이미지·스크립트·스타일은 차단합니다(`connect-src 'none'`, `default-src 'none'`).
- **메시지.** 페이지는 프레임에 `MessagePort` 하나를 전달합니다. `mount`에는 모듈 텍스트, 스타일, `effectSettings`로 검증한 설정, 컨텍스트, 크기, 팔레트 톤이 담깁니다. 같은 포트로 `update`, `size`, `pause`, `resume`, `destroy`도 전달합니다. 프레임은 `mounted`와 `error`만 응답하며 페이지는 이를 데이터로 읽습니다.
- **실행 규칙.** 모션 감소 시 정지 프레임을 표시하고, 탭이 숨겨지거나 영역이 화면 밖으로 나가면 일시 정지하며, `destroy` 후에는 영역을 비웁니다.
- **테마.** 프레임의 `<html>`에는 실제 색상 체계에 맞는 `theme-dark` 또는 `theme-light`와 `color-scheme`을 적용합니다. 바깥 영역에도 일반 배치와 같은 방식으로 테마를 적용합니다. 프레임에는 Framework 스타일시트가 없으므로 페이지가 영역에서 읽은 팔레트 톤(`--sf-<팔레트>-<톤>`)을 전달해 같은 색상으로 그립니다.
- **창.** 외부 효과가 `capabilities: ["windows"]`를 선언한 경우에만 카드 그룹 뒤에 그릴 수 있습니다. 프레임이 그룹을 덮고 카탈로그 효과처럼 창에 맞춰 레이어를 잘라 냅니다.
- **짝 효과.** 카탈로그 효과가 URL로 지정한 짝은 프레임용으로 로드합니다. 반대로 외부 효과가 짝을 식별자로 지정해도 그 식별자는 고정된 카탈로그를 가리키지 않습니다. 이때는 짝을 로드하지 않으며 `sf-effect-refused`의 사유는 `pair-of-foreign-effect`입니다.

페이지에 자체 콘텐츠 보안 정책이 있으면 `srcdoc` 프레임은 자신의 정책에 더해 페이지 정책도 상속합니다. 페이지의 `script-src`에 실행 스크립트의 지문과 `blob:`을 추가해야 실행 스크립트와 효과가 동작합니다.

```text
script-src 'self' 'sha256-<SF.Effects.SANDBOX_RUNNER_SHA256>' blob:
```

지문은 사용 중인 릴리스의 `SF.Effects.SANDBOX_RUNNER_SHA256` 문자열입니다. Framework를 업데이트할 때 다시 확인하세요.

프레임 격리에도 다음 한계가 있습니다.

- 프레임 자체가 다른 주소로 이동하는 것은 이 정책으로 차단하지 않습니다. 프레임 문서가 바뀌면 코어가 프레임을 제거하고 `phase: 'sandbox'`인 `sf-effect-error`를 보냅니다. 그 요청에서 전달할 수 있는 정보는 프레임이 받은 설정, 크기, 색상 체계, 팔레트 톤까지입니다.
- 프레임은 `parent.postMessage`로 페이지에 메시지를 보낼 수 있습니다. `message`를 수신하는 페이지는 `event.source`와 `event.origin`을 확인해야 합니다.
- 브라우저가 격리된 프레임을 별도 프로세스로 분리하지 않으면 프레임이 페이지와 같은 프로세스의 CPU 시간을 사용할 수 있습니다.

`foreign: 'refuse'`이면 외부 효과는 `foreign-effect-needs-sandbox`로 거부됩니다. 외부 짝이 필요한 배치는 `foreign-pair-needs-sandbox`로 숨겨지며 외부 주소에는 요청하지 않습니다. `'sandbox'` 이외의 값은 모두 거부로 처리하므로 설정에 오타가 있어도 외부 효과가 허용되지 않습니다. 현재 모드는 `SF.Effects.foreignMode()`로 확인하세요.

## 마크업으로 연결하기

페이지를 로드하면 `data-sf-effect`가 있는 영역에 카탈로그 효과를 배치하고, 영역이 페이지에서 제거되면 코어가 효과도 정리합니다. 동적으로 추가되는 영역을 관찰할지는 첫 탐색 때 한 번만 결정합니다. 그때 `SF_BOOT_CONFIG.effects.catalogue`가 설정되어 있거나 효과 영역이 이미 페이지에 있어야 합니다. 로드 후 카탈로그를 설정해도 관찰을 시작하지 않습니다. 영역을 나중에 추가할 페이지라면 `core.js`보다 먼저 카탈로그를 지정하거나 `placeEffect`를 호출하세요. 카탈로그 없이 식별자만 주면 `no-catalogue`로 거부됩니다.

| 속성 | 위치 | 용도 |
|:---|:---|:---|
| `data-sf-effect` | 영역 | 카탈로그의 효과 식별자 또는 `effect.json` 주소. 카탈로그 밖의 주소는 [외부 효과](#격리된-프레임의-외부-효과)입니다. |
| `data-sf-effect-settings` | 영역 | 설정 JSON 객체. 잘못된 JSON은 콘솔에 경고를 남기고 기본값으로 대체합니다. |
| `data-sf-effect-theme` | 영역 | [테마 모드](#테마-모드): `auto`(기본값), `dark`, `light` |
| `data-sf-effect-windows` | 그룹 | `data-sf-effect` 대신 지정하는 [창 모드](#창-모드)의 효과 |
| `data-sf-effect-window` | 그룹의 카드 | 장면을 보여 주는 창으로 사용할 카드 |

코어는 영역의 첫 번째 자식으로 `[data-sf-effect-layer]`를 삽입하고 그 레이어에 그립니다. 정적 위치의 영역에는 `position: relative`를, 모든 영역에는 `isolation: isolate`를 적용해 레이어를 콘텐츠 아래에 둡니다. 배치 상태는 다음 속성으로 확인할 수 있습니다.

| 속성 | 값 |
|:---|:---|
| `data-sf-effect-state` | `loading`, `running`, `hidden`, `refused`, `failed` |
| `data-sf-effect-reason` | 숨김 또는 거부 사유. `hidden`, `refused` 상태에서만 존재합니다. |

:::example {id="guide/background-effects/declarative" label="마크업으로 카탈로그 효과 적용"}
:::

### 테마 모드

`auto`는 페이지 테마를 따르고 `dark`와 `light`는 각각 어두운 모드와 밝은 모드로 고정합니다. 그릴 효과는 다음 순서로 선택합니다.

1. 효과 자체가 요청한 색상 체계를 지원하면 해당 효과를 그립니다.
2. 짝 효과가 요청한 색상 체계를 지원하면 짝을 그립니다.
3. `auto`에서 한 가지 색상 체계만 지원하는 효과는 그 체계를 유지합니다. 밝은 페이지의 어두운 효과도, 어두운 페이지의 밝은 효과도 그대로 표시하며 영역에는 실제 색상 체계의 클래스를 적용합니다.
4. 고정 모드에서 효과와 짝 모두 요청한 색상 체계를 지원하지 않으면 효과를 숨깁니다. 영역에는 요청한 테마 클래스를 적용하고 일반 표면을 표시합니다.

`auto`에서는 `<html>`의 테마 클래스, `sf-theme-change` 이벤트, `prefers-color-scheme`을 따라갑니다. 같은 효과의 색상 체계를 바꿀 때는 `update`를 호출하므로 다시 마운트하지 않습니다. 편집기는 `allowedModes`를 이용해 효과나 짝이 그릴 수 있는 고정 모드만 제시합니다.

| 숨김 사유 | 조건 |
|:---|:---|
| `mode-not-drawable` | 효과와 짝 모두 지정한 고정 모드를 그릴 수 없습니다. |
| `foreign-pair-needs-sandbox` | 외부 URL로 지정한 짝이 필요하지만 외부 효과가 차단되었거나(`foreign: 'refuse'`), 짝 모듈을 `loadEffect`를 거치지 않고 전달했습니다. |
| `pair-refused` | 짝 효과의 로드가 거부되었습니다. |
| `pair-not-loaded` | 필요한 짝을 전달하지 않았거나 매니페스트가 잘못되었거나 다른 효과의 매니페스트를 전달했습니다. |
| `pair-without-windows` | 창 모드에서 필요한 짝이 `windows`를 선언하지 않았습니다. |
| `unknown-theme-mode` | 지정한 모드가 `auto`, `dark`, `light` 중 하나가 아닙니다. |

:::example {id="guide/background-effects/theme-modes" label="dark, light와 효과가 숨겨지는 경우"}
:::

### 창 모드

효과를 그룹 크기의 레이어에 한 번만 그린 뒤 창으로 표시한 카드를 통해서만 보이게 합니다. 따라서 카드 사이로 하나의 장면이 이어져 보입니다. 크기와 스크롤 위치가 바뀌거나 카드를 추가·제거하거나 창 표시를 바꾸면 코어가 마스크를 다시 만듭니다. 창 카드만 효과의 테마를 사용하며 자체 배경은 그리지 않습니다. 나머지 카드는 페이지 테마를 유지합니다. `capabilities: ["windows"]`를 선언한 효과만 사용할 수 있습니다. 다른 효과를 지정하면 상태는 `refused`, 사유는 `windows-not-declared`입니다.

:::example {id="guide/background-effects/windows" label="두 카드를 통해 보이는 하나의 장면"}
:::

## 스크립트로 연결하기

`core.js` 실행 직후부터 `SF.Effects`를 사용할 수 있습니다.

| 멤버 | 동작 |
|:---|:---|
| `checkEffectManifest(manifest)` | 매니페스트를 검증하고 문제 목록을 반환합니다. 빈 목록이면 유효합니다. |
| `checkSetting(setting, value)` | 값 하나를 검증해 `{ok, value}`를 반환합니다. |
| `effectSettings(manifest, stored)` | 읽을 수 있는 각 키에 유효한 저장값 또는 기본값을 적용하고 조건이 거짓인 키는 제외합니다. `{settings, invalid}`를 반환하며 `invalid`는 저장값이 거부된 키입니다. |
| `effectSchemes(manifest)` | 지원 색상 체계. `schemes`가 없으면 `['dark', 'light']` |
| `pairIsForeign(manifest)` | 짝이 카탈로그 식별자 대신 URL로 지정되면 `true` |
| `pageScheme(document?)` | `<html>`의 테마 클래스에 따라 `'dark'` 또는 `'light'`를 반환합니다. 클래스가 없으면 시스템 설정을 따릅니다. |
| `allowedModes(manifest, {pair?, foreign?})` | 편집기에 표시할 수 있는 모드. `'auto'`는 항상 허용하며 고정 모드는 효과나 짝이 지원할 때만 허용합니다. 알고 있는 짝의 매니페스트를 `pair`로 전달합니다. 외부 짝은 프레임에서 허용될 때만 고려하고 `foreign: 'refuse'`이면 제외합니다. |
| `resolveTheme(manifest, {pageScheme?, themeMode?, pair?, foreign?})` | `{effect: 'self' \| 'pair', scheme}` 또는 `{hidden: true, reason}`을 반환합니다. 짝을 선택하면 `pair`, URL 짝이면 `sandboxed: true`도 포함합니다. |
| `mountEffect(host, options)` | 이미 로드한 모듈을 마운트합니다. `themeMode`가 있으면 테마 모드에 맞춰 배치합니다. |
| `mountWindows(group, options)` | 이미 로드한 모듈을 창 모드로 마운트합니다. |
| `loadEffect(reference, {catalogue?, foreign?})` | 카탈로그 효과는 무결성을 검증해 로드하고 외부 효과는 격리된 프레임에서 실행할 수 있게 로드합니다. |
| `placeEffect(element, options)` | 효과를 로드해 영역 또는 그룹의 창 뒤에 배치합니다. |
| `foreignMode(value?)` | 외부 효과 정책 `'sandbox'` 또는 `'refuse'`를 반환합니다. 인수가 없으면 `SF_BOOT_CONFIG.effects.foreign`을 읽습니다. |
| `SANDBOX_RUNNER_SHA256` | 프레임 실행 스크립트의 SHA-256 지문(base64). 자체 정책이 있는 페이지의 `script-src`에 사용합니다. |
| `EFFECT_FORMAT` | `effect.json` 작성 시 매니페스트에 넣는 형식 필드 `{schema: 'simai.effect', schema_version: 1}` |
| `EFFECT_SCHEMA` | 이전 표기 `simai.effect.v1`. 호환 기한은 2026년 12월 1일입니다. 새 코드에서는 `EFFECT_FORMAT`을 사용하세요. |

### `loadEffect`와 `placeEffect`

`loadEffect(reference, {catalogue, foreign})`는 효과 식별자 또는 `effect.json` 주소를 받습니다. `catalogue`의 기본값은 `SF_BOOT_CONFIG.effects.catalogue`, `foreign`의 기본값은 `SF_BOOT_CONFIG.effects.foreign`입니다. 프로미스가 반환하는 객체는 `{id, url, manifest, module, styles, sandboxed}`입니다. 카탈로그 효과는 `sandboxed`가 `false`이고, 외부 효과는 `true`이며 프레임에서만 모듈을 실행합니다. 거부 시 오류 객체의 `reason`을 확인하세요.

| `reason` | 사유 |
|:---|:---|
| `integrity` | 파일 지문이 색인과 다릅니다. 파일 이름은 `detail.file`에 있습니다. |
| `foreign-effect-needs-sandbox` | 고정된 카탈로그 밖의 주소이며 외부 효과가 차단되었습니다(`foreign: 'refuse'`). |
| `invalid-reference` | 외부 URL이 HTTPS도 같은 출처도 아니거나 `/effect.json`으로 끝나지 않습니다. |
| `no-catalogue` | 카탈로그를 지정하지 않았습니다. |
| `not-in-catalogue` | 색인에 효과가 없습니다. |
| `file-not-in-index` | 색인의 해당 효과 항목에 파일이 없습니다. |
| `invalid-index` | 색인을 읽을 수 없거나 형식이 잘못되었습니다. |
| `invalid-manifest` | 매니페스트가 검증을 통과하지 못했습니다. |
| `manifest-mismatch` | 매니페스트의 `id`가 색인 항목과 다릅니다. |
| `fetch-failed` | 파일을 불러오지 못했습니다. |
| `module-failed` | 모듈 실행에 실패했거나 `mount`를 내보내지 않습니다. |
| `no-integrity-check` | 보안 컨텍스트가 아니어서 `crypto.subtle`을 사용할 수 없습니다. |
| `no-effect` | 효과 참조가 비어 있습니다. |

`placeEffect(element, {effect, settings, themeMode, windows, catalogue, locale, foreign})`는 효과와 짝을 로드해 영역의 콘텐츠 아래에 그립니다. 카탈로그 식별자는 무결성을 검증하고 외부 주소는 프레임용으로 로드합니다. `windows`에 `true` 또는 창 선택자를 지정하면 그룹의 창 뒤에 그립니다. 반환하는 배치 객체에는 `sandboxed`가 있습니다. 거부되면 `null`을 반환하고 영역에 `data-sf-effect-state="refused"`와 `loadEffect` 사유를 담은 `data-sf-effect-reason`을 설정합니다. 창 모드에서 `capabilities: ["windows"]`가 없으면 `windows-not-declared`로 거부합니다.

짝을 로드하지 못하면 해당 짝에 대해 `sf-effect-refused`가 발생합니다. 사유는 로드 거부 사유, `pair-of-foreign-effect`(외부 효과가 카탈로그 식별자로 짝을 지정함), 또는 `pair-failed`(별도 사유 없이 로드 실패)입니다. 원래 효과의 배치는 계속됩니다. 이후 테마 모드에 짝이 필요해지면 [테마 모드](#테마-모드)의 사유에 따라 숨깁니다.

:::example {id="guide/background-effects/catalogue" label="색인을 검증하는 loadEffect와 placeEffect"}
:::

### `mountEffect`와 `mountWindows`

`mountEffect`와 `mountWindows`는 제품이 미리 로드하고 직접 검증한 내장 효과 모듈을 마운트합니다.

```js
const manifest = await fetch('/effects/sample-dots/effect.json').then((response) => response.json());
const module = await import('/effects/sample-dots/sample-dots.js');
const host = document.querySelector('.sign-in-art');

const effect = SF.Effects.mountEffect(host, {manifest, module, stored: savedValues, scheme: 'dark'});
effect.update(newValues, {scheme: 'light'});

const placement = SF.Effects.mountEffect(host, {manifest, module, stored: savedValues, themeMode: 'auto', area: section});
placement.update(savedValues, {themeMode: 'dark'});
placement.destroy();
```

| `mountEffect` 호출 방식 | 동작 |
|:---|:---|
| `themeMode` 생략 | `scheme`으로 그립니다. 지원하지 않는 체계이면 효과의 기본 체계를 사용합니다. `update(settings, {scheme})`으로 설정과 체계를 변경합니다. |
| `themeMode` 지정 | 테마 모드에 따라 효과와 체계를 선택합니다. `pair`는 미리 로드한 카탈로그 짝의 `{manifest, module}`이며, `area`는 테마 클래스를 받을 요소입니다(기본값 `host`). `update(settings, {themeMode})`로 설정과 모드를 변경합니다. |

배치 객체에는 `update`, `pause`, `resume`, `destroy` 외에도 현재 선택을 읽을 수 있는 필드가 있습니다. `effect`는 `'self'`, `'pair'` 또는 숨겨졌을 때 `null`입니다. `resolution`은 `resolveTheme`의 결과, `scheme`은 그려진 색상 체계 또는 `null`, `themeMode`는 테마 모드입니다. 현재 효과가 프레임에서 실행 중이면 `sandboxed`가 `true`입니다. `destroy` 후에는 영역의 원래 테마 클래스를 복원합니다. `mountEffect`는 전달받은 모듈을 페이지에서 실행하므로 외부 코드는 반드시 `loadEffect` 또는 `placeEffect`를 거쳐 프레임으로 보내세요. URL로 지정한 짝은 `loadEffect(주소)`가 반환한 형태로만 전달할 수 있습니다. 다른 방법으로 전달한 짝 모듈은 실행하지 않고 `foreign-pair-needs-sandbox` 사유로 배치를 숨깁니다.

`mountWindows(group, {manifest, module, stored, pair, locale, themeMode, windows})`는 그룹의 창 뒤에 효과를 그립니다. `windows`는 창 선택자로 기본값은 `[data-sf-effect-window]`이고, `themeMode`의 기본값은 `auto`입니다. 사용자 정의 선택자의 클래스를 바꾸는 등 마크업의 창 표시를 거치지 않고 창이 달라졌을 때는 `refresh()`로 마스크를 갱신합니다. `capabilities: ["windows"]`가 없는 효과를 넘기면 `mountWindows`가 `TypeError`를 발생시킵니다.

매니페스트가 유효하지 않거나 모듈이 `mount`를 내보내지 않으면 `mountEffect`도 `TypeError`를 발생시킵니다. 마운트 시 코어는 다음 작업을 수행합니다.

- 그리기 대상 요소(`host`, 마크업이나 `placeEffect`에서는 레이어)에 `aria-hidden="true"`, `pointer-events: none`, 효과 이름을 담은 `data-sf-effect`를 설정합니다. 배경이 스크린 리더에 읽히거나 포인터 조작을 방해하지 않게 합니다.
- `effectSettings`를 통해 설정을 전달합니다. 누락되었거나 잘못된 값은 기본값으로 대체됩니다.
- 탭이 숨겨졌거나 영역이 화면 밖에 있으면 `pause()`를, 다시 보이면 `resume()`을 호출합니다.
- 사용자가 모션 감소를 켜거나 끄면 효과를 다시 마운트합니다. 모션 감소를 켜는 즉시 정지 프레임이 표시됩니다.
- `destroy()` 후에는 대상 요소를 비우고 리스너를 해제합니다. 메서드는 어느 순서로든 반복 호출할 수 있습니다.

### 이벤트

| 이벤트 | 발생 시점 | `detail` |
|:---|:---|:---|
| `sf-effect-refused` | 효과 로드가 거부되었거나 외부 짝 또는 거부된 짝 때문에 배치가 숨겨졌을 때. 영역에서 상위로 전파되며 콘솔에 경고를 남깁니다. | `{effect, reason, …}` |
| `sf-effect-error` | 효과의 `update`, `pause`, `resume`, `destroy`에서 오류가 났거나 마크업으로 지정한 효과를 마운트하지 못했을 때(`phase: 'mount'`). 상위로 전파됩니다. | `{effect, phase, message}`. 프레임 효과에는 `sandboxed: true`도 포함됩니다. |

프레임 안에서 모듈을 로드하지 못했거나 `mount`를 내보내지 않으면 `phase`는 `module`입니다. 마운트 또는 메서드 실행 중 오류가 나면 `mount` 또는 해당 메서드 이름입니다. 프레임 스스로 다른 URL로 이동해 코어가 프레임을 제거하면 `sandbox`입니다.

마운트 오류를 처리하는 제품은 자신의 기본 효과를 대신 표시합니다. 제품에서 직접 제공하고 검증한 적이 없는 효과는 코어가 [격리된 프레임](#격리된-프레임의-외부-효과)에서만 실행합니다.

## 검사 도구

제품은 효과를 목록에 표시하기 전에 Framework 소스(`simai/ui-source`의 해당 릴리스 리비전)에 있는 `scripts/effect-kit.mjs`를 실행합니다. Node.js와 Chromium이 설치된 Playwright가 필요합니다. 첫 번째 인수는 `effect.json`과 그 파일에서 참조하는 리소스가 있는 디렉터리입니다. 두 번째는 `sf-build framework --out`의 출력 루트입니다([`sf-build`로 패키지 빌드하기](/ko/guide/introduction/structure/#sf-build로-패키지-빌드하기)). 도구는 그 안의 `core/core/js/core.js`를 사용합니다. `core/core`가 같은 릴리스의 `ui` 배포본 `distr/core`를 가리키는 디렉터리도 사용할 수 있습니다.

```bash
node scripts/effect-kit.mjs ./effects/sample-dots ./framework-build
```

스크립트는 각 검사 결과(`ok` 또는 `FAIL`과 상세 정보)를 출력합니다. 하나라도 실패하면 종료 코드는 1입니다. 모든 효과에서 검사하는 항목은 다음 11개입니다.

| 검사 | 확인 사항 |
|:---|:---|
| `manifest` | 매니페스트가 `checkEffectManifest`를 통과합니다. 실패하면 나머지 검사는 실행하지 않습니다. |
| `defaults` | 각 설정의 기본값이 유효합니다. |
| `mounts` | `mount()`가 영역 안에 그리고 `update`, `pause`, `resume`, `destroy`를 반환합니다. |
| `no-network` | 효과 자체의 파일 외에는 요청하지 않습니다. |
| `still-motion` | 모션 감소 시 한 프레임을 그리고 프레임 요청을 멈춥니다. |
| `hidden-tab` | 탭이 숨겨진 동안 프레임을 요청하지 않습니다. |
| `pixel-ratio` | `canvas`의 크기가 영역의 두 배를 넘지 않습니다. |
| `update` | 새 설정으로 `update()`를 호출해도 다시 마운트하지 않고 기존 노드를 유지합니다. |
| `cleanup` | `destroy()` 후 영역이 비어 있고 프레임 요청도 없습니다. |
| `remount` | `destroy()` 후 다시 마운트할 수 있습니다. |
| `accessibility` | 영역이 접근성 트리에서 제외되고 포인터 입력을 받지 않습니다. |

다음 검사는 매니페스트의 선언에 따라 실행합니다.

| 검사 | 확인 사항 |
|:---|:---|
| `scheme-<색상 체계>` | 각 체계의 `.theme-<색상 체계>` 영역에서 모든 캡처 프레임의 평균 상대 휘도가 어두운 체계는 0.18 미만, 밝은 체계는 0.18 이상이어야 합니다. |
| `contrast-<색상 체계>` | 기본 설정으로 캡처한 5개 프레임 중 가장 불리한 프레임에서 픽셀의 95%를 기준으로 `--sf-on-surface`는 최소 4.5:1, `--sf-on-surface-variant`는 최소 3:1을 충족합니다. |
| `scheme-switch` | 두 색상 체계를 지원하면 `update(settings, {scheme})`로 재마운트 없이 전환하고 프레임의 밝기 특성이 바뀝니다. |
| `windows` | `windows` 효과를 세 개의 창 뒤에 한 번만 그립니다. 마스크 밖에서는 보이지 않고 장면이 그룹 전체에 이어지며, 그룹을 좁혀도 유지됩니다. |
| `pair` | URL 짝은 격리된 프레임 전용으로 표시되고 페이지에서 실행되지 않습니다. 식별자 짝은 카탈로그에서 찾고 색인과 대조한 것으로 표시됩니다. |

`--sandbox` 플래그를 추가하면 외부 효과로도 검사합니다.

```bash
node scripts/effect-kit.mjs ./effects/sample-dots ./framework-build --sandbox
```

| 검사 | 확인 사항 |
|:---|:---|
| `sandbox` | `effect.json` URL로 로드한 효과가 격리된 프레임(`sandboxed`)에서 오류 없이 마운트되어 영역에 그려지고 `destroy()` 후 영역이 비워집니다. |

소스의 `tests/fixtures/effect-sample`은 모든 검사를 통과하는 예제이고, `tests/fixtures/effect-schemes`는 두 색상 체계와 창 모드를 지원하는 예제입니다. `tests/fixtures/effect-bad`는 네트워크 요청을 보내고, 모션 감소 상태와 숨겨진 탭에서 계속 그리며, `destroy` 후에도 프레임을 요청합니다. 따라서 `no-network`, `still-motion`, `hidden-tab`, `cleanup` 검사에 실패합니다.

## 표준 요구 사항

`simai.effect` 1.5.0의 다음 20개 요구 사항은 모두 필수입니다.

| 요구 사항 | 내용 |
|:---|:---|
| `manifest-describes-everything` | 이름, 버전, 레이블, 모듈, 스타일, 미리보기, 영역, 색상 체계, 짝, 기능, 설정, 필요 자원을 매니페스트로 설명합니다. 제품은 코드를 실행하지 않고 이를 표시하고 설정할 수 있으며, 자체 레코드 UI로 설정 폼을 생성합니다. |
| `settings-are-typed-and-bounded` | 모든 설정에 키, 타입, 레이블, 유효한 기본값이 있습니다. 숫자에는 범위, 문자열에는 길이, 선택 항목에는 옵션, 파일에는 사이트 파일 유형을 지정합니다. `when`은 다른 설정의 유효한 값을 참조하며 순환할 수 없습니다. |
| `values-checked-before-use` | 저장 전과 효과에 전달하기 전에 값을 검증합니다. 잘못된 값과 누락된 값은 기본값으로 대체합니다. 조건이 거짓이면 읽지 않습니다. |
| `one-module-one-mount` | 모듈은 `mount(host, settings, context)`를 내보내고 `update`, `pause`, `resume`, `destroy`를 제공합니다. 새 설정과 색상 체계는 `update(settings, context)`로 재마운트 없이 적용합니다. |
| `draws-in-its-host-only` | 자체 영역 안에만 그리고 픽셀 밀도를 최대 2로 제한합니다. 다른 페이지 요소는 변경하지 않습니다. |
| `no-network` | 자체 파일과 설정에 지정된 사이트 파일만 사용하며 별도 네트워크 요청을 보내지 않습니다. |
| `reduced-motion-still` | 모션 감소를 켜면 즉시 정지 프레임 하나를 표시합니다. |
| `hidden-tab-idle` | 숨겨진 탭에서는 그리지 않고 프레임도 요청하지 않습니다. |
| `not-in-the-way` | 효과 영역은 접근성 트리 밖에서 페이지 컨트롤 아래에 놓이고 포인터를 가로채지 않습니다. 페이지 안의 `interactive: true` 효과는 위에 콘텐츠가 없는 곳에서 포인터 입력을 받지만 포커스를 받거나 Tab 순서에 들어가지는 않습니다. 격리된 외부 효과는 포인터 입력을 받지 않습니다. 효과 배경을 우클릭하면 이름, 버전, 작성자, 홈페이지, 일시 정지가 있는 작은 메뉴를 표시할 수 있습니다. |
| `clean-destroy` | `destroy` 후에는 노드, 프레임, 관찰자, 리스너가 남지 않으며 다시 마운트할 수 있습니다. |
| `schemes-and-pair-declared` | 지원하는 체계를 선언하고 기본 체계를 먼저 둡니다. 각 체계는 해당 배경용으로 직접 그립니다. 생략하면 둘 다 지원합니다. 하나만 지원하는 효과는 다른 체계의 짝을 지정할 수 있습니다. |
| `theme-follows-the-placement` | 배치 모드는 `auto`, `dark`, `light`입니다. 효과 자체, 짝, 밝은 페이지에서 어두운 효과 유지 순으로 선택하고, 적용할 수 없으면 일반 표면을 표시합니다. 편집기는 그릴 수 있는 모드만 제시합니다. |
| `area-takes-the-drawn-theme` | 영역에 실제 테마 클래스를 적용합니다. 기본 설정에서 기본 텍스트의 최소 대비는 4.5:1, 큰 글씨에만 쓰는 보조 텍스트는 3:1입니다. |
| `drawn-with-palette-tones` | 테마 역할 대신 각 체계에 맞춰 선택한 팔레트 톤으로 그립니다. |
| `windows-are-mask-safe` | `windows`를 지원하는 효과는 전체 카드 그룹 뒤에 하나의 연속된 장면을 그립니다. 마스크에 가려지는 부분에 의존하지 않으며 창 카드만 효과의 테마를 받습니다. |
| `failure-falls-back` | 마운트 또는 실행에 실패하면 제품의 기본 효과로 교체하고 `sf-effect-error`로 알립니다. 페이지의 나머지는 계속 동작해야 합니다. |
| `foreign-effects-sandboxed` | 외부 효과는 `allow-same-origin`이 없는 프레임과 엄격한 콘텐츠 보안 정책 안에서만 실행하며 메시지로 설정을 받습니다. |
| `pair-under-the-same-trust` | 짝도 본래 효과와 동일한 신뢰 정책을 따릅니다. 식별자는 카탈로그 색인과 대조하고, 외부 주소는 격리된 프레임에서만 실행하며 프레임을 사용할 수 없으면 거부합니다. |
| `installed-effects-checked` | 허용 파일, 크기, 매니페스트, 각 파일의 지문을 검사한 뒤 설치합니다. 사용자가 활성화하기 전까지는 꺼진 상태입니다. |
| `kit-before-listing` | 목록에 표시하기 전에 색상 체계, 대비, 체계 전환, 창 모드, 짝의 신뢰 정책을 포함한 검사를 실행합니다. |

모션과 오류 격리는 [컴포넌트 상호작용 규칙](/ko/guide/standards/interaction-rules/)을 따릅니다. 표준 준수 여부는 수동으로 검토하며 검사 도구는 브라우저에서 측정 가능한 항목을 측정합니다.

## 함께 보기

- [표준 지도](/ko/guide/standards/map/)에서 이 표준의 위치와 기계 판독용 사본을 확인하세요.
- [컴포넌트 상호작용 규칙](/ko/guide/standards/interaction-rules/)에서 모션 감소와 오류 격리 규칙을 확인하세요.
- [테마](/ko/guide/colour/themes/)에서 `theme-dark`, `theme-light`와 한 페이지 안의 다른 테마 영역을 살펴보세요.
- [색상 기본값과 팔레트](/ko/guide/colour/palettes/)에서 효과를 그리는 데 사용하는 톤을 확인하세요.
- [모션](/ko/guide/size-and-type/motion/)에서 시스템 모션 감소 설정을 살펴보세요.
- [`sf-build`로 패키지 빌드하기](/ko/guide/introduction/structure/#sf-build로-패키지-빌드하기)에서 검사 도구에 사용할 Framework 빌드를 준비하는 방법을 확인하세요.
