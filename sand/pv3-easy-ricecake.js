// 누워서 떡 먹기(속담 이야기, 오늘날 추석 무렵 할머니 댁 부엌). ko·en: 단계마다 시작하는 본문 줄 번호
// 하준 — 커튼처럼 양쪽으로 갈라진 머리, 동그란 볼에 발그레한 점, 제 몸보다 긴 줄무늬 앞치마, 맨발    할머니 — 자그마하고 동글동글함, 정수리에 틀어 올린 회색 머리에 붉은 나무 비녀, 작은 반달 안경, 물방울무늬 몸뻬와 팔토시
// 고모 — 도시 사무실, 앞머리 내린 단발, 물방울 귀고리, 깃 넓은 겉옷(전화 너머에만 나옴)    송편은 반달, 터진 송편은 콩이 튀어나옴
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
  const GY = '#b9a27a';
  const ears = (x = 41, y = 4, r = 9) => dot(-x, y, r, L, 4.6) + dot(x, y, r, L, 4.6);
  const hjHead = (o) => `${cap('M-46,18 C-58,-62 58,-62 46,18 L34,14 L-34,14Z')}${ears(41, 10, 8)}${skull(41, 36, 37, 0.7)}${dot(-27, 18, 7.5, RED)}${dot(27, 18, 7.5, RED)}${mug({ my: 20, er: 5.8, e: 15, ...o })}${cap('M0,-46 C-24,-56 -52,-40 -44,6 C-34,-2 -14,-12 0,-38 C14,-12 34,-2 44,6 C52,-40 24,-56 0,-46Z')}${line('M-34,-26 q8,-12 20,-14 M34,-26 q-8,-12 -20,-14', 3.4, L)}`;
  const hj = put((o) => fig({ w: 25, hw: 28, leg: 34, tor: 54, c: TAN, c2: MID, sleeve: 50, pants: 60, foot: L, bare: [-1, 1], hy: -33, aw: 15, lw: 16, over: `${box('M-15,-80 H15 L31,-16 Q0,-8 -31,-16Z', L, 4)}${line('M-10,-80 L-15,-16 M0,-80 V-12 M10,-80 L15,-16', 3.4, MID)}${line('M-15,-80 L-18,-92 M15,-80 L18,-92', 5)}`, ...o, head: hjHead(o) }), '하준', 178);
  const gmHead = (o) => `${line('M-36,-46 L40,-66', 9, K)}${line('M-36,-46 L40,-66', 4.6, RED)}${box('M-27,-44 C-32,-76 32,-76 27,-44Z', GY, 4.6)}${line('M-14,-52 q14,-16 28,0', 3.4)}${dot(42, -67, 7, RED, 3)}${ears(42, 8, 9)}${skull(42, 38, 36, 0.8)}${box('M-42,0 C-50,-60 50,-60 42,0 C34,-22 16,-32 0,-34 C-16,-32 -34,-22 -42,0Z', GY, 4.6)}${line('M-28,-24 Q-18,-42 -4,-46 M28,-24 Q18,-42 4,-46', 3.4)}${mug({ my: 24, e: 16, ey: -2, bw: 5, ...o })}${line('M-30,7 q13,14 26,0 M4,7 q13,14 26,0 M-30,7 h26 M4,7 h26 M-4,8 h8', 3.6)}${line('M-34,22 q5,4 3,9 M34,22 q-5,4 -3,9', 3)}`;
  const gm = put((o) => fig({ egg: true, w: 30, hw: 36, leg: 34, tor: 62, c: PALE, c2: MID, sleeve: 62, pants: 92, foot: L, hy: -30, aw: 18, lw: 21, over: `${[[-20, -70], [2, -82], [22, -66], [-8, -56], [-24, -46], [14, -44]].map(([x, y]) => dot(x, y, 4.4, MID)).join('')}${box('M-30,-52 Q0,-42 30,-52 L38,-24 Q0,-12 -38,-24Z', L, 4)}`, ...o, head: gmHead(o) }), '할머니', 200);
  const goHead = (o) => `${cap('M-50,40 C-60,-66 60,-66 50,40 C40,46 34,40 32,30 L-32,30 C-34,40 -40,46 -50,40Z')}${skull(35, 38, 42, 0.5)}${mug({ my: 24, e: 14, er: 5.4, ...o })}${line('M-22,0 l-6,-4 M22,0 l6,-4', 3)}${cap('M-37,-4 C-40,-54 40,-54 37,-4 Q24,-16 0,-16 Q-24,-16 -37,-4Z')}${line('M-18,-40 q18,-10 34,-2', 3.4, L)}${[-1, 1].map((q) => box(`M${q * 41},30 l-6,14 q6,8 12,0Z`, RED, 3)).join('')}`;
  const go = put((o) => fig({ w: 27, hw: 30, leg: 70, tor: 74, c: MID, c2: K, sleeve: 84, foot: K, hy: -38, over: `${box('M-8,-146 L-26,-136 L-14,-92 L0,-78 L14,-92 L26,-136 L8,-146 L0,-120Z', L, 4)}`, ...o, head: goHead(o) }), '고모', 280);
  // ── 물건·곳 ──
  const song = (x, y, s = 1, r = 0, c = L) => G(x, y, `${box('M-44,12 C-46,-34 46,-34 44,12 C24,24 -24,24 -44,12Z', c, 5)}${line('M-34,-6 q6,8 10,-2 q6,8 11,-4 q7,8 13,0 q7,8 13,4 q6,6 11,4 q4,2 10,6', 3.4)}`, s, 1, r);
  const bean = (x, y, r = 8) => dot(x, y, r, MID, 3) + dot(x - r * 0.3, y - r * 0.3, r * 0.24, L);
  // 옆구리 터진 송편: q 쪽이 벌어져 콩이 나옴
  const burst = (x, y, s = 1, q = 1, n = 5) => G(x, y, `${box('M-46,14 C-48,-36 26,-40 34,-20 L18,-10 L32,-2 L16,8 L28,18 C6,26 -28,26 -46,14Z', L, 5)}${list(n, (i) => bean(30 + (i % 3) * 15 + i * 2, -14 + (i % 3) * 13 - (i > 2 ? 8 : 0), 8))}`, s, q);
  const crooked = (x, y, s = 1, r = 0) => G(x, y, `${box('M-44,8 C-52,-22 -14,-44 12,-30 C36,-34 52,-2 40,16 C16,28 -24,22 -44,8Z', L, 5)}${line('M-32,-8 q8,4 10,-6 q8,6 12,-4 q8,8 14,2 q8,6 12,2 q8,4 10,10', 3.4)}`, s, 1, r);
  const plate = (x, y, s = 1, g = '') => G(x, y, `${g}${box('M-130,-6 H130 C110,26 60,34 0,34 C-60,34 -110,26 -130,-6Z', PALE, 6)}`, s);
  const basket = (x, y, s = 1, g = '') => G(x, y, `${g}${box('M-120,-20 H120 C116,30 70,50 0,50 C-70,50 -116,30 -120,-20Z', TAN, 6)}${line('M-112,0 H112 M-96,22 H96 M-60,-18 L-44,44 M0,-18 V48 M60,-18 L44,44', 4)}`, s);
  const steam = (x, y, s = 1) => G(x, y, A(line('M-40,0 q-20,-26 0,-50 q20,-26 0,-52 M0,-10 q-20,-26 0,-50 q20,-26 0,-52 M40,0 q-20,-26 0,-50 q20,-26 0,-52', 10, L) + line('M-40,0 q-20,-26 0,-50 q20,-26 0,-52 M0,-10 q-20,-26 0,-50 q20,-26 0,-52 M40,0 q-20,-26 0,-50 q20,-26 0,-52', 4, MID), { t: [[0, 0], [6, -12]] }), s);
  const table = (y = 540, c = TAN) => `${box(`M-40,${y} H1240 V${y + 34} H-40Z`, PALE, 7)}${cap(`M-40,${y + 37} H1240 V715 H-40Z`, c)}${line(`M200,${y + 60} V715 M1000,${y + 60} V715`, 5)}`;
  const kitchen = (y = 600) => `${wall(TAN, 0.32)}${box('M90,70 H470 V210 H90Z', PALE, 6)}${line('M216,70 V210 M343,70 V210', 5)}${dot(200, 180, 5)}${dot(327, 180, 5)}${box('M620,80 H860 V270 H620Z', L, 7)}${line('M740,80 V270 M620,176 H860', 5)}${cap(`M-40,${y} H1240 V715 H-40Z`, MID)}${line(`M-40,${y} H1240`, 7)}`;
  const steamer = (x, y, s = 1) => G(x, y, `${box('M-90,0 V-50 H90 V0Z', MID, 6)}${box('M-80,-50 H80 V-96 H-80Z', TAN, 6)}${line('M-80,-74 H80 M-50,-94 V-52 M-15,-94 V-52 M20,-94 V-52 M52,-94 V-52', 3.4)}${box('M-86,-96 C-70,-136 70,-136 86,-96Z', PALE, 6)}${dot(0, -132, 9, K)}`, s);
  const phone = (g = '', c = L) => `${box('M-34,-62 Q-34,-72 -24,-72 H24 Q34,-72 34,-62 V62 Q34,72 24,72 H-24 Q-34,72 -34,62Z', K, 4)}${box('M-27,-58 H27 V54 H-27Z', c, 2)}${g}`;
  const hand = (x, y, r = 30) => dot(x, y, r, L, 7);
  const arm = (d, w = 62, c = PALE) => line(d, w + 14) + line(d, w, c);
  const pic = `${box('M-24,-24 H24 V24 H-24Z', PALE, 3)}${crooked(0, 2, 0.46)}`;
  return [
    // 부엌에 하얀 김이 → 할머니 손에서 송편이 쏙쏙
    SC([0, 1], [0, 0], 'day', [0.6, 0.35],
      () => `${kitchen()}${steam(270, 370, 1.5)}${box('M60,600 V500 H480 V600Z', PALE, 6)}${line('M200,520 V600 M340,520 V600', 5)}${steamer(270, 500, 1.15)}${gm(700, 640, 1.65, { mood: 'smile', look: [0, 1], arm: [14, 30], arm2: [-14, 30], hold: song(-14, -8, 0.4) })}${box('M560,560 H1130 V584 H560Z', PALE, 6)}${line('M600,584 V690 M1090,584 V690', 18)}${plate(960, 548, 0.85, [[-70, -14], [0, -14], [70, -14], [-36, -46], [36, -46]].map(([a, b]) => song(a, b, 0.72)).join(''))}`,
      () => `${wall(PALE, 0.6)}${arm('M-40,560 L330,440')}${arm('M1240,560 L870,440')}${line('M150,524 L176,470', 9, MID)}${line('M1050,524 L1024,470', 9, MID)}${song(600, 360, 4.2)}${hand(380, 410, 74)}${hand(820, 410, 74)}${line('M446,366 L520,352 M754,366 L680,352', 44)}${line('M446,366 L520,352 M754,366 L680,352', 31, L)}${[[180, 160], [400, 130], [800, 130], [1010, 160]].map(([x, y], i) => song(x, y, 1.25, (i - 1.5) * 6)).join('')}`),
    // 어려워요? → 누워서 떡 먹기란다 → 누워서 떡을 먹는다고요? → 너도 해 보련? → 저한테도 누워서 떡 먹기!
    SC([2, 3, 4, 5, 6], [1, 2, 3, 4, 5], 'day', [0.5, 0.35],
      () => `${wall(TAN, 0.25)}${gm(880, 700, 2, { mood: 'smile', look: [-1, 0], arm: [14, 34], arm2: [-14, 34] })}${hj(420, 700, 2.5, { n: 1, mood: 'wow', mouth: 'open', look: [1, 0], arm: [44, 20] })}${table(560)}${plate(880, 552, 0.8, [[-60, -14], [10, -14], [74, -14]].map(([a, b]) => song(a, b, 0.72)).join(''))}${dot(330, 556, 22, L, 6)}`,
      () => `${glow(600, 320, 330)}${gm(600, 800, 2.7, { n: 1, mood: 'laugh', arm: [54, -30], hold: song(8, -20, 0.6), arm2: [-46, 40] })}${table(610)}`,
      () => `${wall(TAN, 0.25)}${hj(270, 730, 2.3, { n: 1, mood: 'wow', look: [1, -1], arm: [40, -20] })}${table(620)}${think(820, 300, 250, `${line('M-190,136 H190', 9)}${song(-64, -22, 0.95, -16)}${G(70, 84, `<g transform="rotate(-90)">${fig({ w: 25, hw: 28, leg: 34, tor: 54, c: TAN, c2: MID, sleeve: 50, pants: 60, foot: L, arm: [44, 0], arm2: [-20, 40], legs: true, head: hjHead({ mood: 'laugh' }) })}</g>`, 1.5)}${song(-90, -130, 0.8, -14)}${song(20, -160, 0.7, 14)}${song(120, -110, 0.7, -10)}`, [410, 400])}`,
      () => `${wall(TAN, 0.25)}${gm(420, 740, 2.35, { n: 1, mood: 'kind', mouth: 'open', arm: [86, 10], hold: G(14, -18, dot(0, 0, 26, L, 5) + line('M-10,-4 q8,-6 16,0', 3)), look: [1, 0] })}${hj(870, 720, 1.85, { mood: 'laugh', eyes: 'dot', look: [-1, 0], arm2: [-50, 0] })}${table(610)}`,
      () => `${glow(600, 320, 330)}${hj(600, 750, 3, { n: 1, mood: 'laugh', arm: [56, 26], arm2: [-56, 26], hd: -6 })}${rays(600, 280, 290, 6, -165, -15, 36, RED, 9)}`),
    // 콩을 듬뿍 넣고 꾹 → 뿌지직! 콩이 또르르 → 이번엔 꼭 붙어라, 얍! → 이번에는 반대쪽이
    SC([7, 8, 9, 10], [6, 7, 8, 9], 'day', [0.5, 0.35],
      () => `${wall(PALE, 0.6)}${arm('M-40,600 L320,460', 50, TAN)}${arm('M600,-60 L640,160', 50, TAN)}${box('M330,430 C340,560 860,560 870,430 C860,390 760,400 600,400 C440,400 340,390 330,430Z', L, 9)}${list(17, (i) => bean(430 + (i % 7) * 55 + (i % 2) * 14, 390 - Math.floor(i / 7) * 42, 25))}${hand(330, 450, 60)}${hand(646, 200, 60)}${line('M560,250 V280 M646,276 V300 M730,250 V280', 9, RED)}`,
      () => `${table(520)}${burst(470, 430, 5.2, 1, 0)}${[[640, 380, 27], [700, 440, 27], [770, 400, 27], [840, 480, 27], [930, 490, 27], [1030, 494, 27], [1130, 560, 27]].map(([x, y, r]) => bean(x, y, r)).join('')}${line('M860,440 q24,-20 40,0 M960,452 q24,-20 40,0', 7, MID)}${rays(620, 370, 150, 5, -130, -40, 50, RED, 11)}`,
      () => `${wall(TAN, 0.25)}${hj(580, 740, 2.8, { n: 1, mood: 'shout', arm: [8, 30], arm2: [-8, 30], hd: 4 })}${table(610)}${song(580, 560, 1.4)}${dot(520, 566, 28, L, 6)}${dot(640, 566, 28, L, 6)}${burst(910, 588, 1.5)}${bean(1050, 598, 11)}${bean(1100, 600, 11)}${rays(580, 320, 230, 6, -165, -15, 32, RED, 8)}`,
      () => `${wall(TAN, 0.25)}${hj(740, 730, 2.5, { mood: 'wow', look: [-1, 1], arm: [54, 0], arm2: [-54, 0] })}${table(600)}${burst(500, 560, 2.7, -1, 0)}${[[418, 520], [380, 560], [340, 530], [300, 574], [230, 584], [150, 586]].map(([x, y]) => bean(x, y, 16)).join('')}${rays(410, 520, 110, 4, -160, -80, 40, RED, 10)}${burst(1010, 588, 1.4)}`),
    // 하나도 안 쉬워요 → 나도 처음엔 터진 송편만 한 소쿠리 → 콩을 조금만, 살살 달래듯
    SC([11, 12, 13], [10, 11, 11], 'day', [0.5, 0.35],
      () => `${wall(TAN, 0.25)}${hj(600, 740, 2.8, { n: 1, mood: 'sad', arm: [30, 16], arm2: [-30, 16], hd: 8, look: [0, 1] })}${table(610)}${burst(260, 590, 1.6)}${burst(930, 592, 1.6, -1)}${burst(1090, 600, 1.2)}`,
      () => `${gm(260, 760, 2.1, { n: 1, mood: 'laugh', look: [1, -1], arm: [50, -10] })}${table(640)}${think(800, 310, 255, `${G(0, 90, fig({ w: 22, hw: 26, leg: 34, tor: 50, c: PALE, c2: MID, sleeve: 80, foot: L, skirt: 22, arm: [44, -20], arm2: [-44, -20], head: `${cap('M-42,30 C-50,-56 50,-56 42,30Z')}${skull(37, 36, 34, 0.75)}${mug({ mood: 'sad' })}${cap('M-38,2 C-44,-50 44,-50 38,2 Q0,-34 -38,2Z')}${dot(-46, 30, 12)}${dot(46, 30, 12)}` }), 1.5)}${basket(0, 150, 1.05, [[-66, -22, 1], [0, -26, -1], [66, -22, 1], [-34, -56, -1], [36, -56, 1]].map(([a, b, q]) => burst(a, b, 0.85, q, 4)).join(''))}`, [430, 330])}`,
      () => `${wall(PALE, 0.6)}${arm('M-40,620 L290,470')}${arm('M1240,620 L910,470')}${box('M350,420 C360,560 840,560 850,420 C800,470 400,470 350,420Z', L, 9)}${line('M350,420 C420,350 780,350 850,420', 9)}${bean(540, 416, 27)}${bean(610, 408, 27)}${bean(674, 418, 27)}${hand(330, 450, 64)}${hand(870, 450, 64)}${line('M430,300 C480,250 540,240 586,250 M770,300 C720,250 660,240 614,250', 9, RED)}${line('M560,232 L592,250 L566,276 M640,232 L608,250 L634,276', 9, RED)}${N('할머니', 1000, 330)}${G(1010, 200, gmHead({ mood: 'kind', mouth: 'open', look: [-1, 1] }), 1.7)}`),
    // 천천히, 살살, 꼭꼭 → 조금 비뚤지만 안 터짐
    SC([14, 15], [12, 12], 'day', [0.5, 0.35],
      () => `${wall(TAN, 0.25)}${hj(600, 760, 3, { mood: 'flat', mouth: 'tongue', look: [0, 1], hd: 5, arm: [16, 26], arm2: [-16, 26] })}${table(620)}${crooked(600, 566, 1.7)}${dot(532, 570, 31, L, 7)}${dot(670, 570, 31, L, 7)}`,
      () => `${glow(600, 320, 330)}${arm('M200,730 L420,560', 56, TAN)}${arm('M1000,730 L780,560', 56, TAN)}${box('M330,520 C330,460 440,470 520,480 H680 C760,470 870,460 870,520 C850,610 700,630 600,630 C500,630 350,610 330,520Z', L, 9)}${crooked(600, 380, 5)}${rays(600, 330, 290, 8, -170, -10, 46, RED, 11)}`),
    // 전화기가 따르릉 → 송편 사진 좀 보내 주세요! → 그건 너무 어려운데
    SC([16, 17, 18], [13, 14, 15], 'day', [0.5, 0.35],
      () => `${wall(TAN, 0.25)}${table(540)}${A(G(600, 400, phone(`${G(0, -8, goHead({ mood: 'smile' }), 0.42)}${dot(-14, 38, 7, MID)}${dot(14, 38, 7, RED)}`), 2.5, 1, -8), { r: [-4, 5], o: [600, 520] })}${line('M360,250 q-44,60 -10,140 M300,220 q-60,90 -14,200 M840,230 q44,60 10,140 M900,200 q60,90 14,200', 11, RED)}${plate(180, 530, 0.8, [[-60, -14], [10, -14], [74, -14]].map(([a, b]) => song(a, b, 0.72)).join(''))}`,
      () => `${wall(PALE, 0.5)}${box('M690,70 H1120 V430 H690Z', L, 8)}${[[720, 200, 90], [830, 130, 80], [930, 240, 80], [1030, 170, 70]].map(([x, y, w]) => box(`M${x},428 V${y} H${x + w} V428Z`, MID, 5) + list(3, (i) => line(`M${x + 20},${y + 40 + i * 50} h${w - 40}`, 8, L))).join('')}${floor(650, MID)}${go(410, 900, 2.35, { n: 1, mood: 'laugh', eyes: 'dot', arm: [42, -34], hold: G(-2, -14, phone(), 0.42), arm2: [-46, 40] })}`,
      () => `${wall(TAN, 0.25)}${gm(600, 800, 2.75, { n: 1, mood: 'worry', arm: [46, 20], hold: G(6, -26, phone(), 0.5, 1, 8), arm2: [-40, -30], look: [1, 1] })}${[[250, 200], [950, 170], [1040, 330]].map(([x, y]) => G(x, y, line('M-20,-20 C-20,-60 40,-56 32,-16 C26,6 4,6 4,28', 12, MID) + dot(4, 54, 9, MID))).join('')}`),
    // 여기를 누르고, 또 여기를 → 갔다! 사진이 갔어!
    SC([19, 20], [16, 17], 'day', [0.5, 0.35],
      () => `${wall(TAN, 0.25)}${gm(830, 800, 2.3, { mood: 'wow', look: [-1, 1], arm2: [-60, 20] })}${hj(360, 740, 2.35, { n: 1, mood: 'talk', look: [1, 0.6], arm: [74, 20] })}${G(590, 480, phone(pic + dot(0, 40, 9, RED, 3)), 1.75, 1, -4)}${hand(690, 560, 30)}${A(line('M548,530 L585,546', 26) + line('M548,530 L585,546', 14, L), { t: [[0, 0], [-8, 8]] })}`,
      () => `${glow(420, 330, 320)}${gm(330, 780, 2.5, { n: 1, mood: 'laugh', eyes: 'wide', arm: [66, -16], hold: G(8, -30, phone(), 0.55), arm2: [-50, -50] })}${G(1050, 170, goHead({ mood: 'laugh' }), 1.6)}${line('M560,330 C660,200 780,300 900,210', 10, RED, 'stroke-dasharray="3 22"')}${G(740, 250, `${box('M-60,-10 C-100,-60 -140,-50 -150,-20 C-120,-14 -100,10 -60,20Z M60,-10 C100,-60 140,-50 150,-20 C120,-14 100,10 60,20Z', L, 5)}${pic.replace('M-24', 'M-24')}`, 1.3, 1, -8).replace(/scale\(0\.46,0\.46\)/, 'scale(0.46,0.46)')}`),
    // 하준이가 만든 송편이 제일 귀엽네 → 너한테는 이게 누워서 떡 먹기로구나
    SC([21, 22], [], 'day', [0.5, 0.35],
      () => `${wall(PALE, 0.5)}${go(370, 900, 2.35, { n: 1, mood: 'laugh', arm: [70, 10], arm2: [-20, -20], look: [1, 0] })}${G(780, 330, phone(crooked(0, -14, 0.5) + G(0, 34, P('M0,14 C-24,-4 -16,-22 0,-8 C16,-22 24,-4 0,14Z', ink(RED, 3)))), 3.4)}`,
      () => `${wall(TAN, 0.25)}${gm(430, 780, 2.5, { n: 1, mood: 'laugh', arm: [100, -20], arm2: [-50, 40], look: [1, 0] })}${hj(830, 740, 2.1, { mood: 'laugh', hd: -6 })}${dot(690, 428, 0.1)}${table(640)}`),
    // 진짜로 누워서 먹어도 돼요? → 꼭 앉아서 꼭꼭 씹어야 해
    SC([23, 24], [18, 19], 'day', [0.5, 0.35],
      () => `${wall(TAN, 0.25)}${cap('M-40,560 H1240 V715 H-40Z', MID)}${line('M-40,560 H1240', 7)}${G(820, 600, `<g transform="rotate(-90)">${hj(0, 0, 2.3, { mood: 'laugh', eyes: 'dot', arm: [50, 0], hold: song(20, -10, 0.6, 90), arm2: [-20, 40] })}</g>`)}${N('하준', 480, 380)}`,
      () => `${wall(TAN, 0.25)}${gm(390, 720, 2.05, { n: 1, sit: 'floor', mood: 'talk', arm: [40, -50], arm2: [-46, 40], look: [1, 0] })}${hj(820, 720, 2.1, { sit: 'floor', mood: 'smile', eyes: 'happy', arm: [16, -6], hold: song(-10, -10, 0.45) })}${cap('M-40,690 H1240 V715 H-40Z', MID)}${plate(608, 650, 0.8, [[-60, -14], [10, -14], [74, -14]].map(([a, b]) => song(a, b, 0.72)).join(''))}`),
    // 아주 쉬운 일을 이르는 말 → 쉬운 일도 처음에는 다 어려웠다
    SC([25, 26], [20, 20], 'dusk', [0.5, 0.35],
      () => `${kitchen(610)}${box('M260,540 H940 V566 H260Z', PALE, 6)}${line('M300,566 V690 M900,566 V690', 18)}${gm(420, 660, 1.5, { mood: 'laugh' })}${hj(790, 660, 1.6, { mood: 'laugh' })}${box('M260,540 H940 V566 H260Z', PALE, 6)}${plate(605, 528, 0.95, [[-80, -14], [0, -14], [80, -14], [-40, -46], [40, -46]].map(([a, b], i) => (i % 2 ? crooked : song)(a, b, 0.78)).join(''))}${steam(605, 420, 0.9)}`,
      () => `${wall(PALE, 0.5)}${[[190, burst(0, 0, 1.9)], [470, burst(0, 0, 1.9, -1)], [750, crooked(0, 0, 1.9)], [1010, song(0, 0, 1.9)]].map(([x, g], i) => G(x, 470 - i * 80, box(`M-120,46 H120 V${400 + i * 80} H-120Z`, [MID, TAN, PALE, L][i], 6) + g)).join('')}${line('M170,300 C360,240 620,150 900,120 M862,96 L908,120 L874,156', 11, RED)}`),
  ];
};
