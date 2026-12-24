// 진달래꽃(시, 1925). 여섯 장. ko·en: 시작하는 본문 줄 번호
// 말하는 이 — 얼굴을 다 보이지 않음(뒷모습·손·옆얼굴), 쪽 진 머리, 흰 저고리와 짙은 치마    떠나는 이 — 두루마기에 보따리, 늘 뒷모습
// 붉은 모래는 진달래에만 씀. 산은 기암이 솟은 약산
export default (k) => {
  // ── 바탕 도구 ──
  const { K, L, RED, A, N, G, P, when } = k;
  const T1 = '#ddd6cb', T2 = '#b9b0a3', T3 = '#8b8175', T4 = '#574d43';
  let uid = 0;
  const line = (d, w = 4, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${w}" ${x}`);
  const ink = (c, w = 2.8) => `fill="${c}" stroke="${c === K ? L : K}" stroke-width="${c === K ? 1.8 : w}"`;
  const fill = (d, c = K, o = 1) => P(d, `fill="${c}" opacity="${o}"`);
  const dot = (x, y, r, c = K, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`;
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const rnd = (i, s = 1) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
  const f1 = (v) => +v.toFixed(1);
  // 빛 번짐, 위아래로 옅어지는 면, 안개 낀 산줄기
  const glow = (x, y, r, o = 0.9, c = '#fff') => { const id = `g${uid++}`; return `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset=".45" stop-color="${c}" stop-opacity="${o * 0.45}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`; };
  const fade = (d, o0, o1, c = K, flat = false) => { const id = `g${uid++}`; return `<linearGradient id="${id}" x1="0" y1="0" x2="${flat ? 1 : 0}" y2="${flat ? 0 : 1}"><stop offset="0" stop-color="${c}" stop-opacity="${o0}"/><stop offset="1" stop-color="${c}" stop-opacity="${o1}"/></linearGradient>${P(d, `fill="url(#${id})"`)}`; };
  const edge = (y, amp, s, x0 = -40, x1 = 1240, st = 40) => { let d = ''; for (let x = x0; x <= x1; x += st) d += `${d ? 'L' : 'M'}${x},${f1(y - amp * (0.55 * Math.sin(x * 0.0062 + s) + 0.3 * Math.sin(x * 0.0151 + s * 2.3) + 0.15 * Math.sin(x * 0.041 + s * 5)))}`; return d; };
  const ridge = (y, amp, s, o = 0.4, h = 260) => fade(`${edge(y, amp, s)} V${y + h} H-40Z`, o, 0);
  const land = (y, c = K, amp = 6, s = 1) => fill(`${edge(y, amp, s)} V715 H-40Z`, c);
  const slow = (inner, dx = 14, dy = 0) => A(inner, { t: [[0, 0], [dx, dy]] });
  const cloud = (x, y, w, o = 0.16) => slow(fill(`M${x},${y} q${w * 0.2},-${w * 0.09} ${w * 0.45},-${w * 0.05} q${w * 0.3},-${w * 0.07} ${w * 0.55},${w * 0.05} q-${w * 0.5},${w * 0.05} -${w},0Z`, K, o), 26);
  const shade = (x, y, l, w = 26, o = 0.35) => fill(`M${x - w},${y} L${x + l - w * 0.4},${y + 34} H${x + l + w * 0.6} L${x + w},${y}Z`, K, o);
  // 마른 나무: 가지 끝 자리를 tip 으로 넘김
  const bare = (x, y, len, a, w, n, s, tip, c = K) => { let d = ''; const go = (x0, y0, l, r, v, q, i) => { const x1 = x0 + l * Math.cos(r), y1 = y0 + l * Math.sin(r), b = (rnd(i, s) - 0.5) * l * 0.3; d += line(`M${f1(x0)},${f1(y0)} Q${f1((x0 + x1) / 2 + b)},${f1((y0 + y1) / 2 + b * 0.4)} ${f1(x1)},${f1(y1)}`, f1(v), c); if (tip && q < 3) d += tip(f1(x1), f1(y1), i, q); if (q) { go(x1, y1, l * (0.68 + rnd(i, s + 2) * 0.16), r - 0.28 - rnd(i, s + 3) * 0.42, v * 0.66, q - 1, i * 2 + 1); go(x1, y1, l * (0.62 + rnd(i, s + 4) * 0.2), r + 0.24 + rnd(i, s + 5) * 0.46, v * 0.62, q - 1, i * 2 + 2); } }; go(x, y, len, a, w, n, 1); return d; };
  // ── 사람(키 330, 일곱 등신) ── 팔·다리는 끝점 [x, y, 굽는 쪽]만 주면 저절로 굽음. view q 살짝 옆·s 옆·b 뒤
  const seg = (p, w, c) => { const d = `M${p.map((q) => `${f1(q[0])},${f1(q[1])}`).join(' L')}`; return line(d, w + (c === K ? 3.4 : 5.4), c === K ? L : K) + line(d, w, c); };
  const bend = (a, b, l) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, h = Math.sqrt(Math.max(0, l * l - (d * d) / 4)) * (b[2] ?? 1); return [a, [a[0] + dx / 2 - (dy / d) * h, a[1] + dy / 2 + (dx / d) * h], [b[0], b[1]]]; };
  const FACE = {
    q: 'M-17,-6 C-18,-22 -8,-28 3,-28 C15,-28 20,-18 19,-5 C19,8 13,22 5,25 C-4,23 -16,10 -17,-6Z',
    s: 'M-14,-10 C-14,-24 -2,-28 7,-27 C15,-25 17,-17 16,-10 L21,1 L16,4 L17,9 L15,11 L16,15 C16,21 11,24 5,22 L-3,16 C-10,10 -14,2 -14,-10Z',
    b: 'M-17,-6 C-18,-22 -8,-28 2,-28 C14,-28 20,-18 19,-5 C18,10 12,18 2,20 C-8,18 -16,8 -17,-6Z',
  };
  const HAIR = {
    short: { q: 'M-17,4 C-24,-18 -14,-34 4,-33 C21,-32 26,-18 21,-3 C19,-10 17,-14 13,-17 L7,-12 L3,-17 L-3,-12 L-7,-16 C-12,-10 -14,-4 -14,3Z', s: 'M17,-13 C18,-28 5,-34 -5,-32 C-18,-30 -21,-14 -17,-1 L-12,9 L-7,5 C-7,0 -6,-5 -3,-8 L3,-10 L7,-16 L11,-12Z', b: 'M-18,0 C-23,-20 -14,-34 1,-34 C17,-34 24,-20 20,0 C18,10 12,17 8,17 H-5 C-11,15 -16,10 -18,0Z' },
    part: { q: 'M-17,2 C-24,-18 -14,-33 4,-33 C20,-33 26,-18 20,-4 C19,-11 18,-15 15,-18 C6,-15 -4,-18 -8,-24 C-9,-16 -13,-10 -14,2Z', s: 'M17,-15 C17,-29 4,-33 -5,-32 C-18,-30 -21,-14 -17,-1 L-12,8 L-7,4 C-7,-1 -6,-6 -2,-10 C4,-13 12,-13 17,-15Z', b: 'M-18,0 C-23,-20 -14,-33 1,-33 C17,-33 24,-20 20,0 C18,10 12,15 8,15 H-5 C-11,13 -16,10 -18,0Z' },
    tied: { q: 'M-17,5 C-24,-16 -14,-33 4,-33 C21,-32 26,-16 21,3 C20,-8 16,-16 6,-23 C-3,-17 -13,-9 -14,4Z', s: 'M13,-22 C6,-33 -8,-32 -15,-23 C-22,-12 -20,4 -13,12 C-7,13 -4,6 -3,0 C0,-8 8,-14 15,-18Z', b: 'M-18,0 C-23,-20 -14,-33 1,-33 C17,-33 24,-20 20,0 C18,12 10,18 2,18 C-8,18 -16,12 -18,0Z' },
    bob: { q: 'M-20,16 C-27,-18 -15,-34 4,-34 C23,-33 28,-16 23,16 C19,16 18,8 19,-4 C17,-10 15,-13 12,-15 C3,-12 -6,-12 -12,-15 C-15,-6 -14,8 -14,17Z', s: 'M16,-13 C17,-29 4,-34 -6,-32 C-21,-29 -24,-10 -20,17 C-14,20 -7,19 -3,16 C-1,4 -2,-4 2,-10 C7,-13 12,-13 16,-13Z', b: 'M-21,17 C-27,-20 -14,-34 1,-34 C18,-34 28,-20 23,17 C10,21 -10,21 -21,17Z' },
  };
  const EYE = { calm: 'M-5,-2 q4,-3.5 8,0 M9,-2 q4,-3.5 8,0', down: 'M-5,-2 q4,3.5 8,0 M9,-2 q4,3.5 8,0', smile: 'M-5,-1 q4,-4.500 8,0 M9,-1 q4,-4.500 8,0' };
  const face = ({ view = 'q', mood = 'calm', hair = 'short', hairC = K, blush = 0, on = '', back = '', lip = '' } = {}) => {
    const lid = { sad: 'calm', angry: 'calm', talk: 'calm', shock: 'calm', laugh: 'smile', cry: 'calm', shut: 'down' }[mood] || mood, open = ['calm'].includes(lid);
    const q = view === 'q', brow = { angry: 'M-6,-12 L3,-9 M10,-9 L18,-12', sad: 'M-6,-9 L2,-12 M10,-12 L18,-9', cry: 'M-6,-9 L2,-12 M10,-12 L18,-9', shock: 'M-6,-14 q4,-3 8,-1 M10,-15 q4,-2 8,1' }[mood] || 'M-6,-10 q4,-3 8,-1 M10,-11 q4,-2 8,1';
    const mouth = { smile: 'M1,13 q5,4 10,-1', talk: 'M3,12 q4,-2 8,0 q-4,6 -8,0', laugh: 'M1,11 q5,1 10,0 q-4,9 -10,0', angry: 'M2,15 q5,-3 9,0', sad: 'M3,15 q4,-3 8,0', cry: 'M3,15 q4,-3 8,0', shock: 'M5,13 q3,-3 5,0 q-2,5 -5,0' }[mood] || 'M3,13 q4,1.500 8,0';
    const feat = q ? line(EYE[lid], 2.3) + (open ? dot(0, -0.8, 2.3) + dot(13.5, -0.8, 2.3) : '') + line(brow, 1.9) + line('M8,0 l2,6 l-3.500,1', 1.6) + line(mouth, 2) + (blush ? dot(-6, 6, 4.5, RED, blush) + dot(15, 6, 3.6, RED, blush) : '') + (mood === 'cry' ? P('M-3,3 q4,6 0,8 q-4,-2 0,-8Z', `fill="${L}" stroke="${K}" stroke-width="1.5"`) : '')
      : view === 's' ? line(lid === 'down' ? 'M6,-4 q4,3 8,0' : 'M6,-5 q4,-3 8,0', 2.3) + (open ? dot(11, -3.8, 2.2) : '') + line(mood === 'angry' ? 'M5,-13 L14,-9' : mood === 'sad' || mood === 'cry' ? 'M5,-10 L13,-13' : 'M5,-12 q4,-3 9,0', 1.9) + line(mood === 'smile' ? 'M9,13 q4,1 6,-3' : mood === 'talk' ? 'M10,10 l6,-1 M11,14 l5,-1' : 'M10,12 h6', 1.9) + (blush ? dot(6, 6, 4.2, RED, blush) : '') + (mood === 'cry' ? P('M11,1 q4,6 0,8 q-4,-2 0,-8Z', `fill="${L}" stroke="${K}" stroke-width="1.5"`) : '') : '';
    const h = (HAIR[hair] || HAIR.tied)[view];
    return `${back}${P(FACE[view], ink(L, 2.6))}${feat}${lip}${h && hair !== 'none' ? P(h, hairC === K ? `fill="${K}"` : ink(hairC, 2.4)) : ''}${view === 's' ? `<ellipse cx="-5" cy="0" rx="3.4" ry="5" ${ink(L, 2)}/>` : ''}${on}`;
  };
  const fig = (o = {}) => {
    const { view = 'q', c = T2, c2 = T4, hem = -150, kind = 'pants', sw = 46, wy = -158, arm = [31, -150, -1], arm2 = [-33, -150, 1], legs = [[-13, -8, 0.2], [15, -8, 0.2]], hip = [0, 0], lean = 0, hd = 0, hs = 1, w = 1, aw = 15, lw = 23, skin2 = '', deco = '', under = '', behind = '', hold = '', hold2 = '', shoe = K, neck = '', front = '', low: over = '', ...f } = o;
    const [hx, hy] = hip, X = (v) => f1(v * w), hand = (p) => { const [, e, h] = p, d = Math.hypot(h[0] - e[0], h[1] - e[1]) || 1, u = [(h[0] - e[0]) / d, (h[1] - e[1]) / d]; return seg([[h[0] - u[0] * 2, h[1] - u[1] * 2], [h[0] + u[0] * 9, h[1] + u[1] * 9]], 9, L); };
    const limb = (s, e, it) => { if (!e) return ''; const p = bend(s, e, 53); return hand(p) + seg(p, aw, c) + (it ? G(p[2][0], p[2][1], it) : ''); };
    const foot = (x, y) => (view === 'b' ? `<ellipse cx="${x}" cy="${y + 4}" rx="10" ry="7" ${ink(shoe, 2)}/>` : P(`M${x - 9},${y - 5} h15 q14,4 15,13 h-30Z`, ink(shoe, 2)));
    const leg = (x, e) => foot(e[0], e[1]) + seg(bend([hx + X(x), -158 + hy], e, 78), lw, c2);
    const low = kind === 'pants' ? leg(-10, legs[0]) + leg(10, legs[1])
      : kind === 'lap' ? foot(hx + 52, -8) + foot(hx + 34, -8) + P(`M${hx - 24},${wy + hy} C${hx - 40},${hy - 150} ${hx - 34},${hy - 122} ${hx - 14},${hy - 118} L${hx + 22},${hy - 112} L${hx + 20},-14 Q${hx + 48},-4 ${hx + 78},-14 C${hx + 84},${hy - 120} ${hx + 82},${hy - 158} ${hx + 56},${hy - 162} L${hx + 22},${wy + hy}Z`, ink(c2)) + line(`M${hx + 38},${hy - 134} L${hx + 40},-20 M${hx + 58},${hy - 140} L${hx + 62},-20 M${hx - 10},${hy - 140} L${hx + 36},${hy - 146}`, 1.8, c2 === K ? L : K, 'opacity=".6"')
      : foot(-14, -8) + foot(12, -8) + P(`M${X(-19)},${wy} C${X(-24)},${wy * 0.6} ${-sw},-50 ${-sw - 2},-12 Q0,-2 ${sw + 4},-12 C${sw},-50 ${X(26)},${wy * 0.6} ${X(20)},${wy}Z`, ink(c2)) + rep(4, (i) => line(`M${X(-10 + i * 7)},${wy + 14} Q${f1((-0.42 + i * 0.28) * sw)},-80 ${f1((-0.62 + i * 0.42) * sw)},-18`, 1.8, c2 === K ? L : K, 'opacity=".6"'));
    const torso = P(`M-9,-273 C-18,-268 ${X(-26)},-267 ${X(-29)},-254 C${X(-29)},-225 ${X(-21)},-200 ${X(-25)},${hem} Q0,${hem + 6} ${X(25)},${hem} C${X(21)},-200 ${X(29)},-225 ${X(29)},-254 C${X(26)},-267 18,-268 9,-273Z`, ink(c));
    const nk = P('M-7,-284 L-8,-268 Q0,-262 8,-268 L7,-284Z', ink(L, 2.2));
    return `${under}${low}${over}<g transform="translate(${hx},${hy}) rotate(${lean},0,-158)">${behind}${limb([X(-22), -250], arm2, hold2)}${torso}${deco}${nk}${neck}<g transform="translate(0,-297) rotate(${hd}) scale(${f1(hs * 1.1)})">${face({ view, ...f })}</g>${front}${limb([X(22), -250], arm, hold)}</g>`;
  };
  // 그림자만 남김
  const dark = (inner, o = 0.6) => { const id = `g${uid++}`; return `<filter id="${id}"><feColorMatrix values="0 0 0 0 .1 0 0 0 0 .06 0 0 0 0 .04 0 0 0 1 0"/></filter><g filter="url(#${id})" opacity="${o}">${inner}</g>`; };
  const who = (n, x, y, g, s = 1, d = 1, top = 345) => G(x, y, g, s, d) + (n ? N(n, x, Math.max(70, Math.round(y - top * s))) : '');
  const SC = (ko, en, sky, light, draw) => ({ ko, en, sky, light, draw });
  // ── 이 이야기의 것 ──
  const bloom = (x, y, r, i = 0, o = 1) => `<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(rnd(i, 5) * 72)})" opacity="${o}">${rep(5, (j) => `<ellipse cx="0" cy="${f1(-r * 0.58)}" rx="${f1(r * 0.42)}" ry="${f1(r * 0.6)}" transform="rotate(${j * 72})" fill="${RED}"/>`)}${r > 9 ? rep(5, (j) => `<g transform="rotate(${j * 72 + 20})">${line(`M0,0 L0,${f1(-r * 0.8)}`, r * 0.07, L)}</g>`) : ''}</g>`;
  const petal = (x, y, r, i) => P(`M0,${-r} C${r},${-r * 0.7} ${r * 0.8},${r * 0.7} 0,${r} C${-r * 0.8},${r * 0.7} ${-r},${-r * 0.7} 0,${-r}Z`, `fill="${RED}" transform="translate(${f1(x)},${f1(y)}) rotate(${f1(rnd(i, 6) * 360)}) scale(${f1(0.5 + rnd(i, 7) * 0.6)},1)"`);
  const fall = (n, x0, x1, y0, y1, r, s = 1) => A(rep(n, (i) => petal(x0 + rnd(i, s) * (x1 - x0), y0 + rnd(i, s + 1) * (y1 - y0), r * (0.7 + rnd(i, s + 2) * 0.6), i + s)), { t: [[0, 0], [-16, 22]] });
  const twig = (x, y, l, a, s, r = 12) => slow(bare(x, y, l, a, 8, 4, s, (u, v, i, q) => (rnd(i, s) > 0.22 ? bloom(u, v, r * (0.7 + rnd(i, 4) * 0.5), i) : '')), 5, 3);
  const bun = `<circle cx="-15" cy="11" r="9" fill="${K}"/>${line('M-29,8 L-3,16', 3.4, T2)}`;
  const she = (o = {}) => fig({ kind: 'skirt', c: L, c2: T4, hem: -208, wy: -212, sw: 52, aw: 17, hair: 'tied', shoe: T1, ...(o.view === 'b' ? { on: `<circle cx="1" cy="14" r="10" ${ink(K)}/>${line('M-16,13 L18,15', 3.4, T2)}` } : { back: bun, neck: line('M-7,-270 L9,-232 M8,-270 L-2,-250 M9,-232 l12,34 M9,-232 l0,30', 2.8) }), ...o });
  const he = (o = {}) => fig({ view: 'b', kind: 'skirt', c: L, c2: L, hem: -150, wy: -160, sw: 38, aw: 18, hair: 'part', deco: P('M-20,-250 L26,-190 L18,-180 L-26,-238Z', ink(T3, 2)) + `<ellipse cx="6" cy="-212" rx="27" ry="19" ${ink(T3)} transform="rotate(40,6,-212)"/>`, ...o });
  const crag = (o = 1) => `<g opacity="${o}">${fade('M560,470 L600,330 L640,300 L664,196 L700,176 L722,232 L760,214 L790,140 L826,112 L858,176 L880,250 L916,232 L946,300 L990,330 L1050,470Z', 0.75, 0.12)}${line('M664,200 L680,290 L666,360 M790,144 L800,240 L784,330 M826,116 L840,220 M916,236 L910,320 M722,234 L728,300 M600,332 L620,400 M946,302 L950,370', 3, L)}</g>`;
  const choga = P('M-108,0 V-74 H108 V0Z', ink(T2)) + P('M-24,0 V-62 H24 V0Z', ink(L)) + line('M0,-62 V0 M-24,-30 H24', 2) + P('M-146,-62 C-128,-118 -70,-158 0,-160 C72,-158 130,-118 148,-62 Q0,-88 -146,-62Z', ink(T3)) + line('M-60,-146 L-84,-76 M0,-158 V-84 M60,-146 L84,-76 M-112,-104 Q0,-130 112,-104', 2);
  const road = (d, c = L) => fill(d, c);
  return [
    // 사립문에 기대어 빈 길을 보는 뒷모습. 먼 데 약산
    SC([0], [0], 'dawn', [0.62, 0.3], () => `${glow(780, 230, 470, 0.95)}${G(0, 40, crag(0.5))}${rep(30, (i) => dot(610 + rnd(i, 1) * 400, 440 + rnd(i, 2) * 60, 3.4, RED, 0.6))}${ridge(420, 50, 3, 0.36)}${cloud(300, 120, 460)}${cloud(860, 90, 300)}
${land(486, T2, 8, 2)}${land(600, T3, 6, 4)}${road('M380,715 C470,620 700,600 720,556 C736,520 640,512 700,488 L712,488 C672,512 800,520 790,560 C780,620 640,640 620,715Z', T1)}
${G(150, 560, choga, 1.5)}${line('M330,600 V212 M520,600 V216', 13)}${line('M312,230 H540', 9)}${G(330, 300, P('M0,14 L-66,40 V250 L0,256Z', ink(T3)) + line('M-14,20 V252 M-32,28 V250 M-50,36 V250 M0,90 L-66,104 M0,180 L-66,184', 3))}
${G(446, 624, she({ view: 'b', arm: [66, -236, 1], hd: 4 }), 1.04)}`),
    // 영변 약산에 핀 진달래, 비탈에서 꽃을 따는 작은 사람
    SC([4], [8], 'day', [0.6, 0.25], () => `${glow(800, 170, 480, 0.95)}<g transform="translate(-560,-60) scale(1.42)">${crag()}</g>${cloud(60, 110, 360)}${cloud(900, 300, 420, 0.12)}
${fill('M-40,470 C140,420 320,440 480,500 S900,600 1240,470 V715 H-40Z', T3)}${fill('M-40,600 C240,520 520,640 760,610 S1100,560 1240,590 V715 H-40Z', K)}
${rep(120, (i) => { const x = rnd(i, 21) * 1200, y = 470 + rnd(i, 22) * 130 + (x > 420 && x < 820 ? 40 : 0); return bloom(x, y, 7 + (y - 460) * 0.075, i, 0.95); })}
${G(660, 560, she({ view: 's', arm: [54, -190, -1], arm2: [30, -196, -1], lean: 12, hold2: rep(7, (i) => bloom(-6 + rnd(i, 1) * 34, -20 + rnd(i, 2) * 26, 10, i)) }), 0.62)}
${twig(-20, 690, 150, -0.9, 3, 19)}${twig(1230, 700, 150, -2.2, 6, 19)}`),
    // 한 아름 따다 가실 길에 뿌리는 손
    SC([6], [10], 'day', [0.5, 0.35], () => `${glow(620, 260, 560, 0.95)}${ridge(330, 50, 5, 0.22)}${land(470, T1, 6, 2)}${fill('M380,715 C480,560 590,500 604,452 L640,452 C660,500 860,560 1010,715Z', L)}${line('M380,715 C480,560 590,500 604,452 M640,452 C660,500 860,560 1010,715', 3, T3)}
${rep(46, (i) => { const y = 480 + rnd(i, 2) * 190, w = (y - 440) * 1.05; return petal(640 + (rnd(i, 1) - 0.42) * w * 1.6, y, 5 + (y - 460) * 0.05, i); })}${fall(20, 560, 980, 300, 520, 13, 3)}
${G(150, 1010, she({ view: 's', c: L, arm: null, arm2: null, mood: 'down', hd: 8 }), 2.6)}
${line('M200,372 L400,452 L590,330', 62)}${line('M200,372 L400,452 L590,330', 53, L)}${P('M560,352 L584,300 C612,282 650,276 690,262 C704,266 700,278 684,284 L664,292 L716,280 C730,282 728,296 712,300 L672,310 L718,306 C730,310 726,322 710,324 L664,332 L700,334 C708,340 700,350 688,350 C650,356 610,374 590,372Z', ink(L, 4.500))}
${bloom(700, 236, 24, 1)}${bloom(742, 318, 21, 2)}${petal(770, 262, 14, 3)}${petal(736, 370, 15, 4)}
${G(290, 500, P('M-120,40 C-96,-40 60,-60 130,-10 C120,60 30,110 -40,104 C-90,100 -118,80 -120,40Z', ink(T2, 4)) + rep(22, (i) => bloom(-88 + rnd(i, 1) * 190, -34 + rnd(i, 2) * 46 - 10, 21, i)))}`),
    // 꽃을 사뿐히 밟고 가는 걸음
    SC([8], [12], 'day', [0.5, 0.2], () => `${glow(600, 200, 620, 0.95)}${fade('M-40,300 H1240 V715 H-40Z', 0.05, 0.42)}
${line('M-40,470 C300,440 800,450 1240,420 M-40,610 C400,600 800,610 1240,590', 3, T3, 'opacity=".5"')}
${rep(44, (i) => bloom(rnd(i, 11) * 1200, 470 + rnd(i, 12) * 170, 15 + rnd(i, 12) * 12, i, 0.95))}
${shade(480, 590, 300, 60, 0.28)}${shade(800, 520, 260, 50, 0.24)}
${P('M690,-20 C680,140 700,260 726,330 L716,420 H812 L824,330 C850,240 860,120 856,-20Z', ink(L, 4.5))}${line('M770,-20 C764,120 770,230 778,320', 3, T3)}${line('M724,338 H814', 9, T4)}${P('M716,404 C700,440 706,470 716,484 H800 C850,488 902,484 906,468 C900,440 850,430 812,404 Q764,418 716,404Z', ink(L, 4.500))}${P('M708,462 C704,486 712,496 730,496 H880 C906,496 914,480 904,466 C860,484 760,482 708,462Z', ink(K))}
${A(`<g transform="rotate(-16,430,520)">${P('M380,-60 C370,160 384,330 404,410 L396,492 H494 L510,408 C540,300 556,120 548,-60Z', ink(L, 4.5))}${line('M464,-40 C456,160 460,290 462,392', 3, T3)}${line('M404,412 H500', 9, T4)}${P('M396,478 C380,516 386,548 396,562 H486 C540,566 592,560 596,544 C590,514 536,504 494,478 Q446,494 396,478Z', ink(L, 4.5))}${P('M388,540 C384,566 392,576 410,576 H568 C596,576 606,558 594,544 C550,562 440,560 388,540Z', ink(K))}</g>`, { r: [0, 2.5], o: [560, 570] })}
${rep(9, (i) => bloom(120 + i * 130, 634 + rnd(i, 3) * 16, 24, i + 60))}`),
    // 꽃길 끝으로 멀어지는 이
    SC([12], [16], 'dusk', [0.62, 0.3], () => `${glow(760, 250, 440, 0.95)}${ridge(300, 80, 2, 0.36)}${ridge(370, 50, 6, 0.4)}${cloud(120, 130, 480)}${cloud(780, 90, 360)}
${land(410, T2, 8, 1)}${road('M250,715 C420,600 820,560 800,500 C784,456 700,450 744,412 L760,412 C730,452 860,452 868,502 C876,580 640,620 620,715Z', L)}
${rep(80, (i) => { const C = [[416, 750], [450, 776], [480, 820], [510, 836], [540, 806], [570, 724], [600, 624], [640, 520], [700, 436]], v = rnd(i, 31) * 7.99, j = Math.floor(v), u = v - j, y = C[j][0] + u * (C[j + 1][0] - C[j][0]), q = (y - 412) / 290; return bloom(C[j][1] + u * (C[j + 1][1] - C[j][1]) + (rnd(i, 32) - 0.5) * (14 + q * 250), y, 3.5 + q * 16, i); })}
${shade(806, 500, -90, 12, 0.3)}${A(G(806, 502, he(), 0.46), { t: [[0, 0], [-3, -5]] })}
${twig(-20, 60, 140, 0.5, 5, 15)}${line('M1130,715 V300', 15)}${line('M1130,330 H1240', 9)}`),
    // 울지 않겠다는 옆얼굴, 날리는 꽃잎
    SC([14], [18], 'late', [0.4, 0.4], () => `${glow(420, 300, 520, 0.95)}${ridge(430, 60, 4, 0.36)}${line('M-20,560 C260,540 420,520 560,470', 9, L)}${rep(16, (i) => dot(20 + i * 34, 560 - i * 5 + rnd(i, 2) * 10, 5, RED))}
${fall(34, 60, 1180, 60, 600, 14, 9)}${twig(1230, 30, 150, 2.6, 8, 17)}
${G(800, 1210, she({ view: 's', mood: 'down', hd: -4, arm: null, arm2: null }), 3.5, -1)}`),
  ];
};
