import { createTTS, VOICES, ENGINE_KEY, engineSettings, engineAdjustable } from './tts-client.js';
import { createVoices, voiceKey, VOICE_RATE } from './voice.js';
import { INDEX } from './stories/index.js';
import { createBGM, bgmSetOf } from './bgm.js';
import { createSFX, sfxOf } from './sfx.js';
import { createScene3D } from './scene3d.js';
import { createSand, sandTile } from './sand.js';
import { videoSupported, makeVideo } from './video.js';
const HAS_EN = INDEX.some((s) => s.en);
// 청소년 영어 원고가 하나라도 있으면 영문 모드에서도 어린이/청소년을 고를 수 있음
const HAS_TEEN_EN = INDEX.some((s) => s.en && s.age === 'teen');

/* ---------- 진단 기록 (휴대폰에서도 원인을 볼 수 있게) ---------- */
// [tts]·[player] 로그와 오류를 모아 두었다가, 상단 상태 문구를 누르면 보여 줌
const diag = [];
const t0 = performance.now();
function note(kind, args) {
  const text = args.map((x) => (x instanceof Error ? `${x.name}: ${x.message}` : typeof x === 'string' ? x : JSON.stringify(x))).join(' ');
  diag.push(`${((performance.now() - t0) / 1000).toFixed(1)}s ${kind} ${text}`.slice(0, 400));
  if (diag.length > 60) diag.shift();
}
for (const k of ['info', 'warn', 'error']) {
  const orig = console[k].bind(console);
  console[k] = (...args) => { note(k === 'info' ? '·' : k === 'warn' ? '!' : '✕', args); orig(...args); };
}
window.addEventListener('error', (e) => note('✕', [e.error || e.message]));
window.addEventListener('unhandledrejection', (e) => note('✕', [e.reason]));

// 인물별 글씨 색 (해설은 기본 글씨 색). 밝은 종이 위에서 읽히는 진한 색 위주.
const COLORS = ['#c0392b', '#2e6fd8', '#8e44ad', '#1e8a5a', '#d2691e', '#b0306a', '#0f7f8f', '#7a6a12'];
const NARRATOR = '해설';
const VOICE_LABEL = {
  F1: '여성 1', F2: '여성 2', F3: '여성 3', F4: '여성 4', F5: '여성 5',
  M1: '남성 1', M2: '남성 2', M3: '남성 3', M4: '남성 4', M5: '남성 5',
};
const USER_KEY = 'story-player:user-stories';
const REPEAT_KEY = 'story-player:repeat';
const PLAYLIST_KEY = 'story-player:playlist'; // 지금 고른 목록의 이야기 id(옛 형식. 목록을 여러 개 두기 전부터 쓰던 키라 계속 함께 적음)
const LISTS_KEY = 'story-player:lists'; // 저장한 목록들: { cur, lists: [{ id, name, ids }] }
const DONE_KEY = 'story-player:done'; // 끝까지 들은 이야기 id
const FAV_KEY = 'story-player:fav'; // 즐겨찾기 이야기 id(연재는 화마다)
const RECENT_KEY = 'story-player:recent'; // 최근에 들은 이야기 id(새것부터 60편)
const VIEW_KEY = 'story-player:view'; // 목록 보기: { view, sort }
const FILTER_KEY = 'story-player:filter';
const LAST_KEY = 'story-player:last'; // 이어 읽기: { id, idx }
const AGE_KEY = 'story-player:age'; // 'kid' | 'teen'
const LANG_KEY = 'story-player:lang'; // 'ko' | 'en' (영문 모드: 영어 학습용 원고가 있는 이야기만)
const BGM_KEY = 'story-player:bgm'; // '1' = 배경음악 켬(기본 꺼짐)
const SFX_KEY = 'story-player:sfx'; // '0' = 효과음·자연 소리 끔(기본 켬)
const S3D_KEY = 'story-player:3d'; // '0' = 3D 장면 끔(기본 켬)
const ART_KEY = 'story-player:art'; // 모래그림이 있는 이야기의 그림: 'sand'(기본) | '3d'
// 전체 빠르기: 인물마다 정한 빠르기에 곱함(아이가 따라오기 쉽게 조금 천천히)
const BASE_SPEED = 0.93;
// 영문 모드는 영어를 처음 배우는 아이용이라 한 번 더 천천히
const EN_SPEED = 0.9;
// 청소년 영어는 덜 천천히
const EN_SPEED_TEEN = 0.95;
// 목소리 나이: 음 높이(pitch)는 모델에 입력이 없어 재생 속도(playbackRate)로 올리고 내림.
// 합성 빠르기를 pitch 로 나눠 두므로 말 빠르기는 그대로이고 음 높이만 바뀜(울림도 함께 올라가 아이 목소리처럼 들림).
// ±12%를 넘으면 기계음이 나서 그 안에서만 씀. speed 는 인물 빠르기에 한 번 더 곱함.
const AGES = {
  child: { pitch: 1.10, speed: 1.05 },
  normal: { pitch: 1.0, speed: 1.0 },
  adult: { pitch: 0.96, speed: 0.97 },
  old: { pitch: 0.92, speed: 0.9 },
};
const AGE_LABEL = { child: '아이', normal: '보통', adult: '어른', old: '노인' };
const AGE_LABEL_EN = { child: 'Child', normal: 'Normal', adult: 'Adult', old: 'Elder' };
// 이야기 파일 cast 에 age 가 없으면 이름으로 짐작(해설은 늘 보통)
const CHILD_RE = /(아이(?!린)|꼬마|아기|소년|소녀|막내|손자|손녀|새끼|어린)/;
const OLD_RE = /(할머니|할아버지|할멈|영감|노인|노파|늙은)/;
function guessAge(name) {
  if (name === NARRATOR) return 'normal';
  return CHILD_RE.test(name) ? 'child' : OLD_RE.test(name) ? 'old' : 'normal';
}
const ageOf = (c) => AGES[c.age] || AGES.normal;
// 이야기 표지 색 (모음 순서대로)
const COVER_COLORS = ['#2f7d6d', '#4f7a2e', '#b5452f', '#3b5ca8', '#7a4a9e', '#b0306a', '#b8741a', '#2b6f8f', '#8a5a2b', '#5a6b2f'];
const LOOKAHEAD = 4; // 이야기를 고르면 첫 문장 + LOOKAHEAD 문장을 미리 합성. 위치를 옮겨도 이만큼은 버리지 않음
// 재생 중에는 이야기 끝까지 차례로 미리 합성함(합성이 음성보다 빠르므로 여유분이 계속 쌓임).
// 화면을 끄면 휴대폰이 계산을 거의 멈추는데(S24+ 확인), 그때까지 쌓아 둔 문장은 끝까지 들려줄 수 있음.
const NARRATION_PER_PARA = 3; // 해설 문장을 한 문단에 몇 개까지 이어 붙일지
const GAP_MS = 500; // 문장 사이 쉼
const HEAD_MS = 450; // 목소리 앞에 원래 들어 있는 무음. 화면이 다 바뀌기 이만큼 전에 소리를 틀면 말은 다 바뀐 뒤에 나옴
const MULL_MS = 7000; // 생각할 거리 하나를 읽은 뒤(문제의 생각할 시간과 같게)
const THINK_MS = 7000; // 질문 뒤 아이가 생각할 시간
const STANZA_MS = 600; // 시에서 연이 바뀔 때 더 쉬는 시간
const PARA_MS = 300; // 원문 산문에서 문단이 바뀔 때 더 쉬는 시간
const PAGE_MS = 1000; // 다음 문장이 다음 쪽에 있을 때 쪽을 넘기기 전에 더 쉬는 시간
const TURN_MS = 1000; // 쪽을 넘기기 시작한 뒤 말이 나올 때까지(넘기는 데 0.55초)
const NEXT_STORY_MS = 1500; // 반복·이어 듣기에서 다음 이야기 전 쉼
const DEFAULT_OUTRO = ['이야기 잘 들었나요?', '이야기에서 가장 기억에 남는 장면은 무엇인가요? 왜 그런가요?'];
const DEFAULT_OUTRO_EN = ['Did you like the story?', 'What part did you like best?'];

// 화면 글자. 영문 모드에서는 모두 영어로(index.html 의 data-i18n* 속성 + 아래 t()).
const UI = {
  ko: {
    shelf: '이야기 목록', kids: '어린이', teens: '청소년', app: 'Read Lab', toCover: '처음 표지로', theater: '극장 모드', theaterExit: '극장 모드 끝내기', video: '영상(MP4)으로 저장', videoShort: '영상 저장', videoVoice: (n, m) => `목소리 만드는 중 ${n}/${m}`, videoSound: '소리 섞는 중', videoFrames: (p) => `영상 만드는 중 ${p}%`, videoCancel: '그만두기', videoDone: '영상을 저장했어요', videoNeed: '이야기를 열고 AI 목소리가 준비되면 만들 수 있어요', videoNeed3d: '모래그림이나 3D 장면이 켜져 있어야 영상을 만들 수 있어요', videoFail: (m) => `영상을 만들지 못했어요 (${m})`, videoNote: '한 번 만들어 두면 볼 때는 목소리 합성이 없어요. 화면을 켜 둔 채 기다려 주세요.', scene3d: '3D 장면', artPick: '그림', artNote: '모래그림이 아직 없는 이야기는 3D로 보여요.', artSand: '모래', to3d: '3D로 보기', toFlat: '그림으로 보기', toSand: '모래그림으로 보기', scene3dNote: '끄면 그림으로 보여요. 기기가 뜨거울 때 끄세요.', ai: 'AI 목소리', aiTitle: '안내 보기', aiCover: '목소리는 AI가 만들어요',
    settings: '설정', langName: '언어', qualityNote: '좋게 할수록 만드는 데 오래 걸려요.', seek: '듣는 위치', srcPick: '이야기 모음 고르기', shelfPick: '모음에서 고르기',
    today: '오늘의 이야기', resumeLabel: '이어 듣기', libSearch: '책 찾기', none: (q) => `‘${q}’ 이야기를 찾지 못했어요.`, noneOther: (a, n) => `${a} 이야기에서 ${n}편 보기`,
    coverLang: 'English', tocPrev: '앞 모음', tocNext: '다음 모음',
    close: '닫기', playlist: '재생목록', plPlay: '재생', plClear: '비우기', lists: '내 목록', listsBtn: '관리', listPick: '재생할 목록 고르기', listNew: '새 목록 이름', listMake: '만들기', listMain: '기본 목록', listName: '목록 이름', listRename: '이름 바꾸기', listCopy: '복사', listDel: '지우기', listMix: '순서 섞기',
    listSum: (n, m) => (n ? `${n}편, 약 ${m >= 60 ? `${Math.floor(m / 60)}시간${m % 60 ? ` ${m % 60}분` : ''}` : `${m}분`}` : '아직 비어 있어요'), listDelAsk: (n) => `‘${n}’ 목록을 지울까요?`, listCopyName: (n) => `${n} 복사`, listMode: (l, a) => `${a} · ${l}`,
    listNote: '이 브라우저에 저장돼요. 다른 기기로 옮기거나 보관하려면 파일로 저장하세요.', listSave: '파일로 저장', listLoad: '파일 불러오기', listLoaded: (n) => `목록 ${n}개를 불러왔어요.`, listBad: '목록 파일이 아니에요.', addMany: (n) => `${n}편을 모두 담을까요?`, heard: '들음', viewPick: '골라 보기', vAll: '모두 보기', vFav: '즐겨찾기', vRecent: '최근 들은 것', vNew: '안 들은 것', vDone: '들은 것', sortPick: '순서', sBase: '모음 순서', sTitle: '가나다순', sShort: '짧은 것부터', sLong: '긴 것부터', fav: '즐겨찾기',
    vNone: { fav: '이야기 표지에서 ♡를 누르면 여기에 모여요.', recent: '아직 들은 이야기가 없어요.', new: '모두 들었어요!', done: '끝까지 들은 이야기가 아직 없어요.' },
    plEmpty: '＋를 누르면 재생목록에 담겨요', plAddShown: '모두 담기',
    voices: '목소리 바꾸기', pgPrev: '앞 쪽', pgNext: '다음 쪽', repeat: '반복', rOff: '반복 안 함', rOne: '이 이야기만 계속',
    rList: '재생목록을 계속', quality: '목소리 품질', qFast: '빠르게', qMid: '보통', qGood: '좋게',
    prevLine: '이전 문장', nextLine: '다음 문장', play: '재생', pause: '일시정지', all: '전체', count: (n) => `${n}편`,
    up: '위로', down: '아래로', remove: '빼기', addOnce: '재생목록에 담기', addAgain: '재생목록에 한 번 더 담기',
    clearAsk: '재생목록을 비울까요?', slow: '목소리를 만드는 중이에요…', again: '처음부터 다시 들려줄게요.',
    nextStory: '다음 이야기로 넘어갈게요.', end: '끝! 다시 들으려면 재생을 눌러 주세요.', pic: '그림', voiceOf: '목소리', ageOf: '나이',
    hear: '들어보기', think: '생각해 볼까요?', quiz: '문제를 풀어 볼까요?', cover: '표지', page: (a, b) => `${a} / ${b} 쪽`, prog: (a, b) => `${a}/${b} 문장`, progTitle: '읽는 문장 / 전체 문장(제목 포함)',
    tapHint: '재생을 누르거나, 듣고 싶은 문장을 눌러 주세요.', readFirst: '목소리를 준비하는 동안 먼저 읽어 보세요.',
    coverSub: (n) => `목소리로 듣는 ${age === 'teen' ? '청소년' : '어린이'} 이야기 ${n.toLocaleString('ko-KR')}편`,
    readyPre: '준비 완료', ready: (b, s) => `준비 완료 (${b} · ${s})`, synthFail: (m) => `음성을 만들지 못했어요: ${m}`,
    loadFail: '음성 엔진을 불러오지 못했어요 (모델 파일을 받지 못함)', loadFailMsg: (m) => `음성 엔진을 불러오지 못했어요: ${m}`,
    cast: '등장인물', pages: '쪽 넘기기', controls: '재생 조작', loading: '음성 엔진 불러오는 중',
    minutes: (m) => `약 ${m}분`, episodes: (n) => `${n}화`, epLabel: (n) => `${n}화`, addSeries: '연재 전체를 재생목록에 담기',
    search: '제목·작가로 찾기', nextEp: '다음 화로 넘어갈게요.',
    engineSet: '엔진 설정', engModel: '모델', engMAuto: '자동 (기기에 맞춰 고름)', engMF32: '32비트 (원본과 같음, 약 400MB)',
    engMInt8: '8비트 (가벼움, 약 177MB)',
    engHint: 'PC에서만 바꿀 수 있습니다. 32비트는 원본과 같은 음질이고 WebGPU(안 되면 CPU)로, 8비트는 가볍고 CPU로 돕니다. 바꾸면 모델을 새로 받고 페이지를 다시 불러옵니다.',
    engApply: '적용', engClear: '받은 모델 지우기', engClearAsk: '이 기기에 받아 둔 음성 모델을 지울까요? 다음에 열 때 다시 받습니다.',
    library: '책장 전체 보기', libTitle: '책장', libCover: '표지로', libRead: '읽기', libPutBack: '책장에 꽂기',
    libMore: (n) => `모두 보기 · ${n}권`, libLess: '접기', libBooks: (n) => `${n}권`, libJump: '모음 바로 가기', bgm: '배경음악', sfx: '효과음·자연 소리',
  },
  en: {
    shelf: 'Stories', kids: 'Kids', teens: 'Teens', app: 'Read Lab', toCover: 'Back to the cover', theater: 'Theater mode', theaterExit: 'Exit theater mode', video: 'Save as video (MP4)', videoShort: 'Save video', videoVoice: (n, m) => `Making voices ${n}/${m}`, videoSound: 'Mixing sound', videoFrames: (p) => `Making the video ${p}%`, videoCancel: 'Cancel', videoDone: 'Video saved', videoNeed: 'Open a story and wait for the AI voice to be ready', videoNeed3d: 'Turn on the sand picture or the 3D scene to make a video', videoFail: (m) => `Could not make the video (${m})`, videoNote: 'Once saved, watching it needs no voice making. Keep the screen on while it works.', scene3d: '3D scene', artPick: 'Picture', artNote: 'Stories without a sand picture yet are shown in 3D.', artSand: 'Sand', to3d: 'See it in 3D', toFlat: 'See the drawing', toSand: 'See it in sand', scene3dNote: 'Off shows a drawing instead. Turn it off if the device gets hot.', ai: 'AI voice', aiTitle: 'About', aiCover: 'The voices are made by AI',
    settings: 'Settings', langName: 'Language', qualityNote: 'Better quality takes longer to make.', seek: 'Position', srcPick: 'Choose a collection', shelfPick: 'Choose a collection',
    today: 'Story of the day', resumeLabel: 'Keep listening', libSearch: 'Find a book', none: (q) => `No story found for “${q}”.`, noneOther: (a, n) => `See ${n} in ${a}`,
    coverLang: '한국어', tocPrev: 'Earlier collections', tocNext: 'More collections',
    close: 'Close', playlist: 'Playlist', plPlay: 'Play', plClear: 'Clear', lists: 'My lists', listsBtn: 'Manage', listPick: 'Choose a playlist', listNew: 'New list name', listMake: 'Create', listMain: 'My list', listName: 'List name', listRename: 'Rename', listCopy: 'Copy', listDel: 'Delete', listMix: 'Shuffle',
    listSum: (n, m) => (n ? `${n} ${n === 1 ? 'story' : 'stories'}, about ${m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}` : `${m} min`}` : 'Nothing here yet'), listDelAsk: (n) => `Delete the list “${n}”?`, listCopyName: (n) => `${n} copy`, listMode: (l, a) => `${a} · ${l}`,
    listNote: 'Saved in this browser. Save to a file to keep a copy or move it to another device.', listSave: 'Save to a file', listLoad: 'Load a file', listLoaded: (n) => `Loaded ${n} list(s).`, listBad: 'This is not a list file.', addMany: (n) => `Add all ${n} stories?`, heard: 'Heard', viewPick: 'Show', vAll: 'Everything', vFav: 'Favorites', vRecent: 'Recently played', vNew: 'Not heard yet', vDone: 'Heard', sortPick: 'Order', sBase: 'By collection', sTitle: 'A to Z', sShort: 'Shortest first', sLong: 'Longest first', fav: 'Favorite',
    vNone: { fav: 'Tap ♡ on a story cover to keep it here.', recent: 'Nothing played yet.', new: 'You have heard them all!', done: 'No story finished yet.' },
    plEmpty: 'Tap ＋ to add to the playlist', plAddShown: 'Add all',
    voices: 'Change voices', pgPrev: 'Back', pgNext: 'Next', repeat: 'Repeat', rOff: 'No repeat', rOne: 'This story only',
    rList: 'The whole playlist', quality: 'Voice quality', qFast: 'Fast', qMid: 'Normal', qGood: 'Best',
    prevLine: 'Previous sentence', nextLine: 'Next sentence', play: 'Play', pause: 'Pause', all: 'All',
    count: (n) => `${n}`, up: 'up', down: 'down', remove: 'remove', addOnce: 'add to playlist', addAgain: 'add again',
    clearAsk: 'Clear the playlist?', slow: 'Making the voice…', again: 'Let’s hear it again!',
    nextStory: 'Next story!', end: 'The end! Press play to hear it again.', pic: 'picture', voiceOf: 'voice', ageOf: 'age',
    hear: 'Listen', think: 'Let’s think!', quiz: 'Quiz time!', cover: 'Cover', page: (a, b) => `Page ${a} / ${b}`, prog: (a, b) => `Line ${a}/${b}`, progTitle: 'Line being read / all lines (title included)',
    tapHint: 'Press play, or tap a sentence to hear it.', readFirst: 'Read first while the voice gets ready.',
    coverSub: (n) => `${n.toLocaleString('en-US')} stories to hear in English`,
    readyPre: 'Ready', ready: (b) => `Ready (${b})`, synthFail: (m) => `Could not make the voice: ${m}`,
    loadFail: 'Could not load the voice engine (model files)', loadFailMsg: (m) => `Could not load the voice engine: ${m}`,
    cast: 'Characters', pages: 'Turn pages', controls: 'Player controls', loading: 'Loading the voice engine…',
    minutes: (m) => `about ${m} min`, episodes: (n) => `${n} parts`, epLabel: (n) => `Part ${n}`, addSeries: 'add all parts to playlist',
    search: 'Search by title', nextEp: 'On to the next part!',
    engineSet: 'Engine settings', engModel: 'Model', engMAuto: 'Auto (picked for this device)', engMF32: '32-bit (same as original, ~400 MB)',
    engMInt8: '8-bit (light, ~177 MB)',
    engHint: 'Available on computers only. 32-bit sounds the same as the original and runs on WebGPU (or the CPU if WebGPU is unavailable); 8-bit is lighter and runs on the CPU. Changing this downloads the model again and reloads the page.',
    engApply: 'Apply', engClear: 'Delete saved models', engClearAsk: 'Delete the voice model saved on this device? It will download again next time.',
    library: 'See the whole bookshelf', libTitle: 'Bookshelf', libCover: 'Cover', libRead: 'Read', libPutBack: 'Put it back',
    libMore: (n) => `Show all · ${n}`, libLess: 'Show less', libBooks: (n) => `${n} books`, libJump: 'Jump to a shelf', bgm: 'Background music', sfx: 'Sound effects',
  },
};
// 모음 이름(영문 모드)
const SRC_EN = {
  탈무드: 'Talmud', 이솝우화: 'Aesop’s Fables', '한국 전래동화': 'Korean Tales', '영국 민담': 'English Tales',
  '그림 형제': 'Brothers Grimm', 안데르센: 'Andersen', 페로: 'Perrault', '세계 민담': 'World Tales', 고사성어: 'Chinese Fables',
  '명작 동화': 'Classic Tales', '명작 연재': 'Classic Series', '자연 관찰': 'Nature Notes', '우리 고전': 'Korean Classics',
  '신화와 역사': 'Myths & History', '세계 도시 탐방': 'World City Trips',
  '세계 위인': 'Famous People', '과학 탐구': 'Science Quest', '속담 이야기': 'Korean Proverbs',
  '근대 소설': 'Korean Modern Fiction', '근대 수필': 'Korean Modern Essays', '고전 산문': 'Korean Classical Prose',
  '고전 수필': 'Korean Classical Essays', '수필·편지': 'Essays & Letters', '과학 고전': 'Science Classics',
  '인문 고전': 'Humanities Classics', '삼국사기·삼국유사': 'Samguk Sagi & Yusa', '삼국지': 'Romance of the Three Kingdoms',
  '초한지': 'The Chu–Han War', '조선왕조실록': 'Annals of the Joseon Dynasty', '세계 단편': 'World Short Stories',
  '세계 장편': 'World Novels', '셰익스피어': 'Shakespeare', '연설과 기록': 'Speeches & Records',
  '추리·괴기 명작': 'Mystery & Gothic Tales', '교양 강연': 'Talks',
  '세계사 이야기': 'World History Tales', '그리스 신화': 'Greek Myths', '세계사': 'World History', '세계 고전': 'World Classics',
  '사기 열전': 'Records of the Grand Historian', '자연과 생태': 'Nature & Ecology',
  '직업 이야기': 'Jobs People Do', '직업과 진로': 'Work & Careers', '마음과 관계': 'Hearts & Relationships', '로봇과 인공지능': 'Robots & AI', '마음과 생활': 'Feelings & Everyday Life', '발명과 로봇': 'Inventions & Robots',
  '안전 이야기': 'Staying Safe', '논리 이야기': 'Logic Stories', '명절과 풍습': 'Korean Holidays & Customs', '세계의 문화': 'World Cultures', '세계 나라 여행': 'Countries of the World',
  '그림과 음악': 'Art & Music', '생각 실험': 'Thought Experiments', '수학 이야기': 'Math Stories', '경제 이야기': 'Economics Stories', '한국사': 'Korean History',
  '인물 이야기': 'Lives', '마음의 과학': 'Science of the Mind', '토론 이야기': 'Debates', '예술 이야기': 'Stories of Art', '과학사 이야기': 'Turning Points in Science',
};
const VOICE_LABEL_EN = {
  F1: 'Woman 1', F2: 'Woman 2', F3: 'Woman 3', F4: 'Woman 4', F5: 'Woman 5',
  M1: 'Man 1', M2: 'Man 2', M3: 'Man 3', M4: 'Man 4', M5: 'Man 5',
};

// 삽화 배경별 꾸밈 그림과 위치(%)
// 배경 그림: 배경마다 10장(art/bg/<bg>-01.svg ~ 10.svg).
// 그림마다 어울리는 지역을 표시: k = 한국·동아시아(초가·한옥·논·대나무·연꽃·한국 궁궐), w = 서양·그 밖, n = 어디에나.
// 이야기도 지역을 정해 어울리는 그림끼리만 돌림 → 쪽마다 그림이 바뀌어도 한 이야기 안에서 분위기가 이어짐.
const ART_BG = new Set(['forest', 'field', 'sky', 'river', 'house', 'village', 'palace', 'night']);
const ART_TAGS = {
  field: 'nnknwwnnnn', forest: 'nnnknnnnnn', sky: 'nnnnnnnnnn', river: 'nnnnnnknnn',
  house: 'kkkkwwwwww', village: 'kkkwwwwwww', palace: 'kkkkkwwwww', night: 'nwnnnknwnn',
};
const EAST_SRC = new Set(['한국 전래동화', '고사성어', '속담 이야기', '우리 고전', '근대 소설', '근대 수필', '고전 산문', '고전 수필',
  '삼국사기·삼국유사', '삼국지', '초한지', '사기 열전', '수호지', '홍루몽', '조선왕조실록', '근대시', '한국사', '명절과 풍습']);
const KR_RE = /대구|여수|서울|경주|부산|제주|인천|수원|전주|안동|강릉|세종|장영실|허준|한글|한양/;
const EA_RE = /도쿄|교토|오사카|삿포로|베이징|상하이|시안|타이베이|홍콩|논어|네모 떡|진시황|만리장성|장안|송나라|명나라|신해혁명|도쿠가와|메이지|무사 정권|겐지|헤이케|나라 탐방|후쿠오카|광저우|청두|일본|중국/; // 한국 밖 동아시아: 궁궐만 동아시아 그림
function hashOf(str) {
  let h = 7;
  for (const c of str) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}
const INDEX_BY_ID = new Map(INDEX.map((s) => [s.id, s]));
// 이 이야기·배경에서 쓸 그림 번호 목록(0~9)
// 이야기 지역: k 한국, ea 한국 밖 동아시아, w 서양·그 밖
const regionOf = (meta) => (EAST_SRC.has(meta.source) || KR_RE.test(meta.title || '') ? 'k' : EA_RE.test(meta.title || '') ? 'ea' : 'w');
function artPool(bg, meta) {
  const tags = ART_TAGS[bg];
  const region = regionOf(meta);
  const ok = region === 'k' ? 'kn' : region === 'w' ? 'wn' : bg === 'palace' ? 'k' : 'n';
  const pool = [...tags].map((c, i) => (ok.includes(c) ? i : -1)).filter((i) => i >= 0);
  return pool.length ? pool : [...tags].map((_, i) => i);
}
// page 0(표지)은 책(연재면 연재 전체)과 배경으로 정해진 그림, 본문 쪽은 같은 목록에서 차례로 다음 그림.
// 영어 모드에서도 같게 나오도록 색인의 원래(한국어) 정보로 고름. 직접 만든 이야기는 id로.
function artOf(scene, id, page = 0) {
  const meta = INDEX_BY_ID.get(id) || { id };
  const bg = ART_BG.has(scene?.bg) ? scene.bg : 'field';
  const pool = artPool(bg, meta);
  const n = pool[(hashOf(`${meta.sr || meta.id}|${bg}`) + page) % pool.length];
  return `art/bg/${bg}-${String(n + 1).padStart(2, '0')}.svg`;
}
const ITEM_X = { 1: [50], 2: [30, 70], 3: [20, 50, 80], 4: [14, 38, 62, 86] };

// 표현 태그는 합성에만 쓰고 화면에는 숨김
const TAG_RE = /<\s*[a-z]+\s*>/gi;
const shown = (t) => t.replace(TAG_RE, ' ').replace(/\s+/g, ' ').trim();

const $ = (id) => document.getElementById(id);
const el = {
  engine: $('engine'), storyList: $('storyList'), scene: $('scene'), storyTitle: $('storyTitle'),
  storySource: $('storySource'), legend: $('castLegend'), book: $('book'), hint: $('hint'), page: $('page'),
  pgPrev: $('pgPrev'), pgNext: $('pgNext'), pgNum: $('pgNum'), voices: $('voices'), pager: document.querySelector('.pager'),
  shelf: $('shelf'), openShelf: $('openShelf'), closeShelf: $('closeShelf'), backdrop: $('shelfBackdrop'),
  castList: $('castList'), repeat: $('repeat'),
  playlist: $('playlist'), plPlay: $('plPlay'),
  play: $('playBtn'), prev: $('prevBtn'), next: $('nextBtn'), steps: $('steps'), progress: $('progress'),
  editor: $('editor'), openEditor: $('openEditor'), edTitle: $('edTitle'), edBody: $('edBody'),
};

// 단추 그림 바꾸기(index.html 의 <symbol>)
const setIcon = (b, name) => b.querySelector('use').setAttribute('href', `#i-${name}`);
// 듣는 위치: 진행 막대와 "몇 번째 / 전체" 글자를 함께 바꿈(n: 1부터, 0 = 아직 안 들음)
const seek = $('seek');
function showProgress(n) {
  el.progress.textContent = t('prog', n, seq.length);
  seek.max = Math.max(1, seq.length);
  seek.value = n;
  seek.style.setProperty('--p', `${(n / Math.max(1, seq.length)) * 100}%`);
}

// 음성 엔진은 가능하면 별도 스레드(워커)에서 돌림 → 합성 중에도 화면이 멈추지 않음
const tts = await createTTS();
// 기본 목소리는 미리 만든 소리를 받아 씀. 목소리를 바꿨거나 파일이 없는 문장만 음성 엔진으로 합성(엔진은 그때 처음 받음)
const voices = createVoices();
// 저장 공간이 부족해도 브라우저가 모델 캐시를 지우지 않도록 영구 저장 요청(워커에서는 못 함)
try { navigator.storage?.persist?.(); } catch (_) { /* unsupported */ }
let ready = false; // 지금 이야기를 바로 들을 수 있는지(소리를 받았거나 엔진이 준비됨)
let premade = false; // 지금 이야기를 받은 소리로 모두 읽을 수 있는지
// 음성 엔진 상태 글씨: 언어를 바꾸거나 화면 글자를 다시 그려도 지금 상태(불러오는 중·준비 완료·실패)가 유지되게 따로 기억
let engineState = 'idle'; // 'idle'(아직 안 씀) | 'loading' | 'ready' | 'fail'
let engineErr = '';
let statusMsg = ''; // 엔진이 보낸 마지막 진행 문구(한국어)
let lang = loadLang();
let age = loadAge();
let stories = storiesFor(lang);
let story = null;
let book = loadLists(); // 저장한 목록들
let playlist = curList().ids; // 재생목록: 이야기 id 배열 (같은 이야기를 여러 번 담아도 됨)
let srcFilter = loadFilter(); // 이야기 목록 모음 태그: 'all' 또는 source 값(탈무드, 이솝우화, 내 이야기 …)
let plPos = -1; // 듣는 목록의 몇 번째인지 (-1: 목록 밖)
let plList = ''; // 듣는 목록 id. 듣는 동안 다른 목록을 골라 보아도 듣던 목록이 이어짐
let done = loadIds(DONE_KEY); // 끝까지 들은 이야기
let fav = loadIds(FAV_KEY); // 즐겨찾기
let recent = loadIds(RECENT_KEY); // 최근 들은 이야기(뒤가 최근)
const VIEWS = ['all', 'fav', 'recent', 'new', 'done'];
const SORTS = ['base', 'title', 'short', 'long'];
let shelfView = loadView();
let seq = []; // 읽을 순서: 본문 + 마무리 질문. { who, text, ask, q }
let sents = []; // 문장 번호 → 화면의 <span>/<p>
let units = []; // 쪽을 나누는 단위(문단, 질문 상자): { node, first, ask }
let pages = []; // 쪽 <div>
let pageOf = []; // 문장 번호 → 쪽 번호
let curPage = 0;
let idx = 0;
let playing = false;
let runId = 0;
let audioCtx = null;
const bgm = createBGM(() => ensureCtx());
const sfx = createSFX(() => ensureCtx());
let source = null;
// key → { p: Promise<Float32Array>, started: boolean }
const audioCache = new Map();

/* ---------- 언어 (한국어 / 영문 학습 모드) ---------- */
function loadAge() {
  try { return localStorage.getItem(AGE_KEY) === 'teen' ? 'teen' : 'kid'; } catch (_) { return 'kid'; }
}
function loadLang() {
  if (!HAS_EN) return 'ko';
  try { return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ko'; } catch (_) { return 'ko'; }
}
// 영문 모드: 영어 원고(stories/en/*.js)가 있는 이야기만, 제목·대사·질문을 영어로 바꿔 씀.
// 인물(cast)은 한국어 이야기와 같은 객체를 써서 목소리 바꾸기가 두 모드에 함께 반영됨.
// 독자: 'kid'(어린이, 기본) | 'teen'(청소년: age: 'teen' 인 이야기). 영문 모드는 청소년 영어 원고가 있을 때만 청소년을 고를 수 있음.
// 목록은 색인(stories/index.js: 제목·모음·그림·파일 위치)만으로 만들고, 본문은 열 때 loadStory()로 받음
function storiesFor(l, a = age) {
  if (l === 'en') {
    const teen = a === 'teen' && HAS_TEEN_EN;
    return INDEX.filter((s) => s.en && (s.age === 'teen') === teen)
      .map((s) => ({ ...s, title: s.en.title, koTitle: s.title, lang: 'en' }));
  }
  if (a === 'teen') return INDEX.filter((s) => s.age === 'teen');
  return [...INDEX.filter((s) => !s.age), ...loadUserStories()];
}
// 이야기 파일 받기(파일 단위로 한 번만). 영문 모드는 영어 원고 파일도 받아 합침.
// 인물(cast)은 한국어 이야기 객체의 것을 그대로 써서 목소리 바꾸기가 두 모드에 함께 반영됨
const fileCache = new Map();
function loadFile(f) {
  if (!fileCache.has(f)) {
    const p = import(`./stories/${f}`).then((m) => m.default);
    p.catch(() => fileCache.delete(f)); // 실패하면 다음에 다시 시도
    fileCache.set(f, p);
  }
  return fileCache.get(f);
}
async function loadStory(id) {
  const meta = stories.find((s) => s.id === id);
  if (!meta) return null;
  if (meta.user) return meta;
  const ko = (await loadFile(meta.f)).find((s) => s.id === id);
  if (!ko) throw new Error(`이야기를 찾지 못함: ${id}`);
  if (meta.lang !== 'en') return ko;
  const en = (await loadFile(meta.en.f))[id];
  // 문제(quiz)는 영어 원고에 있을 때만(한글 문제가 영어 모드에 섞이지 않게)
  return { ...ko, ...en, cast: ko.cast, quiz: en.quiz, lang: 'en', koTitle: ko.title };
}
// 재생목록·이어 읽기는 모드(언어·독자)마다 따로 저장
// (함수 선언이어야 함: 맨 위에서 목록을 읽을 때 이미 쓰임)
function keyOf(k) {
  if (lang === 'en') return age === 'teen' && HAS_TEEN_EN ? `${k}:en:teen` : `${k}:en`;
  return age === 'teen' ? `${k}:teen` : k;
}
const isEn = () => lang === 'en';
function t(k, ...args) {
  const v = UI[lang][k] ?? UI.ko[k];
  return typeof v === 'function' ? v(...args) : v;
}
// 영문 모드에서는 한글로 적힌 작가 이름을 숨김(영어 원고 본문에 작가가 영어로 소개됨)
const authorOf = (s) => (s.author && !(isEn() && /[가-힣]/.test(s.author)) ? s.author : '');
const srcLabel = (src) => (isEn() ? SRC_EN[src] || src : src);
// 정적 화면 글자: data-i18n(글자), data-i18n-aria(aria-label), data-i18n-title(title)
function applyUI() {
  for (const n of document.querySelectorAll('[data-i18n]')) n.textContent = t(n.dataset.i18n);
  for (const n of document.querySelectorAll('[data-i18n-aria]')) n.setAttribute('aria-label', t(n.dataset.i18nAria));
  for (const n of document.querySelectorAll('[data-i18n-title]')) n.title = t(n.dataset.i18nTitle);
  for (const n of document.querySelectorAll('[data-i18n-ph]')) n.placeholder = t(n.dataset.i18nPh);
  for (const n of document.querySelectorAll('[data-lang]')) n.hidden = n.dataset.lang !== lang;
  document.title = t('app');
}
function nameOf(who) {
  return story?.names?.[who] || who;
}

/* ---------- 저장 ---------- */
function loadUserStories() {
  try { return JSON.parse(localStorage.getItem(USER_KEY) || '[]'); } catch (_) { return []; }
}
function saveUserStories() {
  try { localStorage.setItem(USER_KEY, JSON.stringify(stories.filter((s) => s.user))); } catch (_) { /* ignore */ }
}
// 목록은 모드(언어·독자)마다 따로. 처음이면 전에 쓰던 재생목록을 "기본 목록"으로 옮겨 옴
function loadLists() {
  const has = new Set(stories.map((s) => s.id));
  const read = (k) => { try { return JSON.parse(localStorage.getItem(keyOf(k)) || 'null'); } catch (_) { return null; } };
  const clean = (ids) => (Array.isArray(ids) ? ids.filter((id) => has.has(id)) : []);
  const v = read(LISTS_KEY);
  const lists = (Array.isArray(v?.lists) ? v.lists : []).filter((l) => l && l.id && typeof l.name === 'string')
    .map((l) => ({ id: String(l.id), name: l.name, ids: clean(l.ids) }));
  if (!lists.length) lists.push({ id: 'main', name: t('listMain'), ids: clean(read(PLAYLIST_KEY)) });
  return { cur: lists.some((l) => l.id === v?.cur) ? v.cur : lists[0].id, lists };
}
function curList() { return book.lists.find((l) => l.id === book.cur) || book.lists[0]; }
function loadIds(k) {
  try { return new Set(JSON.parse(localStorage.getItem(keyOf(k)) || '[]')); } catch (_) { return new Set(); }
}
function saveIds(k, set) {
  try { localStorage.setItem(keyOf(k), JSON.stringify([...set])); } catch (_) { /* ignore */ }
}
function loadView() {
  let v = null;
  try { v = JSON.parse(localStorage.getItem(VIEW_KEY) || 'null'); } catch (_) { /* ignore */ }
  return { view: VIEWS.includes(v?.view) ? v.view : 'all', sort: SORTS.includes(v?.sort) ? v.sort : 'base' };
}
function markDone(id) {
  if (done.has(id)) return;
  done.add(id);
  saveIds(DONE_KEY, done);
  renderStoryList();
}
// 듣기 시작하면 최근 목록 맨 뒤(가장 최근)로
function markRecent(id) {
  recent.delete(id);
  recent.add(id);
  while (recent.size > 60) recent.delete(recent.values().next().value);
  saveIds(RECENT_KEY, recent);
}
function toggleFav(ids) {
  const all = ids.every((id) => fav.has(id));
  for (const id of ids) { if (all) fav.delete(id); else fav.add(id); }
  saveIds(FAV_KEY, fav);
  renderFav();
  renderStoryList();
}
// 이야기 표지의 ♡(지금 이야기)와 책장에서 꺼낸 책의 ♡(연재는 고른 화)
function renderFav() {
  for (const [b, id] of [[$('favBtn'), story?.id], [$('libFav'), pulled?.pick?.id]]) b.setAttribute('aria-pressed', String(!!id && fav.has(id)));
}
function savePlaylist() {
  curList().ids = playlist;
  try {
    localStorage.setItem(keyOf(LISTS_KEY), JSON.stringify(book));
    localStorage.setItem(keyOf(PLAYLIST_KEY), JSON.stringify(playlist));
  } catch (_) { /* ignore */ }
}
try {
  const saved = localStorage.getItem(REPEAT_KEY);
  el.repeat.value = ['off', 'one', 'list'].includes(saved) ? saved : (saved ? 'list' : 'off');
} catch (_) { /* ignore */ }
el.repeat.onchange = () => { try { localStorage.setItem(REPEAT_KEY, el.repeat.value); } catch (_) { /* ignore */ } };

/* ---------- 색상/목소리 ---------- */
function characters() {
  return Object.keys(story.cast).filter((n) => n !== NARRATOR);
}
function colorOf(name) {
  if (name === NARRATOR) return null;
  return COLORS[characters().indexOf(name) % COLORS.length];
}
// 목소리는 자동 배정: 아직 안 쓴 목소리부터 차례로. 필요하면 "목소리 바꾸기"에서 변경.
function castOf(name) {
  if (!story.cast[name]) {
    const used = new Set(Object.values(story.cast).map((c) => c.voice));
    const voice = VOICES.find((v) => !used.has(v)) || VOICES[Object.keys(story.cast).length % VOICES.length];
    story.cast[name] = { voice, speed: name === NARRATOR ? 0.95 : 1.0 };
  }
  const c = story.cast[name];
  if (!AGES[c.age]) c.age = guessAge(name);
  return c;
}
function buildSeq() {
  // 맨 앞은 제목(표지에서 해설이 읽음), 이어서 본문, 끝에 마무리 질문
  const title = { who: NARRATOR, text: story.title, ask: false, q: false, title: true };
  // 시(poem): 빈 줄('')은 연 구분 → 읽지 않고, 다음 행에 stanza 표시(화면에서 띄우고 읽을 때 조금 더 쉼)
  const body = [];
  let stanza = false;
  for (const [who, text] of story.lines) {
    if (!text) { stanza = true; continue; }
    body.push({ who, text, ask: false, q: false, stanza });
    stanza = false;
  }
  const outro = (story.outro?.length ? story.outro : isEn() ? DEFAULT_OUTRO_EN : DEFAULT_OUTRO)
    .map((text, k) => ({ who: NARRATOR, text, ask: true, q: k > 0 }));
  if (!story.quiz?.length) return [title, ...body, ...outro];
  // 4지선다 문제: 인사 한 줄 → 문제마다 [문제, 보기 넷(마지막 보기 뒤 생각할 틈), 정답]
  const en = story.lang === 'en';
  const quiz = [outro[0]];
  story.quiz.forEach(({ q, c, a }, k) => {
    quiz.push({ who: NARRATOR, text: en ? `Question ${k + 1}. ${q}` : `${['첫', '두', '세'][k] || k + 1} 번째 문제예요. ${q}`, ask: true, q: false, kind: 'quiz' });
    c.forEach((x, j) => quiz.push({ who: NARRATOR, text: en ? `Number ${j + 1}, ${x.replace(/[.!?]$/, '')}.` : `${j + 1}번, ${x}.`, ask: true, q: j === c.length - 1, kind: 'opt' }));
    const ans = c[a].replace(/[.!?]$/, '');
    quiz.push({ who: NARRATOR, text: en ? `The answer is number ${a + 1}: ${ans}!` : `정답은 ${a + 1}번, ${ans}!`, ask: true, q: false, kind: 'ans', right: a });
  });
  // 문제 뒤에 생각할 거리(정답 없음): 천천히 하나씩
  quiz.push(...outro.slice(1).map((l) => ({ ...l, q: false, kind: 'think' })));
  return [title, ...body, ...quiz];
}
function keyFor(i) {
  const { who, text } = seq[i];
  const c = castOf(who);
  return `${storyKey()}|${i}|${c.voice}|${c.speed}|${c.age}|${el.steps.value}|${text}`;
}
const storyKey = () => `${story.id}:${story.lang || 'ko'}`;

/* ---------- 합성 캐시 ---------- */
// 목소리·품질·이야기·위치가 바뀌면 필요 없어진 합성을 버려서(합성 중인 것도 중간에 멈춤), 바뀐 설정이 곧바로 반영되게 함.
// from 을 주면 from ~ from+LOOKAHEAD 문장은 버리지 않음(재생을 누를 때 미리 만들던 문장을 다시 만들지 않도록).
// 다 만든 소리는 그대로 둠.
function cancelPending(from = -1) {
  const keep = new Set();
  for (let k = 0; from >= 0 && k <= LOOKAHEAD && from + k < seq.length; k++) keep.add(keyFor(from + k));
  for (const [k, e] of audioCache) {
    if (!e.done && !keep.has(k)) { e.ctl.abort(); audioCache.delete(k); }
    // 다른 이야기의 다 만든 소리는 지움(이야기 한 편이 수십 MB라 쌓이면 휴대폰 메모리가 모자람)
    else if (e.done && story && !k.startsWith(`${storyKey()}|`)) audioCache.delete(k);
  }
}
// 이야기 언어와 빠르기(영문 모드는 조금 천천히). 재생 때 pitch 배로 빨라지므로 합성은 그만큼 천천히.
function speechOf(c) {
  const a = ageOf(c);
  const speed = c.speed * BASE_SPEED * a.speed / a.pitch;
  return story.lang === 'en' ? { lang: 'en', speed: speed * (story.age === 'teen' ? EN_SPEED_TEEN : EN_SPEED) } : { lang: 'ko', speed };
}
// 낭독용 표기: 검열로 지운 자리(××, ○○)는 옛 관례대로 '모모'로 읽고, 책 제목 괄호(「」『』《》〈〉)는 소리 내지 않음
const speakText = (t) => t.replace(/[×○]{2,}/g, '모모').replace(/[×○]/g, '모').replace(/[「」『』《》〈〉]/g, '');
function audioFor(i) {
  const k = keyFor(i);
  if (!audioCache.has(k)) {
    const { who, text } = seq[i];
    const c = castOf(who);
    const node = sents[i];
    node?.classList.add('busy');
    node?._parts?.forEach((p) => p.classList.add('busy'));
    const entry = { started: false, ctl: new AbortController() };
    const at = story;
    const spoken = speakText(text);
    const sp = speechOf(c);
    entry.p = (async () => {
      const got = at.user ? null : await voices.line(at.id, sp.lang, i, voiceKey(c.voice, sp.speed, spoken));
      if (got) return got;
      if (entry.ctl.signal.aborted) throw new DOMException('취소됨', 'AbortError');
      await needEngine();
      return tts.synth(spoken, {
        voice: c.voice, steps: Number(el.steps.value), ...sp,
        signal: entry.ctl.signal, onStart: () => { entry.started = true; },
      });
    })().finally(() => { node?.classList.remove('busy'); node?._parts?.forEach((p) => p.classList.remove('busy')); });
    entry.p.then(() => { entry.done = true; }, () => {});
    entry.p.catch(() => { if (audioCache.get(k) === entry) audioCache.delete(k); });
    audioCache.set(k, entry);
  }
  return audioCache.get(k).p;
}
function warmup(from = 0) {
  if (!ready || !story) return;
  for (let k = 0; k <= LOOKAHEAD && from + k < seq.length; k++) audioFor(from + k).catch(() => {});
}

/* ---------- 오디오 ---------- */
function ensureCtx() {
  // iPhone Safari: 무음 모드(옆 스위치)에서는 Web Audio 소리가 꺼짐 → 음악 앱처럼 '재생' 용도로 알려 무음 모드에서도 나오게.
  // audioSession 은 Safari 16.4+ 에만 있음(없으면 무시).
  try { if (navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; } catch (_) { /* unsupported */ }
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    // 소리가 안 날 때 원인을 보려고 오디오 상태를 진단 기록에 남김(iOS는 'interrupted' 상태가 있음)
    const logState = () => console.info(`[player] 오디오 ${audioCtx.state}, audioSession=${navigator.audioSession?.type || '없음'}`);
    audioCtx.onstatechange = logState;
    logState();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}
function stopAudio() {
  fxEnd();
  sfx.cancel();
  if (source) { source.onended = null; try { source.stop(); } catch (_) { /* ended */ } source = null; }
}
// tail: 소리 뒤에 붙일 쉼(ms). 타이머(setTimeout)로 기다리지 않고 소리 안에 무음으로 넣음 →
// 화면이 꺼져 타이머가 느려져도(백그라운드에서 최대 1초 단위) 쉼 길이가 그대로 유지됨
// rate: 목소리 나이의 음 높이(재생 속도). 쉼은 rate 배 길게 넣어 실제 쉼 길이가 같게 함.
// fxi: 읽는 문장 번호(주면 말하는 인물·낱말 밝히기·효과음을 소리에 맞춰 보여 줌)
function playPCM(pcm, tail = 0, rate = 1, fxi = -1) {
  const ctx = ensureCtx();
  const pad = Math.floor((tail / 1000) * VOICE_RATE * rate);
  const buf = ctx.createBuffer(1, pcm.length + pad, VOICE_RATE);
  buf.copyToChannel(pcm, 0);
  return new Promise((resolve) => {
    source = ctx.createBufferSource();
    source.buffer = buf;
    source.playbackRate.value = rate;
    source.connect(ctx.destination);
    source.onended = () => { source = null; resolve(); };
    source.start();
    if (fxi >= 0) fxBegin(fxi, pcm, rate, ctx.currentTime);
    // 목소리가 나오는 동안만 배경음악·자연 소리를 줄임(뒤에 붙인 쉼 동안은 다시 키움)
    bgm.duck(ctx.currentTime, ctx.currentTime + pcm.length / VOICE_RATE / rate);
    sfx.duck(ctx.currentTime, ctx.currentTime + pcm.length / VOICE_RATE / rate);
  });
}
function wait(ms) { return new Promise((r) => setTimeout(r, ms)); }

/* ---------- 반복 / 재생목록 ---------- */
// 음악 플레이어처럼: 재생목록에서 듣는 중이면 끝나면 다음 이야기로.
//  반복 안 함: 목록 끝에서 멈춤 / 한 편 반복: 지금 이야기만 다시 / 목록 반복: 끝나면 목록 처음으로.
// 재생목록 밖의 이야기는 한 편 반복일 때만 다시 들려줌.
function nextStep() {
  const mode = el.repeat.value;
  if (mode === 'one') return { id: story.id, pos: plPos };
  const q = book.lists.find((l) => l.id === plList)?.ids || [];
  if (plPos < 0 || q[plPos] !== story.id) {
    // 재생목록 밖에서 연재를 듣는 중이면 다음 화로 이어 감
    const meta = stories.find((s) => s.id === story.id);
    const nx = meta?.sr && stories.find((s) => s.sr === meta.sr && s.ep === meta.ep + 1);
    return nx ? { id: nx.id, pos: -1, nextEp: true } : null;
  }
  if (plPos + 1 < q.length) return { id: q[plPos + 1], pos: plPos + 1 };
  if (mode === 'list' && q.length) return { id: q[0], pos: 0 };
  return null;
}
async function playFromList(pos) {
  if (!ready || !playlist[pos]) return;
  ensureCtx();
  closeShelf();
  plList = book.cur;
  if (await selectStory(playlist[pos], pos)) run(0);
}
function addToList(id) {
  playlist.push(id);
  savePlaylist();
  renderPlaylist();
  renderStoryList();
}
function removeFromList(pos) {
  playlist.splice(pos, 1);
  if (plList === book.cur) {
    if (plPos === pos) plPos = -1;
    else if (plPos > pos) plPos -= 1;
  }
  savePlaylist();
  renderPlaylist();
  renderStoryList();
}
function moveInList(pos, d) {
  const to = pos + d;
  if (to < 0 || to >= playlist.length) return;
  [playlist[pos], playlist[to]] = [playlist[to], playlist[pos]];
  if (plList === book.cur) {
    if (plPos === pos) plPos = to;
    else if (plPos === to) plPos = pos;
  }
  savePlaylist();
  renderPlaylist();
}
// 목록에 담긴 이야기 줄들(옆 칸과 관리 창에서 함께 씀)
function listRows() {
  const title = (id) => stories.find((s) => s.id === id)?.title || id;
  return playlist.map((id, pos) => {
    const li = document.createElement('li');
    li.classList.toggle('on', plList === book.cur && pos === plPos);
    const tb = document.createElement('button');
    tb.type = 'button';
    tb.className = 'pl-title';
    tb.textContent = title(id);
    tb.onclick = () => { $('lists').close(); playFromList(pos); };
    const mk = (label, aria, fn) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'pl-btn'; b.textContent = label; b.setAttribute('aria-label', aria); b.onclick = fn;
      return b;
    };
    li.append(tb,
      mk('▲', `${title(id)} ${t('up')}`, () => moveInList(pos, -1)),
      mk('▼', `${title(id)} ${t('down')}`, () => moveInList(pos, 1)),
      mk('✕', `${title(id)} ${t('remove')}`, () => removeFromList(pos)));
    return li;
  });
}
function renderPlaylist() {
  el.playlist.replaceChildren(...listRows());
  $('listPick').replaceChildren(...book.lists.map((l) => new Option(`${l.name} (${l.ids.length})`, l.id, false, l.id === book.cur)));
  $('plist').classList.toggle('empty', !playlist.length);
  el.plPlay.disabled = !ready || !playlist.length;
  if ($('lists').open) renderLists();
}
el.plPlay.onclick = () => playFromList(0);
// 지금 목록에 보이는(모음·찾기로 거른) 이야기 가운데 아직 안 담긴 것을 모두 담기
$('plAddShown').onclick = () => {
  const add = listItems().flatMap((x) => (x.group ? x.eps : [x])).filter((s) => !playlist.includes(s.id));
  if (add.length > 50 && !confirm(t('addMany', add.length))) return;
  add.forEach((s) => playlist.push(s.id));
  savePlaylist();
  renderPlaylist();
  renderStoryList();
};

/* ---------- 내 목록 관리 ---------- */
// 목록을 여러 개 저장: 만들기·이름 바꾸기·복사·지우기·섞기, 파일로 저장·불러오기. 고른 목록이 ＋로 담기는 목록
function pickList(id) {
  if (!book.lists.some((l) => l.id === id)) return;
  book.cur = id;
  playlist = curList().ids;
  savePlaylist();
  renderPlaylist();
  renderStoryList();
}
$('listPick').onchange = (e) => pickList(e.target.value);
// 같은 이름이 있으면 뒤에 번호를 붙임
function freeName(name) {
  const base = [...(name.trim() || t('listMain'))].slice(0, 30).join('');
  let n = base;
  for (let k = 2; book.lists.some((l) => l.name === n); k++) n = `${base} ${k}`;
  return n;
}
let listSeq = 0;
function addList(name, ids = []) {
  const l = { id: `l${Date.now().toString(36)}${listSeq++}`, name: freeName(name), ids: [...ids] };
  book.lists.push(l);
  return l;
}
function deleteList(l) {
  if (l.ids.length && !confirm(t('listDelAsk', l.name))) return;
  book.lists = book.lists.filter((x) => x !== l);
  if (!book.lists.length) addList(t('listMain'));
  if (plList === l.id) { plList = ''; plPos = -1; }
  pickList(l.id === book.cur ? book.lists[0].id : book.cur);
}
function renderLists() {
  $('listMode').textContent = t('listMode', isEn() ? 'English' : '한국어', t(age === 'teen' ? 'teens' : 'kids'));
  const min = new Map(stories.map((s) => [s.id, minutesOf(s)]));
  $('listAll').replaceChildren(...book.lists.map((l) => {
    const cur = l.id === book.cur;
    const li = document.createElement('li');
    li.className = 'mylist';
    const head = document.createElement('button');
    head.type = 'button';
    head.className = 'mylist-head';
    head.setAttribute('aria-expanded', String(cur));
    const sum = t('listSum', l.ids.length, l.ids.reduce((a, id) => a + (min.get(id) || 0), 0));
    head.append(Object.assign(document.createElement('strong'), { textContent: l.name }), Object.assign(document.createElement('small'), { textContent: sum }));
    head.onclick = () => pickList(l.id);
    li.append(head);
    if (!cur) return li;
    const bar = document.createElement('div');
    bar.className = 'mylist-bar';
    const btn = (label, fn, cls = 'mini', off = false) => {
      const b = Object.assign(document.createElement('button'), { type: 'button', className: cls, textContent: label, disabled: off });
      b.onclick = fn;
      return b;
    };
    bar.append(
      btn(t('plPlay'), () => { $('lists').close(); playFromList(0); }, 'mini solid-mini', !ready || !l.ids.length),
      btn(t('listMix'), () => {
        for (let i = playlist.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [playlist[i], playlist[j]] = [playlist[j], playlist[i]]; }
        if (plList === l.id) plPos = playlist.indexOf(story?.id);
        savePlaylist(); renderPlaylist();
      }, 'mini', l.ids.length < 2),
      btn(t('listRename'), () => {
        const n = prompt(t('listName'), l.name);
        if (!n?.trim() || n.trim() === l.name) return;
        l.name = freeName(n);
        savePlaylist(); renderPlaylist();
      }),
      btn(t('listCopy'), () => pickList(addList(t('listCopyName', l.name), l.ids).id)),
      btn(t('plClear'), () => {
        if (!confirm(t('clearAsk'))) return;
        playlist = [];
        if (plList === l.id) plPos = -1;
        savePlaylist(); renderPlaylist(); renderStoryList();
      }, 'mini', !l.ids.length),
      btn(t('listDel'), () => deleteList(l)));
    const ol = document.createElement('ol');
    ol.className = 'playlist';
    ol.append(...listRows());
    li.append(bar, ol);
    return li;
  }));
}
// 표지 선반: 모음이 화면보다 많으면 좌우 단추와 마우스 휠로 넘김(휴대폰은 밀기)
function tocNav() {
  const t = $('coverToc');
  const max = t.scrollWidth - t.clientWidth;
  $('tocPrev').disabled = t.scrollLeft < 4;
  $('tocNext').disabled = t.scrollLeft > max - 4;
}
{
  const t = $('coverToc');
  const go = (d) => t.scrollBy({ left: d * t.clientWidth * 0.7, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  $('tocPrev').onclick = () => go(-1);
  $('tocNext').onclick = () => go(1);
  t.addEventListener('scroll', tocNav, { passive: true });
  addEventListener('resize', tocNav);
  t.addEventListener('wheel', (e) => {
    if (e.ctrlKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
    const before = t.scrollLeft;
    t.scrollLeft += e.deltaY * (e.deltaMode === 1 ? 30 : 1);
    if (t.scrollLeft !== before) e.preventDefault(); // 끝까지 가면 화면이 그대로 움직이게 둠
  }, { passive: false });
}
$('listsBtn').onclick = () => { $('listMsg').textContent = ''; $('lists').showModal(); renderLists(); };
$('listForm').onsubmit = (e) => {
  e.preventDefault();
  const name = $('listNew').value.trim();
  if (!name) { $('listNew').focus(); return; }
  $('listNew').value = '';
  pickList(addList(name).id);
};
// 파일로 저장: 모든 모드(한국어·영어, 어린이·청소년)의 목록을 한 파일에
const LIST_MODES = ['', ':teen', ':en', ':en:teen'];
$('listSave').onclick = () => {
  const modes = {};
  const favs = {};
  for (const m of LIST_MODES) {
    try { const v = JSON.parse(localStorage.getItem(LISTS_KEY + m) || 'null'); if (v?.lists) modes[m] = v.lists.map(({ name, ids }) => ({ name, ids })); } catch (_) { /* ignore */ }
    try { const f = JSON.parse(localStorage.getItem(FAV_KEY + m) || '[]'); if (f.length) favs[m] = f; } catch (_) { /* ignore */ }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'read-lab', kind: 'lists', modes, favs }, null, 1)], { type: 'application/json' }));
  a.download = 'read-lab-lists.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
};
$('listLoad').onclick = () => $('listFile').click();
// 불러오기: 있던 목록은 그대로 두고 뒤에 더함(이름과 내용이 똑같은 목록은 건너뜀)
$('listFile').onchange = async (e) => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f) return;
  let n = 0;
  try {
    const v = JSON.parse(await f.text());
    if (v?.app !== 'read-lab' || v.kind !== 'lists' || typeof v.modes !== 'object') throw new Error('형식');
    const here = keyOf('');
    savePlaylist();
    const cur = book;
    for (const m of LIST_MODES) {
      if (!Array.isArray(v.modes[m])) continue;
      if (m === here) book = cur;
      else {
        try { book = JSON.parse(localStorage.getItem(LISTS_KEY + m) || 'null'); } catch (_) { book = null; }
        if (!Array.isArray(book?.lists)) {
          // 아직 목록을 만든 적 없는 모드: 전에 쓰던 재생목록을 잃지 않게 먼저 옮겨 둠
          let old = [];
          try { old = JSON.parse(localStorage.getItem(PLAYLIST_KEY + m) || '[]'); } catch (_) { /* ignore */ }
          book = { cur: 'main', lists: old.length ? [{ id: 'main', name: t('listMain'), ids: old }] : [] };
        }
      }
      for (const l of v.modes[m].slice(0, 500)) {
        if (typeof l?.name !== 'string' || !Array.isArray(l.ids)) continue;
        const ids = l.ids.filter((id) => typeof id === 'string').slice(0, 5000);
        if (book.lists.some((x) => x.name === l.name && x.ids.join() === ids.join())) continue;
        addList(l.name, ids);
        n++;
      }
      if (book.lists.length) localStorage.setItem(LISTS_KEY + m, JSON.stringify(book));
    }
    for (const m of LIST_MODES) {
      if (!Array.isArray(v.favs?.[m])) continue;
      let old = [];
      try { old = JSON.parse(localStorage.getItem(FAV_KEY + m) || '[]'); } catch (_) { /* ignore */ }
      localStorage.setItem(FAV_KEY + m, JSON.stringify([...new Set([...old, ...v.favs[m].filter((id) => typeof id === 'string')])].slice(0, 5000)));
    }
    fav = loadIds(FAV_KEY);
    renderFav();
    book = loadLists();
    playlist = curList().ids;
    $('listMsg').textContent = t('listLoaded', n);
  } catch (err) {
    console.error(err);
    book = loadLists();
    playlist = curList().ids;
    $('listMsg').textContent = t('listBad');
  }
  renderPlaylist();
  renderStoryList();
};

// 이야기 찾기: 입력하는 대로 목록을 거름(연재도 화 단위로 보여 줌)
$('storySearch').addEventListener('input', (e) => { query = e.target.value; renderStoryList(); });
/* ---------- 모음 태그 (전체 / 탈무드 / 이솝우화 …) ---------- */
// 태그는 stories.js 의 source 값에서 자동으로 만듦 → 새 모음을 추가해도 코드 수정 없음
function loadFilter() {
  try { return localStorage.getItem(FILTER_KEY) || 'all'; } catch (_) { return 'all'; }
}
function sources() {
  return [...new Set(stories.map((s) => s.source))];
}
function shownStories() {
  return srcFilter === 'all' ? stories : stories.filter((s) => s.source === srcFilter);
}
function renderFilter() {
  if (srcFilter !== 'all' && !sources().includes(srcFilter)) srcFilter = 'all';
  // 수는 표지·책장과 같게 작품 단위(연재 여러 화 = 1편)
  const opts = [['all', t('all'), stories], ...sources().map((src) => [src, srcLabel(src), stories.filter((s) => s.source === src)])];
  $('srcFilter').replaceChildren(...opts.map(([val, label, list]) => new Option(`${label} (${groupSeries(list).length})`, val, false, val === srcFilter)));
}
$('srcFilter').onchange = (e) => {
  srcFilter = e.target.value;
  try { localStorage.setItem(FILTER_KEY, srcFilter); } catch (_) { /* ignore */ }
  renderStoryList();
  el.shelf.scrollTop = 0;
};

/* ---------- 실감 효과: 말하는 인물, 읽는 낱말 밝히기, 효과음 ---------- */
// 문장 소리를 받으면 소리 크기 흐름(envelope)을 뽑아, 소리가 나는 동안 화면을 그에 맞춰 움직임.
// - 말하는 인물: 이름에 든 낱말로 그림 속 이모지를 찾아(그림에 있을 때만) 소리 크기만큼 들썩이게 하고, 위에 이름 말풍선.
//   이모지를 못 찾으면 이름 말풍선만 그림 위쪽에. 해설은 말풍선 없음.
// - 읽는 낱말: 소리가 나는 구간을 낱말의 글자 수(쉼표·마침표는 쉼 몫을 더함)로 나눠 어림. CSS Custom Highlight로 칠함(글자 구조는 그대로)
// - 효과음: 문장에 "쿵", "풍덩" 같은 낱말이 있으면 그 낱말을 읽는 때에 냄(sfx.js)
// 앞에서부터 처음 맞는 줄을 씀. 낱말이 겹치는 것(다람쥐·박쥐·콩쥐, 염소, 조개·물개, 도마뱀, 곰치)은 먼저 둠
const FIGURES = [
  // 다른 낱말이 들어 있어 헷갈리는 이름(만타가오리·곰팡이·도깨비바늘·염소치기)과 말하는 물건·식물
  [['🐟', '🐠'], /복어$|비늘돔|^참돔$|가시고기|가오리|^(수컷)?아귀$|뱀장어|버들치|숭어/], [['🪼'], /해파리/], [['🪸'], /^산호$/], [['⭐', '🌟'], /불가사리/],
  [['🪲'], /사슴벌레|장수풍뎅이|방개$/], [['🦠'], /세균|곰팡이|곰벌레/], [['👨', '🧔'], /염소치기/], [['🦋'], /박각시/], [['🐛'], /^누에$|노래기/],
  [['🦛'], /하마$/], [['🐨'], /코알라/], [['🐆'], /치타$/], [['🦎'], /도롱뇽/], [['🐶', '🐕'], /썰매개/], [['🦅'], /황조롱이/],
  [['🐦', '🐦‍⬛'], /뻐꾸기|직박구리|갈매기|꾀꼬리|따오기|왜가리/], [['🐓', '🐔'], /수탉/],
  [['🤖'], /로봇(?!공학)/], [['⚙️'], /톱니/], [['💡'], /전구$|^전등$/], [['🔋'], /건전지/], [['🚗'], /자동차$/], [['🚲'], /^자전거$/], [['📷'], /^카메라$/], [['💻'], /^컴퓨터$/],
  [['💧'], /물방울|^온천물$|^지하수$/], [['🧊'], /^얼음$|^빙하$|고드름/], [['🌊'], /^파도$/], [['🪨'], /조약돌|^바위$/], [['🌵'], /선인장/], [['🍄'], /버섯/], [['🌿'], /도깨비바늘|담쟁이|이끼$/],
  [['🥔'], /^감자$/], [['🌽'], /^옥수수$/], [['🥕'], /^당근$/], [['🌾'], /^밀알?$/], [['☕'], /^커피$/], [['⏰'], /[해물추자]시계$/], [['✉️'], /^편지$/], [['☂️'], /우산$/], [['🎈'], /풍선$/],
  [['🦷'], /어금니/], [['❤️'], /^심장$/], [['🪙'], /^[금은]화$/], [['🖼️'], /^그림$/], [['👑'], /^왕관$/], [['🗽'], /여신상/], [['🗼'], /에펠탑/],
  [['👧'], /^(콩쥐|팥쥐)$/], [['🐿️'], /다람쥐|청설모/], [['🦇'], /박쥐/], [['🐐'], /염소/], [['🐗'], /멧돼지/], [['🐚'], /조개/],
  [['🦭'], /물개|물범/], [['🦎'], /도마뱀|카멜레온/], [['🦡'], /오소리|족제비/], [['🦓'], /얼룩말/], [['🦏'], /코뿔소/],
  [['🐟', '🐠'], /물고기|붕어|잉어|연어|송사리|멸치|가자미|메기|넙치|곰치/], [['🐬'], /돌고래/], [['🦥'], /나무늘보/],
  [['🐉', '🐲'], /^용$|용왕|이무기/], [['🐰', '🐇'], /토끼/], [['🐢'], /거북|^자라$/], [['🦊'], /여우/], [['🐯', '🐅'], /호랑이|^범$|시어칸|^산군$/],
  [['🦁'], /사자$/], [['🐆'], /표범|재규어|바기라/], [['🐺'], /늑대|아켈라/], [['🐼'], /판다/], [['🦦'], /수달|해달/], [['🦍'], /고릴라/], [['🐻'], /곰|발루/], [['🐭', '🐁'], /쥐(들)?$|서대주/],
  [['🐱', '🐈'], /고양이/], [['🐸'], /개구리|올챙이|두꺼비/],
  [['🐶', '🐕'], /^개$|^(사냥|양치기|늙은|불|들|흰|검은|떠돌이)개$|강아지|누렁이|복실/], [['🐒', '🐵'], /원숭이/],
  [['🐴', '🐎'], /말$|망아지|당나귀/], [['🐄', '🐂'], /^소$|송아지|황소|젖소|암소/],
  [['🐑'], /^(아기|엄마|아빠|어린|새끼|흰|검은|늙은)?양$/], [['🐷', '🐖'], /돼지/], [['🐣', '🐤'], /병아리/], [['🐔', '🐓'], /닭|꼬꼬댁/],
  [['🦃'], /칠면조/], [['🦆'], /오리/], [['🦢'], /백조|고니|거위/], [['🦩', '🦢'], /두루미|황새/], [['🦅'], /독수리|^매$/], [['🦉'], /부엉이|올빼미/],
  [['🦜'], /앵무/], [['🐦', '🐦‍⬛'], /새$|참새|까치|제비|비둘기|까마귀|종달|꿩|까투리|장끼|딱따구리|나이팅게일/],
  [['🐜'], /개미/], [['🐝'], /벌$/], [['🦋'], /나비/], [['🐛'], /애벌레|지네/], [['🦗'], /베짱이|귀뚜라미|메뚜기|매미/], [['🐞'], /무당벌레/],
  [['🪲'], /쇠똥구리|딱정벌레/], [['🦟'], /모기|날파리/], [['🐌'], /달팽이/], [['🕷️'], /거미/], [['🦑'], /꼴뚜기|오징어/],
  [['🐳', '🐋'], /고래/], [['🦈'], /상어/], [['🐙'], /문어/], [['🦀'], /게$/], [['🦐'], /새우/], [['🐍'], /뱀|^카$/], [['🐊'], /악어/],
  [['🐘'], /코끼리/], [['🦒'], /기린/], [['🦔'], /고슴도치/], [['🦌'], /사슴|노루|순록/], [['🐧'], /펭귄/], [['🦫'], /비버/], [['🐪', '🐫'], /낙타/],
  [['🦝'], /너구리/],
  [['👴'], /할아버지|영감|노인|훈장/], [['👵'], /할머니|노파|할멈/], [['🤴'], /왕자/], [['👸'], /공주|왕비|여왕|왕후/],
  [['🫅', '🤴'], /임금|왕$|왕님|황제|대왕/], [['👶'], /아기$/], [['👦'], /소년|아들|도령|꼬마|총각|오빠|형$|동생/],
  [['👧'], /소녀|딸|누나|언니|아가씨/], [['👩'], /엄마|어머니|아내|부인|아주머니|여인/],
  [['👨', '🧔'], /아빠|아버지|남편|아저씨|농부|나무꾼|어부|상인/], [['🧙', '🧙‍♀️'], /마법사|마녀/], [['🧚'], /요정/], [['👹'], /도깨비/],
  [['☀️', '🌞'], /해님|^해$|태양/], [['🌙'], /달님|^달$/], [['🌬️'], /바람/], [['☁️'], /구름/], [['⭐', '🌟'], /별님|^별$/],
];
function figureOf(name) {
  const items = [...el.scene.querySelectorAll('.item')];
  const own = items.find((n) => n.dataset.name === name); // 3D 장면에서 이름을 붙여 세운 인물
  if (own) return own;
  const e = story?.cast?.[name]?.e;
  if (e !== undefined) return (e && items.find((n) => emojiFile(n.dataset.e) === emojiFile(e))) || null;
  for (const [ems, re] of FIGURES) {
    if (!re.test(name)) continue;
    const hit = items.find((n) => ems.includes(n.dataset.e));
    if (hit) return hit;
  }
  return null;
}
const HL = window.Highlight && window.CSS?.highlights ? new Highlight() : null;
if (HL) CSS.highlights.set('rl-word', HL);
const FX_FPS = 40;
let fxNow = null;
let fxRaf = 0;
let lastSfx = { name: '', i: -2 };
// 소리 크기 흐름: 1/40초마다 RMS, 문장 안 가장 큰 값을 1로
function envelopeOf(pcm) {
  const step = Math.max(1, Math.round(VOICE_RATE / FX_FPS));
  const env = new Float32Array(Math.ceil(pcm.length / step));
  let max = 0;
  for (let f = 0; f < env.length; f++) {
    const a = f * step;
    const b = Math.min(pcm.length, a + step);
    let sum = 0;
    for (let k = a; k < b; k++) sum += pcm[k] * pcm[k];
    env[f] = Math.sqrt(sum / Math.max(1, b - a));
    if (env[f] > max) max = env[f];
  }
  if (max > 0) for (let f = 0; f < env.length; f++) env[f] /= max;
  return env;
}
// 문장의 낱말들(쪽을 넘어 나뉜 조각까지): 글자 노드, 위치, 글자 수, 뒤의 쉼 몫
function wordsOf(i) {
  const out = [];
  const hosts = theater ? [$('thSubText')] : [sents[i], ...(sents[i]?._parts || [])];
  for (const host of hosts) {
    if (!host) continue;
    const walk = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
    for (let node = walk.nextNode(); node; node = walk.nextNode()) {
      for (const m of node.data.matchAll(/\S+/g)) {
        const w = (m[0].match(/[\p{L}\p{N}]/gu) || []).length;
        if (!w) continue;
        const pause = /[,，、;:][”’"')]*$/.test(m[0]) ? 2 : /[.?!…][”’"')]*$/.test(m[0]) ? 3 : 0;
        out.push({ node, a: m.index, b: m.index + m[0].length, w, pause });
      }
    }
  }
  return out;
}
// 모래그림의 말풍선을 말하는 인물 머리 위로(그림을 그리는 중이면 다 그렸을 때 다시 부름)
function placeSay(b, who) {
  const at = sand.spot(who);
  b.classList.toggle('free', !at);
  b.style.left = at ? `${Math.max(8, Math.min(92, at[0] * 100))}%` : '';
  b.style.top = at ? `${Math.max(2, at[1] * el.scene.clientHeight - b.offsetHeight - 6)}px` : '';
}
function bubble(who, fig) {
  const b = document.createElement('span');
  b.className = 'say';
  b.textContent = nameOf(who);
  b.style.setProperty('--c', colorOf(who) || 'var(--ink)');
  el.scene.append(b);
  if (sand.active) placeSay(b, who);
  else if (fig) {
    fig.classList.add('talk');
    b.style.left = fig.style.left;
    const sr = el.scene.getBoundingClientRect();
    const fr = fig.getBoundingClientRect();
    b.style.top = `${Math.max(2, fr.top - sr.top - b.offsetHeight - 6)}px`;
  } else b.classList.add('free');
  return b;
}
const lettersOf = (s) => (s.replace(TAG_RE, '').match(/[\p{L}\p{N}]/gu) || []).length;
function fxBegin(i, pcm, rate, t0) {
  fxEnd();
  if (!story || !seq[i]) return;
  const env = envelopeOf(pcm);
  // 소리가 실제로 나는 구간(앞뒤 무음 빼고), 합성 시각(초)
  let v0 = 0;
  let v1 = env.length - 1;
  while (v0 < v1 && env[v0] < 0.08) v0++;
  while (v1 > v0 && env[v1] < 0.08) v1--;
  const s0 = v0 / FX_FPS;
  const s1 = (v1 + 1) / FX_FPS;
  const words = HL ? wordsOf(i) : [];
  const total = words.reduce((a, w, k) => a + w.w + (k < words.length - 1 ? w.pause : 0), 0) || 1;
  let cum = 0;
  for (const w of words) { w.t = s0 + (cum / total) * (s1 - s0); cum += w.w + w.pause; }
  const { who, text, ask } = seq[i];
  const talk = who !== NARRATOR && !ask && !story.image;
  const fig = talk ? figureOf(who) : null;
  fxNow = { env, rate, t0, words, w: -1, fig, who, say: talk ? bubble(who, fig) : null, end: pcm.length / VOICE_RATE };
  // 효과음: 그 낱말을 읽는 때에(같은 효과음이 바로 앞 문장에도 났으면 건너뜀). 시는 효과음 없음
  if (sfx.enabled && !story.poem) {
    const m = sfxOf(text, story.lang === 'en' ? 'en' : 'ko');
    if (m && !(lastSfx.name === m.name && lastSfx.i === i - 1)) {
      const frac = lettersOf(text.slice(0, m.at)) / Math.max(1, lettersOf(text));
      sfx.play(m.name, t0 + (s0 + frac * (s1 - s0)) / rate);
      lastSfx = { name: m.name, i };
    }
  }
  fxRaf = requestAnimationFrame(fxTick);
}
function fxTick() {
  const f = fxNow;
  if (!f || !audioCtx) return;
  const st = (audioCtx.currentTime - f.t0) * f.rate; // 합성 시각
  if (st > f.end) { fxEnd(); return; }
  const amp = reduceMotion() ? 0 : (f.env[Math.min(f.env.length - 1, Math.floor(st * FX_FPS))] || 0) ** 0.7;
  f.fig?.style.setProperty('--amp', amp.toFixed(3));
  f.say?.style.setProperty('--amp', amp.toFixed(3));
  let k = f.w;
  while (k + 1 < f.words.length && f.words[k + 1].t <= st) k++;
  if (k !== f.w) {
    f.w = k;
    const w = f.words[k];
    HL.clear();
    if (w.node.isConnected && w.b <= w.node.length) {
      const r = new Range();
      r.setStart(w.node, w.a);
      r.setEnd(w.node, w.b);
      HL.add(r);
      if (theater) followSub(r);
    }
  }
  fxRaf = requestAnimationFrame(fxTick);
}
function fxEnd() {
  cancelAnimationFrame(fxRaf);
  HL?.clear();
  const f = fxNow;
  fxNow = null;
  if (!f) return;
  f.fig?.classList.remove('talk');
  f.fig?.style.removeProperty('--amp');
  f.say?.remove();
}

/* ---------- 대사 말투 표시 ---------- */
// 외침(!로 끝남)은 굵게, 바로 앞 해설이 외쳤다·소리쳤다면 크게, 속삭였다면 작고 흐리게.
// 표현 태그 <laugh>·<sigh>가 있는 대사는 읽는 동안 위에 작은 얼굴 이모지가 들썩임(자리를 차지하지 않음)
const SHOUT_RE = /외치|외쳤|소리치|소리쳤|고함|버럭|호통|shout|yell|cried out|roared/i;
const SOFT_RE = /속삭|소곤|귓속말|작은 목소리|나지막|whisper|softly|quietly/i;
function toneOf(node, i) {
  const { text } = seq[i];
  const prev = seq[i - 1];
  const before = prev && prev.who === NARRATOR ? prev.text : '';
  const plain = shown(text);
  if (SOFT_RE.test(before)) node.classList.add('soft');
  else if (/!$/.test(plain) && (SHOUT_RE.test(before) || /!!|!\s*\S{0,6}!$/.test(plain))) node.classList.add('shout');
  else if (/!$/.test(plain)) node.classList.add('loud');
  if (/<\s*laugh\s*>/i.test(text)) node.dataset.face = '😆';
  else if (/<\s*sigh\s*>/i.test(text)) node.dataset.face = '😥';
}

/* ---------- 날씨와 때: 비·눈·낙엽·꽃잎·반딧불이, 밤에는 별, 밤·저녁 빛 ---------- */
// 그림 이모지(❄️🌧️🍂🌸)로 처음 날씨를 정하고, 읽는 문장까지 나온 날씨 낱말 가운데 마지막 것을 따름
const WEATHER = [
  ['clear', /비가 (그치|그쳤|멎)|눈이 (그치|그쳤)|날이 개|해가 (떴|나|반짝)|무지개|stopped raining|sun came out/i],
  ['rain', /(^|[\s,])비가 (내|오|쏟|주룩|억수|후드득)|빗방울|빗줄기|소나기|장대비|폭우|빗속|빗소리|\brain(ed|ing|drops?)?\b|\bstorm/i],
  ['snow', /눈이 (내|펑|소복|쌓|오|흩날)|눈송이|함박눈|눈보라|눈밭|눈사람|\bsnow/i],
  ['leaves', /낙엽|단풍|\bfallen leaves|\bautumn leaves/i],
  ['petals', /꽃잎|벚꽃|\bpetals?\b|\bblossoms?\b/i],
  ['fireflies', /반딧불|\bfireflies|\bfirefly/i],
];
const ITEM_WEATHER = { '❄️': 'snow', '☃️': 'snow', '⛄': 'snow', '🌨️': 'snow', '🌧️': 'rain', '☔': 'rain', '⛈️': 'rain', '🍂': 'leaves', '🍁': 'leaves', '🌸': 'petals' };
const WX_COUNT = { rain: 46, snow: 34, leaves: 10, petals: 16, fireflies: 14, stars: 18 };
// 때: 문장에 나온 때 낱말 가운데 가장 뒤의 것을 따름(아침은 원래 그림으로 되돌림). 밤나무·군밤 같은 낱말은 빼고 봄
const TIME_OF_DAY = [
  ['day', /아침|날이 (밝|새)|해가 (떴|뜨|솟)|\b(morning|dawn|sunrise|daybreak)\b|\bthe sun rose/gi],
  ['night', /(^|[\s"“‘'(])(밤|한밤|한밤중|밤중)(에|이|은|을|의|도|까지|마다|새|,|\s|$)|밤이 (되|깊)|어두운 밤|캄캄한 밤|\b(at night|that night|one night|midnight|night fell|in the night|all night)\b/gi],
  ['dusk', /(?<!(몇|한|두|세|여러|새|올) ?)해가 (지(고|자|기|면|는|니|며|던|려)|질|졌|져|저물)|날이 저물|저녁|노을|해 질 녘|해질녘|\b(sunset|dusk|evening|twilight)\b|\bthe sun (set|went down)/gi],
];
const CHESTNUT = /밤(을|이) (주|줍|따|까|구|열|떨어|익)\S*|밤(송이|톨|알|나무|껍질|가시|밭)|(군|알|생|햇)밤/g;
function timeOf(raw) {
  const text = raw.replace(CHESTNUT, (m) => ' '.repeat(m.length));
  let best = null, at = -1;
  for (const [k, re] of TIME_OF_DAY) for (const m of text.matchAll(re)) if (m.index >= at) { at = m.index; best = k; }
  return best;
}
let weatherAt = []; // 문장 번호 → 날씨
let timeAt = []; // 문장 번호 → 때(night·dusk·null)
let wxNow = '';
function buildWeather() {
  const items = story.scene?.items || [];
  let cur = items.map((e) => ITEM_WEATHER[e]).find(Boolean) || null;
  weatherAt = seq.map(({ text }) => {
    for (const [k, re] of WEATHER) if (re.test(text)) { cur = k === 'clear' ? null : k; break; }
    return cur;
  });
  weatherAt.base = items.map((e) => ITEM_WEATHER[e]).find(Boolean) || null;
  let tod = null;
  // 때는 해설 문장만 봄: 대사 속 "밤에 집을 지켜", "저녁 먹자"는 장면의 때가 아님
  timeAt = seq.map(({ who, text }) => {
    const k = who === NARRATOR ? timeOf(text) : null;
    if (k) tod = k === 'day' ? null : k;
    return tod;
  });
}
function setWeather(i) {
  if (!story) return;
  const kind = (i >= 0 ? weatherAt[i] : weatherAt.base) || null;
  if (sandOn()) { sfx.weather(kind); return; } // 날씨와 때는 모래 장면에 그려 둠
  const stars = story.scene?.bg === 'night';
  const tod = !stars && !story.image && i >= 0 ? timeAt[i] || null : null;
  el.scene.classList.toggle('tod-night', tod === 'night');
  el.scene.classList.toggle('tod-dusk', tod === 'dusk');
  const key = `${kind}|${stars}`;
  sfx.weather(kind);
  if (key === wxNow && el.scene.querySelector('.wx')) return;
  wxNow = key;
  el.scene.querySelectorAll('.wx').forEach((n) => n.remove());
  if (story.image) return;
  for (const k of [stars && 'stars', kind].filter(Boolean)) {
    const box = document.createElement('div');
    box.className = `wx wx-${k}`;
    box.setAttribute('aria-hidden', 'true');
    for (let n = 0; n < WX_COUNT[k]; n++) {
      const p = document.createElement('i');
      p.style.setProperty('--x', `${Math.random() * 100}%`);
      p.style.setProperty('--y', `${Math.random() * 100}%`);
      p.style.setProperty('--d', `${-Math.random() * 10}s`);
      p.style.setProperty('--s', (0.75 + Math.random() * 0.6).toFixed(2));
      if (k === 'leaves') p.textContent = Math.random() < 0.5 ? '🍂' : '🍁';
      box.append(p);
    }
    el.scene.append(box);
  }
}

/* ---------- 깊이감: 배경과 인물이 다른 폭으로 움직여(시차) 입체처럼 보이게 ---------- */
// 마우스를 그림 위에서 움직이면 그 방향으로, 재생 중에는 아주 천천히 저절로 흔들림. 기기 기울기(안드로이드)도 따름
const depth = { x: 0, y: 0, tx: 0, ty: 0, hover: 0, tilt: null, raf: 0 };
const calmMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function depthTick(now) {
  depth.raf = 0;
  if (!story || story.image || calmMotion()) return depthApply(0, 0);
  const sway = playing && now - depth.hover > 2500 && !depth.tilt;
  if (sway) { depth.tx = Math.sin(now / 7000) * 0.7; depth.ty = Math.sin(now / 11000) * 0.4; }
  else if (depth.tilt && now - depth.hover > 2500) { depth.tx = depth.tilt.x; depth.ty = depth.tilt.y; }
  else if (now - depth.hover > 2500) { depth.tx = 0; depth.ty = 0; }
  depth.x += (depth.tx - depth.x) * 0.08;
  depth.y += (depth.ty - depth.y) * 0.08;
  depthApply(depth.x, depth.y);
  const moving = Math.abs(depth.tx - depth.x) + Math.abs(depth.ty - depth.y) > 0.002;
  if (sway || moving || depth.tilt) depth.raf = requestAnimationFrame(depthTick);
}
function depthApply(x, y) {
  const w = el.scene.clientWidth, h = el.scene.clientHeight;
  const st = el.scene.style;
  st.setProperty('--bgx', `${(-x * w * 0.014).toFixed(1)}px`);
  st.setProperty('--bgy', `${(-y * h * 0.02).toFixed(1)}px`);
  st.setProperty('--fgx', `${(x * w * 0.022).toFixed(1)}px`);
  st.setProperty('--fgy', `${(y * h * 0.03).toFixed(1)}px`);
}
function depthWake() { if (!depth.raf) depth.raf = requestAnimationFrame(depthTick); }
el.scene.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse') return;
  const r = el.scene.getBoundingClientRect();
  depth.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
  depth.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
  depth.hover = performance.now();
  depthWake();
});
el.scene.addEventListener('pointerleave', () => { depth.hover = performance.now() - 2400; depthWake(); });
// 기울기: 허락을 묻지 않아도 되는 기기(안드로이드 등)에서만. 처음 잡힌 자세를 기준으로 삼음
let tiltBase = null;
window.addEventListener('deviceorientation', (e) => {
  if (e.beta == null || e.gamma == null) return;
  if (!tiltBase) tiltBase = { b: e.beta, g: e.gamma };
  const clamp = (v) => Math.max(-1, Math.min(1, v));
  depth.tilt = { x: clamp((e.gamma - tiltBase.g) / 20), y: clamp((e.beta - tiltBase.b) / 20) };
  depthWake();
});

/* ---------- 영상(MP4)으로 저장: 보고 있는 그림(모래 또는 3D)·자막·목소리를 이 기기 안에서 MP4로 ---------- */
let making = null;
$('videoBtn').hidden = !videoSupported();
$('videoBtn').onclick = () => saveVideo();
$('vidCancel').onclick = () => { if (making) making.cancel = true; };
const fileName = (s) => s.replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80) || 'story';
async function saveVideo() {
  if (making) return;
  if (!story || !ready) { el.hint.textContent = t('videoNeed'); return; }
  const view = sandOn() ? sand : scene3d; // 지금 보는 그림 그대로 저장
  if (!view.active) { el.hint.textContent = t('videoNeed3d'); return; }
  const title = story.title;
  // PC 크롬·엣지: 누르자마자 저장할 곳을 고름(다 만든 뒤에는 누른 효력이 끝나 창을 못 띄움). 없으면 내려받기로
  let handle = null;
  if (window.showSaveFilePicker) {
    try { handle = await window.showSaveFilePicker({ suggestedName: `${fileName(title)}.mp4`, types: [{ description: 'MP4', accept: { 'video/mp4': ['.mp4'] } }] }); }
    catch (e) { if (e.name === 'AbortError') return; handle = null; }
  }
  if (making || story?.title !== title) return;
  pause();
  const job = (making = { cancel: false });
  const box = $('vidBox');
  const show = (msg, v) => { $('vidMsg').textContent = msg; $('vidBar').value = v; };
  $('vidNote').textContent = t('videoNote');
  show(t('videoVoice', 0, seq.length), 0);
  box.hidden = false;
  $('vidCancel').focus();
  // 화면이 꺼지면 만들기가 멈추므로 켜 둠(지원하는 브라우저만)
  let lock = null;
  try { lock = await navigator.wakeLock?.request('screen'); } catch (_) { /* unsupported */ }
  let prevFx = null;
  const lines = seq.map((l, i) => {
    const talk = l.who !== NARRATOR && !l.ask && !story.image;
    let fx = null;
    if (sfx.enabled && !story.poem) {
      const m = sfxOf(l.text, story.lang === 'en' ? 'en' : 'ko');
      if (m && !(prevFx && prevFx.name === m.name && prevFx.i === i - 1)) {
        fx = { name: m.name, frac: lettersOf(l.text.slice(0, m.at)) / Math.max(1, lettersOf(l.text)) };
        prevFx = { name: m.name, i };
      }
    }
    return {
      text: shown(l.text), title: !!l.title, name: l.who === NARRATOR || l.title ? '' : nameOf(l.who), color: colorOf(l.who) || '#6b5b45',
      who: talk ? l.who : null, quiz: quizAt(i), sand: view === sand ? (i ? sand.kind(bodyLine(i)) : 'trace') : null,
      fig: talk && view !== sand ? figureOf(l.who) : null, weather: view === sand ? null : weatherAt[i] || null,
      tod: view !== sand && !story.image && story.scene?.bg !== 'night' ? timeAt[i] || null : null, sfx: fx, rate: ageOf(castOf(l.who)).pitch,
      gapMs: gapAfter(i) + (l.q || l.kind === 'think' ? 0 : leadOf(i + 1)), leadMs: leadOf(i),
    };
  });
  try {
    const blob = await makeVideo({
      title, sub: authorOf(story) ? `${srcLabel(story.source)} · ${authorOf(story)}` : srcLabel(story.source),
      lines, synth: (i) => audioFor(i), srcRate: VOICE_RATE, scene: view, wide: view !== sand, en: isEn(), tile: view === sand ? sandTile() : null,
      stars: view !== sand && story.scene?.bg === 'night', reduce: reduceMotion(),
      makeSfx: sfx.enabled ? (get) => createSFX(get) : null,
      makeBgm: (get, len) => createBGM(get, { offline: true, ahead: len }), mood: story.scene?.bg, moodSet: bgmSetOf(story.source),
      isCancelled: () => job.cancel,
      onProgress: (kind, n, m) => {
        if (kind === 'voice') show(t('videoVoice', n, m), (n / m) * 0.6);
        else if (kind === 'sound') show(t('videoSound'), 0.6);
        else show(t('videoFrames', Math.floor((n / m) * 100)), 0.6 + (n / m) * 0.4);
      },
    });
    if (handle) {
      const w = await handle.createWritable();
      await w.write(blob);
      await w.close();
    } else {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${fileName(title)}.mp4`;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    }
    el.hint.textContent = t('videoDone');
    console.info(`[video] ${title} ${(blob.size / 1048576).toFixed(1)}MB`);
  } catch (e) {
    if (!job.cancel) { console.error(e); el.hint.textContent = t('videoFail', e.message); }
    else el.hint.textContent = '';
  } finally {
    making = null;
    box.hidden = true;
    lock?.release?.().catch?.(() => {});
  }
}

/* ---------- 극장 모드: 그림을 크게, 글은 자막 한 줄로 ---------- */
// 그림(#scene)을 극장 화면으로 옮겨 쓰고(인물 들썩임·말풍선·날씨가 그대로 따라옴), 끝내면 제자리로 돌려놓고 쪽을 다시 나눔
let theater = false;
let wentFull = false;
const theaterEl = $('theater');
// 자막이 두 줄을 넘으면 읽는 낱말이 있는 두 줄로 넘김
function followSub(range) {
  const box = $('thSubText');
  if (!box || box.scrollHeight <= box.clientHeight + 4) return;
  const lh = parseFloat(getComputedStyle(box).lineHeight) || 1;
  const y = range.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
  const top = Math.floor((y + lh * 0.3) / (lh * 2)) * lh * 2;
  if (Math.abs(top - box.scrollTop) > 2) box.scrollTop = top;
}
// 이 문장이 속한 문제: { n, q, c, a, cur(읽는 보기, 없으면 -1), done(정답 차례) }. 문제가 아니면 null
function quizAt(i) {
  if (!seq[i]?.kind || !story.quiz) return null;
  if (seq[i].kind === 'think') { // 생각할 거리: 두 물음을 함께
    const f = seq.findIndex((l) => l.kind === 'think');
    return { n: 'think', q: t('think'), c: seq.slice(f).map((l) => shown(l.text)), a: -1, cur: i - f, done: false, think: true, at: f };
  }
  let s = i;
  while (s > 0 && seq[s].kind !== 'quiz') s--;
  const n = seq.slice(0, s + 1).filter((l) => l.kind === 'quiz').length - 1;
  const it = story.quiz[n];
  return it ? { n, q: it.q, c: it.c, a: it.a, cur: seq[i].kind === 'opt' ? i - s - 1 : -1, done: seq[i].kind === 'ans', at: s + 1 } : null;
}
// 전체 화면: 문제와 보기 넷을 한꺼번에 크게. 읽는 보기를 밝히고, 정답 차례에 표시
function theaterQuiz(i) {
  const box = $('thQuiz');
  const z = quizAt(i);
  theaterEl.classList.toggle('quiz-on', !!z);
  box.hidden = !z;
  if (!z) return;
  if (box.dataset.k !== `${story.id}|${story.lang || ''}|${z.n}`) {
    box.dataset.k = `${story.id}|${story.lang || ''}|${z.n}`;
    const q = Object.assign(document.createElement('p'), { className: 'thq-q', textContent: z.q });
    const no = Object.assign(document.createElement('small'), { textContent: isEn() ? `Question ${z.n + 1}` : `문제 ${z.n + 1}` });
    if (!z.think) q.prepend(no);
    box.classList.toggle('think', !!z.think);
    const ol = document.createElement('ol');
    ol.append(...z.c.map((x, k) => {
      const li = Object.assign(document.createElement('li'), { textContent: x });
      if (!z.think) li.onclick = (e) => { e.stopPropagation(); box.dataset.pick = k; choose(z.at + k); }; // 눌러서 답하기
      return li;
    }));
    delete box.dataset.pick;
    box.replaceChildren(q, ol);
  }
  [...box.querySelectorAll('li')].forEach((li, k) => {
    li.classList.toggle('cur', k === z.cur);
    li.classList.toggle('right', z.done && k === z.a);
    li.classList.toggle('wrong', z.done && k !== z.a && String(k) === box.dataset.pick);
    li.classList.toggle('dim', z.done && k !== z.a && String(k) !== box.dataset.pick);
  });
}
function theaterSub(i) {
  if (!theater || !story) return;
  theaterQuiz(i);
  const sub = $('thSub');
  const line = i >= 0 ? seq[i] : { who: NARRATOR, text: story.title };
  const parts = [];
  if (line.who !== NARRATOR) {
    const b = document.createElement('b');
    b.textContent = nameOf(line.who);
    b.style.setProperty('--c', colorOf(line.who) || 'inherit');
    parts.push(b);
  }
  const span = document.createElement('span');
  span.id = 'thSubText';
  span.textContent = shown(line.text);
  const len = [...span.textContent].length;
  sub.classList.toggle('long', len > 48); // 긴 문장은 글자를 조금 줄임
  sub.classList.toggle('xlong', len > 78);
  parts.push(span);
  sub.replaceChildren(...parts);
}
// 모래그림을 볼 때는 전체 화면 바탕도 그림의 땅과 이어지는 어두운 모래로
let tileUrl = '';
function sandLook() {
  const s = sandOn();
  theaterEl.classList.toggle('sandy', s);
  if (s && !tileUrl) { tileUrl = sandTile().toDataURL(); theaterEl.style.setProperty('--tile', `url(${tileUrl})`); }
}
function setTheater(on) {
  if (on === theater || (on && !story)) return;
  fxEnd();
  theater = on;
  if (on) sandLook();
  document.body.classList.toggle('theater-on', on);
  theaterWake();
  if (on) {
    $('thStage').append(el.scene);
    theaterEl.hidden = false;
    theaterSub(playing || idx > 0 ? idx : -1);
    wentFull = false;
    try {
      document.documentElement.requestFullscreen?.()?.then(() => { wentFull = true; screen.orientation?.lock?.('landscape').catch(() => {}); }).catch(() => {});
    } catch (_) { /* unsupported */ }
    $('theaterExit').focus();
  } else {
    document.querySelector('.page-head').prepend(el.scene);
    theaterEl.hidden = true;
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    repaginate();
  }
}
$('theaterBtn').onclick = () => setTheater(!theater);
$('theaterExit').onclick = () => setTheater(false);
// 재생바는 듣는 동안 2.5초 뒤 숨고, 화면을 누르거나 마우스를 움직이면 다시 보임. 숨어 있을 때 누르면 멈추지 않고 보이기만 함
let idleTimer = 0;
let wokeAt = 0;
function theaterWake() {
  if (document.body.classList.contains('th-idle')) wokeAt = performance.now();
  document.body.classList.remove('th-idle');
  clearTimeout(idleTimer);
  if (theater && playing) idleTimer = setTimeout(() => { if (theater && playing) document.body.classList.add('th-idle'); }, 2500);
}
for (const ev of ['pointermove', 'pointerdown', 'keydown', 'focusin']) addEventListener(ev, () => { if (theater) theaterWake(); }, true);
$('thStage').onclick = () => { if (performance.now() - wokeAt < 700) return; if (ready && story) { ensureCtx(); el.play.click(); } };
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && theater && wentFull) setTheater(false); });

/* ---------- 책 펼침: 넓은 가로 화면에서는 왼쪽에 그림, 오른쪽에 글 ---------- */
// 왼쪽 그림이 작아지지 않을 만큼 책이 놓인 칸이 넓고(1050px 이상) 화면이 가로이고 충분히 높을(660px 이상) 때,
// 또는 화면이 낮아(휴대폰 가로) 그림을 위에 둘 자리가 없을 때(low). 그 밖에는 그림은 늘 위쪽에 넓게. 쪽을 나누기 전에 정함
function checkSpread() {
  const w = document.querySelector('.stage')?.clientWidth || 0;
  const wide = window.innerWidth > window.innerHeight;
  const low = wide && window.innerHeight < 660 && w >= 560;
  document.body.classList.toggle('spread', low || (w >= 1050 && wide && window.innerHeight >= 660));
  document.body.classList.toggle('low', low);
}

/* ---------- 재생 루프 ---------- */
async function run(from) {
  const my = ++runId;
  stopAudio();
  cancelPending(from);
  playing = true;
  idx = from;
  markRecent(story.id);
  el.hint.textContent = '';
  renderPlayState();
  while (my === runId && idx < seq.length) {
    const pageBefore = curPage;
    highlight(idx);
    const t0 = performance.now();
    const turned = curPage !== pageBefore;
    const cur = audioFor(idx);
    for (let k = idx + 1; k < seq.length; k++) audioFor(k).catch(() => {});
    let pcm;
    // 합성이 오래 걸리면 멈춘 것처럼 보이지 않게 안내
    const slow = setTimeout(() => { if (my === runId) el.hint.textContent = t('slow'); }, 800);
    try {
      pcm = await cur;
      clearTimeout(slow);
      if (my === runId) el.hint.textContent = '';
    } catch (e) {
      clearTimeout(slow);
      if (my !== runId) return;
      console.error(e);
      engineTrouble(e);
      break;
    }
    if (my !== runId) return;
    const waited = performance.now() - t0;
    if (waited > 50) console.info(`[player] ${idx + 1}번째 문장 대기 ${(waited / 1000).toFixed(2)}s (끊김)`);
    // 쪽이 넘어가고 모래 장면이 다 바뀐 뒤에 말이 나오게 함(화면이 꺼져 있으면 기다리지 않음)
    if (!document.hidden) {
      const sweep = sandOn() ? await Promise.race([sand.left(), wait(3000).then(() => 0)]) : 0;
      if (my !== runId) return;
      const lead = Math.max(sweep, turned ? TURN_MS - (performance.now() - t0) : 0) - HEAD_MS;
      if (lead > 0) { await wait(lead); if (my !== runId) return; }
    }
    // 쉼: 질문 뒤 생각할 시간 / 시의 연이 바뀔 때는 조금 더
    const rate = ageOf(castOf(seq[idx].who)).pitch;
    // 두 쪽에 걸친 문장은 읽는 도중에 다음 쪽으로 넘김
    const turns = turnsOf(idx, pcm.length / VOICE_RATE / rate).map(({ at, page }) => setTimeout(() => {
      if (my === runId && page >= 0 && page !== curPage) flip('fwd', () => showPage(page));
    }, at * 1000));
    await playPCM(pcm, gapAfter(idx), rate, idx);
    turns.forEach(clearTimeout);
    if (my !== runId) return;
    idx += 1;
  }
  if (my !== runId) return;
  playing = false;
  if (idx >= seq.length) {
    markDone(story.id);
    const nx = nextStep();
    if (nx) {
      el.hint.textContent = nx.id === story.id ? t('again') : nx.nextEp ? t('nextEp') : t('nextStory');
      await wait(NEXT_STORY_MS);
      if (my !== runId) return;
      if (await selectStory(nx.id, nx.pos)) run(0);
      return;
    }
    idx = 0;
    highlight(-1);
    el.hint.textContent = t('end');
    warmup(0);
  }
  renderPlayState();
}
function pause() {
  runId++;
  stopAudio();
  playing = false;
  renderPlayState();
}
function jump(i) {
  if (!story) return;
  i = Math.max(0, Math.min(seq.length - 1, i));
  if (playing) run(i);
  else { idx = i; highlight(i); cancelPending(i); warmup(i); }
}

/* ---------- 렌더링 ---------- */
// 이야기 길이(분, 대략): 읽는 글자 수와 줄 사이 쉼, 마무리 질문 뒤 생각할 시간으로 어림
function minutesOf(s) {
  const e = s.lang === 'en' && s.en;
  const sec = e ? e.w / 2 + e.l * 0.4 : (s.n || 0) / 6.5 + (s.l || 0) * 0.4;
  return Math.max(1, Math.round((sec + 14) / 60));
}
// 연재 묶음 이름: 한국어는 '삼국지|삼국지' 의 뒤쪽, 영문 모드는 'Pinocchio, Part 1' 에서 번호를 뗌
function seriesTitle(first) {
  if (first.lang === 'en') return first.title.replace(/,?\s*(Part|Episode|Lecture|Chapter)\s*\d+$/i, '').trim();
  return first.sr.split('|')[1];
}
// 목록 항목: 검색어가 있으면 찾은 이야기를 낱낱이, 없으면 연재는 한 칸(펼치면 화 목록)으로 묶음
let query = '';
const openSeries = new Set();
function listItems() {
  const q = query.trim().toLowerCase();
  // 찾을 때는 고른 모음과 상관없이 모든 모음에서
  if (q) return sortItems(stories.filter((s) => matches(s, q)));
  const { view } = shelfView;
  const base = shownStories();
  if (view === 'recent') { // 최근 들은 것은 늘 새것부터, 화마다 낱낱이
    const m = new Map(base.map((s) => [s.id, s]));
    return [...recent].reverse().map((id) => m.get(id)).filter(Boolean);
  }
  const keep = { fav: (s) => fav.has(s.id), new: (s) => !done.has(s.id), done: (s) => done.has(s.id) }[view];
  return sortItems(groupSeries(keep ? base.filter(keep) : base));
}
const itemTitle = (x) => (x.group ? seriesTitle(x.eps[0]) : x.title);
const itemMin = (x) => (x.group ? x.eps.reduce((a, e) => a + minutesOf(e), 0) : minutesOf(x));
function sortItems(list) {
  const { sort } = shelfView;
  if (sort === 'title') return [...list].sort((a, b) => itemTitle(a).localeCompare(itemTitle(b), lang, { numeric: true }));
  if (sort === 'short' || sort === 'long') return [...list].sort((a, b) => (itemMin(a) - itemMin(b)) * (sort === 'short' ? 1 : -1));
  return list;
}
const matches = (s, q) => [s.title, s.koTitle, s.author, s.source, srcLabel(s.source)].some((v) => v && v.toLowerCase().includes(q));
// 찾은 이야기가 없을 때: 다른 독자(어린이 ↔ 청소년) 쪽에 있으면 그리로 가는 단추를 보여 줌
function renderNone(empty) {
  const box = $('storyNone');
  box.hidden = !empty;
  if (!empty) return;
  const q = query.trim();
  const p = document.createElement('p');
  p.textContent = t('none', q);
  box.replaceChildren(p);
  const other = age === 'teen' ? 'kid' : 'teen';
  const n = isEn() && !HAS_TEEN_EN ? 0 : storiesFor(lang, other).filter((s) => matches(s, q.toLowerCase())).length;
  if (!n) return;
  const b = document.createElement('button');
  b.className = 'mini';
  b.textContent = t('noneOther', t(other === 'teen' ? 'teens' : 'kids'), n);
  b.onclick = () => setAge(other);
  box.append(b);
}
// 연재(같은 sr)는 한 묶음 { group, sr, eps } 으로. 한 화뿐인 묶음은 그냥 한 편으로
function groupSeries(base) {
  const out = [];
  const seen = new Map();
  for (const s of base) {
    if (!s.sr) { out.push(s); continue; }
    let g = seen.get(s.sr);
    if (!g) { g = { group: true, sr: s.sr, eps: [] }; seen.set(s.sr, g); out.push(g); }
    g.eps.push(s);
  }
  return out.map((x) => (x.group && x.eps.length === 1 ? x.eps[0] : x));
}
function storyRow(s, label) {
  const li = document.createElement('li');
  const b = document.createElement('button');
  b.className = 'pick';
  b.setAttribute('aria-current', String(story?.id === s.id));
  const pic = document.createElement('span'); pic.className = 's-pic'; pic.setAttribute('aria-hidden', 'true');
  pic.textContent = s.emoji || '📖';
  const ttl = document.createElement('span'); ttl.className = 's-title'; ttl.textContent = label || s.title;
  const src = document.createElement('span'); src.className = 's-src';
  // 연재의 한 화(label 있음)는 모음·작가를 되풀이하지 않고 길이만
  src.textContent = label ? t('minutes', minutesOf(s)) : `${srcLabel(s.source)}${authorOf(s) ? ` · ${authorOf(s)}` : ''} · ${t('minutes', minutesOf(s))}`;
  if (fav.has(s.id)) src.append(Object.assign(document.createElement('span'), { className: 's-fav', textContent: '♥', title: t('fav') }));
  if (done.has(s.id)) src.append(Object.assign(document.createElement('span'), { className: 's-done', textContent: t('heard') }));
  b.append(pic, ttl, src);
  b.onclick = () => { selectStory(s.id); closeShelf(); };
  const add = document.createElement('button');
  add.className = 'add';
  const inList = playlist.includes(s.id);
  add.setAttribute('aria-pressed', String(inList));
  add.setAttribute('aria-label', `${s.title} ${t(inList ? 'addAgain' : 'addOnce')}`);
  add.textContent = inList ? '✓' : '＋';
  add.onclick = () => addToList(s.id);
  li.append(b, add);
  return li;
}
function seriesRow(g) {
  const first = g.eps[0];
  const li = document.createElement('li');
  li.className = 'series';
  const isOpen = openSeries.has(g.sr) || g.eps.some((e) => e.id === story?.id);
  const b = document.createElement('button');
  b.className = 'pick';
  b.setAttribute('aria-expanded', String(isOpen));
  b.setAttribute('aria-current', String(g.eps.some((e) => e.id === story?.id)));
  const pic = document.createElement('span'); pic.className = 's-pic'; pic.setAttribute('aria-hidden', 'true');
  pic.textContent = first.emoji || '📚';
  const ttl = document.createElement('span'); ttl.className = 's-title'; ttl.textContent = `${isOpen ? '▾' : '▸'} ${seriesTitle(first)}`;
  const total = g.eps.reduce((a, e) => a + minutesOf(e), 0);
  const src = document.createElement('span'); src.className = 's-src';
  src.textContent = `${srcLabel(first.source)}${authorOf(first) ? ` · ${authorOf(first)}` : ''} · ${t('episodes', g.eps.length)} · ${t('minutes', total)}`;
  b.append(pic, ttl, src);
  b.onclick = () => {
    if (openSeries.has(g.sr)) openSeries.delete(g.sr); else openSeries.add(g.sr);
    renderStoryList();
  };
  // 연재 전체를 재생목록에 담기(1화부터 차례로)
  const add = document.createElement('button');
  add.className = 'add';
  const allIn = g.eps.every((e) => playlist.includes(e.id));
  add.setAttribute('aria-pressed', String(allIn));
  add.setAttribute('aria-label', `${seriesTitle(first)} ${t('addSeries')}`);
  add.textContent = allIn ? '✓' : '＋';
  add.onclick = () => {
    g.eps.filter((e) => !playlist.includes(e.id)).forEach((e) => playlist.push(e.id));
    savePlaylist(); renderPlaylist(); renderStoryList();
  };
  li.append(b, add);
  if (isOpen) {
    const ul = document.createElement('ul');
    ul.className = 'eps';
    ul.append(...g.eps.map((e) => storyRow(e, e.lang === 'en' ? e.title : t('epLabel', e.ep))));
    li.append(ul);
  }
  return li;
}
// 골라 보기(즐겨찾기·최근·안 들은 것·들은 것)와 순서. 기기에 기억
$('viewPick').value = shelfView.view;
$('sortPick').value = shelfView.sort;
$('viewPick').onchange = $('sortPick').onchange = () => {
  shelfView = { view: $('viewPick').value, sort: $('sortPick').value };
  try { localStorage.setItem(VIEW_KEY, JSON.stringify(shelfView)); } catch (_) { /* ignore */ }
  $('sortPick').disabled = shelfView.view === 'recent';
  renderStoryList();
  el.shelf.scrollTop = 0;
};
$('sortPick').disabled = shelfView.view === 'recent';
$('favBtn').onclick = () => { if (story) toggleFav([story.id]); };
$('libFav').onclick = () => { if (pulled?.pick) toggleFav([pulled.pick.id]); };
function renderStoryList() {
  const items = listItems();
  el.storyList.replaceChildren(...items.map((x) => (x.group ? seriesRow(x) : storyRow(x))));
  renderNone(!items.length && !!query.trim());
  if (!items.length && !query.trim() && shelfView.view !== 'all') { $('storyNone').hidden = false; $('storyNone').textContent = t('vNone')[shelfView.view]; }
}
// 인물 이모지는 3D 그림(art/emoji/<코드포인트>.webp, Fluent Emoji 3D)으로. 그림이 없으면(직접 만든 이야기 등) 글자 이모지 그대로
const emojiFile = (e) => [...e].map((c) => c.codePointAt(0).toString(16)).filter((h) => h !== 'fe0f').join('-');
function emojiImg(e) {
  const img = document.createElement('img');
  img.alt = '';
  img.draggable = false;
  img.decoding = 'async';
  img.src = `art/emoji/${emojiFile(e)}.webp`;
  img.onerror = () => img.replaceWith(e);
  return img;
}
// 삽화: story.image(그린 그림)가 있으면 그것을, 없으면 배경 + 그림 장면(scene)을 그림
function renderScene() {
  fxEnd();
  el.scene.setAttribute('aria-label', `${story.title} ${t('pic')}`);
  if (story.image) {
    const img = document.createElement('img');
    img.src = story.image;
    img.alt = '';
    el.scene.className = 'scene';
    el.scene.style.removeProperty('--art');
    el.scene.replaceChildren(img);
    scene3d.unmount();
    sand.unmount();
    return;
  }
  if (sandOn()) {
    scene3d.unmount();
    el.scene.className = 'scene sand';
    el.scene.style.removeProperty('--art');
    el.scene.replaceChildren();
    mountSand();
    artButtons();
    return;
  }
  sand.unmount();
  const sc = story.scene || { bg: 'field', items: [story.emoji || '📖'] };
  el.scene.className = `scene bg-${sc.bg}`;
  el.scene.style.setProperty('--art', `url("${artOf(sc, story.id)}")`);
  const items = sc.items.slice(0, 4);
  const xs = ITEM_X[items.length];
  const figs = items.map((e, k) => {
    const s = document.createElement('span');
    s.className = 'item';
    s.dataset.e = e;
    s.style.left = `${xs[k]}%`;
    s.append(emojiImg(e));
    return s;
  });
  const vig = document.createElement('div');
  vig.className = 'vig';
  vig.setAttribute('aria-hidden', 'true');
  el.scene.replaceChildren(vig, ...figs);
  artButtons();
  depthWake();
  mount3d();
}
// 3D 장면: 켜 두었고 그 배경을 3D로 만들 수 있으면 그림 자리에 실시간 3D를 깔고, 글자 인물은 숨겨 3D 인물 자리에 겹쳐 둠
const scene3d = createScene3D();
// 모래그림(sand.js): 장면을 그려 둔 이야기에서 기본. 그림 위 단추로 3D와 바꿈
const sand = createSand();
let artPick = 'sand';
try { if (localStorage.getItem(ART_KEY) === '3d') artPick = '3d'; } catch (_) { /* ignore */ }
const hasSand = () => !!story && sand.drawn(story.id) && sand.available();
const sandOn = () => artPick === 'sand' && hasSand();
const bodyLine = (i) => Math.max(0, i - 1); // 문장 번호(0 = 제목) → 본문 줄
function mountSand() {
  sand.mount(el.scene, {
    id: story.id, lang: story.lang === 'en' ? 'en' : 'ko', last: story.lines.length - 1,
    state: (i) => ({ line: bodyLine(i) }), calm: calmMotion,
    ready: () => { if (fxNow?.say?.isConnected) placeSay(fxNow.say, fxNow.who); },
    sound: (kind) => { if (sfx.enabled && playing && audioCtx && !making) sfx.play(kind, audioCtx.currentTime); },
  });
}
// 모래/3D 고르기: 제목 아래 "3D로 보기" 단추(모래그림이 있는 이야기만)와 설정 창
function artButtons() {
  $('artBtn').hidden = !hasSand();
  $('artBtn').textContent = artPick === 'sand' ? t(use3d && scene3d.available() ? 'to3d' : 'toFlat') : t('toSand');
  for (const b of document.querySelectorAll('#setArt [data-art]')) b.setAttribute('aria-pressed', String(b.dataset.art === artPick));
}
function setArt(k) {
  if (k === artPick || making) return;
  artPick = k;
  try { localStorage.setItem(ART_KEY, k); } catch (_) { /* ignore */ }
  if (!hasSand()) { artButtons(); return; }
  renderScene();
  wxNow = '';
  setWeather(idx);
  sand.show({ line: bodyLine(idx) });
  if (theater) { sandLook(); return; }
  repaginate();
}
let use3d = true;
try { use3d = localStorage.getItem(S3D_KEY) !== '0'; } catch (_) { /* ignore */ }
// 표에 없는 등장인물은 사람으로 세움(목소리 성별·나이로 얼굴을 고름). 물건·식물·유령처럼 사람이 아닌 이름은 빼고
const NOT_PERSON = /나무|꽃|갈대|콩|씨앗|새싹|도토리|알밤|해바라기|민들레|항아리|주전자|찻잔|바늘|조각|껍질|^솜$|^짚$|^숯$|멍석|거울|^빵$|저금통|눈사람|로켓|불꽃|하프|종소리|진저브레드|돌부처|유령|정령|괴물|창귀|^머리$|^꼬리$|두더지|반디|나방|벼룩|래기러그|^왑$|^이야기$|^돌$|말미잘|해마$|^파리$|천산갑|소금쟁이|연잎|파리지옥|죽순|겨울눈|고구마|배추|^벽$|겨우살이|바오밥|안개|풀잎|^이슬$|^서리$|물자라|^부들$|모래언덕|나뭇잎배|강물|^강$|메아리|쥐며느리|톡토기|^물레$|나일강|두루마리|이정표|달력|안전이|큰바퀴|까만우표|^희망$|째머리$|^들보$|청동머리|^전보$|보험증|난초|^밭$|망초|먹장어|뼈벌레|^조류$|엽록체|^뿌리$|^[탄산]소$|삼엽충|암모나이트|^어미$|^새끼$|^아비$|^반죽$|허수아비|^토기$|^어둠$|^무릎$|^떨림$|사물함|용수철|고무줄|찌릿이|스위치|^모터$|^화분$|스피커|탐사차|^초음파$|온도계|^기울기$|레이더|라이다|^패킷$|^프로그램$|새목소리|진주조개|^돌$/;
const PEOPLE = {
  child: { F: ['👧', '🧒'], M: ['👦', '🧒'] },
  adult: { F: ['👩', '🧑'], M: ['👨', '🧔', '🧑'] },
  old: { F: ['👵', '🧓'], M: ['👴', '🧓'] },
};
// 따로 그린 인물: 얼굴 그림과 옷(윗옷 줄무늬, 위에서 아래로)
const LOOKS = {
  정우: { e: '👦', src: 'art/emoji/p-jungwoo.webp', dress: { stripes: ['#efe4d0', '#efe4d0', '#9b5a36', '#9b5a36', '#e6b13a', '#efe4d0', '#2b2d45', '#efe4d0', '#9b5a36', '#9b5a36', '#e6b13a', '#efe4d0'] } },
};
const ALL_PEOPLE = new Set(Object.values(PEOPLE).flatMap((g) => [...g.F, ...g.M]));
function peopleOf(c = {}) {
  const age = c.age === 'child' || c.age === 'teen' ? 'child' : c.age === 'old' ? 'old' : 'adult';
  return PEOPLE[age][String(c.voice || '').startsWith('F') ? 'F' : 'M'];
}
// 3D 배경: 세계 도시 탐방은 이야기 배경이 마을·하늘·밤·강이면 도시(시장·거리·밤거리·강변)로,
// 궁궐이라도 동아시아 전각이나 성(🏰)이 아니면 도시 광장으로. 집 안·들판·숲은 그대로
const FOOD = /[\u{1F32D}-\u{1F37F}\u{1F950}-\u{1F96F}\u{1F9C0}-\u{1F9CB}]/u;
function worldOf(sc, meta, east) {
  if (meta.source !== '세계 도시 탐방') return { bg: sc.bg };
  const items = sc.items || [];
  const mode = sc.bg === 'village' ? (items.some((e) => FOOD.test(e)) ? 'market' : 'street')
    : sc.bg === 'sky' ? 'street' : sc.bg === 'night' ? 'night' : sc.bg === 'river' ? 'water'
      : sc.bg === 'palace' && !east && !items.includes('🏰') ? 'plaza' : null;
  return mode ? { bg: 'city', mode } : { bg: sc.bg };
}
function mount3d() {
  if (!use3d || !story || story.image || !story.scene) { scene3d.unmount(); return; }
  const meta = INDEX_BY_ID.get(story.id) || story;
  const region = regionOf(meta);
  // 집 안·마을·궁궐은 한국 이야기면 한옥·초가·전각, 한국 밖 동아시아는 궁궐만 전각, 그 밖은 서양식
  const east = region === 'k' || (region === 'ea' && story.scene.bg === 'palace');
  const { bg, mode } = worldOf(story.scene, meta, east);
  if (!scene3d.supports(bg)) { scene3d.unmount(); return; }
  // 등장인물을 3D로 세움(말을 많이 하는 차례로). 그림 속 인물과 같으면 그 인물에 이름을 붙이고,
  // 없으면 숨긴 글자 인물을 더해 세움(4명까지). 말풍선·들썩임이 이름으로 그 인물을 따라감
  const items = [...el.scene.querySelectorAll('.item')];
  const taken = items.map((n) => parseFloat(n.style.left) || 50);
  // 나올 자리: 이미 선 인물과 가장 먼 곳(3D가 줄과 간격을 다시 맞춤)
  const spot = () => { let best = 50, gap = -1; for (let p = 6; p <= 94; p += 2) { const g = Math.min(...taken.map((q) => Math.abs(p - q)), 99); if (g > gap) { gap = g; best = p; } } taken.push(best); return best; };
  const talk = new Map();
  for (const [who] of story.lines || []) talk.set(who, (talk.get(who) || 0) + 1);
  const names = Object.keys(story.cast || {}).filter((n) => n !== NARRATOR).sort((a, b) => (talk.get(b) || 0) - (talk.get(a) || 0));
  const claimed = new Set();
  const extras = [];
  const used = new Set(items.map((n) => n.dataset.e));
  const addExtra = (name, e) => {
    if (extras.length >= 4) return;
    const n = document.createElement('span');
    n.className = 'item extra';
    n.dataset.e = e;
    n.dataset.name = name;
    n.style.left = `${spot()}%`;
    n.append(emojiImg(e));
    used.add(e);
    extras.push(n);
  };
  for (const name of names) {
    // 이야기가 정한 모습(cast의 e). 빈 글자면 세우지 않음: 이름만으로는 알 수 없는 동물·물건
    const e = story.cast[name].e;
    if (e !== undefined) {
      const mine = e && items.find((n) => !claimed.has(n) && emojiFile(n.dataset.e) === emojiFile(e));
      if (mine) { claimed.add(mine); mine.dataset.name = name; } else if (e && !used.has(e)) addExtra(name, e);
      continue;
    }
    const hit = FIGURES.find(([, re]) => re.test(name));
    if (hit) {
      const mine = items.find((n) => !claimed.has(n) && hit[0].includes(n.dataset.e));
      if (mine) { claimed.add(mine); mine.dataset.name = name; continue; }
      if (!hit[0].some((e) => used.has(e))) addExtra(name, hit[0][0]);
      else if (hit[0][0] === '🫅' && !used.has('🫅')) addExtra(name, '🫅'); // 왕자(🤴)가 이미 서 있어도 임금은 따로
      else if (ALL_PEOPLE.has(hit[0][0])) { const alt = peopleOf(story.cast[name]).find((e) => !used.has(e)); if (alt) addExtra(name, alt); }
      continue; // 같은 동물은 하나만
    }
    if (LOOKS[name]) {
      const mine = items.find((n) => !claimed.has(n) && n.dataset.e === LOOKS[name].e);
      if (mine) { claimed.add(mine); mine.dataset.name = name; } else addExtra(name, LOOKS[name].e);
      continue;
    }
    if (NOT_PERSON.test(name)) continue;
    const faces = peopleOf(story.cast[name]);
    const mine = items.find((n) => !claimed.has(n) && faces.includes(n.dataset.e));
    if (mine) { claimed.add(mine); mine.dataset.name = name; continue; }
    addExtra(name, faces.find((e) => !used.has(e)) || faces[0]);
  }
  el.scene.append(...extras);
  // 걸어 다니는 것: 동물·사람(말하는 인물 표, 피부색을 고를 수 있는 사람 이모지, 동물 이모지 구역). 나무·집·물건은 제자리
  const walkers = new Set([...FIGURES.flatMap(([ems]) => ems), ...ALL_PEOPLE]);
  const walks = (e) => walkers.has(e) || /\p{Emoji_Modifier_Base}|[\u{1F400}-\u{1F43F}\u{1F980}-\u{1F9AE}\u{1F9CC}\u{1F9DA}-\u{1F9DF}]/u.test(e);
  const figs = [...el.scene.querySelectorAll('.item')].map((n) => ({
    el: n, emoji: n.dataset.e, pct: parseFloat(n.style.left) || 50, extra: n.classList.contains('extra'), walks: walks(n.dataset.e),
    src: LOOKS[n.dataset.name]?.src || `art/emoji/${emojiFile(n.dataset.e)}.webp`, dress: LOOKS[n.dataset.name]?.dress,
  }));
  scene3d.mount(el.scene, {
    bg, mode, seed: hashOf(story.id), figs, east,
    isPlaying: () => playing,
    calm: () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  }).catch(() => false).then((ok) => {
    if (ok) return;
    extras.forEach((n) => n.remove());
    items.forEach((n) => delete n.dataset.name);
  });
}
// WebGL이 없는 기기는 3D 단추를 숨김(눌러도 2D 그대로라서)
function render3dBtn() { $('set3dRow').hidden = !scene3d.available(); $('s3dBtn').setAttribute('aria-pressed', String(use3d && scene3d.available())); }
render3dBtn();
// 처음 누르거나 키를 칠 때 3D 파일을 미리 받아 둠(모래그림을 보는 중이면 받지 않음)
if (use3d) {
  const warm = () => { removeEventListener('pointerdown', warm, true); removeEventListener('keydown', warm, true); if (!sandOn()) scene3d.warm(); };
  addEventListener('pointerdown', warm, true);
  addEventListener('keydown', warm, true);
}
$('s3dBtn').onclick = () => {
  use3d = !use3d;
  try { localStorage.setItem(S3D_KEY, use3d ? '1' : '0'); } catch (_) { /* ignore */ }
  render3dBtn();
  if (story) { renderScene(); highlight(idx); }
};
$('artBtn').onclick = () => setArt(artPick === 'sand' ? '3d' : 'sand');
for (const b of document.querySelectorAll('#setArt [data-art]')) b.onclick = () => setArt(b.dataset.art);
el.scene.addEventListener('pointermove', () => scene3d.poke());
// 등장인물 이름을 글씨 색으로 보여 주는 한 줄
function renderLegend() {
  el.legend.replaceChildren(...characters().map((name) => {
    const s = document.createElement('span');
    s.style.setProperty('--c', colorOf(name));
    s.textContent = nameOf(name);
    return s;
  }));
}
function renderCast() {
  el.castList.replaceChildren(...Object.keys(story.cast).map((name) => {
    const c = castOf(name);
    const chip = document.createElement('div');
    chip.className = 'chip';
    chip.style.setProperty('--c', colorOf(name) || 'var(--ink-soft)');
    const n = document.createElement('strong'); n.textContent = nameOf(name);
    const sel = document.createElement('select');
    sel.setAttribute('aria-label', `${nameOf(name)} ${t('voiceOf')}`);
    for (const v of VOICES) {
      const o = document.createElement('option'); o.value = v; o.textContent = (isEn() ? VOICE_LABEL_EN : VOICE_LABEL)[v];
      if (v === c.voice) o.selected = true;
      sel.append(o);
    }
    // 목소리 나이(아이·보통·어른·노인)
    const ageSel = document.createElement('select');
    ageSel.setAttribute('aria-label', `${nameOf(name)} ${t('ageOf')}`);
    for (const a of Object.keys(AGES)) {
      const o = document.createElement('option'); o.value = a; o.textContent = (isEn() ? AGE_LABEL_EN : AGE_LABEL)[a];
      if (a === c.age) o.selected = true;
      ageSel.append(o);
    }
    const changed = () => {
      if (story.user) saveUserStories();
      if (playing) run(idx);
      else { cancelPending(); warmup(idx); }
    };
    sel.onchange = () => { c.voice = sel.value; changed(); };
    ageSel.onchange = () => { c.age = ageSel.value; changed(); };
    const hear = document.createElement('button');
    hear.textContent = t('hear');
    hear.disabled = !ready;
    hear.onclick = async () => {
      if (!ready) return;
      pause();
      ensureCtx();
      const li = seq.findIndex((l) => l.who === name && !l.title);
      const text = isEn() ? `Hello, I am ${nameOf(name)}.` : `안녕, 나는 ${name}이야.`;
      hear.disabled = true;
      try {
        let pcm;
        if (li >= 0) pcm = await audioFor(li);
        else { await needEngine(); pcm = await tts.synth(text, { voice: c.voice, steps: Number(el.steps.value), ...speechOf(c) }); }
        await playPCM(pcm, 0, ageOf(c).pitch);
      }
      catch (e) { console.error(e); engineTrouble(e); }
      finally { hear.disabled = false; }
    };
    chip.append(n, sel, ageSel, hear);
    return chip;
  }));
}
// 그림책처럼: 해설은 문단으로 이어 쓰고, 인물의 말은 따옴표와 인물 글씨 색으로 한 문단씩.
// 마무리 질문은 마지막 쪽의 "생각해 볼까요?" 상자에.
function renderBook() {
  sents = [];
  units = [];
  let para = null;
  let count = 0;
  let askBox = null;
  seq.forEach(({ who, text, ask, q, title, stanza, kind }, i) => {
    castOf(who);
    if (title) {
      el.storyTitle.classList.add('sent');
      sents.push(el.storyTitle);
      units.push({ node: null, first: i, cover: true });
      return;
    }
    const s = document.createElement(ask ? 'p' : 'span');
    s.className = ask ? `sent${kind === 'think' ? ' q' : kind ? ` ${kind}` : q ? ' q' : ''}` : 'sent';
    s.onclick = () => { if (!ready) return; ensureCtx(); run(i); };
    if (kind === 'opt') {
      s.tabIndex = 0;
      s.setAttribute('role', 'button');
      s.onclick = () => choose(i);
      s.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); choose(i); } };
    }
    sents.push(s);
    if (ask) {
      // 4지선다: 두 번째 문제부터는 새 상자(새 쪽)에서 시작해 문제·보기·정답이 한 쪽에 모이게
      if (kind === 'quiz' && askBox?.querySelector('.quiz')) askBox = null;
      const mull = kind === 'think';
      if (mull && askBox?.classList.contains('quizbox')) askBox = null; // 생각할 거리는 문제와 다른 상자
      if (!askBox) {
        askBox = document.createElement('section');
        const second = kind === 'quiz' && sents.slice(0, -1).some((n) => n.classList.contains('quiz'));
        askBox.className = story.quiz?.length && !mull ? `ask quizbox${second ? ' cont' : ''}` : 'ask';
        if (!second) {
          const h = document.createElement('h3');
          h.textContent = t(story.quiz?.length && !mull ? 'quiz' : 'think');
          askBox.append(h);
        }
        units.push({ node: askBox, first: i, ask: true });
      }
      s.textContent = shown(text);
      askBox.append(s);
      return;
    }
    // 원문 산문: 원래 문단 그대로(빈 줄 = 문단 바꿈), 문장은 이어 씀. 대사도 해설 목소리로 원문대로.
    if (story.prose) {
      if (!para || stanza) {
        para = document.createElement('p');
        para.className = 'prose';
        units.push({ node: para, first: i, ask: false });
      } else {
        para.append(' ');
      }
      s.textContent = shown(text);
      para.append(s);
      return;
    }
    // 시: 한 연 = 한 문단, 행마다 줄바꿈. 표기는 원문 그대로.
    if (story.poem) {
      if (!para || stanza) {
        para = document.createElement('p');
        para.className = 'verse';
        units.push({ node: para, first: i, ask: false });
      } else {
        para.append(document.createElement('br'));
      }
      s.textContent = shown(text);
      para.append(s);
      return;
    }
    const talk = who !== NARRATOR;
    if (talk || !para || para.classList.contains('talk') || count >= NARRATION_PER_PARA) {
      para = document.createElement('p');
      if (talk) para.className = 'talk';
      units.push({ node: para, first: i, ask: false });
      count = 0;
    } else {
      para.append(' ');
    }
    count += 1;
    const color = colorOf(who);
    if (color) {
      s.style.setProperty('--c', color);
      s.title = nameOf(who);
    }
    if (talk) toneOf(s, i);
    s.textContent = talk ? `“${shown(text)}”` : shown(text);
    para.append(s);
  });
  // 쪽을 다시 나눌 때(화면 크기 바뀜) 원래대로 되돌릴 수 있게 문단마다 원래 내용을 기억
  units.forEach((u) => { if (u.node) u.kids = [...u.node.childNodes]; });
  paginate(0);
}
// 문제 풀기: 보기를 누르면 맞았는지 보기에 표시하고 정답 줄을 바로 읽어 줌(목소리가 아직 없으면 표시만)
function choose(i) {
  let first = i;
  while (seq[first - 1]?.kind === 'opt') first--;
  let ans = i;
  while (seq[ans]?.kind === 'opt') ans++;
  const right = first + seq[ans].right;
  for (let k = first; k < ans; k++) {
    sents[k].classList.toggle('right', k === right);
    sents[k].classList.toggle('wrong', k === i && i !== right);
  }
  sents[ans].classList.add('seen');
  if (ready) { ensureCtx(); run(ans); }
}
// 문장 하나를 낱말 단위로 잘라 앞부분만 지금 쪽에 남김(cap 안에 들어가는 만큼). 뒷부분 조각(.part)을 돌려주고, 못 자르면 null.
// 조각은 첫 조각(sents[i])의 _parts에 차례로 모아 둠 → 강조 표시·쪽 넘김에 씀. 원래 글은 _full에 보관
function splitSentence(f, fits) {
  const head = f._head || f;
  if (head._full == null) head._full = head.textContent;
  const text = f.textContent;
  const toks = text.split(/(?<=\s)/);
  if (toks.length < 4) return null; // 앞뒤 조각이 각각 두 낱말은 되어야 나눔
  let lo = 2;
  let hi = toks.length - 2;
  let best = 0;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    f.textContent = toks.slice(0, mid).join('');
    if (fits()) { best = mid; lo = mid + 1; } else hi = mid - 1;
  }
  if (!best) { f.textContent = text; return null; }
  f.textContent = toks.slice(0, best).join('').trimEnd();
  const tail = f.cloneNode(false);
  tail.classList.add('part');
  tail.textContent = toks.slice(best).join('');
  tail.onclick = head.onclick;
  tail._head = head;
  (head._parts ||= []).push(tail);
  return tail;
}
// 한 화면에 한 쪽: 재생바 위까지 들어가는 만큼 문단을 담고 넘치면 다음 쪽으로.
// 첫 쪽은 삽화와 제목이 있어 짧고, 둘째 쪽부터는 제목을 한 줄로 줄여 더 많이 담음. 질문 상자는 늘 새 쪽.
function paginate(keepIdx = 0) {
  checkSpread();
  const scrollY0 = window.scrollY;
  window.scrollTo(0, 0);
  el.book.replaceChildren();
  // 지난번에 나눈 문단·문장을 원래대로(나눈 조각은 버림)
  for (const n of sents) if (n._full != null) { n.textContent = n._full; n._full = null; n._parts = null; }
  units.forEach((u) => { if (u.node && u.kids) u.node.replaceChildren(...u.kids); });
  pages = [];
  pageOf = [];
  const transportH = document.querySelector('.transport').offsetHeight;
  const tailH = el.pager.offsetHeight + el.hint.offsetHeight + 40;
  let pg = null;
  let cap = 0;
  const newPage = (quiz = false) => {
    if (pg) pg.hidden = true;
    pg = document.createElement('div');
    pg.className = quiz ? 'pg quiz-pg' : 'pg';
    el.book.append(pg);
    pages.push(pg);
    el.page.classList.toggle('compact', pages.length > 1);
    el.page.classList.toggle('cover-page', pages.length === 1);
    el.page.classList.toggle('quiz-page', quiz);
    el.page.classList.remove('quiz-tight');
    measure();
  };
  const measure = () => {
    const top = el.book.getBoundingClientRect().top;
    // 아래 한도는 낮게: 좁은 휴대폰은 본문 칸이 120px 안팎이라, 높게 잡으면 쪽 넘김 단추가 재생바 뒤로 밀림
    cap = Math.max(90, window.innerHeight - top - transportH - tailH);
  };
  newPage();
  // 쪽 끝에서 나눌 수 있는 문단: 원문 산문은 언제나,
  // 해설·인물 대사는 앞 내용이 있는 쪽에서 남은 칸을 채울 때, 또는 혼자 있어도 단추를 밀어낼 만큼 길 때만
  // (cap은 여유 40px을 둔 값이라, 혼자 있는 문단은 그 여유 안이면 통째로 둠 → 쪽 수가 괜히 늘지 않게).
  // 문장 단위로 먼저 나누고, 남은 칸에는 다음 문장 앞부분을 낱말 단위로 채움.
  // 질문 상자는 질문 단위로(남은 질문은 다음 쪽 상자로 이어짐). 시는 통째로
  const splittable = (n) => n.classList.contains('prose') || n.classList.contains('ask')
    || (n.tagName === 'P' && !n.classList.contains('verse')
      && (!!n.previousElementSibling || pg.offsetHeight > cap + 24));
  const fits = () => pg.offsetHeight <= cap;
  let afterCover = false;
  units.forEach((u) => {
    if (u.cover) { u.page = 0; afterCover = true; return; }
    const quiz = !!u.node.classList.contains('quizbox');
    if (afterCover) { newPage(quiz); afterCover = false; }
    if (u.ask && pg.childElementCount) newPage(quiz);
    pg.append(u.node);
    if (pg.offsetHeight > cap && pg.childElementCount > 1 && !splittable(u.node)) {
      u.node.remove();
      newPage();
      pg.append(u.node);
    }
    // 긴 문단: 쪽 끝에서 문장 단위로 잘라 다음 쪽에 이어 씀(빈칸 없이 채움)
    let node = u.node;
    // 문제 상자는 cap의 여유(40px) 안이면 넘치더라도 한 쪽에 둠(정답 한 줄만 다음 쪽으로 밀리지 않게)
    const over = () => pg.offsetHeight > cap + (node.classList.contains('quizbox') ? 36 : 0);
    // 그래도 넘치면 그림을 접고 촘촘히 놓아 문제 하나가 한 쪽에 들어가게
    if (quiz && over()) { pg.classList.add('quiz-tight'); el.page.classList.add('quiz-tight'); measure(); }
    while (splittable(node) && over()) {
      const cont = node.cloneNode(false);
      cont.classList.add('cont');
      while (pg.offsetHeight > cap && node.childNodes.length) cont.prepend(node.lastChild);
      while (cont.firstChild && cont.firstChild.nodeType === 3) cont.firstChild.remove(); // 앞 공백
      // 남은 칸: 다음 문장 앞부분을 낱말 단위로 채움(질문 상자는 질문을 통째로)
      const f = cont.firstElementChild;
      if (node.tagName === 'P' && f?.classList.contains('sent')) {
        const gap = node.querySelector('.sent') ? document.createTextNode(' ') : null;
        if (gap) node.append(gap);
        node.append(f);
        const tail = splitSentence(f, fits);
        if (tail) cont.prepend(tail);
        else { gap?.remove(); cont.prepend(f); }
      }
      if (!node.querySelector('.sent')) {
        if (pg.childElementCount === 1) {
          // 쪽에 이 문단뿐이면 통째로 옮겨도 소용없음 → 첫 문장은 이 쪽에 남김(빈 쪽이 생기지 않게)
          while (cont.firstChild) { const c = cont.firstChild; node.append(c); if (c.classList?.contains('sent')) break; }
        } else {
          // 문장이 하나도 안 남았으면 문단을 통째로 다음 쪽으로
          while (cont.firstChild && !cont.firstChild.classList?.contains('sent')) cont.firstChild.remove();
          cont.prepend(...node.childNodes);
          cont.classList.toggle('cont', node.classList.contains('cont'));
          node.remove();
        }
      }
      if (!cont.querySelector('.sent')) break;
      while (cont.firstChild && cont.firstChild.nodeType === 3) cont.firstChild.remove(); // 앞 공백
      newPage(quiz);
      pg.append(cont);
      node = cont;
    }
    u.page = pages.length - 1;
  });
  // 문장 → 쪽: 문장이 실제로 놓인 쪽(문단이 쪽을 넘어갈 수 있어서 문장마다 찾음). 제목은 표지(0쪽)
  sents.forEach((n, i) => {
    const pgEl = n.closest('.pg');
    pageOf[i] = pgEl ? pages.indexOf(pgEl) : 0;
  });
  showPage(pageOf[keepIdx] ?? 0);
  // 책 높이를 화면(재생바 위까지)에 맞춰 고정 → 쪽마다 버튼 위치가 같음
  el.page.style.minHeight = '';
  const pageTop = el.page.getBoundingClientRect().top;
  el.page.style.minHeight = `${Math.max(0, window.innerHeight - pageTop - transportH - 12)}px`;
  window.scrollTo(0, Math.min(scrollY0, document.documentElement.scrollHeight));
}
function showPage(n) {
  curPage = Math.max(0, Math.min(pages.length - 1, n));
  pages.forEach((p, k) => { p.hidden = k !== curPage; });
  el.page.classList.toggle('compact', curPage > 0);
  el.page.classList.toggle('cover-page', curPage === 0);
  for (const [c, on] of [['quiz-page', 'quiz-pg'], ['quiz-tight', 'quiz-tight']]) el.page.classList.toggle(c, !!pages[curPage]?.classList.contains(on));
  el.scene.classList.toggle('kb-b', curPage % 2 === 1);
  // 쪽마다 그림: 표지는 정해진 그림, 본문 쪽은 같은 배경·같은 지역의 다른 그림을 차례로. 다음 쪽 그림은 미리 받아 둠
  if (story && !story.image && !sandOn()) {
    el.scene.style.setProperty('--art', `url("${artOf(story.scene, story.id, curPage)}")`);
    if (curPage + 1 < pages.length) new Image().src = artOf(story.scene, story.id, curPage + 1);
  }
  // 손으로 쪽을 넘기면 그 쪽 첫 문장의 모래 장면으로(듣는 중에는 읽는 문장을 따름)
  if (sandOn() && !playing) sand.show({ line: bodyLine(pageOf[idx] === curPage ? idx : firstOfPage(curPage)) });
  el.pgNum.textContent = curPage === 0 ? t('cover') : t('page', curPage, pages.length - 1);
  el.pgPrev.disabled = curPage === 0;
  el.pgNext.disabled = curPage === pages.length - 1;
}
/* ---------- 책장 넘김 효과 ---------- */
// 지금 쪽을 복제해 위에 겹쳐 두고(유령), 실제 쪽은 바로 새 내용으로 바꾼 뒤
//  앞으로: 유령이 왼쪽 모서리를 축으로 넘어가며 사라짐 (표지에서 넘기면 표지가 열리는 모양)
//  뒤로: 새 쪽이 왼쪽에서 넘어 들어와 유령을 덮음
//  새 책: 유령은 옆으로 치워지고 새 표지가 들어옴
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let flipTimer = 0;
function clearFlip() {
  clearTimeout(flipTimer);
  document.querySelectorAll('.flip-ghost').forEach((g) => g.remove());
  el.page.classList.remove('flip-in', 'new-book');
}
function flip(kind, update) {
  clearFlip();
  if (kind !== 'new') sfx.page();
  const r = el.page.getBoundingClientRect();
  if (reduceMotion() || r.width === 0 || r.bottom < 0 || r.top > window.innerHeight) { update(); return; }
  const ghost = el.page.cloneNode(true);
  ghost.removeAttribute('id');
  ghost.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
  ghost.classList.add('flip-ghost');
  Object.assign(ghost.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, minHeight: '0' });
  document.body.append(ghost);
  update();
  void el.page.offsetWidth; // 애니메이션 다시 시작
  if (kind === 'fwd') ghost.classList.add('fwd');
  else if (kind === 'back') el.page.classList.add('flip-in');
  else { ghost.classList.add('away'); el.page.classList.add('new-book'); }
  flipTimer = setTimeout(clearFlip, 700);
}

function firstOfPage(n) {
  const k = pageOf.indexOf(n);
  if (k >= 0) return k;
  // 이 쪽에 앞 쪽에서 이어진 문장 조각만 있으면 그 문장부터
  for (let i = pageOf.length - 1; i >= 0; i--) if (pageOf[i] < n) return i;
  return 0;
}
// 두 쪽에 걸친 문장: 읽는 동안 언제 다음 쪽으로 넘길지(글자 수 비율로 어림). [{ at: 초, page }]
// 문장 뒤 쉼(ms): 재생과 영상이 같이 씀. 다음 문장이 다음 쪽에 있으면 더 쉼(두 쪽에 걸친 문장은 끝나는 쪽을 기준으로)
function gapAfter(i) {
  const l = seq[i], next = seq[i + 1];
  if (l.q) return THINK_MS;
  if (l.kind === 'think') return MULL_MS;
  // 모래 장면이 바뀌는 자리는 쓸어 내는 시간이 곧 쉼이라 더하지 않음
  return GAP_MS + (next?.stanza ? (story.prose ? PARA_MS : STANZA_MS) : 0) + (turnsAt(i + 1) && (document.hidden || !sweepsAt(i + 1)) ? PAGE_MS : 0);
}
const sweepsAt = (i) => i > 0 && !!seq[i] && !seq[i].ask && sandOn() && !calmMotion() && !!sand.kind(bodyLine(i));
const turnsAt = (i) => i > 0 && pageOf[i] > (turnsOf(i - 1, 1).at(-1)?.page ?? pageOf[i - 1]);
// 영상에서 문장 i 를 읽기 전에 화면이 바뀌도록 비워 두는 시간(ms)
function leadOf(i) { return Math.max(0, (sweepsAt(i) ? sand.sweepMs : turnsAt(i) ? TURN_MS : 0) - HEAD_MS); }
function turnsOf(i, sec) {
  const s = sents[i];
  if (!s?._parts) return [];
  const total = s._full.length;
  let acc = s.textContent.length;
  return s._parts.map((p) => {
    const r = { at: (sec * acc) / total, page: pages.indexOf(p.closest('.pg')) };
    acc += p.textContent.length;
    return r;
  });
}
// 쪽 넘기기: 재생 중이면 그 쪽 첫 문장부터 읽고, 멈춰 있으면 다음 재생 위치만 옮김
function turnPage(d) {
  const n = curPage + d;
  if (n < 0 || n >= pages.length) return;
  const i = firstOfPage(n);
  if (playing) { run(i); return; }
  idx = i;
  highlight(-1);
  flip(d > 0 ? 'fwd' : 'back', () => showPage(n));
  showProgress(i + 1);
  saveLast();
  cancelPending(i);
  warmup(i);
}
el.pgPrev.onclick = () => turnPage(-1);
el.storyTitle.onclick = () => {
  if (curPage > 0) { turnPage(-curPage); return; }
  if (ready) { ensureCtx(); run(0); }
};
// 손가락으로 좌우로 밀어 쪽 넘기기
let swipe = null;
el.page.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') swipe = { x: e.clientX, y: e.clientY, t: Date.now() }; });
el.page.addEventListener('pointerup', (e) => {
  if (!swipe) return;
  const dx = e.clientX - swipe.x;
  const dy = e.clientY - swipe.y;
  const quick = Date.now() - swipe.t < 700;
  swipe = null;
  if (quick && Math.abs(dx) > 60 && Math.abs(dy) < 50) turnPage(dx < 0 ? 1 : -1);
});
el.page.addEventListener('pointercancel', () => { swipe = null; });
el.pgNext.onclick = () => turnPage(1);
let resizeTimer = 0;
const repaginate = () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => { checkSpread(); if (story) paginate(playing ? idx : firstOfPage(curPage)); }, 200);
};
window.addEventListener('resize', repaginate);
el.voices.addEventListener('toggle', repaginate);
document.fonts?.ready.then(repaginate);

/* ---------- 이야기 목록 서랍 (좁은 화면) ---------- */
function openShelf() {
  el.shelf.classList.add('open');
  el.backdrop.hidden = false;
  el.openShelf.setAttribute('aria-expanded', 'true');
}
function closeShelf() {
  el.shelf.classList.remove('open');
  el.backdrop.hidden = true;
  el.openShelf.setAttribute('aria-expanded', 'false');
}
el.openShelf.onclick = openShelf;
$('settingsBtn').onclick = () => $('settings').showModal();
$('aboutBtn').onclick = $('coverAbout').onclick = () => $('about').showModal();
// 창 바깥을 누르면 닫힘(글을 쓰던 "내 이야기 넣기"는 빼고)
for (const d of [$('settings'), $('about'), $('lists')]) d.addEventListener('click', (e) => { if (e.target === d) d.close(); });

// 엔진 설정(PC만): 모델을 기기에 저장 → 다시 불러오면 tts-client 가 엔진에 넘김.
// 휴대폰·태블릿은 32비트가 메모리 부족으로 멈출 수 있고 GPU(WebGPU) 결과가 틀린 적이 있어 설정을 보이지 않음(자동 = 8비트·WASM)
if (engineAdjustable()) {
  const cur = engineSettings().model;
  const m = $('engModel'); const apply = $('engApply');
  $('engineSet').hidden = false;
  m.value = cur;
  m.onchange = () => { apply.disabled = m.value === cur; };
  apply.onclick = () => {
    try { localStorage.setItem(ENGINE_KEY, JSON.stringify({ model: m.value })); } catch (_) { /* ignore */ }
    location.reload();
  };
  $('engClear').onclick = async () => {
    if (!confirm(t('engClearAsk'))) return;
    try { for (const k of await caches.keys()) if (k.startsWith('supertonic')) await caches.delete(k); } catch (_) { /* ignore */ }
    location.reload();
  };
}
el.closeShelf.onclick = closeShelf;
el.backdrop.onclick = closeShelf;

function highlight(i) {
  sents.forEach((s, k) => {
    s.classList.toggle('now', k === i);
    if (k <= i) s.classList.add('seen'); // 정답은 읽을 차례가 되어야 보임
    s._parts?.forEach((p) => p.classList.toggle('now', k === i));
  });
  showProgress(i + 1);
  setWeather(i);
  sand.show({ line: bodyLine(i) });
  theaterSub(i);
  if (i < 0) return;
  if (pageOf[i] !== curPage) {
    const to = pageOf[i];
    flip(to > curPage ? 'fwd' : 'back', () => showPage(to));
  }
  saveLast();
  sents[i]?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
function renderPlayState() {
  bgm.sync(playing, story?.scene?.bg, bgmSetOf(story?.source));
  sfx.sync(playing, story?.scene?.bg);
  document.body.classList.toggle('is-playing', playing);
  theaterWake();
  depthWake();
  scene3d.poke();
  setIcon(el.play, playing ? 'pause' : 'play');
  el.play.setAttribute('aria-label', playing ? t('pause') : t('play'));
  el.play.disabled = !ready || !story;
  syncWakeLock();
}

/* ---------- 듣는 동안 화면 꺼짐 방지 (Screen Wake Lock) ---------- */
// 재생 중에만 화면을 켜 두고, 멈추면 놓아 줌. 다른 앱에 갔다 오면 브라우저가 풀어 버리므로 돌아올 때 다시 요청.
let wakeLock = null;
async function syncWakeLock() {
  if (!('wakeLock' in navigator)) return;
  try {
    if (playing && !wakeLock && document.visibilityState === 'visible') {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    } else if (!playing && wakeLock) {
      await wakeLock.release();
      wakeLock = null;
    }
  } catch (_) { /* 절전 모드 등으로 거절될 수 있음 */ }
}
document.addEventListener('visibilitychange', () => {
  console.info(`[player] 화면 ${document.visibilityState === 'visible' ? '돌아옴' : '가려짐(화면 끔·다른 앱)'}`);
  syncWakeLock();
});
// 이야기 열기: 본문 파일을 받은 뒤(처음 한 번만 네트워크) 화면을 바꿈. 빠르게 여러 번 눌러도 마지막 것만 반영
let selectTok = 0;
async function selectStory(id, pos = -1, { anim = true } = {}) {
  const tok = ++selectTok;
  let full;
  try {
    full = await loadStory(id);
  } catch (e) {
    console.error(e);
    el.hint.textContent = isEn() ? 'Could not open the story. Check the network.' : '이야기를 받지 못했어요. 인터넷 연결을 확인해 주세요.';
    return false;
  }
  if (tok !== selectTok || !full) return false;
  if (anim && story && story.id !== id) { flip('book', () => showStory(full, pos)); return true; }
  showStory(full, pos);
  return true;
}
function showStory(full, pos) {
  pause();
  cancelPending();
  story = full;
  plPos = pos;
  seq = buildSeq();
  idx = 0;
  el.storyTitle.textContent = story.title;
  el.storySource.textContent = authorOf(story) ? `${srcLabel(story.source)} · ${authorOf(story)}` : srcLabel(story.source);
  el.page.style.setProperty('--cv', COVER_COLORS[Math.max(0, sources().indexOf(story.source)) % COVER_COLORS.length]);
  renderFilter();
  renderStoryList();
  renderPlaylist();
  window.scrollTo({ top: 0 });
  renderScene();
  if (theater) sandLook();
  renderLegend();
  renderCast();
  renderBook();
  buildWeather();
  wxNow = '';
  highlight(-1);
  renderFav();
  el.hint.textContent = ready ? t('tapHint') : t('readFirst');
  renderPlayState();
  saveLast();
  prepareVoice();
}
// 이야기를 열 때: 받은 소리로 다 읽을 수 있으면 그대로 준비 끝, 아니면 음성 엔진을 준비함
async function prepareVoice() {
  const me = story;
  const keys = seq.map(({ who, text }) => { const c = castOf(who); return voiceKey(c.voice, speechOf(c).speed, speakText(text)); });
  premade = false;
  setReady();
  const ok = !me.user && await voices.covers(me.id, me.lang === 'en' ? 'en' : 'ko', keys);
  if (story !== me) return;
  premade = ok;
  if (!ok) needEngine().catch(() => {});
  setReady();
  warmup(idx);
}
function saveLast() {
  if (!story) return;
  try { localStorage.setItem(keyOf(LAST_KEY), JSON.stringify({ id: story.id, idx })); } catch (_) { /* ignore */ }
}
function loadLast() {
  try {
    const v = JSON.parse(localStorage.getItem(keyOf(LAST_KEY)) || 'null');
    return v && stories.some((s) => s.id === v.id) ? v : null;
  } catch (_) { return null; }
}

/* ---------- 내 이야기 넣기 ---------- */
function parseStory(title, body) {
  const lines = [];
  for (const raw of body.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const m = line.match(/^([^:：]{1,12})\s*[:：]\s*(.+)$/);
    lines.push(m ? [m[1].trim(), m[2].trim()] : [NARRATOR, line]);
  }
  return {
    id: `user-${Date.now()}`, source: '내 이야기', emoji: '✏️', title: title.trim(),
    scene: { bg: 'field', items: ['✏️', '📖'] }, cast: {}, lines, user: true,
  };
}
el.openEditor.onclick = () => { el.edTitle.value = ''; el.edBody.value = ''; el.editor.showModal(); };
el.editor.addEventListener('close', () => {
  if (el.editor.returnValue !== 'save') return;
  const s = parseStory(el.edTitle.value, el.edBody.value);
  if (!s.title || !s.lines.length) return;
  story = s;
  castOf(NARRATOR);
  s.lines.forEach(([w]) => castOf(w));
  stories.push(s);
  saveUserStories();
  selectStory(s.id);
});

/* ---------- 조작 ---------- */
// 배경음악 켜기·끄기(기기에 기억)
function renderBgm() {
  $('bgmBtn').setAttribute('aria-pressed', String(bgm.enabled));
  $('bgmBtn').title = t('bgm');
}
try { bgm.enabled = localStorage.getItem(BGM_KEY) === '1'; } catch (_) { /* ignore */ }
renderBgm();
$('bgmBtn').onclick = () => {
  bgm.enabled = !bgm.enabled;
  try { localStorage.setItem(BGM_KEY, bgm.enabled ? '1' : '0'); } catch (_) { /* ignore */ }
  if (bgm.enabled) ensureCtx();
  bgm.sync(playing, story?.scene?.bg, bgmSetOf(story?.source));
  renderBgm();
};
function renderSfx() {
  $('sfxBtn').setAttribute('aria-pressed', String(sfx.enabled));
  $('sfxBtn').title = t('sfx');
}
try { sfx.enabled = localStorage.getItem(SFX_KEY) !== '0'; } catch (_) { /* ignore */ }
renderSfx();
$('sfxBtn').onclick = () => {
  sfx.enabled = !sfx.enabled;
  try { localStorage.setItem(SFX_KEY, sfx.enabled ? '1' : '0'); } catch (_) { /* ignore */ }
  if (sfx.enabled) ensureCtx();
  sfx.sync(playing, story?.scene?.bg);
  renderSfx();
};
el.play.onclick = () => {
  if (!ready || !story) return;
  ensureCtx();
  if (playing) pause(); else run(idx);
};
el.prev.onclick = () => jump(idx - 1);
el.next.onclick = () => jump(idx + 1);
// 진행 막대: 끄는 동안은 숫자만 바꾸고, 놓으면 그 문장으로
seek.oninput = () => showProgress(Number(seek.value));
seek.onchange = () => jump(Math.max(1, Number(seek.value)) - 1);
seek.addEventListener('pointerup', () => seek.blur()); // 놓은 뒤에는 Space 가 다시 재생 단추로
el.steps.onchange = () => {
  if (playing) run(idx);
  else { cancelPending(); warmup(idx); }
};
document.addEventListener('keydown', (e) => {
  if (making) return; // 영상 만드는 중에는 재생 키 무시
  if (theater && e.code === 'Escape') { e.preventDefault(); setTheater(false); return; }
  if (!cover.hidden || !library.hidden) return; // 표지·책장이 떠 있으면 재생 키 무시
  if (e.code === 'Escape') closeShelf();
  if (e.target.closest('input, textarea, select, dialog, summary')) return;
  if (e.code === 'Space') { e.preventDefault(); el.play.click(); }
  if (e.code === 'ArrowLeft') el.prev.click();
  if (e.code === 'ArrowRight') el.next.click();
  if (e.code === 'PageUp') turnPage(-1);
  if (e.code === 'PageDown') turnPage(1);
});

/* ---------- 앱 표지 (Read Lab) ---------- */
// 들어올 때와 "Read Lab"을 누를 때 보여 줌. 표지의 버튼을 누르는 순간 오디오도 깨워 둠(브라우저 자동 재생 정책).
const cover = $('cover');
// 모래그림의 대표 장면(미리 만들어 둔 작은 그림) 주소. 없거나 3D를 골랐으면 빈 글자
const sandThumb = (s) => (artPick === 'sand' && !s.user && sand.drawn(s.id) ? `sand/thumb/${s.id}.webp` : '');
// 표지의 이야기 카드(이어 듣기 · 오늘의 이야기): 배경 그림 위에 인물, 제목과 길이
function fillCard(card, label, s) {
  const art = card.querySelector('.pc-art');
  const sc = s.scene || { bg: 'field', items: [s.emoji || '📖'] };
  const sandy = sandThumb(s);
  art.classList.toggle('sandy', !!sandy);
  art.style.setProperty('--art', `url("${sandy || artOf(sc, s.id)}")`);
  art.replaceChildren(...(sandy ? [] : sc.items.slice(0, 2).map(emojiImg)));
  card.querySelector('.pc-label').textContent = label;
  card.querySelector('.pc-title').textContent = s.title;
  card.querySelector('.pc-meta').textContent = `${srcLabel(s.source)}, ${t('minutes', minutesOf(s))}`;
}
// 오늘의 이야기: 날짜로 정해 하루 동안 같음. 연재는 1화
function todayStory() {
  const list = groupSeries(stories.filter((s) => !s.user));
  const d = new Date();
  const x = list[hashOf(`${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`) % list.length];
  return x.group ? x.eps[0] : x;
}
function renderCover() {
  // 수는 작품 단위(연재 여러 화 = 1편)
  $('coverSub').textContent = t('coverSub', groupSeries(stories).length);
  // 모음마다 책 한 권: 누르면 책장의 그 칸으로
  $('coverToc').replaceChildren(...sources().map((src) => {
    const b = document.createElement('button');
    const label = srcLabel(src);
    const n = groupSeries(stories.filter((s) => s.source === src)).length;
    const latin = !/[가-힣]/.test(label);
    // 긴 이름은 키가 큰 책에. 영어 이름은 두 줄까지
    const len = [...label].length;
    const h = Math.min(162, Math.max(128 + (hashOf(src) % 3) * 8, latin ? 146 : len * 12.5 + 64));
    const fs = Math.max(10.5, Math.min(19, (h - 68) / (len * (latin ? 0.36 : 1.04))));
    b.className = `spine st${hashOf(`${src}#`) % 4}${latin ? ' latin' : ''}`;
    b.style.cssText = `--sw:${46 + Math.min(16, Math.round(n / 6))}px;--sh:${h}px;--bc:${colorOfSource(src)};--fs:${fs.toFixed(1)}px`;
    b.append(Object.assign(document.createElement('span'), { className: 'sp-title', textContent: label }),
      Object.assign(document.createElement('span'), { className: 'sp-eps', textContent: n }));
    b.setAttribute('aria-label', `${label}, ${t('libBooks', n)}`);
    b.title = label;
    b.onclick = () => { ensureCtx(); showLibrary(src); };
    return b;
  }));
  $('coverToc').scrollLeft = 0;
  tocNav();
  const last = loadLast();
  const resume = $('coverResume');
  const lastStory = last && stories.find((s) => s.id === last.id);
  const today = todayStory();
  resume.hidden = !lastStory || (last.idx === 0 && lastStory === stories[0]);
  if (lastStory) fillCard(resume, t('resumeLabel'), lastStory);
  resume.onclick = () => openBook(last.id, last.idx);
  fillCard($('coverOpen'), t('today'), today);
  $('coverOpen').hidden = !resume.hidden && lastStory === today;
  $('coverOpen').onclick = () => {
    srcFilter = 'all';
    try { localStorage.setItem(FILTER_KEY, 'all'); } catch (_) { /* ignore */ }
    openBook(today.id, 0);
  };
}
function showCover() {
  pause();
  closeShelf();
  renderCover();
  cover.classList.remove('opening');
  cover.hidden = false;
}
async function openBook(id, at = 0) {
  ensureCtx();
  // 본문을 받는 동안 표지를 그대로 두었다가 받은 뒤 펼침
  if (!(await selectStory(id, -1, { anim: false }))) return;
  if (at > 0 && at < seq.length) {
    idx = at;
    showPage(pageOf[at]);
    showProgress(at + 1);
    cancelPending(at);
    warmup(at);
  }
  if (reduceMotion()) { cover.hidden = true; return; }
  if (at === 0) sand.redraw(); // 책이 펼쳐질 때 첫 장면을 처음부터 그려 보임
  cover.classList.add('opening');
  setTimeout(() => { cover.hidden = true; cover.classList.remove('opening'); }, 900);
}
$('coverLib').onclick = () => { ensureCtx(); showLibrary(); };

/* ---------- 책장으로 보기 ---------- */
// 모음마다 책장 한 칸. 연재는 두꺼운 책 한 권. 책을 누르면 책등이 앞으로 빠져나와 돌면서 앞표지가 보이고,
// "읽기"를 누르면 그 이야기를 펼침. 🏠 를 누르면 책장으로 돌아옴.
const library = $('library');
const stage = $('libStage');
const pullBook = $('libBook');
let fromLibrary = false;
let pulled = null; // { item, spine, d, eps, pick }
const colorOfSource = (src) => COVER_COLORS[Math.max(0, sources().indexOf(src)) % COVER_COLORS.length];
// 같은 모음 안에서도 책마다 색을 조금씩 다르게(밝게·어둡게)
function bookColor(src, key) {
  const c = colorOfSource(src);
  const tone = hashOf(key) % 4;
  return tone === 0 ? c : tone === 1 ? `color-mix(in srgb, ${c} 82%, black)` : tone === 2 ? `color-mix(in srgb, ${c} 80%, white)` : `color-mix(in srgb, ${c} 68%, black)`;
}
const bookTitle = (x) => (x.group ? seriesTitle(x.eps[0]) : x.title);
const bookKey = (x) => (x.group ? x.sr : x.id);
function spineOf(x) {
  const first = x.group ? x.eps[0] : x;
  const title = bookTitle(x);
  const b = document.createElement('button');
  // 책등 모양 4가지(금박 띠·가죽 마디·이름표·덧천), 영어 제목은 옆으로 눕혀 씀
  const latin = !/[가-힣]/.test(title);
  b.className = `spine st${hashOf(`${bookKey(x)}#`) % 4}${latin ? ' latin' : ''}`;
  const mins = x.group ? 0 : minutesOf(x);
  const w = x.group ? 52 + Math.min(x.eps.length, 24) * 1.2 : 38 + Math.min(mins, 8) * 2;
  const h = 158 + (hashOf(bookKey(x)) % 5) * 8;
  // 제목이 한 줄에 들어가도록 글자 크기를 정하고, 그래도 길면 말줄임
  const len = Math.max(1, [...title].length);
  const room = h - 28 - 26 - (x.group ? 20 : 0);
  const fs = Math.max(11, Math.min(17, room / (len * (latin ? 0.55 : 1.04))));
  b.style.cssText = `--sw:${w}px;--sh:${h}px;--bc:${bookColor(first.source, bookKey(x))};--fs:${fs.toFixed(1)}px`;
  const em = Object.assign(document.createElement('span'), { className: 'sp-emoji', textContent: first.emoji || '📖' });
  em.setAttribute('aria-hidden', 'true');
  const tt = Object.assign(document.createElement('span'), { className: 'sp-title', textContent: title });
  b.append(em, tt);
  if (x.group) b.append(Object.assign(document.createElement('span'), { className: 'sp-eps', textContent: t('episodes', x.eps.length) }));
  b.setAttribute('aria-label', x.group ? `${title}, ${t('episodes', x.eps.length)}` : title);
  b.title = title;
  b._q = [title, first.koTitle, first.author, first.source, srcLabel(first.source), ...(x.group ? x.eps.map((e) => e.title) : [])].filter(Boolean).join('\n').toLowerCase();
  b.setAttribute('aria-current', String(x.group ? x.eps.some((e) => e.id === story?.id) : x.id === story?.id));
  b.onclick = () => pullOut(x, b);
  return b;
}
function renderLibrary() {
  const jump = $('libJump');
  jump.replaceChildren();
  const shelves = sources().map((src, i) => {
    const list = stories.filter((s) => s.source === src);
    const items = groupSeries(list);
    const sec = document.createElement('section');
    sec.className = 'lib-shelf';
    sec.id = `libShelf${i}`;
    sec.style.setProperty('--cv', colorOfSource(src));
    const chip = Object.assign(document.createElement('button'), { textContent: srcLabel(src) });
    chip.style.setProperty('--cv', colorOfSource(src));
    chip.dataset.target = sec.id;
    chip.onclick = () => sec.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
    jump.append(chip);
    const sign = document.createElement('h3');
    sign.className = 'lib-sign';
    sign.append(srcLabel(src), Object.assign(document.createElement('small'), { textContent: t('libBooks', items.length) }));
    const books = document.createElement('div');
    books.className = 'lib-books collapsed';
    books.append(...items.map(spineOf));
    const box = Object.assign(document.createElement('div'), { className: 'lib-case' });
    box.append(books);
    const more = Object.assign(document.createElement('button'), { className: 'lib-more', hidden: true });
    more.setAttribute('aria-expanded', 'false');
    more.onclick = () => {
      const closed = books.classList.toggle('collapsed');
      more.textContent = closed ? t('libMore', items.length) : t('libLess');
      more.setAttribute('aria-expanded', String(!closed));
      if (closed) sec.scrollIntoView({ block: 'nearest' });
    };
    more.textContent = t('libMore', items.length);
    sec.append(sign, box, more);
    return sec;
  });
  $('libShelves').replaceChildren(...shelves);
  // 두 줄을 넘는 책장만 "모두 보기" 단추(그린 뒤에 높이를 재야 알 수 있음)
  requestAnimationFrame(() => {
    for (const sec of $('libShelves').children) {
      const books = sec.querySelector('.lib-books');
      const fits = books.scrollHeight <= books.clientHeight + 2;
      sec.querySelector('.lib-more').hidden = fits;
      sec.querySelector('.lib-case').classList.toggle('whole', fits);
    }
    measureLibTop();
    markJump();
  });
}
// 위쪽 막대 높이(바로 가기로 옮길 때 가리지 않게)
function measureLibTop() {
  library.style.setProperty('--top-h', `${library.querySelector('.lib-top').offsetHeight}px`);
}
// 지금 보이는 책장의 바로 가기 단추를 표시
function markJump() {
  if (library.hidden) return;
  const top = library.querySelector('.lib-top').offsetHeight + 24;
  let cur = null;
  for (const sec of $('libShelves').children) {
    if (sec.getBoundingClientRect().top <= top) cur = sec.id;
    else break;
  }
  cur = cur || $('libShelves').firstElementChild?.id;
  const jump = $('libJump');
  for (const b of jump.children) {
    const on = b.dataset.target === cur;
    if (on && b.getAttribute('aria-current') !== 'true') {
      jump.scrollTo({ left: b.offsetLeft - jump.clientWidth / 2 + b.offsetWidth / 2, behavior: reduceMotion() ? 'auto' : 'smooth' });
    }
    b.setAttribute('aria-current', String(on));
  }
}
let jumpTick = 0;
library.addEventListener('scroll', () => {
  if (jumpTick) return;
  jumpTick = requestAnimationFrame(() => { jumpTick = 0; markJump(); });
}, { passive: true });
// 책 찾기: 맞는 책만 남기고 빈 책장은 숨김(찾는 동안은 모두 펼침)
function filterLibrary() {
  const q = $('libSearch').value.trim().toLowerCase();
  library.classList.toggle('finding', !!q);
  let any = false;
  for (const sec of $('libShelves').children) {
    let n = 0;
    for (const b of sec.querySelectorAll('.spine')) { b.hidden = !!q && !b._q.includes(q); if (!b.hidden) n++; }
    sec.hidden = !n;
    any = any || !!n;
  }
  $('libNone').hidden = any;
  $('libNone').textContent = any ? '' : t('none', $('libSearch').value.trim());
  library.scrollTop = 0;
}
$('libSearch').addEventListener('input', filterLibrary);
// src 를 주면 그 모음 칸으로, 없으면 방금 읽던 책으로
function showLibrary(src) {
  pause();
  closeShelf();
  renderLang();
  $('libSearch').value = '';
  library.classList.remove('finding');
  $('libNone').hidden = true;
  renderLibrary();
  library.hidden = false;
  fromLibrary = true;
  // 방금 읽던 책이 보이게
  requestAnimationFrame(() => {
    if (src) { measureLibTop(); $(`libShelf${sources().indexOf(src)}`)?.scrollIntoView(); return; }
    library.scrollTop = 0;
    const cur = library.querySelector('.spine[aria-current="true"]');
    if (cur) {
      cur.closest('.lib-books')?.classList.remove('collapsed');
      const more = cur.closest('.lib-shelf')?.querySelector('.lib-more');
      if (more) { more.textContent = t('libLess'); more.setAttribute('aria-expanded', 'true'); }
      cur.scrollIntoView({ block: 'center' });
    }
  });
}
function hideLibrary() {
  library.hidden = true;
}
// 꺼낸 책 크기와 위치
function bookSize() {
  const w = Math.round(Math.min(300, window.innerWidth * 0.62, (window.innerHeight - 260) / 1.36));
  return { w: Math.max(150, w), h: Math.round(Math.max(150, w) * 1.36) };
}
const END_TILT = -12; // 꺼낸 책을 살짝 돌려 종이 옆면이 보이게
const tf = (x, y, s, ry) => `translate(${x}px, ${y}px) scale(${s}) rotateY(${ry}deg)`;
function spineTransform(spine, w, h, d) {
  const r = spine.getBoundingClientRect();
  const s = r.height / h;
  return { start: tf(r.left + r.width / 2 - w / 2, r.top + r.height / 2 - h / 2, s, 90), s, cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
}
// 꺼낸 책 앞표지 그림: 모래그림이 있으면 대표 장면(연재는 고른 화), 없으면 배경 그림 위에 인물
function bookArt(s) {
  const box = pullBook.querySelector('.pb-scene');
  const sandy = sandThumb(s);
  box.classList.toggle('sandy', !!sandy);
  box.style.setProperty('--art', `url("${sandy || artOf(s.scene, s.id)}")`);
  box.replaceChildren(...(sandy ? [] : (s.scene?.items || [s.emoji || '📖']).slice(0, 4).map((e) => { const sp = document.createElement('span'); sp.append(emojiImg(e)); return sp; })));
}
function pullOut(x, spine) {
  if (pulled) return;
  const first = x.group ? x.eps[0] : x;
  const { w, h } = bookSize();
  // 책등 두께가 화면의 책등 폭과 같아 보이도록 깊이를 정함
  const r = spine.getBoundingClientRect();
  const d = Math.max(16, (r.width * h) / r.height);
  stage.style.setProperty('--w', `${w}px`);
  stage.style.setProperty('--h', `${h}px`);
  pullBook.style.setProperty('--d', `${d}px`);
  pullBook.style.setProperty('--bc', spine.style.getPropertyValue('--bc'));
  pullBook.querySelector('.pb-title').textContent = bookTitle(x);
  pullBook.querySelector('.pb-src').textContent = srcLabel(first.source);
  pullBook.querySelector('.pb-spine').replaceChildren(...[...spine.childNodes].map((n) => n.cloneNode(true)));
  pullBook.querySelector('.pb-spine').className = `pb-face pb-spine ${spine.className.replace(/\bout\b/, '')}`;
  pullBook.querySelector('.pb-spine').style.cssText = spine.style.cssText;
  // 정보: 제목, 모음·길이, 연재면 화 고르기
  const lastId = loadLast()?.id;
  const eps = x.group ? x.eps : [x];
  let pick = eps.find((e) => e.id === story?.id) || eps.find((e) => e.id === lastId) || eps[0];
  bookArt(pick);
  $('libInfoTitle').textContent = bookTitle(x);
  const mins = eps.reduce((a, e) => a + minutesOf(e), 0);
  $('libInfoMeta').textContent = [srcLabel(first.source), authorOf(first), x.group ? t('episodes', eps.length) : '', t('minutes', mins)].filter(Boolean).join(' · ');
  const epBox = $('libEps');
  epBox.replaceChildren();
  if (x.group) {
    const mark = () => { for (const b of epBox.children) b.setAttribute('aria-pressed', String(b.dataset.id === pick.id)); };
    epBox.append(...eps.map((e) => {
      const b = document.createElement('button');
      b.dataset.id = e.id;
      b.textContent = t('epLabel', e.ep);
      b.onclick = () => { pick = e; pulled.pick = e; mark(); bookArt(e); renderFav(); };
      return b;
    }));
    mark();
  }
  pulled = { x, spine, d, pick };
  renderFav();
  stage.hidden = false;
  stage.classList.remove('shown');
  // 자리(slot)를 잡은 뒤 그 위치로 날아감
  const slot = $('libSlot').getBoundingClientRect();
  const end = tf(slot.left, slot.top, 1, END_TILT);
  const st = spineTransform(spine, w, h, d);
  spine.classList.add('out');
  if (reduceMotion()) {
    pullBook.style.transform = end;
    stage.classList.add('shown');
  } else {
    const mid = tf(st.cx - w / 2, st.cy - h / 2 + 18, st.s * 1.25, 90);
    pullBook.style.transform = end;
    pullBook.animate([{ transform: st.start }, { transform: mid, offset: 0.3 }, { transform: end }],
      { duration: 850, easing: 'cubic-bezier(.3,.7,.3,1)' }).finished
      .then(() => stage.classList.add('shown'), () => stage.classList.add('shown'));
  }
  $('libRead').focus({ preventScroll: true });
}
async function putBack() {
  if (!pulled) return;
  const { spine } = pulled;
  const { w, h } = bookSize();
  stage.classList.remove('shown');
  if (!reduceMotion() && spine.isConnected) {
    const st = spineTransform(spine, w, h, pulled.d);
    const now = pullBook.style.transform;
    await pullBook.animate([{ transform: now }, { transform: st.start }],
      { duration: 600, easing: 'cubic-bezier(.5,0,.6,1)' }).finished.catch(() => {});
  }
  spine.classList.remove('out');
  stage.hidden = true;
  pulled = null;
  spine.focus({ preventScroll: true });
}
async function readPulled() {
  if (!pulled) return;
  const e = pulled.pick || (pulled.x.group ? pulled.x.eps[0] : pulled.x);
  srcFilter = e.source;
  try { localStorage.setItem(FILTER_KEY, e.source); } catch (_) { /* ignore */ }
  ensureCtx();
  if (!(await selectStory(e.id, -1, { anim: false }))) return;
  const done = () => {
    pulled?.spine.classList.remove('out');
    pulled = null;
    stage.hidden = true;
    stage.classList.remove('shown');
    hideLibrary();
    cover.hidden = true;
  };
  if (reduceMotion()) { done(); return; }
  // 앞표지가 펼쳐지듯 커지며 사라짐
  const now = pullBook.style.transform;
  pullBook.animate([{ transform: now, opacity: 1 }, { transform: `${now} scale(1.6)`, opacity: 0 }],
    { duration: 450, easing: 'ease-in' }).finished.then(done, done);
}
$('libRead').onclick = readPulled;
$('libPutBack').onclick = putBack;
$('libClose').onclick = putBack;
stage.addEventListener('click', (e) => { if (e.target === stage || e.target.classList.contains('lib-stage-inner')) putBack(); });
$('libHome').onclick = () => { fromLibrary = false; hideLibrary(); showCover(); };
document.addEventListener('keydown', (e) => {
  if (library.hidden) return;
  if (e.code === 'Escape') { e.preventDefault(); if (pulled) putBack(); else $('libHome').click(); }
});
window.addEventListener('resize', () => {
  if (pulled) putBack();
  if (!library.hidden) measureLibTop();
});
// 준비된 뒤에 합성이 실패하면 진행 막대 자리에 오류를 보여 주고, 6초 뒤 막대로 돌아옴
function engineTrouble(e) {
  document.body.classList.remove('engine-ready');
  el.engine.textContent = t('synthFail', e.message);
  setTimeout(() => { if (premade || engineState === 'ready') renderEngine(); }, 6000);
}
// 한국어 ↔ 영문(학습용) 모드 바꾸기: 상단과 표지의 버튼
function renderEngine() {
  document.body.classList.toggle('engine-ready', premade || engineState === 'ready');
  if (premade && (engineState === 'idle' || engineState === 'fail')) el.engine.textContent = t('readyPre');
  else if (engineState === 'ready') el.engine.textContent = t('ready', tts.backend, tts.source);
  else if (engineState === 'fail') el.engine.textContent = /모델을 찾지 못했어요/.test(engineErr) ? t('loadFail') : t('loadFailMsg', engineErr);
  else el.engine.textContent = !statusMsg ? t('loading') : isEn() ? enStatus(statusMsg) : statusMsg;
}
function renderLang() {
  document.documentElement.lang = lang;
  applyUI();
  renderEngine();
  for (const b of document.querySelectorAll('[data-setlang]')) b.setAttribute('aria-pressed', String(b.dataset.setlang === lang));
  el.openEditor.hidden = isEn(); // 내 이야기는 한국어 모드에서만
  const hasEn = HAS_EN; // 영어 원고가 없으면 버튼을 숨김
  $('setLangRow').hidden = !hasEn;
  $('coverLang').hidden = !hasEn;
  $('libLang').hidden = !hasEn;
  // 어린이/청소년 고르기: 청소년 영어 원고가 없으면 영문 모드에서는 숨김
  for (const box of document.querySelectorAll('.age-tabs:not(.lang-tabs)')) {
    box.hidden = isEn() && !HAS_TEEN_EN;
    for (const b of box.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.dataset.age === age));
  }
}
function setLang(l) {
  if (l === lang) return;
  lang = l;
  try { localStorage.setItem(LANG_KEY, l); } catch (_) { /* ignore */ }
  switchShelf();
}
function setAge(a) {
  if (a === age) return;
  age = a;
  try { localStorage.setItem(AGE_KEY, a); } catch (_) { /* ignore */ }
  switchShelf();
}
// 언어·독자가 바뀌면 책장(이야기 목록)을 통째로 바꿈
function switchShelf() {
  pause();
  stories = storiesFor(lang);
  book = loadLists();
  playlist = curList().ids;
  plPos = -1;
  plList = '';
  done = loadIds(DONE_KEY);
  fav = loadIds(FAV_KEY);
  recent = loadIds(RECENT_KEY);
  renderLang();
  story = null;
  selectStory((loadLast() || { id: stories[0].id }).id, -1, { anim: false });
  renderCover();
  if (!library.hidden) { renderLibrary(); filterLibrary(); }
  renderPlaylist();
}
for (const b of document.querySelectorAll('[data-setlang]')) b.onclick = () => setLang(b.dataset.setlang);
$('coverLang').onclick = () => setLang(isEn() ? 'ko' : 'en');
$('libLang').onclick = () => setLang(isEn() ? 'ko' : 'en');
for (const b of document.querySelectorAll('.age-tabs [data-age]')) b.onclick = () => setAge(b.dataset.age);
renderLang();
$('homeBtn').onclick = () => (fromLibrary ? showLibrary() : showCover());
$('homeTitle').onclick = () => { fromLibrary = false; showCover(); };
$('homeTitle').onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fromLibrary = false; showCover(); } };
// 엔진 상태를 표지와 설정 창에도 보여 줌
new MutationObserver(() => { $('coverEngine').textContent = $('setEngine').textContent = el.engine.textContent; })
  .observe(el.engine, { childList: true, characterData: true, subtree: true });

/* ---------- 시작 ---------- */
showCover();
// 상태 문구: 받는 중 진행률은 조각마다 오므로 0.25초에 한 번만 화면에 반영(버벅임 방지)
let statusTimer = 0;
let lastStep = '';
// 음성 엔진이 보내는 진행 문구(한국어)를 영문 모드에서는 영어로
function enStatus(m) {
  const n = m.match(/\((\d)\/4/)?.[1];
  const size = m.match(/[\d.]+ \/ [\d.]+ MB|[\d.]+ MB/)?.[0] || '';
  if (/내려받는/.test(m)) return `Downloading the voice (${n}/4) ${size}`.trim();
  if (n) return `Getting the voice ready (${n}/4)`;
  return t('loading');
}
function setStatus(msg) {
  statusMsg = msg;
  const step = msg.replace(/[\d.]+ ?\/? ?[\d.]* ?MB/g, '').trim();
  if (step !== lastStep) { lastStep = step; note('▶', [step]); }
  if (statusTimer) return;
  statusTimer = setTimeout(() => { statusTimer = 0; renderEngine(); }, 250);
}
// 음성 엔진은 필요할 때 한 번만 준비함(모델이 커서). 실패하면 다음에 필요할 때 다시 시도
let engineLoading = null;
function needEngine() {
  engineLoading ??= (async () => {
    engineState = 'loading';
    el.engine.classList.remove('has-detail');
    renderEngine();
    try {
      await tts.load(setStatus);
      if (story) await tts.style(castOf(seq[0].who).voice);
    } catch (e) {
      console.error(e);
      clearTimeout(statusTimer); statusTimer = 0;
      engineState = 'fail';
      engineErr = e.message;
      engineLoading = null;
      renderEngine();
      el.engine.title = e.message;
      el.engine.classList.add('has-detail');
      throw e;
    }
    clearTimeout(statusTimer); statusTimer = 0;
    engineState = 'ready';
    note('▶', [`${t('ready', tts.backend, tts.source)}${tts.inWorker ? ' · 워커' : ' · 화면 스레드'}`]);
    // WebGPU가 없어 CPU(WASM)로 도는 기기는 합성이 느리므로 품질 기본값을 '빠르게'로
    if (tts.backend === 'WASM') el.steps.value = '5';
    setReady();
  })();
  return engineLoading;
}
// 들을 수 있는지가 바뀌면 단추와 안내 문구를 맞춤
function setReady() {
  const was = ready;
  ready = premade || engineState === 'ready';
  renderEngine();
  if (ready !== was && story) renderCast();
  renderPlaylist();
  renderPlayState();
  if (!playing) el.hint.textContent = ready ? t('tapHint') : t('readFirst');
}
selectStory((loadLast() || { id: stories[0].id }).id, -1, { anim: false });
// 오류 문구를 누르면 자세한 원인을 보여 줌(휴대폰에서는 툴팁·콘솔을 볼 수 없으므로)
// 로딩 중이든 실패 후든 누르면: 지금 상태 + 단계별 기록 + 기기 정보
const showEngineDetail = () => {
  const mem = navigator.deviceMemory ? ` · 메모리 ${navigator.deviceMemory}GB` : '';
  alert(`${el.engine.textContent}\n\n${diag.slice(-25).join('\n')}\n\nWebGPU: ${'gpu' in navigator ? '있음' : '없음'}${mem}\n${navigator.userAgent}`);
};
el.engine.addEventListener('click', showEngineDetail);
$('coverEngine').addEventListener('click', showEngineDetail);
$('setEngine').addEventListener('click', showEngineDetail);
