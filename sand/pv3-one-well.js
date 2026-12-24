// 우물을 파도 한 우물(속담 이야기, 옛날 가뭄 든 여름 들판). ko·en: 단계마다 시작하는 본문 줄 번호
// 형 — 껑충하고 홀쭉함, 긴 얼굴, 이마에 흰 띠, 뒤로 땋아 늘인 머리에 짙은 댕기, 짙은 조끼, 걷어 올린 바지    아우 — 땅딸막하고 다부짐, 네모지고 둥근 얼굴, 굵은 눈썹, 뒤로 땋은 머리에 붉은 댕기, 콧등에 흙
// 할아버지 — 구부정하고 자그마함, 곧추선 흰 상투, 삐죽삐죽한 흰 수염, 소매 넓은 두루마기, 옹이 지팡이    땅속은 자른 모습으로, 물은 맨 아래 층에
export default (k) => {
  const { K, L, RED, A, N, G, P, at } = k;
  const TAN = '#c8a05a', MID = '#7d5a30', PALE = '#ead6a8';
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 5) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const box = (d, c = L, sw = 5) => P(d, ink(c, sw));
  const dot = (x, y, r, c = K, sw = 0) => `<circle cx="${x}" cy="${y}" r="${r}" ${sw ? ink(c, sw) : `fill="${c}"`}/>`;
  const oval = (x, y, rx, ry, c = L, sw = 5) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(c, sw)}/>`;
  const list = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const glow = (x, y, r, o = 0.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${L}" opacity="${o}"/>`;
  const dim = (g, o = 0.4) => `<g opacity="${o}">${g}</g>`;
  const wall = (c = TAN, o = 0.4) => P('M-40,-20 H1240 V715 H-40Z', `fill="${c}" opacity="${o}"`);
  const floor = (y = 590, c = K) => P(`M-40,${y} H1240 V715 H-40Z`, `fill="${c}"`);
  const rays = (x, y, r, n = 7, a0 = -160, a1 = -20, l = 34, c = K, sw = 7) => list(n, (i) => { const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a); return line(`M${(x + r * C).toFixed(1)},${(y + r * S).toFixed(1)} L${(x + (r + l) * C).toFixed(1)},${(y + (r + l) * S).toFixed(1)}`, sw, c); });
  const SC = (ko, en, sky, light, ...f) => ({ ko, en, sky, light, draw: () => f[at.step]() }); // 장면 하나: 단계마다 그림 하나
  // 생각 풍선(속그림은 가운데가 원점)
  const think = (x, y, r, g, [a, b]) => `${[[0.12, 9], [0.3, 14]].map(([t, q]) => dot(a + (x - a) * t, b + (y - b) * t, q, L, 5)).join('')}<circle cx="${x}" cy="${y}" r="${r}" fill="${L}" stroke="${K}" stroke-width="6" stroke-dasharray="3 14" stroke-linecap="round"/>${G(x, y, g)}`;
  // 이목구비(가운데가 원점, 얼굴 반지름 40쯤)
  const MOOD = { smile: ['dot', 'soft', 'smile'], laugh: ['happy', 'up', 'laugh'], talk: ['dot', 'soft', 'open'], sad: ['dot', 'sad', 'sad'], cry: ['tight', 'sad', 'wail'], mad: ['dot', 'mad', 'sad'], shout: ['dot', 'mad', 'yell'], wow: ['wide', 'up', 'oh'], flat: ['dot', 'soft', 'flat'], sleep: ['shut', 'none', 'smile'], worry: ['dot', 'sad', 'open'], kind: ['happy', 'soft', 'smile'], tight: ['tight', 'mad', 'flat'] };
  const mug = ({ mood = 'smile', e = 14, ey = 2, my = 19, look = [0, 0], er = 5, bw = 4, brow, eyes, mouth, ms = 1, bc = K } = {}) => {
    const m = MOOD[mood], E = eyes || m[0], B = brow || m[1], M = mouth || m[2], [lx, ly] = [look[0] * 4, look[1] * 3];
    const eye = (q) => { const x = q * e; return { dot: dot(x + lx, ey + ly, er), wide: dot(x, ey, er + 3.4) + dot(x + 2.6, ey - 3, 2.8, L), happy: line(`M${x - 7},${ey + 3} q7,-10 14,0`, 4.6), shut: line(`M${x - 7},${ey} q7,7 14,0`, 4.4), tight: line(`M${x + q * 6},${ey - 6} L${x - q * 5},${ey} L${x + q * 6},${ey + 6}`, 4.4), half: dot(x + lx, ey + 1, er) + line(`M${x - 8},${ey - 4} h16`, 4.4) }[E]; };
    const br = (q) => { const x = q * e, y = ey - 14; return { none: '', soft: line(`M${x - 6},${y} q6,-4 12,0`, bw, bc), up: line(`M${x - 7},${y - 3} q7,-7 14,0`, bw, bc), sad: line(`M${x + q * 7},${y + 3} L${x - q * 5},${y - 4}`, bw, bc), mad: line(`M${x + q * 8},${y - 5} L${x - q * 5},${y + 4}`, bw + 0.8, bc) }[B]; };
    const mo = { none: '', smile: line('M-9,-1 q9,10 18,0', 4.6), open: P('M-9,-4 Q0,-1 9,-4 Q9,11 0,11 Q-9,11 -9,-4Z', `fill="${K}"`), laugh: P('M-15,-5 Q0,0 15,-5 C15,16 -15,16 -15,-5Z', `fill="${K}"`), sad: line('M-9,6 q9,-10 18,0', 4.6), yell: `<ellipse cy="3" rx="11" ry="9.5" fill="${K}"/>`, oh: `<ellipse cy="4" rx="7" ry="9" fill="${K}"/>`, wail: P('M-13,10 C-13,-9 13,-9 13,10 Q0,5 -13,10Z', `fill="${K}"`), flat: line('M-8,2 h16', 4.6), pout: line('M-6,5 q6,-8 12,0', 4.8), tongue: line('M-9,-1 q9,8 18,0', 4.6) + P('M-1,4 v5 q5,8 10,0 v-7Z', ink(RED, 3)) }[M];
    return `${br(-1)}${br(1)}${eye(-1)}${eye(1)}${G(0, my, mo, ms)}`;
  };
  // 몸 하나(사람·동물 두루, 앞모습). 발끝이 원점, 손 자리는 두 어깨 가운데에서 잰 [x, y]
  const fig = (o = {}) => {
    const { w = 25, hw = w + 4, leg = 44, tor = 58, c = MID, c2 = K, cl = L, hand = L, foot = K, sleeve = 48, pants = 100, lw = 17, aw = 16, skirt = 0, egg = false, belly = '', arm = [w + 15, tor * 0.9], arm2 = [-w - 15, tor * 0.9], hold = '', hold2 = '', sit = false, legs = true, walk = false, lean = 0, over = '', under = '', top = '', tail = '', head = '', hy = -34, hs = 1, hd = 0, bare = [] } = o;
    const dn = sit === 'floor' ? leg - 12 : sit ? leg * 0.44 : 0, sy = -leg - tor, hem = -leg + 6, lx = hw * 0.5;
    const tube = (d, sw, a, b, n) => `${line(d, sw + 9, K)}${line(d, sw, a)}${n ? P(d, `pathLength="100" stroke-linecap="butt" stroke-dasharray="${n} 200" fill="none" stroke="${b}" stroke-width="${sw}" stroke-linejoin="round"`) : ''}${n && n < 100 ? P(d, `pathLength="100" stroke-linecap="butt" stroke-dasharray="1.6 200" stroke-dashoffset="${-n}" fill="none" stroke="${K}" stroke-width="${sw}"`) : ''}`;
    const shoe = (x, y, q) => bare.includes(q) ? P(`M${x - q * 8},${y} v-9 q${q * 4},-7 ${q * 14},-5 q${q * 12},3 ${q * 12},14Z`, ink(cl, 4)) : P(`M${x - q * 9},${y} v-11 q${q * 4},-7 ${q * 14},-5 q${q * 15},3 ${q * 14},16Z`, ink(foot, 4));
    const shin = (q) => { const x = q * lx, s = sit === 'floor' ? `${tube(`M${x},${-leg + 2 + dn} Q${q * hw * 2.5},${-leg - 4 + dn} ${q * hw * 1.5},-9 L${-q * 4},-8`, lw, cl, c2, pants)}${dot(-q * 8, -9, lw * 0.6, foot === K ? K : foot, 4)}` : sit ? `${tube(`M${x},${-leg * 0.56 - 2} L${x + q * 5},-12`, lw, cl, c2, pants)}${shoe(x + q * 5, 0, q)}${oval(x + q * 3, -leg * 0.56, lw * 0.82, lw * 0.75, pants > 20 ? c2 : cl, 4)}` : `${tube(`M${x},${-leg - 4} V-10`, lw, cl, c2, pants)}${shoe(x, 0, q)}`; return walk ? A(s, { o: [x, -leg], r: [-15 * q, 15 * q] }) : s; };
    const lim = ([a, b], q) => { const ax = q * (w - 5), up = b < -6, y0 = sy + 12, d = `M${ax},${y0} Q${((ax + q * (up ? 18 : 26) + a) / 2).toFixed(1)},${((y0 + sy + b) / 2 + (up ? 4 : 18)).toFixed(1)} ${a},${sy + b}`; return `${G(a, sy + b, q > 0 ? hold : hold2)}${tube(d, aw, hand, c, sleeve)}${dot(a, sy + b, aw * 0.72, hand, 4.4)}`; };
    const hi = ([a, b]) => b < 0 && Math.abs(a) < 52;
    const body = egg ? P(`M0,${sy - 8} C${w * 1.1},${sy - 8} ${hw * 1.25},${hem - 34} ${hw},${hem - 4} C${hw * 0.8},${hem + 12} ${-hw * 0.8},${hem + 12} ${-hw},${hem - 4} C${-hw * 1.25},${hem - 34} ${-w * 1.1},${sy - 8} 0,${sy - 8}Z`, ink(c)) : P(`M${-w},${sy + 16} Q${-w},${sy - 3} ${-w + 16},${sy - 4} H${w - 16} Q${w},${sy - 3} ${w},${sy + 16} L${hw},${hem} Q0,${hem + 7} ${-hw},${hem}Z`, ink(c));
    const sk = skirt ? P(`M${-hw + 5},${hem - 14} H${hw - 5} L${hw + 14},${hem + skirt} Q0,${hem + skirt + 9} ${-hw - 14},${hem + skirt}Z`, ink(c2)) : '';
    return `${tail ? G(0, -leg + dn, tail) : ''}${legs ? shin(-1) + shin(1) : ''}<g transform="translate(0,${dn.toFixed(1)}) rotate(${lean},0,${-leg})">${under}${sk}${body}${belly}${over}${hi(arm2) ? '' : lim(arm2, -1)}${hi(arm) ? '' : lim(arm, 1)}<g transform="translate(0,${sy + hy * hs}) rotate(${hd},0,30) scale(${hs})">${head}</g>${top}${hi(arm2) ? lim(arm2, -1) : ''}${hi(arm) ? lim(arm, 1) : ''}</g>`;
  };
  // 사람 얼굴: fw 반폭, ft 이마 높이, fc 턱, sq 네모진 정도
  const skull = (fw = 40, ft = 38, fc = 38, sq = 0.55, c = L) => P(`M${-fw},-2 C${-fw},${-ft * 1.33} ${fw},${-ft * 1.33} ${fw},-2 C${fw},${fc * (0.35 + sq * 0.6)} ${fw * sq},${fc} 0,${fc} C${-fw * sq},${fc} ${-fw},${fc * (0.35 + sq * 0.6)} ${-fw},-2Z`, ink(c, 5));
  // 놓기: 이름표는 정수리 위. tall 은 크기 1일 때 키
  const put = (make, name, tall) => (x, y, s = 1, o = {}, f = 1) => `${G(x, y, make(o), s, f)}${o.n ? N(name, x, Math.max(56, Math.round(y - s * (tall - (o.sit === 'floor' ? 34 : o.sit ? 20 : 0))) - 12)) : ''}`;
  const cap = (d, c = K) => P(d, `fill="${c}"`);
  const far = (y = 480, o = 0.35) => dim(P(`M-40,${y} C100,${y - 120} 240,${y - 60} 360,${y - 110} C520,${y - 190} 660,${y - 60} 800,${y - 90} C940,${y - 160} 1100,${y - 80} 1240,${y - 120} V715 H-40Z`, `fill="${MID}"`), o);
  // ── 인물 ──
  const collar = (y, w = 15, c = L) => box(`M${w},${y - 4} L-4,${y + 32} L6,${y + 36} L${w + 9},${y + 2}Z M${-w},${y - 4} L6,${y + 36} L-6,${y + 38} L${-w - 9},${y + 2}Z`, c, 3.4);
  const tie = (y, c = K) => line(`M2,${y} q-12,14 -5,32 M2,${y} q14,10 13,26`, 5, c);
  const brHead = (o) => `${ears(33, 6, 8)}${cap('M-35,-8 C-48,-72 48,-72 35,-8Z')}${line('M-4,-54 q-4,-12 -14,-14 M5,-54 q1,-12 11,-15',4)}${skull(32, 38, 46, 0.5)}${mug({ my: 25, e: 13, ...o })}${line('M-1,6 q7,8 -3,10', 3.6)}${cap('M-32,-14 C-34,-52 34,-52 32,-14 C20,-26 -20,-26 -32,-14Z')}${box('M-35,-30 Q0,-40 35,-30 V-16 Q0,-27 -35,-16Z', L, 3.6)}${box('M33,-28 L56,-40 L50,-24 L60,-12 L34,-16Z', L, 3.6)}`;
  const ears = (x = 41, y = 4, r = 9) => dot(-x, y, r, L, 4.6) + dot(x, y, r, L, 4.6);
  const br = put((o) => fig({ w: 23, hw: 25, leg: 62, tor: 64, c: L, c2: PALE, sleeve: 62, pants: 58, foot: TAN, aw: 14, lw: 16, hy: -40, over: `${box('M-25,-118 L-9,-128 L-3,-60 L-27,-57Z M25,-118 L9,-128 L3,-60 L27,-57Z', MID, 4)}${line('M-3,-84 h6', 5)}`, under: G(-4, -160, pig.replaceAll(RED, MID)), ...o, head: brHead(o) }), '형', 238);
  const pig = `${line('M30,8 C46,26 40,50 48,72', 17)}${line('M37,30 l12,-6 M38,48 l12,-6', 3, L)}${box('M38,70 L58,70 L64,100 L50,88 L36,100Z', RED, 3.4)}`;
  const boHead = (o) => `${ears(43, 6, 10)}${skull(43, 34, 34, 0.86)}${cap('M-43,4 C-50,-58 50,-58 43,4 C38,-16 22,-24 0,-32 C-22,-24 -38,-16 -43,4Z')}${line('M0,-32 V-46', 3, L)}${mug({ my: 18, e: 17, bw: 7, ...o })}${box('M-7,9 q7,-7 14,0 q-7,6 -14,0Z', TAN, 3)}`;
  const bo = put((o) => fig({ w: 29, hw: 32, leg: 36, tor: 52, c: L, c2: MID, sleeve: 72, pants: 74, foot: TAN, aw: 18, lw: 20, hy: -31, over: `${collar(-84)}${tie(-52)}`, under: G(0, -114, pig), ...o, head: boHead(o) }), '아우', 172);
  const gaHead = (o) => `${box('M-9,-48 C-20,-66 -14,-84 0,-84 C14,-84 20,-66 9,-48Z', L, 4.6)}${line('M-12,-56 h24', 5)}${ears(37, 6, 9)}${skull(37, 40, 38, 0.6)}${box('M-37,-8 C-44,-56 44,-56 37,-8 Q0,-34 -37,-8Z', L, 4.4)}${line('M-24,-26 L-10,-46 M-10,-31 L-4,-48 M10,-31 L4,-48 M24,-26 L10,-46', 3, MID)}${mug({ my: 23, bw: 7, e: 14, ...o })}${line('M-1,4 q8,8 -3,10', 3.6)}${box('M-34,14 L-38,42 L-24,40 L-20,60 L-8,52 L0,74 L8,52 L20,60 L24,40 L38,42 L34,14 C24,42 -24,42 -34,14Z', L, 3.8)}`;
  const cane = (h = 150) => `${line(`M0,-26 V${h}`, 12)}${line(`M0,-26 V${h - 3}`, 5, TAN)}${dot(0, -30, 11, TAN, 5)}`;
  const ga = put((o) => fig({ w: 28, hw: 34, leg: 44, tor: 66, skirt: 22, c: L, c2: L, sleeve: 84, pants: 90, foot: K, aw: 21, lw: 17, hy: -31, lean: 4, over: `${collar(-102, 15, PALE)}${tie(-66)}`, ...o, head: gaHead(o) }), '할아버지', 198);
  // ── 물건·땅 ──
  const spade = (l = 120) => `${line(`M0,${-l * 0.5} V${l * 0.5}`, 13)}${line(`M0,${-l * 0.5} V${l * 0.5}`, 6, TAN)}${box(`M-8,${l * 0.5 - 14} H8 L19,${l * 0.5 + 6} V${l * 0.5 + 30} Q16,${l * 0.5 + 50} 0,${l * 0.5 + 52} Q-16,${l * 0.5 + 50} -19,${l * 0.5 + 30} V${l * 0.5 + 6}Z`, TAN, 4.6)}${cap(`M-19,${l * 0.5 + 24} H-10 Q-8,${l * 0.5 + 38} 0,${l * 0.5 + 39} Q8,${l * 0.5 + 38} 10,${l * 0.5 + 24} H19 V${l * 0.5 + 30} Q16,${l * 0.5 + 52} 0,${l * 0.5 + 54} Q-16,${l * 0.5 + 52} -19,${l * 0.5 + 30}Z`)}`;
  const mound = (x, y, s = 1, c = MID) => G(x, y, `${box('M-60,0 C-50,-20 -34,-24 -24,-40 C-10,-58 14,-54 22,-38 C38,-32 52,-16 60,0Z', c, 6)}${line('M-22,-16 h12 M4,-30 h12 M24,-12 h10', 4)}`, s);
  const hole = (x, y, rx, ry = rx * 0.3, c = K) => oval(x, y, rx, ry, c, 7);
  const lip = (x, y, rx, ry, c, h = 90) => cap(`M${x - rx - 6},${y} H${x - rx} A${rx},${ry} 0 0 0 ${x + rx},${y} H${x + rx + 6} V${y + h} H${x - rx - 6}Z`, c) + line(`M${x - rx},${y} A${rx},${ry} 0 0 0 ${x + rx},${y}`, 7);
  const soil = (y = 560, c = TAN) => P(`M-40,${y} H1240 V715 H-40Z`, `fill="${c}"`) + line(`M-40,${y} H1240`, 6);
  const crack = (x, y, s = 1) => G(x, y, line('M0,0 L30,18 L22,44 L60,60 M30,18 L70,6 L96,20 M22,44 L-10,62 M0,0 L-36,14 L-60,4', 7), s);
  const sun = (x, y, r, c = L) => `${dot(x, y, r, c, 7)}${A(list(12, (i) => { const a = (i * Math.PI) / 6; return line(`M${(x + (r + 18) * Math.cos(a)).toFixed(0)},${(y + (r + 18) * Math.sin(a)).toFixed(0)} L${(x + (r + 50) * Math.cos(a)).toFixed(0)},${(y + (r + 50) * Math.sin(a)).toFixed(0)}`, 9); }), { r: [0, 15], o: [x, y] })}`;
  const hut = (x, y, s = 1) => G(x, y, `${box('M-90,0 V-74 H90 V0Z', PALE, 5)}${box('M-24,0 V-58 H24 V0Z', L, 4)}${line('M0,0 V-58 M-24,-30 H24', 3)}${box('M-130,-62 C-120,-110 -60,-142 0,-142 C60,-142 120,-110 130,-62 C60,-76 -60,-76 -130,-62Z', TAN, 6)}${line('M-80,-84 q10,-26 30,-40 M-10,-84 v-46 M70,-84 q-8,-26 -26,-40', 3.4)}`, s);
  const tree = (x, y, s = 1, c = MID) => G(x, y, `${line('M0,0 C-8,-60 8,-110 0,-160 M0,-90 L44,-136 M0,-110 L-42,-154', 22)}${box('M-90,-160 C-124,-196 -92,-244 -54,-234 C-40,-276 34,-280 50,-238 C94,-248 122,-196 88,-160 C60,-136 -62,-136 -90,-160Z', c, 6)}`, s);
  // 땅을 자른 모습: 땅 위 y0, 구덩이 하나의 깊이
  const under = (y0, wet = 0) => `${P(`M-40,${y0} H1240 V715 H-40Z`, `fill="${MID}"`)}${line(`M-40,${y0} H1240`, 8)}${list(16, (i) => dot(40 + ((i * 283) % 1130), y0 + 60 + ((i * 97) % 300), 7 + (i % 3) * 4, TAN, 3))}${wet ? `${P(`M-40,${wet} q60,-16 120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 V715 H-40Z`, `fill="${L}"`)}${line(`M-40,${wet} q60,-16 120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0`, 6)}${list(9, (i) => line(`M${40 + i * 140},${wet + 34} q18,-12 36,0 t36,0`, 5, MID))}` : ''}`;
  const pit = (x, y0, w, d, c = PALE) => box(`M${x - w / 2},${y0 - 4} V${y0 + d - 14} Q${x - w / 2},${y0 + d} ${x - w / 2 + 16},${y0 + d} H${x + w / 2 - 16} Q${x + w / 2},${y0 + d} ${x + w / 2},${y0 + d - 14} V${y0 - 4}Z`, c, 7) + cap(`M${x - w / 2 + 3},${y0 - 14} h${w - 6} v18 h${-w + 6}Z`, c);
  const ladder = (x, y1, y2) => `${line(`M${x - 20},${y1} V${y2} M${x + 20},${y1} V${y2}`, 8)}${list(Math.floor((y2 - y1) / 34), (i) => line(`M${x - 20},${y1 + 20 + i * 34} h40`, 6))}`;
  const rice = (x, y, s = 1) => G(x, y, A(line('M0,0 C-2,-20 -14,-34 -22,-40 M0,0 V-50 M0,0 C2,-20 14,-34 22,-40', 7), { r: [-4, 5], o: [0, 0] }), s);
  const drop = (x, y, s = 1) => G(x, y, box('M0,-22 C16,0 18,20 0,22 C-18,20 -16,0 0,-22Z', L, 4.6), s);
  const TEN = [[150, 250], [360, 170], [590, 240], [820, 160], [1050, 230], [230, 420], [470, 400], [700, 430], [930, 380], [1090, 480]];
  return [
    // 비 없는 마을 → 쩍쩍 갈라진 논, 마른 샘
    SC([0, 1], [0, 0], 'day', [0.7, 0.25],
      () => `${sun(890, 160, 62)}${far(430, 0.4)}${soil(430)}${hut(200, 450, 1)}${hut(450, 430, 0.75)}${hut(1090, 440, 0.8)}${[[120, 540], [420, 520], [700, 500], [930, 540], [560, 620], [240, 640], [840, 640]].map(([x, y], i) => crack(x, y, 0.9 + (i % 3) * 0.2)).join('')}`,
      () => `${wall(PALE, 0.7)}${line('M-20,140 L120,190 L260,120 L420,200 L560,110 L720,170 L860,80 M120,190 L90,360 L230,420 L200,560 L330,700 M420,200 L460,340 L230,420 M460,340 L620,400 L560,560 L640,700 M620,400 L720,170 M860,80 L960,200 L1240,140 M200,560 L-20,600 M560,560 L330,700 M90,360 L-20,330', 13)}${oval(930, 440, 230, 130, TAN, 9)}${oval(930, 462, 170, 88, MID, 6)}${[[720, 380, 1.1], [780, 330, 0.9], [890, 310, 1.1], [1010, 320, 1], [1110, 370, 1.1], [1150, 460, 1], [700, 480, 1]].map(([x, y, s]) => G(x, y, box('M-36,14 C-40,-14 -10,-26 8,-24 C34,-22 42,6 32,18Z', L, 5), s)).join('')}${line('M880,450 l30,16 l-8,26 M960,430 l24,20 l34,-6', 6)}${[[300, 300], [250, 520], [470, 480]].map(([x, y]) => G(x, y, line('M0,0 C-4,-50 -30,-90 -60,-60 L-66,-40 M0,0 C2,-60 30,-104 58,-64 L62,-42 M0,0 C0,-40 -8,-70 -24,-76', 8), 1)).join('')}`),
    // 이 들판 아래에 물이 있을 게다 → 제가 먼저! → 저도 열심히
    SC([2, 3, 4], [1, 2, 3], 'day', [0.45, 0.3],
      () => `${far(420, 0.3)}${soil(560)}${br(200, 640, 1.35, { mood: 'flat', look: [1, 0] })}${bo(370, 650, 1.35, { mood: 'flat', look: [1, 0] })}${ga(700, 680, 2.1, { n: 1, mood: 'talk', arm: [76, 40], arm2: [-46, 36], hold2: cane(72), look: [1, 1] })}${line('M960,530 V640 M930,610 L960,646 L990,610', 11, RED)}${crack(1060, 600, 1)}`,
      () => `${glow(600, 320, 330)}${soil(650)}${br(560, 830, 2.5, { n: 1, mood: 'laugh', eyes: 'dot', arm: [66, -78], hold: G(2, 6, spade(110), 1, 1, 0), arm2: [-10, 30] })}${bo(1010, 790, 1.7, { mood: 'smile', look: [-1, -0.6] })}`,
      () => `${soil(640)}${ga(980, 740, 1.7, { mood: 'kind', arm2: [-40, 40], hold2: cane(70) })}${bo(500, 740, 2.7, { n: 1, mood: 'smile', mouth: 'open', arm: [70, 10], arm2: [-50, 30], hold: G(0, 0, spade(110), 0.9) })}`),
    // 형은 동쪽, 아우는 서쪽 → 무릎 깊이에서 멈춤 → 저기를 파야지
    SC([5, 6, 7], [4, 4, 5], 'day', [0.5, 0.3],
      () => `${sun(600, 110, 40)}${far(400, 0.35)}${soil(430)}${tree(1010, 440, 0.75)}${bo(210, 560, 1.1, { mood: 'flat', brow: 'mad', arm: [40, 20], arm2: [20, 44], look: [0, 1] })}${G(272, 520, spade(100), 0.9, 1, -24)}${mound(110, 570, 0.8)}${br(900, 560, 1.1, { mood: 'laugh', arm: [44, 10], arm2: [22, 40] })}${G(962, 510, spade(110), 0.9, 1, -24)}${mound(1070, 590, 0.6)}${line('M500,520 H350 M380,494 L346,520 L380,546 M680,520 H790 M760,494 L794,520 L760,546', 9, RED)}`,
      () => `${soil(330)}${hole(560, 520, 210, 62)}${br(560, 610, 1.95, { mood: 'laugh', arm: [48, 30], arm2: [20, 56], hold: G(6, 0, spade(110), 1, 1, -22) })}${lip(560, 520, 210, 62, TAN, 200)}${mound(900, 520, 1.5)}${A([[700, 330], [760, 260], [820, 330]].map(([x, y]) => dot(x, y, 14, MID, 4)).join(''), { t: [[0, 0], [30, 24]] })}`,
      () => `${soil(600)}${br(430, 800, 2.35, { n: 1, mood: 'sad', brow: 'soft', mouth: 'open', look: [1, 0], arm: [80, -20], arm2: [-40, 40] })}${line('M690,470 C780,400 860,410 930,520 M884,508 L934,530 L950,476', 10, RED, 'stroke-dasharray="3 0"')}${hole(150, 640, 110, 28)}${crack(960, 610, 1)}`),
    // 또 무릎 깊이까지 → 이번엔 저 나무 옆이다 → 해 질 녘 구덩이 열 개 → 열 개 모두 뽀얗게 말라 있음
    SC([8, 9, 10, 11], [6, 7, 8, 9], 'dusk', [0.5, 0.35],
      () => `${soil(360)}${hole(210, 450, 130, 34)}${mound(60, 460, 0.8)}${hole(700, 540, 190, 54)}${br(700, 614, 1.75, { mood: 'flat', brow: 'mad', arm: [48, 34], arm2: [22, 56], look: [0, 1], hold: G(6, 0, spade(110), 1, 1, -22) })}${lip(700, 540, 190, 54, TAN, 180)}${mound(1010, 540, 1.2)}`,
      () => `${soil(600)}${tree(960, 610, 1.6)}${hole(120, 640, 100, 26)}${br(480, 800, 2.35, { n: 1, mood: 'shout', arm: [84, -30], arm2: [-50, 20] })}${line('M730,420 l54,-14 M740,460 l50,4', 9, RED)}`,
      () => `${dot(180, 240, 74, RED, 0)}${far(330, 0.5)}${soil(320)}${tree(1100, 340, 0.8, K)}${TEN.map(([x, y], i) => { const Y = 370 + (y - 160) * 0.8, s = 0.55 + (Y - 370) * 0.0014; return hole(x, Y, 92 * s, 27 * s) + mound(x + 96 * s, Y + 4, 0.55 * s); }).join('')}${br(640, 480, 0.8, { mood: 'sad', arm: [30, 40], arm2: [-30, 40], lean: 6 })}`,
      () => `${wall(TAN, 0.9)}${TEN.map(([x, y], i) => dot(x, y, 78, MID, 8) + dot(x, y + 8, 56, L, 5) + G(x - 14, y - 6, line('M-20,0 L4,8 L0,28 M4,8 L30,-6', 5), 0.9, i % 2 ? 1 : -1)).join('')}`),
    // 아직도 그 구덩이 하나냐? → 흙이 짙어졌어요
    SC([12, 13], [10, 11], 'dusk', [0.4, 0.35],
      () => `${under(330)}${pit(760, 330, 230, 250)}${br(440, 330, 1.05, { n: 1, mood: 'talk', look: [1, 1], lean: 14, arm: [50, 30] })}${bo(760, 574, 1.05, { mood: 'smile', look: [-1, -1], arm: [34, 10] })}${mound(960, 328, 1.3)}${mound(1070, 328, 0.9)}`,
      () => `${wall(MID, 0.45)}${bo(420, 760, 2.7, { n: 1, mood: 'smile', mouth: 'open', look: [1, 0.4], arm: [70, 0], arm2: [-44, 40], hold: G(10, -14, box('M-26,8 C-28,-14 -10,-26 4,-22 C22,-20 30,0 24,10Z', K, 4), 1.2) })}${[[800, 200, L], [930, 320, TAN], [1070, 450, MID]].map(([x, y, c], i) => G(x, y, box('M-60,30 C-66,-20 -24,-50 8,-46 C46,-42 70,0 56,32Z', c, 7), 1.05)).join('')}`),
    // 같은 자리를 파 내려감(이 이야기의 그림) → 큰 돌을 살살 → 흙이 차가워졌어
    SC([14, 15, 16], [12, 13, 13], 'day', [0.5, 0.2],
      () => `${sun(990, 70, 34)}${under(170)}${pit(600, 170, 220, 400)}${ladder(668, 120, 566)}${bo(590, 564, 0.95, { mood: 'flat', brow: 'mad', look: [0, 1], arm: [50, 20], arm2: [14, 40], hold: G(2, 6, spade(80), 0.8, 1, 16) }, -1)}${mound(390, 168, 1.5)}${mound(250, 168, 1.1)}${mound(820, 168, 1.3)}${line('M930,300 V520 M904,488 L930,526 L956,488', 11, L)}`,
      () => `${wall(MID, 0.9)}${pit(600, 0, 760, 600, TAN)}${G(720, 440, box('M-120,130 C-150,30 -90,-90 10,-86 C110,-90 160,20 130,130Z', PALE, 9) + line('M-60,-10 l50,30 M40,-30 l36,40 M-20,70 l50,-10', 6))}${bo(400, 640, 2.05, { mood: 'tight', mouth: 'flat', lean: 10, arm: [74, 14], arm2: [62, 44] })}${A(line('M860,300 q50,20 56,76 M846,248 q90,24 104,120', 9, K), { r: [0, 5], o: [720, 440] })}${cap('M-40,600 H1240 V715 H-40Z', MID)}`,
      () => `${wall(MID, 0.9)}${pit(600, -40, 900, 700, TAN)}${bo(560, 760, 2.7, { n: 1, mood: 'worry', arm: [8, 20], arm2: [-54, 46] })}${line('M690,430 q18,-8 16,-26 M716,444 q24,-10 24,-34', 7)}${[[330, 560], [860, 600], [930, 520]].map(([x, y]) => G(x, y, line('M0,-20 V20 M-17,-10 L17,10 M-17,10 L17,-10', 6, L))).join('')}`),
    // 발밑에서 졸졸 → 물이다! → 퐁퐁 솟아 바닥을 채움(비친 얼굴)
    SC([17, 18, 19], [14, 15, 15], 'day', [0.5, 0.3],
      () => `${wall(MID, 0.8)}${cap('M-40,540 H1240 V715 H-40Z', MID)}${[-1, 1].map((q) => G(600 + q * 120, 560, `${line('M0,-600 V-60', 150)}${line('M0,-600 V-60', 136, L)}${box('M-84,0 V-40 C-84,-90 84,-90 84,-40 V0Z', TAN, 8)}${line('M-60,-150 H60', 0.1)}`)).join('')}${box('M640,30 H800 V330 H640Z M400,30 H560 V330 H400Z', MID, 7)}${A(P('M330,590 C380,560 460,574 520,566 C620,552 760,560 860,574 C920,584 900,622 820,620 C700,636 520,632 400,624 C340,620 310,606 330,590Z', ink(L, 6)), { s: [1, 1.05], o: [600, 590] })}${line('M470,596 q20,-10 40,0 t40,0 M680,594 q20,-10 40,0 t40,0', 6, MID)}${drop(960, 480, 1)}${drop(1010, 430, 0.8)}${drop(250, 480, 1)}`,
      () => `${wall(MID, 0.9)}${pit(600, -40, 760, 780, PALE)}${A(bo(600, 730, 2.5, { n: 1, mood: 'laugh', arm: [70, -56], arm2: [-70, -56] }), { t: [[0, 0], [0, -14]] })}${cap('M226,610 q40,-16 80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 q14,-6 28,0 V715 H226Z', L)}${line('M226,610 q40,-16 80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0', 7)}${[[420, 560, 1.2], [790, 560, 1.2], [360, 500, 0.9], [850, 500, 0.9]].map(([x, y, s]) => drop(x, y, s)).join('')}`,
      () => `${wall(TAN, 0.9)}${dot(600, 335, 312, MID, 12)}${dot(600, 335, 240, L, 9)}${dim(`${G(490, 330, brHead({ mood: 'laugh' }), 1.35)}${G(720, 300, gaHead({ mood: 'laugh' }), 1.25)}${G(610, 450, boHead({ mood: 'laugh' }), 1.3)}`, 0.6)}${N('아우', 610, 390)}${[[430, 440], [770, 420], [600, 200]].map(([x, y], i) => A(oval(x, y, 44, 16, 'none', 5) + oval(x, y, 20, 7, 'none', 4), { s: [0.8, 1.15], o: [x, y] })).join('')}`),
    // 나는 왜 물이 없었을까요? → 얕게 파서 물까지 닿지 못했지 → 한 우물을 파라
    SC([20, 21, 22], [16, 17, 17], 'day', [0.5, 0.3],
      () => `${soil(640)}${br(580, 800, 2.4, { n: 1, mood: 'wow', mouth: 'open', arm: [44, -40], arm2: [-50, 10], hd: 6 })}${hole(960, 650, 120, 32)}${hole(180, 650, 120, 32)}`,
      () => `${under(300, 590)}${list(10, (i) => pit(330 + i * 60, 300, 38, 62))}${pit(1010, 300, 120, 340)}${cap('M954,592 q28,-12 56,0 t56,0 V634 H954Z', L)}${ga(180, 300, 1.05, { n: 1, mood: 'talk', arm: [54, 20], hold2: cane(62), arm2: [-44, 46] })}${line('M620,400 V560', 9, RED, 'stroke-dasharray="3 20"')}${line('M1010,340 V560 M984,528 L1010,566 L1036,528', 10, RED)}`,
      () => `${glow(600, 320, 330)}${soil(650)}${ga(590, 810, 2.6, { n: 1, mood: 'laugh', eyes: 'happy', arm: [44, -50], arm2: [-46, 36], hold2: cane(74) })}`),
    // 나도 도울게
    SC([23], [18], 'day', [0.5, 0.3],
      () => `${soil(400)}${hole(640, 560, 260, 74)}${oval(640, 574, 180, 40, L, 5)}${br(330, 640, 1.95, { n: 1, mood: 'laugh', arm: [80, -6], arm2: [-40, 40], look: [1, 0.4] })}${bo(960, 660, 1.95, { mood: 'laugh', arm2: [-78, -4], arm: [46, 40] })}${G(200, 560, spade(150), 1.2, 1, 12)}`),
    // 논이 다시 푸르러짐
    SC([24], [19], 'day', [0.5, 0.3],
      () => `${far(330, 0.45)}${hut(170, 340, 0.6)}${hut(1060, 330, 0.55)}${P('M-40,330 H1240 V715 H-40Z', `fill="${L}"`)}${line('M-40,330 H1240 M-40,430 C300,410 800,440 1240,420 M-40,560 C300,540 800,570 1240,550', 12, MID)}${list(16, (i) => rice(30 + i * 78, 410, 0.9))}${list(14, (i) => rice(20 + i * 92, 535, 1.25))}${list(12, (i) => rice(40 + i * 108, 680, 1.6))}${G(600, 440, `${box('M-90,0 V-60 H90 V0Z', TAN, 6)}${line('M-90,-30 H90 M-40,-60 V-30 M30,-60 V-30 M0,-30 V0 M60,-30 V0 M-64,-30 V0', 4)}${oval(0, -60, 92, 20, L, 6)}`)}${br(440, 446, 0.75, { mood: 'laugh', arm: [40, -40] })}${bo(760, 446, 0.85, { mood: 'laugh', arm2: [-46, -30] })}`),
    // 한 가지 일을 끝까지 → 여러분의 우물은?
    SC([25, 26], [20, 21], 'dusk', [0.5, 0.35],
      () => `${under(250, 580)}${[180, 280, 380].map((x) => pit(x, 250, 60, 70)).join('')}${pit(800, 250, 200, 380)}${cap('M704,582 q24,-12 48,0 t48,0 t48,0 t46,0 V624 H704Z', L)}${bo(800, 500, 1, { mood: 'laugh', legs: false, arm: [44, -40], arm2: [-44, -40] }).replace('translate(800,500)', 'translate(800,600)')}${ladder(870, 200, 590)}${line('M560,300 V540 M530,504 L560,548 L590,504', 12, RED)}`,
      () => `${wall(TAN, 0.9)}${dot(600, 335, 305, MID, 12)}${dot(600, 335, 226, L, 9)}${G(600, 330, `${G(-90, -60, box('M-50,20 C-20,6 -4,10 0,18 C4,10 20,6 50,20 V-30 C20,-44 4,-38 0,-30 C-4,-38 -20,-44 -50,-30Z', PALE, 5) + line('M0,-30 V18', 4))}${G(100, -60, dot(0, 0, 40, L, 6) + line('M0,-40 V40 M-40,0 H40 M-28,-28 Q0,0 -28,28 M28,-28 Q0,0 28,28', 4))}${G(-80, 80, line('M20,-50 V24 M20,-50 L52,-38', 9) + oval(4, 28, 20, 14, K))}${G(90, 80, line('M-40,40 L20,-20', 12, TAN) + box('M14,-26 L26,-14 L48,-44Z', RED, 4) + line('M-46,44 q-20,10 -40,0', 6))}`, 1.15)}${A(line('M430,180 q30,-22 60,-26 M770,480 q-30,22 -60,26', 8, MID), { t: [[0, 0], [10, 6]] })}`),
  ];
};
