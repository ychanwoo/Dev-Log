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

Node.js 22 환경에서 다음 명령을 실행합니다.

```sh
npm ci
npx tsc --noEmit
npm run lint
npm run build
git push -u origin HEAD
```

1. main을 대상으로 PR을 열고 변경 이유와 검사 결과를 한국어로 작성합니다. 화면 변경은 모바일과 데스크톱에서 확인하고 전후 이미지를 첨부합니다.
2. 이슈가 완전히 해결되면 본문에 `Closes #1`처럼 실제 번호를 적습니다. 여러 PR로 나누면 마지막 PR 전까지 `Refs #1`을 사용합니다.
3. 변경 파일과 공개할 자료를 직접 검토합니다. PR 생성, 새 커밋 푸시, 재오픈, 리뷰 준비 전환 시 실행되는 CI의 최신 결과를 확인합니다.
4. 완료 조건을 충족하고 검사가 통과하면 병합합니다. main 반영과 이슈 종료를 확인한 뒤 사용이 끝난 작업 브랜치를 정리합니다.
