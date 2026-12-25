// 배경음악: 음원 파일 없이 Web Audio로 직접 연주함(받는 용량 없음).
// 배경(scene.bg) 8가지마다 8마디짜리 짧은 곡을 3곡씩 새로 지어 넣었음.
// 들을 때 그 배경의 곡 가운데 하나를 무작위로 고르고, 두 바퀴 돌면 다른 곡으로 넘어감.
// 모음(카테고리)마다 악기 묶음이 다름(SETS): 한국 전통은 가야금·거문고·장구로 우리 음계의 곡을, 동아시아는 고쟁으로 오음 음계의 곡을,
// 서양 옛이야기는 하프, 세계 이야기는 칼림바·기타, 근현대·지식은 피아노·기타로 그 묶음의 곡과 배경마다의 곡을 번갈아 연주함.
// 줄 소리는 Karplus-Strong(뜯은 줄의 떨림을 짧은 되돌림으로 계산)으로 만들어 음마다 한 번만 계산해 둠.
// 목소리가 나오는 동안에는 음악을 작게 줄이고(ducking), 문장 사이·생각할 시간에는 조금 키움.

const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
// 'C5', 'F#4', 'Bb5' → MIDI 번호
function midi(name) {
  const m = /^([A-G])([#b]?)(-?\d)$/.exec(name);
  return 12 * (Number(m[3]) + 1) + NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
}
const hz = (n) => 440 * 2 ** ((n - 69) / 12);
// 화음 이름 → 구성음(낮은 음역)
const CHORD = {
  C: ['C3', 'E3', 'G3'], F: ['F2', 'A2', 'C3'], G: ['G2', 'B2', 'D3'], Am: ['A2', 'C3', 'E3'], Em: ['E2', 'G2', 'B2'],
  D: ['D3', 'F#3', 'A3'], A: ['A2', 'C#3', 'E3'], E: ['E2', 'G#2', 'B2'], Bm: ['B2', 'D3', 'F#3'], 'F#m': ['F#2', 'A2', 'C#3'],
  Bb: ['Bb2', 'D3', 'F3'], Eb: ['Eb2', 'G2', 'Bb2'], Gm: ['G2', 'Bb2', 'D3'], Dm: ['D3', 'F3', 'A3'], Cm: ['C3', 'Eb3', 'G3'],
  Ab: ['Ab2', 'C3', 'Eb3'],
};
// 마디마다 '음:박' 목록. '-'는 쉼표
const bars = (list) => list.map((s) => s.trim().split(/\s+/).map((x) => { const [n, d] = x.split(':'); return [n, Number(d)]; }));
const song = (chords, mel, bpm) => ({ chords: chords.split(' '), mel: bars(mel), bpm });

// 배경마다: 빠르기, 한 마디 박 수, 악기 구성, 곡 3개(화음 진행 + 선율, 곡마다 빠르기를 조금 다르게 할 수 있음)
const MOODS = {
  // 들판: 밝은 오르골, 걷는 빠르기
  field: {
    bpm: 96, beats: 4, lead: 'box', bass: 'pluck',
    songs: [
      song('C G Am F C G Am F', ['E5:1 G5:1 C6:1 G5:1', 'D5:1 G5:1 B5:1.5 A5:0.5', 'C6:1 B5:0.5 A5:0.5 E5:2', 'F5:1 A5:1 G5:2',
        'E5:0.5 F5:0.5 G5:1 E5:1 C5:1', 'D5:1 B4:1 D5:1 G5:1', 'A5:1.5 G5:0.5 E5:1 C5:1', 'A5:1 G5:1 F5:0.5 E5:0.5 D5:1']),
      song('F C Dm Bb F C Bb C', ['C5:1 F5:1 A5:1 F5:1', 'G5:1.5 E5:0.5 C5:2', 'D5:1 F5:1 A5:1 D6:1', 'C6:1 Bb5:1 A5:1 G5:1',
        'A5:1 G5:0.5 F5:0.5 C5:2', 'E5:1 G5:1 C6:1 Bb5:1', 'A5:1 F5:1 D5:1 F5:1', 'G5:2 E5:1 C5:1'], 100),
      song('G C G D Em C D G', ['D5:0.5 G5:0.5 B5:1 A5:1 G5:1', 'E5:1 G5:1 C6:2', 'B5:1 A5:0.5 G5:0.5 D5:2', 'F#5:1 A5:1 D5:2',
        'G5:1 B5:1 E6:1 D6:1', 'C6:1 B5:1 A5:1 G5:1', 'F#5:1 E5:1 D5:1 A5:1', 'G5:3 -:1'], 92),
    ],
  },
  // 숲: 부드러운 피리 소리, 오음 음계
  forest: {
    bpm: 84, beats: 4, lead: 'flute', bass: 'pluck', pad: true,
    songs: [
      song('G Em C D G Em C D', ['B4:1 D5:1 E5:1 D5:1', 'B4:1 G4:1 A4:2', 'E5:1 G5:1 E5:1 D5:1', 'A4:1 B4:0.5 A4:0.5 D5:2',
        'G5:1 E5:1 D5:1 B4:1', 'E5:1 D5:1 B4:2', 'A4:1 B4:1 D5:1 E5:1', 'D5:1 A4:1 B4:2']),
      song('D Bm G A D Bm G A', ['A4:1.5 B4:0.5 D5:2', 'F#5:1 E5:1 D5:1 B4:1', 'D5:1 E5:1 B4:2', 'A4:2 E5:2',
        'F#5:1.5 A5:0.5 F#5:1 E5:1', 'D5:1 B4:1 D5:2', 'E5:1 D5:1 B4:1 A4:1', 'E5:3 -:1'], 80),
      song('Am G F G Am Em F G', ['E5:1 A5:1 G5:1 E5:1', 'D5:2 B4:1 D5:1', 'C5:1 A4:1 C5:2', 'D5:1 E5:1 G5:2',
        'A5:1 G5:1 E5:1 D5:1', 'E5:1.5 D5:0.5 B4:2', 'C5:1 D5:1 E5:1 A5:1', 'G5:2 D5:1 B4:1'], 76),
    ],
  },
  // 하늘: 높은 종소리를 띄엄띄엄, 넓은 화음
  sky: {
    bpm: 70, beats: 4, lead: 'bell', pad: true,
    songs: [
      song('F Am Bb C F Am Bb C', ['C6:2 A5:2', 'E5:2 -:1 C6:1', 'D6:2 F5:2', 'G5:3 -:1', 'A5:1 C6:1 F6:2', 'E6:2 C6:2', 'D6:1 C6:1 Bb5:1 A5:1', 'G5:3 -:1']),
      song('C Am F G C Em F G', ['G5:2 E6:2', 'C6:3 -:1', 'A5:2 C6:1 F6:1', 'D6:3 -:1', 'E6:1 D6:1 C6:2', 'B5:2 G5:2', 'A5:1 C6:1 E6:1 D6:1', 'B5:3 -:1'], 66),
      song('Eb Cm Ab Bb Eb Gm Ab Bb', ['Bb5:2 G5:2', 'C6:2 Eb6:2', 'Eb6:3 C6:1', 'D6:2 Bb5:2', 'G5:1 Bb5:1 Eb6:2', 'D6:2 Bb5:2', 'C6:1 Eb6:1 Ab5:1 C6:1', 'Bb5:3 -:1'], 72),
    ],
  },
  // 물가: 흐르는 듯한 8분의 6박자, 낮은 펼침화음
  river: {
    bpm: 150, beats: 6, lead: 'box', arp: true,
    songs: [
      song('D A Bm G D A G A', ['F#5:2 E5:1 D5:2 A4:1', 'C#5:2 E5:1 A5:3', 'B5:2 A5:1 F#5:2 D5:1', 'D5:2 E5:1 B4:3',
        'A5:2 F#5:1 D5:2 F#5:1', 'E5:2 C#5:1 A4:3', 'B4:2 D5:1 G5:2 F#5:1', 'E5:3 -:3']),
      song('G D Em C G D C D', ['B4:2 D5:1 G5:2 D5:1', 'F#5:2 E5:1 D5:3', 'E5:2 G5:1 B5:2 G5:1', 'A5:2 G5:1 E5:3',
        'D5:2 G5:1 B5:2 A5:1', 'A5:2 F#5:1 D5:3', 'E5:2 G5:1 C6:2 B5:1', 'A5:3 -:3'], 144),
      song('C Am Dm G C Am F G', ['E5:2 D5:1 C5:2 E5:1', 'A5:3 E5:3', 'F5:2 E5:1 D5:2 A4:1', 'B4:3 D5:3',
        'G5:2 E5:1 C5:2 G5:1', 'A5:2 C6:1 A5:2 E5:1', 'F5:2 A5:1 C6:2 A5:1', 'G5:3 -:3'], 138),
    ],
  },
  // 집 안: 아늑한 4분의 3박자 오르골
  house: {
    bpm: 92, beats: 3, lead: 'box', bass: 'waltz',
    songs: [
      song('A D E A F#m D E A', ['C#5:1 E5:1 A5:1', 'F#5:2 E5:1', 'D5:1 B4:1 E5:1', 'C#5:3', 'A5:1 F#5:1 C#5:1', 'D5:1 F#5:1 A5:1', 'G#5:1 F#5:1 E5:1', 'A4:2 -:1']),
      song('D G A D Bm G A D', ['A4:1 D5:1 F#5:1', 'G5:2 B4:1', 'C#5:1 E5:1 A5:1', 'F#5:3', 'D5:1 F#5:1 B5:1', 'B5:1 A5:1 G5:1', 'E5:1.5 D5:0.5 C#5:1', 'D5:2 -:1'], 88),
      song('G Em C D G Em Am D', ['D5:1 B4:1 G4:1', 'G5:1.5 E5:0.5 B4:1', 'C5:1 E5:1 G5:1', 'F#5:2 D5:1', 'B5:1 G5:1 D5:1', 'E5:1 G5:1 B5:1', 'C6:1 A5:1 E5:1', 'D5:1 F#5:1 A5:1'], 96),
    ],
  },
  // 마을: 통통 튀는 민요풍
  village: {
    bpm: 104, beats: 4, lead: 'pluck', bass: 'bounce',
    songs: [
      song('C F G C Am F G C', ['G4:0.5 A4:0.5 C5:1 C5:0.5 D5:0.5 E5:1', 'A5:1 G5:1 E5:1 C5:1', 'D5:0.5 E5:0.5 G5:1 D5:1 B4:1', 'C5:2 -:1 G4:1',
        'A4:0.5 C5:0.5 E5:1 A5:1 G5:1', 'A5:1 F5:1 E5:1 C5:1', 'D5:1 G5:1 B4:0.5 D5:0.5 G4:1', 'C5:3 -:1']),
      song('G C D G Em C D G', ['D5:0.5 D5:0.5 B4:1 D5:1 G5:1', 'E5:1 G5:0.5 E5:0.5 C5:2', 'D5:0.5 E5:0.5 F#5:1 A5:1 F#5:1', 'G5:2 -:1 D5:1',
        'E5:0.5 G5:0.5 B5:1 G5:1 E5:1', 'C5:1 E5:1 G5:1 E5:1', 'D5:1 A5:1 F#5:0.5 E5:0.5 D5:1', 'G5:3 -:1'], 100),
      song('F Bb C F Dm Bb C F', ['C5:1 F5:0.5 G5:0.5 A5:1 F5:1', 'D6:1 C6:1 Bb5:1 F5:1', 'G5:0.5 A5:0.5 G5:0.5 E5:0.5 C5:2', 'F5:2 -:1 C5:1',
        'D5:0.5 F5:0.5 A5:1 D6:1 A5:1', 'Bb5:1 F5:1 D5:1 F5:1', 'E5:1 G5:1 C6:0.5 Bb5:0.5 G5:1', 'F5:3 -:1'], 108),
    ],
  },
  // 궁궐: 우아한 미뉴에트
  palace: {
    bpm: 100, beats: 3, lead: 'harp', bass: 'waltz', pad: true,
    songs: [
      song('Bb Eb F Bb Gm Eb F Bb', ['D5:1 F5:1 Bb5:1', 'G5:1.5 F5:0.5 Eb5:1', 'C5:1 F5:1 A5:1', 'Bb5:2 F5:1', 'G5:1 Bb5:1 D5:1', 'C6:1 Bb5:0.5 G5:0.5 Eb5:1', 'F5:1 Eb5:0.5 D5:0.5 C5:1', 'Bb4:2 -:1']),
      song('D G A D Bm Em A D', ['F#5:1 A5:1 D6:1', 'B5:1.5 A5:0.5 G5:1', 'E5:1 A5:1 C#6:1', 'D6:2 A5:1', 'B5:1 F#5:1 D5:1', 'E5:1 G5:1 B5:1', 'A5:1 G5:0.5 F#5:0.5 E5:1', 'D5:2 -:1'], 96),
      song('F C Dm Bb F C Bb C', ['A5:1 C6:1 F5:1', 'E5:1 G5:1 C6:1', 'D6:1 A5:1 F5:1', 'Bb5:1.5 A5:0.5 G5:1', 'F5:1 A5:1 C6:1', 'C6:1 Bb5:0.5 A5:0.5 G5:1', 'F5:1 D5:1 Bb5:1', 'G5:2 -:1'], 104),
    ],
  },
  // 밤: 느린 자장가
  night: {
    bpm: 66, beats: 3, lead: 'box', pad: true, soft: true,
    songs: [
      song('F Bb C F Dm Bb C F', ['A4:1.5 C5:0.5 A4:1', 'D5:2 Bb4:1', 'C5:1.5 Bb4:0.5 G4:1', 'A4:3', 'F5:1.5 E5:0.5 D5:1', 'F5:2 D5:1', 'G4:1 C5:1 E5:1', 'A4:1 F4:2']),
      song('C F G C Am F G C', ['E5:1.5 D5:0.5 C5:1', 'A4:2 C5:1', 'B4:1 D5:1 G4:1', 'C5:3', 'E5:1.5 G5:0.5 E5:1', 'F5:2 A4:1', 'G4:1 B4:1 D5:1', 'C5:2 -:1'], 63),
      song('G Em C D G C D G', ['B4:2 D5:1', 'E5:1.5 D5:0.5 B4:1', 'G4:1 C5:1 E5:1', 'D5:3', 'G5:1.5 F#5:0.5 D5:1', 'E5:2 C5:1', 'A4:1 D5:1 F#5:1', 'B4:1 G4:2'], 60),
    ],
  },
};

const VOL = 0.045; // 문장 사이 음량(목소리 1 기준)
const DUCK = 0.021; // 목소리가 나오는 동안(문장 사이보다 약 7dB 작게)
// 배경마다 악기 수가 달라 크기가 다름 → 비슷한 크기로 맞춤
const TRIM = { field: 0.92, forest: 0.76, sky: 1.05, river: 0.95, house: 0.98, village: 1.42, palace: 1.18, night: 1.42 };
const AHEAD = 2.5; // 몇 초 앞까지 미리 예약할지(화면이 꺼져 타이머가 느려져도 끊기지 않게)
const LOOPS = 2; // 한 곡을 몇 바퀴 돌고 다른 곡으로 넘어갈지

// 낮은 줄이 한 마디를 채우는 꼴: beats 한 마디 박 수(8분음표), hits [때, 첫 음에서 반음 몇 개 위('t'는 옥타브 위 3음), 세기]
const PAT = {
  trad: { beats: 12, hits: [[0, 0, 0.9], [6, 7, 0.55], [9, 12, 0.45]] },
  tradCalm: { beats: 12, hits: [[0, 0, 0.9], [6, 7, 0.55]] },
  jig: { beats: 12, hits: [[0, 0, 0.85], [3, 12, 0.36], [3, 't', 0.3], [6, 7, 0.6], [9, 12, 0.36], [9, 't', 0.3]] }, // 8분의 6박자 춤곡
  harp: { beats: 12, hits: [[0, 0, 0.8], [2, 7, 0.36], [3, 12, 0.42], [6, 't', 0.42], [8, 12, 0.32], [9, 7, 0.36]] }, // 펼침화음
  waltz: { beats: 12, hits: [[0, 0, 0.8], [2, 12, 0.32], [2, 't', 0.28], [4, 12, 0.28], [4, 't', 0.24], [6, 7, 0.6], [8, 12, 0.32], [8, 't', 0.28], [10, 12, 0.28], [10, 't', 0.24]] }, // 쿵짝짝 두 번
  round: { beats: 12, hits: [[0, 0, 0.8], [3, 7, 0.45], [6, 12, 0.5], [8, 7, 0.36], [10, 12, 0.4]] },
  sway: { beats: 12, hits: [[0, 0, 0.8], [3, 7, 0.42], [6, 12, 0.42], [9, 7, 0.36]] },
  hop: { beats: 8, hits: [[0, 0, 0.8], [3, 7, 0.5], [6, 12, 0.45]] }, // 3+3+2
  drift: { beats: 8, hits: [[0, 0, 0.8], [2, 7, 0.4], [4, 12, 0.42], [6, 7, 0.36]] },
  ballad: { beats: 8, hits: [[0, 0, 0.7], [1, 7, 0.32], [2, 12, 0.36], [3, 't', 0.36], [4, 7, 0.38], [5, 12, 0.32], [6, 't', 0.34], [7, 12, 0.28]] },
  stride: { beats: 8, hits: [[0, 0, 0.7], [2, 12, 0.32], [2, 't', 0.3], [4, 7, 0.5], [6, 12, 0.32], [6, 't', 0.3]] },
};
// 악기 묶음마다 따로 지은 곡. low: 마디마다 낮은 줄의 첫 음(뒤에 m은 단화음), calm: 잔잔한 곡, pat: 낮은 줄 꼴, vol: 곡마다 음량 맞춤
const own = (low, mel, bpm, calm, pat = calm ? 'tradCalm' : 'trad', vol = 1) => ({ low: low.split(' '), mel: bars(mel), bpm, calm, pat, vol });
const TRAD = {
  kr: [
    // 평조(솔라도레미), 굿거리
    own('G2 C3 A2 G2 D3 C3 G2 G2', ['D4:3 G4:3 A4:2 C5:1 A4:3', 'G4:3 E4:2 D4:1 E4:3 G4:3', 'A4:3 C5:3 D5:2 E5:1 D5:3', 'C5:2 A4:1 G4:3 A4:6',
      'D5:3 E5:2 D5:1 C5:3 A4:3', 'C5:2 D5:1 C5:2 A4:1 G4:3 E4:3', 'G4:3 A4:2 C5:1 A4:2 G4:1 E4:3', 'D4:3 E4:2 G4:1 G4:6'], 176, false),
    // 계면조(라도레미솔), 느리게
    own('A2 A2 G2 D3 E3 C3 D3 A2', ['A4:4 C5:2 D5:6', 'E5:3 D5:3 C5:2 A4:4', 'G4:3 A4:3 C5:6', 'D5:2 C5:1 A4:3 G4:2 A4:4',
      'E5:4 G5:2 E5:3 D5:3', 'C5:3 D5:3 E5:2 D5:4', 'D5:2 C5:1 A4:3 C5:3 A4:3', 'G4:3 E4:3 A4:6'], 128, true),
    // 평조, 자진모리(잔칫날처럼)
    own('D3 D3 G2 A2 D3 B2 A2 D3', ['A4:2 B4:1 D5:3 B4:2 A4:1 F#4:3', 'E4:2 F#4:1 A4:3 A4:6', 'B4:2 D5:1 E5:3 D5:2 B4:1 A4:3', 'B4:2 A4:1 F#4:3 E4:6',
      'D5:2 E5:1 F#5:3 E5:2 D5:1 B4:3', 'A4:2 B4:1 D5:2 B4:1 A4:3 F#4:3', 'E4:2 F#4:1 A4:2 B4:1 A4:3 F#4:3', 'E4:2 F#4:1 D4:3 D4:6'], 216, false),
    // 계면조, 달밤처럼 띄엄띄엄
    own('E2 G2 A2 E2 D3 A2 B2 E2', ['E4:6 G4:3 A4:3', 'B4:6 A4:6', 'D5:3 B4:3 A4:6', 'G4:3 A4:3 E4:6', 'A4:4 B4:2 D5:6', 'E5:6 D5:3 B4:3', 'A4:3 G4:3 A4:3 B4:3', 'G4:3 D4:3 E4:6'], 118, true),
    // 계면조(라도레파솔), 중모리처럼 느긋하게
    own('D3 D3 G2 D3 F2 C3 G2 D3', ['A4:3 D5:3 C5:2 A4:4', 'G4:2 A4:1 F4:3 D4:6', 'G4:3 A4:2 G4:1 C5:3 D5:3', 'A4:4 G4:2 A4:6',
      'C5:3 D5:3 F5:2 D5:4', 'C5:2 D5:1 C5:3 A4:2 G4:4', 'G4:3 F4:2 G4:1 A4:3 C5:3', 'A4:2 G4:1 F4:3 D4:6'], 134, true),
    // 평조(레미솔라시), 굿거리 어깨춤
    own('G2 D3 E2 G2 D3 A2 E2 G2', ['G4:3 B4:2 A4:1 G4:3 E4:3', 'D4:2 E4:1 G4:3 A4:6', 'B4:3 D5:2 B4:1 A4:3 B4:3', 'G4:2 A4:1 B4:2 A4:1 G4:6',
      'D5:3 E5:2 D5:1 B4:3 D5:3', 'E5:2 D5:1 B4:3 A4:6', 'B4:2 A4:1 G4:3 E4:2 G4:1 A4:3', 'G4:3 E4:2 D4:1 G4:6'], 184, false),
    // 계면조(미솔라시레), 자진모리로 메기고 받기
    own('E2 G2 E2 E2 A2 G2 D3 E2', ['E4:2 E4:1 G4:2 A4:1 B4:3 A4:3', 'B4:2 D5:1 B4:2 A4:1 G4:3 A4:3', 'B4:3 B4:2 A4:1 G4:2 A4:1 E4:3', 'G4:2 A4:1 G4:2 E4:1 E4:6',
      'E5:2 D5:1 E5:3 D5:2 B4:1 A4:3', 'B4:2 D5:1 E5:2 D5:1 B4:6', 'A4:2 B4:1 A4:2 G4:1 A4:3 B4:3', 'G4:2 A4:1 G4:2 E4:1 E4:6'], 220, false, 'trad', 0.88),
    // 평조(도레파솔라), 봄 마루처럼 한가롭게
    own('F2 C3 D3 C3 F2 D3 C3 F2', ['F4:6 G4:3 A4:3', 'C5:6 A4:6', 'D5:4 C5:2 A4:3 G4:3', 'A4:3 F4:3 G4:6',
      'A4:3 C5:3 D5:6', 'F5:6 D5:3 C5:3', 'A4:4 G4:2 F4:3 G4:3', 'F4:3 D4:3 F4:6'], 124, true, 'tradCalm', 1.12),
    // 계면조(솔시♭도레파), 굿거리
    own('G2 Bb2 G2 F2 G2 C3 Bb2 G2', ['D5:3 C5:2 D5:1 Bb4:3 G4:3', 'Bb4:2 C5:1 D5:3 C5:6', 'D5:3 F5:2 D5:1 C5:3 Bb4:3', 'C5:2 Bb4:1 G4:3 F4:6',
      'G4:3 Bb4:2 C5:1 D5:3 F5:3', 'G5:2 F5:1 D5:3 C5:6', 'Bb4:3 C5:2 Bb4:1 G4:2 F4:1 G4:3', 'Bb4:2 G4:1 F4:3 G4:6'], 172, false),
    // 평조(미파♯라시도♯), 중모리 걸음
    own('A2 E2 A2 E2 A2 B2 E2 A2', ['E4:2 A4:4 B4:3 C#5:3', 'B4:3 A4:2 F#4:1 E4:6', 'A4:2 B4:1 C#5:3 E5:4 C#5:2', 'B4:6 C#5:3 B4:3',
      'E5:3 F#5:3 E5:2 C#5:4', 'B4:2 C#5:1 B4:3 A4:3 F#4:3', 'E4:3 F#4:3 A4:4 B4:2', 'C#5:2 B4:1 A4:3 A4:6'], 140, true),
  ],
  ea: [
    own('D3 A2 G2 A2 B2 G2 A2 D3', ['D5:3 E5:3 F#5:4 A5:2', 'E5:6 D5:3 B4:3', 'A4:3 B4:3 D5:6', 'E5:4 D5:2 B4:6', 'F#5:3 A5:3 B5:4 A5:2', 'F#5:3 E5:3 D5:6', 'B4:3 D5:3 E5:3 F#5:3', 'E5:3 B4:3 D5:6'], 156, false),
    own('A2 E3 D3 E3 A2 C3 D3 A2', ['A4:6 C5:3 D5:3', 'E5:9 D5:3', 'G5:3 E5:3 D5:6', 'C5:3 D5:3 E5:6', 'A5:4 G5:2 E5:6', 'D5:3 E5:3 C5:6', 'D5:3 C5:3 A4:3 G4:3', 'A4:12'], 126, true),
    own('G2 G2 C3 D3 E3 E3 D3 G2', ['G4:3 A4:3 B4:3 D5:3', 'E5:4 D5:2 B4:6', 'G5:3 E5:3 D5:3 E5:3', 'D5:3 B4:3 A4:6', 'B4:3 D5:3 E5:4 G5:2', 'E5:3 D5:3 B4:6', 'A4:3 B4:3 D5:3 B4:3', 'A4:3 E4:3 G4:6'], 168, false),
    // 물 위의 달: 파 오음, 느리게
    own('F2 D3 G2 F2 D3 C3 D3 F2', ['C5:6 D5:3 F5:3', 'A5:6 G5:3 F5:3', 'D5:4 F5:2 G5:6', 'F5:3 D5:3 C5:6',
      'A4:3 C5:3 D5:3 F5:3', 'G5:4 A5:2 C6:6', 'A5:3 G5:3 F5:3 D5:3', 'C5:3 G5:3 F5:6'], 120, true),
    // 장터 길: 도 오음, 가볍게
    own('C3 A2 C3 G2 A2 C3 A2 C3', ['C5:2 D5:1 E5:3 G5:2 E5:1 D5:3', 'E5:2 D5:1 C5:3 A4:6', 'G4:2 A4:1 C5:3 D5:2 E5:1 G5:3', 'E5:3 C5:3 D5:6',
      'A5:2 G5:1 E5:3 G5:2 E5:1 D5:3', 'E5:2 G5:1 A5:3 G5:6', 'E5:2 D5:1 C5:3 D5:2 C5:1 A4:3', 'G4:3 A4:3 C5:6'], 184, false),
    // 가을 강: 레 단조 오음
    own('D3 D3 F2 G2 F2 D3 C3 D3', ['D5:3 A5:5 G5:4', 'F5:3 G5:3 D5:6', 'C5:3 D5:3 F5:6', 'G5:4 F5:2 D5:3 C5:3',
      'A4:6 C5:3 D5:3', 'F5:3 G5:3 A5:6', 'C6:4 A5:2 G5:3 F5:3', 'G5:3 F5:3 D5:6'], 132, true),
    // 말 달리는 들: 라 오음, 빠르게
    own('A2 F#2 A2 E2 F#2 E2 B2 A2', ['E5:3 C#5:2 B4:1 A4:3 B4:3', 'C#5:3 E5:3 F#5:6', 'A5:3 F#5:2 E5:1 C#5:3 E5:3', 'B4:3 C#5:3 B4:6',
      'F#5:3 A5:3 F#5:2 E5:1 C#5:3', 'E5:3 F#5:2 E5:1 B4:6', 'F#4:3 A4:3 B4:3 E5:3', 'C#5:3 B4:3 A4:6'], 196, false),
    // 안개 낀 산: 미♭ 오음, 아주 느리게
    own('Eb3 C3 Eb3 C3 Bb2 C3 Bb2 Eb3', ['G5:6 F5:3 Eb5:3', 'C5:4 Eb5:2 F5:6', 'Bb5:6 G5:3 F5:3', 'Eb5:3 F5:3 C5:6',
      'Bb4:3 C5:3 Eb5:6', 'G5:4 F5:2 Eb5:3 C5:3', 'F5:3 G5:3 Bb5:3 C6:3', 'Bb5:3 G5:3 Eb5:6'], 116, true),
  ],
  west: [
    // 레 도리안, 8분의 6박자 춤곡
    own('D3m C3 D3m D3m F2 G2 C3 D3m', ['A4:2 D5:1 D5:1 E5:1 F5:1 E5:2 D5:1 A4:3', 'G4:1 A4:1 C5:1 E5:2 C5:1 D5:2 C5:1 A4:3', 'A4:2 D5:1 D5:1 E5:1 F5:1 G5:2 E5:1 D5:3', 'F5:1 E5:1 D5:1 C5:2 E5:1 D5:6',
      'A5:2 F5:1 D5:2 F5:1 G5:2 E5:1 C5:3', 'B4:2 D5:1 G5:2 F5:1 E5:2 D5:1 B4:3', 'C5:1 D5:1 E5:1 G5:2 E5:1 F5:2 D5:1 E5:3', 'D5:2 C5:1 A4:2 C5:1 D5:6'], 226, false, 'jig', 0.88),
    // 솔 믹솔리디안, 8분의 6박자 춤곡
    own('G2 F2 G2 C3 G2 F2 C3 G2', ['G4:2 B4:1 D5:2 B4:1 G5:2 F5:1 D5:3', 'C5:2 A4:1 F5:2 E5:1 C5:3 A4:3', 'B4:2 D5:1 G5:2 D5:1 B4:1 C5:1 D5:1 G4:3', 'C5:2 E5:1 D5:2 C5:1 E5:6',
      'D5:2 D5:1 G5:2 A5:1 B5:2 A5:1 G5:3', 'F5:2 A5:1 G5:2 F5:1 E5:3 C5:3', 'E5:1 F5:1 G5:1 E5:2 C5:1 D5:2 C5:1 A4:3', 'B4:2 D5:1 A4:2 B4:1 G4:6'], 214, false, 'jig'),
    // 파 장조, 느린 왈츠
    own('F2 G2m C3 F2 D3m Bb2 C3 F2', ['C5:4 A4:2 F5:4 E5:2', 'D5:4 Bb4:2 G4:6', 'C5:2 D5:2 E5:2 G5:4 E5:2', 'F5:4 E5:2 C5:6',
      'A5:4 F5:2 D5:4 F5:2', 'Bb5:2 A5:2 G5:2 F5:4 D5:2', 'E5:2 G5:2 Bb5:2 A5:4 G5:2', 'A5:4 G5:2 F5:6'], 176, true, 'waltz'),
    // 레 장조, 무도회 왈츠
    own('D3 G2 A2 D3 B2m G2 A2 D3', ['D5:3 E5:1 F#5:2 A5:4 F#5:2', 'G5:3 F#5:1 E5:2 B4:6', 'C#5:3 D5:1 E5:2 G5:4 E5:2', 'F#5:3 E5:1 D5:2 A4:6',
      'B4:3 C#5:1 D5:2 F#5:4 D5:2', 'G5:2 A5:2 B5:2 D6:4 B5:2', 'A5:2 G5:2 E5:2 C#5:2 D5:2 E5:2', 'F#5:2 E5:2 D5:2 D5:6'], 244, false, 'waltz'),
    // 라 도리안, 옛 성의 저녁
    own('A2m G2 D3 A2m C3 G2 E2m A2m', ['E5:3 C5:2 B4:1 A4:6', 'B4:3 D5:2 E5:1 G5:6', 'F#5:3 E5:2 D5:1 A4:4 D5:2', 'C5:2 B4:1 G4:3 A4:6',
      'G5:3 E5:2 C5:1 E5:4 G5:2', 'D5:3 B4:2 G4:1 B4:6', 'G4:2 B4:1 E5:3 D5:2 B4:1 G4:3', 'C5:2 B4:1 A4:3 A4:6'], 146, true, 'harp'),
    // 미♭ 장조, 8분의 6박자 자장가
    own('Eb3 Ab2 Bb2 Eb3 C3m Ab2 Bb2 Eb3', ['Bb4:2 Eb5:1 G5:3 F5:2 Eb5:1 Bb4:3', 'C5:2 Eb5:1 Ab5:3 G5:6', 'F5:3 G5:2 F5:1 D5:3 Bb4:3', 'Eb5:2 F5:1 G5:3 Bb5:6',
      'C6:3 Bb5:2 G5:1 Eb5:3 G5:3', 'Ab5:3 G5:2 Eb5:1 C5:6', 'D5:2 Eb5:1 F5:3 Ab5:2 F5:1 D5:3', 'G5:2 F5:1 Eb5:3 Eb5:6'], 150, true, 'harp'),
  ],
  world: [
    // 도 오음, 두 박 무늬를 세 박 위에 얹음
    own('C3 C3 G2 D3 A2 C3 D3 C3', ['G4:2 C5:2 E5:2 D5:2 C5:2 A4:2', 'G4:2 A4:2 C5:2 A4:3 G4:3', 'G4:2 C5:2 E5:2 G5:2 E5:2 C5:2', 'D5:2 E5:1 D5:2 C5:1 A4:6',
      'A5:2 G5:2 E5:2 G5:2 E5:2 D5:2', 'C5:2 D5:2 E5:2 D5:3 G4:3', 'A4:2 C5:2 D5:2 E5:2 D5:2 C5:2', 'G4:2 A4:2 D5:2 C5:6'], 212, false, 'round'),
    // 라 단조 6음, 3+3+2로 통통
    own('A2 G2 A2 G2 C3 G2 G2 A2', ['A4:1 C5:2 E5:1 D5:2 C5:2', 'B4:1 D5:2 G5:1 E5:4', 'A4:1 C5:2 E5:1 G5:2 E5:2', 'D5:1 E5:2 D5:1 B4:4',
      'C5:1 E5:2 G5:1 A5:2 G5:2', 'E5:1 G5:2 E5:1 D5:4', 'D5:1 E5:2 G5:1 E5:1 D5:1 B4:2', 'C5:1 B4:2 G4:1 A4:4'], 206, false, 'hop'),
    // 레미파라도 5음, 사막의 밤
    own('D3 A2 F2 A2 D3 F2 A2 D3', ['A4:2 D5:1 E5:1 F5:4', 'E5:2 C5:1 D5:1 A4:4', 'C5:2 F5:1 E5:1 D5:2 C5:2', 'E5:2 D5:1 C5:1 D5:4',
      'F5:2 A5:1 F5:1 E5:4', 'C5:2 E5:1 C5:1 D5:2 A4:2', 'A4:1 C5:1 D5:1 E5:1 F5:2 E5:2', 'D5:2 C5:1 A4:1 D5:4'], 138, true, 'drift'),
    // 미 단조 5음, 높은 산 마을
    own('E2 G2 D3 G2 G2 D3 A2 E2', ['B4:2 E5:1 E5:1 D5:1 E5:1 G5:2', 'E5:1 D5:1 B4:2 D5:4', 'A4:2 D5:1 D5:1 B4:1 D5:1 E5:2', 'D5:1 B4:1 A4:2 B4:4',
      'G5:2 A5:1 G5:1 E5:1 G5:1 D5:2', 'A5:2 G5:1 E5:1 D5:4', 'E5:1 D5:1 B4:2 A4:1 B4:1 D5:2', 'B4:1 A4:1 G4:2 E4:4'], 196, false, 'hop'),
    // 파 장조 6음, 섬의 물결
    own('F2 C3 D3 A2 D3 C3 G2 F2', ['A4:3 C5:1 F5:2 E5:3 C5:3', 'G4:3 C5:1 E5:2 D5:6', 'A4:3 D5:1 F5:2 E5:3 D5:3', 'C5:3 D5:1 C5:2 A4:6',
      'F5:3 G5:1 A5:2 G5:3 F5:3', 'E5:3 F5:1 E5:2 C5:6', 'D5:3 E5:1 F5:2 D5:3 G4:3', 'A4:3 G4:1 A4:2 F4:6'], 160, true, 'sway', 1.12),
  ],
  modern: [
    // 도 장조, 창가의 오후
    own('C3 G2 A2m E2m F2 C3 G2 C3', ['E5:3 D5:1 C5:2 G4:2', 'B4:3 C5:1 D5:4', 'C5:2 E5:2 A5:3 G5:1', 'G5:2 E5:1 D5:1 B4:4',
      'A4:2 C5:1 F5:1 E5:2 D5:2', 'E5:3 G5:1 C5:4', 'D5:1 E5:1 F5:2 D5:1 C5:1 B4:2', 'C5:6 -:2'], 136, true, 'ballad'),
    // 솔 장조, 아침 산책
    own('G2 B2m C3 D3 E2m C3 D3 G2', ['D5:1 G5:1 B5:2 A5:1 G5:1 D5:2', 'F#5:2 D5:1 F#5:1 B4:4', 'E5:1 G5:1 C6:2 B5:1 G5:1 E5:2', 'A5:3 F#5:1 D5:4',
      'G5:1 F#5:1 E5:2 B5:3 G5:1', 'E5:2 C5:1 E5:1 G5:4', 'F#5:1 G5:1 A5:2 F#5:1 E5:1 D5:2', 'G5:2 B4:1 D5:1 G4:4'], 200, false, 'stride'),
    // 라 단조, 오래된 편지
    own('A2m F2 C3 G2 D3m A2m E2m A2m', ['A4:2 C5:1 E5:1 D5:1 C5:1 E5:2', 'C5:3 A4:1 F5:2 E5:2', 'E5:2 G5:2 E5:1 D5:1 C5:2', 'D5:3 B4:1 G4:4',
      'F5:2 A5:2 G5:1 F5:1 D5:2', 'E5:3 C5:1 A4:4', 'B4:2 G4:1 B4:1 E5:2 D5:2', 'C5:2 B4:1 G4:1 A4:4'], 126, true, 'ballad'),
    // 레 장조, 새 길
    own('D3 A2 B2m G2 D3 G2 A2 D3', ['A4:3 D5:3 F#5:2', 'E5:3 C#5:3 A4:2', 'D5:3 F#5:3 A5:2', 'B5:2 A5:1 G5:1 D5:4',
      'F#5:3 A5:3 D6:2', 'B5:3 G5:3 E5:2', 'C#5:1 D5:1 E5:2 G5:1 F#5:1 E5:2', 'F#5:3 E5:1 D5:4'], 188, false, 'stride'),
    // 파 장조, 저녁 불빛
    own('Bb2 C3 A2m D3m G2m C3 F2 F2', ['D5:3 F5:1 A5:4', 'G5:3 F5:1 E5:2 C5:2', 'C5:2 E5:2 G5:3 E5:1', 'F5:4 D5:2 A4:2',
      'Bb4:2 D5:2 G5:3 F5:1', 'E5:2 F5:1 G5:1 C5:4', 'A4:1 C5:1 F5:3 G5:1 F5:2', 'A5:2 G5:1 E5:1 F5:4'], 120, true, 'ballad'),
  ],
};
// 배경마다의 곡을 다른 악기로 연주할 때: 원래 악기 → 바꿀 악기
const all = (lead, comp, low, padOn) => ({ box: lead, bell: lead, flute: lead, harp: lead, pluck: comp, bass: low, pad: padOn ? 'pad' : null });
// songs와 swap이 함께 있으면 그 묶음의 곡과 배경마다의 곡을 번갈아 냄(pickSong)
const SETS = {
  kr: { songs: TRAD.kr, lead: 'gayageum', low: 'geomungo', drum: true },
  ea: { songs: TRAD.ea, lead: 'zheng', low: 'zhengLow' },
  west: { songs: TRAD.west, lead: 'harpS', low: 'harpS', swap: all('harpS', 'harpS', 'harpS', true) },
  world: { songs: TRAD.world, lead: 'kalimba', low: 'guitar', swap: all('kalimba', 'guitar', 'guitar', false) },
  modern: { songs: TRAD.modern, lead: 'piano', low: 'piano', swap: all('piano', 'guitar', 'piano', false) },
};
// 모음 → 악기 묶음. 여기 없는 모음(자연 관찰, 논리, 안전 등)은 배경마다의 원래 악기로
const SET_OF = {
  kr: ['한국 전래동화', '우리 고전', '속담 이야기', '명절과 풍습', '신화와 역사', '고전 산문', '고전 수필', '삼국사기·삼국유사', '조선왕조실록', '한국사'],
  ea: ['고사성어', '삼국지', '초한지', '수호지', '홍루몽', '사기 열전'],
  west: ['이솝우화', '그림 형제', '안데르센', '페로', '영국 민담', '탈무드', '그리스 신화', '명작 동화', '명작 연재', '셰익스피어', '세계 고전', '세계 장편', '세계 단편', '추리·괴기 명작'],
  world: ['세계 민담', '세계 도시 탐방', '세계 나라 여행', '세계의 문화'],
  modern: ['근대 소설', '근대 수필', '근대시', '수필·편지', '연설과 기록', '세계사 이야기', '세계사', '세계 위인', '인물 이야기', '그림과 음악', '예술 이야기', '교양 강연', '과학 고전', '과학사 이야기', '인문 고전',
    '직업 이야기', '직업과 진로', '발명과 로봇', '로봇과 인공지능', '경제 이야기', '수학 이야기', '생각 실험', '마음의 과학', '마음과 관계', '토론 이야기'],
};
const SET_TRIM = { kr: 0.68, ea: 0.9, west: 0.42, world: 0.78, modern: 0.62 }; // 묶음마다 음량 맞춤
const SET_BY_SRC = new Map(Object.entries(SET_OF).flatMap(([k, list]) => list.map((src) => [src, k])));
export const bgmSetOf = (source) => SET_BY_SRC.get(source) || null;

// 줄 악기의 성질: bright 뜯을 때의 밝기(0~1), pos 뜯는 자리, damp 되돌림마다 깎는 정도, sec 여운(초), body 울림통 크기, vol 음량
const STRING = {
  gayageum: { bright: 0.6, pos: 0.13, damp: 0.12, sec: 2.4, vol: 0.5, body: 260, bend: 26 },
  geomungo: { bright: 0.42, pos: 0.2, damp: 0.24, sec: 1.9, vol: 0.62, body: 150, thud: 0.5 },
  zheng: { bright: 0.85, pos: 0.09, damp: 0.06, sec: 3.2, vol: 0.4, body: 340, bend: 18 },
  zhengLow: { bright: 0.6, pos: 0.12, damp: 0.12, sec: 3, vol: 0.45, body: 200 },
  harpS: { bright: 0.3, pos: 0.4, damp: 0.1, sec: 3.2, vol: 0.52, body: 220 },
  guitar: { bright: 0.45, pos: 0.22, damp: 0.2, sec: 2, vol: 0.44, body: 120 },
};

// 녹음 확인 도구용: 배경 이름과 곡 수, 곡 길이(초)
export const MOOD_INFO = Object.fromEntries(Object.entries(MOODS).map(([k, md]) => [k,
  md.songs.map((sg) => (sg.mel.length * md.beats * 60) / (sg.bpm || md.bpm))]));

// opts.ahead: 미리 예약할 길이(초), opts.song: 곡 번호 고정(녹음 확인용으로만 씀)
// opts.offline: 영상 만들기(OfflineAudioContext) — 타이머 없이 처음에 ahead 길이만큼 한꺼번에 예약
export function createBGM(getCtx, opts = {}) {
  const ahead = opts.ahead || AHEAD;
  let ctx = null;
  let master = null; // 모든 소리가 모이는 곳
  let duckGain = null; // 목소리 따라 줄이기
  let out = null; // 지금 연주의 통로(배경이 바뀌거나 멈추면 이 통로만 서서히 줄임)
  let mood = null;
  let cur = null; // 지금 곡
  let last = null; // 방금 낸 곡
  let timer = 0;
  let bar = 0;
  let loops = 0;
  let nextBar = 0;
  let on = false;
  let set = null; // 악기 묶음(SETS) 또는 null(배경마다의 원래 악기)
  const bufs = new Map(); // 악기·음마다 계산해 둔 줄 소리
  let hiss = null; // 장구 채 소리용 소음

  function graph() {
    if (ctx) return;
    ctx = getCtx();
    duckGain = ctx.createGain();
    duckGain.gain.value = VOL;
    master = ctx.createGain();
    // 부드럽게: 높은 소리를 조금 깎고, 아주 짧은 메아리
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 5200;
    const echo = ctx.createDelay(1);
    echo.delayTime.value = 0.27;
    const fb = ctx.createGain();
    fb.gain.value = 0.22;
    master.connect(lp);
    lp.connect(duckGain);
    lp.connect(echo);
    echo.connect(fb);
    fb.connect(echo);
    fb.connect(duckGain);
    // 겹친 음이 튀지 않게 마지막에 가볍게 눌러 줌
    const lim = ctx.createDynamicsCompressor();
    lim.threshold.value = -14;
    lim.knee.value = 6;
    lim.ratio.value = 8;
    lim.attack.value = 0.005;
    lim.release.value = 0.25;
    duckGain.connect(lim);
    lim.connect(ctx.destination);
  }

  // 악기: 모두 사인·삼각파 몇 개와 음량 곡선(envelope)으로 만듦
  function env(t, peak, attack, decay) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    g.connect(out);
    return g;
  }
  function hold(t, peak, attack, len, release) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.setValueAtTime(peak, t + Math.max(attack, len - release));
    g.gain.exponentialRampToValueAtTime(0.0001, t + len + release);
    g.connect(out);
    return g;
  }
  function osc(type, f, t, end, dest, detune = 0) {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = f;
    o.detune.value = detune;
    o.connect(dest);
    o.start(t);
    o.stop(end);
    return o;
  }
  // 뜯은 줄 소리 한 음(Karplus-Strong): 짧은 소음을 줄 길이만큼 되돌리며 조금씩 깎음
  function stringBuf(kind, n) {
    const key = `${kind}${n}`;
    if (bufs.has(key)) return bufs.get(key);
    const S = STRING[kind], sr = ctx.sampleRate, f = hz(n);
    const len = Math.round(sr * S.sec);
    const buf = ctx.createBuffer(1, len, sr);
    const y = buf.getChannelData(0);
    const want = sr / f - S.damp, N = Math.floor(want - 0.2), frac = want - N;
    const C = (1 - frac) / (1 + frac); // 소수점 길이 맞춤(올패스)
    const loss = 0.001 ** (1 / (f * S.sec * 2.4)); // 뒤로 갈수록 여운이 길게 남게
    let seed = n * 7919 + kind.length * 104729;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 1073741823.5) - 1;
    const ex = new Float32Array(N);
    let lp = 0;
    for (let i = 0; i < N; i++) { lp += S.bright * (rnd() - lp); ex[i] = lp; }
    const p = Math.max(1, Math.round(N * S.pos));
    let mean = 0;
    const comb = ex.map((v, i) => v - ex[(i + N - p) % N]);
    for (const v of comb) mean += v / N;
    let prev = 0, ax = 0, ay = 0, top = 0;
    for (let i = 0; i < len; i++) {
      const back = i >= N ? y[i - N] : 0;
      const low = (1 - S.damp) * back + S.damp * prev;
      prev = back;
      const ap = C * low + ax - C * ay;
      ax = low; ay = ap;
      y[i] = (i < N ? comb[i] - mean : 0) + loss * ap;
    }
    // 울림통: 낮은 쪽을 조금 더함
    const k = Math.min(0.5, (2 * Math.PI * S.body) / sr);
    let b1 = 0;
    for (let i = 0; i < len; i++) { b1 += k * (y[i] - b1); y[i] = y[i] * 0.8 + b1 * 0.9; top = Math.max(top, Math.abs(y[i])); }
    const fade = Math.round(sr * 0.25);
    for (let i = 0; i < len; i++) y[i] = Math.tanh((y[i] / (top || 1)) * 2.4) * 0.92 * Math.min(1, (len - i) / fade) * Math.min(1, i / 24);
    bufs.set(key, buf);
    return buf;
  }
  function pluckString(kind, n, t, dur, vel) {
    const S = STRING[kind];
    const src = ctx.createBufferSource();
    src.buffer = stringBuf(kind, n);
    const g = ctx.createGain();
    g.gain.value = S.vol * vel;
    src.connect(g);
    g.connect(out);
    // 농현: 긴 음은 뜯은 뒤 줄을 눌러 흔듦
    if (S.bend && dur > 0.75) {
      const lfo = ctx.createOscillator();
      const lg = ctx.createGain();
      lfo.frequency.value = 5.2;
      lg.gain.setValueAtTime(0, t);
      lg.gain.setValueAtTime(0, t + 0.22);
      lg.gain.linearRampToValueAtTime(S.bend, t + 0.55);
      lg.gain.linearRampToValueAtTime(0, t + Math.max(0.8, dur));
      lfo.connect(lg);
      lg.connect(src.detune);
      lfo.start(t);
      lfo.stop(t + Math.max(0.8, dur) + 0.05);
    }
    if (S.thud) osc('sine', 120, t, t + 0.12, env(t, S.thud * 0.2 * vel, 0.002, 0.1)); // 술대가 울림통에 닿는 소리
    src.start(t);
    src.stop(t + S.sec);
  }
  // 장구: 북편(쿵)과 채편(덕)
  function drum(kind, t, vel) {
    if (kind === 'kung') {
      const o = osc('sine', 118, t, t + 0.3, env(t, 0.3 * vel, 0.004, 0.26));
      o.frequency.exponentialRampToValueAtTime(74, t + 0.16);
      return;
    }
    if (!hiss) {
      hiss = ctx.createBuffer(1, Math.round(ctx.sampleRate * 0.1), ctx.sampleRate);
      const d = hiss.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const s0 = ctx.createBufferSource();
    s0.buffer = hiss;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = 1500; bp.Q.value = 1.6;
    s0.connect(bp);
    bp.connect(env(t, 0.22 * vel, 0.001, 0.06));
    s0.start(t);
    s0.stop(t + 0.09);
  }
  function voice(kind0, n, t, dur, vel) {
    const kind = set?.swap && kind0 in set.swap ? set.swap[kind0] : kind0;
    if (!kind) return;
    const f = hz(n);
    if (STRING[kind]) { pluckString(kind, n, t, dur, vel); return; }
    if (kind === 'kalimba') { // 칼림바: 둥근 소리에 쇠붙이 배음
      osc('sine', f, t, t + 1.5, env(t, 0.34 * vel, 0.003, 1.4));
      osc('sine', f * 5.4, t, t + 0.2, env(t, 0.05 * vel, 0.001, 0.16));
      osc('triangle', f * 2, t, t + 0.4, env(t, 0.05 * vel, 0.002, 0.35));
      return;
    }
    if (kind === 'piano') { // 피아노: 배음마다 다른 길이로 사라짐
      const long = Math.max(0.9, 2.6 - (n - 48) * 0.03);
      [[1, 0.24, 1], [2, 0.1, 0.7], [3, 0.05, 0.5], [4, 0.028, 0.38], [5, 0.016, 0.28]].forEach(([h, a, d], i) => {
        const g = env(t, a * vel, 0.004, long * d);
        osc('sine', f * h * (1 + 0.0003 * h * h), t, t + long * d + 0.05, g, i ? 0 : -2);
        if (!i) osc('sine', f, t, t + long + 0.05, g, 3);
      });
      return;
    }
    if (kind === 'box') { // 오르골: 맑은 사인 + 옥타브 위 배음, 빨리 사라짐
      osc('sine', f, t, t + 1.7, env(t, 0.32 * vel, 0.004, 1.6));
      osc('sine', f * 2.01, t, t + 0.6, env(t, 0.09 * vel, 0.002, 0.5));
    } else if (kind === 'bell') { // 종: 비정수 배음
      osc('sine', f, t, t + 2.7, env(t, 0.22 * vel, 0.006, 2.6));
      osc('sine', f * 2.76, t, t + 1.3, env(t, 0.07 * vel, 0.004, 1.2));
    } else if (kind === 'flute') { // 피리: 천천히 커지고, 살짝 떨림
      const len = Math.max(0.25, dur * 0.95);
      const o = osc('triangle', f, t, t + len + 0.3, hold(t, 0.2 * vel, 0.08, len, 0.25));
      const lfo = ctx.createOscillator();
      const lg = ctx.createGain();
      lfo.frequency.value = 5;
      lg.gain.value = f * 0.006;
      lfo.connect(lg);
      lg.connect(o.frequency);
      lfo.start(t + 0.15);
      lfo.stop(t + len + 0.3);
    } else if (kind === 'pluck') { // 뜯는 소리(삼각파, 짧게)
      osc('triangle', f, t, t + 0.6, env(t, 0.26 * vel, 0.003, 0.55));
    } else if (kind === 'harp') { // 하프시코드 느낌: 두 줄을 살짝 어긋나게
      const g = env(t, 0.16 * vel, 0.003, 0.9);
      osc('triangle', f, t, t + 1, g, -4);
      osc('triangle', f, t, t + 1, g, 4);
    } else if (kind === 'bass') {
      osc('sine', f, t, t + dur + 0.5, env(t, 0.3 * vel, 0.01, Math.min(1.4, dur + 0.3)));
    } else if (kind === 'pad') { // 화음 깔개: 천천히 들어오고 나감
      const g = hold(t, 0.045 * vel, 0.6, dur, 0.8);
      osc('triangle', f, t, t + dur + 0.9, g, -6);
      osc('sine', f * 2, t, t + dur + 0.9, g, 5);
    }
  }

  // 따로 지은 곡 한 마디: 가락 + 낮은 줄 + (한국 전통의 흥겨운 곡이면) 장구
  function playOwn(sg, i, t0) {
    const spb = 60 / sg.bpm;
    const pat = PAT[sg.pat];
    let t = t0, k = 0;
    for (const [n, d] of sg.mel[i]) {
      if (n !== '-') {
        const m = midi(n);
        if (!set.swap && d >= 6 && k === 0 && i % 2) voice(set.lead, m - 12, t - 0.02, 0.4, 0.4 * sg.vol); // 긴 음 앞에 옥타브 아래를 슬쩍
        voice(set.lead, m, t, d * spb, (t === t0 ? 0.95 : 0.8) * sg.vol);
      }
      t += d * spb;
      k++;
    }
    const minor = sg.low[i].endsWith('m');
    const root = midi(sg.low[i].replace('m', ''));
    for (const [at, step, vel] of pat.hits) voice(set.low, root + (step === 't' ? (minor ? 15 : 16) : step), t0 + at * spb, 3 * spb, vel * sg.vol);
    if (set.drum && !sg.calm) {
      drum('kung', t0, 0.75); drum('deok', t0, 0.5);
      drum('deok', t0 + 3 * spb, 0.4);
      drum('kung', t0 + 6 * spb, 0.55);
      drum('deok', t0 + 9 * spb, 0.42); drum('deok', t0 + 11 * spb, 0.24);
    }
    return pat.beats * spb;
  }

  // 한 마디 예약
  function playBar(md, sg, i, t0) {
    if (sg.low) return playOwn(sg, i, t0);
    const spb = 60 / (sg.bpm || md.bpm); // 한 박 길이(초)
    const vel = md.soft ? 0.7 : 1;
    const chord = (CHORD[sg.chords[i]] || CHORD.C).map(midi);
    const barLen = md.beats * spb;
    // 선율
    let t = t0;
    for (const [n, d] of sg.mel[i]) {
      if (n !== '-') voice(md.lead, midi(n), t, d * spb, vel * (t === t0 ? 1 : 0.85));
      t += d * spb;
    }
    // 반주
    if (md.pad) for (const n of chord) voice('pad', n + 12, t0, barLen, vel);
    if (md.bass === 'pluck') voice('bass', chord[0], t0, barLen * 0.5, vel);
    if (md.bass === 'waltz') { // 쿵-짝-짝
      voice('bass', chord[0], t0, spb, vel);
      for (let k = 1; k < md.beats; k++) for (const n of chord.slice(1)) voice('pluck', n + 12, t0 + k * spb, spb, 0.35 * vel);
    }
    if (md.bass === 'bounce') { // 쿵-짝 쿵-짝
      for (let k = 0; k < md.beats; k++) {
        if (k % 2 === 0) voice('bass', chord[k % 4 === 0 ? 0 : 2], t0 + k * spb, spb, vel);
        else for (const n of chord.slice(1)) voice('pluck', n + 12, t0 + k * spb, spb, 0.3 * vel);
      }
    }
    if (md.arp) { // 펼침화음(물결)
      const seq = [chord[0], chord[1], chord[2], chord[0] + 12, chord[2], chord[1]];
      for (let k = 0; k < md.beats; k++) voice('box', seq[k % seq.length] + 12, t0 + k * spb, spb, 0.32 * vel);
    }
    return barLen;
  }

  // 같은 배경의 곡 가운데 방금 것과 다른 곡을 무작위로
  function pickSong() {
    // 따로 지은 곡이 있는 묶음: 밤·물가·집 안·하늘은 잔잔한 곡, 그 밖은 흥겨운 곡도
    const calm = ['night', 'river', 'house', 'sky'].includes(mood);
    const mine = set?.songs ? (calm ? set.songs.filter((x) => x.calm) : set.songs) : [];
    const base = !set?.songs || set.swap ? MOODS[mood].songs : [];
    if (opts.song != null) cur = [...mine, ...base][opts.song];
    else {
      // 둘 다 있으면 번갈아(처음은 반반)
      const list = mine.length && (!base.length || (last ? !last.low : Math.random() < 0.5)) ? mine : base;
      const rest = list.filter((x) => x !== last);
      cur = rest[Math.floor(Math.random() * rest.length)];
    }
    last = cur;
    bar = 0;
    loops = 0;
  }

  function tick() {
    if (!cur) return;
    const md = MOODS[mood];
    while (nextBar < ctx.currentTime + ahead) {
      nextBar += playBar(md, cur, bar, nextBar);
      bar += 1;
      if (bar >= cur.mel.length) {
        bar = 0;
        loops += 1;
        if (loops >= LOOPS) { pickSong(); nextBar += 60 / md.bpm; } // 곡 사이에 한 박 쉼
      }
    }
  }

  // 지금 통로를 서서히 줄이고 잠시 뒤 떼어 냄(이미 예약된 음도 함께 사라짐)
  function release(sec) {
    if (!out) return;
    const g = out.gain;
    const t = ctx.currentTime;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(0, t + sec);
    const old = out;
    out = null;
    setTimeout(() => old.disconnect(), (sec + ahead + 1) * 1000);
  }

  function start(m, setName) {
    graph();
    const next = MOODS[m] ? m : 'field';
    const nextSet = SETS[setName] || null;
    if (next === mood && nextSet === set && timer) return;
    // 배경이 바뀌면 이전 곡은 서서히 줄이고 새 배경의 곡을 처음부터
    release(0.6);
    out = ctx.createGain();
    out.gain.setValueAtTime(0, ctx.currentTime);
    out.gain.linearRampToValueAtTime(nextSet ? SET_TRIM[setName] : TRIM[next] || 1, ctx.currentTime + 1.2);
    out.connect(master);
    mood = next;
    set = nextSet;
    pickSong();
    nextBar = ctx.currentTime + 0.15;
    clearInterval(timer);
    timer = opts.offline ? -1 : setInterval(tick, 250);
    tick();
  }
  function stop() {
    if (!ctx || !timer) return;
    clearInterval(timer);
    timer = 0;
    cur = null;
    release(0.8);
  }

  return {
    get enabled() { return on; },
    set enabled(v) { on = v; if (!v) stop(); },
    // 재생 상태가 바뀔 때마다 부름: 듣는 중이고 켜져 있으면 연주, 아니면 서서히 멈춤. setName: 악기 묶음(bgmSetOf)
    sync(playing, m, setName) {
      if (on && playing) start(m, setName);
      else stop();
    },
    // 목소리가 t0~t1 동안 나옴 → 그동안 줄이고, 끝나면 다시 키움
    duck(t0, t1) {
      if (!ctx || !timer) return;
      const g = duckGain.gain;
      g.cancelScheduledValues(t0);
      g.setTargetAtTime(DUCK, t0, 0.06);
      if (t1 - t0 > 0.3) g.setTargetAtTime(VOL, t1 + 0.25, 0.5);
    },
  };
}
