# Dev-Log 기여 가이드

## 작업 시작

작업을 시작할 때 기존 이슈를 먼저 검색합니다. 기능, 오류, UI, 콘텐츠는 해당 양식을 사용하고 환경 설정이나 리팩터링은 빈 이슈에 배경, 작업 목록, 완료 조건을 적습니다. 관련 라벨과 마일스톤을 지정합니다.

최신 main에서 `유형/이슈번호-영문-요약` 형식으로 브랜치를 만듭니다. 번호는 GitHub가 부여한 실제 이슈 번호를 사용합니다.

```sh
git switch main
git pull --ff-only origin main
git switch -c chore/1-project-convention
```

## 커밋

변경 목적별로 나누고 `이모지 유형: 영어 명령형 요약` 형식으로 작성합니다.

| 유형 | 사용 예 |
| --- | --- |
| feat | ✨ feat: add tag filters |
| fix | 🐛 fix: preserve the active tag |
| ui | 🦴 ui: adjust mobile navigation |
| refactor | ♻️ refactor: extract post loader |
| chore | 📁 chore: add issue templates |
| docs | 📄 docs: explain local setup |
| content | ✍️ content: publish routing notes |
| test | 🧪 test: cover pagination |

## 검증과 병합

프로젝트 루트에서 Node.js 22를 사용합니다. nvm을 사용하면 `.nvmrc`를 읽도록 `nvm install`과 `nvm use`를 실행합니다. PR CI도 같은 파일을 사용합니다.

```sh
npm ci
npm run check
git push -u origin HEAD
```

`npm run check`는 CI와 같은 순서로 타입 검사(`npm run typecheck`), 린트(`npm run lint`), 공개 글 검사(`npm test`), 프로덕션 빌드(`npm run build`)를 실행합니다. 경고가 발생해도 린트가 실패합니다. 글 검사에서 실패하면 출력된 MDX 파일의 제목, 날짜, 태그, 본문과 `public` 아래 썸네일 경로의 대소문자를 확인합니다.

1. main을 대상으로 PR을 열고 변경 이유와 검사 결과를 한국어로 작성합니다. 화면 변경은 모바일과 데스크톱에서 확인하고 전후 이미지를 첨부합니다.
2. 이슈가 완전히 해결되면 본문에 `Closes #1`처럼 실제 번호를 적습니다. 여러 PR로 나누면 마지막 PR 전까지 `Refs #1`을 사용합니다.
3. 변경 파일과 공개할 자료를 직접 검토합니다. PR 생성, 새 커밋 푸시, 재오픈, 리뷰 준비 전환 시 실행되는 CI의 최신 결과를 확인합니다.
4. 완료 조건을 충족하고 검사가 통과하면 병합합니다. main 반영과 이슈 종료를 확인한 뒤 사용이 끝난 작업 브랜치를 정리합니다.

## 프로젝트와 글 연결

- `src/content/projects.json`의 키는 소문자 영문, 숫자와 하이픈으로 만든 고유 slug입니다. 표시 이름을 바꿔도 키를 유지합니다. 홈 카드는 파일 순서대로 표시합니다.
- `src/lib/projects.ts`의 `Project` 타입에 맞춰 공개 가능한 정보만 입력합니다. 아이콘과 색상은 홈의 `projectStyles`에 같은 키로 지정합니다.
- 프로젝트와 관련된 글은 `src/content/posts`의 MDX 상단에 `projectSlug: hobbism`처럼 기존 키를 적습니다. 관련 프로젝트가 없으면 생략합니다. 파일 이름은 글 URL이므로 그대로 유지합니다.
- 서버에서 `listPosts()`는 전체 공개 글을, `listPosts("hobbism")`은 연결된 글만 최신순으로 반환합니다. `npm test`로 참조 오류를 확인합니다.
