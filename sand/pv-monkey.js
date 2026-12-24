// 나무에서 떨어진 원숭이(속담 이야기, 큰 숲). ko·en: 단계마다 시작하는 본문 줄 번호
// 원숭이 — 팔다리가 길쭉하고 우쭐하게 붉은 두건을 두름, 하트 모양 얼굴, 늘 갈고리처럼 말린 꼬리    아기원숭이 — 머리통과 귀가 큼, 정수리 털 한 가닥, 쪽쪽이처럼 동그란 입
// 앵무새 — 머리 깃이 부채처럼 서고 부리가 굽음, 꼬리가 긴 걱정쟁이    코끼리 아저씨 — 화면을 채우는 큰 몸, 부채만 한 귀, 주름진 긴 코, 눈가의 속눈썹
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
  const heart = P('M0,-14 C-10,-32 -36,-24 -32,0 C-34,8 -30,14 -26,18 C-24,34 -10,38 0,38 C10,38 24,34 26,18 C30,14 34,8 32,0 C36,-24 10,-32 0,-14Z', ink(L, 4));
  const mkHead = (o) => `${dot(-42, 2, 14, MID, 5)}${dot(42, 2, 14, MID, 5)}${dot(-42, 2, 7, L)}${dot(42, 2, 7, L)}${skull(40, 40, 38, 0.6, MID)}${heart}${mug({ my: 25, ...o })}${dot(-4, 13, 2.6)}${dot(4, 13, 2.6)}${P('M-42,-10 C-40,-52 40,-52 42,-10 C20,-24 -20,-24 -42,-10Z', ink(RED, 4))}${P('M38,-20 L66,-34 L62,-16 L70,-2 L42,-10Z', ink(RED, 4))}${o.mud ? mudSpots : ''}`;
  const mudSpots = [[-26, -30, 9], [22, -34, 7], [30, 12, 6], [-30, 20, 7], [-4, -36, 6]].map(([x, y, r]) => dot(x, y, r)).join('');
  const mkTail = line('M8,-6 C60,14 92,-20 74,-52 C60,-72 38,-54 52,-40', 17) + line('M8,-6 C60,14 92,-20 74,-52 C60,-72 38,-54 52,-40', 8, MID);
  const monkey = put((o) => fig({ egg: true, w: 23, hw: 24, leg: 48, tor: 60, c: MID, cl: MID, c2: MID, hand: L, sleeve: 90, foot: L, aw: 12, lw: 13, belly: oval(0, -66, 13, 25, PALE, 0.1) + (o.mud ? [[-12, -84, 9], [10, -60, 11], [-8, -52, 8]].map(([x, y, r]) => dot(x, y, r)).join('') : ''), tail: mkTail, hy: -30, arm: [44, 62], arm2: [-44, 62], ...o, head: mkHead(o) }), '원숭이', 196);
  const baHead = (o) => `${dot(-48, 4, 19, TAN, 5)}${dot(48, 4, 19, TAN, 5)}${dot(-48, 4, 10, L)}${dot(48, 4, 10, L)}${skull(43, 41, 38, 0.66, TAN)}${heart}${mug({ my: 24, er: 6.4, e: 15, ey: 0, ...o })}${dot(-3, 12, 2.2)}${dot(3, 12, 2.2)}${line('M0,-40 q-2,-20 12,-24 q8,2 4,10', 7)}`;
  const baby = put((o) => fig({ egg: true, w: 18, hw: 21, leg: 24, tor: 38, c: TAN, cl: TAN, c2: TAN, hand: L, sleeve: 88, foot: L, aw: 10, lw: 11, belly: oval(0, -40, 11, 17, L, 0.1), tail: line('M8,-6 C44,8 62,-16 50,-38 C40,-48 28,-38 36,-30', 14) + line('M8,-6 C44,8 62,-16 50,-38 C40,-48 28,-38 36,-30', 6, TAN), hy: -28, arm: [32, 34], arm2: [-32, 34], ...o, head: baHead(o) }), '아기원숭이', 148);
  // 앵무새(가지에 앉음). fly 날개 폄
  const par = (x, y, s = 1, o = {}, f = 1) => `${G(x, y, `${P('M-16,-14 L-30,96 L-10,84 L0,104 L10,84 L30,96 L16,-14Z', ink(MID, 5))}${line('M-8,0 L-14,78 M8,0 L14,78', 3.6, L)}${o.fly ? A(P('M-28,-76 C-80,-130 -128,-104 -130,-74 C-104,-74 -92,-46 -26,-44Z M28,-76 C80,-130 128,-104 130,-74 C104,-74 92,-46 26,-44Z', ink(TAN, 5)), { s: [1, 0.86], o: [0, -60] }) : ''}${P('M-36,-60 C-36,-100 36,-100 36,-60 C38,-20 20,0 0,0 C-20,0 -38,-20 -36,-60Z', ink(TAN, 5))}${oval(0, -34, 20, 26, L, 0.1)}${o.fly ? '' : P('M-34,-66 C-54,-44 -46,-12 -26,-6 C-22,-28 -24,-52 -34,-66Z M34,-66 C54,-44 46,-12 26,-6 C22,-28 24,-52 34,-66Z', ink(MID, 5))}${[-34, -12, 12, 34].map((r) => G(0, -124, P('M-9,6 C-14,-18 -4,-40 0,-44 C4,-40 14,-18 9,6Z', ink(MID, 4)), 1, 1, r)).join('')}${dot(0, -100, 36, TAN, 5)}${[-1, 1].map((q) => dot(q * 17, -102, 14, L, 3)).join('')}${G(0, -102, mug({ e: 17, er: 5.4, ...o, brow: 'none', mouth: 'none' }))}${o.mood === 'worry' || o.mood === 'sad' ? line('M-28,-116 L-10,-124 M28,-116 L10,-124', 4.6) : o.mood === 'mad' ? line('M-28,-124 L-10,-114 M28,-124 L10,-114', 4.6) : ''}${o.op ? P('M-12,-94 C-10,-104 10,-104 12,-94 C10,-82 4,-78 0,-72 C-4,-78 -10,-82 -12,-94Z M-7,-72 q7,8 14,0 l-3,12 h-8Z', `fill="${K}"`) : P('M-12,-94 C-10,-104 10,-104 12,-94 C12,-80 4,-74 0,-64 C-4,-74 -12,-80 -12,-94Z', `fill="${K}"`)}${line('M-10,2 v10 M10,2 v10', 7)}`, s, f)}${o.n ? N('앵무새', x, Math.max(56, Math.round(y - s * 170 - 10))) : ''}`;
  // 코끼리: 앞모습 큰 몸. trunk 코 길(머리 가운데에서)
  const eHead = (o) => `${P('M-44,-34 C-110,-74 -156,-24 -140,32 C-124,72 -76,66 -48,30Z M44,-34 C110,-74 156,-24 140,32 C124,72 76,66 48,30Z', ink(MID, 6))}${P('M-60,-20 C-96,-42 -122,-14 -114,20 C-104,44 -78,40 -60,20Z M60,-20 C96,-42 122,-14 114,20 C104,44 78,40 60,20Z', `fill="${TAN}"`)}${P('M-56,0 C-58,-66 58,-66 56,0 C56,34 36,54 0,54 C-36,54 -56,34 -56,0Z', ink(MID, 6))}${mug({ e: 30, ey: -4, my: 36, er: 6, ...o, mouth: 'none' })}${line('M-38,-6 l-10,-5 M38,-6 l10,-5', 4)}${P('M-34,34 q-6,26 -22,30 q-6,-18 4,-38Z M34,34 q6,26 22,30 q6,-18 -4,-38Z', ink(L, 4))}${line(o.trunk || 'M0,14 C-4,60 4,100 -8,132 C-16,152 -40,150 -44,132', 42)}${line(o.trunk || 'M0,14 C-4,60 4,100 -8,132 C-16,152 -40,150 -44,132', 30, MID)}${line(o.fold || 'M-13,40 q13,8 26,0 M-13,60 q13,8 26,0 M-13,80 q13,8 26,0', 4)}`;
  const ele = put((o) => fig({ egg: true, w: 74, hw: 72, leg: 60, tor: 120, c: MID, cl: MID, c2: MID, hand: MID, sleeve: 0, foot: TAN, aw: 30, lw: 44, belly: oval(0, -100, 48, 52, TAN, 0.1), hy: -8, arm: [94, 100], arm2: [-94, 100], ...o, head: eHead(o) }), '코끼리', 250);
  // ── 숲 ──
  const leaf = (x, y, s = 1, r = 0, c = TAN) => G(x, y, P('M-46,0 C-24,-34 30,-32 56,0 C30,32 -24,34 -46,0Z', ink(c, 5)) + line('M-46,0 H40', 4), s, 1, r);
  const trunk = (x, w = 70, c = MID) => `${box(`M${x - w},-20 C${x - w * 0.6},200 ${x - w * 0.8},420 ${x - w * 1.5},620 H${x + w * 1.5} C${x + w * 0.8},420 ${x + w * 0.6},200 ${x + w},-20Z`, c, 6)}${line(`M${x - w * 0.3},60 q-10,50 0,100 M${x + w * 0.3},180 q12,50 -2,110 M${x - w * 0.4},330 q-6,50 4,90`, 5)}`;
  const vine = (x, h, c = K) => line(`M${x},-20 q18,${h * 0.3} 0,${h * 0.6} q-14,${h * 0.2} 4,${h * 0.4}`, 7, c);
  const canopy = () => [[60, 10, 1.5, 20], [190, 26, 1.6, -14], [330, 4, 1.5, 24], [470, 20, 1.6, -10], [640, 0, 1.5, 12], [790, 24, 1.6, -18], [930, 6, 1.5, 18], [1070, 26, 1.6, -12], [1190, 6, 1.5, 22]].map(([x, y, s, r], i) => leaf(x, y, s, r, i % 2 ? MID : TAN)).join('');
  const fernG = (x, y, s = 1, c = K) => G(x, y, [-70, -40, -12, 16, 44, 70].map((r) => `<g transform="rotate(${r})">${P('M-7,0 C-16,-50 -8,-90 0,-106 C8,-90 16,-50 7,0Z', ink(c, 3))}</g>`).join(''), s);
  const ground = (y = 600) => P(`M-40,${y} C220,${y - 14} 460,${y + 8} 680,${y - 2} C900,${y - 10} 1080,${y + 6} 1240,${y - 6} V715 H-40Z`, `fill="${K}"`);
  const branch = (d, w = 26) => line(d, w + 8) + line(d, w - 4, MID);
  const drip = (x, y, s = 1) => G(x, y, P('M0,-16 C10,-2 10,12 0,12 C-10,12 -10,-2 0,-16Z', ink(L, 4)), s);
  const swirl = (x, y, r) => line(`M${x + r},${y} A${r},${r} 0 1 1 ${x},${y - r} M${x + r * 1.3},${y + r * 0.3} A${r * 1.3},${r * 1.3} 0 0 1 ${x - r * 0.3},${y + r * 1.26}`, 8, K, 'stroke-dasharray="30 16"');
  const mudp = (x, y, w = 260) => `${oval(x, y, w, w * 0.2, MID, 7)}${oval(x - w * 0.1, y - 4, w * 0.6, w * 0.09, TAN, 0.1)}`;
  const forest = (g = '') => `${dim(trunk(180, 50) + trunk(1040, 60) + trunk(640, 34), 0.3)}${canopy()}${g}`;
  return [
    // 큰 숲의 나무 잘 타는 원숭이 → 이 나무에서 저 나무로 휙휙
    SC([0, 1], [0, 0], 'day', [0.5, 0.35],
      () => `${dim(trunk(620, 40), 0.35)}${trunk(960, 90)}${trunk(160, 60)}${canopy()}${ground()}${fernG(480, 612, 1)}${fernG(340, 616, 0.7)}${branch('M960,440 C900,420 820,412 730,420', 30)}${G(850, 408, monkey(0, 0, 1.6, { mood: 'laugh', arm: [36, -20], arm2: [-60, -44] }))}`,
      () => `${trunk(60, 60)}${trunk(1150, 60)}${canopy()}${vine(330, 260)}${vine(880, 230)}${ground(610)}${line('M210,300 C360,480 560,480 660,330', 7, MID, 'stroke-dasharray="4 20"')}${G(700, 470, monkey(0, 0, 1.65, { mood: 'laugh', walk: true, arm: [86, -60], arm2: [-84, -30] }), 1, 1, 18)}${line('M430,250 h90 M400,300 h100', 8, MID)}`),
    // 형, 정말 멋져! → 한 번도 떨어진 적 없지!
    SC([2, 3], [1, 2], 'day', [0.5, 0.35],
      () => `${forest(vine(860, 110))}${ground(620)}${baby(380, 700, 2.7, { n: 1, mood: 'laugh', eyes: 'wide', arm: [44, -30], arm2: [-44, -30], look: [1, -1] })}${G(850, 420, monkey(0, 0, 1.4, { mood: 'laugh', arm: [10, -108], arm2: [-46, 20] }))}`,
      () => `${glow(600, 330, 330)}${branch('M-40,600 C300,570 860,590 1240,560', 40)}${monkey(600, 590, 2.6, { n: 1, mood: 'laugh', brow: 'up', hd: -8, arm: [16, 24], arm2: [-60, 40] })}${rays(600, 280, 300, 7, -165, -15, 36, RED, 9)}`),
    // 비가 와서 미끄러워, 조심해 → 눈 감고도 탈 수 있다고
    SC([4, 5], [3, 4], 'day', [0.5, 0.35],
      () => `${canopy()}${branch('M-40,470 C240,440 640,450 1240,520', 34)}${[[150, 500], [300, 510], [620, 500], [760, 516], [980, 540]].map(([x, y]) => A(drip(x, y, 1.3), { t: [[0, 0], [0, 16]] })).join('')}${leaf(1040, 440, 1.2, -30)}${par(420, 446, 1.95, { n: 1, op: true, mood: 'worry', look: [1, 0] })}${monkey(830, 482, 1.5, { mood: 'smile', eyes: 'half', arm: [20, 30], arm2: [-20, 30] })}`,
      () => `${glow(560, 330, 330)}${monkey(540, 720, 2.9, { n: 1, mood: 'sleep', brow: 'up', mouth: 'open', arm: [66, 6], arm2: [-66, 6], hd: 6 })}${par(1010, 480, 1.35, { mood: 'worry', look: [-1, 0] })}${branch('M900,490 H1240', 26)}`),
    // 한 손으로 매달려 빙글빙글 → 눈 감고 건너뛸게!
    SC([6, 7], [5, 6], 'day', [0.5, 0.35],
      () => `${canopy()}${branch('M-40,130 C300,110 800,120 1240,140', 34)}${swirl(600, 330, 230)}${G(600, 128, `<g transform="translate(-24,0)">${monkey(0, 370, 1.7, { mood: 'laugh', arm: [14, -106], arm2: [-60, 0] })}</g>`, 1, 1, 24)}${ground(650)}`,
      () => `${trunk(80, 70)}${canopy()}${ground(605)}${branch('M80,520 C260,500 380,500 470,520', 34)}${branch('M1240,470 C1080,440 930,450 800,470', 34)}${[[840, 500], [960, 490], [1080, 496]].map(([x, y]) => drip(x, y, 1.2)).join('')}${monkey(420, 504, 2, { n: 1, mood: 'sleep', brow: 'up', mouth: 'laugh', arm: [70, -30], arm2: [-60, -30], lean: 8 })}${line('M540,300 C630,220 740,260 800,400', 8, RED, 'stroke-dasharray="4 20"')}`),
    // 주르륵! → 진흙 웅덩이에 철퍼덕
    SC([8, 9], [7, 8], 'day', [0.5, 0.35],
      () => `${canopy()}${branch('M1240,240 C1000,250 760,300 520,350', 40)}${G(560, 560, monkey(0, 0, 2.1, { mood: 'wow', mouth: 'yell', arm: [70, -70], arm2: [-74, -60] }), 1, 1, -28)}${[[620, 410], [700, 420], [820, 370]].map(([x, y]) => drip(x, y, 1.6)).join('')}${line('M650,250 l-60,30 M740,220 l-60,30 M560,230 l-40,20', 9, RED)}`,
      () => `${forest()}${ground(600)}${mudp(600, 616, 330)}${G(600, 600, monkey(0, 0, 2.1, { mud: true, sit: 'floor', mood: 'cry', arm: [66, 20], arm2: [-66, 20] }))}${oval(600, 640, 250, 30, MID, 6)}${[[-1, 1], [1, 1]].map(([q]) => `<g transform="translate(600,0) scale(${q},1)">${P('M160,606 C190,570 196,520 214,476 C222,452 254,458 250,484 C246,516 252,530 262,534 C274,524 278,506 288,496 C304,484 324,498 316,518 C304,550 290,580 288,606Z', ink(MID, 6))}${[[330, 390, 16], [370, 460, 12], [250, 380, 11], [390, 350, 9]].map(([x, y, r]) => dot(x, y, r, MID, 5)).join('')}</g>`).join('')}${rays(600, 400, 290, 4, -140, -40, 40, RED, 10)}`),
    // 형! 괜찮아? → 엉덩이가 얼얼해, 진흙투성이
    SC([10, 11], [9, 10], 'day', [0.5, 0.35],
      () => `${forest()}${ground(610)}${mudp(860, 620, 220)}${monkey(860, 640, 1.6, { mud: true, sit: 'floor', mood: 'cry' })}${baby(360, 680, 2.4, { n: 1, walk: true, mood: 'worry', mouth: 'wail', lean: 8, arm: [54, 0], arm2: [-40, 0], look: [1, 0] })}`,
      () => `${glow(600, 330, 330)}${monkey(600, 740, 2.9, { n: 1, mud: true, mood: 'cry', arm: [-6, 78], arm2: [-52, 80], hd: 8 })}${[[470, 640], [740, 600], [700, 500]].map(([x, y]) => A(drip(x, y, 1.3).replaceAll(L, MID), { t: [[0, 0], [0, 16]] })).join('')}${line('M470,560 l-40,-16 M470,600 l-46,6', 9, RED)}`),
    // 다친 데는 없니? → 창피해 → 덤불 뒤에 숨으려 함
    SC([12, 13, 14], [11, 11, 12], 'day', [0.5, 0.35],
      () => `${canopy()}${ground(620)}${branch('M-40,440 C120,420 300,430 480,450', 28)}${par(330, 424, 1.8, { n: 1, op: true, mood: 'worry', look: [1, 1] })}${monkey(820, 680, 2, { mud: true, mood: 'sad', look: [-1, -1], arm: [10, 60] })}`,
      () => `${glow(600, 330, 330)}${monkey(600, 760, 3, { n: 1, mud: true, mood: 'sad', eyes: 'shut', arm: [30, 0], arm2: [-30, 0], hd: 6 })}`,
      () => `${forest()}${ground(610)}${monkey(560, 640, 1.9, { n: 1, mud: true, mood: 'sad', eyes: 'shut', hd: 14, lean: 14, walk: true, arm: [20, 66], arm2: [-14, 68] })}${[[640, 560, 80], [760, 510, 100], [890, 540, 96], [1000, 580, 76], [820, 600, 100]].map(([x, y, r]) => dot(x, y, r, MID, 6)).join('')}${[[640, 560, 74], [760, 510, 94], [890, 540, 90], [1000, 580, 70], [820, 600, 98]].map(([x, y, r]) => dot(x, y, r, MID)).join('')}${line('M700,500 q14,-20 30,-6 M830,520 q14,-20 30,-6 M930,560 q14,-20 30,-6 M760,580 q14,-20 30,-6', 6, L)}${ground(650)}`),
    // 쿵쿵 코끼리 아저씨 → 이리 오너라 → 촤아! 씻어 줌(이 이야기의 그림)
    SC([15, 16, 17], [12, 13, 14], 'day', [0.5, 0.35],
      () => `${forest()}${ground(600)}${ele(720, 640, 2, { walk: true, mood: 'smile' })}${line('M520,650 l-40,14 M530,620 l-44,-6 M940,650 l40,14 M930,620 l44,-6', 10, RED)}${monkey(200, 640, 1.05, { mud: true, mood: 'wow', look: [1, -1] })}`,
      () => `${ele(620, 850, 2.9, { n: 1, mood: 'kind', trunk: 'M0,14 C-4,60 20,90 70,92 C104,92 116,70 104,54', fold: 'M-14,38 q14,8 27,0 M-6,62 q14,4 24,-8 M20,80 q10,-4 12,-18' })}${monkey(180, 660, 1.35, { mud: true, mood: 'sad', look: [1, -1] })}`,
      () => `${forest()}${ground(610)}${ele(860, 640, 1.75, { mood: 'laugh', trunk: 'M0,14 C-10,60 -60,70 -96,40 C-120,14 -140,-10 -168,-16', fold: 'M-14,38 q13,8 26,2 M-34,68 q2,-14 12,-22 M-74,64 q-4,-14 4,-24' })}${line('M566,300 C480,220 380,220 330,330 M566,310 C470,270 400,300 380,390 M560,318 C500,330 450,360 440,440 M566,292 C480,170 320,170 270,330', 13, L)}${line('M566,300 C480,220 380,220 330,330 M566,310 C470,270 400,300 380,390 M560,318 C500,330 450,360 440,440 M566,292 C480,170 320,170 270,330', 6, K, 'stroke-dasharray="34 20"')}${monkey(340, 650, 1.65, { mood: 'laugh', arm: [50, -40], arm2: [-54, -40] })}${[[250, 370], [440, 480], [210, 470], [480, 560], [180, 560], [300, 300]].map(([x, y]) => A(drip(x, y, 1.4), { t: [[0, 0], [0, 18]] })).join('')}${oval(340, 660, 190, 20, PALE, 5)}`),
    // 떨어질 때가 있는 법 → 저처럼 잘 타는 원숭이도요?
    SC([18, 19], [15, 16], 'day', [0.5, 0.35],
      () => `${floor(630)}${ele(330, 700, 2.1, { n: 1, mood: 'kind', look: [1, 0] })}${think(945, 280, 200, `${branch('M-170,-110 H60', 16)}${G(20, 90, monkey(0, 0, 0.95, { mood: 'wow', arm: [44, -60], arm2: [-44, -60] }), 1, 1, 24)}${line('M-60,-70 v40 M90,-80 v50 M-90,-60 v30', 6, MID)}`, [636, 330])}`,
      () => `${glow(520, 330, 330)}${ground(600)}${monkey(480, 740, 2.8, { n: 1, mood: 'wow', mouth: 'open', arm: [10, 34], arm2: [-54, 50], look: [1, -1] })}${G(1060, 640, ele(0, 0, 2.1, { mood: 'smile', look: [-1, 0.5] }))}`),
    // 방심하면 실수하지 → 너무 부끄러워하지 마라 → 조심조심 탈게요
    SC([20, 21, 22], [17, 17, 18], 'day', [0.5, 0.35],
      () => `${glow(600, 330, 340)}${ele(600, 900, 3, { n: 1, mood: 'smile', look: [0, 1] })}`,
      () => `${forest()}${ground(620)}${ele(760, 680, 2, { n: 1, mood: 'kind', trunk: 'M0,14 C-10,56 -50,80 -100,60 C-130,50 -160,40 -180,60', fold: 'M-14,38 q13,8 26,2 M-34,74 q-2,-14 10,-24 M-76,78 q0,-14 6,-24' })}${monkey(400, 680, 1.8, { mood: 'smile', brow: 'sad', look: [1, 0] })}`,
      () => `${glow(600, 330, 330)}${monkey(600, 740, 2.8, { n: 1, mood: 'smile', mouth: 'open', arm: [12, 40], arm2: [-12, 40] })}`),
    // 다음 날, 나무 타는 법 → 꼭 잡고 살펴봐 → 한 발씩!
    SC([23, 24, 25], [19, 19, 20], 'dawn', [0.5, 0.35],
      () => `${trunk(720, 100)}${canopy()}${ground()}${monkey(560, 420, 1.5, { mood: 'smile', arm: [72, -4], arm2: [-50, 40], look: [-1, 1] })}${box('M520,430 q60,-20 130,-6 v18 q-70,-12 -130,8Z', MID, 5)}${baby(360, 640, 1.8, { mood: 'laugh', look: [1, -1], arm: [40, -20] })}`,
      () => `${branch('M-40,520 C300,490 760,500 1240,470', 64)}${[[260, 560], [900, 548]].map(([x, y]) => drip(x, y, 1.5)).join('')}${leaf(1080, 420, 1.3, -30)}${monkey(480, 700, 2.4, { n: 1, mood: 'talk', arm: [70, 14], arm2: [-60, 18], look: [1, 0.6] })}${branch('M-40,520 C300,490 760,500 1240,470', 64)}${dot(312, 488, 27, L, 7)}${dot(648, 480, 27, L, 7)}${baby(900, 480, 1.8, { mood: 'wow', look: [-1, 1], arm2: [-36, 40] })}`,
      () => `${trunk(640, 120)}${canopy()}${ground(606)}${[[540, 560], [740, 470], [540, 380], [740, 290]].map(([x, y], i) => G(x, y, box('M-60,0 C-40,-18 40,-18 60,0 L50,20 H-50Z', TAN, 6))).join('')}${baby(640, 560, 1.9, { n: 1, mood: 'laugh', arm: [48, -46], arm2: [-48, 6], look: [0, -1] })}${monkey(980, 620, 1.7, { mood: 'laugh', arm: [40, 30], arm2: [-58, 0] })}`),
    // 원숭이도 떨어진다 → 잘하는 사람도 실수 → 남의 실수도 너그럽게
    SC([26, 27, 28], [21, 21, 22], 'day', [0.5, 0.4],
      () => `${trunk(250, 80)}${canopy()}${branch('M250,250 C420,220 600,230 760,250', 30)}${ground()}${G(840, 470, monkey(0, 0, 1.5, { mood: 'wow', arm: [62, -60], arm2: [-62, -60] }), 1, 1, 30)}${line('M770,190 v70 M840,160 v70 M920,200 v60', 8, MID)}${G(840, 610, P('M-190,14 C-160,-50 -80,-40 -60,-56 C-10,-76 40,-66 70,-50 C130,-50 180,-20 190,14Z', ink(TAN, 6)) + line('M-120,-14 l40,-14 M-30,-30 l40,8 M60,-24 l44,10', 5))}`,
      () => `${floor(600, K)}${P('M860,600 V360 H1200 V600Z', ink(PALE, 6))}${G(300, 600, fig({ w: 27, hw: 25, leg: 70, tor: 68, c: L, c2: K, cl: L, sleeve: 90, arm: [66, 0], hold: line('M0,0 L30,-26', 6), arm2: [-60, 6], hd: 8, over: P('M-17,-92 H17 L22,-36 H-22Z', ink(TAN, 4)), hy: -34, head: `${skull(38, 38, 38, 0.55)}${mug({ mood: 'wow' })}${P('M-26,-30 C-54,-44 -38,-78 -20,-70 C-14,-92 14,-92 20,-70 C38,-78 54,-44 26,-30Z', ink(L, 5))}${P('M-28,-36 H28 V-20 H-28Z', ink(L, 5))}` }), 1.6)}${G(520, 470, `${box('M-60,10 C-60,46 60,46 60,10Z', MID, 6)}${P('M-46,-30 C-30,-70 40,-66 50,-26 C30,-14 -20,-10 -46,-30Z', ink(PALE, 5))}`, 1, 1, 24)}${[[600, 560], [470, 580], [640, 420]].map(([x, y]) => dot(x, y, 12, PALE, 5)).join('')}${G(1030, 356, box('M-90,0 C-80,-14 80,-14 90,0 L70,12 H-70Z', L, 5) + box('M-56,-10 V-66 H56 V-10Z', TAN, 5) + line('M-56,-40 q14,14 28,0 q14,14 28,0 q14,14 28,0 q14,14 28,0', 5))}`,
      () => `${forest()}${ground(610)}${baby(500, 650, 1.9, { sit: 'floor', mood: 'sad', eyes: 'dot', brow: 'sad', mouth: 'smile', arm: [40, -10], look: [1, -1] })}${monkey(720, 660, 1.9, { mood: 'kind', arm2: [-66, 20], lean: -8 })}${par(1000, 420, 1.3, { mood: 'laugh' })}${branch('M880,432 H1240', 24)}${mudp(500, 664, 130)}`),
  ];
};
