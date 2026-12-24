// 낮말은 새가 듣고 밤말은 쥐가 듣는다(속담 이야기). ko·en: 단계마다 시작하는 본문 줄 번호
// 너구리 — 눈가가 짙은 얼룩, 머리에 풀잎 하나, 배가 볼록한 수다쟁이    오소리 — 흰 얼굴에 짙은 두 줄, 넓은 어깨, 짙은 몸
// 참새 — 볼에 동그란 점, 조그만 부리    생쥐 — 귀가 얼굴보다 크고 몸이 콩알만 함, 붉은 목도리    부엉이 할아버지 — 큰 몸, 뻗친 흰 눈썹, 가슴의 물결 깃, 굽은 지팡이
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
  const rcHead = (o) => `${dot(-30, -32, 13, MID, 5)}${dot(30, -32, 13, MID, 5)}${P('M-44,4 C-46,-46 46,-46 44,4 C44,30 22,38 0,38 C-22,38 -44,30 -44,4Z', ink(TAN))}${P('M-36,-2 C-34,-16 -8,-16 -6,0 C-8,18 -28,26 -38,18Z M36,-2 C34,-16 8,-16 6,0 C8,18 28,26 38,18Z', `fill="${K}"`)}${P('M-13,8 C-10,0 10,0 13,8 C18,26 8,36 0,36 C-8,36 -18,26 -13,8Z', `fill="${L}"`)}${[-1, 1].map((q) => dot(q * 18, 2, 9, L)).join('')}${mug({ e: 18, my: 25, ms: 0.7, er: 5, ...o, brow: 'none' })}${{ sad: line('M-32,-18 L-12,-26 M32,-18 L12,-26', 5), up: line('M-30,-24 q8,-8 18,-2 M30,-24 q-8,-8 -18,-2', 5) }[o.br] || ''}${P('M-7,8 h14 l-7,8Z', `fill="${K}"`)}${line('M0,-40 q0,-10 -4,-14', 4)}${P('M-4,-50 C-34,-58 -34,-84 -10,-84 C2,-76 6,-62 -4,-50Z M-2,-50 C24,-50 34,-66 24,-80 C6,-80 -4,-66 -2,-50Z', ink(PALE, 4))}`;
  const rcTail = `${box('M4,0 C50,16 84,-8 76,-44 C66,-62 44,-50 42,-34 C34,-26 18,-24 4,-22Z', MID)}`;
  const rac = put((o) => fig({ egg: true, w: 31, hw: 36, leg: 28, tor: 62, c: TAN, cl: MID, c2: MID, hand: MID, sleeve: 0, foot: MID, aw: 14, lw: 15, belly: oval(0, -54, 23, 28, L, 0.1), tail: rcTail, hy: -26, ...o, head: rcHead(o) }), '너구리', 208);
  const baHead = (o) => `${dot(-32, -26, 12, K, 5)}${dot(32, -26, 12, K, 5)}${P('M-42,2 C-42,-50 42,-50 42,2 C40,22 24,40 0,40 C-24,40 -40,22 -42,2Z', ink(L))}${P('M-10,-37 C-26,-34 -34,-22 -37,8 L-22,20 C-12,8 -10,-10 -10,-37Z M10,-37 C26,-34 34,-22 37,8 L22,20 C12,8 10,-10 10,-37Z', `fill="${K}"`)}${[-1, 1].map((q) => dot(q * 20, 0, 8.4, L)).join('')}${mug({ e: 20, my: 28, ms: 0.75, er: 4.6, ...o, brow: 'none' })}${oval(0, 14, 9, 7, K, 1)}${{ sad: line('M-33,-16 L-14,-24 M33,-16 L14,-24', 4.4, L), mad: line('M-33,-20 L-12,-12 M33,-20 L12,-12', 4.4, L) }[o.br] || ''}`;
  const bad = put((o) => fig({ egg: true, w: 38, hw: 38, leg: 30, tor: 66, c: MID, cl: K, c2: K, hand: K, sleeve: 0, foot: K, aw: 16, lw: 17, belly: oval(0, -58, 22, 30, PALE, 0.1), tail: box('M10,0 C36,6 54,-6 52,-24 C36,-32 18,-26 8,-20Z', MID), hy: -26, ...o, head: baHead(o) }), '오소리', 190);
  const muHead = (o) => `${[-1, 1].map((q) => dot(q * 40, -36, 31, L, 5) + dot(q * 40, -36, 18, TAN)).join('')}${P('M-34,2 C-36,-40 36,-40 34,2 C32,24 16,36 0,36 C-16,36 -32,24 -34,2Z', ink(L))}${mug({ my: 24, ms: 0.75, er: 5.6, e: 13, ...o })}${dot(0, 13, 6)}${line('M-20,14 l-22,-4 M-20,19 l-22,4 M20,14 l22,-4 M20,19 l22,4', 2.8)}`;
  const mus = put((o) => fig({ egg: true, w: 18, hw: 22, leg: 18, tor: 40, c: L, cl: L, c2: L, hand: L, sleeve: 0, foot: L, aw: 9, lw: 10, tail: line('M10,-4 C56,8 66,-30 48,-44 C38,-50 34,-36 44,-34', 6, MID), top: P('M-22,-62 C-10,-52 10,-52 22,-62 L22,-50 C10,-42 -10,-42 -22,-50Z M10,-50 L24,-30 L8,-28 L2,-46Z', ink(RED, 3.4)), hy: -26, ...o, head: muHead(o) }), '생쥐', 152);
  const owHead = (o) => `${P('M-52,4 C-56,-34 -54,-52 -46,-60 C-34,-46 -18,-42 0,-42 C18,-42 34,-46 46,-60 C54,-52 56,-34 52,4 C48,32 24,42 0,42 C-24,42 -48,32 -52,4Z', ink(MID))}${[-1, 1].map((q) => dot(q * 21, 2, 22, L, 4)).join('')}${mug({ e: 20, my: 34, er: 7.5, ey: 2, ...o, brow: 'none', mouth: 'none' })}${o.op ? P('M-9,14 H9 L0,26Z M-6,28 H6 L0,36Z', `fill="${K}"`) : P('M-9,14 H9 L0,32Z', `fill="${K}"`)}${P(o.br === 'mad' ? 'M-4,-12 L-50,-34 L-42,-20 L-54,-16 L-8,-4Z M4,-12 L50,-34 L42,-20 L54,-16 L8,-4Z' : 'M-6,-26 C-24,-42 -52,-34 -66,-6 L-52,-12 L-54,2 C-42,-18 -24,-24 -8,-16Z M6,-26 C24,-42 52,-34 66,-6 L52,-12 L54,2 C42,-18 24,-24 8,-16Z', ink(L, 3.6))}`;
  const owl = put((o) => { const { cane = true, fly, ...q } = o; return fig({ egg: true, w: 42, hw: 40, leg: 22, tor: 84, c: MID, cl: TAN, c2: TAN, foot: TAN, aw: 1, lw: 11, belly: `${oval(0, -62, 30, 42, PALE, 0.1)}${list(4, (j) => list(3 - (j % 2), (i) => line(`M${-24 + i * 20 + (j % 2) * 10},${-92 + j * 18} q7,9 14,0`, 3.6)))}`, hy: -22, ...q, arm: [0, 20], arm2: [0, 20], top: `${P('M-40,-94 C-66,-74 -62,-30 -42,-18 C-34,-40 -32,-70 -40,-94Z', ink(K, 3))}${cane ? line('M66,0 V-86 q-2,-20 -18,-14', 8) + P('M38,-96 C58,-88 74,-70 68,-52 C52,-54 38,-70 38,-96Z', ink(K, 3)) : P('M40,-94 C66,-74 62,-30 42,-18 C34,-40 32,-70 40,-94Z', ink(K, 3))}`, head: owHead(q) }); }, '부엉이', 206);
  // 참새: 동글동글한 몸 하나. fly 날개 폄
  const spa = (x, y, s = 1, o = {}, f = 1) => `${G(x, y, `${line('M-9,-4 V-18 M9,-4 V-18 M-17,-1 h14 M3,-1 h14', 5)}${o.fly ? A(P('M-34,-54 C-80,-104 -96,-70 -92,-40 C-70,-26 -50,-26 -32,-34Z', ink(MID, 4)) + P('M34,-54 C80,-104 96,-70 92,-40 C70,-26 50,-26 32,-34Z', ink(MID, 4)), { s: [1, 0.86], o: [0, -46] }) : P('M20,-24 L62,-8 L56,8 L18,-10Z', ink(MID, 4))}${P('M-42,-46 C-44,-98 44,-98 42,-46 C42,-22 24,-12 0,-12 C-24,-12 -42,-22 -42,-46Z', ink(L))}${P('M-41,-58 C-40,-98 40,-98 41,-58 C20,-68 -20,-68 -41,-58Z', `fill="${MID}"`)}${o.fly ? '' : P('M-42,-44 C-56,-34 -46,-18 -30,-18 C-28,-32 -34,-42 -42,-44Z M42,-44 C56,-34 46,-18 30,-18 C28,-32 34,-42 42,-44Z', ink(MID, 4))}${dot(-31, -34, 6.6)}${dot(31, -34, 6.6)}${G(0, -52, mug({ e: 17, my: 60, ms: 0.01, ...o, mouth: 'none' }))}${o.op ? P('M-9,-42 L0,-34 L9,-42 L0,-48Z M-6,-32 L0,-23 L6,-32Z', `fill="${K}"`) : P('M-7,-42 H7 L0,-30Z', `fill="${K}"`)}`, s, f)}${o.n ? N('참새', x, Math.max(56, Math.round(y - s * 90 - 12))) : ''}`;
  // ── 곳 ──
  const hill = (y = 590, c = K) => P(`M-40,${y} C200,${y - 24} 460,${y + 12} 700,${y - 6} C900,${y - 20} 1080,${y + 6} 1240,${y - 10} V715 H-40Z`, `fill="${c}"`);
  const oak = (x, y, s = 1, o = 1) => dim(G(x, y, `${box('M-30,0 C-14,-60 -22,-120 -30,-180 H30 C22,-120 14,-60 34,0Z', MID)}${[[-80, -210, 62], [80, -210, 62], [-40, -280, 66], [44, -284, 66], [0, -220, 72]].map(([a, b, r]) => dot(a, b, r, TAN, 6)).join('')}${[[-80, -210, 58], [80, -210, 58], [-40, -280, 62], [44, -284, 62], [0, -220, 70]].map(([a, b, r]) => dot(a, b, r, TAN)).join('')}${line('M-90,-216 q10,-14 24,-6 M-36,-290 q10,-14 24,-6 M46,-270 q10,-14 24,-6 M80,-206 q10,-14 24,-6 M-10,-216 q10,-14 24,-6', 5)}`, s), o);
  const branch = (y = 330) => `${line(`M-30,${y - 60} C240,${y + 6} 560,${y + 14} 900,${y - 24} M560,${y + 2} C640,${y - 40} 700,${y - 70} 760,${y - 76}`, 26, K)}${[[120, y - 60, 20], [250, y + 34, 120], [760, y - 92, 30], [905, y - 34, 60], [700, y + 26, 130], [820, y - 66, 0]].map(([x, z, r]) => G(x, z, P('M-34,0 Q0,-26 34,0 Q0,26 -34,0Z', ink(TAN, 5)) + line('M-24,0 H24', 4), 1.2, 1, r)).join('')}`;
  const blades = (n = 9, y = 640) => list(n, (i) => line(`M${70 + i * 130},${y} q-6,-18 -16,-24 M${78 + i * 130},${y} v-30 M${86 + i * 130},${y} q6,-18 16,-24`, 5, i % 2 ? PALE : L));
  // 오소리네 굴 속: 흙 벽, 뿌리, 등불
  const den = (inner = '') => `${P('M-40,-20 H1240 V715 H-40Z', `fill="${K}"`)}${box('M60,600 C40,300 130,90 420,70 C700,50 960,70 1080,190 C1170,290 1160,470 1150,600Z', TAN, 6)}${line('M330,74 q10,50 -14,88 M480,66 q-10,40 14,80 M820,70 q14,44 -6,84', 9)}${glow(600, 230, 190, 0.55)}${line('M600,62 V150', 5)}${box('M574,150 H626 L638,226 H562Z', L, 6)}${P('M600,172 q16,22 0,40 q-16,-18 0,-40Z', `fill="${K}"`)}${inner}${P('M-40,600 H1240 V715 H-40Z', `fill="${K}"`)}`;
  const chat = (x, y, s = 1, c = MID, f = 1) => G(x, y, line('M0,0 q20,-14 40,0 q20,14 40,0 q20,-14 40,0 M10,34 q18,-12 36,0 q18,12 36,0 M0,-34 q18,-12 36,0 q18,12 36,0 q18,-12 36,0 q14,10 26,2', 8, c), s, f);
  const moon = (x, y, r) => dot(x, y, r, L);
  return [
    // 수다쟁이 너구리 → 화창한 낮 풀밭의 두 친구
    SC([0, 1], [0, 1], 'day', [0.5, 0.3],
      () => `${glow(460, 320, 320)}${rac(440, 700, 2.7, { mood: 'talk', mouth: 'laugh', br: 'up', arm: [64, 0], arm2: [-64, 0] })}${chat(760, 260, 1.5)}${chat(800, 420, 1.2, TAN)}`,
      () => `${dot(980, 130, 58, L, 6)}${rays(980, 130, 76, 10, 0, 324, 26, K, 7)}${oak(200, 590, 1.5)}${hill(590)}${blades()}${rac(560, 650, 1.6, { sit: 'floor', mood: 'laugh', arm: [56, 0] })}${bad(830, 650, 1.6, { sit: 'floor', mood: 'smile', look: [-1, 0] })}`),
    // 부엉이는 낮에 맨날 잠만 자 → 쉿! → 여기엔 우리 둘뿐
    SC([2, 3, 4], [2, 3, 4], 'day', [0.5, 0.35],
      () => `${rac(330, 690, 2.4, { n: 1, mood: 'talk', mouth: 'laugh', br: 'up', arm: [62, -20], look: [1, 0] })}${think(850, 280, 220, `${line('M-190,120 C-60,140 80,130 190,108', 20)}${owl(0, 122, 1.15, { mood: 'sleep', cane: false })}${dot(70, -40, 13, L, 5)}${dot(104, -72, 18, L, 5)}${dot(140, -118, 11, L, 5)}`, [450, 300])}${hill(640)}`,
      () => `${glow(600, 330, 330)}${bad(560, 740, 2.9, { n: 1, mood: 'worry', mouth: 'oh', br: 'sad', arm: [6, 2], arm2: [-60, 30], look: [1, 0] })}${rac(1000, 720, 2.1, { mood: 'wow', look: [-1, 0] })}`,
      () => `${dim(P('M-40,470 C200,400 420,450 640,420 C860,390 1040,440 1240,400 V715 H-40Z', `fill="${MID}"`), 0.45)}${oak(1010, 520, 0.9, 0.7)}${oak(130, 500, 0.7, 0.5)}${hill(560)}${blades(9, 660)}${rac(560, 606, 0.95, { n: 1, sit: 'floor', mood: 'laugh', arm: [66, 4], arm2: [-66, 4] })}${bad(730, 606, 0.95, { sit: 'floor', mood: 'worry', mouth: 'flat', br: 'sad', look: [-1, 0] })}`),
    // 나뭇가지 위의 참새(이 이야기의 그림) → 다 들었다!
    SC([5, 6], [5, 6], 'day', [0.5, 0.3],
      () => `${hill(600)}${rac(860, 640, 1.05, { sit: 'floor', mood: 'talk', br: 'up', arm: [56, 0] })}${bad(1030, 640, 1.05, { sit: 'floor', mood: 'smile', look: [-1, 0] })}${chat(870, 420, 0.6)}${branch(400)}${spa(370, 402, 2.7, { mood: 'wow', look: [1, 1] })}${line('M530,190 q24,-10 44,8 M520,150 q40,-22 78,8', 8, RED)}`,
      () => `${glow(560, 300, 320)}${branch(560)}${spa(560, 520, 3.6, { n: 1, fly: true, op: true, mood: 'laugh' })}${rays(560, 330, 330, 6, -150, -30, 40, RED, 9)}`),
    // 밤, 오소리네 굴 → 생쥐는 겁쟁이 → 이번엔 아무도 못 듣겠지?
    SC([7, 8, 9], [7, 8, 8], 'night', [0.3, 0.6],
      () => `${moon(1000, 120, 54)}${list(9, (i) => dot(70 + i * 120, 60 + ((i * 71) % 130), 5, L))}${P('M-40,470 C200,360 460,330 700,350 C940,370 1100,430 1240,470 V715 H-40Z', ink(MID, 5))}${P('M220,640 C200,520 260,440 380,440 C500,440 560,520 540,640Z', ink(PALE, 8))}${bad(380, 640, 0.95, { mood: 'smile', arm: [56, -24] })}${rac(780, 640, 1.3, { walk: true, mood: 'laugh', arm: [-58, 6], arm2: [-46, 40] })}${hill(636)}`,
      () => den(`${rac(400, 620, 1.7, { n: 1, mood: 'talk', br: 'up', arm: [16, 14], arm2: [-16, 14], lean: 4 })}${think(850, 330, 180, `${mus(0, 110, 1.6, { mood: 'cry', arm: [16, 2], arm2: [-16, 2] })}${line('M-96,-40 q-14,20 0,40 q14,20 0,40 M96,-40 q14,20 0,40 q-14,20 0,40', 7)}`, [480, 330])}`),
      () => den(`${rac(480, 690, 2.4, { n: 1, mood: 'flat', mouth: 'open', br: 'up', look: [1, 0], arm: [48, -14] })}${bad(860, 680, 2.1, { mood: 'worry', mouth: 'flat', br: 'sad', look: [-1, 0] })}`)),
    // 구석 구멍의 생쥐 → 너무해
    SC([10, 11], [9, 10], 'night', [0.5, 0.5],
      () => `${wall(TAN, 1)}${floor(600)}${rac(230, 620, 1.35, { mood: 'laugh', br: 'up', arm: [54, 0] })}${bad(440, 620, 1.35, { mood: 'flat', look: [-1, 0] })}${P('M730,602 V430 C730,300 1080,300 1080,430 V602Z', `fill="${K}"`)}${mus(905, 612, 1.85, { mood: 'wow', look: [-1, 0], arm: [8, -2], arm2: [-8, -2] })}${line('M660,250 q-24,-10 -44,8 M676,206 q-40,-22 -78,8', 8)}`,
      () => `${P('M-40,-20 H1240 V715 H-40Z', `fill="${K}"`)}${P('M200,715 V330 C200,-40 1000,-40 1000,330 V715Z', `fill="${TAN}"`)}${mus(600, 690, 3.7, { n: 1, mood: 'cry', eyes: 'dot', mouth: 'open', arm: [38, 22], arm2: [-38, 22] })}${P('M524,398 q-16,24 0,34 q16,-10 0,-34Z', ink(L, 4))}`),
    // 아침 산책 → 기다리던 두 이웃
    SC([12, 13], [11, 11], 'dawn', [0.5, 0.35],
      () => `${dot(980, 330, 90, L)}${dim(oak(960, 560, 1), 0.6)}${oak(210, 580, 1.1, 0.7)}${P('M420,715 C480,600 620,560 1240,500 V715Z', ink(TAN, 5))}${rac(520, 640, 1.8, { walk: true, mood: 'kind', arm: [50, -8] })}${line('M330,250 v-40 l34,-10 v38 M318,252 a12,9 0 1 0 12,-2 M352,242 a12,9 0 1 0 12,-2', 7)}`,
      () => `${oak(1060, 590, 1.3, 0.6)}${hill(600)}${owl(560, 640, 2, { mood: 'flat', eyes: 'half', br: 'mad', look: [-1, 0] })}${mus(810, 640, 1.75, { mood: 'mad', arm: [16, 14], arm2: [-16, 14], look: [-1, 0] })}${rac(170, 640, 1.35, { mood: 'wow', br: 'up', look: [1, 0], walk: true })}`),
    // 게으름뱅이라고 했다지? → 겁쟁이라고도 했지? → 어떻게 알았어요?
    SC([14, 15, 16], [12, 13, 14], 'day', [0.5, 0.35],
      () => `${glow(600, 330, 330)}${owl(600, 740, 3, { n: 1, mood: 'flat', op: true, br: 'mad' })}`,
      () => `${floor(620, MID)}${rac(320, 640, 2.3, { mood: 'worry', br: 'sad', mouth: 'flat', look: [1, 1], lean: -5 })}${mus(790, 650, 2.6, { n: 1, mood: 'mad', mouth: 'open', arm2: [-52, -4], arm: [30, 34], look: [-1, 0] })}`,
      () => `${glow(600, 330, 330)}${rac(600, 700, 2.9, { n: 1, mood: 'worry', mouth: 'yell', br: 'sad', arm: [62, -10], arm2: [-62, -10] })}${rays(600, 300, 310, 6, -155, -25, 36, RED, 9)}`),
    // 낮에는 내가 → 밤에는 내가
    SC([17, 18], [15, 16], 'day', [0.5, 0.35],
      () => `${dot(1010, 140, 62, L, 6)}${rays(1010, 140, 80, 10, 0, 324, 26, K, 7)}${branch(470)}${spa(430, 452, 2.9, { n: 1, op: true, mood: 'laugh' })}${rac(990, 690, 1.35, { mood: 'wow', br: 'sad', look: [-1, -1] })}${hill(650)}`,
      () => `${P('M-40,-20 H1240 V715 H-40Z', `fill="${K}"`)}${dot(180, 140, 54, L)}${dot(206, 124, 46, K)}${[[330, 90], [440, 180], [90, 300], [290, 280]].map(([x, y]) => dot(x, y, 6, L)).join('')}${box('M520,640 V380 C520,130 1080,130 1080,380 V640Z', TAN, 5)}${mus(800, 620, 2.8, { n: 1, mood: 'talk', arm: [40, 4], arm2: [-14, 20] })}${rac(270, 650, 1.35, { mood: 'wow', br: 'sad', look: [1, 0] })}`),
    // 밤새 숲을 지키느라 → 몸이 작아서 조심하는 거야
    SC([19, 20], [17, 18], 'night', [0.6, 0.25],
      () => `${moon(780, 230, 170)}${list(10, (i) => dot(60 + i * 118, 50 + ((i * 97) % 200), 5, L))}${[[90, 1.1], [300, 0.9], [1010, 1.2], [1150, 0.9]].map(([x, s]) => G(x, 660, P('M-10,0 V-40 H-64 L-24,-96 H-50 L-14,-150 H-34 L0,-214 L34,-150 H14 L50,-96 H24 L64,-40 H10 V0Z', ink(MID, 4)), s)).join('')}${line('M420,560 C620,540 860,560 1240,500', 30, K)}${owl(780, 556, 1.75, { n: 1, mood: 'smile', op: true, cane: false, look: [-1, 1] })}${hill(650)}`,
      () => `${P('M-40,-20 H1240 V715 H-40Z', `fill="${MID}"`)}${box('M-40,620 V110 C200,60 420,240 470,620Z', K, 6)}${list(3, (i) => line(`M${880 + i * 90},620 C${860 + i * 90},440 ${900 + i * 90},340 ${960 + i * 70},${250 + i * 40}`, 16, K))}${mus(620, 640, 2.4, { n: 1, mood: 'talk', look: [1, 0], arm: [16, 0], arm2: [-20, 24] })}${floor(630)}`),
    // 정말 죄송해요 → 흉보지 않을게 → 거봐, 내가 뭐랬어
    SC([21, 22, 23], [19, 19, 20], 'day', [0.5, 0.35],
      () => `${hill(620)}${rac(360, 670, 2.1, { n: 1, mood: 'sad', br: 'sad', eyes: 'shut', lean: 16, hd: 12, arm: [20, 44], arm2: [-16, 46] })}${owl(800, 650, 1.7, { mood: 'smile', look: [-1, 0] })}${mus(1020, 650, 1.6, { mood: 'flat', look: [-1, 0] })}`,
      () => `${glow(600, 330, 330)}${rac(600, 700, 2.9, { n: 1, mood: 'smile', br: 'sad', arm: [48, -44], arm2: [-10, 30] })}`,
      () => `${hill(620)}${rac(370, 660, 2, { n: 1, mood: 'smile', br: 'sad', look: [1, 0], arm2: [-62, -26] })}${bad(740, 670, 2.2, { n: 1, mood: 'smile', mouth: 'open', arm: [44, -20], arm2: [-54, 40], look: [-1, 0] })}`),
    // 낮말은 새가, 밤말은 쥐가 → 누군가 들을 수 있으니
    SC([24, 25], [20, 21], 'day', [0.3, 0.35],
      () => `${P('M600,-20 H1240 V715 H600Z', `fill="${K}"`)}${dot(110, 110, 46, L, 6)}${rays(110, 110, 62, 8, 0, 315, 20, K, 6)}${line('M-20,470 C160,500 400,490 560,440', 24)}${spa(300, 468, 2.4, { mood: 'wow', look: [1, 0] })}${dot(1100, 110, 46, L)}${dot(1122, 96, 40, K)}${dot(760, 100, 5, L)}${dot(900, 160, 5, L)}${box('M690,600 V400 C690,230 1110,230 1110,400 V600Z', TAN, 5)}${mus(900, 600, 2, { mood: 'wow', look: [-1, 0] })}${line('M640,596 H1160', 8, MID)}`,
      () => `${wall(TAN, 0.4)}${oak(130, 606, 1.6)}${oak(1070, 606, 1.6)}${floor(604)}${rac(420, 660, 1.75, { mood: 'talk', mouth: 'oh', br: 'up', arm: [18, -6], look: [1, 0] })}${bad(640, 660, 1.75, { mood: 'flat', look: [-1, 0] })}${box('M770,640 C770,530 830,500 890,516 C950,520 970,590 966,640Z', MID, 6)}${[[130, 480, 0.95, -1], [1070, 480, 0.95, 1], [868, 580, 0.85, 1]].map(([x, y, s, f]) => G(x, y, P('M-20,40 C-34,0 -44,-54 0,-58 C44,-60 50,-10 26,8 C14,20 20,46 0,50 C-10,52 -16,48 -20,40Z', ink(L, 5)) + line('M-14,-6 C-20,-40 20,-44 22,-18 C20,-4 4,-6 4,10 q0,14 -8,16', 5), s, f)).join('')}`),
    // 그 친구가 들어도 괜찮은 말만
    SC([26], [], 'day', [0.5, 0.35],
      () => `${oak(1125, 596, 1.35)}${hill(600)}${rac(330, 660, 1.7, { mood: 'laugh', br: 'up', arm: [58, 4] })}${mus(530, 660, 1.6, { mood: 'laugh', arm: [30, -20], arm2: [-30, -20] })}${owl(730, 660, 1.45, { mood: 'laugh' })}${bad(970, 660, 1.6, { mood: 'laugh' })}${spa(560, 330, 1.5, { fly: true, mood: 'laugh' })}`),
  ];
};
