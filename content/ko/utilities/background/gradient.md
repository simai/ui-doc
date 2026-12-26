---
title: "그라데이션"
description: "페이지에 사용할 수 있는 여섯 가지 그라데이션입니다. 후광, 틴트, 강조 배지, 표지, 사진 설명의 어두운 배경, 가장자리 페이드를 제공합니다."
---

# 그라데이션

첫 화면 뒤의 후광, 섹션 헤더의 옅은 색조, 요금제 강조 배지, 사진 없는 표지, 이미지 설명의 어두운 배경, 긴 텍스트 가장자리 페이드를 만들 수 있습니다. 각 유형은 `gradient-<유형>` 클래스 하나로 지정합니다. 팔레트 색조와 불투명도 단계만 사용하므로 두 테마에 자동으로 맞춰집니다. 그라데이션은 항상 단색 표면 위에 표시됩니다.

정지점을 직접 지정하는 그라데이션은 [그라데이션 유형](/ko/utilities/background/background-gradient-type/)와 [그라데이션 정지점](/ko/utilities/background/background-gradient-stops/)를 참고하세요.

## 예제

### 여섯 가지 유형

:::example {id="utilities/background/gradient" label="gradient-glow, -tint, -duo, -cover, -scrim, -fade"}
:::

### 색상과 방향

주 색상은 `gradient-color-<색조>`, 두 번째 색상은 `gradient-to-<색조>`, 방향은 `gradient-dir-<방향>`로 지정합니다. 생략하면 테마의 primary와 tertiary를 사용합니다.

:::example {id="utilities/background/gradient-colour" label="gradient-color-*, gradient-to-*, gradient-dir-*"}
:::

### 강도

반투명 유형(`gradient-glow`, `gradient-tint`)은 불투명도 8, 12, 16(기본값), 24의 네 단계입니다. 텍스트 아래에는 8이나 12를 사용하세요.

:::example {id="utilities/background/gradient-strength" label="gradient-strength-*"}
:::

### 이미지 위의 설명

`gradient-scrim`는 사진 아래쪽을 서서히 어둡게 해 흰색 설명을 읽을 수 있도록 합니다. `gradient-scrim-plate`는 짧은 설명 아래에 짙은 단색 배경을 둡니다.

:::example {id="utilities/background/gradient-scrim" label="gradient-scrim 및 gradient-scrim-plate"}
:::

## 클래스

| 클래스 | 동작 |
|:---|:---|
| `gradient-glow` | 위쪽 두 모서리에 놓인 두 개의 부드러운 반투명 색상 얼룩. 첫 화면과 빈 상태에 사용 |
| `gradient-glow-spot` | `gradient-glow`와 함께 사용: 하나의 둥근 얼룩(`--sf-gradient--spot-x`, `--sf-gradient--spot-y`, `--sf-gradient--spot-size`) |
| `gradient-tint` | 가장자리에서 `--sf-gradient--tint-size`에 걸쳐 사라지는 반투명 색조 |
| `gradient-duo` | 두 색조의 불투명한 전환. 안쪽 텍스트, 아이콘, 버튼은 자동으로 흰색을 사용 |
| `gradient-cover` | 한 색조를 밝게(어두운 테마에서는 어둡게) 변화시킨 배경과 같은 계열의 텍스트. 사진 없는 표지에 사용 |
| `gradient-scrim` | 이미지 설명 뒤를 어둡게 하고 흰색 텍스트 표시 |
| `gradient-scrim-plate` | `gradient-scrim`와 함께 사용: 전환 대신 짙은 단색 배경 |
| `gradient-fade` | 마스크: 요소 가장자리가 `--sf-gradient--fade-size`에 걸쳐 서서히 사라짐 |
| `gradient-text` | 글자 안의 그라데이션 |
| `gradient-color-<색조>` | 주 색상: `primary`, `secondary`, `tertiary` 또는 팔레트 색조(`red` … `gray`). `sf-hue-<색조>`도 같은 역할 |
| `gradient-to-<색조>` | 전환의 두 번째 색상 |
| `gradient-strength-8`, `-12`, `-16`, `-24` | 반투명 유형의 강도 |
| `gradient-dir-t`, `-tr`, `-r`, `-br`, `-b`, `-bl`, `-l`, `-tl` | 전환 방향 |

## 변수

| 변수 | 설정 항목 |
|:---|:---|
| `--sf-gradient--angle` | 전환 각도. `gradient-dir-*` 클래스로 변경 |
| `--sf-gradient--strength` | 반투명 유형의 강도(기본값 16) |
| `--sf-gradient--tint-size` | `gradient-tint`가 사라지는 거리 |
| `--sf-gradient--fade-size` | `gradient-fade` 페이드 너비 |
| `--sf-gradient--scrim-ramp` | `gradient-scrim`의 점진적인 전환 높이 |
| `--sf-gradient--spot-x`, `--sf-gradient--spot-y`, `--sf-gradient--spot-size` | `gradient-glow-spot` 얼룩의 위치와 크기 |

## 사용 방법

| 작업 | 클래스 |
|:---|:---|
| 첫 화면, 빈 상태 | `gradient-glow` |
| 섹션 헤더, 설정 카드 | `gradient-tint` |
| 강조 배지: 요금제, 행동 유도 | `gradient-duo` |
| 사진 없는 표지, 64px 이상 자리표시자 | `gradient-cover` |
| 사진 위의 설명 | `gradient-scrim` |
| 잘린 텍스트에 더 많은 내용이 있다는 표시 | `gradient-fade` |

```html
<section class="gradient-glow bg-surface-page p-6">…</section>
<div class="gradient-duo gradient-color-teal radius-2 p-4">…</div>
```

## 제약 사항

- 그라데이션은 `background-image`를 설정해 같은 요소의 배경 이미지를 대체합니다. 사진은 `gradient-scrim` 아래 별도 요소에 배치하세요.
- 반투명 유형은 표면 위에 그리므로 요소에 단색 배경(`bg-surface-page`, `bg-surface-container`)을 설정하세요.
- 아바타에는 평면 스타일을 유지합니다. `gradient-cover`는 64px 이상 자리표시자에 사용하세요.

## 관련 문서

- [그라데이션 유형](/ko/utilities/background/background-gradient-type/)
- [그라데이션 정지점](/ko/utilities/background/background-gradient-stops/)
- [배경색](/ko/utilities/background/background-color/)
