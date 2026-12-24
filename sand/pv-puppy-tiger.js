// 하룻강아지 범 무서운 줄 모른다(속담). ko·en: 단계마다 시작하는 본문 줄 번호
// 복실이 — 솜뭉치처럼 둥글고 하얀 털, 한쪽 눈가에만 밤색 얼룩, 짧은 다리, 쫑긋 못 선 귀    엄마 — 길쭉한 밤색 몸에 흰 가슴, 늘어진 귀, 말린 꼬리
// 고양이 — 담 위에 늘어진 줄무늬, 반쯤 감은 눈, 물음표처럼 굽은 꼬리    범 — 바위보다 큰 몸, 두툼한 볼 털, 처진 흰 눈썹, 졸린 눈
export default (k) => {
  const { K, L, RED, A, N, G, P, at } = k;
  const TAN = '#c8a05a', MID = '#7d5a30', PALE = '#e4cd9a';
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 3) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const box = (d, c = L, sw = 5) => P(d, ink(c, sw));
  const flat = (d, c = K, o = 1) => P(d, `fill="${c}" opacity="${o}"`);
  const dot = (x, y, r, c = K, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
  const ring = (x, y, r, c = L, sw = 5) => `<circle cx="${x}" cy="${y}" r="${r}" ${ink(c, sw)}/>`;
  const oval = (x, y, rx, ry, c = L, sw = 3, r = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(c, sw)} transform="rotate(${r},${x},${y})"/>`;
  const list = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const beat = () => at.line % 2;
  // 여러 획을 한 덩어리로: [길, 굵기](굵기 0 이면 면)
  const U = (l, c, o = 3) => l.map(([d, w]) => (w ? line(d, w + 2 * o) : P(d, ink(K, 2 * o)))).join('') + l.map(([d, w]) => (w ? line(d, w, c) : P(d, `fill="${c}"`))).join('');
  const glow = (x, y, r, o = 0.5) => dot(x, y, r, L, `opacity="${o}"`);
  const wash = (c = TAN, o = 1) => flat('M-40,-20 H1240 V715 H-40Z', c, o);
  const land = (y = 580, c = K, sw = 0) => P(`M-60,${y} C240,${y - 14} 440,${y + 10} 660,${y} C880,${y - 10} 1060,${y + 8} 1260,${y - 6} V735 H-60Z`, sw ? ink(c, sw) : `fill="${c}"`);
  const rays = (x, y, r, n = 7, a0 = -160, a1 = -20, l = 40, c = K, sw = 8) => A(line(list(n, (i) => { const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180, C = Math.cos(a), Q = Math.sin(a); return `M${(x + r * C).toFixed(1)},${(y + r * Q).toFixed(1)} L${(x + (r + l) * C).toFixed(1)},${(y + (r + l) * Q).toFixed(1)} `; }), sw, c), { s: [1, 1.05], o: [x, y] });
  const drop = (x, y, s = 1, c = L) => G(x, y, P('M0,-16 C10,-2 10,12 0,12 C-10,12 -10,-2 0,-16Z', ink(c, 3)), s);
  const think = (x, y, r, inner, tail = []) => tail.map(([a, b, q]) => ring(a, b, q, L, 4)).join('') + `<circle cx="${x}" cy="${y}" r="${r}" fill="${L}" stroke="${K}" stroke-width="7" stroke-dasharray="2 13" stroke-linecap="round"/>` + inner;
  const tuft = (x, y, s = 1, c = MID) => G(x, y, line('M0,0 C-4,-20 -14,-30 -22,-34 M4,0 C4,-24 4,-34 6,-44 M8,0 C12,-20 20,-28 30,-32', 5, c), s);
  const S = (ko, en, sky, light, ...f) => ({ ko, en, sky, light, draw: () => f[at.step]() });
  // 앞얼굴 이목구비: 가운데가 원점, 얼굴 반폭 40쯤. e 눈·b 눈썹·m 입, g 눈 사이 절반, ey·my 눈·입 높이
  const MOODS = { smile: ['dot', '', 'smile'], happy: ['happy', '', 'open'], laugh: ['happy', 'up', 'laugh'], sad: ['dot', 'sad', 'sad'], cry: ['shut', 'sad', 'wail'], angry: ['dot', 'angry', 'sad'], talk: ['dot', '', 'open'], sleep: ['shut', '', 'smile'], wow: ['wide', 'up', 'oh'], ow: ['tight', 'sad', 'wail'], hmm: ['dot', 'up', 'flat'], shy: ['shut', 'sad', 'flat'], grin: ['happy', 'up', 'grin'], huff: ['tight', 'angry', 'oh'] };
  const mien = ({ mood = 'smile', e, b, m, g = 15, ey = -2, my = 16, r = 4.8, bl = 26, by = 11, c = K, lk = [0, 0] } = {}) => {
    const M = MOODS[mood], E = e || M[0], B = b ?? M[1], O = m || M[2];
    const eye = [-1, 1].map((q) => { const x = q * g; return { dot: dot(x + lk[0], ey + lk[1], r, c) + dot(x + lk[0] + 1.5, ey + lk[1] - 1.7, r * 0.34, c === K ? L : K), happy: line(`M${x - 6},${ey + 3} q6,-9 12,0`, 3.6, c), shut: line(`M${x - 6},${ey - 1} q6,7 12,0`, 3.4, c), wide: `<circle cx="${x}" cy="${ey}" r="${r * 1.75}" fill="${L}" stroke="${K}" stroke-width="3"/>` + dot(x + lk[0], ey + lk[1], r * 0.75), tight: line(`M${x + q * 6},${ey - 6} L${x - q * 5},${ey} L${x + q * 6},${ey + 5}`, 3.4, c), half: dot(x, ey + 1, r, c) + line(`M${x - 8},${ey - 3} h16`, 4, c) }[E]; }).join('');
    const brow = { '': '', up: `M${-g - 6},${ey - 14} q6,-6 12,-2 M${g - 6},${ey - 16} q6,-4 12,2`, sad: `M${-g - 7},${ey - 11} L${-g + 5},${ey - 17} M${g + 7},${ey - 11} L${g - 5},${ey - 17}`, angry: `M${-g - 7},${ey - 17} L${-g + 6},${ey - 10} M${g + 7},${ey - 17} L${g - 6},${ey - 10}` }[B];
    const mouth = { smile: () => line(`M-7,${my - 2} q7,7 14,0`, 3.4, c), open: () => flat(`M-8,${my - 3} Q0,${my} 8,${my - 3} Q8,${my + 9} 0,${my + 9} Q-8,${my + 9} -8,${my - 3}Z`, c), laugh: () => flat(`M-13,${my - 5} Q0,${my} 13,${my - 5} Q12,${my + 13} 0,${my + 13} Q-12,${my + 13} -13,${my - 5}Z`, c), oh: () => `<ellipse cx="0" cy="${my + 2}" rx="5" ry="6.5" fill="${c}"/>`, sad: () => line(`M-7,${my + 3} q7,-7 14,0`, 3.4, c), flat: () => line(`M-6,${my} h12`, 3.4, c), wail: () => flat(`M-10,${my + 9} Q-10,${my - 4} 0,${my - 4} Q10,${my - 4} 10,${my + 9} Q0,${my + 4} -10,${my + 9}Z`, c), grin: () => box(`M-12,${my - 5} Q0,${my} 12,${my - 5} Q11,${my + 8} 0,${my + 8} Q-11,${my + 8} -12,${my - 5}Z`, L, 3) + line(`M-4,${my - 2} v9 M4,${my - 2} v9`, 2), none: () => '' }[O]();
    return `${bl ? [-bl, bl].map((x) => dot(x, by, 6.4, RED, 'fill-opacity=".45"')).join('') : ''}${eye}${brow ? line(brow, 3.2, c) : ''}${mouth}${mood === 'cry' ? A(drop(-g - 3, ey + 16, 0.6) + drop(g + 3, ey + 16, 0.6), { t: [[0, 0], [0, 6]] }) : ''}`;
  };
  // 네발 동물: 발끝 가운데가 원점, 오른쪽을 봄. h 다리, r 몸 굵기 절반, up 든 앞발 끝, leap 뛰는 자세, sit 앉음, lie 엎드림
  const quad = ({ c = TAN, c2 = MID, len = 100, h = 56, r = 32, lw = 15, hoof = false, neck = [26, -44], nw = 30, tail = '', head = '', hs = 1, hd = 0, walk = false, up, leap = false, sit = false, lie = false, deco = '', front = '' }) => {
    const x1 = len / 2, y = lie ? -r : -h - r + 8, w = walk ? (beat() ? 13 : -13) : 0;
    const ft = (x, yy) => (hoof ? line(`M${x - 2},${yy + 1} h6`, lw * 0.75, K) : '');
    const leg = (x, s) => [`M${x},${y} L${x + s * 0.3},${-h * 0.5} L${x + s},${-lw / 2} h${hoof ? 0.1 : 6}`, lw];
    if (sit) { const cy = -h - r, d = [[`M-22,${-r - 4} L14,${cy}`, r * 1.9], [`M18,${cy} L26,${-h * 0.5} L26,${-lw / 2} h8`, lw]], N0 = [`M14,${cy} l${neck[0] * 0.7},${neck[1]}`, nw]; return `${G(-22 - r * 0.8, -r * 0.6, A(tail, { r: [-5, 8] }))}${U([[`M8,${cy} L10,${-lw / 2} h8`, lw]], c2)}${U([...d, [`M-18,${-lw / 2 - 1} h26`, lw + 3], N0], c)}${line(`M${-r * 0.9},${-r * 1.5} Q8,${-r * 1.6} 4,${-lw - 6}`, 3.4)}${deco}${up ? U([[`M18,${cy + 6} Q${(up[0] + 18) / 2},${(up[1] + cy) / 2 + 18} ${up}`, lw]], c) : ''}${G(14 + neck[0] * 0.7, cy + neck[1], head, hs, 1, hd)}${front}`; }
    const far = lie ? '' : leap ? U([[`M${-x1 + 14},${y} L${-x1 - 24},${y + 40}`, lw], [`M${x1 - 14},${y} L${x1 + 34},${y + 34}`, lw]], c2) + ft(-x1 - 26, y + 42) + ft(x1 + 36, y + 36) : U([leg(-x1 + 22, -w), leg(x1 - 20, w)], c2) + ft(-x1 + 22 - w, -5) + ft(x1 - 20 + w, -5);
    const near = lie ? [[`M${-x1},-10 h40`, lw + 4], [`M${x1 - 10},-10 h44`, lw + 2]] : leap ? [[`M${-x1 + 2},${y} L${-x1 - 42},${y + 28}`, lw], [`M${x1},${y} L${x1 + 50},${y + 16}`, lw]] : [leg(-x1 + 2, w), up ? [`M${x1},${y} Q${x1 + (up[0] - x1) * 0.8},${y + 4} ${up}`, lw] : leg(x1, -w)];
    const hv = lie ? '' : leap ? ft(-x1 - 46, y + 30) + ft(x1 + 54, y + 18) : ft(-x1 + 2 + w, -5) + (up ? ft(up[0], up[1] + 2) : ft(x1 - w, -5));
    return `${G(-x1 - r * 0.8, y - r * 0.3, A(tail, { r: [-6, 8] }))}${far}${U([[`M${-x1},${y} Q0,${y + 6} ${x1},${y - 2}`, r * 2], ...near, [`M${x1},${y - 6} l${neck[0]},${neck[1]}`, nw]], c)}${hv}${deco}${G(x1 + neck[0], y - 6 + neck[1], head, hs, 1, hd)}${front}`;
  };
  const blob = (l, c, sw = 3) => l.map(([x, y, r]) => dot(x, y, r + sw, K)).join('') + l.map(([x, y, r]) => dot(x, y, r, c)).join('');
  const fluff = (x, y, rx, ry, n, r, c) => { const l = Array.from({ length: n }, (_, i) => { const a = (i * 2 * Math.PI) / n; return [+(x + Math.cos(a) * rx).toFixed(1), +(y + Math.sin(a) * ry).toFixed(1), r]; }); return blob(l, c) + `<ellipse cx="${x}" cy="${y}" rx="${rx + 2}" ry="${ry + 2}" fill="${c}"/>`; };
  // 복실이
  const ph = ({ open, down = 0, ...o } = {}) => `${fluff(0, 0, 32, 28, 11, 13, L)}${flat('M2,-20 C16,-34 36,-22 36,-4 C34,12 12,14 6,4 C2,-4 0,-12 2,-20Z', TAN)}${G(-32, -24, box('M8,-6 C-4,-26 -26,-24 -30,-4 C-32,10 -22,22 -12,18 C-4,14 4,6 8,-6Z', MID, 4), 1, 1, -down)}${G(32, -24, box('M-8,-6 C4,-26 26,-24 30,-4 C32,10 22,22 12,18 C4,14 -4,6 -8,-6Z', MID, 4), 1, 1, down)}${oval(0, 16, 17, 13, L, 3)}${mien({ g: 16, ey: -4, r: 5.4, my: 20, bl: 27, by: 11, ...o, ...(open ? { m: 'none' } : {}) })}${open ? box('M-14,16 Q0,24 14,16 C14,40 -14,40 -14,16Z', K, 3) + flat('M-7,32 C-6,24 6,24 7,32 C4,37 -4,37 -7,32Z', RED) : ''}${oval(0, 9, 7, 5, K, 0)}`;
  const pt = blob([[-6, -4, 12], [-16, -16, 13], [-12, -30, 11]], L);
  const pup = ({ mood, e, m, b, lk, open, down, back, ...o } = {}) => { const s = o.sit; return s ? `${G(-34, -22, A(pt, { r: [-10, 12] }))}${fluff(0, -36, 24, 26, 9, 12, L)}${line('M-14,-14 V-6 h8 M12,-14 V-6 h8', 19)}${line('M-14,-14 V-6 h8 M12,-14 V-6 h8', 13, L)}${G(4, -84, ph({ mood, e, m, b, lk, open, down }), 1.05, 1, o.hd || 0)}` : quad({ c: L, c2: PALE, len: 50, h: 28, r: 26, lw: 15, neck: [14, -26], nw: 36, tail: pt, hs: 1, deco: line('M-24,-40 q6,8 12,0 M-4,-34 q6,8 12,0 M-14,-56 q6,8 12,0', 3.4, TAN), head: ph({ mood, e, m, b, lk, open, down }), ...o }); };
  // 엄마 개
  const mh = ({ open, ...o } = {}) => `${box('M-30,-28 C-58,-34 -66,-4 -58,28 C-50,38 -38,28 -34,8Z', K, 4)}${box('M30,-28 C58,-34 66,-4 58,28 C50,38 38,28 34,8Z', K, 4)}${box('M-38,-10 C-38,-44 38,-44 38,-10 C36,8 28,16 24,32 C18,46 -18,46 -24,32 C-28,16 -36,8 -38,-10Z', MID, 5)}${flat('M-4,-36 C-8,-14 -24,6 -20,28 C-14,42 14,42 20,28 C24,6 8,-14 4,-36Z', L)}${mien({ g: 18, ey: -8, r: 4.8, my: 28, bl: 28, by: 8, ...o })}${[-1, 1].map((q) => `<circle cx="${q * 18}" cy="-8" r="9" fill="none" stroke="${PALE}" stroke-width="2.4"/>`).join('')}${oval(0, 14, 8, 6, K, 0)}`;
  const mom = ({ mood, e, m, b, lk, ...o } = {}) => quad({ c: MID, c2: '#5d4122', len: 104, h: 74, r: 30, lw: 17, neck: [26, -52], nw: 36, tail: `<path d="M10,6 C-24,0 -34,-34 -12,-48 C6,-56 18,-38 4,-30" fill="none" stroke="${K}" stroke-width="21" stroke-linecap="round"/>${line('M10,6 C-24,0 -34,-34 -12,-48 C6,-56 18,-38 4,-30', 14, MID)}`, hs: 0.95, deco: o.sit ? flat('M10,-108 C-4,-84 0,-60 16,-50 C32,-60 36,-90 30,-108Z', L) : flat('M44,-104 C40,-84 48,-70 66,-68 C80,-76 80,-98 74,-112Z', L), head: mh({ mood, e, m, b, lk }), ...o });
  // 고양이
  const ch = (o = {}) => `${box('M-36,-8 L-38,-52 L-10,-34 H10 L38,-52 L36,-8 C40,18 22,34 0,34 C-22,34 -40,18 -36,-8Z', TAN, 5)}${line('M0,-32 v14 M-13,-30 l3,12 M13,-30 l-3,12 M-36,2 l12,2 M-34,14 l11,-1 M36,2 l-12,2 M34,14 l-11,-1', 4.6)}${oval(0, 17, 14, 9, L, 2.6)}${mien({ e: 'half', g: 16, ey: -3, my: 18, bl: 0, r: 5, ...o })}${flat('M-5,7 H5 L0,13Z', RED)}${line('M-20,16 l-26,-5 M-20,20 l-26,5 M20,16 l26,-5 M20,20 l26,5', 2.4)}`;
  const cat = ({ mood, e, m, b, lk, hd = 0, tl = 1 } = {}) => `${tl ? `<path d="M-70,-16 C-110,0 -118,60 -96,78 C-80,88 -70,74 -80,64" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round"/>${line('M-70,-16 C-110,0 -118,60 -96,78 C-80,88 -70,74 -80,64', 13, TAN)}` : ''}${U([['M-60,-24 C-30,-34 20,-34 50,-26', 46], ['M46,-10 L78,-6', 16], ['M-50,-8 h34', 18]], TAN)}${line('M-56,-46 v20 M-36,-50 v22 M-14,-52 v22 M8,-52 v20', 6)}${G(62, -50, ch({ mood, e, m, b, lk }), 1, 1, hd)}`;
  // 범
  const tgh = ({ open = 0, dark = false, ...o } = {}) => `${ring(-44, -40, 19, TAN, 5)}${ring(44, -40, 19, TAN, 5)}${dot(-43, -38, 9)}${dot(43, -38, 9)}${box('M-56,-4 C-60,-60 60,-60 56,-4 L72,8 L58,16 L66,34 L48,34 C38,54 -38,54 -48,34 L-66,34 L-58,16 L-72,8Z', TAN, 5)}${flat('M-54,10 L-46,30 C-34,48 34,48 46,30 L54,10 C40,2 20,0 0,2 C-20,0 -40,2 -54,10Z', L)}${line('M0,-50 v18 M-15,-48 l4,16 M15,-48 l-4,16 M-52,-20 l15,5 M-56,-4 l15,1 M52,-20 l-15,5 M56,-4 l-15,1 M-60,20 l13,-3 M60,20 l-13,-3', 7)}${mien({ g: 22, ey: -10, r: 5.6, my: 30, bl: 38, by: 14, ...o, b: '', ...(open ? { m: 'none' } : {}) })}${box('M-36,-22 C-32,-32 -14,-30 -10,-21 C-18,-23 -28,-22 -36,-22Z M36,-22 C32,-32 14,-30 10,-21 C18,-23 28,-22 36,-22Z', L, 2.6)}${open ? box(`M-26,20 Q0,30 26,20 C30,${34 + open * 30} 16,${44 + open * 34} 0,${44 + open * 34} C-16,${44 + open * 34} -30,${34 + open * 30} -26,20Z`, K, 4) + box('M-19,24 l6,15 l7,-13Z M19,24 l-6,15 l-7,-13Z', L, 1) + flat(`M-14,${36 + open * 30} C-8,${22 + open * 26} 8,${22 + open * 26} 14,${36 + open * 30} C8,${44 + open * 32} -8,${44 + open * 32} -14,${36 + open * 30}Z`, RED) : ''}${oval(0, 13, 13, 8, K, 0)}${line('M-20,24 l-34,-2 M-20,30 l-32,8 M20,24 l34,-2 M20,30 l32,8', 2.6)}`;
  const st = 'M-92,-150 q10,26 2,52 M-62,-156 q10,30 2,60 M-30,-156 q10,30 2,56 M4,-156 q10,28 2,52 M36,-154 q10,26 2,46';
  const tig = ({ mood, e, m, lk, open, ...o } = {}) => quad({ c: TAN, c2: MID, len: 190, h: 72, r: 46, lw: 32, neck: [36, -34], nw: 72, hs: 1.02, tail: `<path d="M14,8 C-30,10 -60,-20 -50,-70 C-44,-90 -30,-96 -24,-86" fill="none" stroke="${K}" stroke-width="28" stroke-linecap="round"/>${line('M14,8 C-30,10 -60,-20 -50,-70 C-44,-90 -30,-96 -24,-86', 20, TAN)}${line('M-20,-8 l-10,16 M-44,-28 l-20,8 M-58,-56 l22,4 M-50,-82 l18,8', 7)}`, deco: `${line(st, 11)}${o.lie ? '' : line('M-100,-54 h20 M-98,-36 h18 M86,-54 h20 M88,-36 h18', 7)}`, head: tgh({ mood, e, m, lk, open }), ...o, ...(o.lie ? { deco: `<g transform="translate(0,64)">${line(st, 11)}</g>` } : {}) });
  const W = (n, f, dx, hh) => (x, y, s, o = {}, q = 1, t = 1) => G(x, y, f(o), s, q) + (t ? N(n, x + q * dx * s, Math.max(56, y - hh * s)) : '');
  const B = (x, y, s, o = {}, q = 1, t = 1) => W('복실이', pup, o.sit ? 4 : 38, o.sit ? 140 : 135)(x, y, s, o, q, t);
  const M = (x, y, s, o = {}, q = 1, t = 1) => W('엄마', mom, o.sit ? 32 : 78, o.sit ? 200 : 200)(x, y, s, o, q, t);
  const C = W('고양이', cat, 62, 112), T = (x, y, s, o = {}, q = 1, t = 1) => W('범', tig, 130, o.lie ? 150 : 215)(x, y, s, o, q, t);
  // 초가, 장독, 흙담, 닭, 달, 뒷산, 바위
  const choga = (x, y, s = 1, lit = false) => G(x, y, `${box('M-150,0 V-120 H150 V0Z', PALE, 6)}${box('M-40,0 V-88 H30 V0Z', lit ? L : MID, 5)}${line('M-5,0 V-88 M-40,-44 H30', 4)}${box('M64,-84 h56 v44 h-56Z', L, 5)}${line('M92,-84 v44 M64,-62 h56', 4)}${box('M-200,-104 C-180,-230 180,-230 200,-104 C110,-78 -110,-78 -200,-104Z', TAN, 7)}${line('M-140,-104 C-130,-160 -70,-196 -40,-198 M-50,-96 C-46,-150 -10,-190 0,-198 M50,-96 C46,-150 20,-190 10,-198 M140,-104 C130,-160 70,-196 40,-198 M-172,-140 C-80,-160 80,-160 172,-140', 4, MID)}`, s);
  const jar = (x, y, s = 1) => G(x, y, `${box('M-26,-74 C-52,-60 -48,-10 -28,0 H28 C48,-10 52,-60 26,-74Z', MID, 5)}${box('M-34,-72 C-30,-90 30,-90 34,-72Z', K, 3)}${line('M-30,-44 q8,8 16,0 t16,0 t16,0', 4, PALE)}`, s);
  const wall = (y, h = 120, x0 = -60, x1 = 1260) => `${box(`M${x0},${y} H${x1} V${y + h} H${x0}Z`, TAN, 6)}${box(`M${x0 - 10},${y + 4} C${x0 + 200},${y - 34} ${x1 - 200},${y - 34} ${x1 + 10},${y + 4} V${y + 18} H${x0 - 10}Z`, MID, 5)}${list(Math.floor((x1 - x0) / 74), (i) => oval(x0 + 44 + i * 74, y + 44 + (i % 2) * 38, 28, 18, PALE, 3))}`;
  const hen = (o = {}) => `${line('M-6,-20 V0 h12 M10,-20 V0 h12', 5)}${o.fly ? A(box('M-10,-50 C-40,-100 -70,-104 -86,-96 C-70,-86 -70,-60 -30,-34Z', PALE, 5) + box('M10,-50 C20,-96 44,-116 62,-112 C54,-96 58,-66 30,-40Z', PALE, 5), { r: [-12, 14], o: [0, -46] }) : ''}${box('M-52,-74 C-44,-50 -20,-52 4,-54 C18,-58 18,-84 34,-90 C50,-92 56,-74 50,-60 C46,-20 -34,-4 -46,-42Z', L, 5)}${o.fly ? '' : line('M-26,-40 q14,12 28,-2', 4, MID)}${box('M24,-88 C22,-102 32,-102 34,-94 C38,-106 48,-102 46,-90Z', RED, 3)}${box(o.open !== false ? 'M50,-80 L72,-88 L58,-74 L70,-64 L50,-68Z' : 'M50,-80 L70,-72 L50,-66Z', MID, 3)}${dot(38, -76, 4.4)}`;
  const moon = (x, y, r = 74) => dot(x, y, r + 34, L, 'opacity=".25"') + dot(x, y, r, L, `stroke="${K}" stroke-width="4" stroke-opacity=".4"`) + dot(x - r * 0.3, y - r * 0.2, r * 0.16, PALE) + dot(x + r * 0.3, y + r * 0.26, r * 0.22, PALE);
  const mount = (c = MID, o = 0.7) => flat('M-40,520 C120,300 260,240 380,330 C520,120 720,130 840,320 C960,220 1100,300 1240,430 V715 H-40Z', c, o);
  const rock = (x, y, s = 1) => G(x, y, `${box('M-150,0 C-176,-70 -130,-170 -60,-186 C10,-214 120,-170 140,-100 C160,-60 160,-20 150,0Z', '#5d4122', 7)}${line('M-90,-130 C-60,-150 -30,-156 0,-156 M60,-120 l30,30 M-110,-60 l24,20', 6, TAN)}`, s);
  const night = (y = 580) => `${mount('#5d4122', 0.55)}${land(y, K)}`;
  const nt = (l) => l.map(([x, y, s]) => tuft(x, y, s, K)).join('');
  return [
    // 시골 마을의 강아지 → 겁이 하나도 없음
    S([0, 1], [0, 1], 'day', [0.5, 0.3],
      () => `${mount(TAN, 0.4)}${wall(440, 90, 620)}${choga(330, 540, 1.3)}${land(536, PALE, 6)}${jar(690, 560, 0.95)}${jar(780, 566, 1.15)}${jar(870, 560, 0.85)}${B(560, 630, 1, { mood: 'happy' }, 1, 0)}${G(980, 620, hen({ open: false }), 0.8)}${G(1080, 636, hen({ open: false }), 0.75, -1)}`,
      () => `${glow(600, 320, 330)}${land(600, PALE, 6)}${B(560, 640, 2.9, { mood: 'smile', b: 'angry', sit: true })}${line('M330,300 l-40,-20 M330,380 h-46 M810,300 l40,-20 M810,380 h46', 8, MID)}`),
    // 저리 가, 닭들아 → 흩어지는 닭들 → 제일 용감한 강아지
    S([2, 3, 4], [2, 2, 3], 'day', [0.45, 0.35],
      () => `${land(580, PALE, 6)}${B(390, 640, 2.1, { mood: 'angry', open: true, hd: -4 })}${line('M640,360 l50,-22 M650,410 h60 M640,460 l50,22', 11, RED)}${G(860, 640, hen({}), 1.35, -1)}${G(1040, 620, hen({}), 1.2, -1)}`,
      () => `${wall(420, 130)}${land(550, PALE, 6)}${B(170, 640, 1.35, { mood: 'angry', open: true, walk: true })}${A(G(520, 480, hen({ fly: true }), 1.3), { r: [-8, 8], o: [520, 440] })}${A(G(800, 360, hen({ fly: true }), 1.2), { r: [6, -8], o: [800, 320] })}${A(G(1010, 560, hen({ fly: true }), 1.25), { r: [-4, 10], o: [1010, 520] })}${[[420, 300, 20], [660, 260, -30], [690, 520, 60], [900, 200, 10], [330, 420, -50], [1100, 330, 40]].map(([x, y, r]) => G(x, y, P('M0,20 C-14,4 -10,-20 4,-26 C12,-10 10,8 0,20Z', ink(L, 3)) + line('M0,26 L3,-16', 2.6), 1, 1, r)).join('')}`,
      () => `${glow(600, 260, 330)}${land(620, PALE, 6)}${G(600, 650, jar(0, 0), 2.5)}${G(590, 436, pup({ mood: 'happy', b: 'angry', sit: true, hd: -6 }), 1.9)}${N('복실이', 600, 130)}${rays(600, 300, 190, 9, -200, 20, 40, MID, 8)}`),
    // 뒷산에는 범이 산대 → 그게 뭔데?
    S([5, 6], [4, 5], 'day', [0.5, 0.35],
      () => `${mount(TAN, 0.5)}${wall(390, 200)}${C(520, 392, 1.75, { mood: 'talk', e: 'half', lk: [0, 2] })}${land(596, PALE, 6)}${B(880, 660, 1.2, { mood: 'smile', b: 'up', sit: true, lk: [-3, -4], hd: -8 }, 1, 0)}`,
      () => `${glow(420, 330, 320)}${land(610, PALE, 6)}${B(390, 650, 2.5, { mood: 'smile', b: 'up', m: 'open', sit: true, hd: 14 })}${think(880, 250, 200, `${A(`<path d="M780,350 C740,260 800,150 880,160 C980,140 1020,270 980,350Z" fill="${PALE}" stroke="${K}" stroke-width="6" stroke-dasharray="4 14"/>`, { r: [-3, 3], o: [880, 350] })}${line('M840,240 v24 M914,240 v24', 9)}`, [[610, 250, 13], [656, 244, 18]])}`),
    // 범은 아주 크고 힘이 세단다
    S([7], [6], 'day', [0.5, 0.35],
      () => `${land(610, PALE, 6)}${M(300, 660, 1.85, { mood: 'smile', b: 'sad', m: 'open', sit: true })}${B(560, 664, 1.05, { mood: 'hmm', sit: true, lk: [2, -4] }, 1, 0)}${think(890, 260, 230, `${box('M690,400 C760,220 840,180 900,280 C960,160 1040,220 1096,390Z', MID, 0)}${dot(760, 150, 34, L, `stroke="${K}" stroke-width="4"`)}${G(890, 440, tig({ mood: 'smile' }), 0.95).replaceAll(TAN, K).replaceAll(`stroke="${K}" stroke-width="7"`, `stroke="${MID}" stroke-width="5"`)}`, [[620, 240, 14]])}`),
    // 칫, 엄마는 걱정도 많아
    S([8], [], 'day', [0.5, 0.35],
      () => `${glow(480, 330, 320)}${land(610, PALE, 6)}${B(430, 650, 2.4, { mood: 'angry', e: 'shut', m: 'flat', sit: true, hd: -10 })}${G(960, 660, mom({ mood: 'smile', b: 'sad', sit: true }), 1.2, -1)}`),
    // 둥근 달 → 몰래 뒷산 아래로
    S([9, 10], [7, 8], 'late', [0.55, 0.3],
      () => `${moon(830, 190, 100)}${mount('#5d4122', 0.55)}${choga(330, 570, 1.25, true)}${land(566, K)}${wall(500, 80, 640)}`,
      () => `${moon(960, 130, 64)}${mount('#5d4122', 0.6)}${land(560, K)}${flat('M300,735 C380,640 520,600 640,560 C720,530 700,480 740,440 L760,440 C740,500 800,530 720,580 C620,640 560,660 540,735Z', TAN)}${box('M-60,330 H200 V600 H-60Z', TAN, 6)}${box('M-70,336 C20,306 140,306 216,336 V354 H-70Z', MID, 5)}${[[-10, 400], [70, 420], [140, 400], [20, 480], [110, 500]].map(([x, y]) => oval(x, y, 30, 20, PALE, 3)).join('')}${A(G(500, 620, pup({ mood: 'smile', b: 'up', walk: true, lk: [3, -2] }), 1.1), { t: [[0, 0], [20, -6]] })}`),
    // 바위 옆 줄무늬 덩치 → 엄청 큰 줄무늬 고양이네
    S([11, 12], [9, 10], 'late', [0.55, 0.35],
      () => `${moon(180, 130, 60)}${night(580)}${rock(880, 590, 1.2)}${G(560, 596, `${U([['M-130,-50 C-80,-74 60,-76 110,-50', 100], ['M-150,-20 C-210,-14 -220,-60 -190,-70', 22]], TAN)}${line('M-120,-104 q10,30 2,56 M-84,-110 q10,34 2,64 M-46,-114 q10,36 2,68 M-8,-114 q10,34 2,66 M30,-112 q10,32 2,60 M66,-106 q10,28 2,50', 12)}${ring(130, -80, 20, TAN, 5)}${ring(178, -66, 18, TAN, 5)}${box('M100,-40 C96,-90 190,-96 196,-44 C196,-14 110,-8 100,-40Z', TAN, 5)}${line('M140,-78 l4,20 M160,-76 v18', 7)}`, 1.35)}`,
      () => `${moon(170, 120, 56)}${night(590)}${G(860, 610, `${U([['M-130,-50 C-80,-74 60,-76 130,-50', 120], ['M-150,-20 C-210,-14 -220,-60 -190,-70', 24]], TAN)}${line('M-120,-114 q10,30 2,60 M-84,-120 q10,34 2,68 M-46,-124 q10,36 2,72 M-8,-124 q10,34 2,70 M30,-122 q10,32 2,64 M66,-116 q10,28 2,56', 14)}`, 1.7)}${B(300, 640, 1.75, { mood: 'happy', e: 'dot', b: 'angry', open: true })}${line('M500,390 l40,-18 M506,430 h48', 9, RED)}`),
    // 천천히 고개를 듦, 달빛에 반짝이는 눈 → 누가 낑낑대나?
    S([13, 14], [11, 11], 'late', [0.55, 0.35],
      () => `${wash(K, 0.35)}${moon(150, 110, 52)}${land(620, K)}${G(660, 390, `${tgh({ m: 'none', e: 'shut' }).replaceAll(TAN, '#3a2716').replaceAll(`fill="${L}" opacity`, `fill="#3a2716" opacity`).replaceAll(`fill="${L}"`, 'fill="#54391f"').replaceAll('fill-opacity=".45"', 'fill-opacity="0"')}${[-22, 22].map((x) => `<ellipse cx="${x}" cy="-10" rx="12" ry="10" fill="${L}"/>` + dot(x - 2, -10, 5)).join('')}`, 3.6)}${G(200, 660, pup({ mood: 'wow', sit: true, lk: [3, -4] }), 1.05)}${line('M460,250 l-24,-24 M850,250 l26,-24', 7, L)}`,
      () => `${wash(TAN, 0.4)}${land(640, K)}${A(G(640, 340, tgh({ mood: 'smile', e: 'half', open: 0.7 }), 3.3), { r: [0, 3], o: [640, 500] })}${N('범', 640, 90)}${G(210, 660, pup({ mood: 'hmm', sit: true, lk: [3, -4], hd: -10 }), 1.1)}`),
    // 일어서자 바위보다도 큼
    S([15], [12], 'late', [0.55, 0.3],
      () => `${moon(160, 130, 64)}${night(600)}${rock(1010, 606, 0.85)}${G(620, 616, tig({ mood: 'smile', e: 'half' }), 2)}${G(130, 650, pup({ mood: 'wow', sit: true, lk: [3, -5], hd: -12 }), 0.75)}`),
    // 내가 누군지 모르는구나 → 어흥!
    S([16, 17], [13, 13], 'late', [0.5, 0.35],
      () => `${moon(190, 120, 54)}${land(600, K)}${G(900, 610, tig({ mood: 'smile', e: 'dot', lk: [2, 3], hd: 10, neck: [66, 14] }), 1.75, -1)}${N('범', 560, 250)}${G(310, 650, pup({ mood: 'wow', b: 'sad', sit: true, lk: [3, -4], hd: -8 }), 1.2)}`,
      () => `${wash(TAN, 0.35)}${G(740, 280, tgh({ mood: 'angry', e: 'dot', open: 1.5 }), 3.1)}${N('범', 740, 60)}${line('M430,200 L330,150 M420,290 H300 M430,380 L330,420 M1050,200 L1130,150 M1060,300 H1160', 14, RED)}${land(640, K)}${A(G(200, 660, pup({ mood: 'ow', sit: true, down: -50, hd: -14 }), 1.2), { r: [-10, -16], o: [200, 660] })}`),
    // 끼잉! 엄마아! → 꼬리를 말고 쏜살같이
    S([18, 19], [14, 15], 'late', [0.5, 0.35],
      () => `${land(620, K)}${A(B(600, 660, 2.8, { mood: 'cry', b: 'sad', down: 34, sit: true }), { t: [[-5, 0], [7, 0]] })}${line('M350,360 q-16,14 0,28 q16,14 0,28 M850,360 q16,14 0,28 q-16,14 0,28', 8, L)}`,
      () => `${moon(1040, 120, 56)}${mount('#5d4122', 0.55)}${choga(170, 540, 0.8, true)}${land(566, K)}${A(G(560, 590, pup({ mood: 'ow', leap: true, down: 30, tail: blob([[6, 20, 10], [14, 34, 10]], L), y: 0 }), 1.45, -1), { t: [[0, 0], [-26, -10]] })}${line('M720,500 h150 M740,540 h190 M720,580 h130', 9, L)}${[[800, 600, 22], [860, 590, 16], [910, 602, 12]].map(([x, y, r]) => ring(x, y, r, PALE, 4)).join('')}`),
    // 꼭 안아 줌 → 다리가 덜덜
    S([20, 21], [16, 16], 'late', [0.5, 0.4],
      () => `${choga(860, 560, 1.5, true)}${land(566, K)}${dot(420, 400, 260, L, 'opacity=".35"')}${G(440, 660, mom({ mood: 'happy', e: 'shut', m: 'smile', sit: true, neck: [40, -34], hd: 8 }), 1.9, -1)}${G(300, 660, pup({ mood: 'cry', sit: true, down: 26 }), 1.45)}${U([['M392,470 C340,520 300,560 236,570', 34]], MID)}`,
      () => `${dot(560, 360, 320, L, 'opacity=".35"')}${land(620, K)}${M(360, 680, 1.8, { mood: 'smile', b: 'sad', m: 'open', sit: true, lk: [3, 2] })}${A(B(740, 660, 1.75, { mood: 'sad', down: 26, lk: [-3, -3] }, -1, 0), { t: [[-4, 0], [5, 0]] })}${line('M640,590 q-14,10 0,20 q14,10 0,20 M836,590 q14,10 0,20 q-14,10 0,20', 7, L)}`),
    // 그게 범이었나 봐요 → 용기가 아니란다
    S([22, 23], [17, 18], 'late', [0.5, 0.4],
      () => `${dot(400, 380, 300, L, 'opacity=".35"')}${land(620, K)}${B(390, 660, 2.2, { mood: 'sad', b: 'sad', m: 'oh', sit: true, lk: [2, -3], down: 20 })}${think(880, 260, 210, `${dot(760, 140, 26, PALE, `stroke="${K}" stroke-width="3"`)}${G(890, 400, tig({ mood: 'smile', e: 'half' }), 0.85)}${line('M690,404 H1070', 5)}${G(740, 404, pup({ mood: 'wow', sit: true }), 0.42)}`, [[600, 270, 13], [650, 264, 18]])}`,
      () => `${dot(600, 360, 330, L, 'opacity=".35"')}${land(640, K)}${G(500, 300, mh({ mood: 'happy', e: 'dot', b: 'sad', m: 'open', lk: [3, 3] }), 2.6, 1, 6)}${flat('M380,400 C300,480 280,620 300,735 H700 C720,600 680,480 600,410Z', MID)}${flat('M440,420 C420,520 440,640 470,735 H600 C620,620 600,500 560,420Z', L)}${N('엄마', 500, 90)}${G(840, 690, pup({ mood: 'smile', b: 'sad', sit: true, down: 16, lk: [-4, -4], hd: -8 }), 1.7)}`),
    // 이제 범이 뭔지 알겠지? → 어른들 말씀을 잘 들을게
    S([24, 25], [19, 19], 'dawn', [0.5, 0.35],
      () => `${mount(TAN, 0.4)}${wall(370, 220)}${C(660, 372, 1.7, { mood: 'happy', e: 'half', m: 'open', lk: [-3, 2] }, -1)}${land(596, PALE, 6)}${B(240, 660, 1.4, { mood: 'smile', b: 'sad', sit: true, lk: [4, -4], hd: -8 }, 1, 0)}`,
      () => `${glow(600, 330, 330)}${land(610, PALE, 6)}${B(470, 660, 2.3, { mood: 'happy', sit: true, hd: 6 })}${G(960, 670, mom({ mood: 'happy', sit: true }), 1.55, -1)}`),
    // 속담 풀이: 크기 견주기 → 함부로 덤빔 → 먼저 알아보고 조심
    S([26, 27, 28], [20, 21, 22], 'day', [0.5, 0.35],
      () => `${land(590, PALE, 6)}${G(720, 600, tig({ mood: 'smile', e: 'dot' }), 1.9)}${G(200, 610, pup({ mood: 'smile', b: 'angry' }), 0.8)}`,
      () => `${land(590, PALE, 6)}${U([['M760,-60 C780,160 740,340 760,480', 210], ['M700,520 H880', 150]], TAN)}${line('M660,60 l70,20 M664,180 l74,16 M660,300 l74,10 M864,110 l-70,20 M860,240 l-70,14', 26)}${line('M660,570 V530 M730,586 V540 M800,586 V540 M870,570 V530', 9)}${B(300, 640, 1.6, { mood: 'happy', e: 'shut', b: 'angry', open: true, hd: -10 })}${line('M470,430 l40,-20 M476,470 h50', 9, RED)}`,
      () => `${mount(TAN, 0.45)}${land(580, PALE, 6)}${G(900, 420, tig({ mood: 'sleep', lie: true }), 0.7)}${G(420, 640, rock(0, 0), 1.35)}${G(300, 650, pup({ mood: 'smile', b: 'up', lk: [4, -2], sit: true }), 1.6)}${G(520, 420, ch({ mood: 'smile', e: 'dot', lk: [4, 0] }), 1)}${flat('M440,412 C500,446 580,452 640,470 L600,520 H430Z', '#5d4122')}`),
  ];
};
