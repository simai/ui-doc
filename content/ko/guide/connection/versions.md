---
title: "버전"
description: "프로젝트에서 사용하는 프레임워크 릴리스, 각 제품 패키지의 빌드 명세서, 파일을 불러오는 주소를 잠금 파일에 기록합니다."
---

# 버전

다른 의존성과 함께 프레임워크 릴리스 식별자, 연결한 각 제품 패키지의 빌드 명세서, 각 배포본을 불러오는 주소를 한곳에 기록하세요. 프로젝트 저장소 루트에 `simai-framework.lock.json` 같은 잠금 파일을 두면 편리합니다. 프레임워크는 이 파일을 읽지 않으므로 형식은 프로젝트에서 정합니다. 잠금 파일이 없다면 페이지에서 `distr/`를 불러오는 주소로 릴리스를 확인하세요. CDN을 사용한다면 주소에 지정된 npm 패키지 버전을 확인합니다. 패키지의 `simai` 필드에 릴리스와 커밋이 나옵니다([npm 패키지](/ko/guide/connection/delivery/#npm-패키지)). 자체 호스팅이라면 파일을 복사한 원본의 전체 커밋 해시를 확인합니다. 확인한 릴리스는 바로 잠금 파일에 기록하세요. `VERSION`의 번호만으로는 릴리스를 식별할 수 없습니다. 다음은 릴리스 `ui-da57c86bfa12`와 이 릴리스용으로 빌드된 제품 패키지 `pro`를 고정하는 최소 예시입니다.

```json
{
  "framework": {
    "release": "ui-da57c86bfa12",
    "commit": "da57c86bfa12fe4449c50b5a412028220d5beb3b",
    "npm": "@simai-studio/ui@5.20261128.1600",
    "distr_archive_sha256": "<릴리스 기록의 runtime_sources.core.archive_sha256>",
    "distr_tree": "<릴리스 기록의 runtime_sources.core.runtime_tree>"
  },
  "packages": {
    "pro": {
      "receipt": "<패키지 빌드 명세서 경로>",
      "source_revision": "cfaab360bb397013e3eadec139b60b9d9b9f14e4",
      "framework": "ui-da57c86bfa12",
      "manifest_sha256": "<빌드 명세서의 output.manifest_sha256>"
    }
  }
}
```

`commit`에는 릴리스 기록의 전체 커밋 해시(`runtime_sources.core.commit`)를 넣습니다([릴리스와 릴리스 기록](/ko/guide/connection/delivery/#릴리스와-릴리스-기록)). 자체 호스팅용 배포본을 복사할 때도 이 커밋을 사용합니다. 릴리스 식별자는 Git 태그로 사용할 수 없습니다. `npm`에는 CDN 주소에 들어가는 패키지 이름과 버전을 적습니다. 버전은 릴리스 커밋에서 정해집니다([npm 패키지](/ko/guide/connection/delivery/#npm-패키지)). 자체 호스팅하는 프로젝트에서는 이 필드를 생략할 수 있습니다.

꺾쇠괄호로 표시한 자리에는 실제 값을 넣고 괄호도 지우세요. `distr_archive_sha256`과 `distr_tree`는 릴리스 기록에서, `manifest_sha256`는 패키지 빌드 명세서의 `output.manifest_sha256`에서 복사합니다.

잠금 파일을 읽을 때는 다음 사항을 확인하세요.

- 사람이 릴리스를 확인할 때는 릴리스 식별자와 패키지 이름으로 충분합니다. 도구에서 검증하려면 정확한 리비전과 해시가 필요합니다.
- 패키지의 `framework` 값은 같은 파일에 고정한 프레임워크 릴리스와 일치해야 합니다. `source_revision`은 명세서의 `package_source.revision` 값으로, 패키지를 빌드한 `simai/ui-pro` 저장소의 커밋입니다.
- 프로젝트 잠금 파일은 프로젝트가 사용하는 릴리스를 기록합니다. 문서 사이트의 `/ai/framework-lock.json`에는 문서에서 설명하는 릴리스가 기록됩니다([기계 판독용 자료](/ko/guide/standards/ai/#기계-판독용-자료)).

프레임워크 배포 아카이브의 체크섬과 Git 트리 식별자는 릴리스 기록에서 확인합니다([릴리스와 릴리스 기록](/ko/guide/connection/delivery/#릴리스와-릴리스-기록)). 패키지 안에 있는 파일의 체크섬은 패키지 빌드 명세서에서 확인합니다([제품별 컴포넌트 패키지](/ko/guide/introduction/structure/#제품별-컴포넌트-패키지)).

릴리스를 고정하고 업데이트할 때는 다음 규칙을 따르세요.

1. 배포본은 릴리스 단위로 교체합니다. 서로 다른 릴리스의 파일을 섞으면 안 됩니다.
2. 프레임워크 릴리스와 제품 패키지를 함께 고정합니다. 패키지 빌드 명세서에는 하나의 프레임워크 릴리스가 지정되며, 프로젝트는 바로 그 릴리스를 연결해야 합니다.
3. 제품 패키지를 사용하는 프로젝트는 새 프레임워크 릴리스를 명시한 패키지 빌드와 함께 업데이트합니다. 해당 빌드가 나올 때까지는 기존 릴리스를 유지하세요.
4. Core와 유틸리티만 사용하는 프로젝트도 릴리스를 정확하게 고정해야 합니다.

배포본의 변경 내역은 `ui` 저장소의 `CHANGELOG.md`에 있습니다. 프로젝트 수정이 필요한 변경 사항은 [변경 기록](/ko/guide/connection/change-lifecycle/#변경-기록)에서 확인하세요.
