# Youngchan Woo · Dev Log

AI와 빅데이터를 전공하는 우영찬의 포트폴리오와 블로그입니다. 프로젝트에서 맡은 일과 결정의 근거를 소개하고, 전공 공부와 문제 해결 과정에서 배운 점을 기록합니다.

[홈](https://youngchan-woo.vercel.app/) · [소개](https://youngchan-woo.vercel.app/about) · [프로젝트](https://youngchan-woo.vercel.app/projects) · [학습 글](https://youngchan-woo.vercel.app/posts) · [RSS](https://youngchan-woo.vercel.app/rss.xml)

## 로컬 실행

Node.js 22와 npm을 사용합니다. nvm을 사용한다면 저장소 루트에서 다음 명령을 실행합니다.

```sh
nvm install
nvm use
npm ci
npm run dev
```

[로컬 홈](http://localhost:3000)에서 확인합니다. 개발 서버를 종료한 뒤 아래 명령으로 타입, 린트, 테스트, 프로덕션 빌드를 순서대로 검사하고 빌드 결과를 실행합니다.

```sh
npm run check
npm start
```

## 파일 찾기

| 작업 | 시작 위치 |
| --- | --- |
| 홈과 400m 트랙 | `src/app/page.tsx`, `src/components/lap/` |
| 학력·장학·수상 | `src/app/about/page.tsx` |
| 프로젝트 정보 | `src/content/projects.json`, `src/lib/projects.ts` |
| 공개 글과 시리즈 | `src/content/posts/`, `src/content/reading.json` |
| 글 검색과 추천 | `src/lib/discovery.mjs` |
| 대표 주소와 공유 정보 | `src/lib/site.ts`, `src/app/layout.tsx` |
| 사이트맵과 피드 | `src/app/sitemap.ts`, `src/app/rss.xml/route.ts` |

Next.js App Router와 TypeScript, Tailwind CSS를 사용합니다. 글 본문은 서버에서 MDX로 렌더링합니다.

[기여 절차](CONTRIBUTING.md)에서 브랜치와 PR 규칙을, [운영 가이드](docs/operations.md)에서 글 발행과 배포·복구 절차를 확인할 수 있습니다.
