# ETC STUDY

10개 과목을 배우는 개인 학습 서재입니다. 기존 ETC STUDY의 React·TypeScript 소스와 콘텐츠를 GitHub Pages로 이전했습니다.

- 웹사이트: https://leeandlee0713.github.io/etc-study/
- 저장소: https://github.com/leeandlee0713/etc-study
- 배포 상태: https://github.com/leeandlee0713/etc-study/actions/workflows/deploy.yml

## 기능

국어·영어·역사·철학·경영경제·과학·음악·미술·영화·건축 학습, 퀴즈와 해설, TOEIC LC/RC, 오답 복습, 학습 기록, 기사 아카이브, 개인 자료 첨부, PIN 화면 잠금, JSON 백업·복원을 제공합니다. 원본의 7,427개 학습 카드와 데이터 ID를 유지합니다. 세부 수록량과 콘텐츠의 한계는 `qa/V2-REPORT.md`에서 확인할 수 있습니다. 이 보고서는 이전 전 콘텐츠 검증 기록입니다.

## 기존 학습 기록 옮기기

1. [기존 사이트](https://etc-study-jh2934.wndguq2934.chatgpt.site/)에서 **설정 및 백업 → JSON 백업**을 선택합니다.
2. 새 사이트에서 **설정 및 백업 → JSON 복원**을 선택하고 파일을 가져옵니다.
3. 기록을 확인한 후 **복원하기**를 누릅니다. 필요한 경우 PIN을 다시 설정합니다.

주소가 달라지면 브라우저 저장소도 달라집니다. 기존 기록이 자동 복사되지는 않습니다. 학습 기록·메모·첨부 자료는 GitHub에 업로드되지 않으며 브라우저에만 저장됩니다. PIN은 화면 잠금으로, 파일 암호화나 서버 인증은 아닙니다. 백업 파일에는 개인 자료가 있으므로 저장소에 커밋하지 마세요.

## 로컬 실행

Node.js 22 이상과 Python 3를 사용합니다.

```sh
npm ci
npm run dev
```

```sh
npm test
npm run build
npm run preview
```

`npm test`는 타입 검사와 기존 학습·퀴즈·백업 검증, 기사 캐시 검사를 실행합니다. `npm run build`는 기사 메타데이터 수집, 소스 ZIP 생성, Vite 빌드와 GitHub Pages 경로 검사를 수행합니다. 배포 결과는 `dist/`입니다. 이미지와 다운로드는 상대 경로를 사용하므로 `/etc-study/`에서 동작합니다.

## 자동 배포와 기사 갱신

`.github/workflows/deploy.yml`이 다음 경우 빌드와 배포를 실행합니다.

- `main`에 push할 때
- Actions에서 **Run workflow**를 누를 때
- 매일 한국 시간 03:13, 09:13, 15:13, 21:13에 예약 실행

GitHub 예약 실행은 지연될 수 있고, 공개 저장소에 60일 동안 활동이 없으면 예약이 비활성화될 수 있습니다. Actions에서 다시 활성화하거나 수동 실행할 수 있습니다. 갱신이 지연되면 화면에 표시하고 저장된 기사 목록을 사용합니다.

GitHub Pages는 서버 함수를 실행하지 않습니다. 대신 Actions가 공개 RSS·선택적 검색 API를 읽어 `api/fresh-articles.json`에 기사 제목·주소·게시일만 기록합니다. 기사 본문이나 개인 학습 기록은 수집하지 않습니다. 조회에 실패하거나 검색 키가 없는 매체는 기존 기사 링크를 유지합니다. 기존 데이터 ID와 JSON 백업 형식은 호환됩니다.

선택적으로 **Settings → Secrets and variables → Actions**에 다음 비밀값을 설정할 수 있습니다. 키 없이도 학습과 공개 RSS 수집은 동작합니다.

| Secret | 용도 |
| --- | --- |
| `NAVER_CLIENT_ID`, `NAVER_CLIENT_SECRET` | 국내 기사 검색 |
| `BRAVE_SEARCH_API_KEY` | 웹 검색 대안 |
| `GOOGLE_SEARCH_API_KEY`, `GOOGLE_SEARCH_ENGINE_ID` | 기존 Google Custom Search 계정 |

키를 `VITE_` 환경변수나 소스에 넣지 마세요. 검색 공급자의 저장·사용 조건을 따라야 합니다. Google Custom Search는 신규 고객에게 닫혀 있으며 기존 고객도 2027년 1월 1일 전에 대체해야 합니다.

## 주요 파일

- `src/components/`: 학습, 퀴즈, 기사, 기록과 설정 화면
- `src/data/`: 과목별 콘텐츠와 기사 링크
- `src/lib/store.tsx`: `etc-study:v1` 형식의 브라우저 기록과 백업 검증
- `src/lib/paths.ts`: GitHub Pages의 이미지·다운로드·JSON 경로
- `server/`: 빌드 및 개발 환경에서 사용하는 기사 수집·출처 검증
- `scripts/refresh-articles.ts`: 공개 기사 JSON 생성
- `scripts/pages-check.ts`: 하위 경로·이미지·다운로드·JSON 검사
- `public/media/`: 기존 이미지와 콘텐츠에 연결된 출처 정보
- `MIGRATION.md`: 이전 범위와 검증 기록

이미지의 출처·라이선스는 각 학습 카드에 보존했습니다. 소스 ZIP에는 실행 코드·콘텐츠·이미지·배포 워크플로가 포함되며 개인 기록이나 비밀값은 포함하지 않습니다.
