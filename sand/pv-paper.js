// 백지장도 맞들면 낫다(속담 이야기, 오늘날 교실). ko·en: 단계마다 시작하는 본문 줄 번호
// 정우 — 바짝 깎은 머리에 앞머리만 뾰족, 큰 귀, 볼에 붙인 붉은 반창고, 체크 무늬 웃옷    서준 — 껑충한 키, 가르마 머리, 동그란 안경, 목 긴 스웨터
// 선생님 — 높이 틀어 올린 머리에 연필을 꽂음, 큰 동그라미 귀고리, 긴 앞자락 옷    커다란 종이는 가장 밝은 빛으로 그림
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
    // 팔다리: [시작, 굽는 자리, 끝], n 은 옷이 덮는 정도(%)
    const tube = ([p, m, e], sw, a, b, n) => { const d = `M${p} Q${m} ${e}`, t = n / 100, mix = (u, v) => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t], q = mix(p, m), z = mix(q, mix(m, e)), l = Math.hypot(z[0] - q[0], z[1] - q[1]) || 1, nx = (-(z[1] - q[1]) / l) * (sw / 2 + 2), ny = ((z[0] - q[0]) / l) * (sw / 2 + 2), f = (v) => v.map((x) => +x.toFixed(1)); return `${line(d, sw + 9, K)}${line(d, sw, a)}${n >= 100 ? line(d, sw, b) : n ? `${P(`M${p} Q${f(q)} ${f(z)}`, `fill="none" stroke="${b}" stroke-width="${sw}"`)}${line(`M${f([z[0] + nx, z[1] + ny])} L${f([z[0] - nx, z[1] - ny])}`, 4)}` : ''}`; };
    const shoe = (x, y, q) => bare.includes(q) ? P(`M${x - q * 8},${y} v-9 q${q * 4},-7 ${q * 14},-5 q${q * 12},3 ${q * 12},14Z`, ink(cl, 4)) : P(`M${x - q * 9},${y} v-11 q${q * 4},-7 ${q * 14},-5 q${q * 15},3 ${q * 14},16Z`, ink(foot, 4));
    const shin = (q) => { const x = q * lx, s = sit === 'floor' ? `${tube([[x, -leg + 2 + dn], [q * hw * 3.4, -14], [-q * 4, -9]], lw, cl, c2, pants)}${dot(-q * 8, -9, lw * 0.6, foot === K ? K : foot, 4)}` : sit ? `${tube([[x, -leg * 0.56 - 2], [x + q * 2, -leg * 0.3], [x + q * 5, -12]], lw, cl, c2, pants)}${shoe(x + q * 5, 0, q)}${oval(x + q * 3, -leg * 0.56, lw * 0.82, lw * 0.75, pants > 20 ? c2 : cl, 4)}` : `${tube([[x, -leg - 4], [x, -leg / 2 - 7], [x, -10]], lw, cl, c2, pants)}${shoe(x, 0, q)}`; return walk ? A(s, { o: [x, -leg], r: [-15 * q, 15 * q] }) : s; };
    const lim = ([a, b], q) => { const ax = q * (w - 5), up = b < -6, y0 = sy + 12, d = [[ax, y0], [(ax + q * (up ? 18 : 26) + a) / 2, (y0 + sy + b) / 2 + (up ? 4 : 18)], [a, sy + b]]; return `${G(a, sy + b, q > 0 ? hold : hold2)}${tube(d, aw, hand, c, sleeve)}${dot(a, sy + b, aw * 0.72, hand, 4.4)}`; };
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
  // ── 인물 ──
  const crop = `${P('M-39,-6 C-44,-56 44,-56 39,-6 C36,-18 30,-24 24,-26 C8,-30 -8,-30 -24,-26 C-30,-24 -36,-18 -39,-6Z', `fill="${K}"`)}${P('M-16,-40 L-6,-66 L4,-46 L18,-62 L20,-38Z', `fill="${K}" stroke="${K}" stroke-width="4" stroke-linejoin="round"`)}`;
  const plaid = line('M-25,-88 H25 M-26,-66 H26 M-14,-104 V-50 M14,-104 V-50', 5, L);
  const band = G(28, 11, box('M-10,-4.5 H10 V4.5 H-10Z', RED, 2.6), 1, 1, -28);
  const jo = put((o) => fig({ w: 25, hw: 26, leg: 46, tor: 58, c: MID, c2: K, cl: L, sleeve: 46, foot: TAN, over: plaid, hy: -33, ...o, head: `${ears(43, 4, 13)}${line('M-46,0 q-6,4 0,9 M46,0 q6,4 0,9', 3)}${skull(39, 38, 39, 0.5)}${mug({ ...o })}${band}${crop}` }), '정우', 200);
  const sjHair = P('M-41,6 C-50,-60 46,-62 41,6 L34,0 C34,-12 28,-24 10,-30 C-2,-18 -22,-12 -34,-8 L-36,4Z', `fill="${K}"`);
  const sj = put((o) => fig({ w: 24, hw: 23, leg: 66, tor: 66, c: PALE, c2: MID, cl: L, sleeve: 84, aw: 14, lw: 15, over: `${line('M-22,-78 H22 M-22,-70 H22', 3.4)}`, hy: -36, ...o, head: `${P('M-16,30 H16 V46 H-16Z', ink(PALE, 4))}${ears(37, 6, 8)}${skull(36, 39, 41, 0.44)}${mug({ my: 22, e: 15, ...o })}${dot(-15, 2, 13, 'none', 4)}${dot(15, 2, 13, 'none', 4)}${line('M-3,1 h6 M-28,0 h-8 M28,0 h8', 4)}${sjHair}` }), '서준', 236);
  const teHair = [`${dot(0, -58, 25, K)}${line('M-40,-76 L38,-48', 7, TAN)}${P('M38,-48 l12,8 l-15,2Z', `fill="${K}"`)}${line('M-14,-70 q14,-10 28,4', 4, L)}`, P('M-40,2 C-46,-56 46,-56 40,2 C36,-14 26,-24 0,-30 C-26,-24 -36,-14 -40,2Z', `fill="${K}"`)];
  const te = put((o) => fig({ w: 29, hw: 29, leg: 84, tor: 80, c: TAN, c2: L, cl: L, sleeve: 84, pants: 1, skirt: 56, lw: 13, aw: 15, over: `${P('M-10,-162 L0,-120 L10,-162Z', ink(L, 4))}${line('M0,-120 V-80', 4)}${dot(8, -106, 3)}${dot(8, -90, 3)}`, hy: -34, ...o, head: `${teHair[0]}${skull(37, 38, 40, 0.5)}${dot(-41, 20, 8, L, 4)}${dot(41, 20, 8, L, 4)}${mug({ my: 21, ...o })}${line('M-24,-1 l-7,-3 M24,-1 l7,-3', 3)}${dot(-24, 14, 5, TAN)}${dot(24, 14, 5, TAN)}${teHair[1]}` }), '선생님', 292);
  // 다른 아이들(조금씩 다르게)
  const kid = (x, y, s, i, o = {}) => G(x, y, fig({ w: 23, hw: 26, leg: 42, tor: 54, c: [L, TAN, PALE][i % 3], c2: [K, MID, K][i % 3], cl: L, sleeve: 50, skirt: i % 2 ? 0 : 20, pants: i % 2 ? 100 : 1, hy: -32, ...o, head: `${i % 2 ? '' : P('M-46,20 C-56,-60 56,-60 46,20Z', `fill="${K}"`)}${skull(37, 36, 36, 0.6)}${mug({ mood: 'smile', ...o })}${P('M-39,-2 C-44,-54 44,-54 39,-2 C26,-20 -26,-20 -39,-2Z', `fill="${i === 3 ? MID : K}"`)}` }), s);
  // ── 물건·곳 ──
  const room = (o = 0.28, y = 600) => `${wall(TAN, o)}${floor(y, MID)}${line(`M-40,${y} H1240`, 7)}`;
  const win = (x, y, s = 1) => G(x, y, `${box('M-110,-90 H110 V90 H-110Z', L, 8)}${line('M0,-90 V90 M-110,0 H110', 5)}`, s);
  const books = (x, y, n, s = 1, seed = 0) => G(x, y, list(n, (i) => { const h = 50 + ((i * 17 + seed * 11) % 26), w = 15; return box(`M${i * 17},0 V${-h} h${w} V0Z`, [L, MID, TAN, PALE, K][(i * 3 + seed) % 5], 3.4) + line(`M${i * 17 + 4},${-h + 12} h7`, 3, (i * 3 + seed) % 5 === 4 || (i * 3 + seed) % 5 === 1 ? L : K); }), s);
  const shelf = (x, y, s = 1) => G(x, y, `${box('M-200,0 V-300 H200 V0Z', TAN, 8)}${box('M-182,-206 V-284 H182 V-206Z M-182,-110 V-188 H182 V-110Z M-182,-14 V-92 H182 V-14Z', PALE, 5)}${books(-176, -208, 13, 1, 1)}${books(-60, -112, 14, 1, 2)}${books(-176, -16, 11, 1, 4)}`, s);
  const crate = (w = 100, h = 90, full = 1) => `${full ? list(6, (i) => box(`M${-w + 12 + i * (w * 2 - 24) / 6},${-h + 10} V${-h - 18 - ((i * 13) % 20)} h${(w * 2 - 24) / 6 - 4} V${-h + 10}Z`, [L, MID, PALE, TAN, L, MID][i], 4)) : ''}${box(`M${-w},0 V${-h} H${w} V0Z`, TAN, 7)}${line(`M${-w},${-h + 20} H${w}`, 4)}${box(`M-24,${-h * 0.62} H24 V${-h * 0.4} H-24Z`, K, 1)}`;
  const book = (x, y, s = 1, r = 0, c = MID) => G(x, y, `${box('M-36,-24 H36 V24 H-36Z', c, 5)}${line('M-24,-24 V24', 4)}${line('M-10,-8 H22 M-10,6 H14', 4, c === MID || c === K ? L : K)}`, s, 1, r);
  const open = (x, y, s = 1, r = 0) => G(x, y, `${box('M0,8 C-14,-6 -40,-8 -54,0 V-44 C-40,-52 -14,-50 0,-36 C14,-50 40,-52 54,-44 V0 C40,-8 14,-6 0,8Z', L, 5)}${line('M0,-36 V8 M-42,-34 q16,-4 30,6 M-42,-20 q16,-4 30,6 M42,-34 q-16,-4 -30,6 M42,-20 q-16,-4 -30,6', 3.4)}`, s, 1, r);
  const spill = (x, y, s = 1) => G(x, y, `${book(-250, 0, 1.1, -20)}${open(-130, 20, 1.1, 8)}${book(-20, -6, 1.1, 34, L)}${book(90, 24, 1.1, -12, TAN)}${open(210, 6, 1.1, -10)}${book(310, 26, 1, 24, K)}`, s);
  const flatSheet = (x0, x1, y, h) => `${box(`M${x0},${y} L${x1},${y} L${x1 + 0},${y + h} L${x0},${y + h}Z`, L, 7)}`;
  const libDoor = (x, y, s = 1) => G(x, y, `${box('M-150,0 V-400 H150 V0Z', MID, 9)}${box('M-120,0 V-370 H120 V0Z', L, 7)}${G(0, -6, shelf(0, 0, 0.58))}${box('M-150,-404 H150 V-470 H-150Z', TAN, 7)}${G(0, -426, open(0, 0, 0.8))}`, s);
  const sweat = (x, y) => line(`M${x},${y} q-14,20 0,28 q14,-8 0,-28`, 5);
  return [
    // 책꽂이 정리하는 날 → 상자를 도서관에 → 저요!
    SC([0, 1, 2], [0, 1, 2], 'day', [0.5, 0.3],
      () => `${room()}${shelf(330, 604, 1.3)}${win(990, 220)}${kid(600, 640, 1.45, 0, { mood: 'smile', arm2: [-54, 0], hold2: book(0, -10, 0.8, 10) })}${jo(780, 650, 1.55, { mood: 'laugh', arm: [30, 34], arm2: [-30, 34], hold: G(-28, 4, book(0, 10, 1) + book(4, -34, 1, 3, L)) })}${sj(1000, 646, 1.4, { mood: 'smile', arm: [44, 30], hold: book(8, 10, 0.8, 80, TAN) })}`,
      () => `${room()}${win(190, 230)}${te(500, 730, 2.15, { n: 1, mood: 'talk', arm: [84, 44], arm2: [-50, 60] })}${box('M720,600 H1160 V640 H720Z', PALE, 7)}${line('M760,640 V715 M1120,640 V715', 18)}${G(940, 602, crate(150, 150))}`,
      () => `${room()}${kid(190, 700, 1.9, 1, { mood: 'wow', look: [1, 0] })}${kid(1010, 700, 1.9, 2, { mood: 'wow', look: [-1, 0] })}${jo(600, 700, 2.6, { n: 1, mood: 'laugh', arm: [40, -106], arm2: [-54, 30] })}${rays(706, 160, 40, 5, -150, -20, 26, RED, 8)}`),
    // 훨씬 크고 무거운 상자 → 끙차, 팔이 덜덜
    SC([3, 4], [3, 4], 'day', [0.5, 0.35],
      () => `${room(0.28, 610)}${G(780, 640, crate(210, 230))}${jo(290, 660, 1.75, { mood: 'wow', look: [1, -1], arm: [40, 6], arm2: [-40, 6] })}`,
      () => `${glow(600, 330, 330)}${floor(630, MID)}${jo(600, 690, 2.5, { n: 1, mood: 'tight', mouth: 'wail', arm: [62, 40], arm2: [-62, 40] })}${G(600, 620, crate(180, 130))}${dot(438, 536, 24, L, 7)}${dot(762, 536, 24, L, 7)}${line('M392,470 q-16,14 0,28 q14,14 0,28 M808,470 q16,14 0,28 q-14,14 0,28 M360,484 q-12,12 0,22 M840,484 q12,12 0,22', 7, RED)}${sweat(470, 190)}${sweat(740, 210)}`),
    // 같이 들어 줄까? → 혼자서도 할 수 있어
    SC([5, 6], [5, 6], 'day', [0.5, 0.35],
      () => `${room()}${sj(800, 740, 2.3, { n: 1, mood: 'talk', arm2: [-68, 24], arm: [40, 60], look: [-1, 0.4], lean: -4 })}${jo(330, 700, 1.9, { mood: 'tight', eyes: 'dot', arm: [54, 44], arm2: [-54, 44], look: [1, 0] })}${G(330, 650, crate(130, 95))}${dot(212, 600, 17, L, 6)}${dot(448, 600, 17, L, 6)}`,
      () => `${floor(630, MID)}${glow(560, 330, 330)}${jo(540, 700, 2.7, { n: 1, mood: 'talk', brow: 'mad', eyes: 'shut', hd: -8, arm: [62, 40], arm2: [-62, 40] })}${G(540, 640, crate(190, 120))}${dot(366, 560, 25, L, 7)}${dot(714, 560, 25, L, 7)}${sj(1020, 740, 2.05, { mood: 'worry', mouth: 'flat', look: [-1, 0] })}`),
    // 비틀비틀 → 와르르!
    SC([7, 8], [7, 7], 'day', [0.5, 0.35],
      () => `${room()}${G(560, 640, `${jo(0, 0, 1.9, { walk: true, mood: 'worry', mouth: 'wail', arm: [54, 26], arm2: [-54, 26] })}${G(0, -86, crate(130, 90), 1, 1, -10)}${dot(-116, -120, 17, L, 6)}${dot(116, -160, 17, L, 6)}`, 1, 1, 9)}${line('M180,640 q40,-24 80,0 q40,24 80,0 q30,-18 50,-6', 8, K, 'stroke-dasharray="3 18"')}${line('M330,240 q-26,30 0,60 M290,250 q-22,26 0,46 M800,240 q26,30 0,60', 8, MID)}`,
      () => `${room()}${jo(280, 660, 1.9, { mood: 'wow', mouth: 'yell', arm: [60, -40], arm2: [-60, -30], lean: -14 })}${G(700, 420, crate(140, 120, 0), 1, 1, 118)}${[[620, 480, -20, MID], [720, 520, 30, L], [830, 490, 70, TAN], [560, 570, 10, L], [900, 570, -30, MID]].map(([x, y, r, c]) => book(x, y, 1.1, r, c)).join('')}${open(700, 610, 1.3, 6)}${open(1010, 600, 1.2, -12)}${book(850, 640, 1.2, 14, K)}${rays(740, 540, 250, 7, -165, -15, 46, RED, 10)}`),
    // 다 쏟아져 버렸네 → 커다란 흰 종이 → 혼자 펼쳐서 들어 볼래?
    SC([9, 10, 11], [8, 8, 9], 'day', [0.5, 0.35],
      () => `${room()}${jo(600, 640, 2.4, { n: 1, sit: 'floor', mood: 'sad', eyes: 'shut', arm: [24, 58], arm2: [-24, 58] })}${spill(280, 640, 0.75)}${spill(930, 640, 0.75)}${line('M700,300 q30,-14 50,6 q18,16 44,2', 7, MID)}`,
      () => `${room(0.45)}${te(400, 730, 2.05, { mood: 'smile', arm: [104, -6], arm2: [-44, 60] })}${G(740, 330, box('M-140,-190 C-60,-206 40,-176 150,-196 C140,-80 160,60 146,190 C40,176 -60,206 -146,186 C-130,60 -152,-60 -140,-190Z', L, 7))}${dot(604, 366, 20, L, 6)}${jo(1050, 700, 1.75, { mood: 'wow', look: [-1, 0] })}`,
      () => `${room(0.45)}${te(780, 740, 2.1, { n: 1, mood: 'talk', arm2: [-104, 30], look: [-1, 0.5] })}${jo(280, 700, 2, { mood: 'wow', mouth: 'flat', look: [1, -0.5], arm: [66, 24] })}${G(490, 520, box('M-86,-110 C-30,-124 30,-100 90,-114 C82,-40 96,40 86,112 C30,102 -40,122 -88,110 C-78,40 -94,-40 -86,-110Z', L, 6))}${dot(412, 542, 17, L, 6)}${dot(570, 500, 17, L, 6)}`),
    // 축 늘어지고 펄럭펄럭 → 자꾸 접혀요
    SC([12, 13], [10, 11], 'day', [0.5, 0.35],
      () => `${room(0.45)}${jo(260, 700, 2.2, { mood: 'wow', look: [1, 0], arm: [74, 4], arm2: [-50, 40] })}${box('M408,456 C500,430 600,456 640,540 C664,592 740,604 842,596 L866,664 C770,680 660,676 596,664 C540,652 490,650 446,668 C416,610 440,540 408,456Z', L, 7)}${line('M640,540 C600,566 588,610 596,664 M480,470 C510,520 520,570 512,620', 4.4)}${dot(424, 474, 19, L, 6)}${line('M850,470 q30,20 0,44 q-26,22 6,46 M910,480 q26,18 0,36 q-22,18 4,36', 8, MID)}`,
      () => `${wall(TAN, 0.45)}${glow(600, 330, 300)}${jo(600, 720, 2.7, { n: 1, mood: 'worry', arm: [96, -70], arm2: [-96, -70] })}${box('M330,270 C380,150 470,200 520,120 C580,60 660,70 700,130 C740,200 830,150 872,270 C900,380 830,420 800,330 C780,280 720,250 700,206 C650,170 560,170 520,206 C470,260 420,280 400,340 C380,430 310,390 330,270Z', L, 7)}${line('M392,250 C420,220 470,230 500,180 M810,250 C780,220 730,226 706,176 M600,86 V160', 4.4)}${dot(346, 268, 22, L, 6)}${dot(856, 268, 22, L, 6)}`),
    // 반대쪽 끝을 잡아 볼까? → 반듯하게 쫙(이 이야기의 그림) → 하나도 안 흔들려요!
    SC([14, 15, 16], [12, 13, 14], 'day', [0.5, 0.35],
      () => `${room(0.45)}${te(600, 720, 1.95, { n: 1, mood: 'talk', arm: [90, 20], arm2: [-60, 50], look: [1, 0] })}${jo(230, 700, 1.85, { mood: 'flat', arm: [66, 30], look: [1, 0] })}${box('M342,546 C390,528 440,552 456,606 L476,684 C440,696 396,684 352,700 C338,650 358,600 342,546Z', L, 6)}${line('M400,552 C420,590 420,640 414,676', 4)}${dot(354, 560, 16, L, 6)}${sj(970, 710, 1.85, { mood: 'smile', arm2: [-64, 34], look: [-1, 0] })}`,
      () => `${wall(TAN, 0.65)}${floor(610, MID)}${jo(170, 640, 2, { mood: 'wow', mouth: 'smile', arm: [60, 26], look: [1, 0] })}${sj(1030, 660, 1.9, { mood: 'smile', arm2: [-62, 30], look: [-1, 0] })}${box('M286,440 H918 V576 H286Z', L, 8)}${rays(600, 440, 60, 9, -172, -8, 60, RED, 9)}${dot(292, 480, 18, L, 6)}${dot(912, 470, 17, L, 6)}`,
      () => `${wall(TAN, 0.65)}${sj(780, 760, 2.7, { n: 1, mood: 'laugh', arm2: [-54, 30], arm: [60, 0] })}${box('M-40,500 H650 V715 H-40Z', L, 8)}${dot(640, 490, 26, L, 7)}`),
    // 백지장도 맞들면 → 무거운 상자는 어떨까?
    SC([17, 18], [15, 15], 'day', [0.5, 0.35],
      () => `${wall(TAN, 0.45)}${te(600, 770, 2.5, { n: 1, mood: 'smile', mouth: 'open', arm: [75, 80], arm2: [-75, 80] })}${G(600, 560, box('M-190,-60 H190 V60 H-190Z', L, 7), 1)}${dot(412, 560, 24, L, 6)}${dot(788, 560, 24, L, 6)}`,
      () => `${floor(620, MID)}${te(280, 730, 2.05, { n: 1, mood: 'talk', arm: [80, 0], look: [1, 0] })}${think(850, 280, 225, `${line('M-190,120 H190', 8)}${jo(-120, 120, 0.95, { mood: 'smile', arm: [40, 40] })}${sj(122, 120, 0.85, { mood: 'smile', arm2: [-40, 40] })}${G(0, 78, crate(70, 62))}`, [450, 260])}`),
    // 고집부려서 미안해 → 하나, 둘, 셋에 들자!
    SC([19, 20], [16, 17], 'day', [0.5, 0.35],
      () => `${room()}${jo(450, 700, 2.4, { n: 1, mood: 'worry', arm: [66, 10], arm2: [-10, 34], look: [1, -0.5], lean: 5 })}${sj(830, 740, 2.15, { mood: 'smile', look: [-1, 0.4] })}`,
      () => `${room()}${jo(330, 690, 2.1, { mood: 'tight', eyes: 'dot', mouth: 'smile', arm: [64, 52], look: [1, 0] })}${sj(870, 720, 2.05, { n: 1, mood: 'laugh', arm2: [-68, 60], arm: [44, -30], look: [-1, 0] })}${G(600, 640, crate(150, 130))}${dot(452, 590, 20, L, 6)}${dot(748, 590, 20, L, 6)}${[520, 600, 680].map((x) => dot(x, 420, 13, RED, 5)).join('')}`),
    // 책을 다시 담고 함께 듦 → 금세 도서관에
    SC([21, 22], [18, 18], 'day', [0.5, 0.35],
      () => `${room()}${G(600, 650, crate(170, 150))}${jo(270, 680, 1.95, { mood: 'smile', arm: [74, 14], hold: book(16, -16, 1, 12), look: [1, 0.5] })}${sj(930, 700, 1.8, { mood: 'smile', arm2: [-74, 14], hold2: open(-16, 0, 0.8), look: [-1, 0.5] })}${book(560, 420, 1.1, -14, TAN)}${line('M560,460 V490', 7, MID)}`,
      () => `${room(0.4)}${line('M-40,600 H1240', 7)}${libDoor(960, 604, 1.05)}${jo(250, 650, 1.6, { walk: true, mood: 'laugh', arm: [56, 26] })}${sj(640, 656, 1.5, { walk: true, mood: 'laugh', arm2: [-56, 36] })}${G(446, 580, crate(108, 90))}${dot(340, 540, 16, L, 5)}${dot(552, 548, 16, L, 5)}${line('M60,360 h90 M40,420 h110 M70,480 h70', 8, MID)}`),
    // 훨씬 가벼웠어! → 그때는 내가 먼저
    SC([23, 24], [19, 19], 'day', [0.5, 0.35],
      () => `${wall(TAN, 0.25)}${G(980, 640, crate(140, 120))}${floor(636, MID)}${jo(520, 720, 2.6, { n: 1, mood: 'laugh', arm: [60, -50], arm2: [-60, -50] })}`,
      () => `${glow(600, 330, 330)}${floor(636, MID)}${jo(420, 700, 2.25, { n: 1, mood: 'laugh', arm: [70, -30] })}${sj(780, 720, 2.1, { n: 1, mood: 'laugh', arm2: [-78, -14], arm: [40, 60] })}${rays(596, 330, 40, 8, 0, 315, 26, RED, 8)}`),
    // 속담 → 흰 종이 한 장도 함께 → 도와 달라고 말해도 괜찮아요
    SC([25, 26, 27], [20, 21, 22], 'day', [0.5, 0.4],
      () => `${wall(TAN, 0.65)}${[[-1, MID], [1, PALE]].map(([q, c]) => `<g transform="translate(600,0) scale(${q},1)">${line('M620,470 C520,400 430,360 350,340', 108)}${line('M620,470 C520,400 430,360 350,340', 96, c)}${line('M392,362 L330,326', 84)}${line('M392,362 L330,326', 72, L)}</g>`).join('')}${box('M270,210 H930 V470 H270Z', L, 9)}${[-1, 1].map((q) => `<g transform="translate(600,0) scale(${q},1)">${line('M340,318 C310,296 290,290 262,296', 46)}${line('M340,318 C310,296 290,290 262,296', 34, L)}</g>`).join('')}`,
      () => `${floor(600, MID)}${G(300, 604, `${jo(0, 0, 1.4, { mood: 'sad', arm: [44, 34], arm2: [-44, 34] })}${G(0, -26, crate(100, 80))}`)}${P('M520,330 h80 v-26 l54,44 l-54,44 v-26 h-80Z', `fill="${RED}"`)}${jo(780, 610, 1.4, { mood: 'laugh', arm: [50, 20] })}${sj(1070, 612, 1.3, { mood: 'laugh', arm2: [-50, 30] })}${G(930, 530, crate(84, 74))}`,
      () => `${room()}${win(600, 200)}${kid(210, 660, 1.75, 0, { mood: 'laugh', arm: [70, 30] })}${jo(420, 660, 1.75, { mood: 'laugh', arm: [62, 26] })}${sj(790, 670, 1.65, { mood: 'laugh', arm2: [-62, 30] })}${kid(990, 660, 1.75, 1, { mood: 'laugh', arm2: [-70, 30] })}${box('M120,500 H1080 V548 H120Z', PALE, 7)}${line('M160,548 V640 M1040,548 V640', 18)}${[300, 510, 700, 900].map((x) => dot(x, 504, 16, L, 6)).join('')}`),
  ];
};
