// 효과음·자연 소리: 음원 파일 없이 Web Audio로 직접 만듦(받는 용량 없음).
// - 자연 소리: 배경(scene.bg)마다 바람·물·새·풀벌레·모닥불 소리를 작게 깔아 둠(듣는 동안만).
// - 효과음: 문장에 "쿵", "똑똑", "풍덩" 같은 낱말이 있으면, 그 낱말을 읽는 때에 맞춰 짧은 소리를 냄.
// 목소리가 나오는 동안에는 자연 소리를 줄임(배경음악과 같은 방식).

// 문장 → 효과음 이름. 앞에 있는 규칙이 먼저. 한 문장에 하나만.
const RULES = {
  ko: [
    ['thunder', /천둥|번개|우르르 ?쾅/], ['knock', /똑똑|노크|문을 (똑|두드)/], ['crash', /쾅|와장창|와르르|우당탕|와지끈/],
    ['splash', /풍덩|첨벙|퐁당/], ['thud', /쿵/], ['rain', /주룩|후드득|소나기|비가 (내|오|쏟|주)/],
    ['wind', /휘잉|휘이잉|쌩|윙윙|바람이 (세게|휙|쌩|휭)/], ['bell', /딩동|땡땡|땡그랑|종소리|종을 (치|울)|종이 울/],
    ['magic', /반짝반짝|뿅|짠!|(마법|요술)을 (부|걸|쓰)/], ['steps', /뚜벅|터벅|저벅|살금살금|사뿐/], ['rustle', /바스락|부스럭/],
    ['pop', /펑|뻥!/], ['drip', /뚝뚝|똑 똑|물방울/], ['creak', /삐걱|끼익|삐거덕/], ['bird', /짹짹|지지배배|새들이 (노래|지저)/],
    ['frog', /개굴/], ['tick', /째깍|똑딱/], ['fire', /타닥|활활|모닥불/],
  ],
  en: [
    ['thunder', /\bthunder|\blightning/i], ['knock', /\bknock/i], ['crash', /\bcrash|\bbang\b/i], ['splash', /\bsplash/i],
    ['thud', /\bthud|\bthump/i], ['rain', /\brain(ed|ing|drops?)?\b/i], ['wind', /\bwhoosh|\bwind (blew|howled|roared)/i],
    ['bell', /\bbells?\b|\bding\b/i], ['magic', /\bsparkl|\bpoof\b|\bmagic\b/i], ['steps', /\bfootsteps|\btiptoe/i],
    ['rustle', /\brustl/i], ['pop', /\bpop\b|\bboom\b/i], ['drip', /\bdrip/i], ['creak', /\bcreak/i],
    ['bird', /\btweet|\bchirp/i], ['frog', /\bcroak|\bribbit/i], ['tick', /\btick(-tock|s)?\b/i], ['fire', /\bcrackl/i],
  ],
};
// 효과음 이름과 그 낱말이 문장의 몇째 글자에 있는지
export function sfxOf(text, lang = 'ko') {
  for (const [name, re] of RULES[lang] || RULES.ko) {
    const m = re.exec(text);
    if (m) return { name, at: m.index };
  }
  return null;
}

const AMB_VOL = 0.22; // 자연 소리 전체
const AMB_DUCK = 0.11; // 목소리 나올 때
const FX_VOL = 0.17; // 효과음
const AHEAD = 1.2; // 자연 소리 미리 예약(초)

export function createSFX(getCtx) {
  let ctx = null;
  let noise = null; // 흰 소음 2초(되풀이)
  let ambDuck = null; // 자연 소리 줄이기
  let fxBus = null; // 효과음
  let amb = null; // 지금 자연 소리 { out, nodes, kinds, bg }
  let timer = 0;
  let on = true;
  let wx = null; // 날씨(비가 오면 자연 소리에 빗소리를 더함)
  const pending = new Set(); // 예약된 효과음(멈추면 끔)

  function graph() {
    if (ctx) return;
    ctx = getCtx();
    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const lim = ctx.createDynamicsCompressor();
    lim.threshold.value = -12; lim.ratio.value = 6; lim.attack.value = 0.003; lim.release.value = 0.2;
    lim.connect(ctx.destination);
    ambDuck = ctx.createGain();
    ambDuck.gain.value = AMB_VOL;
    ambDuck.connect(lim);
    fxBus = ctx.createGain();
    fxBus.gain.value = FX_VOL;
    fxBus.connect(lim);
  }

  // ---- 재료 ----
  const rnd = (a, b) => a + Math.random() * (b - a);
  function gainAt(dest, t, peak, attack, decay) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    g.connect(dest);
    return g;
  }
  function track(node, end) {
    pending.add(node);
    node.onended = () => pending.delete(node);
    node.start(Math.max(ctx.currentTime, end[0]));
    node.stop(end[1]);
    return node;
  }
  function tone(type, f0, f1, t, dur, dest, peak, attack = 0.005) {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    o.connect(gainAt(dest, t, peak, attack, dur));
    return track(o, [t, t + attack + dur + 0.05]);
  }
  function burst(t, dur, dest, peak, { type = 'bandpass', f = 1000, q = 1, f1 = f, attack = 0.004 } = {}) {
    const s = ctx.createBufferSource();
    s.buffer = noise;
    s.loop = true;
    const flt = ctx.createBiquadFilter();
    flt.type = type;
    flt.frequency.setValueAtTime(f, t);
    if (f1 !== f) flt.frequency.exponentialRampToValueAtTime(f1, t + dur);
    flt.Q.value = q;
    s.connect(flt);
    flt.connect(gainAt(dest, t, peak, attack, dur));
    return track(s, [t, t + attack + dur + 0.05]);
  }
  function chirp(t, dest, peak) { // 새: 짧게 오르내리는 높은 소리 몇 번
    const base = rnd(2400, 3600);
    const n = 2 + Math.floor(Math.random() * 4);
    for (let k = 0; k < n; k++) {
      const tt = t + k * rnd(0.09, 0.16);
      const up = Math.random() < 0.6;
      tone('sine', base * (up ? 0.85 : 1.25), base * (up ? 1.25 : 0.85), tt, rnd(0.05, 0.1), dest, peak);
    }
  }
  function cricket(t, dest, peak, f) { // 풀벌레: 아주 짧은 떨림 3~4번
    for (let k = 0; k < 3 + Math.floor(Math.random() * 2); k++) tone('sine', f, f, t + k * 0.055, 0.025, dest, peak, 0.004);
  }

  // ---- 효과음 ----
  const FX = {
    // 모래그림: 솔솔 뿌리기(pour), 쓱 쓸기(sweep), 손가락으로 사르륵 그리기(trace)
    pour(t, b) { for (let k = 0; k < 7; k++) burst(t + k * 0.12 + rnd(0, 0.05), 0.12, b, 0.1, { type: 'highpass', f: rnd(4200, 6500), attack: 0.03 }); },
    sweep(t, b) { for (const [d, len, p] of [[0, 0.75, 0.3], [0.7, 0.8, 0.26], [1.5, 0.7, 0.18]]) burst(t + d, len, b, p, { f: 2300, f1: 4600, q: 0.7, attack: 0.18 }); },
    trace(t, b) { for (let k = 0; k < 8; k++) burst(t + k * 0.5, 0.42, b, 0.17, { f: k % 2 ? 3800 : 2600, f1: k % 2 ? 2600 : 3800, q: 0.9, attack: 0.1 }); },
    knock(t, b) { for (let k = 0; k < 2; k++) { const tt = t + k * 0.2; burst(tt, 0.06, b, 0.9, { f: 900, q: 3 }); tone('sine', 190, 120, tt, 0.08, b, 0.7); } },
    thud(t, b) { tone('sine', 95, 42, t, 0.38, b, 1); burst(t, 0.12, b, 0.5, { type: 'lowpass', f: 400 }); },
    crash(t, b) {
      burst(t, 0.7, b, 0.8, { f: 3000, f1: 700, q: 0.8 });
      tone('sine', 80, 40, t, 0.3, b, 0.8);
      for (let k = 0; k < 5; k++) tone('triangle', rnd(1200, 4200), rnd(900, 3000), t + rnd(0, 0.15), rnd(0.1, 0.35), b, 0.18);
    },
    splash(t, b) {
      burst(t, 0.45, b, 0.8, { type: 'highpass', f: 900, attack: 0.01 });
      burst(t + 0.05, 0.6, b, 0.35, { f: 600, f1: 300, q: 0.7 });
      for (let k = 0; k < 4; k++) tone('sine', rnd(300, 500), rnd(900, 1400), t + 0.15 + k * rnd(0.05, 0.12), 0.04, b, 0.3);
    },
    thunder(t, b) {
      burst(t, 0.25, b, 0.7, { f: 1800, f1: 400, q: 0.5, attack: 0.01 });
      burst(t + 0.05, 2.6, b, 1, { type: 'lowpass', f: 320, f1: 90, attack: 0.15 });
      tone('sine', 60, 35, t + 0.1, 2.2, b, 0.6, 0.2);
    },
    wind(t, b) { burst(t, 1.4, b, 0.7, { f: 400, f1: 1500, q: 2, attack: 0.5 }); },
    bell(t, b) {
      [[1318, 0], [1046, 0.45]].forEach(([f, d]) => [1, 2.76, 5.4].forEach((m, k) => tone('sine', f * m, f * m, t + d, 1.6 / (k + 1), b, 0.45 / (k + 1))));
    },
    magic(t, b) { [1568, 1760, 2093, 2349, 2637, 3136, 3520].forEach((f, k) => { tone('sine', f, f, t + k * 0.05, 0.35, b, 0.25); tone('sine', f * 1.004, f * 1.004, t + k * 0.05, 0.35, b, 0.12); }); },
    steps(t, b) { for (let k = 0; k < 4; k++) { const tt = t + k * 0.36; burst(tt, 0.06, b, 0.6, { type: 'lowpass', f: 700 }); tone('sine', 130, 80, tt, 0.06, b, 0.5); } },
    rustle(t, b) { for (let k = 0; k < 9; k++) burst(t + k * rnd(0.04, 0.09), rnd(0.02, 0.06), b, rnd(0.2, 0.5), { type: 'highpass', f: 2500 }); },
    pop(t, b) { tone('sine', 700, 140, t, 0.08, b, 1); burst(t, 0.03, b, 0.6, { f: 2000 }); },
    drip(t, b) { for (let k = 0; k < 2; k++) tone('sine', 1100, 2300, t + k * 0.4, 0.05, b, 0.8, 0.002); },
    rain(t, b) {
      burst(t, 2.6, b, 0.45, { type: 'highpass', f: 1400, attack: 0.6 });
      for (let k = 0; k < 30; k++) burst(t + rnd(0, 2.6), 0.015, b, rnd(0.1, 0.3), { f: rnd(2500, 5000), q: 2 });
    },
    creak(t, b) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(180, t);
      o.frequency.linearRampToValueAtTime(260, t + 0.35);
      o.frequency.linearRampToValueAtTime(200, t + 0.7);
      const flt = ctx.createBiquadFilter(); flt.type = 'bandpass'; flt.frequency.value = 900; flt.Q.value = 4;
      o.connect(flt); flt.connect(gainAt(b, t, 0.5, 0.05, 0.7));
      track(o, [t, t + 0.8]);
    },
    bird(t, b) { chirp(t, b, 0.5); chirp(t + 0.6, b, 0.4); },
    frog(t, b) {
      for (let k = 0; k < 2; k++) {
        const tt = t + k * 0.32;
        const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(120, tt); o.frequency.linearRampToValueAtTime(95, tt + 0.16);
        const flt = ctx.createBiquadFilter(); flt.type = 'bandpass'; flt.frequency.value = 650; flt.Q.value = 3;
        o.connect(flt); flt.connect(gainAt(b, tt, 0.7, 0.02, 0.16));
        track(o, [tt, tt + 0.22]);
      }
    },
    tick(t, b) { for (let k = 0; k < 4; k++) tone('sine', k % 2 ? 2400 : 3000, k % 2 ? 2400 : 3000, t + k * 0.5, 0.02, b, 0.6, 0.001); },
    fire(t, b) { for (let k = 0; k < 14; k++) burst(t + rnd(0, 1.4), rnd(0.005, 0.02), b, rnd(0.2, 0.6), { type: 'highpass', f: 1800 }); burst(t, 1.4, b, 0.2, { type: 'lowpass', f: 300, attack: 0.3 }); },
  };

  // ---- 자연 소리(배경마다) ----
  // wind: [세기, 중심 주파수], 이어지는 소리 종류(birds/crickets/water/fire)와 빈도
  const AMB = {
    forest: { wind: [0.35, 1300], birds: [2.5, 7] },
    field: { wind: [0.3, 700], birds: [5, 12] },
    sky: { wind: [0.55, 500] },
    river: { wind: [0.15, 600], water: true, birds: [8, 16] },
    house: { fire: true },
    village: { wind: [0.18, 600], birds: [6, 14] },
    palace: { wind: [0.16, 450] },
    night: { wind: [0.15, 500], crickets: true },
  };
  function loopNoise(dest, type, f, q, peak) {
    const s = ctx.createBufferSource();
    s.buffer = noise;
    s.loop = true;
    s.loopStart = 0;
    s.playbackRate.value = rnd(0.9, 1.1);
    const flt = ctx.createBiquadFilter();
    flt.type = type; flt.frequency.value = f; flt.Q.value = q;
    const g = ctx.createGain();
    g.gain.value = peak;
    // 천천히 일렁이게: 아주 느린 떨림으로 크기와 높이를 바꿈
    const lfo = ctx.createOscillator();
    lfo.frequency.value = rnd(0.06, 0.14);
    const lg = ctx.createGain(); lg.gain.value = peak * 0.6;
    const lf = ctx.createGain(); lf.gain.value = f * 0.35;
    lfo.connect(lg); lg.connect(g.gain);
    lfo.connect(lf); lf.connect(flt.frequency);
    s.connect(flt); flt.connect(g); g.connect(dest);
    s.start(); lfo.start();
    return [s, lfo];
  }
  function startAmb(bg) {
    graph();
    const kind = AMB[bg] || AMB.field;
    if (amb && amb.bg === bg) return;
    stopAmb();
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, ctx.currentTime);
    out.gain.exponentialRampToValueAtTime(1, ctx.currentTime + 1.5);
    out.connect(ambDuck);
    const nodes = [];
    if (kind.wind) nodes.push(...loopNoise(out, 'bandpass', kind.wind[1], 0.8, kind.wind[0] * 0.25));
    if (kind.water) {
      nodes.push(...loopNoise(out, 'lowpass', 700, 0.5, 0.16));
      nodes.push(...loopNoise(out, 'bandpass', 2200, 1.5, 0.03));
    }
    if (kind.fire) nodes.push(...loopNoise(out, 'lowpass', 250, 0.5, 0.08));
    amb = { bg, out, nodes, kind, rain: null, next: { birds: ctx.currentTime + rnd(1, 3), crickets: ctx.currentTime + 0.5, water: ctx.currentTime + 0.3, fire: ctx.currentTime + 0.2 } };
    clearInterval(timer);
    timer = setInterval(tickAmb, 300);
    tickAmb();
    applyWx();
  }
  // 빗소리: 높은 소음을 자연 소리에 더하거나 서서히 뺌
  function applyWx() {
    if (!amb) return;
    if (wx === 'rain' && !amb.rain) {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(1, ctx.currentTime + 2);
      g.connect(amb.out);
      amb.rain = { g, nodes: [...loopNoise(g, 'highpass', 1700, 0.5, 0.2), ...loopNoise(g, 'lowpass', 500, 0.5, 0.08)] };
      amb.nodes.push(...amb.rain.nodes);
    } else if (wx !== 'rain' && amb.rain) {
      const { g, nodes } = amb.rain;
      amb.rain = null;
      g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.6);
      setTimeout(() => { nodes.forEach((n) => { try { n.stop(); } catch (_) { /* stopped */ } }); g.disconnect(); }, 3000);
    }
  }
  // 띄엄띄엄 나는 소리(새·풀벌레·물방울·장작)를 조금 앞서 예약
  function tickAmb() {
    if (!amb) return;
    const { kind, next, out } = amb;
    const until = ctx.currentTime + AHEAD;
    if (kind.birds) while (next.birds < until) { chirp(next.birds, out, rnd(0.05, 0.12)); next.birds += rnd(kind.birds[0], kind.birds[1]); }
    if (kind.crickets) while (next.crickets < until) { cricket(next.crickets, out, rnd(0.03, 0.06), Math.random() < 0.5 ? 4300 : 4700); next.crickets += rnd(0.5, 1.4); }
    if (kind.water) while (next.water < until) { tone('sine', rnd(350, 600), rnd(800, 1300), next.water, 0.04, out, rnd(0.03, 0.08)); next.water += rnd(0.2, 0.9); }
    if (kind.fire) while (next.fire < until) { burst(next.fire, rnd(0.004, 0.015), out, rnd(0.05, 0.25), { type: 'highpass', f: 2000 }); next.fire += rnd(0.05, 0.5); }
  }
  function stopAmb() {
    clearInterval(timer);
    timer = 0;
    if (!amb) return;
    const { out, nodes } = amb;
    amb = null;
    const t = ctx.currentTime;
    out.gain.cancelScheduledValues(t);
    out.gain.setValueAtTime(Math.max(out.gain.value, 0.0001), t);
    out.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
    setTimeout(() => { nodes.forEach((n) => { try { n.stop(); } catch (_) { /* stopped */ } }); out.disconnect(); }, 1000);
  }

  return {
    get enabled() { return on; },
    set enabled(v) { on = v; if (!v) { stopAmb(); this.cancel(); } },
    // 재생 상태가 바뀔 때마다 부름: 듣는 중이고 켜져 있으면 자연 소리, 아니면 서서히 멈춤
    sync(playing, bg) {
      if (on && playing) startAmb(bg || 'field');
      else stopAmb();
    },
    // 효과음 하나를 when(오디오 시각)에 냄
    play(name, when) {
      if (!on || !FX[name]) return;
      graph();
      FX[name](Math.max(when, ctx.currentTime + 0.01), fxBus);
    },
    // 날씨가 바뀜('rain'이면 빗소리)
    weather(kind) { wx = kind; if (ctx) applyWx(); },
    // 쪽 넘김: 종이가 스치는 소리(오디오를 이미 쓰는 중일 때만)
    page() {
      if (!on || !ctx || ctx.state !== 'running') return;
      const t = ctx.currentTime + 0.01;
      burst(t, 0.26, fxBus, 0.32, { f: 2600, f1: 900, q: 0.9, attack: 0.03 });
      burst(t + 0.16, 0.12, fxBus, 0.18, { type: 'lowpass', f: 900, attack: 0.01 });
    },
    // 멈추거나 다른 문장으로 건너뛰면 예약해 둔 효과음을 끔
    cancel() {
      for (const n of pending) { try { n.stop(); } catch (_) { /* not started */ } }
      pending.clear();
    },
    // 목소리가 t0~t1 동안 나옴 → 그동안 자연 소리를 줄임
    duck(t0, t1) {
      if (!ctx || !amb) return;
      const g = ambDuck.gain;
      g.cancelScheduledValues(t0);
      g.setTargetAtTime(AMB_DUCK, t0, 0.08);
      if (t1 - t0 > 0.3) g.setTargetAtTime(AMB_VOL, t1 + 0.25, 0.5);
    },
  };
}
