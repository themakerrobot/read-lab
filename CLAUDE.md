# CLAUDE.md — Read Lab

어린이·청소년용 이야기(탈무드, 이솝우화, 전래동화, 세계 명작 등)를 그림책처럼 보여 주고, 등장인물마다 다른 AI 목소리로 읽어 주는 정적 웹앱입니다. 음성은 미리 만든 파일을 받아 쓰고, 목소리를 바꾸면 기기 안(브라우저)에서 합성합니다. 서버나 빌드 단계는 없습니다.

- 표시 이름: **Read Lab** (한글·영문 모드 공통)
- 페이지: https://themakerrobot.github.io/read-lab/
- 자세한 기술 내용: `docs/TECH.md`, 이야기 파일 형식: `stories/_format.md`

## 저장소 이력과 범위

- 2026-12-06에 `yjworks/story-play`(화면 제목 "이야기 극장")의 전체 기록을 가져와 새로 만든 저장소입니다. 이름 변경과 주소 변경 커밋 두 개만 더했습니다.
- 이 저장소는 **독립된 새 GitHub Pages 사이트**로 운영합니다. `story-play` 쪽으로 변경을 동기화하지 않고, `story-play`를 읽거나 고치지도 않습니다. `story-play`는 따로 계속 운영됩니다.

## 배포

- Settings → Pages: Deploy from a branch, `main` / `(root)`. `main`에 push하면 1~2분 안에 반영됩니다.
- `.nojekyll`이 있어야 합니다(밑줄로 시작하는 파일과 `vendor/` 그대로 서빙).
- GitHub Pages는 COOP/COEP 헤더를 못 줍니다. 그래서 `coi-sw.js`(서비스 워커)가 같은 사이트 응답에 헤더를 붙여 `crossOriginIsolated`를 켭니다(WASM 멀티스레드). 첫 방문 때 한 번 자동 새로고침됩니다. 이 워커는 앱 파일을 매번 `no-cache`로 다시 확인합니다.

## 파일을 어디서 받는가 (Pages 사용량)

| 항목 | 받는 곳 | 비고 |
|---|---|---|
| `index.html`, `app.js`, `style.css`, `tts*.js`, `voice.js` | Pages | 약 130KB |
| `stories/index.js`(색인) | Pages | 약 850KB(압축 전송 약 170KB), 처음에 이것만 받음 |
| 이야기 본문 `stories/*.js` | Pages | 열 때 그 파일 하나만 받음 |
| 글꼴 `vendor/fonts/` (`Noto Sans KR`, `Jua`) | Pages | `unicode-range` 조각, 쓰인 글자 조각만 받음 |
| 배경 그림 `art/bg/*.svg` | Pages | 배경 8종 × 10장, 모두 약 450KB. 연 이야기에서 보는 쪽의 그림(장당 2~6KB)만 받음 |
| 인물 3D 그림 `art/emoji/*.webp` | Pages | Fluent Emoji 3D(MIT), 이야기·등장인물 표·배경 생물에 쓰인 690장쯤 약 3MB. 연 이야기의 인물 2~4장(장당 약 4KB)만 받음 |
| 배경음악 `bgm.js` | Pages | 음원 파일 없음. Web Audio로 직접 연주(약 40KB 코드) |
| 효과음·자연 소리 `sfx.js` | Pages | 음원 파일 없음. Web Audio로 직접 합성(약 13KB 코드) |
| three.js 0.187.0 (3D 장면) | jsDelivr 먼저 → 실패 시 `vendor/three/` | 약 2.1MB. 이야기를 처음 열 때 받음(3D를 끄면 안 받음) |
| 모래그림 `sand.js`, `sand/kit.js`, `sand/<id>.js` | Pages | 약 40KB + 연 이야기의 장면 5~10KB. 그림 파일 없음 |
| 영상(MP4) 저장 `video.js`, `vendor/mp4-muxer/` | Pages | 약 20KB + 32KB. 상단 "영상 저장" 단추를 누를 때만 받음. 만든 영상은 기기에 내려받기(서버로 안 보냄) |
| 3D 배경 `scene3d-worlds.js` | Pages | 약 80KB 코드. 이야기를 처음 열 때 받음(3D를 끄면 안 받음) |
| onnxruntime-web 1.22.0 | jsDelivr 먼저 → 실패 시 `vendor/ort/` | wasm 약 21.9MB. 서비스 워커가 기기에 보관 |
| 미리 만든 목소리 `voice/<ko\|en>/<id>.mp3`·`.json` | Hugging Face(`leeyunjai/read-lab-voice`) | 이야기를 열 때 그 편만(한 편 1MB 안팎). 최근 60편은 기기에 보관 |
| 음성 모델 `.onnx` | Hugging Face | Pages 사용량 없음. 미리 만든 목소리가 없거나 목소리를 바꿨을 때만 받음 |
| PiBrain 묶음 `pibrain/<id>.zip`, `pibrain/list.json` | Pages | 이야기마다 약 160KB(대본 한/영 + 문장마다 그림), 모두 약 250MB(추정). 받을 때만 |

- 모델 후보 순서(`tts.js` `modelSources`): `./assets`(자체 호스팅, 현재 없음) → `leeyunjai/edge-lab`(8비트 `tts-int8` 고정 리비전 / 32비트 `tts`) → `supertone-oss-archive/supertonic-3` 고정 리비전.
- 그래서 `assets/onnx/tts.json`, `assets/tts.json`의 **404 두 건은 정상**입니다(자체 호스팅 후보를 먼저 확인하는 요청).
- `assets/`에 모델을 넣으면 방문자마다 Pages에서 수백 MB가 나가고, 파일당 100MB 제한에도 걸립니다. 넣지 않습니다.

## 구조

- `index.html` — 화면 뼈대, 단추 그림(`<symbol>`), 서비스 워커 등록
- 화면: 표지(이어 듣기·오늘의 이야기 카드, 모음 책 선반) → 책장 또는 이야기 쪽. 언어·3D·반복·목소리 품질·AI 안내는 설정 창, 재생·진행 막대·배경음악·효과음은 재생바
- `app.js` — 화면·재생 로직, 한/영 문구(`app` 키가 제목)
- `tts.js` / `tts-worker.js` / `tts-client.js` — 음성 엔진(onnxruntime-web, WebGPU/WASM)
- `voice.js` — 미리 만든 목소리. 문장마다 지문(목소리·빠르기·읽는 글)이 위치표와 같으면 받은 소리를, 다르면 그 문장만 기기에서 합성. 이야기 글·인물 목소리·빠르기 규칙(`castOf`, `speechOf`, `buildSeq`)을 바꾸면 그 편의 소리를 다시 만들어 올려야 함(안 올려도 합성으로 넘어가 동작은 함). 만드는 도구는 Dataset의 `tool/`
- `bgm.js` — 배경음악(배경 8종 × 3곡, 무작위로 돌림, 목소리 나올 때 줄임). 기본 꺼짐. 모음마다 악기 묶음이 다름(`SET_OF`: 한국 전통 가야금·거문고·장구 10곡, 동아시아 고쟁 8곡, 서양 옛이야기 하프 6곡, 세계 이야기 칼림바·기타 5곡, 근현대·지식 피아노·기타 5곡. 뒤의 셋은 배경 곡과 번갈아 나옴). 새 모음을 넣으면 `SET_OF`에도 넣음
- `sfx.js` — 효과음(문장의 "쿵"·"풍덩" 같은 낱말에 맞춰)과 배경별 자연 소리(바람·물·새·풀벌레·장작), 빗소리, 쪽 넘기는 소리. 기본 켬(🔔)
- `app.js` 실감 효과: 말하는 인물 이모지가 목소리 크기만큼 들썩이고 이름 말풍선, 읽는 낱말 밝히기(CSS Custom Highlight), 문장 따라 날씨(비·눈·낙엽·꽃잎·반딧불이)와 때(밤·저녁 덧칠), 깊이감(배경·인물 시차, 발밑 그림자, 비네팅), 말투(외침·속삭임), 극장 모드, 아주 넓은 가로 화면(책 칸 1050px 이상)과 낮은 가로 화면(휴대폰 가로)은 펼친 책, 재생 중 그림 천천히 움직이기
- `art/bg/` — 배경 그림 SVG(`<bg>-01~10`). 책(연재는 연재 전체)과 배경으로 시작 그림을 정하고 쪽마다 다음 그림으로 넘어감(같은 책·같은 쪽이면 언제나 같은 그림). 그림마다 지역 표시(`app.js` `ART_TAGS`: k 한국·동아시아, w 서양, n 어디나)가 있고, 이야기 지역(`EAST_SRC`, `KR_RE`, `EA_RE`)에 맞는 그림만 씀
- `art/emoji/` — 그림 장면의 인물 3D 그림(`<코드포인트, FE0F 뺌>.webp`). 출처·라이선스는 `art/emoji/LICENSE.md`. 그림이 없는 이모지는 글자 이모지로 나옴
- `sand.js`, `sand/` — 모래그림(장면을 그려 둔 이야기에서 기본, 제목 아래 단추나 설정 창에서 3D와 바꿈). `sand/kit.js` 부품으로 `sand/<id>.js`가 장면을 만들고 `sand/list.js`에 id를 넣음. 이야기 본문 줄이 바뀌면 장면의 `ko`·`en` 줄 번호도 맞추고 `node tools/check-sand.mjs`
- `sand/thumb/<id>.webp` — 첫 화면 카드(오늘의 이야기·이어 듣기)와 책장에서 꺼낸 책의 앞표지에 쓰는 대표 장면(480×270). 모래그림을 넣을 때 함께 넣음
- `scene3d.js` — 3D 장면(설정 창의 "3D 장면", 기본 켬, WebGL이 없으면 2D). 배경을 코드로 실시간 생성(모델 파일 없음), 인물 3D 그림을 윤곽대로 부풀린 입체로 세우고 머리만 있는 그림(👦👵, 🦊🐻🐸)에는 몸통·팔·다리, 상반신 그림(👨‍🌾🤴)에는 허리·다리를 코드로 붙여(옷·털 색은 그림에서 뽑음, 🐯🐰처럼 온몸 그림이 있으면 그것으로 바꿈) 걸을 때 팔다리를 흔들고 말할 때 손짓하게 함. 인물을 앞줄·뒷줄·가장 뒤에 원근 있게 세워 자기 자리 둘레를 걸어 다니게 함, 등장인물 표(`cast`)의 인물도 말 많은 차례로 세움(이름을 `FIGURES`로 찾고, 못 찾으면 목소리 성별·나이로 사람 얼굴, 물건·식물 이름은 뺌. 이야기에 `cast`의 `e`가 있으면 그 이모지가 먼저, 빈 글자면 세우지 않음), 배경마다 나비·새·오리·물고기·닭·부엉이 같은 생물(`CRITTERS`)
- `scene3d-worlds.js` — 3D 배경 9종(들판·숲·하늘·강·집 안·마을·궁궐·밤·도시)을 코드로 만듦. 집 안·마을·궁궐은 이야기 지역(`regionOf`)이 한국이면 한옥·초가·전각, 아니면 서양식. 동아시아 숲은 반쯤 대나무 숲. 세계 도시 탐방은 `app.js` `worldOf`가 도시(시장·거리·광장·강변·밤거리)로 바꿈(집 안·들판·숲, 동아시아 궁궐, 성(🏰) 이야기는 그대로)
- `video.js` — 영상(MP4) 저장(상단 "영상 저장" 단추, WebCodecs가 있는 브라우저만 보임, 3D 장면이 켜져 있어야 함). 문장마다 목소리를 합성하고, `scene3d.js`를 1/24초씩 넘기며(`record`·`step`·`stopRecord`) 1280×720으로 그려 걷기·들썩임·카메라 움직임을 그대로 담음. 자막(읽는 낱말 노랗게)·이름 말풍선·날씨·밤저녁 덧칠을 canvas에 덧그리고, 효과음은 `createSFX`를 OfflineAudioContext로 만들어 섞음. H.264(안 되면 VP9·AV1) + AAC(안 되면 Opus), `mp4-muxer` 5.2.1(MIT, `vendor/mp4-muxer/`)로 묶음. 배경음악은 앱 설정과 상관없이 넣음(`createBGM`의 `offline`: 처음에 끝까지 한꺼번에 예약, 목소리 나올 때 줄임). 배경 자연 소리는 넣지 않음
- `coi-sw.js` — 교차 출처 격리 서비스 워커
- `stories/` — 이야기 데이터(`files.js` 목록, `index.js` 색인, `en/` 영어 원고)
- `stories.js` — 전체 이야기 묶음(검사 도구·색인 만들기용, 앱은 안 씀)
- `tools/` — `build-index.mjs`, `check-stories.mjs`, `check-en.mjs`, `build-emoji.mjs`(인물 3D 그림 복사), `convert_models.py`(8비트 변환)
- `vendor/` — 글꼴, onnxruntime 사본, three.js 사본
- `pibrain/` — PiBrain(240×320 LCD)용 이야기 묶음. `tools/pibrain/export-all.mjs`가 앱 화면(3D)을 Playwright로 찍어 만듦(앱 코드는 안 고침). 묶음마다 `script.json`(한글, `cast`가 맨 위)·`script.en.json`(영어)·`img/NNNN.jpg`(한글 문장마다 그 순간의 3D 스냅샷 한 장, 240×180 JPEG 품질 50. 영어 대본은 문장마다 `img`로 한글 그림을 가리킴). 음성은 넣지 않음(전체 WAV 약 49GB, MP3로도 4GB 넘어 Pages에 못 올림)
- `tools/pibrain/export-all.mjs` — `pibrain/` 묶음 만들기. 자세한 것은 `docs/TECH.md` "PiBrain 묶음"

## 작업 규칙

- 이야기 추가: `stories/<파일>.js` 작성 → `stories/files.js`에 등록 → `node tools/build-index.mjs` → `node tools/check-stories.mjs`(색인 최신 여부까지 확인). 새 이모지를 쓰면 검사에서 "인물 3D 그림 없음" 경고가 나오니 `npm pack @lobehub/fluent-emoji-3d`로 받아 풀고 `node tools/build-emoji.mjs package/assets`. 영어 원고는 `node tools/check-en.mjs`.
- 로컬 확인: 저장소 루트에서 `python3 -m http.server 8000` → http://localhost:8000
- 기기 저장 키(`localStorage`)는 이름을 바꾸지 않습니다: `story-player:*`(`app.js`, 배경음악 켜기는 `story-player:bgm`, 효과음 끄기는 `story-player:sfx`, 3D 장면 끄기는 `story-player:3d`, 그림 고르기(모래·3D)는 `story-player:art`, 저장한 목록들은 `story-player:lists`, 지금 고른 목록의 옛 형식 사본은 `story-player:playlist`, 끝까지 들은 이야기는 `story-player:done`, 즐겨찾기는 `story-player:fav`, 최근 들은 이야기는 `story-player:recent`, 골라 보기·순서는 `story-player:view`. 목록·들음·즐겨찾기·최근·이어 듣기는 모드마다 `:teen`, `:en`, `:en:teen`이 붙음), `story-play:engine`(`tts-client.js`). 옛 이름이지만, 바꾸면 사용자의 이어 읽기·설정·직접 만든 이야기가 초기화됩니다.
- 이야기 끝은 4지선다 문제 2개(`quiz`)와 생각할 거리 2개(`outro`의 둘째·셋째 줄, 첫 줄은 인사)로 고정합니다.
- 커밋 메시지는 바꾼 기능의 카테고리만 짧게 씁니다(예: "이름 변경", "이야기 추가"). 작업 대화 내용이나 세션 링크는 커밋, 주석, 문서 어디에도 넣지 않습니다.
- 답변은 한국어 존댓말로 합니다. 결론을 먼저 쓰고, 부품·라이브러리 이름은 영문 그대로 씁니다.

## 배포 확인 기록 (2026-12-06)

- 주요 파일 모두 200 응답, `<title>Read Lab`.
- PC(1280×800, Chromium): 표지·상단 제목 "Read Lab", 모음 15개 표시, `crossOriginIsolated=true`, 서비스 워커 동작, 엔진 "준비 완료 (WASM · edge-lab 8비트)". 콘솔 오류 없음.
- 휴대폰 에뮬레이션(iPhone 13): 책 펼치기 → 이야기 열림 → 재생 버튼 눌러 재생 상태(❚❚)로 바뀜. 콘솔 오류 없음.
- 확인하지 못한 것: 실제 휴대폰·태블릿에서 소리 출력, iOS Safari 실기기.
