# Read Lab — 기술 문서

(사용자용 소개는 저장소 첫 화면의 `README.md`에 있습니다.)

설치·서버 없이 브라우저에서 등장인물별 목소리로 동화를 읽어 주는 정적 웹앱입니다.
어린이(초등 저학년 이하)와 청소년 탭이 있고, 이야기 수와 모음은 아래 "이야기 목록"에 있습니다.

## 화면과 기능
- 앱 표지: 들어올 때와 맨 위 "Read Lab"을 누를 때 나옵니다. 모음 목차, "책 펼치기", 읽던 이야기가 있으면 "이어 읽기"(이야기와 위치를 기기에 저장). 표지 버튼을 누르는 순간 오디오도 깨워 둡니다(브라우저 자동 재생 정책).
- 이야기 표지: 이야기마다 첫 쪽은 모음별 색의 책 표지(큰 삽화, 제목, 등장인물)입니다. 재생하면 해설이 제목을 먼저 읽고 표지가 열리며 본문으로 넘어갑니다. 본문에서 제목을 누르면 표지로 돌아갑니다.
- 책장 넘김: 쪽이 바뀔 때 CSS 3D로 넘어갑니다(앞으로: 지금 쪽이 왼쪽 축으로 넘어감, 뒤로: 앞 쪽이 넘어 들어옴, 이야기를 바꾸면 새 책이 들어옴). 태블릿에서는 좌우로 밀어 넘길 수 있고, 기기의 "동작 줄이기" 설정이 켜져 있으면 효과 없이 바로 바뀝니다.
- 그림책처럼 한 화면에 한 쪽씩 보여 줍니다. 쪽 크기는 화면(재생바 위까지)에 맞춰 자동으로 나누고, 읽는 문장을 따라 쪽이 넘어갑니다. "◀ 앞 쪽 / 다음 쪽 ▶"(키보드 PageUp/PageDown)으로 직접 넘길 수도 있습니다. 첫 쪽에는 삽화와 제목이 있고, 둘째 쪽부터는 제목을 한 줄로 줄입니다. 쪽에 남은 칸이 있으면 다음 문단(해설·인물 대사)을 문장 단위로, 그래도 남으면 다음 문장 앞부분을 낱말 단위로 채우고 나머지는 다음 쪽에 이어 씁니다(원문 산문은 언제나 나눔, 혼자 있는 문단은 쪽 넘김 단추를 밀어낼 만큼 길 때만 나눔, 질문 상자는 질문 단위로 나눠 남은 질문을 다음 쪽 상자로, 시는 통째로). 두 쪽에 걸친 문장은 강조 표시가 두 조각에 함께 걸리고, 읽는 도중 글자 수 비율만큼 지나면 다음 쪽으로 넘어갑니다. 화면 크기가 바뀌면 문단을 원래대로 되돌린 뒤 다시 나눕니다(`renderBook`이 문단마다 원래 내용을 `kids`에 기억). 폭 400px 이하에서는 쪽 넘김 줄을 한 줄로 줄입니다. 폭 600px 이하의 본문 쪽에서는 인물 줄과 "목소리 바꾸기"를 숨기고(표지 쪽에는 그대로) 제목을 한 줄로, 그림 띠를 낮게(52~80px) 해 본문 칸을 넓힙니다. 마무리 질문은 마지막 쪽에 따로 나옵니다.
- 해설은 기본 글씨 색이고, 인물의 말은 따옴표와 인물별 글씨 색으로 구분합니다. 제목 아래에 인물 이름을 같은 색으로 보여 줍니다.
- 넓은 화면(가로 1100px 초과)에서는 이야기 목록과 재생목록이 왼쪽 칸에 있고, 좁은 화면(Tab S8 세로 등)에서는 "📚 이야기 목록" 버튼으로 여는 서랍에 들어갑니다.
- 이야기마다 삽화가 있습니다. 배경 그림(`art/bg/<scene.bg>-01~10.svg`) 위에 인물 이모지(`scene.items`)를 올린 장면입니다.
  - 첫 쪽에는 크게, 둘째 쪽부터는 위쪽에 낮은 띠(높이 56~104px, 이모지도 작게)로 나옵니다. 화면 높이가 640px 이하면 둘째 쪽부터 띠를 숨깁니다.
  - 그림은 책(연재면 연재 키)과 배경 이름의 해시로 시작 그림을 정하고, 쪽마다 다음 그림으로 넘어갑니다. 같은 책·같은 쪽이면 언제나 같은 그림입니다. 다음 쪽 그림은 미리 받아 둡니다.
  - 그림마다 지역 표시가 있습니다(`app.js` `ART_TAGS`: k 한국·동아시아, w 서양, n 어디나). 한국 이야기(`EAST_SRC` 출처, `KR_RE` 제목)는 k·n, 그 밖의 동아시아(`EA_RE`)는 n(궁궐만 k), 나머지는 w·n 그림만 씁니다.
  - 이야기에 `image: 'img/파일.webp'`를 넣으면 그린 그림으로 바뀝니다.
- 배경음악(🎵, 기본 꺼짐): `bgm.js`가 Web Audio로 직접 연주합니다(음원 파일 없음). 배경마다 3곡을 지어 넣었고, 무작위로 한 곡을 고른 뒤 두 바퀴마다 다른 곡으로 넘어갑니다. 목소리가 나오는 동안은 작게 줄이고 문장 사이·생각할 시간에는 조금 키웁니다.
- 목소리는 인물마다 자동으로 정해집니다. 바꾸고 싶을 때만 제목 아래 "목소리 바꾸기"를 펼칩니다.
- 이야기가 끝나면 해설 목소리로 인사 한마디와 생각해 볼 질문 1~2개를 들려줍니다(`outro`). 질문 뒤에는 아이가 생각할 시간으로 4초를 쉽니다.
- 재생목록: 이야기 옆 ＋로 담고(같은 이야기를 여러 번 담아도 됨), ▲▼로 순서를 바꾸고, ✕로 뺍니다. "탈무드 모두 담기", "이솝 모두 담기"로 한꺼번에 담을 수 있습니다. 재생목록은 기기에 기억합니다.
- 반복(음악 플레이어와 같음): 반복 안 함(재생목록을 끝까지 한 번) / 한 편 반복(지금 이야기만 계속) / 목록 반복(끝나면 목록 처음으로). 재생목록에서 누른 이야기만 다음 곡으로 넘어가고, 목록 밖에서 고른 이야기는 한 편 반복일 때만 다시 듣습니다.
- 글꼴: 본문 Noto Sans KR 500, 제목 Jua.
- 문장을 누르면 그 문장부터 읽습니다.

## 실행
```bash
python3 -m http.server 8000   # 이 폴더에서
# http://localhost:8000 접속
```
ES module과 fetch를 쓰므로 file://로 열면 동작하지 않습니다. GitHub Pages에는 파일을 그대로 올리면 됩니다.

## 배포 (GitHub Pages)
- 리포 Settings → Pages의 Source가 **Deploy from a branch: `main` / (root)**입니다. `main`에 push하면 자동으로 배포됩니다.
- 빌드 없이 파일을 그대로 올리도록 `.nojekyll`을 두었습니다.
- 주소: https://themakerrobot.github.io/read-lab/
- `assets/`에 모델을 자체 호스팅하면 함께 배포됩니다. 파일당 100MB 제한이 있습니다.
- GitHub Pages는 COOP/COEP 헤더를 줄 수 없습니다. 그래서 서비스 워커 `coi-sw.js`가 같은 사이트 파일의 응답에 이 헤더를 붙입니다. 이렇게 하면 `crossOriginIsolated`가 true가 되고, WASM이 스레드를 최대 4개 씁니다(`tts.js` `numThreads`). 첫 방문 때는 한 번 자동으로 새로고침됩니다(`index.html` 머리의 등록 스크립트). HF 모델은 CORS로 받으므로 COEP에 막히지 않습니다. 진단 로그에서 `threads=4, crossOriginIsolated=true`로 확인할 수 있습니다. 서비스 워커를 못 쓰면(비보안 접속 등) 스레드 1개로 동작합니다.

## 모델
실행할 때 아래 위치를 차례로 시도하고, 파일이 없거나 구성이 다르면 다음 위치로 넘어갑니다. 실제로 쓰는 위치는 상단 문구(`준비 완료 (WebGPU · edge-lab)`)와 콘솔 `[tts] 모델 위치:`에 나옵니다.
1. `./assets` (자체 호스팅, 있을 때만)
2. `leeyunjai/edge-lab`의 `tts-int8/` 폴더 (8비트 변환본: MatMul·Gemm·Conv 가중치를 부호 없는 8비트로, `tools/convert_models.py`로 만들어 올림. 없거나 이 기기에서 안 열리면 다음 후보로)
3. `leeyunjai/edge-lab`의 `tts/` 폴더, `main` 브랜치 (커밋 609ca32 "replace TTS with supertonic-3"에서 구성 확인: `onnx/`, `voice_styles/`)
4. 공식 아카이브 `supertone-oss-archive/supertonic-3`, 고정 리비전 `aafc6e32416a594460b32413efc49d7fe4ce6d46`

- 주소 뒤에 `?model=계정/저장소[@리비전][/폴더]`를 붙이면 그 위치를 가장 먼저 시도하고, 실패하면 위 기본 순서로 넘어갑니다. 예: `?model=leeyunjai/edge-lab@main/tts` `&strict=1`을 함께 붙이면 그 위치만 씁니다(다른 위치로 넘어가지 않음).
- **엔진 설정**(AI 목소리 안내 창 아래, PC만): 모델(자동 / 32비트 / 8비트)을 고를 수 있습니다. 8비트는 WASM으로 고정하고(WebGPU에서 매우 느림), 32비트는 WebGPU → 안 되면 WASM입니다. 고른 값은 기기에 저장(`localStorage` `story-play:engine`)되고 `?model=…&strict=1`(8비트는 `&ep=wasm` 함께) 형태로 엔진에 넘어갑니다. 휴대폰·태블릿에서는 32비트가 메모리 부족으로 멈출 수 있고 GPU 결과가 틀린 적이 있어 설정을 보이지 않고 늘 자동(8비트·WASM)입니다. `받은 모델 지우기`는 Cache Storage 의 모델 보관본을 지웁니다.
- 받은 파일은 Cache Storage(`supertonic3-aafc6e3`)에 URL 단위로 저장합니다. edge-lab은 `main`을 따라가므로, 저장소 파일을 바꾸면 `tts.js`의 `CACHE_NAME`을 바꿔야 새 파일을 받습니다. 고정하려면 `EDGE_LAB`의 `'main'`을 전체 커밋 해시로 바꾸세요.
- 런타임: onnxruntime-web 1.22.0 고정. npm 패키지 `dist/`의 `ort.webgpu.min.mjs`, `ort-wasm-simd-threaded.jsep.mjs`, `ort-wasm-simd-threaded.jsep.wasm`(합계 약 22MB)을 수정 없이 씁니다. jsDelivr(`cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/`, 버전 고정)에서 먼저 받고, 막히거나 10초 안에 응답이 없으면 같은 사이트 `vendor/ort/` 사본으로 넘어갑니다(두 곳 파일의 SHA-256 동일 확인). 받은 엔진 파일은 `coi-sw.js` 가 Cache Storage(`ort-web-1.22.0`)에 보관해, 그 뒤로는 CDN 없이도 그 기기에서 동작합니다. 평소에는 GitHub Pages 전송량이 들지 않습니다. 주소 뒤 `?ort=local` 이면 사본만 씁니다(진단용). 헤드리스 Chromium에서 작은 테스트 모델로 WASM·WebGPU 실행을 확인했습니다.
- 글꼴: Jua와 Noto Sans KR(400, 500)의 woff2를 `vendor/fonts/`에 넣었습니다(Fontsource 5.3.0, 약 5MB). 한글은 유니코드 범위별로 나뉘어 있어 화면에 나온 글자가 든 파일만 받습니다(Google Fonts 의존 없음).
- 외부로 나가는 요청은 모델 파일(huggingface.co)뿐입니다.
- 라이선스: 모델은 BigScience Open RAIL-M(원문 `licenses/OpenRAIL-M.txt`), 예제 코드는 MIT입니다. 제3자 고지는 `THIRD_PARTY_NOTICES.md`, 사용 제한을 담은 이용약관 초안은 `TERMS_DRAFT.md`에 있습니다.
- edge-lab 저장소에는 AGPL-3.0 태그가 붙어 있습니다. 모델 파일은 원래 Open RAIL-M이라 AGPL로 바꿀 수 없으므로, 태그를 고치고 `tts/` 폴더에 Open RAIL-M 원문을 함께 두는 것을 권장합니다(라이선스 4b: 받는 사람에게 사본 제공).
- GitHub Pages는 파일당 100MB 제한이 있습니다. 자체 호스팅(`assets/`)을 쓸 때만 해당합니다.

## 8비트 모델 (휴대폰·태블릿용)
- 32비트 원본은 약 400MB라 휴대폰에서 받기·올리기가 무겁습니다. `tools/convert_models.py`가 8비트(INT8 동적 양자화, 부호 없는 8비트, MatMul·Gemm·Conv 가중치)로 바꾸고, 같은 문장을 32비트·8비트로 합성해 속도와 wav를 비교한 뒤 `export/tts-int8` 업로드 폴더(라이선스 사본과 수정 사항 고지 포함)를 만듭니다.
- 브라우저 런타임(onnxruntime-web 1.22.0)에서 8비트 모델이 WASM·WebGPU 모두 정상 동작하는 것을 작은 모델로 확인했습니다. 16비트는 16비트 연산을 지원하지 않는 GPU의 WebGPU에서 결과가 틀려 쓰지 않습니다.
- 전부 8비트(약 105MiB)는 vocoder의 Conv 8비트화로 잡음이 커서 쓰지 않습니다. 지금 올린 `tts-int8`(HF `71800e5`)은 `--keep vocoder`로 vocoder만 32비트, 약 177MiB입니다(`python tools/convert_models.py --compare` 결과로 결정, 2026-09-28).
- 노트북 CPU(onnxruntime)에서는 32비트와 8비트의 합성 속도가 거의 같았습니다(RTF 0.10~0.13). 8비트의 이득은 크기·메모리입니다.

### 휴대폰·태블릿 GPU는 WebGPU를 쓰지 않음
Tab S8(Qualcomm Adreno)에서 WebGPU 32비트로 돌리면 목소리 대신 "딴 딴" 소리만 났습니다(2026-09-28). 그래서 GPU 제조사가 Qualcomm·ARM(Mali)·Imagination·Samsung이면 WebGPU를 건너뛰고 WASM 8비트를 씁니다(`tts.js`, 진단 로그의 `[tts] GPU:` 줄). 비교·진단용으로 주소 뒤에 `?ep=webgpu` 또는 `?ep=wasm`을 붙여 강제할 수 있습니다.

### S24+ 측정 기록 (2026-09-28, Android Chrome, WASM, steps 5)
| 구성 | threads | 합성 / 음성 |
| --- | --- | --- |
| 382MB 8비트(MatMul만) | 4 | 1.54s / 1.54s, 3.56s / 4.80s |
| 177MiB 8비트(`71800e5`, vocoder 32비트) | 4 | 1.22s / 1.49s |

합성이 음성 길이와 비슷하거나 짧아서(RTF 0.7~1.0) 미리 만들기(LOOKAHEAD 2)로 이어 읽기가 됩니다. 여유는 적어 짧은 문장이 연달아 나오면 잠깐 멈출 수 있습니다.

## 파일
| 파일 | 역할 |
| --- | --- |
| `tts-client.js`, `tts-worker.js` | 음성 엔진을 별도 스레드(Web Worker)에서 돌리는 창구. 모델 준비와 합성 중에도 화면(버튼·쪽 넘김)이 멈추지 않음. 워커를 못 쓰는 브라우저는 화면 스레드에서 직접 실행. WebGPU가 없어 WASM으로 도는 기기는 품질 기본값을 '빠르게'(5단계)로 |
| `tts.js` | Supertonic 추론. WebGPU를 먼저 쓰고, 실패하면 WASM으로 넘어갑니다. 콘솔에 로딩 시간과 줄별 합성 시간(RTF)을 `[tts]`로 출력합니다 |
| `stories.js` | 이야기 25편. 등장인물 → 목소리(F1~F5, M1~M5)·속도, 목록 아이콘, 삽화(`scene`), 마무리 질문(`outro`) |
| `app.js` | 플레이어. 이야기를 고르면 첫 3줄을 미리 합성하고, 재생 중에는 다음 2줄을 미리 합성합니다. 목소리나 품질을 바꾸면 시작 전인 미리 합성은 버립니다. 대사 사이에 끊기면 `[player] … 대기`를 출력합니다 |
| `bgm.js` | 배경음악. 배경 8종 × 3곡(8마디), 오르골·피리·종·하프 소리를 사인·삼각파로 합성 |
| `art/bg/` | 배경 그림 SVG 80장(배경 8종 × 10장) |
| `index.html`, `style.css` | 화면. 한국어 줄바꿈은 `word-break: keep-all`로 어절 단위로 끊습니다 |
| `licenses/`, `THIRD_PARTY_NOTICES.md`, `TERMS_DRAFT.md` | 라이선스 원문(Open RAIL-M, MIT 2종), 제3자 고지, 이용약관 초안. 화면 오른쪽 위 "🤖 AI 목소리"를 누르면 AI 음성 고지와 라이선스 링크가 나옴 |
| `vendor/ort/`, `vendor/fonts/` | onnxruntime-web 1.22.0 런타임, 글꼴(woff2 + `fonts.css`) |
| `icons/`, `manifest.webmanifest` | 파비콘(SVG, 32px), 홈 화면 아이콘(180/192/512px, 마스크형 512px), 앱 매니페스트. Chrome "홈 화면에 추가" 시 앱처럼 전체 화면으로 열림. 원본은 `icons/icon.svg`, `icons/maskable.svg` |

화면의 "내 이야기 넣기"에서 `이름: 대사` 형식으로 붙여 넣으면 목소리를 자동으로 배정하고 localStorage에 저장합니다.

## 이야기 목록
모음마다 `stories/<파일>.js` 하나이고, `stories.js`가 순서대로 합칩니다. 목록의 태그는 각 이야기의 `source`에서 자동으로 만들어집니다. 형식은 `stories/_format.md`, 검사는 `node tools/check-stories.mjs`.

| 독자 | 모음 | 파일 | 작품 | 화 |
| --- | --- | --- | --- | --- |
| 어린이 | 탈무드 | `talmud.js` `talmud2.js` `talmud3.js` | 30 | 30 |
| 어린이 | 이솝우화 | `aesop.js` `aesop2.js` `aesop3.js` `aesop4.js` | 70 | 70 |
| 어린이 | 한국 전래동화 | `korean.js` `korean2.js` `korean3.js` `korean4.js` | 60 | 60 |
| 어린이 | 영국 민담 | `english.js` `english2.js` | 13 | 13 |
| 어린이 | 그림 형제 | `grimm.js` `grimm2.js` `grimm3.js` | 40 | 40 |
| 어린이 | 안데르센 | `andersen.js` `andersen2.js` `andersen3.js` | 25 | 25 |
| 어린이 | 페로 | `perrault.js` `perrault2.js` | 7 | 7 |
| 어린이 | 세계 민담 | `world.js` 외 5개 | 73 | 73 |
| 어린이 | 세계 도시 탐방 | `city-a.js` 외 15개 | 82 | 164 |
| 어린이 | 고사성어 | `gosa.js` `gosa2.js` `gosa3.js` | 40 | 40 |
| 어린이 | 속담 이야기 | `proverb.js` `proverb2.js` | 20 | 20 |
| 어린이 | 명작 동화 | `classics.js` `classics2.js` | 17 | 17 |
| 어린이 | 명작 연재 | `serial-a.js` 외 6개 | 16 | 65 |
| 어린이 | 우리 고전 | `gojeon.js` | 8 | 8 |
| 어린이 | 신화와 역사 | `history.js` `history2.js` `history3.js` | 28 | 28 |
| 어린이 | 세계 위인 | `people.js` `people2.js` | 15 | 15 |
| 어린이 | 자연 관찰 | `nature.js` `nature2.js` `nature3.js` `nature4.js` | 30 | 30 |
| 어린이 | 과학 탐구 | `science.js` `science2.js` | 20 | 20 |
| 청소년 | 근대 소설 | `teen-modern.js` `teen-modern2.js` `teen-modern3.js` `teen-knovel.js` | 20 | 68 |
| 청소년 | 수필·편지 | `teen-modern.js` `teen-a.js` `teen-ideas.js` | 5 | 5 |
| 청소년 | 고전 산문 | `teen-a.js` `teen-f.js` `teen-records.js` | 11 | 20 |
| 청소년 | 세계 단편 | `teen-b.js` 외 9개 | 85 | 94 |
| 청소년 | 과학 고전 | `teen-b.js` `teen-h.js` `teen-sci2.js` `teen-ideas.js` | 22 | 29 |
| 청소년 | 추리·괴기 명작 | `teen-d.js` 외 4개 | 27 | 50 |
| 청소년 | 셰익스피어 | `teen-e.js` 외 4개 | 18 | 41 |
| 청소년 | 인문 고전 | `teen-g.js` `teen-human2.js` `teen-ideas.js` | 23 | 26 |
| 청소년 | 연설과 기록 | `teen-g.js` `teen-speech.js` `teen-speech2.js` `teen-records.js` | 31 | 39 |
| 청소년 | 삼국사기·삼국유사 | `teen-yusa.js` `teen-sagi.js` | 24 | 24 |
| 청소년 | 삼국지 | `teen-sg1.js` `teen-sg2.js` | 1 | 24 |
| 청소년 | 초한지 | `teen-ch.js` | 1 | 10 |
| 청소년 | 수호지 | `teen-suho.js` | 1 | 10 |
| 청소년 | 홍루몽 | `teen-hongru.js` | 1 | 10 |
| 청소년 | 조선왕조실록 | `teen-sillok1.js` `teen-sillok2.js` | 20 | 20 |
| 청소년 | 근대 수필 | `teen-essay-modern.js` | 5 | 8 |
| 청소년 | 근대시 | `teen-poem.js` | 25 | 25 |
| 청소년 | 고전 수필 | `teen-essay.js` | 11 | 11 |
| 청소년 | 세계 장편 | `teen-lesmis.js` 외 31개 | 35 | 315 |
| 청소년 | 교양 강연 | `teen-talk1.js` 외 4개 | 50 | 50 |

작품 단위로 어린이 558편, 청소년 416편, 모두 974편입니다(연재 여러 화는 1편). 화 단위로는 어린이 689화, 청소년 879화, 모두 1,568화이며 모든 화에 영어 원고(`stories/en/`)가 있습니다(2026-12-09 기준). 화면의 이야기 수(표지·모음·서가)는 작품 단위로 셉니다.

어린이 이야기는 모두 자체 각색·집필본입니다. 원전의 주요 흐름은 유지하고, 무서운 장면(잡아먹힘, 죽음, 불태움 등)은 도망감·뉘우침·화해로 순화했습니다. 디즈니 판의 이름·주문·장면은 쓰지 않았습니다.

## 태블릿 확인 목록 (다음 확인 때)
2026-09-28 오후에 런타임·글꼴을 저장소로 옮기고(`vendor/`), 화면 꺼짐 방지를 넣었습니다. 태블릿이 없어 실기기에서는 아직 확인하지 않았습니다.

1. 주소를 열고 상단에 `준비 완료 (WebGPU · edge-lab)`가 뜨는지 확인합니다. 새 런타임(약 22MB)을 처음 받느라 전보다 조금 늦을 수 있습니다.
2. 제목은 Jua, 본문은 Noto Sans KR로 전과 같게 보이는지 확인합니다. 이제 Google Fonts가 아니라 저장소에서 받습니다.
3. 재생하고 화면을 건드리지 않은 채 몇 분 둡니다. 화면이 꺼지지 않으면 화면 꺼짐 방지(Wake Lock)가 동작하는 것입니다. 멈춤을 누르면 다시 평소처럼 꺼져야 합니다.
4. 재생목록에 2편 이상 담고 "목록 반복"으로 다음 이야기로 넘어가는지 확인합니다.
5. `chrome://inspect` 원격 디버깅이 가능하면 콘솔에서 `[tts]`로 걸러 로딩 시간과 문장당 합성 시간을 아래 측정 표에 적습니다.
6. 「여우와 두루미」 13번째 문장(`<laugh>`), 「토끼와 거북이」 "쿨쿨, 쿨쿨."(`<breath>`)에서 표현 태그가 소리로 나는지, 글자로 읽히는지 듣습니다.

## 검증 상태 (2026-09-28 기준)

### 확인한 것
- `node --check`로 JS 문법 검사를 통과했습니다.
- `tts.js`의 텐서 shape와 dtype, 입출력 이름을 공식 `web/helper.js`와 한 줄씩 대조했고 모두 같습니다.
  - `text_ids` int64 `[1,L]`, `text_mask` f32 `[1,1,L]`, `noisy_latent` f32 `[1, latent_dim*ccf, T]`, `latent_mask` f32 `[1,1,T]`, `current_step`/`total_step` f32 `[1]`, `T = ceil(floor(dur*sr) / (base_chunk_size*ccf))`
  - 차이 1: 공식 코드는 UTF-16 코드 유닛 단위로 인덱싱하고, 이 코드는 코드 포인트 단위로 합니다. 한글은 NFKD 후 모두 BMP 자모라 결과가 같습니다.
  - 차이 2: 공식 코드는 vocoder 출력 전체를 돌려주고, 이 코드는 `floor(duration*sr)` 길이로 자릅니다. 끝의 무음 패딩만 잘립니다.
  - 공식 전처리에 있던 `@ → at` 등 치환 3개를 추가해 전처리를 공식과 같게 맞췄습니다.
- 헤드리스 Chromium에서 25편 목록, 삽화, 책 본문, 질문 상자, 목소리 설정이 오류 없이 그려지는 것을 확인했습니다(태블릿 세로, PC, 다크 모드). 음성 엔진은 아래 이유로 불러오지 못했습니다.

### 아직 확인하지 못한 것
작성 환경에서는 huggingface.co와 cdn.jsdelivr.net 접속이 차단(프록시 403)되어 직접 돌려 보지 못했습니다. 2026-09-28 사용자 기기에서 동작을 확인했습니다.

| # | 항목 | 상태 | 확인 방법 |
| --- | --- | --- | --- |
| 1 | 실제 음성 합성 | **확인함 (2026-09-28)** | 사용자 기기에서 재생·목소리·재생목록 등 기능 동작 확인. 모델 위치는 상단 표시 기준 `edge-lab`(`leeyunjai/edge-lab`의 `tts/`) |
| 2 | Tab S8 Chrome WebGPU | **확인함 (2026-09-28)** | 사용자 기기 상단 표시 `준비 완료 (WebGPU · edge-lab)` |
| 3 | 모델 용량과 첫 로딩 시간 | 미확인 | 로딩 문구의 MB 표시, 콘솔 `[tts] 로딩 N s` |
| 4 | 한국어 표현 태그 효과 | 미확인 | 「토끼와 거북이」 15번째 줄(`<breath>`), 「여우와 두루미」 13번째 줄(`<laugh>`)을 들어 봅니다. 글자로 읽으면 `stories.js`에서 태그를 지웁니다 |
| 5 | 나머지 태그 7종 이름 | 미확인 | 공식 README에는 `laugh`, `breath`, `sigh`만 나옵니다 |
| 6 | OpenRAIL-M과 교육 사업 배포 | **확인함 (2026-09-28)** | 원문은 BigScience Open RAIL-M 표준. 상업적 이용 가능(영구·무상·취소 불가). 의무: 이용약관에 Attachment A 사용 제한 포함, 라이선스 사본 제공, 기계 생성 음성 고지, Supertone 상표·제휴 암시 금지. 앱에 "🤖 AI 목소리" 안내 창과 라이선스 파일을 넣었고, 약관은 `TERMS_DRAFT.md` 초안(법무 검토 필요). 원 저작권자 Supertone Inc.는 2026-07 청산 결의, 2026-09-09 저장소 아카이브 |

### Tab S8 측정 기록 (채워 넣을 것)
| 항목 | 값 |
| --- | --- |
| 모델 위치 | edge-lab (상단 표시) |
| backend | WebGPU |
| 첫 로딩(다운로드 포함) | |
| 두 번째 방문 로딩(캐시 적중) | |
| 줄당 합성 시간 steps 5 / 8 / 12 | / / |
| 대사 사이 끊김 여부 | |

`chrome://inspect`로 원격 디버깅하고 콘솔에서 `[tts]`, `[player]`로 필터하면 위 값을 한 번에 볼 수 있습니다.
끊김이 잦으면 `app.js`의 `LOOKAHEAD`를 3~4로 올리거나 품질을 "빠르게"(steps 5)로 낮춥니다.
