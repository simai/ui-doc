---
title: "아바타"
description: "사람이나 조직을 이미지, 이니셜 또는 아이콘으로 표시합니다. 단독 또는 레이블과 함께 사용할 수 있습니다."
---

# 아바타

:badge[sf-avatar]{value=1.8.8 variant=outline scheme=on-surface size=1/2}

한 사람이나 조직을 사진, 이니셜 또는 대체 아이콘으로 나타냅니다. 필요하면 접속 상태나 인증된 프로필 표시를 추가합니다. 링크 또는 그룹과 결합한 아바타는 [아바타 그룹](/ko/smart/content/avatars/)을 참고하세요.

클래스로 같은 요소를 구현하려면 [아바타 그룹](/ko/components/content/avatars/)을 참고하세요. 컴포넌트가 사용하는 클래스로 JavaScript 없는 정적 마크업도 작성할 수 있습니다.

## 예제

:::example {id="smart-components/avatar/overview" label="이니셜, 상태 및 레이블"}
:::

## 마크업

`aria-label`에 사람 이름을 지정하고 이미지, 텍스트 또는 이니셜을 만들 이름을 제공하세요.

```html
<sf-avatar text="안벨" aria-label="안나 벨로바"></sf-avatar>
```

`template`로 레이아웃을 선택합니다. `default`는 아바타만, `label`은 레이블과 함께, `card`는 카드로 표시합니다([레이블](#레이블), [카드](#카드) 참조). `online-indicator`, `company-badge`, `verified-badge` 슬롯으로 기본 상태 아이콘을 교체합니다.

## 변형

### 콘텐츠

`image-url`, `text`, `heading` • [참조 문서](#속성)

`image-url`의 이미지, `text`의 텍스트, `heading`이나 명시한 `aria-label`에서 가져온 이니셜 순으로 표시합니다. 모두 없으면 사람 아이콘을 표시합니다. 이미지는 장식이며 사진 대체 텍스트 대신 `aria-label`가 사람 이름을 제공합니다.

:::example {id="smart-components/avatar/content" label="콘텐츠"}
:::

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`size`로 `1/4`부터 `3`까지 크기를 고릅니다. 기본값은 `1`입니다.

:::example {id="smart-components/avatar/sizes" label="크기 범위 1/4 까지 3"}
:::

### 텍스트 줄 높이에 맞춘 크기

`line` • [참조 문서](#속성)

행이나 표 셀의 레이블 옆에서는 `line`에 `1/2`, `1` 또는 `2`를 지정하세요. 아바타가 해당 폼 크기의 텍스트 한 줄 높이에 맞춰져 행 높이가 늘어나지 않습니다.

:::example {id="smart-components/avatar/line" label="텍스트 줄 높이에 맞춘 크기"}
:::

### 폼

`shape` • 기본값 `circle` • [참조 문서](#속성)

조직이나 프로젝트에는 `shape="square"`로 정사각형을 지정합니다. 기본값은 원형(`circle`)입니다.

:::example {id="smart-components/avatar/shapes" label="원형 및 정사각형"}
:::

### 상태

`status`, `aria-label` • [참조 문서](#속성)

`status`은 아바타 모서리에 표시를 추가합니다. `online`와 `offline`은 접속 상태 점, `company`와 `verified`는 조직 및 인증 프로필 아이콘입니다. 장식 요소이므로 `aria-label`에도 상태를 포함하세요. `online-indicator`, `company-badge`, `verified-badge` 슬롯으로 각 아이콘을 교체할 수 있습니다.

:::example {id="smart-components/avatar/status" label="네 가지 값 status"}
:::

### 카운터 및 점

`badge-count`, `size`, `badge-dot` • [참조 문서](#속성)

- `badge-count`은 아바타 위쪽 끝의 카운터입니다. `0`보다 큰 정수를 표시하고 `0`이거나 비어 있으면 숨깁니다. 배지 크기는 `size`를 따르며 `1/4`, `1/3`, `1/2`에서는 숫자가 점으로 표시됩니다.
- `badge-dot`은 숫자 없이 새 항목이 있음을 알리는 점입니다.
- `badge-cap`은 기본 `99`인 상한입니다. 초과하면 `99+`처럼 표시합니다.
- `badge-label`로 ‘읽지 않음’, ‘새 항목 있음’을 바꿉니다. 수량별 문구를 `|`로 구분하고 숫자 위치에는 `{count}`을 넣습니다.

‘안나 벨로바, 읽지 않은 항목 3개’처럼 버튼 이름에 더하며 이름에는 항상 정확한 수를 사용합니다. `status` 표시는 아래쪽 끝에 남습니다. 배지의 구성은 [기준 요소에 연결한 배지](/ko/components/feedback/badges/#기준-요소에-연결한-배지)에 설명되어 있습니다.

:::example {id="smart-components/avatar/badge" label="카운터 및 점"}
:::

### 레이블

`heading`, `description`, `no-wrap` • [참조 문서](#속성)

`template="label"`은 아바타 옆에 `heading`의 이름과 `description`의 둘째 줄을 표시합니다. `no-wrap`를 설정하면 두 줄 모두 줄바꿈 없이 말줄임표로 자릅니다.

:::example {id="smart-components/avatar/label" label="레이블"}
:::

### 카드

`heading`, `meta`, `description` • [참조 문서](#속성)

`template="card"`은 이미지, `heading`, `meta-icon` 아이콘을 붙인 `meta`(또는 `description`) 행이 있는 카드입니다. `card-variant`으로 이미지 비율 `square` 또는 `portrait`을 지정하고 `image-alt`로 대체 텍스트를 지정합니다. 사진이 없으면 카드는 같은 비율로 이미지 자리를 유지합니다. `heading`에 이름이 있으면 색조 위에 이니셜을 표시하고(`hue`가 비어 있으면 `hue="auto"`), 이름이 없으면 중립 배경 위에 사람 아이콘을 표시합니다.

:::example {id="smart-components/avatar/card" label="사진이 있는 카드와 없는 카드" preview=sandbox}
:::

### 이니셜 색상

`hue`, `heading`, `aria-label` • [참조 문서](#속성)

이니셜 아바타는 기본적으로 회색입니다. `hue`은 [고정 팔레트](/ko/guide/colour/palettes/#고정-팔레트) 팔레트 색조를 적용합니다. 밝은 테마와 어두운 테마 모두 배경은 밝은 톤, 글자는 어두운 톤을 사용합니다. 대화 목록에서 글자뿐 아니라 색으로도 사람을 구분할 수 있습니다.

`hue="auto"`은 `pink`, `amber`, `lime`, `green`, `teal`, `sky`, `indigo`, `violet`의 여덟 색조 중 하나를 이름에 따라 고릅니다. `heading`, `aria-label`, `text` 순으로 이름을 찾습니다. 같은 이름은 브라우저와 서버에 관계없이 같은 색이므로 서버가 미리 클래스를 출력할 수 있습니다. 이름이 없으면 회색을 유지합니다.

색조는 이니셜에만 적용합니다. 사진은 그대로 표시하고 사람 아이콘은 회색입니다. `--sf-avatar-background-color` 변수가 색조보다 우선합니다. 컴포넌트 없는 마크업에서는 `sf-avatar sf-avatar--text sf-hue-teal` 클래스를 사용합니다.

:::example {id="smart-components/avatar/tones" label="이니셜 색상"}
:::

## 상태

### 사용 불가

`disabled` • [참조 문서](#속성)

`disabled`은 `default`와 `label` 템플릿의 아바타 버튼을 비활성화합니다.

:::example {id="smart-components/avatar/state-disabled" label="일반 및 비활성 아바타"}
:::

## 동작

### 클릭 및 스크립트에서 생성하기

`default` 및 `label` 템플릿에서는 아바타가 네이티브 버튼입니다. 사용자 지정 이벤트가 없으므로 프로필이나 메뉴를 열려면 일반 `click` 이벤트를 수신하세요.

```js
const avatar = await SF.createAsync('avatar', {
  text: '안벨',
  ariaLabel: '안나 벨로바',
  status: 'online',
});
document.querySelector('.team').append(avatar);
avatar.addEventListener('click', () => openProfile('anna'));
```

## 적용

### 사용자 메뉴

머리글의 아바타는 사용자 계정용 [메뉴](/ko/smart/navigation/context-menu/)을 엽니다. 첫 줄에 이름과 이메일을 표시해 현재 계정을 식별하게 합니다. 프로필, 알림, 테마, 설정을 이어서 놓고 마지막에 ‘로그아웃’을 분리해 배치합니다. `badge-count` 카운터는 메뉴를 열기 전에도 새 항목을 알립니다. 접근성 이름에는 ‘안나 벨로바, 사용자 메뉴’처럼 이름과 용도를 포함하고 `aria-haspopup="menu"`으로 메뉴가 열림을 알립니다.

:::example {id="smart-components/avatar/user-menu" label="아바타"}
:::

### 게스트와 로그인

게스트에게는 같은 위치에 ‘로그인’ 버튼을 표시합니다. 버튼과 아바타가 같은 크기(`size="1/2"`)이므로 로그인 후에도 머리글 높이가 유지됩니다.

:::example {id="smart-components/avatar/sign-in" label="게스트와 로그인"}
:::

## 접근성

- `default`과 `label` 템플릿의 아바타 버튼은 `Tab` 순서에 포함됩니다. `aria-label`에 사람 이름을 지정하세요. 생략하면 러시아어 페이지에서는 러시아어 기본 이름, 다른 페이지에서는 ‘Avatar’만 읽어 누구인지 알 수 없습니다.
- 이미지와 상태 아이콘은 스크린 리더에서 숨깁니다. 중요한 상태는 ‘마리야 코즐로바, 온라인’처럼 이름에 포함하세요.
- `label` 템플릿에서는 `heading`에 보이는 이름과 버튼의 `aria-label`가 같은 내용을 담습니다. 버튼이 접근성 이름을 받고 레이블은 옆에서 일반 텍스트로 유지됩니다.
- `card` 템플릿에는 버튼이 없습니다. `image-alt`로 이미지의 대체 텍스트를 지정합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `size` | 문자열 | `1` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3` | 아바타 크기 단계입니다. `1/4`과 `1/3`는 작은 텍스트 옆의 표시, `1`은 기본, `2`와 `3`는 프로필용입니다. 데스크톱에서는 `1/4`~`3`에 각각 16/24/32/40/48/56px를 사용합니다. `1/4`은 화면이나 밀도와 관계없이 16px입니다(C132 (5)). 조밀한 영역(`data-sf-density="compact"`)에서는 `1/3`부터 한 단계 내려가 16/20/24/32/40/48px가 됩니다. 모바일에서는 16/20/28/36/44/52px입니다. `1/3`부터 이니셜 두 글자, `1/4`에서는 한 글자를 표시합니다(C152 (3)). |
| `line` | 문자열 | 비어 있음 | 비어 있음, `1/2`, `1`, `2` | 행이나 표 셀의 레이블 옆에서 해당 크기의 텍스트 줄 높이에 맞춥니다. |
| `shape` | 문자열 | `circle` | `circle`, `square` | 기본 `circle`은 사람용, `square`는 조직, 프로젝트, 그룹, 채널, 봇 또는 앱용입니다(C152 (4)). 정사각형 모서리 반경은 `1/4`과 `1/3`에서 4px, `1/2`와 `1`에서 8px, `2`과 `3`에서 12px입니다. |
| `href` | 문자열 | 비어 있음 | — | 지정 주소(프로필)로 연결합니다. 사람 이름이 링크 이름이 되며 Tab으로 한 번 멈춥니다(C152 (1)). 주소나 별도 작업이 없으면 이름이 있는 `img` 이미지로 표시되어 Tab 정지점과 마우스 오버 링이 없습니다. 호스트의 `slot="trigger"` 또는 `aria-haspopup`으로 메뉴나 팝오버를 여는 요소는 버튼이 됩니다. |
| `image-url` | 문자열 | 비어 있음 | — | 이미지 주소입니다. 로드 중에는 `text`(또는 `heading`)의 이니셜이나 대체 아이콘을 보이고, 사진이 도착하면 그 위에 표시합니다. 로드에 실패하면 사진을 숨깁니다(C152 (2)). 비어 있으면 이니셜 또는 아이콘(`icon`, 기본 `person`)을 사용합니다. |
| `image-alt` | 문자열 | 비어 있음 | — | 이미지가 화면에 보이는 이름 외의 정보를 전달할 때 사용할 대체 텍스트입니다. |
| `no-wrap` | 예/아니요 | 아니요 | — | `label`과 `card` 템플릿의 제목과 설명을 각각 한 줄로 유지하고 넘치면 말줄임표로 자릅니다. `label`에서는 각 줄의 `title`에 전체 내용을 둡니다. 설정하지 않으면 줄보다 긴 단어도 줄바꿈합니다. |
| `text` | 문자열 | 비어 있음 | — | 이미지가 없거나 로드 중일 때 표시할 이니셜입니다. 비어 있으면 `heading`에서 법인 형태, 직함, 이름의 연결어를 제외해 계산합니다. 이메일은 @ 앞의 첫 글자를 사용합니다. `1/4` 크기에서는 한 글자를 표시합니다. |
| `icon` | 문자열 | 비어 있음 | — | 봇, 시스템, 서비스의 대체 아이콘(Material Symbols 이름)입니다. 이미지와 텍스트가 없을 때 이름의 이니셜 대신 표시하며 이름은 여전히 아바타의 접근성 이름입니다. 비우면 이름의 이니셜이나 person 아이콘을 사용합니다. person과 같은 중립 배경에 그립니다. |
| `hue` | 문자열 | 비어 있음 | 빈 값, `auto`, `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink`, `brown`, `gray` | 이니셜에 적용할 정적 팔레트 색조입니다. 배경에는 해당 색조의 container, 글자에는 on-container를 사용합니다. 비어 있으면 중립입니다. auto는 heading, aria-label, 텍스트 순으로 읽은 이름의 고정 해시로 pink, amber, lime, green, teal, sky, indigo, purple 중 하나를 고릅니다. 모든 브라우저와 서버에서 결과가 같으며 이름이 없으면 중립입니다. 사진과 대체 아이콘은 바뀌지 않습니다. 사진 없는 card도 색조 배경에 이니셜을 그리며 hue가 비면 auto를 사용합니다. --sf-avatar-background-color과 --sf-avatar-color가 우선합니다. |
| `expressive` | 예/아니요 | 아니요 | — | 64px 이상인 유채색 이니셜 아바타에 같은 색조의 강조 배경을 적용합니다. 먼 모서리로 갈수록 두 번째 컨테이너 단계로 바뀌고 글자색은 유지됩니다. 일반 크기 단계는 3(56px)에서 끝나 평면으로 남습니다. 사진, 대체 아이콘, 중립색도 평면입니다. 기본값은 꺼짐입니다. 루트나 컨테이너에서 data-sf-style='expressive'로 내부 아바타에 적용하고 data-sf-style='strict'로 해제합니다. |
| `status` | 문자열 | `none` | `none`, `online`, `away`, `offline`, `company`, `verified` | 모서리 표시입니다. `online`은 점, `away`는 호스트 요청 시 그리는 빈 고리, `offline`은 표시 없음입니다(C152 (5): 긴 목록에서 회색 점도 정보가 있다는 신호로 읽힙니다). `company`와 `verified`는 각 전용 아이콘이며 `none`은 아무것도 표시하지 않습니다. ‘온라인’, ‘자리 비움’, ‘오프라인’은 페이지 언어로 접근성 이름에 추가됩니다. |
| `heading` | 문자열 | 비어 있음 | — | 사람 이름입니다. label 및 card에 표시하고 이니셜을 계산하며 aria-label이 없을 때 아바타의 접근성 이름으로 사용합니다. |
| `description` | 문자열 | 비어 있음 | — | label 및 card에서 이름 아래에 표시할 직무 또는 팀입니다. |
| `meta` | 문자열 | 비어 있음 | — | 카드에 도시 이름처럼 짧은 정보를 표시하며 앞에 meta-icon이 붙습니다. |
| `meta-icon` | 문자열 | 비어 있음 | — | card에서 meta 앞에 놓을 Material Symbols 아이콘 이름입니다. |
| `card-variant` | 문자열 | `square` | `square`, `portrait` | 카드 이미지 비율입니다. 기본값 square 또는 텍스트 위에 세로 사진을 표시하는 portrait를 사용합니다. |
| `disabled` | 예/아니요 | 아니요 | — | 아바타를 비활성 상태로 표시하고 버튼이면 누를 수 없게 합니다. |
| `badge-count` | 문자열 | 비어 있음 | — | 아바타 카운터입니다. 0보다 큰 정수를 표시하며 0이거나 비어 있으면 숨깁니다. badge-cap을 넘으면 ‘99+’처럼 표시하고 정확한 수는 접근성 이름(예: ‘안나 벨로바, 읽지 않은 항목 3개’)과 배지 도움말에 포함합니다. 크기 1/3 또는 1/2인 앵커에서는 점으로 표시합니다. |
| `badge-dot` | 예/아니요 | 아니요 | — | 숫자 없이 새 항목이 있음을 알려 줍니다. badge-count가 없으면 점을 표시하고 카운터가 설정된 경우에도 점으로 그립니다. 대체 문구(기본적으로 페이지 언어의 ‘새 항목 있음’ 또는 ‘new’, badge-label로 재정의)가 접근성 이름에 포함됩니다. |
| `badge-cap` | 정수 | `99` | 1부터 | 배지 최대 표시값입니다. 초과하면 ‘99+’처럼 더하기 기호를 붙입니다. |
| `badge-label` | 문자열 | 비어 있음 | — | 스크린 리더와 도움말에서 사용할 배지 문구입니다. 점은 ‘새 항목 있음’처럼 전체 문구를 지정합니다. 숫자는 `{count}`을 숫자 자리에 두고 언어별 수량 표현을 ‘\|’로 나눕니다(예: `{count} 새 항목\|{count} 새 항목\|{count} 새 항목`). |
| `aria-label` | 문자열 | 비어 있음 | — | 비어 있으면 제목, 텍스트, 페이지 언어의 기본 이름 순으로 사용합니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

공개 메서드가 없습니다.

### 이벤트

고유 이벤트가 없습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-avatar>`, 계약 `smart.avatar` 버전 `1.8.8` |
| 배포 | Framework 릴리스 `ui-87018fb0417e` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 이미지로 읽힙니다. 레이블이나 `aria-label` 사용을 권장합니다. 키보드에서는 `Tab`를 사용합니다. |
| 소스 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/avatar` |
| 클래스 규칙 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-avatar` |

## 함께 보기

- [아바타 그룹](/ko/components/content/avatars/)은 Smart 요소 없이 같은 모양을 클래스로 구성합니다.
- [아바타 그룹](/ko/smart/content/avatars/)은 아바타를 조합해서 사용하는 예제입니다.
- 레시피: [‘메일 및 대화 목록’](/ko/recipes/find/mail-chat-list/)
