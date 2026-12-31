# FSB Lab 홈페이지 — Claude Code 프로젝트 지침

> 작성 2026-11-25 (rev. 1) · 근거: 사용자–Claude 대화(2026-11-24~25), 기존 사이트 조사(2026-11-24)

이 파일은 Claude Code가 따르는 **명세서이자 작업 지침**임.
(1) 홈페이지 초안을 처음 만들 때, (2) 이후 계속 수정할 때 모두 이 파일을 기준으로 함.
새 폴더의 루트에 `CLAUDE.md`로 저장해서 사용.

---

## 0. 시작하기 (사람용)

사용자는 Git·웹 개발 초보자임. 설명은 쉬운 한국어로, 명령어는 복사해서 쓸 수 있게 제시.

1. 새 폴더를 만들고 이 파일을 `CLAUDE.md`로 저장.
2. 그 폴더에서 Claude Code를 실행하고 첫 요청:
   `CLAUDE.md를 읽고 §10의 Phase 0~1을 진행해줘. 모르는 정보는 지어내지 말고 [TODO]로 남겨줘.`
3. 글·사진·논문 목록 등 원자료는 `inbox/`에 넣고 `inbox 처리해줘`라고 요청.
4. 초안이 나오면 `npm run dev`로 미리보기. 이후 수정은 자연어로 요청.
   - `새 논문 DOI 10.xxxx/yyyy 추가하고 lipidomics 태그 달아줘`
   - `멤버 추가: 홍길동, 석사과정, 연구 주제 …`
   - `Join Us의 지원 절차 문구를 이렇게 바꿔줘 …`
   - `한국어 번역 동기화해줘`
   - `공개 전 점검해줘`
5. 공개(GitHub Pages)는 교수님 확인 후에 진행(R9, §10 공개 체크리스트).

---

## 1. 작업 규칙 (모든 작업에서 준수)

- **R1 기준 문서**: 작업 전 §3, §12, §13을 확인. 작업 후 §13, §14 갱신.
- **R2 사실 날조 금지**: 멤버, 논문, 수상, 연구비, 장비, 모집 조건, 날짜, 연락처를 지어내지 않음. 모르면 `[TODO: 필요한 정보]`로 표시하고 §12에 기록.
- **R3 출처·상태 표기**: 사실을 담은 콘텐츠 파일의 frontmatter에 `source`와 `status`(draft/review/final) 기록. 사용자·교수님 확인 전은 `draft`.
- **R4 문구 수준**: 분야·기술의 일반적 정의 수준은 초안으로 작성 가능. 연구실 고유 성과, 수치, 우수성 주장은 근거 자료 없이 작성 금지.
- **R5 개인정보**: 저장소는 Public이므로 커밋하는 모든 것이 변경 기록과 함께 공개됨. 멤버 정보(이름·사진·이메일·진로)는 본인 동의를 확인한 뒤에만 `src/content/members/`에 파일을 만들고 `consent: true`로 기록. 동의 전 자료는 `inbox/`에만 두고, `inbox/`는 git에서 제외(`.gitignore`). 멤버는 `consent: true`일 때만 렌더링. 개인 전화번호, 학번, 집 주소 게시 금지. 사진·이메일·진로는 본인 동의 범위 안에서만 공개.
- **R6 저작권**: 제조사 설명문, 타 사이트 이미지, 논문 그림을 복사하지 않음. 장비 설명은 자체 문장으로 작성. 그림은 `license`(own/cc-by/permission/oa)와 `credit`이 없으면 사용 금지. 논문 PDF는 오픈액세스만 호스팅하고 그 외는 DOI 링크.
- **R7 자동 수집 금지**: 기존 사이트(fsb.khu.ac.kr)는 프레임 구조이며 자동 열람이 막혀 있음. 크롤링하지 말고 사용자가 `inbox/`에 넣은 자료만 사용.
- **R8 한/영**: 영어가 원본, 국문은 같은 구조로 유지. 국문 누락 시 영어로 대체하고 `[TODO ko]` 표시. Publications는 영문 전용.
- **R9 공개 승인**: Pages 활성화, 모집 문구, 교수님 약력은 교수님 확인 후에만 `final`. 작업은 브랜치에서 하고 main 병합은 사용자 확인 후. 문의 폼 활성화(Web3Forms 키를 `site.yml` `contact.form_key`에 입력)는 교수님 확인 후(D31).
- **R10 검증**: 변경 후 `npm run build`와 `npm run check` 통과를 확인한 뒤 완료 보고. 실패하면 원인을 고치고 재실행. 통과하지 못한 채 완료를 선언하지 않음.
- **R11 콘텐츠/코드 분리**: 문구는 `src/content`, `src/i18n`, `src/data`에만 두고 컴포넌트에 하드코딩 금지.
- **R12 안전**: force push, 대량 삭제, 히스토리 재작성 금지. 저장소는 Public이라 한 번 커밋한 내용은 지워도 기록에 남음. 비밀키·토큰, 미발표 데이터, 임상 정보, 대용량 원본 파일 커밋 금지. 커밋 전 `git status`로 올라갈 파일을 확인.
- **R13 범위**: 명세 밖 기능(로그인, 댓글, 분석·추적 도구 등) 임의 추가 금지. §2~§8 명세는 사용자 승인 없이 변경 금지. 변경 시 §3에 사유 기록.
- **R14 소통**: 사용자에게 한국어로 보고. 변경 요약은 짧게, 확인이 필요한 질문은 모아서 한 번에.

---

## 2. 프로젝트 개요

- **연구실**: Functional Systems Biochemistry Lab (FSB Lab), 경희대학교 응용화학과(국제캠퍼스). 국문 연구실명 `[TODO]`.
- **PI**: 김광표(Kwang Pyo Kim) 교수 1명.
- **연구 개요**(기존 사이트 About Us 요지): 질량분석(LC-ESI-MS, MALDI-TOF 등) 기반 multi-omics(proteomics, glycomics, lipidomics, imaging)로 생명현상의 기전을 분자 수준에서 개체 수준까지 연구. 질병 진단, 치료제 개발, 바이오마커 발굴로 확장.
- **목표**: 푸터 저작권이 2013년으로 표기된 프레임 기반 구 사이트를 대체. 모바일에서 읽기 쉽고, 후배가 Markdown만 고쳐서 갱신할 수 있는 구조.
- **독자**: 1순위 대학원·인턴 지원자. 2순위 공동연구자, 논문 독자, 학과 홍보.
- **언어**: 한/영 병행. Publications는 영문만.
- **톤**: 담백하고 구체적. 과장·수식어 최소. 문장은 짧게.
- **성공 기준**: 홈에서 2클릭 이내에 Join Us 도달. 모바일 가독성. 비개발자도 유지보수 가능. 공개되는 모든 정보에 출처와 동의 확인.

---

## 3. 결정 로그

상태: **확정** = 사용자가 직접 밝힘, **제안** = Claude 제안이며 사용자 미확정.

| ID | 내용 | 상태 | 비고 |
|---|---|---|---|
| D1 | 한/영 병행 | 확정 | Publications는 영문만 |
| D2 | 주 독자는 대학원·인턴 지원자 | 확정 | |
| D3 | Faculty 별도 메뉴 유지(교수님 1분) | 확정 | 기존 사이트는 Group Member 하위 |
| D4 | About Us는 별도 메뉴 없이 Home에 간단히 표시 | 확정 | |
| D5 | Research = 목록 + 분야별 상세 6개(대표 그림, 관련 논문 그림, 분야 소개) | 확정 | 제목은 §5.3. 2026-12-31 D35 로 대체(상세 페이지 없음) |
| D6 | 기존 사이트 내용만 참고하고 거의 새로 제작 | 확정 | |
| D7 | 교수님 약력·학력·경력·연구 관심사·연락처·수상은 사용자가 보유, 나중에 삽입 | 확정 | `[TODO]` 자리 확보 |
| D8 | Publications 자동 연동, 연구 분야 태그로 Research와 연결 | 확정 | 방식(BibTeX)은 제안 |
| D9 | Join Us 페이지 신설 | 확정 | 작성 방법을 문의함 |
| D10 | Facility 메뉴 1차 포함 | 제안 | 기존 사이트에 있던 메뉴 |
| D11 | Contact 페이지 1차 포함 | 제안 | |
| D12 | News, Gallery(기존 Photo), Resources 추가 | 제안 | 빈 페이지는 메뉴에서 자동 숨김 |
| D13 | 기술: Astro 정적 사이트 + Markdown/YAML 콘텐츠 + GitHub Pages | 제안 | Claude Code 수정 용이, 무료, 디자인 자유도. 대안 §7.7 |
| D14 | 기본 언어 영어(`/`), 한국어 `/ko/` | 제안 | §12 Q2 |
| D15 | 디자인은 §8 토큰(대화 중 만든 '연구실 홈페이지 데모' 시안 기반) | 제안 | |
| D16 | 무료 운영: Organization `Functional-Systems-Biochemistry-lab`의 저장소 `functional-systems-biochemistry-lab.github.io`(Public) → `https://functional-systems-biochemistry-lab.github.io`, base `/` | 확정 | 사용자 결정(2026-11-25). 학교 도메인은 학과 확인 후(Q10) |
| D17 | Alumni는 동의한 사람만 공개 | 제안 | |
| D18 | Astro 7.4 + `@astrojs/markdown-remark`(unified) 사용 | 제안 | Astro 7 기본 Markdown 처리기(Sätteri)는 remark 플러그인을 못 씀. `[TODO]` 표식·내부 링크 언어 접두어 플러그인 때문에 unified 파이프라인 선택 (2026-11-25) |
| D19 | 페이지는 `src/pages/index.astro` + `src/pages/[...path].astro` 2개 파일과 `src/lib/routes.ts` 라우트 표로 생성 | 제안 | 기본 언어 변경은 `src/i18n/config.ts` 한 곳(Q2 대응). 뷰는 `src/views/` |
| D20 | BibTeX 파서 `@retorquere/bibtex-parser`(WASM, 2026-11 갱신, ISC) | 제안 | LaTeX 악센트 → 유니코드 변환 포함. 문제 시 §7.3 대안(JSON 변환) |
| D21 | 폰트는 npm 패키지로 자체 호스팅(`@fontsource-variable/manrope`, `@fontsource/ibm-plex-mono`, `pretendard`) | 제안 | 빌드 시 네트워크 불필요 |
| D22 | Research 그림은 frontmatter `workflow`(접근 방법 1장) + `figures`(대표 결과)로 분리. 본문은 `## 배경 / 접근 방법 / 대표 결과` 순서의 h2로 나눠 렌더 | 제안 | §5.3 템플릿 구현 방식 |
| D23 | 플레이스홀더 그림(자체 제작 SVG, `license: own`)은 "Illustration only" 캡션과 함께 표시. 실제 그림이 오면 교체 | 제안 | Q7, Q14 |
| D24 | 색상 기조를 랩미팅 PPT(`1_랩미팅_양식.pptx`) 색으로 변경: 로열블루·금색·네이비. D15의 시안 색(청록·앰버)을 대체 | 확정 | 사용자 요청(2026-11-25). 값은 §8 |
| D25 | Draft 띠(`PUBLIC_DRAFT_BANNER`)가 켜진 동안 robots.txt는 `Disallow: /`, 모든 페이지에 `<meta name="robots" content="noindex">`. 띠를 끄면 같은 변수로 함께 해제 | 확정 | 사용자 요청(2026-11-25). 공개 전 검색 노출 방지. 구현 `src/lib/draft.ts` |
| D26 | 배경 그림 + 부드러운 스크롤: 설정은 `src/data/background.yml` 한 파일, 그림은 `src/assets/backdrops/`. 그림은 `float`(떠 있는 그림: `near` 구역 또는 자동 배치, 패럴랙스, 나타나기)과 `fixed`(전체 배경, 스크롤 %에 따라 스며듦) 두 종류. 마우스 휠은 Lenis(`lenis`, MIT, 번들 자체 호스팅)로 부드럽게, 터치·키보드는 기본 동작. `prefers-reduced-motion` 이면 패럴랙스·나타나기·부드러운 스크롤 모두 끔 | 확정 | 사용자 요청(2026-11-25, 참고: leejoosang.wixsite.com/ngml). §8 '장식 최소'의 예외 — 글자 가독성·R6(credit·license)·`npm run check` 검증 필수. 구현 `src/lib/background.ts`, `src/components/Backdrops.astro` |
| D27 | Contact 지도: 구글 지도 퍼가기 iframe(`site.yml` `contact.map_embed_url`, `https://www.google.com/maps/embed`로 시작하는 주소만 통과)만 허용, 그 외 외부 iframe 금지. 퍼가기 주소가 없으면 지도 이미지(`map_image` + `map_credit`)로 대체. 외부 지도 링크 버튼은 `map_links`(여러 개) 또는 `map_url` | 확정 | 사용자 요청(2026-11-25, `inbox/fsb-contact-map-image.patch`). §5.8·§8 금지 목록 수정. 지도 iframe은 Google 서버에서 불러오므로 §7.6(외부 스크립트·쿠키 미사용)의 예외 — 캡션 `contact.map_embed_note`로 표기. 구현 `src/views/ContactView.astro` |
| D28 | 디자인 정리 — 장식을 걷어낸 담백한 학술 사이트, 템플릿으로 찍어낸 느낌 배제. ① 배경은 흰색·차가운 회색만(베이지·크림 등 따뜻한 톤 금지) ② 보이는 그라디언트 전부 금지(보라 계열 포함; Backdrops 그림 가장자리 mask용 radial-gradient만 예외) ③ 모서리 `--radius`·`--radius-sm` 2px, 알약형(999px)·원형(50%) 금지, 인물 사진은 정사각 ④ 카드(테두리+흰 배경 `.card`) 제거 — Research는 번호 행 목록(큰 번호·제목, 한 줄 요약, 이미지 옆, 위아래 1px), Members·Facility·News는 사진·글·구분선만 ⑤ 배지·태그 최소화 — 논문 분야 `.tag`는 밑줄 평문 링크, 분야 필터 `.chip`은 밑줄 탭, Draft 띠는 유지 ⑥ 장식 아이콘·이모지 금지(모바일 메뉴 버튼 등 기능용만) ⑦ box-shadow 전부 제거, 헤더 메뉴는 1px 테두리, hover는 밑줄·색 변화만 ⑧ 홈 섹션 리듬 — 교차 배경 띠(`section--alt`) 제거, 섹션마다 간격(96/40/120px)·열 비율(4:8, 전폭, 5:7)·제목 위치(왼쪽 열/위)를 다르게, Hero는 왼쪽 정렬 큰 제목 + 이미지 비대칭(12열 중 글 1~8열, 그림 4~12열) | 확정 | 사용자 요청(2026-11-26). 유지: 색 토큰(D24), WCAG AA, 포커스 outline 3px, 터치 44px, `prefers-reduced-motion`, 한/영, 400px 이하 1열, 섹션 불투명 배경 금지(배경 그림 D26이 비치게; Join Us 다크 밴드는 §5.1 명세대로, 헤더·푸터는 가독성 때문에 유지). 고정 배경 `wash-blue.svg`·`wash-gold.svg`는 radial 그라디언트였으므로 옅은 차가운 단색으로 교체(`background.yml`은 그대로). 구현: `tokens.css`, `global.css`, `Hero`·`ResearchCard`·`MemberCard`·`FacilityCard`·`PubList`·`Header`·`Figure`, `HomeView` 등 |
| D29 | Publications 개편: 논문 항목을 블록형 3줄(① 제목 ② 저자, 구성원 굵게 ③ 저널·연도;권(호):쪽·IF·DOI/PubMed/PDF·분야 링크)로. 목록 페이지는 연도별 \| 저널별 보기 전환(`groupByJournal`, `?view=journal`), 분야 필터(`?area=`), 10편씩 페이지네이션(`?page=`, `PUBS_PER_PAGE`)이 함께 동작하고, 바꾸면 1페이지로. 모두 클라이언트 JS 이며 JS 없으면 연도별 전체 목록. DOI 링크 앞 작은 인라인 SVG 아이콘 허용(§8 금지의 예외). Faculty 학력·경력과 구성원 연구 주제에 `**…**` 굵게 지원(bold만, 이스케이프 후 치환) | 확정 | 사용자 요청(2026-11-26). 연도별·저널별 두 보기를 모두 서버에서 그리고 스크립트가 하나만 보여 줌(저널별 항목에는 id 없음). 구현 `PubList.astro`, `PubItem.astro`, `src/lib/publications.ts`, `src/lib/inline.ts`, `TodoText.astro` |
| D30 | 저자 접기: 저자가 `AUTHOR_FOLD_LIMIT`(= 10)명을 넘는 논문은 앞 3명 · 숨은 구간의 연구실 구성원(굵게) · … · 마지막 저자만 보이고 "+N more"(`aria-expanded`) 버튼으로 전체를 펼침("Show less"로 다시 접음). 순서는 그대로, 구성원이 앞 3명·마지막에 있으면 중복 표시 없음. 서버는 전체 저자를 그리고 접기는 클라이언트 JS 가 적용 | 확정 | 사용자 요청(2026-11-26). 기준 수는 `src/lib/publications.ts` 한 곳. 분야 필터·보기 전환·페이지네이션·Research 상세 목록 모두 적용. i18n `publications.more_authors`·`show_less`. 구현 `PubList.astro` 스크립트, `PubItem.astro`(`.pub__author[data-member]`) |
| D31 | Contact 문의 폼: Web3Forms(무료, 월 250건)로 전송. `site.yml` `contact.form_key`(access key)가 실제 값일 때만 폼을 그리고, `[TODO…]`·빈 값이면 연락처만 표시. 받는 이메일 주소는 Web3Forms 쪽에만 보관(코드·site.yml·CLAUDE.md에 쓰지 않음). 필드 `first_name`·`last_name`·`email`(필수)·`subject`·`message`(필수) + 개인정보 동의 체크(필수) + 숨김 `botcheck`. 클라이언트 JS가 JSON POST(제목 앞 "[FSB Lab] ", 비면 "(제목 없음)"), 보내는 동안 버튼 잠금, 성공 시 폼 초기화, 결과는 `role="status"` 한 줄. JS 없으면 기본 form POST | 확정 | 사용자 요청(2026-11-26). 폼 활성화(키 입력)는 교수님 확인 후(R9). 외부 전송이므로 §7.6의 예외 — 폼 아래 안내문(수집 항목·목적·외부 서비스; 보유 기간은 Q16)에 명시. 디자인은 D28 톤(라벨 위, 밑줄 입력, 직사각 버튼). 구현 `src/views/ContactView.astro`, i18n `contact.form_*` |
| D32 | 개인정보 처리 안내 페이지 `/privacy`(한/영): 문의 폼이 이름·이메일을 받으므로 신설. 구성 ① 수집 항목 ② 이용 목적 ③ 보유·이용 기간 ④ 외부 폼 서비스(Web3Forms) 경유 ⑤ 열람·정정·삭제 요청(대표 이메일) ⑥ 쿠키·방문 통계 ⑦ 시행일. 헤더 메뉴에는 넣지 않고 푸터 링크(`site.yml` `nav.footer`, i18n `nav.privacy`)만. 본문은 `pages/{en,ko}/privacy.md`(prose, 박스 없음). 문의 폼의 동의 문구·안내문에서 링크 | 확정 | 사용자 요청(2026-11-26). 미확정(보유 기간·책임자·시행일·국외 이전 고지 여부)은 `[TODO]`(Q17). ⑥은 코드 점검 결과(`src`·`public`에 cookie·localStorage·sessionStorage·분석 스크립트·외부 스크립트 없음) 기준 — 단 Contact 의 구글 지도 iframe(D27)은 Google 서버에서 불러오므로 Google 이 쿠키를 설정할 수 있다고 함께 적음. Markdown 에서 `site.yml` 값을 쓰는 표식 `{{site.contact.email}}`(remark 플러그인 `src/lib/remark-site-vars.mjs`, TODO 값이면 `[TODO: site.yml …]` 표식) 도입. 구현 `src/views/PrivacyView.astro`, `routes.ts` `privacy` |
| D33 | Home 구성: 참고 이미지(다른 연구실 데모 홈)의 섹션 구성 채택, 스타일은 B 규칙(D28) 유지. 순서 Hero → About → Research(번호 행 + 키워드 한 줄) → News(4:8) → Selected papers(`selected` 최신 `HOME_SELECTED_MAX`=5편, PubList 읽기 전용, 5:7) → People(제목 위 전폭, PI 가로 카드 + 현재 구성원 최대 4명 + 전체 보기) → Join Us 밴드(왼쪽 글, 오른쪽 모집 구분 2줄 + 금색 버튼) → Contact 요약(연락처 5 : 지도 7, `ContactInfo.astro` 공용, 문의하기 링크). 섹션 불투명 배경 없음(밴드만 예외), 860px 이하 1열 | 확정 | 사용자 요청(2026-11-26). 모집 구분의 한 줄 설명은 Q5 확정 전이라 `[TODO]`. Contact 블록은 `ContactInfo.astro`로 빼서 Contact 페이지와 공용(페이지 보이는 내용 동일 확인). 구현 `HomeView.astro`, `JoinBand.astro`(`items`), `ResearchCard.astro`(`showTags`), `src/lib/publications.ts`(`HOME_SELECTED_MAX`, `sortByYearIf`), i18n `home.pubs_label/people_all/join_grad/join_intern/join_todo/contact_link` |
| D34 | 졸업생 반영: 사용자 제공 엑셀(`inbox/members/alumni.xlsx`)로 `role: alumni` 44명 파일 생성. ① 파일명 `Surname-given`(성 + 이름 붙여 쓰기, 예 `Park-jungok`), `id` 는 파일명과 같아야 함(`check.mjs`) ② `left` 는 연도(`2019`) 또는 연월(`2019-02`) 허용 — 연도만 아는 자료에서 월을 지어내지 않기 위함, 숫자로 적어도 문자열로 받음(`src/content.config.ts`) ③ `programs` 는 연구실에서 한 과정을 시간순으로 모두 적은 목록(예 `[ms, phd]`; 값은 `ms` 석사·`phd` 박사·`postdoc` 박사후연구원·`research_professor` 연구교수). 최종 학위 한 줄이던 `degree` 를 대체함(2026-12-18). 엑셀·옛 사이트 학력 줄에서 학사(B.S.)와, 연구실이 있던 학교·학과(건국대 분자생명공학과, 경희대 응용화학과) 밖에서 한 과정(예: 오사카대 석·박사)은 뺌. 연구교수는 `programs: [research_professor]`·`left: null` ④ `current_position` 은 엑셀의 현재 소속 그대로 ⑤ `aliases` 는 논문(bib) 저자 표기와 대조해 만듦(2026-12-16): 이름 전체 별칭(`Park, Jung Ok`)은 모두 넣고, 이니셜 별칭(`Kang JW`)은 bib 에 이니셜 표기가 있고 같은 이니셜의 다른 사람이 없고 재학 기간 안일 때만, 로마자만 다른 이름(`Lee, Jeong Hwa`)은 논문 3편 이상이 재학 기간 안에 나오고 다른 구성원과 함께 나올 때만 넣음(동명이인 오표시 방지) ⑥ 사진은 옛 사이트 졸업생 페이지에 공개돼 있던 사진을 정사각 WebP(최대 640px)로 변환해 `src/assets/members/<id>.webp` 에 두고 `photo` 로 연결(사용자 요청 2026-12-16), 옛 사이트에 사진이 없는 1명은 이니셜 칸 ⑦ 현재 구성원(박사후연구원 오재원)은 졸업생에서 제외 | 제안 | 사용자 요청(2026-12-16). `consent: true` 는 "옛 사이트에 공개돼 있던 정보 기반이라 게시 가능"이라는 사용자 확인에 따름(각 파일 `source` 에 기록). 2024년 이후 졸업생의 현재 소속은 옛 사이트에 없던 정보. 졸업생 카드는 현재 구성원과 같은 `MemberCard`(사진 칸 있는 형태)를 쓰고, 구역이 길어지는 것은 사용자가 감수하기로 함(2026-12-16). 카드에는 "Alumni" 라벨을 두지 않고 3행에 과정+졸업 연도(`M.S. · Ph.D. 2019`, 국문 `석사 · 박사 2019`), 4행에 현재 소속을 표시(사용자 요청 2026-12-18). 구현 `src/content/members/*.md`, `src/content.config.ts` |
| D35 | Research 를 한 페이지로: 분야별 상세 페이지(`/research/<slug>` ×6)를 없애고 Research 페이지에 분야마다 요약 글과 그림만 둠(D5 대체). ① 그림은 논문 목록에 있는 연구실 논문의 그림을 쓰되, R6 에 따라 재사용이 허용된 라이선스(CC BY)인 논문만 — 캡션에 출처(DOI 링크)와 라이선스(주소 링크) 표시, 자르지 않고 폭 1600px WebP 로만 변환 ② 재사용 가능한 논문이 없는 분야(질산화 단백질)는 자체 모식도 + `[TODO]`(출판사 허가 필요, Q7) ③ 요약 글은 콘텐츠 파일 본문(문단 1~2개: 분야 설명 + 그림 논문의 예시 한 문장), 한 줄 `summary` 와 `cover` 는 홈 연구 행에 계속 사용 ④ 분야는 `/research#<slug>` 로 연결(홈 연구 행, 논문 목록의 분야 링크), 분야마다 관련 논문 목록(`/publications?area=<slug>`)으로 가는 링크 한 줄 ⑤ 그림을 누르면 큰 그림을 새 탭으로 엶 ⑥ 배경 그림 `dots-wave.svg` 는 요약 글과 겹쳐 Research 페이지에서만 뺌(D26 ①) | 확정 | 사용자 요청(2026-12-31). 한 페이지 구조와 "논문 그림 사용"은 사용자 결정, 분야별 그림 선정과 요약 글은 Claude 초안이라 교수님 확인 전 draft(§5.3 표). 구현 `ResearchIndexView.astro`, `ResearchArea.astro`, `Figure.astro`(`doi`·`license_url`·`zoom`), `routes.ts`, `content.config.ts`, `src/content/research/*`, `src/assets/research/*-02.webp` |

---

## 4. 사이트 구조

| 메뉴(영/국) | 경로 | Phase | 언어 | 비고 |
|---|---|---|---|---|
| Home / 홈 | `/` | 1 | 한/영 | About 요약 포함 |
| Faculty / 교수 | `/faculty` | 1 | 한/영 | |
| Research / 연구 | `/research` | 1 | 한/영 | 한 페이지에 6개 분야, 상세 페이지 없음(D35). 분야는 `/research#<slug>` |
| Facility / 연구 장비 | `/facility` | 1 | 한/영 | D10 |
| Publications / 논문 | `/publications` | 1 | 영문 목록 | 한국어 경로는 UI만 국문 |
| Members / 구성원 | `/members` | 1 | 한/영 | Current(Graduate, Undergraduate) + Alumni |
| Join Us / 지원 안내 | `/join` | 1 | 한/영 | 헤더 버튼으로 강조 |
| Contact / 연락처 | `/contact` | 1 | 한/영 | |
| Privacy / 개인정보 처리 안내 | `/privacy` | 1 | 한/영 | 푸터 링크만(D32). 문의 폼 안내문·동의 문구에서 링크 |
| News / 소식 | `/news` | 2 | 한/영 | Home에는 최근 3건 |
| Gallery / 사진 | `/gallery` | 2 | 캡션만 한/영 | 행사별 앨범 |
| Resources / 자료 | `/resources` | 3 | 영문 | 프로토콜, 코드, 데이터 링크 |

- 헤더: Home, Faculty, Research, Facility, Publications, Members, Contact + **[Join Us] 버튼** + 언어 토글(EN | KO).
- 메뉴가 8개를 넘으면 News, Gallery, Resources는 푸터로 이동.
- 항목이 0개인 페이지·섹션(News, Gallery 등)은 메뉴와 Home에서 자동 숨김. 라우트와 컴포넌트는 Phase 1에서 구현.

---

## 5. 페이지별 명세

### 5.1 Home (위에서 아래 순서, D33)

Hero → About → Research → News → Selected papers(최신 5편) → People → Join Us 밴드(구분별 설명은 Q5 확정 후) → Contact 요약

1. **Hero**: 연구실명, 한 줄 소개(2문장 이하), 버튼 [Join Us] [Publications], 대표 이미지(연구실 사진 또는 자체 그림. 없으면 질량 스펙트럼 SVG + "Illustration only" 캡션).
2. **About** (3~4문장): 무엇을 하는지, 어떤 방식인지, 누구와 일하는지. 연구 철학·문화처럼 길어지는 내용은 Join Us로.
3. **Research 하이라이트**: 번호 행 6개(연구 키워드 한 줄 + 제목 + 한 줄 요약 + 대표 이미지) → Research 페이지의 해당 분야(`/research#<slug>`)로 링크(D35). 제목 위·전폭.
4. **News**: 최근 3건(없으면 숨김). 왼쪽 라벨·제목·전체 보기, 오른쪽 목록(4:8).
5. **Selected papers**(`id="pubs"`): `keywords`의 `selected` 중 최신 5편(`HOME_SELECTED_MAX`, 연도↓·IF↓). PubList 읽기 전용(연도 소제목·멤버 굵게·저자 접기). 아래에 논문 전체 보기 + PubMed·Google Scholar(Faculty `links`가 실제 값일 때). 0편이면 숨김. 5:7.
6. **People**: 제목 위 전폭 → PI 가로 카드 → 현재 구성원 최대 4명 한 행(사진 자리·분야 bold) → 구성원 전체 보기. 현재 구성원 0명이면 PI와 링크만(빈 안내 문구 없음).
7. **Join Us 밴드**(`--brand`): 왼쪽 제목·문장, 오른쪽 모집 구분 2줄(대학원생(석사·박사), 학부 인턴 — 굵은 흰 글씨 + 한 줄 설명 `[TODO: 지원 시기·요건 (Q5)]`, 흰 반투명 1px 구분선) + 금색 버튼.
8. **Contact 요약**(`id="contact"`): 소속·주소·이메일·전화(5) + 지도(7), 아래 문의하기 링크. `ContactInfo.astro`를 Contact 페이지와 공용. 문의 폼은 Home에 두지 않음.

초안 문구(기존 사이트 About Us의 요지를 다시 쓴 것. 교수님 확인 전까지 `draft`):

- 한 줄 소개 EN: `Mass spectrometry–based systems biochemistry for disease research.`
- 한 줄 소개 KO: `질량분석 기반 시스템 생화학으로 질병을 연구합니다.`
- About EN: `We study how biological systems work, from molecules to whole organisms, using mass spectrometry–based multi-omics: proteomics, glycomics, lipidomics, and imaging. We apply these methods to disease diagnosis, biomarker discovery, and drug development. If you are interested in our research, please get in touch or visit the lab.`
- About KO: `저희 연구실은 질량분석 기반 multi-omics(프로테오믹스, 글라이코믹스, 지질체학, 이미징)로 생명현상의 기전을 분자 수준에서 개체 수준까지 연구합니다. 이를 질병 진단, 치료제 개발, 바이오마커 발굴로 확장하고 있습니다. 연구에 관심이 있으신 분은 언제든 연락하거나 방문해 주세요.`

### 5.2 Faculty

- 사진, 이름(국/영), 소속·직위, 연락처(기관 이메일 `[TODO]`).
- 학력, 경력(연도 역순 타임라인), 연구 관심사, 수상·활동, 대표 논문(선택, Publications의 `selected`), 외부 링크(Google Scholar, ORCID, PubMed `[TODO]`).
- 자료 출처: 사용자 보유 자료(D7) → `inbox/faculty/`. 기존 사이트 Professor 페이지에 학력·경력이 있으나 참고만 하고 사용자가 준 최신본으로 대체.
- 대표 논문: `keywords`의 `selected`, 교수님 저자 논문 중 JCR 2025 IF 상위 8편(합의문·데이터베이스 제외, 동률은 최신 우선, 2026-11-26 사용자 요청), 2열 표시(`src/components/SelectedPubs.astro`, 640px 이하 1열). 항목은 글자만: 저널+연도(큰 글씨, 연도 `--accent`) → 저자 줄(제1저자 + 교수님 굵게 + et al.; 교수님이 제1저자면 제1·제2저자 + et al.; 3명 이하면 전부. 교수님 판별은 `site.yml` `pi_id` 멤버의 `aliases`) → 제목(전체가 링크: DOI > PubMed > url, `sanitizeTitle`). IF·분야 태그·PubMed·PDF 는 표시하지 않음. 정렬 연도 내림차순, 같은 연도는 IF 내림차순. Publications 의 `PubList`와는 별개.

### 5.3 Research

한 페이지(`/research`)에 6개 분야를 아래 순서와 제목 그대로 표시(사용자 제공). 분야별 상세 페이지는 없음(D35, 2026-12-31).

| 순서 | slug | 국문 제목 | 영문 제목 |
|---|---|---|---|
| 1 | `biomarker-discovery` | 정량분석을 통한 질병 특이 바이오마커 발굴 | Development of disease specific biomarkers by quantitative analysis |
| 2 | `imaging-ms` | MALDI-TOF 질량분석기를 이용한 이미징 질량분석 기술 | Imaging mass spectrometry (IMS) using MALDI-TOF-MS |
| 3 | `lipidomics` | 질량분석기를 이용한 지질 분석 | Lipidomics using mass spectrometry |
| 4 | `ptm` | 다양한 단백질의 번역 후 변형 분석 | Analysis of post-translational modifications (PTMs) |
| 5 | `nitroproteomics` | 질량분석기를 이용한 질산화 단백질 분석 | Nitroproteomics using mass spectrometry |
| 6 | `systems-biology` | 시스템 생물학 | Systems biology |

**분야 항목 구성** (순서 고정, `src/components/ResearchArea.astro`):

1. 번호 + 제목(국/영)
2. 요약 글(문단 1~2개): 이 분야가 무엇이고 연구실이 어떻게 접근하는지 + 그림 논문의 예시 한 문장
3. 관련 논문 목록으로 가는 링크 한 줄(`/publications?area=<slug>`, 편수 표시)
4. 그림 1장(필요하면 2장) + 캡션(`credit`, `license` 필수. 논문 그림은 `doi`·`license_url` 도) — 그림을 누르면 큰 그림이 새 탭으로 열림

레이아웃: 글 5 : 그림 7(860px 이하에서는 글 → 그림 순서로 1열), 항목 사이는 1px 구분선. 각 항목에 `id=<slug>` — 홈의 연구 행과 논문 목록의 분야 링크가 `/research#<slug>` 로 연결.

**규칙**
- 그림은 논문 목록(`data/publications.bib`)에 있는 연구실 논문의 그림을 우선 사용(사용자 요청 2026-12-31). R6 에 따라 재사용이 허용된 라이선스(CC BY)인 논문만 씀. 구독 논문과, CC 표시 없이 무료 공개만 된 논문은 저자여도 출판사 허가 전에는 쓰지 않음.
- 라이선스는 논문 페이지의 라이선스 문구나 PMC 전문의 `<license>` 로 확인. 캡션에 출처(저자·저널·연도·그림 번호 → DOI 링크)와 라이선스(이름·버전 → 라이선스 주소 링크)를 표시.
- 그림은 자르거나 고치지 않고 크기·형식만 바꿈(폭 1600px 이하 WebP, 원본 비율). 파일명 `research-<slug>-NN.webp`(`-01.svg` 는 홈 연구 행에 쓰는 자체 모식도 `cover`). 대체 텍스트(국/영) 필수.
- 재사용 가능한 논문이 없는 분야는 자체 모식도(`license: own`, "Illustration only")를 쓰고 `[TODO]` 로 표시(Q7).
- 요약 글의 연구실 성과·수치는 근거가 있는 것만(R4): 기존 사이트 덤프의 연구 소개(§11)와 해당 논문 초록. 각 파일 `source` 에 근거 기록, 교수님 확인 전 `draft`.
- 한 줄 `summary`(140자 이내)는 홈의 연구 행에 씀.

현재 그림(2026-12-31 선정, 교수님 확인 전):

| 분야 | 그림 | 라이선스 |
|---|---|---|
| `biomarker-discovery` | Lim et al., Mol Cell Proteomics 2024, Fig. 1 (doi:10.1016/j.mcpro.2024.100826) | CC BY 4.0 |
| `imaging-ms` | Park et al., PLoS One 2014, Fig. 3 (doi:10.1371/journal.pone.0103955) | CC BY 4.0 |
| `lipidomics` | Jung et al., Sci Rep 2020, Fig. 3 (doi:10.1038/s41598-020-62823-0) | CC BY 4.0 |
| `ptm` | Park et al., Sci Rep 2015, Fig. 1 (doi:10.1038/srep18189) | CC BY 4.0 |
| `nitroproteomics` | 자체 모식도(placeholder). 이 분야 논문 5편은 모두 재사용 라이선스가 없음 | own |
| `systems-biology` | Jang et al., Mol Psychiatry 2022, Fig. 6 (doi:10.1038/s41380-022-01822-1) | CC BY 4.0 |

### 5.4 Facility

- 카드 필드: 장비명, 제조사, 모델, 용도 1~2문장(자체 문장), 사진(자체 촬영 또는 사용 허가).
- 기존 사이트에서 확인한 항목(일부): Thermo Scientific Q Exactive Hybrid Quadrupole-Orbitrap MS, Agilent 6490 Triple Quadrupole LC/MS (iFunnel), Thermo Scientific EASY-nLC 1000. 목록 하단에 추가 항목이 더 있으나 미확인.
- 현재 보유·운용 장비는 사용자 확인 후 확정. 구형·폐기 장비는 제외하고 신규 도입 장비 누락 여부를 확인(§12 Q3).
- 기존 설명문은 제조사 소개문 형태이므로 복사 금지(R6).

### 5.5 Publications (영문 전용)

- **소스**: `data/publications.bib` (Zotero 내보내기). 연도 역순 그룹.
- **항목 형식(D29)**: 블록형 3줄 — ① 제목(굵게) ② 저자(연구실 멤버 굵게) ③ 저널(`--accent`·600, 링크 아님) 연도;권(호):쪽(muted) · IF · DOI(링크 아이콘)/PubMed/PDF · 분야 링크(굵은 밑줄 평문).
- **목록 페이지 동작(D29)**: 연도별 \| 저널별 보기 전환(`?view=journal`, 저널명 알파벳순·안에서는 연도 내림차순, 제목 "저널 · IF n · 편수". 저널명은 `normalizeName` 키로 묶어 표기 차이를 무시하고 가장 많이 쓰인 표기·IF 를 보여 줌), 분야 필터(`?area=`), 10편씩 페이지네이션(`?page=`, `src/lib/publications.ts`의 `PUBS_PER_PAGE`). 필터·보기를 바꾸면 1페이지, 빈 그룹 제목 숨김. JS 없으면 연도별 전체 목록.
- **저자 접기(D30)**: 저자가 `AUTHOR_FOLD_LIMIT`(= 10, `src/lib/publications.ts` 한 곳에서 변경)명을 넘으면 앞 3명 · 숨은 구간의 연구실 구성원 · … · 마지막 저자만 보이고 "+N more / Show less" 버튼으로 펼침. 서버는 전체 저자를 그리므로 JS 없으면 전체 표시.
- **분야 연결**: BibTeX `keywords`에 Research slug(예: `lipidomics, ptm`) 기재 → 목록 페이지의 분야별 필터와 Research 페이지의 분야별 "관련 논문" 링크(편수)에 반영. 논문 항목의 분야 링크는 `/research#<slug>` 로 감(D35).
- **멤버 강조**: 멤버 파일의 `aliases`(예: `Kim KP`, `Kim, Kwang Pyo`)로 저자명 매칭.
- **링크**: DOI/PubMed 링크가 기본. PDF는 오픈액세스 논문만 `pdf` 필드로 연결(R6).
- **IF 기준**: 전 논문 JCR 2025(Clarivate) 값으로 통일, JCR 미수록 학술지는 비움(2026-11-26 사용자 결정). 목록 소개 아래 안내 한 줄(i18n `publications.if_note`, 한/영, `[TODO]` 없음). bib 헤더 주석에 같은 규칙.
- **현황**: 기존 사이트 목록은 화면상 2023년이 최신이었음. 2024~2026 논문은 새로 수집(§12 Q8).
- **입력 형식**: `.bib`, `.ris`, `.nbib`(PubMed MEDLINE), DOI 목록(.txt)을 `inbox/publications/`에서 받아 BibTeX로 변환.
- **점검**: `npm run pubs:check` — DOI 중복, 필수 필드 누락, 연도 정렬, `keywords`의 slug 오타. 저널 표기 불일치와 같은 저널의 IF 불일치는 경고(빌드는 통과).
- **선택(Phase 3)**: DOI → BibTeX 변환 스크립트. `doi.org`의 content negotiation(`Accept: application/x-bibtex`) 사용. 동작 확인 후 구현.

### 5.6 Members

- 상단: PI 카드(→ Faculty 링크).
- **Current**: Graduate students(M.S./Ph.D.), Undergraduate interns. 카드: 사진, 이름(국/영), 과정, 연구 주제 한 줄, 이메일(선택).
- **Alumni**: 이름, 연구실에서 한 과정 전부(석사·박사·박사후연구원, 예 `M.S. · Ph.D.`)와 졸업 연도, 현재 소속·직위(동의 시). 카드에 "Alumni" 라벨은 두지 않음(구역 제목이 있음).
- 정렬: 직위 → 입학 연도.
- `consent: true`가 아닌 항목은 렌더링 제외(R5).
- 연구 분야 줄은 기본 bold(weight 700, `--ink`), 카드 줄 간격 line-height 1.5 로 통일(줄 사이 6px). 같은 행의 카드는 CSS subgrid(사진·이름·과정·분야·입학·이메일 6행)로 줄 위치를 맞춤(2026-11-26).
- 사진 자리는 항상 정사각(aspect-ratio 1/1, object-fit cover)으로 그림. 사진이 없으면 `--tint` 타일에 영문 이름 이니셜(mono, 최대 3자). 둥근 모서리·장식 아이콘 없음. 사진은 본인 동의 후 `src/assets/members/`에 정사각 WebP(800px 이하)로 넣고 `photo: members/<파일>.webp`(2026-11-26, rev.8의 "사진 없으면 칸 생략"을 대체).

### 5.7 Join Us

구성(순서 고정):

1. 환영 한두 문장 — 어떤 사람을 찾는지
2. 모집 구분 — 석사, 박사, 학석사 연계, 학부 인턴, 박사후 중 **실제로 받는 구분만**
3. 하게 될 일과 배우는 것 — 구체적으로(예: 시료 준비, 정량 분석, 결과 해석, 분석 파이프라인)
4. 지원 자격 — 필수/우대 구분
5. 지원 절차 — 보낼 서류(CV, 성적표, 관심 연구 한 단락), 메일 제목 `[지원] 구분/이름`, 면담, 회신 시기
6. 연구실 환경 — 장비, 세미나, 졸업 후 진로(확인된 것만)
7. FAQ 3~5개 — 비전공자 가능 여부, 방문 면담, 인턴 시기 등
8. 연락처 → Contact 링크, 하단에 CTA 1개

작성 원칙: 날짜 고정 금지(`상시 모집, 문의 환영` 형태. 기간 공고는 News), 과장 금지(구체적 사실 사용), 지원 장벽을 낮추는 문장, 한/영 구조 동일.

교수님 확인 필요(확인 전까지 `[TODO]` + `draft`): 모집 구분과 상시 여부, 인건비·장학금 안내 가능 범위, 학부 인턴 조건과 최소 기간, 지원서 수신 이메일.

### 5.8 Contact

- 주소(기관 공개 주소, 기존 사이트 기준): 경기도 용인시 기흥구 덕영대로 1732, 경희대학교 국제캠퍼스 응용화학과 가설연구동 101호. 우편번호·현행 여부 `[TODO]`.
- 대표 이메일 `[TODO]`, 전화 `[TODO]`.
- 지도: 구글 지도 퍼가기 iframe(`site.yml`의 `contact.map_embed_url`)만 허용, 그 외 외부 iframe 금지(D27). 퍼가기 주소가 없으면 지도 이미지(`map_image`, R6에 따라 `map_credit` 표기)로 대체. 외부 지도 링크 버튼(`map_links`)과 교통편은 선택.
- 문의 폼(D31): 연락처·지도 아래, 제목 "Contact Us / 문의하기". 필드 `first_name`·`last_name`(국문은 성 → 이름 순서), `email`(필수), `subject`, `message`(필수, 5줄 textarea), 개인정보 동의 체크(필수), 숨김 `botcheck`. `POST https://api.web3forms.com/submit` + hidden `access_key`(`site.yml` `contact.form_key`)·`from_name="FSB Lab Website"`. JS가 JSON으로 보내며 제목 앞에 "[FSB Lab] "을 붙임(비면 "(제목 없음)"). 성공 "문의가 전달되었습니다.", 실패 시 이메일 안내. 키가 `[TODO]`면 폼 숨김. 폼 아래 안내문: 수집 항목(성명·이메일·제목·문의 내용)·목적(문의 응답)·외부 서비스(Web3Forms) 명시, 보유 기간은 `[TODO]`(Q16).

### 5.9 후속 페이지

- **News**: 날짜·제목·짧은 본문. Home에 최근 3건. 모집 공고도 News로.
- **Gallery**: 행사별 앨범(연도/행사명). 사진 1600px 이하, 초상 동의 확인, 캡션 국/영. 기존 Photo 메뉴는 비어 있었으므로 새 사진 필요.
- **Resources**: 프로토콜, 분석 코드(GitHub 링크), 공개 데이터, 소프트웨어. 영문.

---

### 5.10 Privacy (개인정보 처리 안내, D32)

- 본문 `src/content/pages/{en,ko}/privacy.md`, 뷰 `PrivacyView.astro`(prose, 72ch). 순서 고정: ① 수집 항목(성, 이름, 이메일, 제목, 문의 내용) ② 이용 목적(문의 응답) ③ 보유·이용 기간 ④ 외부 폼 서비스(Web3Forms) 경유 ⑤ 열람·정정·삭제 요청(연구실 대표 이메일 `{{site.contact.email}}`) ⑥ 쿠키·방문 통계 ⑦ 시행일.
- 확인되지 않은 것(보유 기간, 개인정보 보호책임자, 시행일, 국외 이전·처리 위탁 고지 필요 여부)은 `[TODO]`로 두고 지어내지 않음(Q17). 교수님 확인 후 `final`.
- ⑥ 문장은 코드 점검 결과에 따름: 추적 스크립트·쿠키·저장소 사용이 생기면 그 문장을 고침. 구글 지도 iframe(D27)의 Google 쿠키 가능성은 명시.
- 메뉴는 푸터만. 문의 폼(§5.8)의 동의 문구와 개인정보 안내문에서 `/privacy`로 링크.

## 6. 콘텐츠 모델 & 폴더 구조

```
.
├─ CLAUDE.md                 # 이 파일
├─ inbox/                    # 사용자가 넣는 원자료. 처리 후 inbox/_done/ 으로 이동
│  ├─ faculty/  members/  research/<slug>/  publications/  facility/  gallery/<event>/
│  └─ text/                  # 기존 사이트에서 복사한 텍스트, 캡처 이미지
├─ docs/MAINTAINING.md       # 후배용 관리 가이드(한국어, 초보자용). Claude Code가 생성·유지
├─ data/publications.bib     # 논문 원본(Zotero 내보내기)
├─ public/                   # favicon, robots.txt 등 정적 파일
├─ scripts/                  # check, todo, pubs-check, (선택) doi2bib
├─ src/
│  ├─ assets/                # research/, members/, facility/, gallery/, backdrops/(배경 그림)
│  ├─ components/            # Header, Footer, Hero, ResearchCard, MemberCard, PubList, ...
│  ├─ content/
│  │  ├─ research/{en,ko}/<slug>.md
│  │  ├─ members/<id>.md      # 인물별 1파일(국/영 필드 포함)
│  │  ├─ facility/{en,ko}/<id>.md
│  │  ├─ pages/{en,ko}/{home,faculty,join,contact}.md
│  │  └─ news/{en,ko}/YYYY-MM-DD-<slug>.md
│  ├─ data/site.yml          # 연구실명, 주소, 외부 링크, 내비게이션
│  ├─ data/background.yml    # 배경 그림 목록·위치, 부드러운 스크롤 (D26)
│  ├─ i18n/{en,ko}.json      # UI 문구
│  └─ layouts/  pages/  styles/
└─ .github/workflows/deploy.yml
```

콘텐츠 컬렉션 스키마(zod 등)로 frontmatter를 검증. 아래는 필수 필드.

**research** (`src/content/research/<locale>/<slug>.md`, 본문 = 요약 글 1~2문단, D35)

```yaml
slug: lipidomics
order: 3
title: Lipidomics using mass spectrometry   # ko 파일은 국문 제목
summary: ...                                # 한 줄, 140자 이내 (홈의 연구 행)
tags: [lipidomics]                          # BibTeX keywords와 매칭
cover: <src/assets 기준 경로>               # 홈 연구 행의 작은 그림(자체 모식도). cover_alt 필요
figures:                                    # Research 페이지의 그림(보통 1장)
  - src: ...
    alt: ...
    caption: ...
    credit: "Author et al., Journal Year, Fig. 2"
    license: cc-by   # own | cc-by | permission | oa
    license_url: "https://creativecommons.org/licenses/by/4.0/"   # 논문 그림: 라이선스 주소(버전 표시에 사용)
    doi: 10.xxxx/yyyy                                             # 논문 그림: 출처 링크
status: draft      # draft | review | final
source: 사용자 제공
```

**members** (`src/content/members/<id>.md`)

```yaml
id: hong-gildong
name_en: Gildong Hong
name_ko: 홍길동
role: phd          # pi | postdoc | phd | ms | undergrad | alumni
since: 2024-03
left: null         # alumni는 졸업·퇴실 연월(2026-02) 또는 연도(2026)
programs: []       # alumni: 연구실에서 한 과정, 시간순 (ms | phd | postdoc | research_professor)
topic_en: ...
topic_ko: ...
photo: <src/assets 기준 경로>
email: null        # 선택, 동의 시만
current_position: null   # alumni
aliases: ["Hong GD", "Hong G"]   # 논문 저자 매칭
consent: true      # 필수. true가 아니면 렌더링 제외
status: draft
source: 사용자 제공
```

**facility** (`src/content/facility/<locale>/<id>.md`, 본문 = 용도 1~2문장)

```yaml
id: q-exactive
name: Q Exactive Hybrid Quadrupole-Orbitrap MS
vendor: Thermo Scientific
order: 1
photo: ...
license: own       # own | permission
status: draft
source: 기존 사이트 2026-11 (목록만 참고, 문장은 자체 작성)
```

**news**: `date`, `title`, `status`, 본문. **pages**: `title`, `status`, `source`, 본문.

굵게 표시(D29): Faculty의 `education`·`career` 항목과 구성원의 `topic_en`/`topic_ko`에서 `**…**`로 굵게 표시 가능. bold만 지원하고 다른 Markdown은 처리하지 않음(`src/lib/inline.ts`, HTML은 이스케이프됨).

---

## 7. 기술 스택 · 명령어

### 7.1 스택 (D13)
- **Astro**(최신 안정판, 공식 문서 확인) + TypeScript strict + 순수 CSS(변수 기반) + Markdown/YAML 콘텐츠 컬렉션. Node LTS.
- UI 프레임워크, CSS 프레임워크 사용하지 않음. 의존성은 최소로 하고 추가 시 유지보수 상태를 확인.
- 초기화: `npm create astro@latest` (minimal 템플릿).

### 7.2 다국어
- Astro 내장 i18n 라우팅 사용. `defaultLocale: en`, `locales: [en, ko]`. 루트(`/`)는 영어, 한국어는 `/ko/`.
- 언어 토글은 같은 페이지의 다른 언어 버전으로 이동(없으면 해당 언어 홈).
- `<html lang>`, `hreflang` 대체 링크, 사이트맵 출력.
- 국문 본문 `word-break: keep-all`, `line-height` 1.7.
- 기본 언어는 설정 한 곳에서 바꿀 수 있게 구현(§12 Q2).

### 7.3 Publications 파이프라인
- 빌드 시 `data/publications.bib`를 파싱(BibTeX 파서 라이브러리 사용, 유지보수 상태 확인) → 연도별 정렬·그룹 → 렌더.
- 파서에 문제가 있으면 `scripts/`에서 JSON으로 변환하는 방식도 허용.

### 7.4 명령어 (`package.json`에 정의)

| 명령 | 역할 |
|---|---|
| `npm run dev` | 로컬 미리보기 |
| `npm run build` | 정적 빌드(`dist/`) |
| `npm run check` | 스키마, i18n 동등성, 이미지 alt, figure license, member consent, 내부 링크 검사. `[TODO]` 개수와 `draft` 페이지 수를 보고(빌드 실패는 아님) |
| `npm run todo` | `[TODO` 위치 목록 |
| `npm run pubs:check` | BibTeX 검증(§5.5) |

### 7.5 배포
- GitHub Pages + GitHub Actions. Astro 공식 배포 가이드를 따름.
- 배포 전 자동 검사(Actions `check` 잡, 2026-11-26): `npm ci` → `npm run pubs:check` → `npm run build` → `npm run check` 순서. 통과해야 `build` → `deploy`가 이어짐. main 으로 오는 PR 에서는 `check`만 실행(`if: github.event_name != 'pull_request'`). concurrency 는 `deploy` 잡에만(group `pages`, cancel-in-progress false). pubs:check 는 오류만 실패시키고 경고는 통과.
- 저장소: Organization `Functional-Systems-Biochemistry-lab` / `functional-systems-biochemistry-lab.github.io`(Public, D16). 기본 주소는 `astro.config.mjs`에 고정(`site` `https://functional-systems-biochemistry-lab.github.io`, `base` `/`). 다른 주소로 시험 배포할 때만 환경변수 `SITE_URL`/`BASE_PATH`로 덮어씀.
- 초안 단계에서는 상단에 얇은 띠 `Draft — content under review`를 표시. 환경변수 `PUBLIC_DRAFT_BANNER`로 켜고 끔. 켜진 동안 robots.txt `Disallow: /`와 `noindex` 메타가 함께 적용됨(D25).
- 커스텀 도메인은 학과·학교 확인 후(Phase 3).

### 7.6 프라이버시·보안
- 외부 추적 스크립트, 쿠키, 분석 도구 미사용. 폰트는 자체 호스팅(Fontsource 등). 문의 폼 전송만 사용자가 보낼 때 외부 서비스(Web3Forms)로 감(D31, 폼 아래 안내문에 표기).
- 이메일 스팸 방지를 위한 표기 난독화는 선택(§12에서 사용자 결정).
- 개인정보 처리 안내 `/privacy`(D32, §5.10): 문의 폼 수집 항목·목적·보유 기간·외부 전송·요청 방법·쿠키·시행일. 푸터 링크.

### 7.7 대안 스택 (사용자가 요청할 때만)
- Hugo Blox Research Group 템플릿. 논문은 `content/publications/*/index.md` 페이지 번들이며 `academic import --bibtex`로 생성, 언어별 폴더는 `--publication-dir` 옵션. 연구 분야는 Projects 콘텐츠 유형 사용.
- 전환 시 §6의 콘텐츠 모델은 유지하고 변환 스크립트를 작성. 템플릿 구조가 바뀌었을 수 있으므로 공식 문서를 먼저 확인.

---

## 8. 디자인 가이드

**방향**: 담백한 학술 사이트. 장식 최소, 텍스트·그림 중심, 여백 넉넉. 단일 흐름으로 읽히는 정보형 구성. 카드·알약·그림자 없이 1px 구분선과 여백으로만 나누고, 섹션마다 간격·열 비율·제목 위치를 달리해 템플릿으로 찍어낸 느낌을 피함(D28).

**색상 토큰** (CSS 변수, 라이트 모드만. 다크 모드는 Phase 3)

| 토큰 | 값 | 용도 |
|---|---|---|
| `--bg` | `#F3F5F9` | 페이지 배경 |
| `--surface` | `#FFFFFF` | 카드, 교차 섹션 |
| `--ink` | `#0E2841` | 본문, 제목 (PPT 본문 네이비) |
| `--muted` | `#44536C` | 보조 텍스트 |
| `--muted-2` | `#55657E` | 캡션, 날짜, 라벨 |
| `--line` | `#D3DAE6` | 테두리, 구분선 |
| `--tint` | `#E7EDF8` | 이미지 자리, 그림 배경 |
| `--accent` | `#1A4CC8` | 링크, 기본 버튼(글자색 `#FFFFFF`). PPT 표지 파랑(accent4 `#4775E7`)의 75% 밝기 |
| `--brand` | `#113386` | 다크 밴드(Join Us) 배경. PPT 표지 배경색 |
| `--highlight` | `#FFD579` | CTA·강조에만 드물게(글자색 `--ink`). PPT 표지 제목 금색. 그림 안 강조는 앰버 `#FFC000` |

색상 출처(D24): 랩미팅 PPT `1_랩미팅_양식.pptx` — 표지 배경 `#113386`, 제목 `#FFD579`, 하단 띠 KHU 적색 `#9E1818`(미사용, 필요 시 포인트), 본문 `#0E2841`·`#FFC000`. 모든 본문·링크·버튼 조합은 WCAG AA(4.5:1) 이상 확인(2026-11-25).

**타이포그래피**
- 영문: Manrope(제목 800, 본문 400/500). 라벨·날짜·수치: IBM Plex Mono.
- 국문: Pretendard 또는 Noto Sans KR. 폰트 스택 `'Manrope','Pretendard','Noto Sans KR',system-ui,sans-serif`.
- 크기: 본문 16~18px, h1 46px(모바일 32px), h2 32px, h3 20px, 라벨 12~13px mono 대문자 `letter-spacing: 0.06em`.

**레이아웃**: 최대 폭 1120px, 좌우 여백 24px(모바일 16px). 안쪽 페이지 섹션 상하 72px, 홈은 섹션마다 96/40/120px로 다르게(`--section-sm/md/lg`, D28). 카드 없음 — 목록은 1px `--line` 구분선만, 모서리는 `--radius` 2px(알약형·원형 금지). flex/grid + `gap` 사용. 400px 이하에서 1열.

**컴포넌트**: 헤더(로고·메뉴·Join Us 버튼·언어 토글), Hero, 섹션 헤딩(mono 라벨 + 제목), 행 목록(연구: 큰 번호·제목·요약·옆 이미지 / 멤버: 정사각 사진·글 / 장비: 사진·글 — 모두 1px 구분선만, D28), 연도별 논문 리스트(분야는 밑줄 링크, 필터는 밑줄 탭), 뉴스 행(날짜 mono + 제목), 다크 밴드(Join Us), FAQ(`details/summary`), 푸터(주소, 학과·학교 링크).

논문 항목의 저널명은 `--accent`·weight 600 (제목과 구분, 링크 아님 — 밑줄·hover 없음). 연도·권(호):쪽은 muted·보통 굵기(2026-11-26).

**이미지**: 인물 사진은 정사각 크롭, 같은 크기. Astro 이미지 최적화와 lazy loading 사용. 연구 내용을 스톡 이미지로 대체하지 않음.

**접근성**: WCAG AA(본문 대비 4.5:1 이상), 키보드 포커스 표시(3px outline), 본문 건너뛰기 링크, `prefers-reduced-motion` 존중, 터치 타깃 44px 이상, 이미지 alt 필수, 색만으로 정보를 전달하지 않음.

**금지**: 이모지·장식 아이콘, 보이는 그라디언트 전부(보라 계열 포함; Backdrops mask용 radial-gradient만 예외), box-shadow, 알약형(999px)·원형(50%) 모서리, 테두리+흰 배경 카드, 베이지·크림 등 따뜻한 톤 배경, 섹션 불투명 배경(배경 그림이 가려짐; Join Us 다크 밴드 제외), 자동 재생 미디어, 외부 iframe(구글 지도 퍼가기 iframe `map_embed_url`만 허용, D27). 기능적 링크 아이콘(DOI 링크 앞 작은 인라인 SVG 등)은 예외. (D28·D29)

**배경 그림·스크롤(D26)**: 사용자 요청으로 `src/data/background.yml` 의 그림을 글자 뒤(`z-index:-1`)에 깔고 마우스 휠 스크롤을 부드럽게 함. §8 '장식 최소'의 예외이므로 ① 글자 대비 4.5:1 을 해치지 않게 그림은 옅게(float `opacity` ≤ 0.8, 선 그림 0.5~0.7, 사진 0.15~0.3) ② 그림마다 `credit`·`license` 필수(R6) ③ 보라–파랑 그라디언트 금지는 그대로 ④ `prefers-reduced-motion` 에서는 모든 움직임 끔 ⑤ 그림은 장식이므로 `alt=""`·`aria-hidden`. 홈페이지 기본 샘플은 자체 제작 SVG(`license: own`)이며 실제 그림이 오면 교체.

---

## 9. 반복 작업 절차

- **새 논문**: `data/publications.bib`에 BibTeX 추가 → `keywords`에 Research slug 기입 → 멤버 저자명 표기 통일 → `npm run pubs:check` → `npm run build`.
- **멤버 추가·졸업**: `src/content/members/<id>.md` 추가 또는 `role: alumni`와 `left` 기입. `consent` 확인. 사진은 정사각, 800px 이하, WebP.
- **뉴스·모집 공고**: `src/content/news/{en,ko}/날짜-제목.md`.
- **연구 분야 갱신**: 해당 slug의 en/ko 모두 수정(본문 = 요약 글). 그림은 `figures` 에 `credit`, `license` 기입 — 논문 그림은 CC BY 논문만 쓰고 `doi`·`license_url` 도 기입(§5.3).
- **모집 상태 변경**: `pages/{en,ko}/join.md` 수정. 날짜가 들어가는 문구는 News로. 교수님 확인 후 `status: final`.
- **inbox 처리**: 파일 종류별 분류 → 콘텐츠로 변환 → `source` 기록 → `inbox/_done/`로 이동 → §13·§14 갱신. 저해상도 이미지, 출처 불명 자료, 동의가 불명확한 인물 정보는 사용하지 않고 §12에 질문.
- **번역 동기화**: en 변경 시 ko를 같은 구조로 갱신. 못 하면 `[TODO ko]` 표시.
- **구조·디자인 변경**: 사용자 승인 후 §3 결정 로그와 §4/§8 갱신.
- **`docs/MAINTAINING.md`**(Phase 0에서 생성, 한국어 초보자용): GitHub 웹에서 파일 수정과 Commit, 논문·멤버·뉴스 추가법, 사진 규칙, 배포 확인(Actions 초록 체크), 문제 시 되돌리기(History → Revert).

---

## 10. 단계 계획 · 완료 기준

| Phase | 내용 | 완료 기준 |
|---|---|---|
| **0 뼈대** | Astro 프로젝트, i18n, 토큰 CSS, 레이아웃·헤더·푸터, 배포 워크플로, check 스크립트, `docs/MAINTAINING.md` 초안 | 빈 페이지들이 en/ko로 빌드됨. `check` 통과 |
| **1 핵심 초안** | Home, Faculty, Research(목록 + 6개), Facility, Publications, Members, Join Us, Contact, News·Gallery 골격(0개면 숨김). 미확정 정보는 `[TODO]`/draft | 두 언어 빌드. 390·768·1280px에서 레이아웃 확인. 접근성 점검 통과. §13 갱신 |
| **2 콘텐츠 채우기** | inbox 자료 반영: 교수님 약력, 멤버, 2024~2026 논문 포함 목록, Research 그림·소개문, 장비 현황, News·Gallery | `[TODO]` 0건(숨김 항목 제외). 공개 페이지 `status: final`(교수님 확인) |
| **3 운영 고도화(선택)** | 커스텀 도메인, DOI→BibTeX 도구, PubMed 정기 갱신 PR(Actions), Resources, 다크 모드, 검색 | 사용자 요청 시 |

**공개 체크리스트** (Phase 2 → 배포 전)
- 교수님 확인(약력, Join Us, 연구 소개)
- 멤버·Alumni 공개 동의
- 그림·사진 라이선스와 초상 동의
- 연락처·주소 최신 여부
- 링크 점검, Draft 띠 끄기(`PUBLIC_DRAFT_BANNER: "false"`). 배너를 끌 때 noindex 메타와 robots.txt `Disallow: /`도 함께 제거되었는지 배포된 페이지 소스와 `/robots.txt`에서 확인(같은 변수에 연동, D25)
- 학과·학교 홈페이지에 걸린 기존 링크를 새 주소로 교체 요청

---

## 11. 기존 사이트 조사 요약 (2026-11-24)

구조: 프레임 기반 구형 사이트. 푸터 저작권 2013. 모바일 대응은 안 되는 것으로 추정. 메뉴 7개.

| 기존 메뉴 | 확인 내용 | 신규 위치 | 조치 |
|---|---|---|---|
| Home | 인사말, 이미지 콜라주, 주소·전화, 학교·학과 로고 | Home, Contact | 재작성. 주소는 현행 확인 |
| About Us | 단체 사진, 연구실 소개(한/영). 끝에 연락·방문 문의 안내 | Home의 About 요약 | §5.1 초안 사용. 최신 사진 요청 |
| Group Member | 하위: Professor / Graduate Students / Undergraduate Students / Alumni. Professor에 학력·경력·연락처 | Faculty, Members | 약력은 사용자 최신 자료로 대체 |
| Research | 미확인. 사용자가 6개 분야 제목 제공 | Research | §5.3 |
| Facility | 장비 카드(Q Exactive, Agilent 6490, EASY-nLC 1000 등). 설명이 제조사 소개문 형태 | Facility | 현행 목록 확인, 설명 재작성 |
| Publication | 연도별 목록(화면상 최신 2023), 멤버 굵게, DOI, PDF 링크 | Publications | 2024~2026 추가, BibTeX로 재구축 |
| Photo | 비어 있음 | Gallery | 새 사진 |

미확인: Research 하위 내용, Group Member의 Graduate/Undergraduate/Alumni 페이지, Facility 하단 장비, Publication 이전 연도.

**기존 사이트 파일 덤프(2026-11-30, 사용자 제공)**: 옛 사이트 서버 계정 폴더를 그대로 받은 것. 위치 `D:\fsb_past_data\fsb\fsb\public\`(로컬 전용, 저장소 밖 — git 에 넣지 않음). 구성: `research/`(6개 분야 페이지 biomarker·imaging·lipidomics·nitration·ptm·system), `member/`(교수·대학원생·학부생·졸업생 페이지 + 구성원 사진 약 240장), `facility/`(장비 페이지 + 장비 사진 17장), `publication/publication.htm`(옛 논문 목록), `aboutus/`, `photo/`(포스터 3장), 프레임 파일(index·header·left·right·footer.htm). 대부분 EUC-KR(`publication.htm` 만 UTF-8), 파일별 `<meta charset>` 확인 후 읽기. 위 "미확인" 항목은 이 덤프로 확인 가능. R7(실사이트 크롤링 금지)은 그대로이며 이 덤프는 `inbox/` 와 같은 사용자 제공 자료로 취급. 사용 규칙: 여기서 가져온 내용은 `source: 기존 사이트 덤프 2026-11-30`·`status: draft`, 구성원 사진·정보는 R5(본인 동의 후; 졸업생 사진 43장은 2026-12-16 사용자 요청으로 사용, D34), 장비·기타 사진은 R6(제조사 이미지 가능성 확인). 무시: `webfilter-front/`(웹필터 플러그인), 상위 `member/`(중복), `.bash*`·`.emacs`, `*.bak`.

---

## 12. 미해결 질문 (Claude Code가 갱신)

| ID | 질문 | 영향 | 답 전 기본 진행 | 상태 |
|---|---|---|---|---|
| Q1 | 국문 연구실명 | 헤더·푸터 | `[TODO]` | 열림 |
| Q2 | 기본 언어: 영어 `/` vs 한국어 `/` | 라우팅 | 영어 | 열림 |
| Q3 | Facility 현재 보유 장비 목록 | Facility | 14종 draft 표기(기존 3종 + 사용자 패치 11종, 2026-11-26). 각 항목에 `[TODO: 현재 보유·운용 확인]` | 열림 |
| Q4 | 교수님 약력·연락처·수상(D7) | Faculty | `[TODO]` 자리 | 열림 |
| Q5 | Join Us: 모집 구분, 지원 방법, 인건비 안내 범위, 인턴 조건, 수신 이메일 | Join Us | `상시 모집, 문의 환영` draft | 열림 |
| Q6 | Alumni 공개 동의 | Members | 공개하지 않음 | 닫힘(2026-12-16): 사용자가 "옛 사이트에 공개돼 있던 정보 기반이라 게시 가능"으로 결정, 졸업생 44명 반영(`consent: true`, `source` 에 근거 기록). 2024년 이후 졸업생의 현재 소속은 옛 사이트에 없던 정보 |
| Q7 | Research 6개의 그림과 요약 글 확인 | Research | 5개 분야는 CC BY 논문 그림 + 요약 초안, 질산화 단백질은 자체 모식도(2026-12-31, D35) | 열림: ① 분야별 그림 선정과 요약 글 교수님 확인 ② 질산화 단백질 분야는 재사용 가능한 논문이 없어 논문 그림(예: Kim et al., Anal Chem 2011)을 쓰려면 출판사 허가 필요 |
| Q8 | 2024~2026 논문 목록 | Publications | – | 닫힘(2026-11-26): 사용자 제공 `publications.bib` 191편(2010~2026) 반영. `impactfactor`는 JCR 2025 학술지 값으로 통일, `selected` 8편 지정(사용자 제공 bib, 2026-11-26). `keywords`(Research slug)는 초안이라 사용자 확인 필요(pubs:check 경고 93건) |
| Q9 | GitHub 계정/조직명(주소) | 배포 | – | 닫힘(2026-11-25): Organization `Functional-Systems-Biochemistry-lab`, 저장소 `functional-systems-biochemistry-lab.github.io` |
| Q10 | 학교·학과 도메인 사용 가능 여부 | 주소 | `github.io` | 열림 |
| Q11 | Contact 이메일·전화·우편번호 | Contact | – | 대부분 닫힘(2026-11-25): 사용자가 `site.yml`에 이메일·전화·우편번호·주소(실험연구동 A동 101, 102호) 입력. 남은 것: 영문 건물명은 번역("Experimental Research Building A")이라 학교 공식 영문명 확인 필요 |
| Q12 | Gallery 사진과 초상 동의 | Gallery | Phase 2 | 열림 |
| Q13 | 이메일 표기 난독화 여부 | Contact, Members | 사용 안 함 | 열림 |
| Q14 | Home Hero 대표 이미지(연구실 사진 또는 자체 그림) | Home | 사용자 제공 질량 스펙트럼 그림 사용(`src/assets/home/hero-ms-spectrum.png`) | 닫힘(2026-11-25): 연구실 자체 데이터이며 공개 가능(사용자 확인). 실제 사진으로 바꾸려면 `home.md`의 `hero_image` 교체 |
| Q15 | 현재 구성원 명단(이름 국/영, 과정, 입학 연월, 연구 주제, 공개 동의) | Members | PI 카드만 표시 | 열림 |
| Q16 | 문의 폼 개인정보 안내문·보유 기간 확인(교수님·학과) | Contact | 초안 안내문 + `[TODO: 보유 기간]` 표시. 폼은 `form_key` 입력 전까지 숨김 | 열림 |
| Q17 | 개인정보 처리 안내(`/privacy`): 보유 기간, 개인정보 보호책임자(성명·직위), 시행일, 외부 폼 서비스(Web3Forms) 이용에 따른 국외 이전·처리 위탁 고지 필요 여부(학교 개인정보보호 담당 부서 확인) | Privacy, Contact | 해당 항목 `[TODO]` 표시, `status: draft` | 열림 |

---

## 13. 상태판 (Claude Code가 작업 후 갱신)

상태: 미착수 / 골격 / 초안 / 검토중 / 완료

| 항목 | Phase | en | ko | 상태 | 막힌 사유 |
|---|---|---|---|---|---|
| 프로젝트 뼈대·i18n·토큰 CSS | 0 | – | – | 완료 | |
| 배포 워크플로 | 0 | – | – | 초안 | 주소 확정(Q9 닫힘). Pages 활성화는 교수님 확인 후(R9) |
| `docs/MAINTAINING.md` | 0 | – | – | 초안 | |
| Home | 1 | 초안 | 초안 | 초안 | Q1, Q14 |
| Faculty | 1 | 골격 | 골격 | 골격 | Q4 (약력 전부 `[TODO]`) |
| Research (한 페이지, 6개 분야) | 1 | 초안 | 초안 | 초안 | Q7(그림 선정·요약 글 확인, 질산화 분야 그림 허가) |
| Facility | 1 | 초안 | 초안 | 초안 | Q3 (14종 draft, 현재 보유·운용 여부 확인) |
| Publications | 1 | 초안 | – | 초안 | 191편 반영(Q8 닫힘). IF 는 JCR 2025 로 확정, keywords 초안은 사용자 확인 대기 |
| Members | 1 | 초안 | 초안 | 초안 | Q15(현재 구성원 명단 확인·사진). 졸업생 44명(사진 43장)·박사후연구원 1명 draft(2026-12-16) |
| Join Us | 1 | 초안 | 초안 | 초안 | Q5 |
| Contact | 1 | 초안 | 초안 | 초안 | Q11, Q16(문의 폼 키·안내문) |
| Privacy | 1 | 초안 | 초안 | 초안 | Q17(보유 기간·책임자·시행일·국외 이전 고지) |
| News | 2 | 골격 | 골격 | 골격 | 0건(메뉴 숨김) |
| Gallery | 2 | 골격 | 골격 | 골격 | Q12, 0건(메뉴 숨김) |
| Resources | 3 | 미착수 | – | 미착수 | |

---

## 14. 변경 이력 (최신 항목을 아래에 추가)

- 2026-11-25 rev.1: 최초 작성. 사용자–Claude 대화(2026-11-24~25)와 기존 사이트 조사(2026-11-24)를 반영.
- 2026-11-25 rev.2: Phase 0~1 초안 구현. Astro 7.4(minimal 템플릿) 기반, en/ko 33페이지 빌드·`npm run check`·`pubs:check` 통과, 390/768/1280px 레이아웃 확인. §3 D18~D23, §12 Q14~Q15, §13 갱신. `[TODO]` 96건(모두 사용자·교수님 확인 대기). 브랜치 `draft/phase-0-1`.
- 2026-11-25 rev.3: 색상 토큰을 랩미팅 PPT 기조(로열블루 `#113386`, 금색 `#FFD579`, 네이비 `#0E2841`)로 교체(D24, §8). 플레이스홀더 SVG 색도 함께 교체.
- 2026-11-25 rev.4: GitHub 공개 준비. 배포 주소 확정(D16 확정, Q9 닫힘): `https://functional-systems-biochemistry-lab.github.io`, base `/`. `.gitignore`에 `inbox/`·`.env.*`(`.env.example` 제외) 추가. Draft 띠가 켜진 동안 robots.txt `Disallow: /`와 전 페이지 `noindex` 메타(D25, `src/lib/draft.ts`). R5·R12 보강(Public 저장소 공개 범위, 멤버 동의 후 파일 생성, `inbox/` git 제외, 비밀키·미발표 데이터·임상 정보·대용량 원본 커밋 금지, 커밋 전 `git status`). 공개 체크리스트에 noindex 제거 확인 추가.
- 2026-11-25 rev.5: 배경 그림·부드러운 스크롤 추가(D26). `src/data/background.yml`(설정), `src/lib/background.ts`(검증·기본값), `src/components/Backdrops.astro`(그림 층 + Lenis 스크롤 + 패럴랙스), `src/assets/backdrops/`(샘플 SVG 7개, `license: own`), `scripts/check.mjs`(설정 점검), 의존성 `lenis`. `docs/MAINTAINING.md` 3.6 추가. 참고: Wix 사이트(leejoosang.wixsite.com/ngml)의 고정 배경·구역에 걸친 그림·부드러운 스크롤 느낌.
- 2026-11-25 rev.6: Contact 지도 추가(D27, `inbox/fsb-contact-map-image.patch`). `site.yml` `contact`에 `map_embed_url`(구글 퍼가기 iframe)·`map_image`·`map_credit`·`map_links` 지원(`src/lib/site.ts`, `src/views/ContactView.astro`), UI 문구 `contact.map_alt`·`contact.map_embed_note`. §5.8과 §8 금지 목록을 "구글 지도 퍼가기 iframe만 허용, 그 외 외부 iframe 금지"로 수정. 브랜치 `feat/contact-map-image`.
- 2026-11-25 rev.7: Faculty 페이지의 `[TODO]` 칩 제거(사용자 요청). 주소가 없는 외부 링크(PubMed)는 `[TODO]` 칩 대신 줄을 숨김(`src/views/FacultyView.astro`). 푸터 영문 주소를 국문 주소 번역으로 채움(`site.yml`, 공식 영문 건물명은 Q11에 남김). 해결된 학과 URL의 `[TODO]` 주석 삭제. `[TODO]` 75→73건.
- 2026-11-25 rev.8: 구성원 카드(`src/components/MemberCard.astro`) 손질(사용자 요청). 사진이 없으면 이니셜 칸을 그리지 않고 글이 카드 전체를 씀. 가로 카드의 사진은 120px 정사각에 고정(카드 높이를 따라 커지지 않음). 교수 영문 이름을 Faculty 페이지와 같은 "Kwang Pyo Kim"으로 통일(`members/Kim-kwangpyo.md`).
- 2026-11-25 rev.9: 소속 라벨(히어로·푸터·Contact)의 끝 괄호 묶음 "(Global Campus)"이 좁은 화면에서 "(Global" / "Campus)"로 쪼개지지 않도록 `src/lib/site.ts` `department()`에서 괄호 안 공백을 줄바꿈 안 되는 공백으로 바꿈(사용자 요청). Home 히어로 그림을 사용자 제공 질량 스펙트럼으로 교체(Q14): `src/assets/home/hero-ms-spectrum.png`, 원본 2044×429 중 m/z 1100대까지(왼쪽 1142px)만 잘라 씀, 원본은 `inbox/_done/home/MS_spectrum.png`. 연구실 자체 데이터·공개 가능(사용자 확인 2026-11-25, `license: own`).
- 2026-11-25 rev.10: 히어로 그림을 사용자가 새로 준 두 번째 스펙트럼(m/z 350–1100, 1486×428, `inbox/home/` → `inbox/_done/home/ms_spectrum-2.png`)으로 교체. 자르지 않고 그대로 `src/assets/home/hero-ms-spectrum.png`에 덮어씀.
- 2026-11-26 rev.11: 논문 데이터 반영(커밋 `428faa1`, 브랜치 `feat/pubs-if-and-design`). `inbox/fsb-impact-factor.patch` 적용 — bib `impactfactor` 필드를 논문 항목에 "IF n"으로 표시(`src/lib/publications.ts`, `PubList.astro`, i18n `publications.if`·`if_title`, `pubs-check` 숫자 검사). `data/publications.bib`를 사용자 제공 191편(2010~2026, keywords 초안 포함)으로 교체. pubs:check 경고 93(keywords 없는 항목·DOI 없음)·오류 0. Q8 닫힘, §13 Publications 초안.
- 2026-11-26 rev.12: 디자인 정리(D28, 사용자 요청). 카드·알약·그림자 제거, 모서리 2px, 교차 배경 띠 제거, 홈 섹션 리듬(96/40/120px, 4:8·전폭·5:7, 제목 위치 혼합), Hero 비대칭(12열: 글 1~8열, 그림 4~12열). Research는 번호 행 목록(`ResearchCard.astro`), Members·Facility는 구분선만(`MemberCard.astro`, `FacilityCard.astro`), 논문 `.tag` 밑줄 링크·`.chip` 밑줄 탭(`PubList.astro`), 햄버거 아이콘 box-shadow → 가상 요소(`Header.astro`), Faculty 타임라인 원형 점 → 각진 눈금. 고정 배경 `wash-blue.svg`·`wash-gold.svg`의 radial 그라디언트를 옅은 차가운 단색으로 교체(`background.yml`은 그대로). §8 방향·레이아웃·컴포넌트·금지 문구 수정.
- 2026-11-26 rev.13: Publications 개편(D29, 사용자 요청). 논문 항목을 블록형 3줄로(`PubItem.astro` 신설, DOI 링크 아이콘 인라인 SVG). 연도별 \| 저널별 보기 전환(`groupByJournal`, `?view=journal`), 10편씩 페이지네이션(`PUBS_PER_PAGE`, `?page=`), 분야 필터와 함께 동작(`PubList.astro` 스크립트, JS 없으면 연도별 전체 목록). i18n `publications.view_label/view_year/view_journal/pagination_label/page_n` 추가. Faculty 학력·경력·구성원 연구 주제에 `**…**` 굵게(`src/lib/inline.ts`, `TodoText` `bold`). `global.css`에 `[hidden]` 우선 규칙. §5.5 항목 형식·목록 동작, §6 굵게 규칙, §8 금지 예외 갱신.
- 2026-11-26 rev.14: 저자 접기(D30, 사용자 요청). 저자 10명 초과(`AUTHOR_FOLD_LIMIT`, `src/lib/publications.ts`) 논문은 앞 3명·숨은 구간의 구성원·…·마지막 저자만 보이고 "+N more/Show less" 버튼으로 펼침(`PubList.astro` 스크립트, `PubItem.astro` 버튼 스타일, i18n `publications.more_authors`·`show_less`). §5.5 저자 접기 줄 추가.
- 2026-11-26 rev.15: Contact 문의 폼 추가(D31, 사용자 요청). Web3Forms JSON POST(`src/views/ContactView.astro` 스크립트), `site.yml` `contact.form_key`(지금은 `[TODO]`라 폼 숨김), `src/lib/site.ts` 타입, i18n `contact.form_*`(en·ko). 라벨 위·밑줄 입력·직사각 버튼(D28 톤). 개인정보 안내문 초안(보유 기간 `[TODO]`, Q16). R9에 폼 활성화 조건, §5.8·§7.6·§13 갱신.
- 2026-11-26 rev.16: 논문 데이터 갱신(사용자 제공 bib, 2026-11-26 15:56). IF 를 JCR 2025 학술지 값으로 통일(소수 첫째 자리, JCR 미수록은 비움), `keywords`에 `selected` 8편, 저널 표기 통일. 저널별 보기는 `normalizeName` 키로 묶고 그룹 제목에 IF 표시(`groupByJournal` → `JournalGroup`, `PubList.astro`). `pubs-check`에 "journal 표기 불일치"·"같은 저널인데 IF 가 다름" 경고 추가. pubs:check 경고 93·오류 0, build 33페이지, check 통과.
- 2026-11-26 rev.17: 배포 전 자동 검사(사용자 요청). `.github/workflows/deploy.yml`에 `check` 잡(checkout → setup-node 24, npm 캐시 → `npm ci` → `pubs:check` → `build` → `check`) 추가, `build`는 `needs: check`, `deploy`는 `needs: build`. `on`에 `pull_request`(main) 추가 — PR 에서는 `check`만. concurrency 를 `deploy` 잡으로 이동. §7.5 한 줄, `docs/MAINTAINING.md` 1·7 갱신.
- 2026-11-26 rev.18: 개인정보 처리 안내 페이지(D32, 사용자 요청). `/privacy`·`/ko/privacy`(`routes.ts`, `RouteView`, `PrivacyView.astro`, `pages/{en,ko}/privacy.md`, i18n `nav.privacy`·`privacy.label`·`contact.form_privacy_link`), 푸터 링크(`site.yml` `nav.footer`). 문의 폼 동의 문구·안내문에서 링크. Markdown `{{site.…}}` 표식 플러그인(`remark-site-vars.mjs`, `astro.config.mjs`). 코드 점검: cookie·storage·분석·외부 스크립트 없음(구글 지도 iframe만). §4·§5.10·§7.6·Q17·§13 갱신, `docs/MAINTAINING.md` 3.7.
- 2026-11-26 rev.19: Faculty 대표 논문 2열 표시(사용자 요청). `selected` 8편(mun2019proteogenomic, chung2026macrophages, lim2017suppression, jang2020breast, choi2012quantitative, jiang2016arginylation, song2024proteogenomic, chamolstad2017p62) 확인(데이터 변경 없음). `SelectedPubs.astro` 신설 — 저널+연도 큰 글씨, 제1저자+교수님(굵게)+et al., 제목 전체 링크; `FacultyView`에서 `PubList` 대신 사용. `sanitizeTitle`을 `src/lib/publications.ts`로 옮겨 공용화(PubList 동작 그대로). §5.2 대표 논문 줄, `docs/MAINTAINING.md` 3.1.
- 2026-11-26 rev.20: Publications IF 기준 안내 문구(사용자 결정). 소개 문단 아래 작은 muted 한 줄(`PublicationsView.astro` `.pubs-if-note`, i18n `publications.if_note` en·ko). §5.5 IF 기준 줄, `docs/MAINTAINING.md` 3.1 IF 입력 안내.
- 2026-11-26 rev.21: Facility 장비 11종 추가(사용자 패치 `inbox/fsb-facility-equipment.patch`, `--ignore-whitespace` 적용 → `inbox/_done/`). `src/content/facility/{en,ko}/` 22개 파일(order 4~14, `photo: null`, `status: draft`, 현재 보유·운용 여부 `[TODO]`, Q3). build 35페이지·check 통과. §13 Facility, Q3 갱신.
- 2026-11-26 rev.22: Publications 저널명을 제목과 구분(사용자 요청). `PubItem.astro` `.pub__journal` 이탤릭 → `--accent`·600(밑줄·hover 없음), `.pub__ref` muted·400. 연도별·저널별·Research 상세 목록에 공통 적용(저널별 그룹 제목은 그대로). 대비 accent/bg 6.6:1·accent/surface 7.2:1. §5.5 항목 형식, §8 한 줄.
- 2026-11-26 rev.23: Members 카드 줄 정리(사용자 요청). `MemberCard.astro` — 연구 분야 줄 bold(700, ink; PI·일반·Alumni 공통, `**…**` 처리 유지), 모든 줄 line-height 1.5·줄 사이 6px, 세로 카드는 부모 격자 subgrid 6행에 줄을 고정(미지원 시 분야 줄 min-height 2줄), 글 묶음은 `display: contents`. `MembersView` `.member-grid` row-gap 6px. §5.6 한 줄.
- 2026-11-26 rev.24: Members 사진 자리 확인(사용자 요청). `MemberCard.astro` — 사진 자리를 항상 그리고 사진이 없으면 `--tint` 타일에 이니셜(mono, `aria-hidden`); rev.8의 compact 카드 "사진 없으면 칸 생략" 규칙 제거. 가짜 구성원 3명(phd·ms·undergrad, 사진 없음)으로 ko·en Members 페이지의 사진 자리·분야 bold·줄 정렬을 확인한 뒤 삭제(커밋 안 함). `docs/MAINTAINING.md` 3.2에 사진 안내가 이미 있어 그대로 둠. §5.6 한 줄.
- 2026-11-26 rev.25: Home 구성 변경(D33, 사용자 요청). `HomeView.astro` 재구성 — Selected papers(`PubList` 읽기 전용, `HOME_SELECTED_MAX`·`sortByYearIf`), People(PI 가로 카드 + 현재 구성원 4명 + 전체 보기), Join 밴드 모집 구분(`JoinBand` `items`, `[TODO]` Q5), Contact 요약(`ContactInfo.astro` 신설 — `ContactView`에서 주소·지도 블록을 옮김, 정규화한 dist 비교로 Contact 페이지 보이는 내용 동일 확인). Research 행에 키워드 한 줄(`ResearchCard` `showTags`, 홈만). News 4:8. i18n `home.*` 6개 추가. §3 D33, §5.1 갱신. 가짜 구성원 3명으로 확인 후 삭제.
- 2026-11-30 rev.26: 작업 폴더를 `D:\fsb_hompage` 로 이동(C: 바탕화면 복사본은 동일함을 확인한 뒤 휴지통으로). 기존 사이트 서버 파일 덤프(`D:\fsb_past_data`, 사용자 제공, 로컬 전용)를 참고 자료로 등록(§11). 코드·콘텐츠 변경 없음.
- 2026-12-16 rev.27: 졸업생 44명 반영(D34, 사용자 요청). 사용자 제공 엑셀 `inbox/members/alumni.xlsx`(옛 사이트 공개 정보 기반) → `src/content/members/<Surname-given>.md`(`role: alumni`, `left` 연도, `degree` 졸업 시점 최종 학위, `current_position`, `aliases: []`). `left` 를 연도만으로도 받도록 `src/content.config.ts` 수정(`z.coerce.string()` + `^\d{4}(-\d{2})?$`). 사용자가 직접 한 구성원 추가(`Oh-jaewon.md`)와 이름 철자 수정(`Kim-Ayoung.md` → `Kim-Ahyoung.md`)을 확인하고, `Oh-jaewon.md` 의 `role: Ph.D`(스키마 위반)를 `postdoc` 으로, `id` 를 파일명과 같게 고침. 오재원은 옛 사이트에 박사후연구원(2023~)으로 올라 있어 졸업생에서 제외. 엑셀 영문 이름이 빈 임현지는 옛 사이트 덤프의 "Hyun Ji Lim" 사용. 졸업 연도 불일치 1건(조영은: 옛 사이트 2023, 엑셀 2022 — 엑셀 따름). build 35페이지·check 통과(경고 1: 연구교수 `left` 없음). §3 D34, §6, §12 Q6, §13 Members, `docs/MAINTAINING.md` 3.2 갱신.
- 2026-12-16 rev.28: 졸업생 사진 43장 반영(D34, 사용자 요청). 옛 사이트 `public/member/alumni.htm`(없는 사람은 graduate.htm·current members.htm)의 "사진 + 이름" 묶음을 영문 이름으로 졸업생 파일과 매칭(자동 42장 + 임재민은 한글 이름 일치로 1장), 정사각(세로 사진은 위쪽 기준, 이준원만 아래쪽 기준) 최대 640px WebP 로 변환해 `src/assets/members/<id>.webp`(합계 약 0.8MB), 각 졸업생 파일의 `photo` 와 `source` 갱신. 전유진은 옛 사이트에 사진이 없어 이니셜 칸. 임재민의 영문 철자가 엑셀은 `Jae Min Lee`, 옛 사이트는 `Jae Min Lim` 으로 달랐음(rev.29 에서 정정). build·check 통과, 화면에서 43장 모두 로드 확인.
- 2026-12-16 rev.29: 임재민 영문 철자 정정(사용자 확인). 엑셀의 `Jae Min Lee` 는 오타이고 옛 사이트 표기 `Jae Min Lim` 이 맞음. `Lee-jaemin.md`·`Lee-jaemin.webp` 를 `Lim-jaemin` 으로 이름을 바꾸고 `id`·`name_en`·`photo`·`source` 수정. build·check 통과.
- 2026-12-16 rev.30: 구성원 `aliases` 를 논문 저자 표기와 대조해 생성(사용자 요청, D34 ⑤). 졸업생 44명과 현재 구성원 5명(PI 제외 49명)의 `aliases` 갱신. 구성원(PI 제외)으로 굵게 표시되는 저자 표기는 269개(연도별·저널별 두 보기를 함께 그리는 화면 기준 920개, PI 제외 전 기준값 447개). 기존 `Park SH`(박서현)는 본인 이름이 논문에 없고 다른 사람 논문 9편과 겹쳐 `Park, Seohyeon` 으로 교체, `Oh JW`(오재원)는 본인 이름 17건 대 겹침 1건이라 유지. `Lee, Jeong Hwa` 는 이정화(Jung Hwa Lee)의 로마자 변형으로 추가(논문 10편이 재학 기간과 일치). 같은 이니셜을 쓰는 다른 저자가 있는 졸업생(예: Kim HS, Jung JH, Jung JW)은 이니셜 별칭 없음. bib 에서 이름을 찾지 못한 5명(허재영, 전유진, 오지은, 서민경, Pham Thu Huyen)은 이름 전체 별칭만 넣음. build·check 통과. `docs/MAINTAINING.md` 3.2 갱신.
- 2026-12-18 rev.31: 졸업생 카드 정리(사용자 요청, D34 ③). 카드의 "Alumni" 라벨을 없애고(`MemberCard.astro`), 최종 학위 한 줄이던 `degree` 를 연구실에서 한 과정을 모두 적는 `programs` 목록(`ms`·`phd`·`postdoc`·`research_professor`, `src/content.config.ts`)으로 대체. 엑셀 학력 줄에서 학사와 다른 학교 과정을 빼고 졸업생 44명 파일 갱신(`[ms]` 23명, `[ms, phd]` 12명, `[phd]` 6명, `[postdoc]` 2명, `[research_professor]` 1명). 다른 학교 과정을 뺀 사람: 한빛나라·김효선(건국대 생명공학과 석사), 허재영(서울대 박사), 이재원(오사카대 석·박사). 카드 표시는 3행 "M.S. · Ph.D. 2019"(국문 "석사 · 박사"), 4행 "Now: …". i18n `members.program.*` 추가, `members.role.alumni` 삭제. `docs/MAINTAINING.md` 3.2 갱신. 개발 서버는 스키마를 바꾼 뒤 `.astro/data-store.json` 캐시가 옛 모양으로 남아 과정이 비어 보일 수 있어 그 파일을 지우고 다시 띄우면 됨(빌드와 배포는 영향 없음).
- 2026-12-31 rev.32: Research 를 한 페이지로(D35, 사용자 요청). 분야별 상세 페이지 12개(en·ko)를 없애고(`ResearchDetailView.astro` 삭제, `routes.ts`·`RouteView.astro`·`[...path].astro` 정리, 35 → 23페이지) Research 페이지에 분야마다 요약 글과 그림만 표시(`ResearchArea.astro` 신설, `ResearchIndexView.astro`). 그림은 논문 목록의 연구실 논문 가운데 CC BY 4.0 논문에서 가져옴: 분야 키워드가 있는 98편의 라이선스를 Europe PMC 로 조회하고 PMC 전문의 `<license>` 로 다시 확인한 뒤, 출판사 사이트의 그림 파일을 받아 폭 1600px WebP 로 변환(자르지 않음, §5.3 표). 질산화 단백질 분야는 재사용 가능한 논문이 없어 자체 모식도 + `[TODO]`. 요약 글은 기존 사이트 덤프의 연구 소개와 그림 논문의 초록을 바탕으로 새로 씀(en·ko 12개 파일, draft). `Figure.astro`: 출처(DOI)·라이선스 링크, 큰 그림 열기(`zoom`), 캡션 합자 끔("(c)" 가 © 로 보이던 문제). 스키마: 그림에 `doi`·`license_url` 추가, `workflow` 삭제(`research-common-workflow-01.svg` 삭제). 홈 연구 행과 논문 목록의 분야 링크는 `/research#<slug>` 로. i18n `research.*` 정리(상세용 문구 9개 삭제), `figure.open_full` 추가. `check.mjs`: 논문 그림 `doi`·`license_url` 권장 경고, `figures` 가 빈 분야 경고. `background.yml`: `dots-wave.svg` 를 Research 페이지에서 뺌(요약 글과 겹침). build 23페이지·check·pubs:check 통과, `[TODO]` 107 → 85건. §3 D5·D35, §4, §5.1~§5.3, §5.5, §6, §9, Q7, §13, `docs/MAINTAINING.md` 3.4 갱신.
