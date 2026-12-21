// 배경음악: 음원 파일 없이 Web Audio로 직접 연주함(받는 용량 없음).
// 배경(scene.bg) 8가지마다 8마디짜리 짧은 곡을 3곡씩 새로 지어 넣었음.
// 들을 때 그 배경의 곡 가운데 하나를 무작위로 고르고, 두 바퀴 돌면 다른 곡으로 넘어감.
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

const VOL = 0.19; // 문장 사이 음량(목소리 1 기준)
const DUCK = 0.07; // 목소리가 나오는 동안(문장 사이보다 약 9dB 작게)
// 배경마다 악기 수가 달라 크기가 다름 → 비슷한 크기로 맞춤
const TRIM = { field: 0.92, forest: 0.76, sky: 1.05, river: 0.95, house: 0.98, village: 1.42, palace: 1.18, night: 1.42 };
const AHEAD = 2.5; // 몇 초 앞까지 미리 예약할지(화면이 꺼져 타이머가 느려져도 끊기지 않게)
const LOOPS = 2; // 한 곡을 몇 바퀴 돌고 다른 곡으로 넘어갈지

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
  let curNo = -1;
  let timer = 0;
  let bar = 0;
  let loops = 0;
  let nextBar = 0;
  let on = false;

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
  function voice(kind, n, t, dur, vel) {
    const f = hz(n);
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

  // 한 마디 예약
  function playBar(md, sg, i, t0) {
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
    const list = MOODS[mood].songs;
    let n = Math.floor(Math.random() * list.length);
    if (list.length > 1 && n === curNo) n = (n + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length;
    if (opts.song != null) n = opts.song;
    curNo = n;
    cur = list[n];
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

  function start(m) {
    graph();
    const next = MOODS[m] ? m : 'field';
    if (next === mood && timer) return;
    // 배경이 바뀌면 이전 곡은 서서히 줄이고 새 배경의 곡을 처음부터
    release(0.6);
    out = ctx.createGain();
    out.gain.setValueAtTime(0, ctx.currentTime);
    out.gain.linearRampToValueAtTime(TRIM[next] || 1, ctx.currentTime + 1.2);
    out.connect(master);
    if (next !== mood) curNo = -1;
    mood = next;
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
    // 재생 상태가 바뀔 때마다 부름: 듣는 중이고 켜져 있으면 연주, 아니면 서서히 멈춤
    sync(playing, m) {
      if (on && playing) start(m);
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
