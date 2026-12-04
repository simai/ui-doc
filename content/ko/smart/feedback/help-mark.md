---
title: "물음표 도움말"
description: "레이블 옆의 물음표를 누르면 짧은 설명이 열립니다. 터치스크린에서도 사용할 수 있으며 설명 안에 링크를 넣을 수 있습니다."
---

# 물음표 도움말

:badge[sf-help-mark]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

레이블 옆의 물음표를 누르면 필드나 설정의 의미를 설명하는 짧은 도움말이 열립니다. 아이콘 버튼에 포인터를 올렸을 때 이름을 표시하려면 [도움말](/ko/components/overlays-media/tooltip/) 클래스를 사용하세요.

## 예제

:::example {id="smart-components/help-mark/overview" label="필드 도움말"}
:::

## 마크업

도움말 버튼에는 설명과 접근 가능한 이름이 필요합니다.

```html
<sf-help-mark label="자세히 보기: 솔루션 코드"
  text="모듈을 식별하는 고유한 영문 이름입니다. 예: simai.billing."></sf-help-mark>
```

- `text`는 설명입니다. 링크나 목록을 넣으려면 대신 `content` 슬롯을 사용하세요.
- `heading`는 설명 위에 표시할 짧은 제목입니다.
- `label`는 버튼의 접근 가능한 이름입니다. 기본값은 ‘자세히 보기’입니다.

```html
<sf-help-mark label="자세히 보기: 접근 수준">
  <div slot="content">역할에 따라 권한을 지정합니다. 자세한 내용은 <a class="sf-link" href="/help/access">접근 권한 가이드</a>.</div>
</sf-help-mark>
```

설명의 최대 너비는 20rem입니다.

## 변형

### 모양

물음표에는 배경과 테두리가 없습니다. 레이블보다 한 단계 옅은 보조 텍스트 색으로 아이콘만 표시합니다. 포인터를 올리면 본문 텍스트 색으로 진해지고 키보드 포커스를 받으면 테두리 링이 나타납니다. 필드 레이블을 방해하지 않으면서도 찾기 쉽습니다.

:::example {id="smart-components/help-mark/look" label="필드 레이블과 텍스트 줄 옆의 물음표"}
:::

### 크기

`size` • 기본값 `1/2` • [참조 문서](#속성)

`size`는 `1/3`, `1/2`(기본값), `1` 중 하나입니다. 버튼은 줄 중앙에 배치되며 줄 밖으로 돌출되더라도 본문이나 필드 레이블의 줄 높이를 늘리지 않습니다. 필드 레이블 옆에는 `1/3`가 적합합니다.

:::example {id="smart-components/help-mark/sizes" label="도움말 아이콘 크기"}
:::

### 위치

`placement` • 기본값 `auto` • [참조 문서](#속성)

`placement`는 `auto`(기본값: 아래에 표시하고 공간이 부족하면 반대쪽으로 전환), `top`, `bottom`, `start`, `end` 중 하나입니다.

:::example {id="smart-components/help-mark/placement" label="위치"}
:::

## 동작

### 물음표 도움말과 툴팁

| | [툴팁](/ko/smart/feedback/tooltip/) | 물음표 도움말 |
|:---|:---|:---|
| 용도 | 아이콘 버튼의 짧은 이름(예: ‘삭제’, ‘복사’) | 필드 또는 설정의 의미 설명 |
| 여는 방법 | 포인터를 올리거나 포커스를 주면 열리고 자동으로 닫힘 | 누르면 열리고 닫을 때까지 유지됨 |
| 터치스크린 | 지원하지 않음 | 지원함 |
| 내부 링크 | 사용할 수 없음 | 사용할 수 있음 |

### 열기와 닫기

설명은 클릭, 터치, `Enter` 또는 스페이스 키로 엽니다. 포인터를 올리는 것만으로 열리지는 않습니다. 다시 누르거나 `Escape`를 누르거나 바깥쪽을 클릭하면 닫힙니다. 스크립트에서는 `open()`로 열고 `close()`로 닫습니다. 열거나 닫을 때 각각 `sf-help-mark-opened` 및 `sf-help-mark-closed` 이벤트가 발생합니다.

### 필드 레이블 옆에 배치하기

```html
<label for="solution-code">솔루션 코드</label>
<sf-help-mark label="자세히 보기: 솔루션 코드" heading="솔루션 코드" size="1/3"
              text="모듈을 식별하는 고유한 영문 이름입니다. 예: simai.billing."></sf-help-mark>
<input id="solution-code" name="code">
```

물음표는 `<label>` 밖에 레이블과 나란히 배치하세요. 안에 넣으면 레이블이 도움말 버튼을 가리켜 레이블 텍스트를 눌렀을 때 필드로 이동하는 대신 도움말이 열립니다. 전체 필드 마크업은 [텍스트 필드 → 레이블에 도움말이 있는 필드](/ko/components/forms/inputs/#레이블에-설명을-연결한-입력란)에서 확인하세요.

## 접근성

- `label`는 버튼의 접근 가능한 이름이며 기본값은 ‘자세히 보기’입니다. ‘자세히 보기: 솔루션 코드’처럼 주제를 포함하세요. 이름은 `aria-label`에만 들어갑니다. 버튼에 `title`가 없으므로 스크린 리더가 이름을 설명으로 다시 읽지 않습니다.
- 버튼은 `aria-expanded`로 상태를 알립니다. 설명이 열리면 스크린 리더가 현재 안내가 끝난 뒤 설명을 읽고 포커스는 버튼에 유지됩니다.
- 설명 안에 링크나 다른 컨트롤이 있으면 버튼에서 `Tab`를 눌러 설명 안으로 이동할 수 있습니다. 버튼과 설명 모두에서 포커스가 벗어나면 닫힙니다. 컨트롤이 없으면 `Tab`는 다음 요소로 이동하며 설명은 `Escape`를 누르거나 버튼을 다시 누르거나 바깥쪽을 클릭할 때까지 열려 있습니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `text` | 문자열 | 비어 있음 | — | 설명 텍스트입니다. 링크나 목록은 `content` 슬롯에 넣을 수 있습니다. |
| `heading` | 문자열 | 비어 있음 | — | 설명 위에 표시할 짧은 제목입니다. 도움말이 열리면 가장 먼저 읽으며 기본값은 없습니다. 2026-12-01 이전에는 `title`라는 이름을 사용했습니다. |
| `label` | 문자열 | — | — | 버튼의 접근 가능한 이름입니다. 기본값은 ‘자세히 보기’입니다. ‘자세히 보기: 솔루션 코드’처럼 설명 주제를 명시하는 것이 좋습니다. |
| `size` | 문자열 | `1/2` | `1/3`, `1/2`, `1` | 레이블 줄에 맞출 아이콘 크기입니다. `1/3`, `1/2`(기본값), `1` 중에서 선택합니다. 누를 수 있는 영역은 최소 24이며 데스크톱에서 `1/3`일 때는 28입니다. |
| `placement` | 문자열 | `auto` | `auto`, `top`, `bottom`, `start`, `end` | 아이콘을 기준으로 설명을 여는 방향입니다. `auto`(기본값, 아래에 표시하고 공간이 부족하면 반대쪽으로 전환), `top`, `bottom`, `start`, `end` 중 하나입니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `open()` | 객체 | 설명을 엽니다. |
| `close()` | 객체 | 설명을 닫습니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-help-mark-opened` | 빈 객체 | — |
| `sf-help-mark-closed` | 빈 객체 | — |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-help-mark>`, 계약 `smart.help-mark` 버전 `1.7.0` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. Studio에서 동작하며 제품에서는 아직 검증하지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더는 버튼으로 읽습니다. 레이블 또는 `aria-label`를 권장합니다. 키보드 조작은 `Enter`, `스페이스`, `Esc`, `Tab`를 지원합니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/help-mark` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-help-mark` |

## 함께 보기

- [툴팁](/ko/smart/feedback/tooltip/)
- [팝오버](/ko/smart/overlays/popover/)
