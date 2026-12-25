// 영상(MP4) 만들기: 지금 연 이야기를 보고 있는 그림(모래그림 또는 3D: 걷기·말할 때 들썩임·카메라 다가감) 그대로 자막·이름 말풍선·날씨와 함께
// 그리고, AI 목소리와 효과음을 섞어 이 기기 안에서 MP4로 만듦(서버로 보내지 않음).
// - 그림: scene3d 를 1/24초씩 넘기며 1280×720 으로 그림 → 자막 등을 덧그림 → WebCodecs VideoEncoder(H.264, 안 되면 VP9·AV1)
// - 소리: 문장 소리를 OfflineAudioContext 에 차례로 놓고(나이 음높이는 재생 속도로) 효과음을 그 낱말 자리에 더함,
//         배경음악(bgm.js)을 처음부터 끝까지 한꺼번에 예약하고 목소리 나올 때 줄임(앱과 같게)
//         → AudioEncoder(AAC, 안 되면 Opus)
// - 묶기: mp4-muxer 5.2.1(MIT, vendor/mp4-muxer)
// 만든 뒤에는 MP4만 보면 되므로 다시 볼 때 목소리 합성·3D 그리기가 없음.

const W = 1280, H = 720, FPS = 24, RATE = 48000;
const PH = 624; // 그림 높이. 그 아래 96px 은 자막 자리(그림을 가리지 않음)
const BACK = '#14151a';
const LEAD = 0.8; // 처음 쉼(초)
const TAIL = 1.6; // 끝 쉼
const FADE = 0.6; // 처음·끝 어둡게
const ENV_FPS = 40; // 소리 크기 흐름(초당)
const VBR = 2_500_000, ABR = 96_000;
const FONT_T = "'Jua', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif";
const FONT_B = "'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif";

export function videoSupported() {
  return typeof VideoEncoder === 'function' && typeof AudioEncoder === 'function' && typeof VideoFrame === 'function'
    && typeof AudioData === 'function' && typeof OfflineAudioContext === 'function';
}

let muxerP = null;
function loadMuxer() {
  if (window.Mp4Muxer) return Promise.resolve(window.Mp4Muxer);
  muxerP ||= new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = new URL('./vendor/mp4-muxer/mp4-muxer.min.js', import.meta.url).href;
    s.onload = () => (window.Mp4Muxer ? ok(window.Mp4Muxer) : no(new Error('mp4-muxer')));
    s.onerror = () => { muxerP = null; no(new Error('mp4-muxer')); };
    document.head.append(s);
  });
  return muxerP;
}
async function pickVideo() {
  const list = [['avc1.640028', 'avc'], ['avc1.4d0028', 'avc'], ['avc1.42001f', 'avc'], ['vp09.00.31.08', 'vp9'], ['av01.0.05M.08', 'av1']];
  for (const [codec, kind] of list) {
    const cfg = { codec, width: W, height: H, bitrate: VBR, framerate: FPS, ...(kind === 'avc' ? { avc: { format: 'avc' } } : {}) };
    try { if ((await VideoEncoder.isConfigSupported(cfg)).supported) return { cfg, kind }; } catch (_) { /* next */ }
  }
  return null;
}
async function pickAudio() {
  for (const [codec, kind] of [['mp4a.40.2', 'aac'], ['opus', 'opus']]) {
    const cfg = { codec, sampleRate: RATE, numberOfChannels: 1, bitrate: ABR };
    try { if ((await AudioEncoder.isConfigSupported(cfg)).supported) return { cfg, kind }; } catch (_) { /* next */ }
  }
  return null;
}

// 소리 크기 흐름: 1/40초마다 RMS, 가장 큰 값을 1로(앱의 들썩임과 같은 계산)
function envelopeOf(pcm, sr) {
  const step = Math.max(1, Math.round(sr / ENV_FPS));
  const env = new Float32Array(Math.ceil(pcm.length / step));
  let max = 0;
  for (let f = 0; f < env.length; f++) {
    const a = f * step, b = Math.min(pcm.length, a + step);
    let sum = 0;
    for (let k = a; k < b; k++) sum += pcm[k] * pcm[k];
    env[f] = Math.sqrt(sum / Math.max(1, b - a));
    if (env[f] > max) max = env[f];
  }
  if (max > 0) for (let f = 0; f < env.length; f++) env[f] /= max;
  return env;
}
// 낱말마다 읽는 때(합성 시각): 소리가 나는 구간을 글자 수(문장부호 뒤 쉼 몫 포함)로 나눔
function wordTimes(text, s0, s1) {
  const words = [];
  for (const m of text.matchAll(/\S+/g)) {
    const w = (m[0].match(/[\p{L}\p{N}]/gu) || []).length;
    const pause = /[,，、;:][”’"')]*$/.test(m[0]) ? 2 : /[.?!…][”’"')]*$/.test(m[0]) ? 3 : 0;
    words.push({ s: m[0], w, pause, t: 0 });
  }
  const total = words.reduce((a, x, k) => a + x.w + (k < words.length - 1 ? x.pause : 0), 0) || 1;
  let cum = 0;
  for (const x of words) { x.t = s0 + (cum / total) * (s1 - s0); cum += x.w + x.pause; }
  return words;
}
const tick = () => new Promise((r) => setTimeout(r, 0));
const mixWhite = (hex, k) => {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v * k + 255 * (1 - k)));
  return `rgb(${c.join(',')})`;
};
function rrect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}

// 날씨 알갱이(앱의 CSS 날씨와 비슷한 모양·빠르기). 시각 t로 자리가 정해져 영상마다 같게 나옴
function makeWeather() {
  let seed = 7;
  const R = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const mk = (n) => Array.from({ length: n }, () => ({ x: R(), y: R(), d: R() * 10, s: 0.75 + R() * 0.6, k: R() }));
  const P = { rain: mk(46), snow: mk(34), leaves: mk(10), petals: mk(16), fireflies: mk(14), stars: mk(18) };
  return function draw(g, kind, t) {
    const ps = P[kind];
    if (!ps) return;
    g.save();
    for (const p of ps) {
      if (kind === 'rain') {
        const dur = 0.7 * p.s, u = ((t + p.d) / dur) % 1;
        const x = p.x * W - 14 * u * 1.3, y = -0.15 * H + u * 1.3 * H;
        g.strokeStyle = 'rgba(200,215,255,0.55)'; g.lineWidth = 2;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3, y + 26 * p.s); g.stroke();
      } else if (kind === 'snow' || kind === 'petals' || kind === 'leaves') {
        const dur = (kind === 'snow' ? 9 : kind === 'petals' ? 9 : 10) * p.s, u = ((t + p.d) / dur) % 1;
        const x = p.x * W + Math.sin((t + p.d) * 1.3 + p.k * 6) * 30, y = -0.1 * H + u * 1.2 * H;
        if (kind === 'snow') { g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.arc(x, y, 3 + 4 * p.s, 0, 7); g.fill(); }
        else if (kind === 'petals') {
          g.save(); g.translate(x, y); g.rotate((t + p.d) * 1.5); g.fillStyle = 'rgba(255,183,205,0.9)';
          g.beginPath(); g.ellipse(0, 0, 9 * p.s, 5 * p.s, 0, 0, 7); g.fill(); g.restore();
        } else {
          g.save(); g.translate(x, y); g.rotate(((t + p.d) / 4) * Math.PI * 2);
          g.font = `${Math.round(30 * p.s)}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
          g.fillText(p.k < 0.5 ? '🍂' : '🍁', 0, 0); g.restore();
        }
      } else if (kind === 'fireflies' || kind === 'stars') {
        const a = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(((t + p.d) / (kind === 'stars' ? 3 : 2.2)) * Math.PI * 2));
        const x = p.x * W + (kind === 'fireflies' ? Math.sin((t + p.d) * 0.5) * 18 : 0);
        const y = (kind === 'stars' ? p.y * 0.45 : 0.35 + p.y * 0.6) * H + (kind === 'fireflies' ? Math.cos((t + p.d) * 0.4) * 14 : 0);
        const r = kind === 'stars' ? 2 + 1.5 * p.s : 3 + 2 * p.s;
        g.globalAlpha = a;
        g.shadowColor = kind === 'stars' ? '#fff' : '#ffe96a'; g.shadowBlur = 12;
        g.fillStyle = kind === 'stars' ? '#fffbe6' : '#fff27a';
        g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
        g.shadowBlur = 0; g.globalAlpha = 1;
      }
    }
    g.restore();
  };
}

// 문제 화면: 문제(가운데 위), 보기 넷(두 칸씩 두 줄). 읽는 보기는 노란 테두리, 정답은 노란 바탕
function drawQuiz(g, z, en) {
  g.textAlign = 'center'; g.textBaseline = 'middle';
  if (z.think) { // 생각할 거리: 정답 없는 물음을 위아래로
    g.font = `52px ${FONT_T}`; g.fillStyle = '#ffd24a';
    g.fillText(z.q, W / 2, 130);
    z.c.forEach((c, k) => {
      const y = 220 + k * 196;
      g.fillStyle = k === z.cur ? 'rgba(255,210,74,0.24)' : 'rgba(255,253,248,0.12)';
      rrect(g, 130, y, W - 260, 168, 28); g.fill();
      if (k === z.cur) { g.lineWidth = 4; g.strokeStyle = '#ffd24a'; g.stroke(); }
      const ws = c.split(/\s+/);
      let f = 40, rows;
      do { g.font = `500 ${f}px ${FONT_B}`; rows = wrapWords(g, ws.map((s) => ({ s })), W - 340); f -= 3; } while (rows.length > 3 && f > 24);
      g.fillStyle = '#fffdf8';
      rows.forEach((r, m) => g.fillText(r.map((x) => ws[x.i]).join(' '), W / 2, y + 86 + (m - (rows.length - 1) / 2) * (f + 3) * 1.3));
    });
    return;
  }
  g.font = `34px ${FONT_T}`; g.fillStyle = '#ffd24a';
  g.fillText(en ? `Question ${z.n + 1}` : `문제 ${z.n + 1}`, W / 2, 96);
  const wrap = (text, fs, font, w) => { g.font = `${fs}px ${font}`; return wrapWords(g, text.split(/\s+/).map((s) => ({ s })), w).map((r) => r.map((c) => text.split(/\s+/)[c.i]).join(' ')); };
  let fs = 58, rows = wrap(z.q, fs, FONT_T, W - 220);
  while (rows.length > 2 && fs > 38) { fs -= 4; rows = wrap(z.q, fs, FONT_T, W - 220); }
  g.fillStyle = '#fffdf8';
  rows.forEach((r, k) => g.fillText(r, W / 2, 206 + (k - (rows.length - 1) / 2) * fs * 1.28));
  const bw = 540, bh = 142, gap = 26, x0 = (W - bw * 2 - gap) / 2, y0 = 330;
  z.c.forEach((c, k) => {
    const x = x0 + (k % 2) * (bw + gap), y = y0 + Math.floor(k / 2) * (bh + gap);
    const right = z.done && k === z.a, cur = k === z.cur;
    g.globalAlpha = z.done && !right ? 0.4 : 1;
    g.fillStyle = right ? '#ffd24a' : cur ? 'rgba(255,210,74,0.24)' : 'rgba(255,253,248,0.12)';
    rrect(g, x, y, bw, bh, 26); g.fill();
    if (cur) { g.lineWidth = 4; g.strokeStyle = '#ffd24a'; g.stroke(); }
    g.fillStyle = right ? '#2a2f3d' : 'rgba(255,253,248,0.92)';
    g.beginPath(); g.arc(x + 52, y + bh / 2, 29, 0, 7); g.fill();
    g.fillStyle = right ? '#ffd24a' : '#2a2f3d';
    g.font = `34px ${FONT_T}`; g.textAlign = 'center';
    if (right) { g.lineWidth = 6; g.strokeStyle = '#ffd24a'; g.beginPath(); g.moveTo(x + 39, y + bh / 2); g.lineTo(x + 49, y + bh / 2 + 11); g.lineTo(x + 66, y + bh / 2 - 12); g.stroke(); } else g.fillText(String(k + 1), x + 52, y + bh / 2 + 2);
    let f2 = 36, t = wrap(c, f2, FONT_B, bw - 130);
    while (t.length > 2 && f2 > 24) { f2 -= 3; t = wrap(c, f2, FONT_B, bw - 130); }
    g.font = `500 ${f2}px ${FONT_B}`; g.textAlign = 'left';
    g.fillStyle = right ? '#2a2f3d' : '#fffdf8';
    t.forEach((r, m) => g.fillText(r, x + 100, y + bh / 2 + 2 + (m - (t.length - 1) / 2) * f2 * 1.3));
    g.globalAlpha = 1;
  });
}

// 자막 줄 나누기(낱말 단위, 한 낱말이 너무 길면 글자 단위)
function wrapWords(g, words, maxW) {
  const lines = [[]];
  let w = 0;
  const space = g.measureText(' ').width;
  for (let i = 0; i < words.length; i++) {
    const ww = g.measureText(words[i].s).width;
    if (w > 0 && w + space + ww > maxW) { lines.push([]); w = 0; }
    lines[lines.length - 1].push({ i, ww });
    w += (w > 0 ? space : 0) + ww;
  }
  return lines;
}

/**
 * o: {
 *   title, sub(출처·지은이), lines: [{ text, title, name, color, fig, weather, tod, sfx:{name,frac}|null, gapMs, leadMs, rate }],
 *   synth(i) → Promise<Float32Array>, srcRate, scene(scene3d 또는 sand), stars, reduce, makeSfx(getCtx)|null,
 *   onProgress(kind, n, total), isCancelled()
 * } → Promise<Blob>
 */
export async function makeVideo(o) {
  const stop = () => { if (o.isCancelled()) throw new Error('cancel'); };
  const [Mux, vPick, aPick] = await Promise.all([loadMuxer(), pickVideo(), pickAudio()]);
  if (!vPick || !aPick) throw new Error('no codec');
  const L = o.lines;

  // 1) 목소리: 문장마다 합성(앱의 합성 캐시를 그대로 씀)
  const pcms = [];
  for (let i = 0; i < L.length; i++) {
    stop();
    o.onProgress('voice', i, L.length);
    pcms.push(await o.synth(i));
  }
  stop();
  o.onProgress('sound', 0, 1);

  const l0 = (i) => (L[i].leadMs || 0) / 1000; // 말보다 이만큼 먼저 장면을 바꾸기 시작
  // 2) 시간표: 문장마다 시작 시각, 소리 길이, 소리 크기 흐름, 낱말 시각
  const plan = [];
  let t = LEAD;
  L.forEach((l, i) => {
    const pcm = pcms[i];
    const len = pcm.length / o.srcRate; // 합성 시각 길이
    const env = envelopeOf(pcm, o.srcRate);
    let v0 = 0, v1 = env.length - 1;
    while (v0 < v1 && env[v0] < 0.08) v0++;
    while (v1 > v0 && env[v1] < 0.08) v1--;
    const s0 = v0 / ENV_FPS, s1 = (v1 + 1) / ENV_FPS;
    plan.push({ t0: t, len, dur: len / l.rate, env, s0, s1, words: wordTimes(l.text, s0, s1) });
    t += len / l.rate + (i < L.length - 1 ? l.gapMs / 1000 : 0);
  });
  const total = t + TAIL;

  // 3) 소리 섞기
  const oc = new OfflineAudioContext(1, Math.ceil(total * RATE), RATE);
  plan.forEach((p, i) => {
    const buf = oc.createBuffer(1, pcms[i].length, o.srcRate);
    buf.copyToChannel(pcms[i], 0);
    const src = oc.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = L[i].rate;
    src.connect(oc.destination);
    src.start(p.t0);
  });
  if (o.makeSfx) {
    try {
      const fx = o.makeSfx(() => oc);
      plan.forEach((p, i) => { const s = L[i].sfx; if (s) fx.play(s.name, p.t0 + (p.s0 + s.frac * (p.s1 - p.s0)) / L[i].rate); if (L[i].sand) fx.play(L[i].sand, i ? p.t0 - l0(i) : 0.05); });
    } catch (e) { console.warn('[video] 효과음을 넣지 못했습니다', e); }
  }
  if (o.makeBgm) {
    try {
      const music = o.makeBgm(() => oc, total + 2);
      music.enabled = true;
      music.sync(true, o.mood, o.moodSet);
      for (const p of plan) music.duck(p.t0, p.t0 + p.dur);
    } catch (e) { console.warn('[video] 배경음악을 넣지 못했습니다', e); }
  }
  const track = (await oc.startRendering()).getChannelData(0);
  // 끝: 배경음악이 뚝 끊기지 않게 마지막 1.2초 동안 줄임
  const fo = Math.min(track.length, Math.round(1.2 * RATE));
  for (let k = 0; k < fo; k++) track[track.length - fo + k] *= 1 - k / fo;
  for (let k = 0; k < track.length; k++) { const a = Math.abs(track[k]); if (a > 0.9) track[k] = Math.sign(track[k]) * (0.9 + 0.1 * Math.tanh((a - 0.9) / 0.1)); }
  stop();

  // 4) 인코더
  const target = new Mux.ArrayBufferTarget();
  const muxer = new Mux.Muxer({
    target, video: { codec: vPick.kind, width: W, height: H }, audio: { codec: aPick.kind, numberOfChannels: 1, sampleRate: RATE },
    fastStart: 'in-memory', firstTimestampBehavior: 'offset',
  });
  let encErr = null;
  const venc = new VideoEncoder({ output: (c, m) => muxer.addVideoChunk(c, m), error: (e) => { encErr = e; } });
  venc.configure(vPick.cfg);
  const aenc = new AudioEncoder({ output: (c, m) => muxer.addAudioChunk(c, m), error: (e) => { encErr = e; } });
  aenc.configure(aPick.cfg);
  for (let a0 = 0; a0 < track.length; a0 += RATE) {
    const chunk = track.slice(a0, Math.min(track.length, a0 + RATE));
    const ad = new AudioData({ format: 'f32', sampleRate: RATE, numberOfFrames: chunk.length, numberOfChannels: 1, timestamp: Math.round((a0 / RATE) * 1e6), data: chunk });
    aenc.encode(ad);
    ad.close();
  }

  // 5) 그림: 3D를 1/24초씩 넘기며 그리고 덧그림
  const cvs = document.createElement('canvas');
  cvs.width = W; cvs.height = H;
  const g = cvs.getContext('2d');
  const all = [o.title, o.sub || '', ...L.map((l) => `${l.name} ${l.text}`)].join(' ');
  try { await Promise.all([document.fonts.load(`36px ${FONT_B}`, all), document.fonts.load(`700 36px ${FONT_B}`, all), document.fonts.load(`36px ${FONT_T}`, all)]); } catch (_) { /* 기본 글꼴 */ }
  const weather = makeWeather();
  const figs = [...new Set(L.map((l) => l.fig).filter(Boolean))];
  const PW = o.wide ? W : Math.round((PH * 16) / 9); // 모래그림은 16:9 그대로, 3D는 옆까지 채움
  const OX = (W - PW) / 2;
  const gl = o.scene.record(PW, PH);
  if (!gl) throw new Error('no 3d');
  const base = performance.now();
  // 밤·저녁 덧칠 세기(0~1): 앱의 CSS처럼 1.6초에 걸쳐 바뀜
  const tint = { night: L[0].tod === 'night' ? 1 : 0, dusk: L[0].tod === 'dusk' ? 1 : 0 };
  const TINT_STEP = 1 / (1.6 * FPS);
  // 모래그림이면 바탕도 어두운 모래, 글씨는 크림색 제목 글꼴(앱의 전체 화면과 같게)
  const back = o.tile ? g.createPattern(o.tile, 'repeat') : BACK;
  const INKC = o.tile ? '#ffe6bd' : '#fffdf8', HOT = o.tile ? '#ffb743' : '#ffd24a', FONT_S = o.tile ? FONT_T : FONT_B;
  const frames = Math.ceil(total * FPS);
  let li = 0;
  const above = []; // 문장마다: 이름표를 머리 위에 붙였는지(붙였으면 자막에는 이름을 넣지 않음)
  try {
    for (let k = 0; k < frames; k++) {
      if (encErr) throw encErr;
      if (k % 6 === 0) { stop(); o.onProgress('frames', k, frames); await tick(); }
      const tt = k / FPS;
      while (li + 1 < plan.length && tt >= plan[li + 1].t0) li++;
      const p = plan[li], l = L[li];
      const st = (tt - p.t0) * l.rate; // 합성 시각
      const speaking = st >= 0 && st <= p.len;
      const amp = speaking && !o.reduce ? (p.env[Math.min(p.env.length - 1, Math.floor(st * ENV_FPS))] || 0) ** 0.7 : 0;
      const talkFig = speaking ? l.fig : null;
      for (const f of figs) {
        if (f === talkFig) { f.classList.add('talk'); f.style.setProperty('--amp', amp.toFixed(3)); }
        else { f.classList.remove('talk'); f.style.removeProperty('--amp'); }
      }
      // 모래그림은 장면이 바뀌는 문장보다 조금 먼저 쓸기 시작하고, 새 그림을 올릴 때까지 기다림
      const pi = li + 1 < L.length && L[li + 1].sand && tt >= plan[li + 1].t0 - l0(li + 1) ? li + 1 : li;
      const pos = (await o.scene.step(base + tt * 1000, pi)) || [];
      g.globalCompositeOperation = 'source-over';
      g.fillStyle = back; g.fillRect(0, 0, W, H);
      g.drawImage(gl, OX, 0, PW, PH);
      if (o.tile) { // 그림 양옆 가장자리를 모래판에 스미게
        for (let e = 0; e < 14; e++) { g.globalAlpha = 1 - e / 14; g.fillRect(OX + e, 0, 1, PH); g.fillRect(OX + PW - 1 - e, 0, 1, PH); }
        g.globalAlpha = 1;
      }
      g.save();
      g.beginPath(); g.rect(OX, 0, PW, PH); g.clip(); // 덧칠·날씨·이름표는 그림 안에만
      // 때: 밤·저녁 덧칠(앱의 CSS와 같은 색, 곱하기). 갑자기 어두워지지 않게 서서히
      for (const kind of ['night', 'dusk']) {
        const goal = l.tod === kind ? 1 : 0;
        tint[kind] += Math.max(-TINT_STEP, Math.min(TINT_STEP, goal - tint[kind]));
        if (tint[kind] <= 0.001) continue;
        const gr = g.createLinearGradient(0, 0, 0, PH);
        if (kind === 'night') { gr.addColorStop(0, 'rgb(52,66,140)'); gr.addColorStop(1, 'rgb(84,100,168)'); }
        else { gr.addColorStop(0, 'rgba(214,92,44,0.32)'); gr.addColorStop(1, 'rgba(120,52,92,0.26)'); }
        g.globalCompositeOperation = 'multiply';
        g.globalAlpha = tint[kind];
        g.fillStyle = gr; g.fillRect(0, 0, W, PH);
        g.globalAlpha = 1;
        g.globalCompositeOperation = 'source-over';
      }
      if (o.stars) weather(g, 'stars', tt);
      if (l.weather && !o.reduce) weather(g, l.weather, tt);
      // 이름 말풍선: 말하는 인물 머리 위
      const fp = talkFig ? pos.find((q) => q.el === talkFig) : speaking && l.who && pos.find((q) => q.name === l.who);
      if (speaking && above[li] === undefined) above[li] = !!fp;
      const subName = l.name && !above[li];
      if (fp && l.name) {
        g.font = `34px ${FONT_T}`;
        const tw = g.measureText(l.name).width, bw = tw + 36, bh = 52;
        const sc = 1 + amp * 0.08;
        const cx = Math.max(OX + bw / 2 + 8, Math.min(OX + PW - bw / 2 - 8, OX + fp.x * PW));
        const by = Math.max(bh + 12, (1 - fp.top) * PH - 12);
        g.save();
        g.translate(cx, by); g.scale(sc, sc);
        g.shadowColor = 'rgba(0,0,0,0.18)'; g.shadowBlur = 10; g.shadowOffsetY = 3;
        g.fillStyle = o.tile ? '#ffeac8' : 'rgba(255,253,248,0.95)';
        rrect(g, -bw / 2, -bh, bw, bh, 18); g.fill();
        g.shadowColor = 'transparent';
        g.beginPath(); g.moveTo(-9, -1); g.lineTo(9, -1); g.lineTo(0, 10); g.closePath(); g.fill();
        g.fillStyle = l.color; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(l.name, 0, -bh / 2 + 2);
        g.restore();
      }
      if (l.quiz) {
        // 문제: 그림을 어둡게 하고 문제와 보기 넷을 한꺼번에(앱의 전체 화면과 같게)
        g.fillStyle = o.tile ? 'rgba(43,25,14,0.8)' : 'rgba(20,21,26,0.78)'; g.fillRect(0, 0, W, PH);
      }
      if (l.title) {
        // 제목 화면
        g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, 0, W, PH);
        g.textAlign = 'center'; g.textBaseline = 'middle';
        g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 16;
        let fs = 84;
        g.font = `${fs}px ${FONT_T}`;
        while (g.measureText(o.title).width > PW - 120 && fs > 40) { fs -= 4; g.font = `${fs}px ${FONT_T}`; }
        g.fillStyle = '#fffdf8'; g.fillText(o.title, W / 2, PH / 2 - 20);
        if (o.sub) { g.font = `32px ${FONT_T}`; g.fillStyle = 'rgba(255,253,248,0.85)'; g.fillText(o.sub, W / 2, PH / 2 + 58); }
        g.shadowBlur = 0; g.shadowColor = 'transparent';
      }
      g.restore();
      if (l.quiz) drawQuiz(g, l.quiz, o.en);
      if (!l.title && !l.quiz) {
        // 자막: 그림 아래 띠에 두 줄까지. 읽는 낱말은 노랗게, 긴 문장은 읽는 줄을 따라 두 줄씩
        const fs = 33, lh = 42;
        const face = o.tile ? `${fs}px ${FONT_S}` : `500 ${fs}px ${FONT_S}`;
        g.font = face;
        let rows = wrapWords(g, p.words, W - 120);
        let cw = -1;
        if (speaking) for (let w = 0; w < p.words.length && p.words[w].t <= st; w++) cw = w;
        const max = subName ? 1 : 2;
        if (rows.length > max) {
          const at = speaking ? Math.max(0, rows.findIndex((row) => row.some((c) => c.i === cw))) : st > p.len ? rows.length - 1 : 0;
          rows = rows.slice(at - (at % max), at - (at % max) + max);
        }
        const lines2 = rows.length + (subName ? 1 : 0);
        let y = PH + (H - PH - lines2 * lh) / 2 + 2;
        g.textBaseline = 'top'; g.textAlign = 'center';
        if (subName) { g.font = `28px ${FONT_T}`; g.fillStyle = mixWhite(l.color, 0.42); g.fillText(l.name, W / 2, y); y += lh; }
        g.font = face;
        g.textAlign = 'left';
        const space = g.measureText(' ').width;
        for (const row of rows) {
          const rw = row.reduce((a, c, n) => a + c.ww + (n ? space : 0), 0);
          let x = (W - rw) / 2;
          for (const c of row) {
            g.fillStyle = c.i === cw ? HOT : INKC;
            g.fillText(p.words[c.i].s, x, y);
            x += c.ww + space;
          }
          y += lh;
        }
      }
      // 처음·끝 어둡게
      const fade = Math.max(0, 1 - tt / FADE, 1 - (total - tt) / FADE);
      if (fade > 0) { g.fillStyle = `rgba(0,0,0,${Math.min(1, fade).toFixed(3)})`; g.fillRect(0, 0, W, H); }
      const vf = new VideoFrame(cvs, { timestamp: Math.round((k * 1e6) / FPS), duration: Math.round(1e6 / FPS) });
      venc.encode(vf, { keyFrame: k % (FPS * 2) === 0 });
      vf.close();
      while (venc.encodeQueueSize > 6) await new Promise((r) => setTimeout(r, 4));
    }
    o.onProgress('frames', frames, frames);
    await venc.flush();
    await aenc.flush();
    if (encErr) throw encErr;
    muxer.finalize();
    return new Blob([target.buffer], { type: 'video/mp4' });
  } finally {
    for (const f of figs) { f.classList.remove('talk'); f.style.removeProperty('--amp'); }
    o.scene.stopRecord();
    for (const e of [venc, aenc]) { try { if (e.state !== 'closed') e.close(); } catch (_) { /* closed */ } }
  }
}
