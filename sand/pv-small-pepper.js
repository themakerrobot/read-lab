// 작은 고추가 맵다(속담 이야기, 오늘날 학교 운동회). ko·en: 단계마다 시작하는 본문 줄 번호
// 정우 — 반에서 가장 작음, 큰 머리에 새싹처럼 뻗친 두 가닥, 주근깨, 앞니 사이가 벌어짐, 하얀 운동복    민준 — 껑충 큰 키, 긴 얼굴, 삐죽 앞머리, 굵은 줄무늬 옷
// 선생님 — 챙 모자와 옆으로 묶은 머리, 목에 건 호루라기, 옆줄 있는 운동복    청팀은 짙은 머리띠, 백팀은 흰 머리띠. 매운맛만 붉게
import animals from './kit-animals.js';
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
  const drop = (x, y, s = 1) => G(x, y, box('M0,-16 C10,0 10,14 0,14 C-10,14 -10,0 0,-16Z', L, 4), s);
const an = animals(k);
  // ── 인물 ──
  const band = (w, c = MID, y = -16) => `${box(`M${-w},${y} Q0,${y - 13} ${w},${y} V${y + 13} Q0,${y} ${-w},${y + 13}Z`, c, 4)}${box(`M${-w + 2},${y + 6} l-18,-8 l2,14 l-12,8 l26,4Z`, c, 3.4)}`;
  const jwHead = (o) => `${ears(44, 6, 10)}${skull(43, 38, 38, 0.75)}${[-30, -23, 23, 30].map((x, i) => dot(x, 13 + (i % 3 ? 5 : 0), 2.4, MID)).join('')}${mug({ e: 16, er: 6, my: 19, ...o })}${o.mood === 'laugh' && !o.mouth ? P('M-7,14 h6 v7 h-6Z M1,14 h6 v7 h-6Z', `fill="${L}"`) : ''}${cap('M-45,0 C-52,-62 52,-62 45,0 C40,-18 28,-16 22,-22 L10,-14 L0,-22 L-12,-14 L-24,-22 C-32,-16 -40,-16 -45,0Z')}${line('M-4,-44 C-6,-62 -20,-66 -28,-62 M4,-44 C6,-66 20,-72 30,-66', 7)}${band(45, MID, -26)}`;
  const jw = put((o) => fig({ w: 22, hw: 24, leg: 28, tor: 42, c: L, c2: K, sleeve: 34, pants: 46, foot: MID, aw: 13, lw: 14, hy: -30, over: line('M-22,-44 H22', 9, MID), ...o, head: jwHead(o) }), '정우', 160);
  const mjHead = (o) => `${skull(35, 42, 48, 0.42)}${ears(37, 6, 8)}${mug({ e: 14, my: 26, ey: 3, ...o })}${o.hot ? dot(-22, 20, 9, RED) + dot(22, 20, 9, RED) : ''}${cap('M-38,2 L-46,-20 L-34,-22 L-42,-44 L-22,-40 L-18,-62 L-2,-46 L12,-64 L18,-42 L38,-48 L34,-24 L46,-18 L38,2 C34,-12 26,-18 0,-20 C-26,-18 -34,-12 -38,2Z')}${band(38, MID, -24)}`;
  const mj = put((o) => fig({ w: 24, hw: 25, leg: 66, tor: 66, c: PALE, c2: K, sleeve: 36, pants: 40, foot: MID, aw: 14, lw: 15, hy: -42, over: line('M-24,-108 H24 M-25,-86 H25', 9, MID), ...o, head: mjHead(o) }), '민준', 250);
  const tcHead = (o) => `${box('M30,-10 C62,-6 74,20 60,48 C52,42 44,24 30,18Z', K, 3)}${dot(37, 0, 7, RED, 3)}${skull(37, 40, 40, 0.5)}${mug({ my: 21, ...o })}${dot(-25, 15, 5, RED)}${dot(25, 15, 5, RED)}${cap('M-39,4 C-44,-30 -30,-34 0,-30 C30,-34 44,-30 39,4 C34,-14 14,-14 -4,-16 C-20,-14 -34,-12 -39,4Z')}${box('M-38,-20 C-40,-64 40,-64 38,-20 Q0,-32 -38,-20Z', PALE)}${box('M-42,-20 Q0,-42 42,-20 Q30,-10 0,-14 Q-30,-10 -42,-20Z', MID)}`;
  const tc = put((o) => fig({ w: 30, hw: 32, leg: 78, tor: 74, c: MID, c2: MID, sleeve: 80, pants: 95, foot: L, lw: 20, aw: 18, hy: -36, over: `${line('M0,-140 V-80', 4, L)}${line('M-18,-148 L0,-112 L18,-148', 5, L)}${box('M-9,-114 h18 v10 h-8 q0,10 -10,8Z', PALE, 3.4)}`, ...o, head: tcHead(o) }), '선생님', 278);
  // 반 아이들: 머리·키가 저마다. t 청팀, 아니면 백팀
  const HR = ['M-42,30 C-54,-66 54,-66 42,30 L30,28 C36,0 30,-14 0,-16 C-30,-14 -36,0 -30,28Z', 'M-42,0 C-48,-60 48,-60 42,0 C30,-20 -30,-20 -42,0Z', 'M-42,4 C-56,-10 -48,-34 -34,-34 C-32,-56 -6,-58 0,-46 C10,-60 34,-54 34,-34 C50,-32 54,-8 42,4 C36,-14 20,-20 0,-18 C-20,-20 -36,-14 -42,4Z'];
  const kid = (i, o = {}, t = true) => fig({ w: 23, hw: 25, leg: 40 + (i % 3) * 8, tor: 54, c: [PALE, L, TAN][i % 3], c2: K, sleeve: 36, pants: 42, foot: MID, aw: 13, lw: 14, ...o, head: `${i % 3 === 1 ? dot(-46, -16, 15) + dot(46, -16, 15) : ''}${skull(40, 38, [36, 40, 34][i % 3], 0.6)}${mug(o)}${cap(HR[i % 3])}${band(41, t ? MID : L, -24)}` });
  // ── 물건·곳 ──
  const flags = (y = 90, s = 1) => `${line(`M-20,${y - 40} Q300,${y + 50} 600,${y - 10} T1220,${y - 40}`, 4)}${list(13, (i) => { const x = 40 + i * 94, t = x / 600, yy = y + (x < 600 ? 32 * Math.sin(t * 2.8) - 22 : 14 - 34 * Math.sin((t - 1) * 3)); return box(`M${x - 22},${yy - 6} L${x + 22},${yy - 6} L${x},${yy + 44 * s}Z`, [L, MID, PALE, TAN][i % 4], 4); })}`;
  const track = (y = 470) => `${P(`M-40,${y} H1240 V715 H-40Z`, `fill="${TAN}"`)}${line(`M-40,${y + 40} H1240 M-40,${y + 100} H1240 M-40,${y + 176} H1240`, 6, L)}`;
  const school = (x, y, s) => G(x, y, `${box('M-260,0 V-150 H260 V0Z', L, 5)}${box('M-50,0 V-196 H50 V0Z', PALE, 5)}${dot(0, -164, 17, L, 4)}${line('M0,-174 V-164 L8,-160', 3)}${list(10, (i) => { const x = i < 5 ? -244 + i * 38 : 54 + (i - 5) * 40; return [-130, -66].map((q) => box(`M${x},${q} h26 v34 h-26Z`, MID, 3)).join(''); })}${box('M-20,0 V-46 H20 V0Z', MID, 4)}`, s);
  const mesh = (x0, x1, y0, y1, g = 62, w = 5) => { const h = y1 - y0; let d = ''; for (let x = x0 - h; x < x1; x += g) { const a = Math.max(x, x0), b = Math.min(x + h, x1); if (b > a) d += `M${a},${y0 + a - x} L${b},${y0 + b - x} M${a},${y1 - a + x} L${b},${y1 - b + x} `; } return line(d, w) + line(`M${x0},${y0} H${x1} M${x0},${y1} H${x1}`, w + 4); };
  const baton = box('M-7,-34 h14 v58 h-14Z', PALE, 4) + line('M-7,-20 h14 M-7,10 h14', 4);
  // 작은 풋고추: 꼭지가 위, 가운데 원점
  const chili = (s = 1, r = 0) => `<g transform="rotate(${r}) scale(${s})">${line('M0,-34 C-2,-48 6,-54 14,-58', 8)}${box('M-15,-34 C-20,-4 -14,30 14,56 C20,30 20,-10 15,-34 C6,-42 -6,-42 -15,-34Z', MID, 5)}${line('M-5,-24 C-8,0 -4,18 4,32', 5, L)}${box('M-19,-30 C-16,-46 16,-46 19,-30 C10,-24 6,-32 0,-24 C-6,-32 -10,-24 -19,-30Z', TAN, 4)}</g>`;
  const fire = (x, y, s = 1) => G(x, y, A(P('M0,40 C-34,34 -36,2 -14,-14 C-14,0 -6,2 -4,-6 C-8,-26 4,-40 14,-50 C12,-30 34,-14 30,12 C28,32 14,40 0,40Z', ink(RED, 5)) + P('M0,34 C-14,30 -12,14 0,4 C10,14 16,28 0,34Z', `fill="${L}"`), { s: [1, 1.12], o: [0, 40] }), s);
  const dust = (x, y, s = 1, f = 1) => G(x, y, `${dot(0, 0, 18, L, 5)}${dot(-34, -10, 24, L, 5)}${dot(-74, -4, 16, L, 5)}`, s, f);
  const tunnel = (x, y, s = 1) => G(x, y, `${box('M-190,0 V-90 C-190,-150 -110,-150 -110,-90 H190 V0Z', PALE)}${box('M-190,-90 C-190,-150 -110,-150 -110,-90 H190 C190,-150 110,-150 110,-150 H-150', TAN)}${list(5, (i) => line(`M${-96 + i * 62},-4 V-90 C${-96 + i * 62},-130 ${-126 + i * 62},-146 ${-140 + i * 62},-148`, 4))}`, s);
  // 엎드려 기는 정우(옆으로 누운 몸, 머리는 앞을 봄)
  const crawl = (x, y, s = 1, o = {}) => G(x, y, `${line('M-150,-14 L-104,-26 L-70,-30', 26)}${line('M-150,-14 L-104,-26', 16, L)}${line('M-108,-26 L-70,-30', 17, K)}${box('M-176,-4 v-22 q8,-8 16,0 l12,8 v16Z', MID, 4)}${box('M-80,-46 C-50,-58 -10,-56 14,-44 L10,-12 H-78Z', L)}${line('M-34,-52 V-14', 9, MID)}${line('M8,-30 L50,-12 L88,-12', 23)}${line('M8,-30 L50,-12 L88,-12', 13, L)}${dot(92, -12, 10, L, 4.4)}${G(34, -66, jwHead(o))}`, s) + (o.n ? N('정우', x + 34 * s, Math.max(56, y - 150 * s)) : '');
  return [
    // 운동회 날 → 키가 제일 작은 정우
    SC([0, 1], [0, 1], 'day', [0.5, 0.35],
      () => `${school(600, 450, 1.35)}${track(450)}${flags(90)}${A([[130, 0, 1], [290, 1, 0], [440, 2, 1], [790, 0, 0], [930, 1, 1], [1080, 2, 0]].map(([x, i, t]) => G(x, 620 - (x % 3) * 14, kid(i, { mood: 'laugh', arm: [46, -40 - i * 6], arm2: i ? [-46, -44] : undefined }, t), 1)).join(''), { t: [[0, 0], [0, -12]] })}${jw(620, 634, 1, { mood: 'laugh', arm: [44, -44], arm2: [-44, -44] })}`,
      () => `${track(560)}${[[130, 2, 1.62], [330, 0, 1.55], [710, 1, 1.42], [890, 0, 1.26]].map(([x, i, s]) => G(x, 632, kid(i, { mood: 'smile' }), s)).join('')}${mj(520, 632, 1.5, {})}${jw(1070, 632, 1.1, { mood: 'smile' })}${line('M60,150 C400,170 800,260 1160,420', 7, RED, 'stroke-dasharray="3 18"')}`),
    // 나갈 사람 있나요? → 저요! → 너무 작잖아 → 삐죽 → 지켜봐 → 마지막 주자
    SC([2, 3, 4, 5, 6, 7], [2, 3, 4, 5, 5, 6], 'day', [0.5, 0.35],
      () => `${flags(80)}${floor(600, TAN)}${tc(600, 730, 2, { n: 1, mood: 'laugh', arm: [58, -90], arm2: [-52, 70] })}${[[120, 0], [300, 1], [900, 2], [1080, 0]].map(([x, i]) => G(x, 780, kid(i, { mood: 'smile' }), 1.35)).join('')}`,
      () => `${glow(600, 300, 330)}${[[180, 0], [400, 2], [820, 1], [1030, 0]].map(([x, i]) => dim(G(x, 800, kid(i, { mood: 'wow' }), 1.6), 0.6)).join('')}${A(jw(600, 660, 2.4, { n: 1, mood: 'laugh', arm: [64, -92], arm2: [-40, 20] }), { t: [[0, 0], [0, -26]] })}${rays(690, 180, 60, 5, -130, -30, 34, RED, 9)}`,
      () => `${floor(620, TAN)}${mj(420, 800, 2.35, { n: 1, mood: 'worry', look: [1, 1], lean: 7, arm: [80, 40], arm2: [-46, 60] })}${jw(860, 690, 1.7, { mood: 'wow', look: [-1, -1], arm: [62, -88] })}`,
      () => `${glow(600, 330, 330)}${jw(600, 790, 3.6, { mood: 'mad', mouth: 'pout', arm: [64, -84], arm2: [-36, 34] })}`,
      () => `${floor(620, TAN)}${jw(430, 760, 3, { n: 1, mood: 'smile', brow: 'mad', arm: [16, 14], arm2: [-40, 34] })}${mj(960, 720, 1.7, { mood: 'flat', brow: 'up', look: [-1, 0] })}`,
      () => `${flags(80)}${floor(620, TAN)}${tc(420, 760, 1.85, { n: 1, mood: 'kind', arm: [92, 60], hold: G(0, -8, baton), lean: 7 })}${jw(760, 660, 1.75, { mood: 'laugh', arm2: [-64, -34], arm: [44, -30] })}`),
    // 탕! → 그물에 걸려 뒤처짐 → 안 빠져!
    SC([8, 9, 10], [7, 8, 8], 'day', [0.5, 0.35],
      () => `${track(430)}${flags(70)}${tc(150, 560, 1.15, { mood: 'shout', arm: [40, -70], hold: box('M0,0 V-60 L56,-44 L0,-26Z', L, 5) })}${rays(214, 210, 60, 7, -170, 0, 30, RED, 8)}${[[430, 560, 0, 1], [640, 620, 2, 0], [850, 540, 1, 0]].map(([x, y, i, t]) => `${G(x, y + 30, kid(i, { mood: 'shout', walk: true, lean: 14, arm: [54, 10], arm2: [-50, 26] }, t), 1.15)}${dust(x - 80, y + 20, 0.7)}`).join('')}`,
      () => `${track(400)}${G(330, 610, kid(0, { mood: 'cry', lean: 18, arm: [50, -30], arm2: [-54, 0] }), 1.35)}${G(610, 610, kid(2, { mood: 'worry', lean: -14, arm: [56, 0], arm2: [-40, -50] }), 1.35)}${mesh(170, 760, 360, 620)}${G(1000, 560, kid(1, { mood: 'laugh', walk: true, lean: 12, arm: [50, 0], arm2: [-50, 20] }, false), 1.1)}${dust(910, 556, 0.7)}`,
      () => `${wall(TAN, 0.3)}${mj(600, 900, 2.9, { n: 1, mood: 'cry', arm: [70, -20], arm2: [-74, 14], hd: 9 })}${mesh(180, 1020, 90, 700, 110, 8)}`),
    // 정우 차례 → 그물 밑으로 쏙, 터널로 쏘옥(이 이야기의 그림) → 다람쥐처럼 → 정우야, 힘내!
    SC([11, 12, 13, 14], [9, 10, 11, 11], 'day', [0.5, 0.35],
      () => `${track(520)}${flags(80)}${jw(660, 690, 2.5, { mood: 'smile', brow: 'mad', lean: 8, arm: [44, 10], arm2: [-58, 0], hold2: baton })}${G(270, 660, kid(0, { mood: 'worry', lean: 16, arm: [74, -4], arm2: [-40, 30] }), 1.5)}`,
      () => `${P('M-40,-20 H1240 V350 H-40Z', `fill="${TAN}" opacity=".35"`)}${cap('M-40,300 H1240 V350 H-40Z', TAN)}${mesh(120, 1080, 40, 160, 60, 6)}${line('M120,40 V310 M1080,40 V310', 12)}${crawl(600, 306, 1.12, { mood: 'smile', brow: 'mad' })}${line('M250,250 h110 M220,286 h120', 7)}${line('M-40,350 H1240', 9)}${cap('M-40,606 H1240 V715 H-40Z', TAN)}${box('M140,606 V500 C140,400 240,392 300,392 H820 C930,392 930,606 930,606Z', PALE, 6)}${list(6, (i) => line(`M${270 + i * 92},604 C${300 + i * 92},540 ${300 + i * 92},450 ${262 + i * 92},392`, 4))}${box('M770,606 V500 C770,400 930,400 930,500 V606Z', K, 6)}${crawl(930, 610, 1.15, { mood: 'laugh' })}${line('M1080,430 l36,-26 M1100,480 h46', 8)}`,
      () => `${track(470)}${line('M60,240 H420 M0,320 H360 M100,400 H440 M20,500 H380', 9, MID)}${A(jw(760, 640, 2.2, { mood: 'smile', brow: 'mad', walk: true, lean: 20, arm: [48, -14], arm2: [-52, 6], hold2: baton }), { t: [[0, 0], [30, -16]] })}${dust(560, 610, 1.5)}${G(330, 640, an.squirrel({ run: true }), 1.5)}`,
      () => `${glow(600, 330, 330)}${mj(600, 860, 2.7, { n: 1, mood: 'laugh', arm: [64, -84], arm2: [-64, -84] })}${rays(600, 300, 330, 4, -200, -160, 40, K, 8)}${rays(600, 300, 330, 4, -20, 20, 40, K, 8)}`),
    // 가장 먼저 결승선 → 헉헉, 해냈어 → 작다고 얕보아서 미안해
    SC([15, 16, 17], [12, 13, 13], 'day', [0.5, 0.35],
      () => `${track(470)}${flags(80)}${box('M250,600 V170 h22 V600Z M930,560 V170 h22 V560Z', TAN)}${G(110, 600, kid(1, { mood: 'wow', walk: true, lean: 10, arm: [46, 10], arm2: [-46, 20] }, false), 0.8)}${jw(620, 640, 2, { mood: 'laugh', walk: true, arm: [50, -60], arm2: [-50, -60] })}${line('M262,440 C420,410 500,520 620,520 C740,520 800,400 940,420', 16)}${line('M262,440 C420,410 500,520 620,520 C740,520 800,400 940,420', 7, RED)}${list(12, (i) => box(`M${300 + (i * 131) % 620},${190 + (i * 67) % 210} l12,-8 l8,12 l-12,8Z`, [RED, L, MID][i % 3], 3))}`,
      () => `${floor(620, TAN)}${jw(600, 720, 3.1, { n: 1, mood: 'laugh', lean: 7, arm: [32, 56], arm2: [-32, 56] })}${drop(390, 230, 1.8)}${drop(830, 270, 1.8)}${drop(370, 330, 1.2)}${G(890, 420, line('M0,0 q26,-20 50,0 M6,40 q26,-20 50,0', 8, MID))}`,
      () => `${floor(620, TAN)}${mj(400, 800, 2.2, { n: 1, mood: 'sad', lean: 14, hd: 8, arm: [18, 60], arm2: [-6, 62] })}${jw(860, 700, 2, { mood: 'kind', arm2: [-62, 0] })}`),
    // 할머니 도시락 → 작은 고추 하나 먹어 볼래? → 아삭! 으아, 매워!
    SC([18, 19, 20], [14, 15, 16], 'day', [0.5, 0.4],
      () => `${wall(PALE, 0.6)}${line('M-40,120 H1240 M-40,560 H1240 M160,-20 V715 M1040,-20 V715', 26, L)}${box('M300,130 H900 Q930,130 930,160 V540 Q930,570 900,570 H300 Q270,570 270,540 V160 Q270,130 300,130Z', MID, 8)}${box('M300,160 H600 V540 H300Z', L, 5)}${box('M625,160 H900 V330 H625Z', L, 5)}${box('M625,355 H900 V540 H625Z', L, 5)}${list(6, (i) => { const x = 375 + (i % 2) * 150, y = 225 + Math.floor(i / 2) * 124; return `${dot(x, y, 52, K)}${dot(x, y, 38, L)}${dot(x - 10, y - 8, 9, RED)}${dot(x + 12, y - 4, 9, TAN)}${dot(x, y + 14, 9, MID)}`; })}${[[690, 245, -20], [765, 245, 0], [840, 245, 20]].map(([x, y, r]) => G(x, y, chili(1.15, r))).join('')}${list(4, (i) => box(`M${646 + i * 62},380 h48 v130 h-48Z`, PALE, 4) + line(`M${656 + i * 62},410 h28 M${656 + i * 62},440 h28 M${656 + i * 62},470 h28`, 4, MID))}`,
      () => `${glow(620, 330, 330)}${jw(440, 800, 3.3, { n: 1, mood: 'kind', arm: [76, -14], arm2: [-40, 36], hold: G(2, -36, chili(0.62, 8)) })}${rays(698, 370, 130, 5, -140, -30, 30, K, 7)}`,
      () => `${mj(520, 880, 2.8, { n: 1, mood: 'cry', mouth: 'laugh', ms: 1.5, hot: true, arm: [80, -40], arm2: [-60, 30] })}${fire(280, 210, 1.7)}${fire(800, 190, 2)}${drop(400, 260, 1.6)}${G(1240, 640, line('M60,40 L-250,-60', 66) + line('M60,40 L-250,-60', 52, L))}${G(940, 560, `${box('M-44,-120 H44 L34,40 H-34Z', L, 6)}${box('M-40,-60 H40 L34,40 H-34Z', TAN, 4)}`, 1.1)}${list(3, (i) => line(`M${964 + i * 6},${520 + i * 22} h30`, 24) + line(`M${964 + i * 6},${520 + i * 22} h30`, 14, L))}`),
    // 작은 고추가 맵다더니 → 작아도 엄청 세요 → 다음엔 줄다리기도
    SC([21, 22, 23], [17, 18, 19], 'day', [0.5, 0.35],
      () => `${floor(620, TAN)}${tc(300, 760, 1.95, { n: 1, mood: 'laugh', arm: [88, 10] })}${jw(660, 640, 1.8, { mood: 'laugh', arm: [48, 24], arm2: [-48, 24] })}${G(940, 480, `${chili(2.5)}${line('M-34,20 q-34,10 -50,40 M40,20 q34,10 50,40', 8)}${line('M-10,140 v30 M34,140 v30', 8)}`)}${line('M790,430 h60 M790,470 h60', 12, RED)}`,
      () => `${glow(500, 320, 320)}${mj(470, 830, 2.5, { n: 1, mood: 'laugh', arm: [70, -50], arm2: [-40, 50] })}${jw(900, 660, 1.7, { mood: 'laugh', eyes: 'happy', arm: [40, -30], arm2: [-40, -30] })}${rays(900, 440, 150, 7, -170, -10, 34, RED, 9)}`,
      () => `${track(540)}${line('M-40,470 C200,480 300,460 520,470 C700,476 900,460 1240,470', 26)}${line('M-40,470 C200,480 300,460 520,470 C700,476 900,460 1240,470', 14, TAN)}${mj(260, 690, 1.75, { mood: 'laugh', lean: -8, arm: [40, 24], arm2: [-20, 30] })}${jw(640, 700, 2.8, { n: 1, mood: 'laugh', lean: -8, arm: [44, 0], arm2: [-44, 4] })}${box('M960,470 l-24,-50 l24,14 l24,-14Z', RED, 4)}`),
    // 작은 고추가 맵다 → 몸집이 작아도 야무지다 → 겉모습만 보고 판단하지 않기
    SC([24, 25, 26], [19, 20, 21], 'day', [0.5, 0.4],
      () => `${floor(600)}${box('M150,600 C130,400 230,300 330,320 C470,300 520,430 500,600Z', TAN, 7)}${line('M240,560 C220,440 260,370 320,340 M400,570 C420,450 400,380 350,340 M325,330 C330,290 360,270 400,270', 8, MID)}${G(860, 470, chili(2.2))}${[[740, 330, 1.1], [980, 320, 1.1], [860, 230, 1.5]].map(([x, y, s]) => fire(x, y, s)).join('')}`,
      () => `${wall(PALE, 0.4)}${floor(620)}${line('M250,500 H1240', 24)}${line('M250,500 H1240', 13, TAN)}${jw(290, 640, 2.1, { mood: 'smile', brow: 'mad', lean: -16, arm: [44, 10], arm2: [10, 14] })}${[[700, 0], [880, 1], [1060, 2]].map(([x, i]) => G(x, 640, kid(i, { mood: 'shout', brow: 'up', lean: -20, arm2: [-44, 10], arm: [-6, 14] }, false), 1.5)).join('')}${dust(600, 624, 1.2)}`,
      () => `${track(520)}${flags(80)}${G(180, 640, kid(1, { mood: 'laugh', arm2: [-50, -50] }, false), 1.3)}${mj(440, 650, 1.55, { mood: 'laugh', arm: [70, 60] })}${jw(660, 650, 1.55, { mood: 'laugh', arm: [54, -44], arm2: [-40, -4] })}${tc(890, 650, 1.35, { mood: 'kind' })}${G(1080, 640, kid(2, { mood: 'laugh', arm: [50, -50] }), 1.3)}`),
  ];
};
