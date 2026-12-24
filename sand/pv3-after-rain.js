// 비 온 뒤 땅이(속담 이야기, 오늘날 초등학교의 한 주). ko·en: 단계마다 시작하는 본문 줄 번호
// 유찬 — 넓적한 얼굴에 숯검정 눈썹, 이마에 붉은 땀 띠, 위로 솟은 짧은 머리, 세로줄 운동복    다온 — 갸름한 얼굴, 정수리에서 분수처럼 높이 묶은 긴 말총머리, 주근깨, 모자 달린 겉옷
// 선생님 — 껑충한 키, 뽀글뽀글한 머리와 둥근 턱수염, 목에 건 호루라기, 팔꿈치 덧댄 웃옷    운동장 — 질퍽한 진흙에서 단단한 땅으로 바뀜    쪽지에는 글자 대신 얼굴 그림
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
  const ears = (x = 41, y = 4, r = 9) => dot(-x, y, r, L, 4.6) + dot(x, y, r, L, 4.6);
  // 놓기: 이름표는 정수리 위. tall 은 크기 1일 때 키
  const put = (make, name, tall) => (x, y, s = 1, o = {}, f = 1) => `${G(x, y, make(o), s, f)}${o.n ? N(name, x, Math.max(56, Math.round(y - s * (tall - (o.sit === 'floor' ? 34 : o.sit ? 20 : 0))) - 12)) : ''}`;
  const cap = (d, c = K) => P(d, `fill="${c}"`);
  const wall = (c = TAN, o = 0.4) => P('M-40,-20 H1240 V715 H-40Z', `fill="${c}" opacity="${o}"`);
  const drop = (x, y, s = 1) => G(x, y, box('M0,-16 C10,0 10,14 0,14 C-10,14 -10,0 0,-16Z', L, 4), s);
  const fluff = (pts, c) => pts.map(([x, y, r]) => dot(x, y, r, c, 5)).join('') + pts.map(([x, y, r]) => dot(x, y, r - 3, c)).join(''); // 뭉게뭉게 한 덩어리
  // ── 인물 ──
  const yuHead = (o) => `${ears(45, 6, 10)}${skull(44, 36, 36, 0.88)}${cap('M-46,-4 L-46,-34 L-38,-30 L-36,-54 L-24,-46 L-18,-66 L-6,-52 L4,-70 L12,-52 L26,-64 L28,-46 L42,-50 L40,-30 L48,-32 L46,-4 C38,-22 18,-26 0,-26 C-18,-26 -38,-22 -46,-4Z')}${box('M-46,-16 Q0,-38 46,-16 V-6 Q0,-26 -46,-6Z', RED, 4)}${mug({ e: 17, my: 18, ey: 5, bw: 8, ...o })}`;
  const yu = put((o) => fig({ c: L, c2: K, cl: L, sleeve: 40, pants: 48, foot: K, w: 28, hw: 29, leg: 48, tor: 56, aw: 16, lw: 18, hy: -33, over: line('M-18,-98 V-46 M0,-100 V-44 M18,-98 V-46', 8, MID), ...o, head: yuHead(o) }), '유찬', 194);
  const daHead = (o) => `${box('M-8,-44 C-30,-84 -78,-78 -84,-30 C-88,6 -74,30 -86,52 C-58,44 -50,14 -52,-12 C-52,-36 -36,-44 -8,-36Z', K, 4)}${line('M-24,-58 C-52,-64 -70,-46 -70,-10 M-70,-10 C-72,10 -66,24 -72,38', 3.4, TAN)}${ears(36, 7, 8)}${skull(35, 38, 42, 0.46)}${cap('M-38,4 C-44,-58 44,-58 38,4 C36,-12 30,-24 18,-32 C6,-22 -20,-14 -32,-14 C-36,-8 -38,-2 -38,4Z')}${box('M-20,-52 Q-4,-62 8,-52 L4,-40 Q-6,-46 -14,-40Z', TAN, 4)}${mug({ e: 14, my: 22, ey: 5, ...o })}${[[-23, 16], [-17, 20], [23, 16], [17, 20]].map(([x, y]) => dot(x, y, 2.6, MID)).join('')}`;
  const da = put((o) => fig({ c: TAN, c2: MID, sleeve: 84, pants: 92, foot: L, w: 24, hw: 26, leg: 54, tor: 56, aw: 15, lw: 16, hy: -37, under: oval(0, -112, 31, 14, TAN, 4), over: `${line('M-7,-108 v20 M7,-108 v20', 4)}${box('M-15,-70 H15 L18,-54 H-18Z', TAN, 4)}`, ...o, head: daHead(o) }), '다온', 208);
  const teaHead = (o) => `${fluff([[-40, 4, 13], [-44, -16, 15], [-36, -36, 16], [-18, -50, 16], [4, -55, 16], [24, -48, 16], [40, -32, 15], [45, -12, 14], [40, 6, 13]], K)}${skull(36, 36, 40, 0.65)}${fluff([[-32, 16, 9], [-28, 28, 10], [-17, 38, 11], [0, 43, 12], [17, 38, 11], [28, 28, 10], [32, 16, 9]], K)}${fluff([[-22, -30, 12], [0, -34, 13], [22, -30, 12]], K)}${line('M-2,2 q-6,9 4,10', 4)}${mug({ e: 14, my: 24, ey: -2, bw: 5, ms: 0.9, ...o })}`;
  const tea = put((o) => fig({ c: MID, c2: K, sleeve: 86, pants: 94, foot: L, w: 28, hw: 29, leg: 70, tor: 76, aw: 17, lw: 18, hy: -38, over: `${box('M-14,-146 L0,-112 L14,-146 L12,-66 H-12Z', L, 4)}${line('M-14,-146 L2,-96 L14,-146', 4, RED)}${box('M-6,-98 h14 v8 h-6 a7,7 0 1 1 -8,0Z', TAN, 3.4)}`, ...o, head: teaHead(o) }), '선생님', 264);
  // ── 학교 ──
  const ball = (x, y, r = 34, a = 0) => `<g transform="translate(${x},${y}) rotate(${a}) scale(${r / 34})">${dot(0, 0, 34, L, 5)}${cap('M0,-14 L13,-4 L8,12 H-8 L-13,-4Z')}${line('M0,-14 V-30 M13,-4 L28,-10 M8,12 L17,26 M-8,12 L-17,26 M-13,-4 L-28,-10', 4)}</g>`;
  const noteP = (x, y, s = 1, g = '', r = 0) => G(x, y, `${box('M-60,-44 H60 V44 H-60Z', L, 5)}${line('M0,-44 V44', 2.6, TAN)}${g}`, s, 1, r);
  const miniF = (m, x = 0, y = 0, s = 0.8) => G(x, y, dot(0, 0, 30, L, 4) + mug({ mood: m, e: 11, my: 14, er: 4 }), s);
  // 책상: 앞판에 서랍 구멍
  const desk = (x, y, s = 1, g = '') => G(x, y, `${line('M-120,0 V-150 M120,0 V-150', 14)}${box('M-140,-206 H140 V-178 H-140Z', TAN, 6)}${box('M-120,-178 H120 V-116 H-120Z', MID, 6)}${cap('M-104,-168 H104 V-128 H-104Z')}${g}`, s);
  const room = (y = 560) => `${wall(PALE, 0.35)}${floor(y, TAN)}${line(`M-40,${y} H1240`, 6)}${line(`M200,${y} L130,720 M600,${y} V720 M1000,${y} L1070,720`, 3, MID)}`;
  const win = (x, y, w, h, g = '', bg = L) => `${box(`M${x},${y} h${w} v${h} h${-w}Z`, bg, 9)}${g}${line(`M${x + w / 2},${y} v${h}`, 8)}${line(`M${x - 14},${y + h + 6} h${w + 28}`, 16)}`;
  const drops = (n, x, y, w, h, c = L) => list(n, (i) => line(`M${x + ((i * 137) % w)},${y + ((i * 61 + (i % 3) * 47) % h)} l-8,34`, 5, c));
  const goal = (x, y, s = 1) => G(x, y, `${line('M-110,0 V-130 H110 V0', 13)}${line('M-110,0 V-130 H110 V0', 5, L)}${line('M-70,-126 V-6 M-30,-126 V-6 M10,-126 V-6 M50,-126 V-6 M90,-126 V-6 M-104,-96 H104 M-104,-62 H104 M-104,-28 H104', 2.6)}`, s);
  const school = (x, y, s = 1) => G(x, y, `${box('M-230,0 V-170 H230 V0Z', PALE, 6)}${box('M-50,-170 V-216 H50 V-170Z', PALE, 6)}${dot(0, -192, 14, L, 4)}${line('M0,-192 V-201 M0,-192 h7', 3)}${[-186, -116, 66, 136].map((a) => [-146, -78].map((b) => box(`M${a},${b} h50 v40 h-50Z`, L, 4)).join('')).join('')}${box('M-32,0 V-70 H32 V0Z', MID, 5)}${line('M0,-70 V0', 3)}`, s);
  const field = (y = 460, c = TAN) => `${P(`M-40,${y} H1240 V715 H-40Z`, `fill="${c}"`)}${line(`M-40,${y} H1240`, 6)}`;
  const puddle = (x, y, w = 120, c = L) => `${oval(x, y, w, w * 0.2, c, 5)}${line(`M${x - w * 0.5},${y} q${w * 0.2},-8 ${w * 0.4},0`, 4, MID)}`;
  const sunny = (x, y, r = 60) => `${dot(x, y, r, L, 6)}${A(rays(x, y, r + 24, 10, 0, 324, 34, K, 8), { r: [0, 14], o: [x, y] })}`;
  const clouds = fluff([[120, 40, 80], [280, 20, 90], [450, 44, 80], [620, 16, 90], [800, 44, 84], [970, 20, 92], [1130, 46, 84]], MID);
  const clock = (x, y, r, a) => { const e = ((a - 90) * Math.PI) / 180, X = r * 0.84; return `${dot(x, y, r, L, 7)}${a >= 360 ? dot(x, y, X, RED) : P(`M${x},${y} V${y - X} A${X},${X} 0 ${a > 180 ? 1 : 0} 1 ${(x + X * Math.cos(e)).toFixed(1)},${(y + X * Math.sin(e)).toFixed(1)}Z`, `fill="${RED}"`)}${list(12, (i) => { const t = (i * Math.PI) / 6; return line(`M${(x + Math.cos(t) * r * 0.8).toFixed(1)},${(y + Math.sin(t) * r * 0.8).toFixed(1)} L${(x + Math.cos(t) * r * 0.9).toFixed(1)},${(y + Math.sin(t) * r * 0.9).toFixed(1)}`, 5); })}${line(`M${x},${y} V${y - r * 0.66}`, 7)}${dot(x, y, 8)}`; };
  const heart = (x, y, s = 1) => G(x, y, P('M0,22 C-40,-4 -26,-34 0,-14 C26,-34 40,-4 0,22Z', ink(RED, 4)), s);
  const shoeOut = { foot: K };
  // 손: 손바닥 위 쪽지
  const palm = (x, y, s = 1, f = 1) => G(x, y, `${line('M-260,60 C-180,50 -140,40 -100,30', 76)}${line('M-270,62 C-180,50 -140,40 -96,30', 64, L)}${box('M-120,-8 C-80,-34 -30,-30 40,-20 L92,-14 C112,-10 110,14 90,14 L20,14 C60,20 60,44 30,48 C-30,60 -100,70 -128,62Z', L, 7)}`, s, f);
  return [
    // 서랍 속 쪽지 → 소리쳐서 속상했어 → 날마다 함께 축구 → 처음으로 다툼 → 말로는 못 하겠어
    SC([0, 1, 2, 3], [0, 1, 2, 3], 'day', [0.5, 0.35],
      () => `${room()}${desk(800, 680, 1.65, noteP(-30, -150, 0.72, miniF('sad', 0, 0, 1), -6))}${yu(370, 770, 2.25, { mood: 'wow', look: [1, 0.2], arm: [120, -14], arm2: [-40, 44], foot: L })}`,
      // 쪽지를 펼치면 어제 일
      () => `${wall(TAN, 0.4)}${box('M60,40 H1140 V640 H60Z', L, 8)}${line('M600,40 V640', 3, TAN)}${da(330, 760, 2, { n: 1, mood: 'sad', arm: [30, 40], arm2: [-30, 40] })}${drop(400, 420, 1.2)}${P('M60,640 H1140 V715 H60Z', `fill="${TAN}"`)}${yu(870, 690, 1.7, { mood: 'shout', look: [-1, 0], arm: [44, -44], arm2: [-70, -10] })}${line('M700,330 l-60,-20 M700,370 h-70 M700,410 l-60,20', 9, RED)}${ball(600, 590, 34)}${line('M60,640 H1140 V40 H60Z', 8)}`,
      () => `${school(960, 380, 0.85)}${field(400)}${goal(170, 470, 1.1)}${yu(440, 650, 1.55, { mood: 'laugh', walk: true, arm: [54, -40], arm2: [-54, -20] })}${da(860, 650, 1.5, { mood: 'laugh', walk: true, foot: K, arm: [54, -20], arm2: [-54, -40] }, -1)}${ball(650, 560, 36, 20)}${line('M560,600 q30,-20 50,-24', 6, MID)}`,
      () => `${field(520)}${G(400, 700, `<g>${yu(0, 0, 2, { mood: 'mad', mouth: 'pout', look: [-1, 0], arm: [10, 30], arm2: [-10, 34] })}</g>`)}${da(810, 700, 1.95, { mood: 'mad', mouth: 'pout', eyes: 'tight', foot: K, arm: [10, 30], arm2: [-10, 34] })}${line('M600,140 L570,210 L624,230 L590,310', 11, RED)}${ball(604, 640, 40)}`),
    // 말로는 못 하겠어 → 다온이 서랍에 쏙 → 소리친 건 미안해
    SC([4, 5, 6], [4, 4, 5], 'day', [0.5, 0.35],
      () => `${room(600)}${yu(560, 700, 2.3, { n: 1, mood: 'sad', legs: false, eyes: 'half', arm: [46, -12], arm2: [-54, 30], hd: 8 })}${desk(560, 960, 2.3)}${noteP(790, 470, 0.9, '', -6)}${line('M870,470 L940,390', 16)}${line('M872,468 L936,394', 6, L)}`,
      () => `${room()}${desk(790, 680, 1.65, noteP(-82, -148, 0.66, miniF('worry', 0, 0, 1), 4))}${yu(350, 770, 2.2, { mood: 'flat', look: [1, 0], arm: [140, -14], arm2: [-40, 44], foot: L, hd: 5 })}${G(1100, 470, `${box('M-60,-90 Q0,-110 60,-90 L70,80 H-70Z', MID, 6)}${box('M-44,-10 H44 V60 H-44Z', TAN, 5)}${line('M-20,-104 q20,-30 40,0', 8)}`, 0.8)}`,
      () => `${glow(480, 330, 320)}${yu(470, 850, 2.6, { n: 1, mood: 'worry', arm: [62, -2], hold: noteP(18, -16, 0.6, '', 8), arm2: [-40, 44] })}${think(920, 280, 170, `${yu(-60, 110, 0.85, { mood: 'laugh', arm: [40, -46], arm2: [-40, -46] })}${G(66, 40, `${box('M-34,-40 H34 C34,6 14,18 0,18 C-14,18 -34,6 -34,-40Z', L, 5)}${line('M-34,-30 C-66,-34 -56,6 -26,4 M34,-30 C66,-34 56,6 26,4', 6)}${box('M-8,18 H8 V36 H-8Z M-28,36 H28 V50 H-28Z', TAN, 4)}`)}`, [600, 260])}`),
    // 화요일 주룩주룩 → 질퍽질퍽 진흙탕
    SC([7, 8], [6, 7], 'night', [0.5, 0.4],
      () => `${clouds}${school(600, 520, 1.5)}${field(520, MID)}${drops(60, -20, 120, 1240, 480)}${puddle(260, 620, 130, TAN)}${puddle(900, 650, 160, TAN)}`,
      () => `${field(250, MID)}${goal(930, 330, 1)}${[[200, 360, 120], [620, 420, 170], [1060, 500, 130], [300, 560, 190], [780, 620, 180]].map(([x, y, w]) => puddle(x, y, w, TAN) + line(`M${x + w * 0.2},${y - 30} V${y - 12} M${x + w * 0.2 - 18},${y - 20} l10,10 M${x + w * 0.2 + 18},${y - 20} l-10,10`, 5, L)).join('')}${drops(46, -20, 0, 1240, 560)}${[[460, 500], [500, 540], [560, 530], [90, 460], [1020, 590]].map(([x, y]) => line(`M${x},${y} q14,14 34,2`, 8)).join('')}`),
    // 나도 미안해 → 한 시간도 안 돼서 보고 싶었어 → 나는 십 분 만에!
    SC([9, 10, 11], [8, 8, 9], 'late', [0.5, 0.35],
      () => `${wall(TAN, 0.25)}${win(690, 90, 420, 330, drops(16, 710, 110, 380, 260), MID)}${da(380, 850, 2.5, { n: 1, mood: 'worry', arm: [60, -4], hold: noteP(16, -18, 0.6, '', 8), arm2: [-34, 44] })}`,
      () => `${da(350, 850, 2.5, { n: 1, mood: 'talk', brow: 'up', arm: [34, -34], arm2: [-34, 44] })}${clock(820, 240, 140, 359)}${think(1040, 480, 110, G(0, 14, yuHead({ mood: 'laugh' }), 1.3), [960, 330])}`,
      () => `${glow(420, 330, 320)}${yu(400, 850, 2.6, { n: 1, mood: 'laugh', arm: [48, -56], arm2: [-40, 40], hd: -5 })}${clock(890, 300, 180, 60)}`),
    // 수요일 해가 쨍쨍 → 나란히 창가에 → 엉망이야
    SC([12, 13, 14], [10, 11, 11], 'day', [0.5, 0.35],
      () => `${sunny(930, 170, 84)}${school(330, 400, 1)}${field(400, MID)}${[[250, 520, 150], [640, 480, 120], [950, 580, 200], [420, 640, 170]].map(([x, y, w]) => puddle(x, y, w)).join('')}${line('M900,566 q14,-10 28,0 M930,590 h40', 6, RED)}`,
      // 뒷모습
      () => `${wall(PALE, 0.4)}${win(180, 60, 840, 400, `${P('M184,250 H1016 V456 H184Z', `fill="${MID}"`)}${puddle(340, 340, 90)}${puddle(860, 330, 110)}${goal(620, 270, 0.6)}${sunny(900, 140, 34)}`)}${floor(610, TAN)}${G(430, 780, fig({ c: L, c2: K, sleeve: 40, pants: 48, w: 28, hw: 29, leg: 48, tor: 56, over: line('M-18,-98 V-46 M0,-100 V-44 M18,-98 V-46', 8, MID), arm2: [-44, 0], head: `${ears(45, 6, 10)}${cap('M-46,10 L-46,-34 L-38,-30 L-36,-54 L-24,-46 L-18,-66 L-6,-52 L4,-70 L12,-52 L26,-64 L28,-46 L42,-50 L40,-30 L48,-32 L46,10 C40,34 -40,34 -46,10Z')}${box('M-47,-14 Q0,-2 47,-14 V-3 Q0,10 -47,-3Z', RED, 4)}` }), 2.3)}${G(760, 780, fig({ c: TAN, c2: MID, sleeve: 84, w: 24, hw: 26, leg: 54, tor: 56, hy: -37, arm: [44, 0], head: `${ears(36, 7, 8)}${cap('M-38,8 C-44,-58 44,-58 38,8 C30,40 -30,40 -38,8Z')}`, top: `${box('M-10,-190 C-34,-206 -40,-150 -26,-120 C-18,-96 -30,-80 -16,-62 C6,-70 24,-96 20,-130 C18,-160 16,-180 10,-190Z', K, 4)}${line('M-10,-172 C-16,-140 0,-110 -8,-84', 3.4, TAN)}${box('M-16,-196 H16 V-182 H-16Z', TAN, 4)}` }), 2.3)}`,
      () => `${wall(PALE, 0.3)}${win(640, 80, 480, 340, `${P('M644,240 H1116 V416 H644Z', `fill="${MID}"`)}${puddle(760, 300, 80)}${puddle(980, 340, 100)}${goal(900, 250, 0.5)}`)}${yu(370, 850, 2.5, { n: 1, mood: 'worry', look: [1, 0], arm: [92, -34], arm2: [-40, 40] })}`),
    // 비 온 뒤에 땅이 굳어진단다 → 물러지는 거 아니에요? → 마르면 단단해지거든
    SC([15, 16, 17], [12, 13, 13], 'day', [0.5, 0.35],
      () => `${wall(PALE, 0.3)}${glow(600, 330, 320)}${tea(600, 860, 2.35, { n: 1, mood: 'talk', eyes: 'happy', arm: [76, -20], arm2: [-44, 50] })}${da(190, 760, 1.6, { mood: 'smile', look: [1, -1] })}${yu(1010, 750, 1.6, { mood: 'smile', look: [-1, -1] })}`,
      () => `${wall(PALE, 0.3)}${da(400, 850, 2.6, { n: 1, mood: 'worry', brow: 'up', look: [1, -0.6], arm: [20, 6], arm2: [-34, 44], hd: -8 })}${think(880, 290, 200, `${cap('M-150,40 C-90,20 80,20 150,40 C130,90 60,150 0,150 C-60,150 -130,90 -150,40Z', MID)}${box('M-22,-70 V30 Q-24,70 10,72 H56 Q66,40 26,36 V-70Z', L, 6)}${drop(-90, -60, 1.4)}${drop(100, -80, 1.4)}${drop(90, 0, 1)}${line('M-60,60 q16,-22 34,0 M60,66 q16,-22 34,0', 7, TAN)}`, [560, 250])}`,
      // 젖은 흙 → 볕 → 굳은 흙
      () => `${tea(230, 760, 1.75, { n: 1, mood: 'talk', look: [1, 0], arm: [80, -20], arm2: [-44, 50] })}${box('M480,400 H760 V620 H480Z', MID, 7)}${line('M480,400 q36,-24 70,0 t70,0 t70,0 t70,0', 8)}${[[530, 470], [610, 540], [700, 460], [560, 580], [710, 570]].map(([x, y]) => drop(x, y, 1)).join('')}${list(4, (i) => line(`M${520 + i * 66},300 l-10,46`, 7, MID))}${box('M900,420 H1150 V620 H900Z', TAN, 7)}${line('M900,480 L960,470 L1000,500 L1060,480 L1150,496 M960,470 V420 M1060,480 L1080,560 M1000,500 L980,620', 5)}${sunny(1020, 220, 54)}${line('M786,520 H860 M838,496 L868,520 L838,544', 12, RED)}`),
    // 금요일 발을 굴러 → 쿵쿵! 단단해졌다! → 우리도 이 땅 같지 않아? → 네 마음을 더 잘 알게 됐어
    SC([18, 19, 20, 21], [13, 14, 15, 16], 'day', [0.5, 0.35],
      () => `${sunny(1060, 140, 56)}${school(300, 400, 0.9)}${field(410)}${goal(1000, 480, 0.9)}${A(yu(470, 640, 1.6, { mood: 'laugh', arm: [50, -50], arm2: [-50, -50], walk: true }), { t: [[0, 0], [0, -26]] })}${A(da(760, 640, 1.55, { mood: 'laugh', foot: K, arm: [50, -50], arm2: [-50, -50], walk: true }), { t: [[0, -26], [0, 0]] })}${line('M390,664 h-40 M560,664 h40 M680,664 h-40 M850,664 h40', 8)}`,
      // 발 구르는 곳을 가까이
      () => `${P('M-40,560 H1240 V715 H-40Z', `fill="${TAN}"`)}${line('M-40,560 H1240', 9)}${line('M80,610 l60,-8 l40,20 M1000,620 l70,-12 M560,650 h80', 6, MID)}${yu(600, 580, 2.45, { n: 1, mood: 'laugh', arm: [50, -50], arm2: [-50, -50], lean: 0 })}${line('M410,540 l-50,-24 M400,580 h-60 M790,540 l50,-24 M800,580 h60', 12, RED)}`,
      () => `${field(560)}${da(400, 830, 2.4, { n: 1, mood: 'smile', foot: K, look: [1, 0], arm: [60, 30], arm2: [-34, 44] })}${yu(850, 790, 2.1, { mood: 'smile', look: [-1, 0] })}`,
      () => `${field(560)}${yu(440, 800, 2.3, { n: 1, mood: 'laugh', eyes: 'happy', look: [1, 0], arm: [118, 6], arm2: [-40, 44] })}${da(800, 800, 2.2, { mood: 'kind', foot: K, arm2: [-34, 44] })}${heart(620, 190, 1.8)}`),
    // 다온이가 공을 놓쳤을 때 → 괜찮아! 다시 해 보자!
    SC([22, 23], [17, 18], 'day', [0.5, 0.35],
      () => `${field(430)}${goal(1000, 520, 1.3)}${da(380, 660, 1.75, { mood: 'wow', foot: K, look: [1, 0], walk: true, arm: [74, 10], arm2: [-60, -20], lean: 8 })}${ball(720, 610, 38, 40)}${line('M560,640 q50,-26 110,-26 M580,606 q40,-14 70,-14', 7, MID)}${yu(1010, 640, 1.15, { mood: 'laugh', mouth: 'yell', eyes: 'dot', look: [-1, 0], arm: [48, -48], arm2: [-60, -10] })}`,
      () => `${field(560)}${glow(440, 330, 320)}${yu(430, 850, 2.6, { n: 1, mood: 'laugh', arm: [50, -58], arm2: [-40, 44] })}${ball(880, 600, 56, 20)}${da(1030, 720, 1.5, { mood: 'laugh', foot: K, arm: [40, -44] }, -1)}${line('M700,250 l50,-20 M706,310 h56 M700,370 l50,20', 11, RED)}`),
    // 바로 이런 때 → 사이도 더 단단해진다 → 먼저 쪽지 한 장
    SC([24, 25, 26], [19, 19, 20], 'day', [0.5, 0.35],
      () => `${[[MID, 0], [L, 1], [TAN, 2]].map(([c, i]) => P(`M${i * 400},-20 h400 V715 h-400Z`, `fill="${c}" opacity="${[0.6, 0.6, 0.2][i]}"`)).join('')}${fluff([[90, 60, 60], [210, 40, 66], [330, 64, 58]], MID)}${drops(16, 30, 140, 350, 330)}${P('M0,560 H400 V715 H0Z', `fill="${MID}"`)}${puddle(200, 600, 130, TAN)}${sunny(600, 190, 62)}${P('M400,560 H800 V715 H400Z', `fill="${MID}"`)}${line('M470,540 q-12,-18 0,-34 q12,-18 0,-34 M600,540 q-12,-18 0,-34 q12,-18 0,-34 M720,540 q-12,-18 0,-34 q12,-18 0,-34', 7)}${P('M800,560 H1200 V715 H800Z', `fill="${TAN}"`)}${line('M800,560 H1240', 8)}${G(930, 570, yu(0, 0, 1.05, { mood: 'laugh', arm: [44, -50] }))}${G(1080, 570, da(0, 0, 1, { mood: 'laugh', foot: K, arm2: [-44, -50] }))}${line('M400,-20 V715 M800,-20 V715', 9)}`,
      () => `${field(600)}${yu(430, 760, 2.1, { mood: 'laugh', arm: [96, 0], arm2: [-44, -50] })}${da(770, 760, 2, { mood: 'laugh', foot: K, arm: [44, -50], arm2: [-90, 4] })}${dot(604, 520, 1, K)}${ball(600, 660, 44)}`,
      () => `${glow(600, 330, 330)}${palm(400, 470, 1.35)}${noteP(560, 350, 1.8, `${miniF('smile', -30, 0, 0.8)}${G(32, 0, heart(0, 0, 0.8))}`, -6)}${G(930, 500, `${line('M330,64 L260,60 C180,50 140,40 100,30', 76)}${line('M340,64 L270,62 C180,50 140,40 96,30', 64, TAN)}${box('M120,-8 C80,-34 40,-26 0,-10 L-70,-34 C-90,-36 -92,-14 -76,-8 L-30,14 C-50,30 -40,48 -10,50 C40,60 100,70 128,62Z', L, 7)}`, 1.25)}`),
  ];
};
