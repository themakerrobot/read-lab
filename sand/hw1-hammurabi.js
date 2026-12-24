// 함무라비 법전 읽기(루브르의 돌기둥 앞, 그리고 약 3,800년 전 바빌론). 열 장. ko·en: 시작하는 본문 줄 번호
// 해설사 — 단발, 목에 건 표찰, 긴 재킷    지우 — 뒤로 묶은 머리, 어깨 가방    태오 — 더벅머리, 후드 옷
// 옛날을 말하는 장은 세 사람의 뒷모습을 화면 앞에 두어 전시실에서 그 장면을 바라보는 구도로 이음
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
  const guide = (o = {}) => fig({ hair: 'bob', c: T4, c2: K, hem: -138, lw: 20, deco: o.view === 'b' ? '' : P('M-9,-272 L0,-214 L9,-272Z', ink(L, 2)) + line('M-8,-270 L2,-206 M8,-270 L2,-206', 2.4, L) + P('M-6,-206 h16 v20 h-16Z', ink(L, 2)), ...o });
  const jiu = (o = {}) => fig({ hair: 'tied', c: L, c2: T3, hem: -146, lw: 21, w: 0.92, back: line('M-14,-6 C-34,-2 -32,24 -26,40', 12), deco: line('M-20,-262 L24,-168', 6, T4), ...(o.view === 'b' ? { on: line('M1,-6 C5,14 -2,26 2,44', 13) + line('M-7,0 h16', 5, RED) } : {}), ...o });
  const taeo = (o = {}) => fig({ hair: 'short', c: T3, c2: T4, hem: -146, aw: 18, deco: P('M-17,-268 C-20,-240 20,-240 17,-268 C8,-256 -8,-256 -17,-268Z', ink(T2, 2.4)) + (o.view === 'b' ? '' : line('M-4,-250 v18 M6,-250 v16', 2)), ...o });
  // 쐐기 글자 줄(읽을 수 없는 무늬)
  const wedge = (x0, x1, y0, y1, gap, s = 1, c = L, z = 1) => rep(Math.floor((y1 - y0) / gap), (r) => rep(Math.floor((x1 - x0) / (13 * z)), (i) => { const x = f1(x0 + i * 13 * z + rnd(i + r * 40, s) * 3), y = f1(y0 + r * gap), t = Math.floor(rnd(i + r * 40, s + 1) * 4), v = (a) => f1(a * z); return P([`M${x},${y} l${v(6)},0 l${v(-3)},${v(10)}Z`, `M${x},${y} l0,${v(6)} l${v(10)},${v(-3)}Z`, `M${v(8) + x},${y} l${v(-7)},${v(5)} l${v(7)},${v(4)} l${v(-3)},${v(-4)}Z`, `M${x},${y} l${v(5)},0 l${v(-2)},${v(9)}Z M${f1(x + 6 * z)},${y} l${v(5)},0 l${v(-2)},${v(9)}Z`][t], `fill="${c}"`); }));
  const relief = `${P('M-62,-10 V-88 M-62,-88', ink(L))}${G(34, -8, P('M-30,-52 H26 V0 H-30Z', ink(T2, 1.8)) + line('M-30,-38 H26 M-30,-24 H26 M-30,-12 H26', 1.5) + P('M-20,-104 C-28,-80 -26,-60 -24,-48 L-40,-44 L-42,0 H-14 L-8,-34 L22,-46 C22,-70 18,-92 8,-104Z', ink(L, 2)) + line('M-26,-60 L20,-54 M-40,-30 L-14,-26 M-41,-14 L-12,-12 M-22,-76 H16', 1.5) + line('M-14,-92 L-46,-84', 7, K) + line('M-14,-92 L-46,-84', 4.5, L) + `<circle cx="-56" cy="-88" r="8" fill="none" stroke="${L}" stroke-width="3"/>` + line('M-50,-104 L-46,-66', 3, L) + `<ellipse cx="-6" cy="-118" rx="10" ry="12" ${ink(L, 2)}/>` + P('M-14,-112 C-16,-98 -10,-90 -4,-92 L2,-106Z', `fill="${K}"`) + P('M-18,-126 L-10,-146 L4,-146 L10,-126Z', ink(L, 2)) + line('M-16,-132 H8 M-13,-139 H6', 1.5) + line('M4,-100 l12,-16 M8,-96 l16,-10 M10,-90 l18,-4', 3, L))}${G(-44, -8, P('M-14,-96 C-20,-60 -20,-20 -20,0 H18 C18,-30 16,-70 10,-96Z', ink(L, 2)) + line('M-12,-80 L14,-20 M-16,-50 L10,0', 1.5) + `<ellipse cx="0" cy="-110" rx="9" ry="11" ${ink(L, 2)}/>` + P('M-2,-104 C0,-92 8,-90 10,-94 L8,-106Z', `fill="${K}"`) + P('M-13,-114 C-12,-128 12,-128 12,-114Z', ink(T1, 2)) + line('M6,-84 L20,-90 L10,-104', 6, K) + line('M6,-84 L20,-90 L10,-104', 3.6, L))}`;
  // 검은 돌기둥: 위에 왕과 신의 돋을새김, 아래에 쐐기 글자. 바닥 원점, 높이 430
  const stele = `${P('M-84,0 C-90,-120 -86,-240 -80,-330 C-78,-400 -46,-432 4,-430 C56,-428 80,-396 82,-330 C88,-230 90,-110 86,0Z', ink(K))}${G(0, -276, relief, 0.92)}${line('M-80,-274 H82', 3, L)}${wedge(-72, 72, -262, -14, 14, 2, T2, 0.72)}`;
  const hall = (x = 600) => `${fade('M-40,-40 H1240 V560 H-40Z', 0.34, 0.12)}${rep(4, (i) => { const u = [60, 330, 870, 1140][i]; return P(`M${u - 34},0 V520 h68 V0Z`, ink(T2)) + line(`M${u - 12},0 V520 M${u + 12},0 V520`, 2, T3) + P(`M${u - 46},520 h92 v24 h-92Z`, ink(T1)); })}${glow(x, 260, 430, 1)}${land(552, T2, 0, 0)}${glow(x, 600, 300, 0.8)}`;
  // 화면 앞의 뒷모습 셋: 해설사 왼쪽, 지우·태오 오른쪽
  const watch = (n) => `${fill('M-40,715 V640 Q600,600 1240,640 V715Z', K, 0.9)}${n.map(([p, x, d]) => { const f = { 해설사: guide, 지우: jiu, 태오: taeo }[p]; return who(p, x, 1010 + (p === '지우' ? 24 : 0), f({ view: 'b', arm: null, arm2: null, hd: d || 0 }), 1.72); }).join('')}`;
  const ALL = [['해설사', 130, 4], ['지우', 990, -4], ['태오', 1112, -5]];
  const sun = (x, y, r) => glow(x, y, r * 5, 0.95) + dot(x, y, r, '#fff');
  const zig = (x, y, s, c = T3) => G(x, y, [[190, 60], [150, 46], [112, 40], [76, 34], [44, 30]].reduce(([d, h], [w, t]) => [d + P(`M${-w},${-h} L${-w + 9},${-h - t} H${w - 9} L${w},${-h}Z`, ink(c)) + rep(Math.floor(w / 16), (i) => line(`M${-w + 22 + i * 32},${-h - 4} v${-t + 10}`, 2, K, 'opacity=".45"')), h + t], ['', 0])[0] + P('M-20,0 L-9,-176 H9 L20,0Z', ink(T1, 2)) + rep(12, (i) => line(`M${-18 + i * 0.9},${-10 - i * 14} H${18 - i * 0.9}`, 1.6)), s);
  const palm = (x, y, s, c = K) => slow(G(x, y, line('M0,0 C-6,-60 6,-120 0,-180', 11, c) + rep(8, (i) => { const a = -Math.PI * (0.02 + i * 0.137), X = 82 * Math.cos(a), Y = 70 * Math.sin(a); return P(`M0,-180 Q${f1(X * 0.6)},${f1(-196 + Y)} ${f1(X)},${f1(-166 + Y * 0.6)} Q${f1(X * 0.5)},${f1(-180 + Y * 0.6)} 0,-180Z`, `fill="${c}"`); }), s), 3, 0);
  const eyeOf = (x, y, s) => G(x, y, P('M-50,0 Q0,-44 50,0 Q0,40 -50,0Z', ink(L, 4)) + `<circle r="17" fill="${K}"/>` + dot(6, -6, 5, L) + line('M-54,-26 Q0,-66 54,-26', 6), s);
  const scale = (tilt, a, b) => { const r = (tilt * Math.PI) / 180, X = 250 * Math.cos(r), Y = 250 * Math.sin(r), pan = (x, y, g) => `${line(`M${f1(x)},${f1(y)} L${f1(x - 88)},${f1(y + 150)} M${f1(x)},${f1(y)} L${f1(x + 88)},${f1(y + 150)}`, 3.5)}${G(x, y + 150, g)}${P(`M${f1(x - 104)},${f1(y + 150)} h208 q-20,40 -104,40 q-84,0 -104,-40Z`, ink(K))}`; return `${line('M600,130 V560', 15)}${P('M500,560 h200 l24,26 h-248Z', ink(K))}${line(`M${f1(600 - X)},${f1(170 - Y)} L${f1(600 + X)},${f1(170 + Y)}`, 13)}${dot(600, 170, 17)}${pan(600 - X, 170 - Y, a)}${pan(600 + X, 170 + Y, b)}`; };
  const man = (x, y, s, o = {}, d = 1) => G(x, y, fig({ kind: 'skirt', c: L, c2: T1, sw: 36, hem: -150, hair: 'short', shoe: T2, deco: line('M-24,-262 L22,-160', 9, T3), ...o }), s, d);
  const mud = (x, y, w, h, c = T1) => P(`M${x},${y} v${-h} h${w} v${h}Z`, ink(c)) + rep(Math.floor(w / 22), (i) => P(`M${x + 6 + i * 22},${y - h} v-9 h11 v9Z`, ink(c, 2))) + P(`M${x + w * 0.4},${y} v${-h * 0.55} h${w * 0.22} v${h * 0.55}Z`, `fill="${K}"`);
  return [
    // 넓은 전시실, 검은 돌기둥 앞에 멈춘 두 뒷모습
    SC([0], [0], 'day', [0.5, 0.3], () => `${hall()}${P('M450,560 h300 v34 h-300Z', ink(T1))}${G(600, 562, stele, 1)}${G(392, 640, jiu({ view: 'b', hd: 3 }), 0.94)}${G(822, 644, taeo({ view: 'b', hd: -4 }), 1)}${shade(392, 636, -110, 20, 0.22)}${shade(822, 640, 110, 22, 0.22)}`),
    // 가까이 본 윗부분: 왕과 신. 설명하는 해설사
    SC([2], [2], 'day', [0.62, 0.35], () => `${fade('M-40,-40 H1240 V715 H-40Z', 0.24, 0.42)}${glow(790, 300, 520, 1)}${G(800, 1110, stele, 2.35)}${glow(700, 160, 300, 0.18)}${who('해설사', 260, 960, guide({ arm: [100, -262, 1], arm2: [-34, -150, 1], mood: 'talk' }), 1.95)}`),
    // 승리한 엘람 사람들이 돌기둥을 끌고 감
    SC([4], [4], 'dusk', [0.75, 0.3], () => `${sun(930, 200, 40)}${ridge(330, 40, 3, 0.3)}${zig(250, 420, 0.9)}${palm(470, 424, 0.6, T4)}${palm(60, 440, 0.7, T4)}${land(420, T2, 5, 1)}${land(520, T3, 6, 3)}
${G(-130, -14, A(`${G(520, 500, `<g transform="rotate(84)">${stele}</g>`, 0.62)}${line('M400,522 H820', 13)}${rep(5, (i) => `<ellipse cx="${430 + i * 90}" cy="536" rx="15" ry="13" ${ink(T1)}/>`)}${line('M800,470 L1130,440', 4)}${rep(4, (i) => man(880 + i * 78, 548, 0.52, { view: 's', lean: 20, arm: [40, -206, -1], arm2: [56, -212, -1], hair: i % 2 ? 'part' : 'short' }))}${man(360, 548, 0.52, { view: 's', lean: 22, arm: [56, -220, -1], arm2: [50, -200, -1] })}`, { t: [[0, 0], [16, 0]] }))}
${watch(ALL)}`),
    // 눈에는 눈: 똑같은 무게로 평평한 저울
    SC([6], [6], 'late', [0.5, 0.3], () => `${glow(600, 260, 560, 0.95)}${wedge(40, 1180, 60, 470, 46, 5, T3, 1.9)}${glow(350, 300, 230, 0.95)}${glow(850, 300, 230, 0.95)}${A(scale(0, eyeOf(0, -34, 1.35), eyeOf(0, -34, 1.35)), { r: [-0.6, 0.6], o: [600, 170] })}${watch([ALL[0], ALL[2]])}`),
    // 노예의 눈에는 은 몇 덩이, 그 은도 주인 손으로
    SC([9], [9], 'late', [0.45, 0.35], () => `${glow(480, 260, 560, 0.95)}${mud(850, 520, 420, 330, T2)}${land(520, T3, 5, 2)}${man(690, 560, 1.12, { hair: 'part', c2: T3, arm: [-44, -196, -1], arm2: [-52, -186, 1], front: '', deco: line('M-24,-262 L22,-160', 11, K) + line('M-26,-166 H25', 7, RED), back: P('M-10,16 C-8,42 14,44 14,18Z', `fill="${K}"`) })}
${man(330, 560, 1.12, { hair: 'short', c2: L, arm: [66, -208, -1], hold: rep(4, (i) => `<ellipse cx="${12 + (i % 2) * 24}" cy="${-10 - i * 10}" rx="19" ry="10" ${ink(T1, 2.6)}/>`) })}
${G(500, 584, fig({ hip: [0, 74], legs: [[-6, -8, -1], [40, -8, -1]], c: T2, c2: T2, hem: -156, lw: 21, hair: 'short', mood: 'down', hd: 10, arm: [6, -290, 1], arm2: [22, -168, 1] }), 0.98)}${watch(ALL)}`),
    // 무너진 둑, 물에 잠긴 이웃 밭
    SC([13], [13], 'day', [0.3, 0.25], () => `${glow(330, 190, 500, 0.95)}${ridge(290, 24, 2, 0.22)}${zig(960, 306, 0.42, T2)}${palm(70, 330, 0.62)}${palm(150, 336, 0.5)}${palm(1130, 350, 0.7)}${land(300, T1, 3, 1)}
${fill('M-40,360 L520,346 L560,420 L-40,470Z', T3)}${slow(line('M20,390 h120 M200,376 h110 M80,430 h140 M330,400 h120', 4, L), 24)}${fill('M-40,350 L520,336 L526,352 L-40,366Z M-40,466 L470,424 L486,448 L-40,500Z M640,420 L1240,404 V430 L660,450Z', K)}
${fill('M470,420 C560,430 620,440 660,450 C800,470 1000,480 1240,500 V620 H300 C330,540 420,480 470,420Z', T3)}${rep(24, (i) => { const x = 480 + (i % 8) * 88 + Math.floor(i / 8) * 20, y = 510 + Math.floor(i / 8) * 38; return line(`M${x},${y} q-2,-20 6,-30 M${x},${y} q4,-14 16,-18 M${x},${y} q-6,-14 -14,-16`, 3); })}${slow(line('M560,470 h90 M700,494 h140 M900,520 h150 M520,540 h120 M740,566 h130 M1000,560 h120', 4, L), 26, 4)}
${fill('M470,360 L522,340 C540,390 600,410 660,436 L640,470 L486,440Z', T3)}${A(line('M500,372 C520,420 580,440 640,452 M484,392 C500,430 540,456 600,470 M530,380 C560,410 600,424 646,436', 4.5, L), { t: [[0, 0], [8, 5]] })}
${man(730, 424, 0.42, { arm: [30, -318, 1], arm2: [-30, -318, -1], mood: 'shock' })}${watch([ALL[0], ALL[2]])}`),
    // 허술하게 지어 무너진 집과 지은 사람
    SC([15], [15], 'dusk', [0.35, 0.3], () => `${glow(420, 240, 520, 0.95)}${mud(-30, 470, 180, 150, T2)}${mud(1010, 470, 220, 190, T2)}${palm(930, 470, 0.9, T4)}${land(470, T2, 5, 2)}${land(560, T3, 5, 5)}
${P('M330,530 V270 L372,250 L392,292 L430,280 L440,350 L486,366 L500,440 L560,450 L580,530Z', ink(T1))}${line('M330,330 h64 M330,390 h110 M330,450 h160 M362,270 v60 M400,330 v60 M360,390 v60 M440,390 v60 M400,450 v78 M480,450 v78', 2.4)}${line('M560,520 L720,380 M590,524 L690,430 M540,470 L800,520', 11, T4)}${rep(26, (i) => P('M-15,-9 h30 v18 h-30Z', ink(i % 3 ? T1 : T2, 2.4)).replace('/>', ` transform="translate(${f1(500 + rnd(i, 1) * 330)},${f1(536 - rnd(i, 2) * 70 * (1 - Math.abs(rnd(i, 1) - 0.4)))}) rotate(${f1(rnd(i, 3) * 90)})"/>`))}${slow(fill('M420,300 q60,-70 140,-40 q70,-50 130,10 q50,60 -20,80 q-140,40 -250,-50Z', K, 0.12), 12, -8)}
${man(850, 566, 0.94, { mood: 'sad', hd: 12, lean: 6, arm: [24, -160, -1], c2: T3, hold: line('M0,-6 V52', 6) + P('M-14,46 h28 v14 h-28Z', ink(T4, 2)) }, -1)}${watch([ALL[0], ALL[1]])}`),
    // 약한 이를 지키겠다던 왕의 큰 그림자
    SC([17], [17], 'late', [0.3, 0.5], () => `${P('M-40,-40 H1240 V520 H-40Z', ink(T1))}${glow(420, 420, 460, 0.95)}${line('M-40,80 H1240 M-40,200 H1240 M-40,320 H1240 M-40,440 H1240', 2, T2)}${land(520, T3, 4, 2)}
${dark(man(840, 560, 1.62, { hair: 'none', c2: T3, arm: [54, -234, 1], back: P('M-8,14 C-8,46 16,48 16,18Z', `fill="${K}"`), on: P('M-20,-10 C-22,-42 26,-44 22,-12 Q2,-20 -20,-10Z', ink(T2, 2.6)) + line('M-19,-12 Q2,-22 21,-13', 5), deco: line('M-24,-262 L22,-150', 14, RED) }), 0.55)}
${man(420, 548, 0.92, { hair: 'none', c2: T3, arm: [54, -234, 1], back: P('M-8,14 C-8,46 16,48 16,18Z', `fill="${K}"`), on: P('M-20,-10 C-22,-42 26,-44 22,-12 Q2,-20 -20,-10Z', ink(T2, 2.6)) + line('M-19,-12 Q2,-22 21,-13', 5), deco: line('M-24,-262 L22,-150', 14, RED) })}
${man(580, 560, 0.6, { hd: -14 }, -1)}${man(640, 564, 0.62, { kind: 'skirt', hair: 'tied', hd: -14, c2: T2 }, -1)}${man(690, 566, 0.4, { hd: -16 }, -1)}${watch(ALL.slice(0, 2))}`),
    // 더 오래된 점토판과 은, 비어 있는 재판관 자리
    SC([20], [19], 'late', [0.42, 0.35], () => `${glow(500, 280, 560, 0.95)}${line('M-40,470 H1240', 3, T3)}${fill('M-40,470 H1240 V715 H-40Z', T3)}
${G(430, 300, P('M-120,-178 C-40,-196 60,-192 122,-172 C136,-60 132,70 116,172 L70,188 L48,170 L20,190 C-40,192 -90,186 -124,170 C-138,60 -136,-80 -120,-178Z', ink(T1, 4.5)) + wedge(-104, 108, -158, 150, 27, 7, K, 1.05) + line('M96,-176 L70,-110 L92,-70 L78,-20', 4), 0.95, 1, -4)}
${rep(5, (i) => `<ellipse cx="${640 + i * 34}" cy="${486 - (i % 2) * 10}" rx="25" ry="17" fill="none" stroke="${K}" stroke-width="10"/><ellipse cx="${640 + i * 34}" cy="${486 - (i % 2) * 10}" rx="25" ry="17" fill="none" stroke="${L}" stroke-width="5"/>`)}
${G(960, 480, P('M-130,34 V8 H120 V34Z M-108,8 V-16 H98 V8Z', ink(T1)) + line('M-62,-18 V-96 M52,-18 V-96', 13) + P('M40,-92 C44,-160 50,-210 66,-250 L84,-244 C74,-200 70,-150 68,-92Z', ink(T4)) + P('M-80,-112 H70 V-90 H-80Z', ink(T4)) + P('M-72,-128 Q0,-140 52,-128 V-112 H-72Z', ink(T1)), 1.1)}${A(glow(940, 320, 150, 0.5), { op: [0.6, 1] })}${watch([ALL[0], ALL[2]])}`),
    // 유리에 비친 두 얼굴, 그 위로 겹치는 글자
    SC([24], [23], 'late', [0.5, 0.4], () => `${fill('M-40,-40 H1240 V715 H-40Z', T4)}${wedge(20, 1190, 24, 660, 40, 9, T1, 1.8)}${glow(380, 330, 380, 0.75)}${glow(830, 340, 380, 0.75)}
<g opacity=".93">${who('지우', 380, 1230, jiu({ mood: 'calm', arm: null, arm2: null, hd: 3 }), 3)}${who('태오', 830, 1240, taeo({ mood: 'calm', arm: null, arm2: null, hd: -3 }), 3, -1)}</g>
${slow(fill('M120,-40 L230,-40 L-40,420 V240Z M300,-40 L330,-40 L-40,600 V548Z M1010,715 L1240,320 V420 L1070,715Z', L, 0.3), 16)}${line('M602,-10 V690', 5, T2)}`),
  ];
};
