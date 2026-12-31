# Dev Log 운영 가이드

[README](../README.md) · [기여 절차](../CONTRIBUTING.md)

## 글 한 편 발행하기

목록에 표시할 `title`에는 핵심 주제를 짧게 씁니다. 긴 원제는 선택 항목인 `subtitle`에 넣으면 상세 페이지의 제목 아래에 표시되고 검색에도 포함됩니다.

이 저장소의 작업 브랜치와 PR도 공개됩니다. 공개 승인이 끝난 본문과 사용 권한을 확인한 이미지만 추가합니다. 원고 메모, 개인 정보, 토큰이 담긴 주소는 커밋 전에 제거합니다.

1. 최신 main에서 작업 브랜치를 만듭니다. `src/content/posts/<slug>.mdx`의 파일명이 글 주소가 됩니다. 기존 URL을 유지하려면 제목을 바꿀 때도 파일명은 유지합니다.
2. 이미지를 `public/thumbnails/`에 두고 실제 파일명과 대소문자를 맞춥니다. 아래는 [기존 글](../src/content/posts/type-inference.mdx)의 형식입니다. 새 글에는 실제 발행일과 고유한 내용을 씁니다.

```yaml
---
title: "타입 선언 병합과 추론"
subtitle: "TypeScript 선언 병합, 제네릭과 타입 추론"
description: "TypeScript 인터페이스의 선언 병합과 상속을 비교하고 제네릭의 타입 제약과 추론을 예제로 설명합니다."
date: "2025-10-17"
tags: ["TypeScript"]
image: "/thumbnails/type-inference.png"
---
```

3. 닫는 구분선 다음에 본문을 작성합니다. 프로젝트 연결이 필요하면 구분선 안에 `projectSlug`를 추가하고 projects.json의 키와 맞춥니다.
4. 시리즈는 `src/content/reading.json`의 카테고리 → 시리즈 → slug 배열에 읽을 순서대로 한 번만 넣습니다. 이 매핑이 글의 카테고리보다 우선합니다. 독립 글은 메타데이터에 `category`를 지정합니다.
5. 날짜는 정렬에 사용됩니다. **미래 날짜를 넣어도 글이 노출됩니다.** 빌드 시 posts 디렉터리의 모든 MDX가 목록과 RSS 대상이 됩니다.
6. `npm run check` 후 `npm start`로 목록에서 상세까지 이동합니다. 모바일과 데스크톱에서 표지 잘림, 다크 모드, 코드 블록, 검색·필터 초기화와 관련 글을 확인합니다. RSS에서 제목·링크·발행일을 대조합니다.

## PR에서 배포까지

- [기여 절차](../CONTRIBUTING.md)에 따라 PR을 엽니다. 화면 변경은 처음부터 본문에 아래 주석을 넣고 실제 상세 경로로 바꿉니다.

```html
<!-- devlog-preview: / /posts /posts/type-inference -->
```

- 최신 커밋의 Actions에서 verify와 화면 변경 시 preview를 확인합니다. preview의 before.json과 after.json에 적힌 커밋, 경로, PNG를 함께 비교합니다. 결과 보관 기간은 7일입니다.
- Vercel에서 PR 미리보기와 main 배포를 구분합니다. 병합 후 main의 병합 SHA와 Production 배포의 Git 커밋을 대조하고 성공 상태와 실제 대표 도메인을 모두 확인합니다.
- 도메인을 바꾸면 `src/lib/site.ts`의 origin과 README 링크, 테스트의 예상 주소를 함께 점검합니다. 예약이나 외부 계정 설정은 배포에 필요하지 않습니다.

## 배포 직후 점검

```sh
site=https://youngchan-woo.vercel.app
for route in / /about /projects /posts /posts/type-inference /robots.txt /sitemap.xml /rss.xml /og/home.png
do
  curl -fsSL -o /dev/null -w '%{http_code} %{content_type} %{url_effective}\n' "$site$route" || exit 1
done
```

- 홈에서 400m 트랙과 동작 줄이기 설정을 비교합니다. KORUS 링크가 [장학 항목](https://youngchan-woo.vercel.app/about#korus)으로 이동하는지 확인합니다.
- 홈의 공유 이미지가 1200×630인지, 상세 글의 공유 이미지가 해당 글 표지인지 확인합니다. 사이트맵과 피드에는 공개 주소만 있어야 합니다.
- 글 목록의 RSS 안내에서 복사한 주소와 피드의 자기 참조 주소가 같은지 확인합니다. 키보드로 닫은 뒤 구독 링크에 초점이 돌아와야 합니다.

## 이상이 생겼을 때

| 증상 | 먼저 확인할 내용 |
| --- | --- |
| 글 상세가 404 | 파일명 대소문자와 URL, 해당 배포의 커밋, 빌드에서 생성된 경로 |
| 썸네일 누락 | image 경로 앞의 슬래시와 public 아래 실제 파일명 |
| 기여 달력이 갱신되지 않음 | GitHub 공개 데이터 요청과 보관본 표시. 요청 실패 시 보관본을 사용하고 정상 응답은 1시간 재검증 주기를 사용합니다. |
| CI가 대기 중 | 최신 SHA의 실행 번호와 작업 상태를 확인하고 기존 실행을 추적합니다. |
| 배포 후 주요 경로 장애 | 실패한 SHA와 직전 정상 배포를 기록하고 오류 범위를 확인합니다. |

복구가 필요하면 권한 있는 운영자가 Vercel에서 직전 정상 배포로 복원하고 대표 도메인을 다시 확인합니다. Git 이력은 보존합니다. 원인이 된 병합을 되돌릴 때는 최신 main에서 별도 브랜치를 만들고 부모 순서를 확인한 뒤 `git revert -m 1 <병합-SHA>`로 변경을 검토합니다. 검증과 PR을 거쳐 main도 복구하고 재배포 후 위 경로를 다시 확인합니다.
