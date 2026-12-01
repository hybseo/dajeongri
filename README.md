# 다정리

생전정리 무료 정보·체험 사이트입니다. 엔딩노트 작성기, 체크리스트, 3분 진단, 상속 기한 계산기,
나에게 필요한 사후 절차, 부고 문자 만들기, 유족 해지·신고 체크리스트, 휴대폰 잠금 카드·지갑 긴급 카드,
정리 가이드를 제공합니다.

서치잡(searchjob.co.kr)과 같은 구조입니다. 아스트로(Astro)로 정적 사이트를 짓고,
클라우드플레어가 저장소를 받아 `npm run build` 로 빌드해서 `dist` 를 내보냅니다.

## 원칙

- **입력 내용을 서버로 보내지 않습니다.** 모든 도구는 사용자 브라우저 안에서만 동작하고,
  Word 파일과 캘린더 파일도 브라우저에서 만듭니다. 서버 저장, 회원가입, 상담 신청 폼 등을
  넣을 때는 개인정보 안내(/privacy)와 개인정보 처리 의무를 먼저 다시 검토합니다.
- **개인정보를 받지 않습니다.** 상담 신청, 운영자 소개, 유료 상품은 아직 없습니다(사이트맵 2단계).
- **확인한 정보만 씁니다.** 가이드마다 확인일과 출처를 둡니다. 내용 확인일: 2026년 10월 27일.
- **법률 출처는 국가법령정보센터로 씁니다 (2026-10-27 베타 검수 후 결정).** 법과 제도에 관한 내용의 출처는
  국가법령정보센터의 조문·판례·헌재결정례 주소로 겁니다. 주소 형식:
  `https://www.law.go.kr/법령/민법/제1019조`, `https://www.law.go.kr/판례/(2003다30968)`,
  `https://www.law.go.kr/헌재결정례/(2020헌가4)`. 법무사 위키, 비공식 조문 사본은 쓰지 않습니다.
  절차 안내는 찾기쉬운 생활법령정보·정부24·각 공공기관, 법령에 없는 사실(통계, 시범사업 등)만
  언론 보도로 쓰고 "○○ 보도"라고 표시합니다.
- **문의:** 사이트 문의 메일은 dajeongri@gmail.com 하나입니다(2026-12-01 통일). 하단 문의처(Base.astro), 오류 제보 링크(ReportLink.astro), 개인정보 안내(/privacy)가 모두 이 주소를 씁니다.

## 디자인 (2026-10-27 개편, 최종 시안)

- 바탕·색: 흰 바탕, 남색(#2C5282 주 버튼 / #1E3A5A 제목·로고), 호박색(#E8A13A 포인트, #A35A0C 작은 강조 글자 — 2026-10-27 접근성 대비 4.5:1 맞추려고 #B5650F에서 조정),
  크림색(#FFF4E6 그림 칸), 민트(#2E9D7B 완료·안심), 연회색(#F5F7F9 구역). 값은 `src/styles/global.css` 맨 위.
- 호박색 쓰는 곳 (2026-11-01 정리): 급한 분 입구("가족을 떠나보냈어요" 단추·칸·떠나보낸 뒤 묶음), 진행률, 로고 점, 그림, 주의 상자(.notice), 기한 표시.
  작은 머리글(.kicker)·경로(.crumb)·검색 결과 묶음 이름·엔딩노트 단계 표시는 남색(#2C5282), "새 기능" 표시는 민트.
- 출처 목록: `src/components/SourceList.astro` ("기관 – 제목"을 나눠 카드로). 가이드·원고 페이지·기관 모음·기한/상속세 계산기가 함께 씀.
- 글꼴: 프리텐다드(SIL OFL 1.1) 한 가지. `public/fonts/pretendard/` 에 넣어 두었고(글자 조각 92개),
  화면에 필요한 조각만 받습니다. 오프라인 저장 목록에서는 빼고, 쓴 조각만 그때그때 저장합니다(`pwa.mjs`).
- 그림: `public/illust/*.svg` 13장(2026-11-16 휴대폰 첫 화면용 가로 그림 `hero-wide` 추가). 부모님(흰머리·안경·가디건)과 자녀(검은 머리·하늘색 스웨터) 두 사람이
  모든 장면에 같은 모습으로 나옵니다. 고칠 때는 `python3 tools/illust.py` 를 고쳐 다시 실행합니다(svg 직접 수정 금지).
- 로고·앱 아이콘·파비콘·공유 썸네일: `node tools/make-icons.mjs` (작업 컴퓨터의 playwright 사용).
- 머리말: 로고 · 처음 오셨나요 · 정리 도구 · 정리 가이드 · 떠나보낸 후 · [가족을 떠나보냈어요 →](첫 3일 안내) · [가 / 가+].

## 페이지 (71개)

| 묶음 | 주소 | 만드는 곳 |
|---|---|---|
| 첫 화면 | `/` | `src/pages/index.astro` (2026-11-16 개편: 큰 문구·다정한 설명·검색칸과 그림(PC 식탁 그림, 휴대폰 가로 그림 `hero-wide.svg`) → 많이 찾는 것 바로가기 4개(장기요양·장례식장 찾기·사망신고와 재산 조회·상속세 가늠 계산기, 고른 근거는 파일 안 `quick` 주석) → 단계별로 찾기 5개 지점(처음엔 접힘, 누르면 그때 할 일을 순서대로) → 3분 진단·도구/가이드 전체 → 확인한 정보만 → 설치. 엔딩노트 칸과 도구 목록은 위와 겹쳐서 뺌) |
| 시작하기 | `/start/`, `/start/me/`, `/start/parents/`, `/start/urgent/` | 원고 데이터 → `src/pages/[...slug].astro` |
| | `/start/after/` | `src/pages/start/after.astro` (떠나보낸 후로 안내) |
| 3분 진단 | `/check/` | `src/pages/check.astro` (질문 3개 → 할 일 순서. 규칙은 파일 안 `build()`) |
| 정리 도구 | `/tools/` | `src/pages/tools/index.astro` (세 묶음 카드) |
| | `/checklist/`, `/note/` | 각자의 파일 |
| | `/tools/deadlines/` | `src/pages/tools/deadlines.astro` + `src/components/DeadlineCalc.astro` + `src/scripts/deadlines.js` |
| | `/tools/obituary/` | `src/pages/tools/obituary.astro` |
| | `/tools/after-checklist/` | `src/pages/tools/after-checklist.astro` (항목: `src/data/after-checklist.js`) |
| | `/tools/my-procedures/` | `src/pages/tools/my-procedures.astro` (같은 항목 중 `need` 조건으로 고름, 체크 표시는 위 체크리스트와 공유) |
| | `/tools/cards/` | `src/pages/tools/cards.astro` (휴대폰 잠금 카드·지갑 긴급 카드 인쇄. 입력 저장·전송 없음, 잠금 번호는 입력받지 않음) |
| | `/tools/print/` | `src/pages/tools/print.astro` (항목은 작성기와 같은 `src/data/note.js`) |
| | `/tools/inheritance-tax/` | `src/pages/tools/inheritance-tax.astro` + `src/scripts/inheritance-tax.js` (상속세 가늠 계산기, 2026-10-27 추가. 입력 저장·전송 없음) |
| | `/tools/funeral-homes/` + 시도별 17개 (`/tools/funeral-homes/seoul/` 등) | `src/pages/tools/funeral-homes/index.astro`, `[sido].astro` + `src/data/funeral-homes.js`·`.json` (장례식장 찾기, 2026-11-16 추가. 아래 "장례식장 찾기 자료") |
| 정리 가이드 | `/guide/` | `src/pages/guide/index.astro` (묶음: `src/data/guides.js`) |
| | `/guide/will/` 등 먼저 만든 4개 | `src/pages/guide/*.astro` |
| | 새 가이드 2개 (2026-10-27): `/guide/burial/`(묘지와 안치), `/guide/living-alone/`(혼자 사는 분) | 원고 데이터 → `[slug].astro`. `/guide/funeral-cost/` 에 비용 한눈표 추가 |
| | 원고에서 옮긴 11개 + 새 2개 | 원고 데이터 → `src/pages/guide/[slug].astro` |
| | `/guide/inheritance-tax/` (상속세, 2026-10-27 추가) | 원고 데이터 → `[slug].astro` |
| | `/guide/find-estate/` (갑자기 떠나셨을 때 재산과 빚 찾기·사고사일 때 배상금, 2026-10-27 추가) | 원고 데이터 → `[slug].astro`. 한 달 안에·상속 절차·상속포기 가이드·유족 체크리스트에서 연결 |
| | `/guide/care-home/` (요양원과 요양병원, 장기요양 등급, 2026-10-28 추가) | 원고 데이터 → `[slug].astro`. 원고에 `checked` 를 적으면 그 가이드의 확인일로 표시(없으면 2026-10-27). 같은 날 연명의료 가이드에 콧줄·안락사, 장례 비용 가이드에 수의·장례용품 꼭지 추가 |
| 사이트 검색 | `/search/` (2026-10-28 추가) | `src/pages/search.astro` + `src/scripts/search.js`, 색인은 빌드 때 `search-index.mjs` 가 만듦. 머리말 돋보기, 첫 화면·가이드 목록·404 검색칸(`src/components/SearchBox.astro`) |
| 떠나보낸 후 | `/after/` 외 5개 | 원고 데이터 → `[...slug].astro` (`/after/` 에는 기한 계산기가 들어감) |
| 다정리 안내 | `/about/`, `/glossary/` | 원고 데이터 → `[...slug].astro` |
| | `/faq/`, `/links/` | 각자의 파일 (내용: `src/data/extra.json`) |
| | `/app/`, `/privacy/`, `/offline/`, 404 | 각자의 파일 |

**원고 데이터**: `src/data/content.json`. 페이지 원고(제목, 검색 설명, 본문 블록, 출처)가 들어 있습니다.
글을 고칠 때는 이 파일의 해당 페이지를 고치면 됩니다. 블록 종류는 `src/components/Blocks.astro` 맨 위 주석 참고.

## 장례식장 찾기 자료 (2026-11-16)

- 원자료: 공공데이터포털 「보건복지부_장례식장 현황」 파일데이터(https://www.data.go.kr/data/15143467/fileData.do). 기준일 2026-04-01, 1,080곳, 1년에 한 번 갱신, 이용허락범위 제한 없음. 2026-11-16에 받았습니다.
- 가격은 원자료에 없습니다. e하늘 장사정보시스템에는 일반에 열린 오픈API가 없고(2026-11-16 확인), 진흥원의 전국 가격 파일은 2023년 6월에서 멈춰 있어 싣지 않았습니다. 화면에서 e하늘 가격 목록으로 안내합니다.
- 새 자료로 바꾸기: 포털에서 CSV를 받아 `python3 tools/funeral-homes-import.py 받은파일.csv 기준일(YYYY-MM-DD)`. 시도 이름이 바뀌면 `src/data/funeral-homes.js` 의 `SIDO` 에 더해야 빌드됩니다(시도 주소 slug 는 바꾸지 않음).
- 카드의 "가격 보기(e하늘)": e하늘 장례식장 목록에서 이름·주소·전화·시설번호만 받아(`src/data/ehaneul-facilities.json`, 1,083곳, 2026-11-16, 가격은 받지 않음) `python3 tools/funeral-homes-match.py` 로 맞춘 번호(`eh`)로 그 장례식장 가격 화면을 바로 엽니다. 1,074곳 연결, 6곳은 e하늘 목록에 없어 "e하늘에서 찾기"(목록 화면)로 안내. 주소 끝 `sanbundiv=N` 이 빠지면 화면은 열려도 가격이 안 불러와집니다. 자료를 새로 받으면 import 다음에 match 를 꼭 다시 돌리세요.
- 원자료 홈페이지 칸에는 점이 빠진 주소·전화번호가 섞여 있어, 주소 꼴인 것만 링크로 씁니다(`webUrl`). 빈소·안치·주차 0은 화면에 보이지 않습니다.
- 시도별 페이지는 오프라인 미리 받기 목록에서 뺐습니다(`pwa.mjs`). 한 번 연 지역은 그때 저장됩니다. 카드 묶음은 사이트 검색 색인에서 빼고(data-nosearch) 시군구 제목만 남깁니다.
- 연결: 정리 도구(떠나보낸 뒤 묶음), `/guide/funeral-cost/`(가격 공개 꼭지 아래·맨 끝 버튼), `/after/first-days/`(장례식장과 비용), 사이트맵.

## 상속 기한 계산 규칙

`src/scripts/deadlines.js` 맨 위 주석에 있습니다. 민법 제157조(첫날 불산입), 제160조(월 단위 만료),
제161조(토·일요일이면 다음 날)를 따르고, 공휴일은 반영하지 않습니다(화면에 안내).
안심상속 원스톱서비스 신청 기한은 법정 기간이 아니라서 주말이어도 미루지 않습니다.
상속세는 돌아가신 분이나 상속인이 외국에 주소를 둔 경우 9개월(상속세 및 증여세법 제67조제4항),
취득세는 외국에 주소를 둔 상속인이 있는 경우에만 9개월(지방세법 제20조)이라 체크 칸을 둘로 나눴습니다.
날짜 확인: 돌아가신 날이 미래이거나 "안 날"이 돌아가신 날보다 앞서면 계산하지 않고 안내합니다.
"휴대폰 달력에 저장"에는 아직 지나지 않은 마감만 넣고, 달력 파일은 표준(RFC 5545)대로 75바이트마다 줄을 접습니다(`foldICS`).

## 상속세 가늠 계산 규칙 (2026-10-27)

`src/scripts/inheritance-tax.js` 맨 위 `LAW` 에 숫자가 모여 있습니다. 상속세 및 증여세법(법률 제21219호, 2026.1.1. 시행)과
시행령 제9조·제17조를 국가법령정보센터에서 2026-10-27에 확인했습니다. 과세가액(제13조) → 공제(제18~24조) → 세율(제26조)
→ 증여세액 공제(제28조) → 신고세액 공제 3%(제69조) 순서. 장례비는 500만~1천만 원 + 봉안 500만 원, 배우자 공제는
max(5억, min(실제 받는 금액, (A+C)×법정상속분, 30억)). 단순화한 것(재산 평가, 가업·영농·장애인 공제, 유증, 할증,
배우자 사전증여 E)은 화면 "이 계산기가 넣지 않은 것"에 적어 두었습니다. 법이 바뀌면(유산취득세 개편안 등)
`LAW`, 계산식, `/guide/inheritance-tax/`(content.json) 를 함께 고치고 확인일을 바꾸세요.

## 공통 기능

- 사이트 검색(2026-10-28): 빌드가 끝나면 `search-index.mjs` 가 dist 의 모든 페이지 본문을 소제목 단위로 모아
  `dist/search-index.json`(약 60KB)을 만들고, `/search/` 가 이 파일로 기기 안에서 찾습니다(서버 없음, 오프라인 가능).
  - 띄어쓰기 무시, 조사·말끝 떼기("돌아가셨어요"→"돌아가"), 비슷한 말 묶음(`src/scripts/search.js` 의 `SYNONYMS`),
    꼭 필요하지 않은 말(`OPTIONAL`: "방법·어떻게·뭐부터" 등)과 흔한 말("정리")은 필수에서 제외, 띄어 쓴 말이 사이트에 붙여 쓴 말로 있으면 한 낱말("유언 장"→"유언장"),
    한 글자 자음·모음만 틀린 오타는 고쳐 찾고 화면에 알림("상속포끼"→"상속포기"), 가족을 막 떠나보낸 분의 말("어제 돌아가셨는데…")에는 첫 3일 안내를 맨 앞에(`PINS`).
    모든 낱말이 든 글이 없으면 일부 낱말 결과를 안내와 함께 보여 줌. 검색어 시험 목록(사용자 유형별 127개, 2026-10-28)에서 126개가 기대 결과 3위 안. 결과는 소제목으로 바로 이동(#주소 규칙은 `search-index.mjs` 주석).
  - 색인에서 빼고 싶은 묶음은 `data-nosearch` 를 붙입니다(가이드의 "함께 쓰면 좋은 도구" 등). "자주 찾는 말"은 `POPULAR`.
  - 원고 페이지(떠나보낸 뒤 등)의 소제목에는 `s1, s2 …` id 를 붙입니다(`Blocks.astro` 의 `autoId`).
  - 자주 묻는 질문은 `/faq/#q3` 처럼 들어오면 그 질문이 펼쳐집니다.

- 글자 크게 보기: 머리말의 "가+" 버튼. 설정은 그 기기에만 기억.
- 가족에게 보내기: 가이드·시작하기·떠나보낸 후 페이지. 휴대폰 공유 기능 또는 주소 복사.
- 휴대폰 하단 탭: 처음 · 엔딩노트 · 정리 도구 · 가이드.
- 엔딩노트 작성기: 왼쪽 13단계 · 가운데 한 칸씩 · 오른쪽 Word 미리보기 · 위 진행률과 저장 표시. 자동 저장은 하지 않습니다(함께 쓰는 컴퓨터 배려).
  - 로그인 없이 기기 옮기기(2026-10-27): 내려받는 Word 파일 안에 `dajeongri/note.json`(이어 쓰기 정보)을 함께 넣고
    `_rels/.rels`에 등록합니다. "내 파일 불러오기"로 그 파일을 고르면 기기 안에서 읽어 되살립니다(src/scripts/note-docx.js readNoteFile).
    Word에서 고쳐 다시 저장한 파일은 이 정보가 빠질 수 있어 안내 문구를 띄웁니다.
  - 저장하지 않은 내용이 있으면 창 닫기 경고(beforeunload). 임시저장 뒤 "파일로도 받아 두세요" 안내, 아이폰 사파리는 7일 보관 한계 안내.
  - 쓰는 동안에는 그 창(탭) 안에만 자동 보관(sessionStorage, 키 `dajeongri-note-v1-tab`). 새로고침·휴대폰이 페이지를 다시 불러와도 되살리고, 창을 닫으면 브라우저가 지움. 기기에 남는 저장은 "이 기기에 임시저장"을 눌렀을 때만(localStorage).
  - "해마다 다시 보기" 달력 파일(.ics, 1년 뒤부터 매년, 노트 내용 없음). 통계 이벤트: note_import, note_import_fail, note_reminder.
  - 방침: 회원가입·로그인을 두지 않습니다(개인정보를 서버에 두지 않기 위해).
- 가이드 공통 틀(`src/layouts/Guide.astro`): 맨 위 그림, 확인일·출처 수 배지, 소제목으로 만든 "이 가이드의 순서", 함께 쓰면 좋은 도구.
- 화면 밀림(CLS) 줄이기(2026-10-28, Cloudflare 실측에서 검색 화면 0.62 "나쁨"): 가이드 "이 가이드의 순서"는 빌드 때 만들고(예전엔 화면을 연 뒤 스크립트가 넣어 본문이 밀림), 3분 진단 첫 질문(`src/data/check.js`)과 엔딩노트 첫 칸·이전/다음 버튼은 처음부터 그려 두고, 검색 화면은 결과가 늦게 떠도 꼬리말이 올라와 보이지 않게 화면 높이만큼 자리를 잡음. 남은 밀림은 글꼴(Pretendard)이 늦게 받아질 때 글줄이 바뀌는 것(엔딩노트 첫 화면 등).
- 오류 제보 링크(2026-10-28, `src/components/ReportLink.astro`): "참고한 자료"가 있는 가이드·떠나보낸 뒤 페이지와 상속 기한 계산기·상속세 계산기·공식 기관 모음 끝에 "내용이 바뀌었거나 틀린 곳을 보셨나요? 알려 주세요". 누르면 이용자의 메일 앱이 열리고 제목·본문에 페이지 이름과 주소가 미리 적힘(사이트가 따로 보내는 것 없음). 받는 주소는 개인정보 안내의 문의 메일과 같게 유지.
- 원고 페이지(`[...slug].astro`)도 원고에 `checked` 를 적으면 "참고한 자료" 확인일로 표시(없으면 2026-10-27). 2026-10-28: `/after/first-days/` 에 돌아가신 곳별 첫 행동 표(#where: 병원·집·갑자기/사고·요양원·해외), `/after/first-month/` 에 안심상속으로 되는 것/따로 할 것 표(#safe-scope)와 신청 자격 추가.
- 웹앱(PWA): 홈 화면 설치, 인터넷 없이 작동. `pwa.mjs`, `src/sw-template.js`, `public/manifest.webmanifest`.
  서비스 워커는 서버가 `Vary` 머리말을 붙여도 저장본을 찾도록 `ignoreVary` 를 씁니다.

## 접근성 (2026-10-27 마지막 베타 검수)

- axe-core 자동 검사(WCAG 2 A·AA, best-practice) 48개 페이지 PC·휴대폰 위반 0건.
- 옆으로 밀리는 표는 `tabindex="0" role="region"`과 이름을 붙여 키보드로 움직일 수 있게 했습니다.
- 3분 진단은 답을 고르면 다음 질문 제목으로 키보드 위치를 옮깁니다.

## 오프라인 미리보기 꾸러미

```bash
npm run preview:offline
```

`preview-offline/다정리_미리보기/` 가 생깁니다. 이 폴더를 통째로 다른 컴퓨터에 옮겨
"여기를 두 번 누르세요.html" 을 열면, 웹서버 없이 모든 페이지와 도구를 확인할 수 있습니다.
(링크를 상대 주소로 바꾸고 스크립트를 페이지 안에 묶어 넣은 확인용 복사본입니다. 실제 사이트와 별개이며
저장소에는 올리지 않습니다. 화면 맨 위에 "오프라인 미리보기" 줄이 보입니다.)

## 주소 (2026-10-27 설정)

- 대표 주소: **https://dajeongri.com** (`astro.config.mjs` 의 `site`, `public/robots.txt` 의 Sitemap 줄)
- 도메인 등록: 가비아, 2026-10-27 (RDAP 조회로 확인). dajeongri.co.kr 은 이날 기준 미등록.
- 주소 연결: 클라우드플레어에 dajeongri.com 을 추가하고, 가비아에서 네임서버를 클라우드플레어가 알려 주는 값으로 바꾼 뒤,
  이 사이트(Worker)에 사용자 지정 도메인으로 dajeongri.com 과 www.dajeongri.com 을 연결합니다.
  www 는 클라우드플레어 "리디렉션 규칙"으로 https://dajeongri.com 으로 301 이동시킵니다.

## 방문 통계와 검색 등록 (2026-10-27)

| 항목 | 상태 | 위치·방법 |
|---|---|---|
| 방문 통계 | 켬. 구글 애널리틱스 4, 측정 ID `G-64GMVXVKCR` | `src/site.js` 의 `GA_ID`. 계정 "다정리" → 속성 "다정리 웹사이트". 끄려면 값을 비웁니다. 개인정보 안내(/privacy)는 이 값에 따라 자동으로 바뀝니다. |
| 기능 사용 횟수 | 켬 (사건 이름만) | `src/scripts/analytics.js` 의 `track`. 엔딩노트 작성 시작·Word 내려받기·인쇄, 체크리스트·빈 노트 인쇄, 기한 계산·캘린더 저장, 부고 문안 복사·공유·문자, 가족에게 보내기, 글자 크게, 앱 설치, 첫 화면 바로가기(`home_quick_carehome`·`_funeral`·`_death`·`_tax`)와 단계 펼치기(`home_stage_healthy`·`_care`·`_urgent`·`_days`·`_months`) — 2026-11-16 추가, 2~4주 뒤 바로가기를 고르는 근거로 씀 |
| 사이트 검색어 | 켬 (2026-10-28 대표 결정) | `view_search_results` 의 `search_term`, 결과 없으면 `search_no_result` 의 `no_result_term`. 숫자는 #, 메일 주소는 (메일)로 바꿔 보냄(`maskTerm`). 검색 화면 주소의 `?w=` 는 페이지 주소 통계에서 뺌(`Base.astro` 의 `page_location`). 개인정보 안내에 적음 |
| 애널리틱스 설정 (2026-10-28) | 내부 트래픽 제외 · 주요 이벤트 · 검색 | 대표 컴퓨터 IP(116.121.208.187/32)를 내부 트래픽으로 지정하고 Internal Traffic 데이터 필터 "사용 중"(IP가 바뀌면 규칙도 고칠 것). 주요 이벤트: check_done, deadline_ics, note_download, tax_calc. 향상된 측정의 "사이트 검색" 자동 감지는 끔(3분 진단 `?s=` 가 검색으로 잘못 잡히던 문제). 향상된 측정의 "양식 상호작용"(form_start·form_submit)도 끔(2026-11-01: 검색칸·엔딩노트 입력 반응 속도 때문. 검색어·엔딩노트 시작·다운로드는 사이트가 직접 보내므로 잃는 수치 없음). 맞춤 측정기준 "결과 없는 검색어"(no_result_term), "사이트 검색어"(search_term, 2026-10-28 추가: 이날부터 검색어별로 보고서에서 볼 수 있음) |
| 구글 서치콘솔 | 등록 완료, 사이트맵 다시 제출(개편 후 페이지 45개 확인). 2026-10-27 색인 요청: `/`, `/check/`, `/note/`, `/tools/`, `/guide/`, `/guide/burial/`, `/guide/living-alone/` | 도메인 속성. 소유확인은 클라우드플레어 DNS 의 TXT 기록(`google-site-verification=...`)으로 했으므로 사이트 코드에는 없습니다. **그 TXT 기록을 지우면 확인이 풀립니다.** |
| 네이버 서치어드바이저 | 등록·소유확인 완료, 사이트맵 제출 (2026-10-27) | `src/layouts/Base.astro` 머리말의 `naver-site-verification` 메타(값 babd2aa2…). **지우면 확인이 풀립니다.** 사이트맵 https://dajeongri.com/sitemap.xml 제출. 2026-11-17 네이버 `site:dajeongri.com` 검색 결과가 첫 화면 1개뿐이라 RSS 추가(아래). |
| RSS 피드 (2026-11-17) | https://dajeongri.com/rss.xml — 네이버 서치어드바이저 "요청 → RSS 제출"용 | `rss.mjs`(빌드 끝에 사이트맵 주소마다 페이지 제목·설명을 읽어 만듦, 첫 화면·개인정보 안내 제외). 글 날짜는 `src/data/rss-dates.json`(처음 올린 날). **새 페이지를 만들면** 빌드 뒤 `python3 tools/rss-dates.py` 로 날짜를 채워 함께 올릴 것 — 날짜가 없으면 RSS 에서 빠지고 빌드 기록에 경고. 모든 페이지 머리말에 `<link rel="alternate" type="application/rss+xml">` |
| AI 검색 대비 (2026-12-01) | 가이드 20편 맨 위 "한눈에 보기"(질문 + 두세 문장 답), 가이드마다 JSON-LD(Article·FAQPage), https://dajeongri.com/llms.txt | 질문·답은 `src/data/guide-answers.js` — **가이드 본문의 숫자·기한을 고치면 여기 답도 같이 고칠 것**(답은 본문에 있는 내용만). 상자와 JSON-LD는 `src/layouts/Guide.astro`, llms.txt 는 `llms.mjs`(빌드 끝에 사이트맵 기준으로 만듦, 장례식장 시도별 페이지는 생략). 2026-11-24~30 주에 ChatGPT 를 거친 첫 방문자가 있어서 추가 |
| 전수 조사 반영 (2026-12-01) | 문의 메일 하나로(dajeongri@gmail.com), 장례식장 홈페이지 보정(없어진 주소 49개 숨김, https 되는 187개 주소는 https로, e하늘 기준 새 이름 12곳 + 옛 이름 괄호), 유언·상속 순위 가이드에 "상속권 상실 선고"(민법 제1004조의2), 큰 글자 모드에서 본문 최소 18px, 검색 "장례식장"→장례식장 찾기·"장례식장 비용"→장례 비용 가이드, 사이트맵 lastmod, "새 기능" 표시 30일 뒤 자동으로 빠짐, PC 메뉴 "떠나보낸 뒤 할 일", "돌아가신 달의 말일"로 용어 통일 | 장례식장 보정은 `src/data/funeral-homes-fixes.json`(원자료를 새로 받아도 그대로 적용, 새 자료 받을 때 다시 확인). 큰 글자 보정은 `Base.astro` 글자 크기 스크립트(applyMinFont), lastmod 는 `sitemap-lastmod.mjs`(가이드 "내용 확인"·"확인일"·"시행일" 날짜, 날짜 없는 페이지는 넣지 않음), 새 기능 표시는 `tools/index.astro`(rss-dates.json 의 처음 올린 날 + 30일) |

## 직접 돌려 볼 때

```bash
npm install
npm run dev               # http://localhost:4321
npm run build             # dist/ 생성 (클라우드플레어가 하는 것과 같음)
npm run preview:offline   # 오프라인 미리보기 꾸러미
```
