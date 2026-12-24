// 남의 떡이 커 보인다(속담 이야기, 통나무집에 사는 곰 식구). ko·en: 단계마다 시작하는 본문 줄 번호
// 도도 — 짙은 밤색 털, 정수리에 뿔처럼 뻗친 털 두 가닥, 줄무늬 턱받이, 넓적한 코    모모 — 밝은 털, 한쪽 귀에 붉은 리본, 물방울 턱받이, 볼에 흰 털. 몸집은 둘이 똑같음
// 엄마곰 — 화면을 채우는 푸근한 몸, 목덜미의 풍성한 털, 긴 속눈썹, 꽃 단 두건과 앞치마    꿀떡 — 꿀이 흐르고 깨가 박힌 동그란 떡. 부러운 눈으로 볼 때만 커짐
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
  const DK = '#7a5530', LT = '#cda366', MB = '#a37a45';
  const bearHead = (c, o, ex, ex2 = '') => `${dot(-34, -32, 17, c, 5)}${dot(34, -32, 17, c, 5)}${dot(-34, -31, 8, PALE)}${dot(34, -31, 8, PALE)}${ex2}${skull(45, 38, 38, 0.8, c)}${oval(0, 17, 25, 18, L, 3.4)}${o.full ? dot(-34, 18, 12, c, 4) + dot(34, 18, 12, c, 4) : ''}${mug({ e: 20, ey: -5, er: 5.6, my: 25, ms: 0.86, ...o })}${ex}`;
  const doHead = (o) => bearHead(DK, o, `${oval(0, 6, 12, 8, K, 0.1)}`, `${box('M-16,-42 L-26,-74 L-2,-48 L8,-80 L16,-44Z', DK, 5)}`);
  const moHead = (o) => bearHead(LT, o, `${oval(0, 7, 8, 6, K, 0.1)}${oval(-36, 14, 7, 9, L, 0.1)}${oval(36, 14, 7, 9, L, 0.1)}${G(38, -50, box('M0,0 L-24,-14 V14Z M0,0 L24,-14 V14Z', RED, 4) + dot(0, 0, 6, RED, 3.4), 1, 1, 24)}`);
  const bib = (g) => `${box('M-19,-86 Q0,-74 19,-86 L25,-46 Q0,-32 -25,-46Z', L, 4)}${g}`;
  const cub = (c, h, b) => (o) => fig({ egg: true, w: 28, hw: 34, leg: 24, tor: 58, c, cl: c, hand: c, sleeve: 0, pants: 0, foot: c, aw: 17, lw: 18, hy: -28, over: bib(b), ...o, head: h(o) });
  const dd = put(cub(DK, doHead, line('M-20,-72 Q0,-62 20,-72 M-22,-58 Q0,-48 22,-58', 6, MID)), '도도', 176);
  const mm = put(cub(LT, moHead, [[-10, -68], [9, -70], [0, -56], [-14, -50], [14, -52]].map(([x, y]) => dot(x, y, 3.8, MID)).join('')), '모모', 172);
  const maHead = (o) => `${dot(-38, -26, 17, MB, 5)}${dot(38, -26, 17, MB, 5)}${dot(-38, -25, 8, PALE)}${dot(38, -25, 8, PALE)}${box('M-50,10 L-62,20 L-50,26 L-58,40 L-40,40 L-30,50 H30 L40,40 L58,40 L50,26 L62,20 L50,10Z', MB, 5)}${skull(47, 40, 40, 0.8, MB)}${box('M-44,-12 C-44,-60 44,-60 44,-12 Q0,-38 -44,-12Z', L, 5)}${line('M-28,-32 q28,-16 56,0', 4, MID)}${G(26, -44, [0, 72, 144, 216, 288].map((a) => G(0, 0, oval(0, -9, 6.4, 8, RED, 2.6), 1, 1, a)).join('') + dot(0, 0, 5, L))}${oval(0, 19, 27, 19, L, 3.4)}${mug({ e: 20, ey: -1, my: 27, ms: 0.9, bw: 5, ...o })}${oval(0, 9, 10, 7, K, 0.1)}${line('M-28,-6 l-8,-7 M28,-6 l8,-7', 3.4)}`;
  const ma = put((o) => fig({ egg: true, w: 46, hw: 56, leg: 34, tor: 96, c: MB, cl: MB, hand: MB, sleeve: 0, pants: 0, foot: MB, aw: 26, lw: 28, hy: -30, over: `${box('M-32,-108 H32 L48,-26 Q0,-12 -48,-26Z', L, 5)}${line('M-32,-108 L-42,-122 M32,-108 L42,-122', 7)}${box('M-18,-74 h36 v26 q-18,10 -36,0Z', PALE, 4)}`, ...o, head: maHead(o) }), '엄마곰', 214);
  // ── 물건·곳 ──
  const cake = (x, y, s = 1, { honey = 1, seed = 7 } = {}) => G(x, y, `${box('M-54,-30 C-58,-62 -30,-74 0,-74 C30,-74 58,-62 54,-30 C52,-2 28,2 0,2 C-28,2 -52,-2 -54,-30Z', L, 5)}${line('M-40,-14 Q-22,-6 0,-6', 3, MID)}${box(`M-34,-58 C-20,-76 20,-76 34,-58 C42,${-44 + honey * 5} 28,${-44 + honey * 5} 25,-54 C20,-60 14,-56 13,-50 C12,${-38 + honey * 6} 0,${-38 + honey * 6} -1,-50 C-4,-58 -10,-56 -13,-52 C-16,${-42 + honey * 5} -26,${-42 + honey * 5} -26,-54 C-32,-52 -38,-52 -34,-58Z`, TAN, 3)}${list(seed, (i) => G(-38 + ((i * 29) % 76), -52 + ((i * 23) % 44), oval(0, 0, 4, 2.4, K, 0.1), 1, 1, i * 40))}`, s);
  const plate = (x, y, s = 1, g = '') => G(x, y, `${box('M-86,-8 H86 C74,12 40,18 0,18 C-40,18 -74,12 -86,-8Z', PALE, 5)}${g}`, s);
  const table = (y = 540) => `${box(`M-40,${y} H1240 V${y + 30} H-40Z`, PALE, 7)}${cap(`M-40,${y + 33} H1240 V715 H-40Z`, MID)}${line(`M-40,${y + 80} H1240`, 4)}`;
  const house = (y = 590) => `${wall(TAN, 0.35)}${list(5, (i) => line(`M-40,${60 + i * 110} H1240`, 4, MID))}${G(980, 210, `${dot(0, 0, 88, L, 9)}${line('M0,-88 V88 M-88,0 H88', 6)}`)}${cap(`M-40,${y} H1240 V715 H-40Z`, MID)}${line(`M-40,${y} H1240`, 7)}`;
  const steam = (x, y, s = 1) => G(x, y, A(line('M-20,0 q-14,-20 0,-38 q14,-20 0,-38 M20,-4 q-14,-20 0,-38 q14,-20 0,-38', 10, L) + line('M-20,0 q-14,-20 0,-38 q14,-20 0,-38 M20,-4 q-14,-20 0,-38 q14,-20 0,-38', 4, MID), { t: [[0, 0], [5, -8]] }), s);
  const swap = (x, y, s = 1, c = RED) => G(x, y, line('M-90,-14 C-50,-50 40,-50 84,-20 M60,-50 L88,-18 L50,-10 M90,24 C50,60 -40,60 -84,30 M-60,60 L-88,28 L-50,20', 11, c), s);
  const pot = (x, y, s = 1) => G(x, y, `${box('M-60,0 C-86,-40 -74,-90 -46,-104 H46 C74,-90 86,-40 60,0Z', TAN, 6)}${box('M-54,-104 H54 V-122 H-54Z', PALE, 5)}${box('M-30,-104 C-32,-80 -14,-80 -14,-98 C-10,-60 12,-60 12,-100Z', L, 4)}`, s);
  return [
    // 꿀떡이 다 되었단다! → 우당탕탕 달려온 쌍둥이 → 접시에 하나씩
    SC([0, 1, 2], [0, 0, 2], 'day', [0.5, 0.35],
      () => `${house(620)}${ma(600, 800, 2.3, { n: 1, mood: 'laugh', arm: [40, 34], arm2: [-40, 34] })}${G(600, 640, `${box('M-190,-16 H190 V10 H-190Z', TAN, 6)}${cake(-90, -20, 1.3)}${cake(90, -20, 1.3)}`)}${steam(370, 610, 1.2)}${steam(830, 610, 1.2)}`,
      () => `${house(560)}${dd(380, 640, 1.75, { walk: true, mood: 'laugh', lean: 14, arm: [54, -20], arm2: [-50, 10] })}${mm(690, 650, 1.75, { walk: true, mood: 'laugh', lean: 14, arm: [54, -20], arm2: [-50, 10] })}${line('M190,430 h70 M160,490 h90 M200,550 h60 M500,560 h50', 9, MID)}${[[260, 640], [320, 656], [560, 655], [620, 662]].map(([x, y]) => line(`M${x - 24},${y} q12,-20 24,0 q12,-16 24,0`, 6, L)).join('')}${ma(1070, 620, 1.35, { n: 1, mood: 'kind', mouth: 'open', arm2: [-76, 0], look: [-1, 0] })}`,
      () => `${wall(TAN, 0.25)}${ma(600, 700, 2.1, { mood: 'kind', arm: [100, 54], arm2: [-100, 54] })}${dd(210, 700, 1.9, { mood: 'laugh', eyes: 'dot', look: [1, 0.6] })}${mm(990, 700, 1.9, { mood: 'laugh', eyes: 'dot', look: [-1, 0.6] })}${table(560)}${plate(380, 556, 1.05, cake(0, -10, 0.9))}${plate(820, 556, 1.05, cake(0, -10, 0.9))}`),
    // 모모 떡이 더 큰 것 같은데?(이 이야기의 그림) → 도도 떡이 더 통통해 → 바꾸자, 하나 둘 셋 → 냉큼 바꿈
    SC([3, 4, 5, 6], [3, 4, 5, 6], 'day', [0.5, 0.35],
      () => `${wall(TAN, 0.2)}${mm(1070, 690, 1.7, { mood: 'smile', look: [-1, 1] })}${dd(270, 730, 2.4, { n: 1, mood: 'wow', mouth: 'open', look: [1, 0], arm: [46, 0] })}${table(580)}${plate(300, 578, 0.85, cake(0, -10, 0.62))}${plate(760, 578, 1.75, cake(0, -8, 1.75))}${line('M430,400 C480,380 540,380 600,400', 8, RED, 'stroke-dasharray="4 18"')}`,
      () => `${wall(TAN, 0.2)}${dd(130, 690, 1.7, { mood: 'smile', look: [1, 1] })}${mm(930, 730, 2.4, { n: 1, mood: 'wow', mouth: 'open', look: [-1, 0], arm2: [-46, 0] })}${table(580)}${plate(440, 578, 1.75, cake(0, -8, 1.75))}${plate(900, 578, 0.85, cake(0, -10, 0.62))}${line('M770,400 C720,380 660,380 600,400', 8, RED, 'stroke-dasharray="4 18"')}`,
      () => `${glow(600, 330, 330)}${dd(330, 740, 2.35, { n: 1, mood: 'laugh', eyes: 'dot', look: [1, 0], arm: [66, 14], arm2: [-40, 40] })}${mm(870, 740, 2.35, { mood: 'laugh', eyes: 'dot', look: [-1, 0], arm2: [-66, 14] })}${table(640)}${plate(516, 560, 1, cake(0, -10, 0.9))}${plate(690, 560, 1, cake(0, -10, 0.9))}`,
      () => `${wall(PALE, 0.4)}${line('M-40,420 C200,300 420,380 700,470', 84)}${line('M-40,420 C200,300 420,380 700,470', 68, DK)}${line('M1240,240 C1000,160 800,180 500,250', 84)}${line('M1240,240 C1000,160 800,180 500,250', 68, LT)}${dot(720, 480, 48, DK, 8)}${dot(480, 256, 48, LT, 8)}${plate(810, 450, 1.35, cake(0, -10, 1.05))}${plate(390, 226, 1.35, cake(0, -10, 1.05))}${swap(600, 560, 1.1)}`),
    // 저쪽으로 가니까 저게 더 커 보여 → 내 떡은 왜 자꾸 작아지지? → 또 바꾸고, 다시 → 떡이 다 식음
    SC([7, 8, 9, 10], [7, 8, 9, 10], 'day', [0.5, 0.35],
      () => `${wall(TAN, 0.2)}${mm(330, 740, 2.3, { n: 1, mood: 'worry', look: [1, 0], arm: [14, -4] })}${table(600)}${plate(330, 598, 0.85, cake(0, -10, 0.62))}${think(850, 290, 220, `${plate(0, 90, 1.7, cake(0, -10, 1.9))}`, [500, 360])}`,
      () => `${wall(TAN, 0.2)}${dd(980, 750, 2.6, { n: 1, mood: 'worry', look: [-1, 1], arm: [48, 0], arm2: [-48, 0] })}${table(620)}${[[120, 1.5, 0.75], [330, 1.05, 0.85], [530, 0.72, 1]].map(([x, s, o]) => dim(plate(x, 618, 1, cake(0, -10, s)), o)).join('')}${plate(730, 618, 1, cake(0, -10, 0.46))}${line('M205,460 q36,-30 74,6 M279,436 L281,468 L249,466 M408,494 q32,-26 66,6 M474,472 L476,502 L446,500 M600,526 q30,-24 60,6 M660,506 L662,534 L634,532', 9, RED)}`,
      () => `${wall(PALE, 0.4)}${dot(600, 340, 285, TAN, 9)}${G(600, 96, doHead({ mood: 'tight', eyes: 'dot', brow: 'mad' }), 1.2)}${G(600, 570, moHead({ mood: 'tight', eyes: 'dot', brow: 'mad' }), 1.2)}${[[420, 330], [780, 330]].map(([x, y]) => dot(x, y, 78, L, 6) + dot(x, y, 44, L, 5) + line(`M${x - 24},${y - 10} q24,-24 48,0`, 4, MID)).join('')}${A(line('M500,250 C560,200 660,200 710,250 M680,226 L716,256 L722,212 M700,420 C640,470 540,470 490,420 M520,444 L484,414 L478,458', 12, RED), { r: [0, 30], o: [600, 335] })}${line('M250,200 C190,300 190,400 250,490 M950,200 C1010,300 1010,400 950,490', 9, RED, 'stroke-dasharray="4 22"')}`,
      () => `${house(600)}${box('M130,470 H1070 V500 H130Z', PALE, 7)}${line('M190,500 V690 M1010,500 V690', 22)}${plate(400, 462, 1.4, cake(0, -10, 1))}${plate(800, 462, 1.4, cake(0, -10, 1))}${dim(line('M380,320 q-14,-20 0,-38 M420,314 q-14,-20 0,-30', 6, MID), 0.45)}${dim(line('M780,320 q-14,-20 0,-38 M820,314 q-14,-20 0,-30', 6, MID), 0.45)}${[[250, 380], [600, 400], [960, 380]].map(([x, y]) => G(x, y, line('M0,-24 V24 M-21,-12 L21,12 M-21,12 L21,-12', 7, MID))).join('')}`),
    // 도도 떡에 꿀이 더 많아 → 네 떡에 깨가 더 많아
    SC([11, 12], [], 'day', [0.5, 0.35],
      () => `${wall(TAN, 0.2)}${mm(290, 740, 2.2, { n: 1, mood: 'mad', mouth: 'open', look: [1, 0], arm: [70, -10] })}${table(610)}${plate(830, 604, 2.9, cake(0, -10, 2.2 / 1.5, { honey: 5 }))}${[[650, 610], [760, 640], [980, 630]].map(([x, y]) => G(x, y, box('M0,-20 C14,0 16,18 0,20 C-16,18 -14,0 0,-20Z', TAN, 4), 1.2)).join('')}`,
      () => `${wall(TAN, 0.2)}${dd(910, 740, 2.2, { n: 1, mood: 'mad', mouth: 'open', look: [-1, 0], arm2: [-70, -10] })}${table(610)}${plate(370, 604, 2.9, cake(0, -10, 2.2 / 1.5, { seed: 26 }))}`),
    // 떡을 먹는 거니, 구경하는 거니? → 모모 떡이 더 커요! → 도도 떡이 더 커요!
    SC([13, 14, 15], [11, 11, 12], 'day', [0.5, 0.35],
      () => `${wall(TAN, 0.2)}${ma(600, 780, 2.55, { n: 1, mood: 'smile', mouth: 'open', look: [0, 1], arm: [74, 44], arm2: [-74, 44], hd: 5 })}${dd(190, 720, 1.4, { mood: 'wow', look: [1, -1] })}${mm(1010, 720, 1.4, { mood: 'wow', look: [-1, -1] })}${table(630)}`,
      () => `${glow(600, 330, 330)}${dd(560, 770, 2.9, { n: 1, mood: 'shout', brow: 'sad', look: [0, -1], arm: [80, 10], arm2: [-50, 20] })}${table(640)}${plate(980, 632, 1.2, cake(0, -10, 1))}`,
      () => `${glow(600, 330, 330)}${mm(640, 770, 2.9, { n: 1, mood: 'shout', brow: 'sad', look: [0, -1], arm2: [-80, 10], arm: [50, 20] })}${table(640)}${plate(220, 632, 1.2, cake(0, -10, 1))}`),
    // 접시 두 개를 딱 붙임 → 높이도 넓이도 똑같음 → 어? 똑같네?
    SC([16, 17, 18], [13, 13, 14], 'day', [0.5, 0.35],
      () => `${wall(TAN, 0.2)}${ma(600, 740, 2.35, { mood: 'kind', look: [0, 1], arm: [80, 62], arm2: [-80, 62] })}${table(590)}${plate(515, 586, 0.98, cake(0, -10, 0.85))}${plate(685, 586, 0.98, cake(0, -10, 0.85))}${line('M330,520 h60 M364,500 L394,520 L364,540 M870,520 h-60 M836,500 L806,520 L836,540', 9, RED)}`,
      () => `${table(560)}${plate(355, 552, 2.7, cake(0, -8, 1.66))}${plate(845, 552, 2.7, cake(0, -8, 1.66))}${line('M100,192 H1100', 9, RED, 'stroke-dasharray="4 20"')}${line('M210,190 V130 M510,190 V130 M690,190 V130 M990,190 V130', 0.1)}${line('M113,626 H597 M113,608 V644 M597,608 V644 M603,626 H1087 M1087,608 V644', 8, RED)}`,
      () => `${wall(TAN, 0.2)}${dd(400, 740, 2.5, { n: 1, mood: 'wow', look: [1, 1], arm: [44, 0] })}${mm(860, 720, 1.95, { mood: 'wow', look: [-1, 1] })}${table(610)}${plate(560, 606, 0.8, cake(0, -10, 0.8))}${plate(698, 606, 0.8, cake(0, -10, 0.8))}`),
    // 부러운 눈으로 보면 커 보인단다
    SC([19], [15], 'dusk', [0.5, 0.35],
      () => `${wall(TAN, 0.2)}${ma(290, 760, 2.1, { n: 1, mood: 'kind', mouth: 'open', arm: [70, 0] })}${G(660, 330, line('M-90,0 Q0,-80 90,0 Q0,80 -90,0Z', 10) + dot(0, 0, 32) + dot(12, -10, 9, L) + line('M-60,-36 l-16,-22 M-20,-52 l-6,-28 M24,-52 l8,-28 M62,-36 l18,-20', 8))}${line('M760,310 L1000,90 M760,350 L1000,560', 7, RED, 'stroke-dasharray="4 18"')}${plate(1010, 440, 1.7, cake(0, -10, 1.7))}${cake(1010, 620, 0.5)}`),
    // 내 떡도 커지겠네요? → 코앞에 대고 뚫어져라 → 산만 해졌어! → 하늘만 해!
    SC([20, 21, 22, 23], [16, 16, 17, 18], 'day', [0.5, 0.35],
      () => `${glow(600, 330, 330)}${mm(520, 760, 2.7, { n: 1, mood: 'talk', eyes: 'wide', look: [1, -0.6], arm: [66, 0], hold: G(0, -10, cake(0, 0, 0.6)), arm2: [-20, -10] })}`,
      () => `${wall(TAN, 0.25)}${N('모모', 380, 60)}${G(350, 310, moHead({ mood: 'wow', mouth: 'flat' }), 4.7)}${cake(880, 520, 3.8)}${line('M560,250 h110 M560,290 h100', 8, RED, 'stroke-dasharray="4 18"')}`,
      () => `${far(540, 0.5)}${cap('M-40,600 H1240 V715 H-40Z', MID)}${line('M-40,600 H1240', 6)}${cake(690, 610, 7, { seed: 0 })}${[[330, 250], [1010, 210]].map(([x, y]) => G(x, y, cap('M-70,10 C-76,-20 -40,-34 -22,-22 C-10,-46 36,-42 40,-18 C70,-24 80,6 60,12Z', L) + line('M-70,10 C-76,-20 -40,-34 -22,-22 C-10,-46 36,-42 40,-18 C70,-24 80,6 60,12Z', 5))).join('')}${mm(190, 670, 1.15, { n: 1, mood: 'laugh', arm: [40, -50], arm2: [-40, -50] })}`,
      () => `${P('M-40,-20 H1240 V210 C1120,340 1010,220 900,300 C800,380 700,230 590,300 C480,370 380,220 270,290 C160,350 60,240 -40,280Z', ink(TAN, 8))}${P('M-40,-20 H1240 V120 C900,200 300,200 -40,120Z', `fill="${L}"`)}${list(14, (i) => G(60 + i * 84, 150 + ((i * 53) % 90), oval(0, 0, 15, 9, K, 0.1), 1, 1, i * 40))}${cap('M-40,610 H1240 V715 H-40Z', MID)}${dd(600, 690, 1.75, { n: 1, mood: 'laugh', look: [0, -1], arm: [54, -60], arm2: [-54, -60] })}`),
    // 냠냠 쩝쩝, 달콤함
    SC([24], [19], 'dusk', [0.5, 0.35],
      () => `${house(600)}${dd(380, 700, 2.1, { mood: 'laugh', full: true, arm: [34, 14], arm2: [-34, 14] })}${mm(800, 700, 2.1, { mood: 'laugh', full: true, arm: [34, 14], arm2: [-34, 14] })}${table(590)}${plate(380, 588, 1, G(0, -10, box('M-36,0 C-42,-40 -20,-50 -4,-50 L-10,-36 L4,-30 L-2,-16 L16,-12 L14,2 Q-10,8 -36,0Z', L, 5) + line('M-32,-30 q10,-14 22,-14', 6, TAN)))}${plate(800, 588, 1, G(0, -10, box('M36,0 C42,-40 20,-50 4,-50 L10,-36 L-4,-30 L2,-16 L-16,-12 L-14,2 Q10,8 36,0Z', L, 5) + line('M32,-30 q-10,-14 -22,-14', 6, TAN)))}${A(`${[[560, 330], [620, 270], [660, 350]].map(([x, y], i) => G(x, y, P('M0,24 C-42,-4 -28,-36 0,-14 C28,-36 42,-4 0,24Z', ink(RED, 4)), 0.6 + i * 0.12)).join('')}`, { t: [[0, 0], [0, -14]] })}`),
    // 남의 떡이 커 보인다 → 내 접시부터 한 번 더
    SC([25, 26], [20, 21], 'dusk', [0.5, 0.35],
      () => `${cap('M-40,600 H1240 V715 H-40Z', MID)}${dd(150, 650, 1.4, { mood: 'worry', look: [1, 0] })}${plate(420, 600, 1.7, cake(0, -8, 1.6))}${mm(1050, 650, 1.4, { mood: 'worry', look: [-1, 0] })}${plate(780, 600, 1.7, cake(0, -8, 1.6))}`,
      () => `${glow(600, 330, 350)}${plate(600, 500, 2.9, cake(0, -8, 1.45))}${rays(600, 340, 260, 7, -165, -15, 46, RED, 11)}${dd(190, 760, 1.6, { mood: 'kind', look: [1, 0] })}${mm(1010, 760, 1.6, { mood: 'kind', look: [-1, 0] })}`),
  ];
};
