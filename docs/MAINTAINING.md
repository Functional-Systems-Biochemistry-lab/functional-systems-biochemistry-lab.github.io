# FSB Lab 홈페이지 관리 가이드 (초보자용)

> 이 문서는 개발을 모르는 후배도 홈페이지를 고칠 수 있게 쓴 안내서입니다.
> 더 자세한 규칙은 저장소의 `CLAUDE.md`에 있습니다.

## 1. 이 사이트는 어떻게 동작하나요?

- 글(연구 소개, 멤버, 지원 안내 등)은 **Markdown 파일**(`.md`)입니다. `src/content/` 폴더 안에 있습니다.
- 논문 목록은 **BibTeX 파일** 하나입니다: `data/publications.bib`. Zotero에서 내보낸 내용을 붙여 넣으면 됩니다.
- 파일을 고쳐서 GitHub의 `main` 브랜치에 올리면, GitHub Actions가 자동으로 사이트를 다시 만들어 GitHub Pages에 올립니다. 보통 1~3분 걸립니다. 올리기 전에 자동 검사(`check` 잡: 논문 파일 검사 → 빌드 → 링크·그림 설명 검사)가 먼저 돌고, 검사가 실패하면 배포하지 않습니다(이전 사이트가 그대로 남아 있습니다).
- 영어가 원본이고, 한국어는 같은 구조의 파일이 `ko/` 폴더에 따로 있습니다. 둘 다 고쳐야 합니다. (논문 페이지는 영어만)

```
src/content/
├─ research/en/<slug>.md     연구 분야 (영어)
├─ research/ko/<slug>.md     연구 분야 (한국어)
├─ members/<id>.md           구성원 1명 = 파일 1개 (국/영 같이)
├─ facility/{en,ko}/<id>.md  장비
├─ pages/{en,ko}/            home, faculty, join, contact
└─ news/{en,ko}/YYYY-MM-DD-<slug>.md   소식
data/publications.bib        논문 (영어)
src/assets/                  그림·사진 (research/, members/, facility/, gallery/)
```

## 2. GitHub 웹에서 파일 고치기 (설치 없이)

1. GitHub 저장소 페이지에서 고칠 파일을 찾아 클릭합니다.
2. 오른쪽 위 **연필 아이콘(Edit this file)** 을 누릅니다.
3. 내용을 고친 뒤 오른쪽 위 **Commit changes…** 를 누릅니다.
4. 간단한 설명을 쓰고(예: `멤버 추가: 홍길동`) **Commit changes** 를 누릅니다.
   - "Create a new branch and start a pull request"를 고르면 다른 사람이 확인한 뒤 반영할 수 있습니다. 혼자 관리하면 `main`에 바로 커밋해도 됩니다.
5. 저장소 상단 **Actions** 탭에서 초록색 체크가 뜨면 배포가 끝난 것입니다. 빨간 X가 뜨면 7번을 보세요.

## 3. 자주 하는 일

### 3.1 논문 추가

1. Zotero에서 논문을 선택 → 오른쪽 클릭 → **Export Items…** → 형식 **BibTeX**.
2. 내보낸 내용을 `data/publications.bib` 맨 아래에 붙여 넣습니다.
3. 각 항목에 `keywords` 를 적습니다. 연구 분야 slug를 쉼표로 구분합니다.
   - 사용 가능한 slug: `biomarker-discovery`, `imaging-ms`, `lipidomics`, `ptm`, `nitroproteomics`, `systems-biology`
   - 교수 페이지의 **대표 논문**을 바꾸려면 이 `keywords` 에서 `selected` 를 추가하거나(올리기) 지우면(내리기) 됩니다. 다른 파일은 고칠 필요가 없습니다. 지금은 교수님이 저자인 논문 중 JCR 2025 IF 가 높은 8편이 지정되어 있습니다.
   ```bibtex
   keywords = {lipidomics, ptm, selected}
   ```
4. PDF는 **오픈액세스 논문만** 올립니다. `public/pdf/` 에 파일을 넣고 `pdf = {/pdf/파일명.pdf}` 를 적습니다. 그 외 논문은 DOI 링크만 둡니다.
5. 멤버 이름을 굵게 표시하려면 멤버 파일(`src/content/members/<id>.md`)의 `aliases` 에 논문 저자 표기(예: `Hong GD`)가 들어 있어야 합니다.
6. 학술지 IF 는 `impactfactor = {4.1}` 처럼 숫자만 적습니다. 값은 **JCR 2025 의 학술지 IF**(논문이 나온 연도와 상관없이 같은 값, 소수 첫째 자리)이고, JCR 목록에 없는 학술지는 `impactfactor` 줄을 비워 두거나 적지 않습니다. 같은 학술지는 같은 값이어야 하며, 다르면 `npm run pubs:check` 가 경고로 알려 줍니다.

### 3.2 멤버 추가·졸업

- 추가: `src/content/members/` 에 `이름-영문.md` 파일을 만들고 아래처럼 적습니다.
  ```yaml
  ---
  id: hong-gildong    # 파일 이름(hong-gildong.md)과 똑같이
  name_en: Gildong Hong
  name_ko: 홍길동
  role: ms            # pi | postdoc | phd | ms | undergrad | alumni 중 하나 (소문자, Ph.D 가 아니라 phd)
  since: 2025-03      # 입학 연월
  left: null
  topic_en: Lipidomics of liver disease
  topic_ko: 간질환 지질체 분석
  photo: members/hong-gildong.webp   # 없으면 null
  email: null         # 본인이 공개에 동의한 경우만
  current_position: null
  aliases: ["Hong, Gildong", "Hong GD"]   # 논문 저자 표기와 맞춰서 적기(아래 설명)
  consent: true       # 본인 동의가 없으면 false → 사이트에 나오지 않음
  status: draft
  source: 본인 제공 2026-03
  ---
  ```
- 졸업: 그 사람 파일에서 `role: alumni` 로 바꾸고 `left` 에 졸업 시점을 적습니다(`2026-02` 처럼 연월, 또는 `2026` 처럼 연도만). 연구실에서 한 과정은 `programs` 에 시간순으로 모두 적습니다(예: `programs: [ms, phd]`, 쓸 수 있는 값은 `ms` 석사, `phd` 박사, `postdoc` 박사후연구원). 학사와 다른 학교에서 한 과정은 적지 않습니다. 동의했다면 현재 소속은 `current_position` 에 적습니다.
- 졸업생 여러 명을 엑셀로 정리했다면 `inbox/members/` 에 넣고 "졸업생 반영해줘"라고 요청하면 됩니다(파일 이름은 `성-이름.md`, 예: `Park-jungok.md`).
- `aliases`: 논문 목록에서 이 사람 이름을 굵게 보이게 하는 표기입니다. `성, 이름`(예: `Hong, Gildong`)은 띄어쓰기·하이픈이 달라도 모두 잡히고 안전합니다. `성 이니셜`(예: `Hong GD`)은 같은 이니셜을 쓰는 다른 저자까지 굵어질 수 있으니, `data/publications.bib` 에서 같은 성·이니셜의 다른 저자가 없을 때만 넣으세요. 모르겠으면 "aliases 점검해줘"라고 요청하면 논문 저자 표기와 대조해 줍니다.
- 사진: 정사각형, 800px 이하, WebP 권장. `src/assets/members/` 에 넣습니다.
- **개인 전화번호, 학번, 집 주소는 절대 올리지 않습니다.**

### 3.3 소식·모집 공고

`src/content/news/en/2026-03-01-recruiting.md` 와 `src/content/news/ko/2026-03-01-recruiting.md` 를 만듭니다.

```markdown
---
title: Recruiting graduate students for Fall 2026
date: 2026-03-01
status: draft
---
본문…
```

파일이 하나라도 있으면 소식 메뉴가 자동으로 나타나고, 홈에 최근 3건이 보입니다.

### 3.4 연구 분야 글·그림 고치기

연구(Research)는 한 페이지입니다. 분야마다 요약 글과 그림 한 장이 나옵니다(분야별 상세 페이지는 없습니다).

- `src/content/research/en/<slug>.md` 와 `ko/<slug>.md` 를 함께 고칩니다.
- **요약 글**: 파일 아래쪽 본문에 문단 1~2개로 씁니다. 소제목(`##`)은 쓰지 않습니다. 연구실 성과나 숫자는 논문 등 근거가 있는 것만 적고, 근거를 `source` 에 적어 둡니다.
- **한 줄 요약**(`summary`, 140자 이내)은 홈 화면의 연구 목록에 나옵니다. `cover` 는 홈 연구 목록의 작은 그림입니다.
- **그림**: frontmatter의 `figures:` 에 `src`, `alt`, `caption`, `credit`, `license` 를 **모두** 적습니다. `license` 는 `own`(연구실 제작), `cc-by`, `permission`(허가 받음), `oa`(오픈액세스) 중 하나입니다. 출처가 없는 그림은 쓰지 않습니다.
- **논문 그림을 쓸 때**: 논문 페이지에 "CC BY" 라이선스가 적혀 있는 오픈액세스 논문의 그림만 쓸 수 있습니다. 우리 연구실 논문이어도 구독 논문의 그림은 출판사 허가 없이 올리면 안 됩니다. 그림은 자르거나 고치지 말고, `credit` 에 `저자 et al., 저널 연도, Fig. 번호`, `license: cc-by`, `license_url`(예: `https://creativecommons.org/licenses/by/4.0/`), `doi`(예: `10.1038/srep18189`)를 적습니다. 그러면 그림 아래에 출처와 라이선스가 링크로 표시됩니다.
- 그림 규격: 폭 1600px 이하 WebP(원본 비율 그대로). 파일명은 `research-<slug>-02.webp` 처럼 번호를 붙여 `src/assets/research/` 에 넣습니다.
- 잘 모르겠으면 "lipidomics 분야 그림을 ○○ 논문 Fig. 2로 바꿔줘"라고 요청하면 라이선스를 확인하고 바꿔 줍니다.

### 3.5 지원 안내(Join Us) 수정

`src/content/pages/en/join.md`, `ko/join.md`. 날짜가 들어가는 공고는 여기 말고 소식(3.3)에 올립니다. 교수님 확인이 끝나면 `status: final` 로 바꿉니다.

### 3.6 배경 그림·부드러운 스크롤 바꾸기

설정 파일은 **`src/data/background.yml` 하나**입니다. 파일 맨 위의 한국어 주석에 쓸 수 있는 항목이 모두 적혀 있습니다.

- **내 그림 넣기**: ① 그림 파일을 `src/assets/backdrops/` 폴더에 넣습니다(svg·png·jpg·webp, 가로 2500px·1.5MB 이하). ② `background.yml` 의 `pictures:` 아래에 `- file: 파일이름` 으로 시작하는 덩어리를 하나 더합니다. `credit`(출처)과 `license`(`own`·`cc-by`·`permission`·`oa`)는 **반드시** 적습니다(3.4 와 같은 규칙). ③ `npm run check` 로 오타를 확인합니다.
- **그림 종류**: `float`(기본) 은 페이지 위에 떠 있는 그림으로, 화면에 들어오면 서서히 나타나고 스크롤을 살짝 늦게 따라옵니다. `fixed` 는 화면 전체에 깔리는 배경으로, 스크롤 위치(%)에 따라 서로 스며들며 바뀝니다.
- **위치 잡기**: `near: research` 처럼 구역 이름(홈에서는 `about`·`research`·`news`·`people`)을 적고 `at: top|middle|bottom` 으로 구역의 위·가운데·아래 경계에 걸칩니다. `near` 를 생략하면 위에서부터 자동으로 번갈아 놓입니다. 쓸 수 있는 항목: `side`, `offset`, `size`, `rotate`, `flip`, `parallax`, `fade`, `blend`, `opacity`, `pages`.
- **사진이 네모로 튀어 보일 때**: `fade: 30`(가장자리를 둥글게 흐리게), 흰 배경 사진이면 `blend: multiply`, 그리고 `opacity: 0.2` 안팎으로 옅게 합니다.
- **글자가 읽기 어려울 때**: `opacity` 를 낮추거나 `offset` 을 음수로 해서 그림을 화면 가장자리 쪽으로 보냅니다.
- **끄기**: 그림 전체는 `enabled: false`, 부드러운 스크롤만은 `smooth_scroll.enabled: false`. 접근성 설정(운영체제의 "동작 줄이기")을 켠 방문자에게는 자동으로 꺼집니다.
- 저장소가 Public 이므로 **저작권이 확인된 그림만** 씁니다. 사진 속 사람은 동의를 받은 경우에만(3.2).

### 3.7 개인정보 처리 안내(/privacy) 고치기

- 글은 `src/content/pages/en/privacy.md`(영어)와 `src/content/pages/ko/privacy.md`(한국어)입니다. 둘 다 같은 순서로 고칩니다. 이 페이지는 헤더 메뉴에는 없고 **푸터 링크**로만 들어갑니다.
- 보유 기간, 개인정보 보호책임자, 시행일처럼 아직 `[TODO: …]` 로 남아 있는 곳은 교수님 확인 후 실제 내용으로 바꾸고, 다 채워지면 맨 위의 `status: draft` 를 `final` 로 바꿉니다.
- 본문의 `{{site.contact.email}}` 은 빌드할 때 `src/data/site.yml` 의 대표 이메일로 자동으로 바뀝니다(이메일이 바뀌어도 이 글은 고칠 필요가 없습니다).

## 4. `[TODO]`와 `status`

- 본문이나 설정에 `[TODO: …]` 가 있으면 "아직 확인되지 않은 정보"라는 뜻입니다. 사이트에는 노란 표식으로 보입니다. 공개 전에 모두 없어야 합니다.
- 각 파일의 `status` 는 `draft`(초안) → `review`(검토 중) → `final`(확정) 순서입니다. 교수님 확인 후 `final`.
- 사이트 상단의 "Draft — content under review" 띠는 공개할 때 끕니다: `.github/workflows/deploy.yml` 에서 `PUBLIC_DRAFT_BANNER: "false"`. 띠가 켜진 동안은 검색엔진 차단(robots.txt `Disallow: /`, `noindex` 메타)도 같이 걸려 있고, 띠를 끄면 함께 풀립니다. 끈 뒤 배포된 페이지 소스에 `noindex` 가 없는지 확인합니다.

## 5. 로컬에서 미리 보기 (선택)

Node.js LTS를 설치한 뒤 저장소 폴더에서:

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:4321` 을 엽니다. 저장하면 바로 반영됩니다.

점검 명령:

```bash
npm run check        # 누락된 번역, 그림 출처, 동의 여부, 깨진 링크, [TODO] 개수
npm run pubs:check   # 논문 파일 오류 (DOI 중복, 필수 항목 누락, keywords 오타)
npm run todo         # [TODO] 위치 목록
```

## 6. Claude Code로 고치기

저장소 폴더에서 Claude Code를 열고 자연어로 요청하면 됩니다. 예:

- `새 논문 DOI 10.xxxx/yyyy 추가하고 lipidomics 태그 달아줘`
- `멤버 추가: 홍길동, 석사과정, 2026-03 입학, 연구 주제 …`
- `inbox 처리해줘` (원자료를 `inbox/` 폴더에 넣은 뒤)
- `한국어 번역 동기화해줘`
- `공개 전 점검해줘`

## 7. 문제가 생겼을 때 되돌리기

1. 저장소 → **Commits**(시계 아이콘) 또는 파일의 **History** 를 엽니다.
2. 문제를 만든 커밋을 열고 오른쪽 위 **…** → **Revert** 를 누릅니다.
3. 만들어진 Pull request를 **Merge** 하면 이전 상태로 돌아갑니다.
4. 배포가 실패하면(Actions 에 빨간 X) 저장소 상단 **Actions** 탭 → 실패한 실행 → 왼쪽의 **check** 잡을 눌러 로그를 봅니다. 가장 흔한 원인은 논문 파일(`data/publications.bib`)의 **DOI 중복**이나 **잘못된 `keywords`**(허용된 분야 이름이 아닌 것)입니다. 그다음은 Markdown 맨 위의 `---` 사이(frontmatter) 오타, 콜론 뒤 공백 누락, 그림 경로 오타입니다. 로그에서 `✗` 가 붙은 줄이 고칠 곳입니다. 검사가 실패하면 사이트는 바뀌지 않고 이전 상태로 남아 있으니, 고쳐서 다시 올리면 됩니다.

## 8. 하지 말아야 할 것

- 멤버·졸업생 정보를 본인 동의 없이 올리기
- 제조사 설명문, 다른 사이트 이미지, 출처 없는 논문 그림 복사 (배경 그림도 마찬가지 — 3.6)
- 모집 조건·약력·수상 내용을 확인 없이 적기 → 모르면 `[TODO]`
- `git push --force`, 히스토리 재작성, 비밀키 커밋
