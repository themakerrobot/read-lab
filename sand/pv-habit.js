// 세 살 버릇(속담 이야기, 오늘날). ko·en: 단계마다 시작하는 본문 줄 번호
// 정우 — 사방으로 뻗친 머리, 주근깨, 모자 달린 웃옷, 짝짝이로 흘러내린 양말    아빠 — 네모난 턱에 까슬한 수염, 정우와 똑같이 뻗친 머리, 붉은 넥타이가 늘 비뚤
// 할머니 — 곱슬곱슬 부푼 흰머리, 동그란 볼, 꽃무늬 조끼, 도톰한 몸    버릇은 휙휙 날아가는 신발로 그림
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
  const spike = (c = K, w = 0) => P('M-44,6 L-58,-8 L-44,-14 L-60,-36 L-40,-34 L-42,-60 L-22,-46 L-8,-70 L4,-48 L26,-66 L26,-44 L52,-50 L44,-28 L60,-18 L45,-8 L50,8 L38,2 C36,-10 32,-16 26,-20 L14,-12 L8,-22 L-6,-12 L-14,-22 L-26,-12 L-34,-14 C-38,-8 -39,0 -39,6Z', `fill="${c}" stroke="${K}" stroke-width="${w || 3}" stroke-linejoin="round"`);
  const frec = [[-26, 13], [-20, 18], [26, 13], [20, 18]].map(([x, y]) => dot(x, y, 2.4)).join('');
  const hoodie = `${P('M-24,-100 C-26,-116 26,-116 24,-100 C12,-88 -12,-88 -24,-100Z', ink(MID, 4))}${line('M-8,-92 V-78 M8,-92 V-78', 3.6, L)}${line('M-15,-46 L-10,-62 H10 L15,-46', 3.6)}`;
  const jo = put((o) => { const sock = o.socks === false ? '' : `${P('M-21,-24 h16 v14 h-16Z', ink(L, 3))}${P('M5,-15 h16 v6 h-16Z', ink(L, 3))}`; return fig({ w: 25, hw: 27, leg: 46, tor: 56, c: TAN, c2: MID, cl: L, sleeve: 80, pants: 40, under: o.sit || o.walk ? '' : sock, over: hoodie, hy: -31, ...o, head: `${ears(38, 6, 8)}${skull(38, 37, 36, 0.5)}${mug({ ...o })}${frec}${o.cheekD ? '' : ''}${spike()}` }); }, '정우', 208);
  const stub = [[-20, 26], [20, 26], [-13, 33], [13, 33], [0, 37], [-26, 17], [26, 17]].map(([x, y]) => dot(x, y, 2.4)).join('');
  const dad = put((o) => fig({ w: 36, hw: 32, leg: 82, tor: 82, c: L, c2: K, cl: L, sleeve: 84, lw: 19, aw: 18, over: `${P('M-14,-167 L0,-154 L14,-167 L20,-156 L4,-144 L0,-152 L-6,-144 L-20,-156Z', ink(L, 4))}<g transform="rotate(12,0,-150)">${P('M-7,-152 H7 L4,-142 L11,-100 L0,-88 L-11,-100 L-4,-142Z', ink(RED, 3.6))}</g>${line('M-31,-78 H31', 7)}`, hy: -36, ...o, head: `${ears(42, 6, 9)}${skull(41, 38, 41, 0.8)}${mug({ bw: 6, my: 21, ...o })}${line('M-4,8 q-4,6 5,6', 3.6)}${stub}${G(0, 0, spike(), 1.05)}` }), '아빠', 268);
  const curl = [[-42, 4, 17], [-46, -18, 18], [-34, -38, 19], [-12, -50, 20], [14, -50, 20], [35, -38, 19], [46, -18, 18], [42, 4, 17]];
  const gm = put((o) => fig({ w: 32, hw: 36, leg: 54, tor: 66, c: PALE, c2: MID, cl: L, sleeve: 78, pants: 1, skirt: 34, lw: 14, aw: 16, over: `${P('M-31,-104 Q-31,-122 -14,-122 L-8,-50 L-34,-50Z M31,-104 Q31,-122 14,-122 L8,-50 L34,-50Z', ink(MID, 4))}${[[-22, -96], [-20, -68], [22, -96], [20, -68]].map(([x, y]) => list(5, (i) => dot(x + 6 * Math.cos(i * 1.257), y + 6 * Math.sin(i * 1.257), 4, L)) + dot(x, y, 3)).join('')}`, hy: -32, ...o, head: `${curl.map(([x, y, r]) => dot(x, y, r, L, 5)).join('')}${skull(40, 34, 36, 0.66)}${mug({ my: 20, ...o })}${dot(0, 9, 4.4, K)}${line('M-27,16 q5,4 4,9 M27,16 q-5,4 -4,9', 3)}${[[-26, -28, 14], [-8, -34, 15], [11, -34, 15], [28, -27, 14]].map(([x, y, r]) => dot(x, y, r, L, 5)).join('')}${[[-26, -34, 12], [-8, -42, 14], [11, -42, 14], [28, -33, 12]].map(([x, y, r]) => dot(x, y, r, L)).join('')}` }), '할머니', 218);
  // ── 물건·곳 ──
  const shoe = (x, y, s = 1, r = 0, f = 1) => G(x, y, `${box('M-44,0 V-34 C-34,-42 -22,-40 -14,-30 C4,-16 40,-22 46,0Z', RED, 5)}${P('M-46,0 H48 V9 H-46Z', ink(L, 4))}${line('M-10,-26 l8,-9 M2,-20 l8,-9', 4, L)}`, s, f, r);
  const dadShoe = (x, y, s = 1, r = 0, f = 1) => G(x, y, `${box('M-58,0 V-40 C-44,-48 -30,-46 -20,-34 C6,-24 56,-26 62,0Z', K, 4)}${line('M-58,3 H62', 8, MID)}${line('M-12,-30 l10,-9 M4,-26 l10,-9', 4, L)}`, s, f, r);
  const sock = (x, y, s = 1, r = 0, c = L) => G(x, y, `${box('M-18,-46 H14 V-12 C24,-6 44,-6 44,10 C44,22 20,20 2,16 C-14,14 -20,4 -18,-10Z', c, 5)}${line('M-18,-34 H14 M-18,-24 H14', 4)}`, s, 1, r);
  const bag = (x, y, s = 1, r = 0) => G(x, y, `${line('M-20,-84 C-20,-108 20,-108 20,-84', 7)}${box('M-46,0 V-60 C-46,-96 46,-96 46,-60 V0Z', MID, 5)}${box('M-30,-10 V-44 H30 V-10Z', TAN, 5)}${line('M-30,-34 H30', 4)}`, s, 1, r);
  const keys = (x, y, s = 1, r = 0) => G(x, y, `${dot(0, 0, 18, 'none', 6)}${P('M-8,16 L-20,70 L-6,74 L4,18Z', ink(PALE, 4))}${line('M-18,52 l12,3 M-16,62 l12,3', 3)}${box('M8,14 H34 V54 H8Z', K, 4)}${dot(21, 28, 5, L)}`, s, 1, r);
  const room = (o = 0.32) => `${wall(TAN, o)}${floor(600, MID)}${line('M-40,600 H1240', 7)}`;
  const door = (x, y, s = 1) => G(x, y, `${box('M-80,0 V-330 H80 V0Z', MID, 8)}${box('M-56,-300 H56 V-190 H-56Z', TAN, 5)}${dot(58, -150, 8, L, 4)}`, s);
  const rack = (x, y, s = 1, inner = '') => G(x, y, `${box('M-120,0 V-130 H120 V0Z', TAN, 7)}${line('M-120,-66 H120 M0,-130 V0', 6)}${inner}`, s);
  const basket = (s = 1) => `<g transform="scale(${s})">${box('M-52,-36 H52 L40,0 H-40Z', PALE, 5)}${line('M-48,-24 H48 M-44,-12 H44 M-24,-36 L-18,0 M0,-36 V0 M24,-36 L18,0', 3.4)}</g>`;
  const plant = (x, y, s = 1) => G(x, y, `${line('M0,-50 C-4,-110 -40,-130 -60,-134 M0,-50 C0,-120 10,-150 14,-176 M0,-60 C10,-110 40,-120 62,-122', 7)}${[[-64, -136, 200], [16, -184, 280], [68, -124, -10], [-22, -112, 230], [34, -118, -40]].map(([a, b, r]) => G(a, b, P('M-20,0 Q6,-26 34,0 Q6,26 -20,0Z', ink(MID, 4)), 1, 1, r)).join('')}${box('M-42,-56 H42 L32,0 H-32Z', TAN, 5)}`, s);
  const sofa = (x, y, s = 1) => G(x, y, `${box('M-190,-20 V-150 C-190,-186 190,-186 190,-150 V-20Z', TAN, 7)}${line('M0,-172 V-80', 5)}${box('M-190,-80 H190 V-24 H-190Z', PALE, 6)}${box('M-224,-20 V-100 C-224,-126 -172,-126 -172,-100 V-20Z M224,-20 V-100 C224,-126 172,-126 172,-100 V-20Z', TAN, 6)}${line('M-196,-18 V0 M196,-18 V0', 14)}`, s);
  const whoosh = (pts, c = MID) => line(pts, 7, c, 'stroke-dasharray="26 18"');
  const oldTree = (s = 1) => `<g transform="scale(${s})">${box('M-34,0 C-20,-50 -60,-80 -40,-130 C-24,-168 40,-160 60,-200 L84,-184 C76,-130 10,-130 6,-96 C4,-60 34,-40 38,0Z', MID, 6)}${[[50, -226, 40], [96, -210, 44], [70, -256, 40], [130, -190, 32]].map(([a, b, r]) => dot(a, b, r, TAN, 5)).join('')}${line('M-22,-30 q12,-10 8,-28 M8,-20 q-4,-20 -14,-34', 4)}</g>`;
  const young = (s = 1) => `<g transform="scale(${s})">${line('M0,0 C-4,-30 -20,-50 4,-84', 8)}${G(8, -90, P('M-4,4 Q4,-34 40,-22 Q30,8 -4,4Z', ink(TAN, 4)))}${G(0, -84, P('M4,4 Q-8,-34 -40,-18 Q-28,8 4,4Z', ink(TAN, 4)))}</g>`;
  // 신발을 휙 던지는 한 사람: 세 살·아이·어른·여든
  const baby = (o = {}) => fig({ w: 20, hw: 25, leg: 20, tor: 36, c: L, c2: L, cl: L, sleeve: 60, pants: 1, over: P('M-26,-30 H26 L20,-8 H-20Z', ink(TAN, 4)), hy: -30, arm: [46, -20], ...o, head: `${ears(40, 6, 7)}${skull(40, 38, 34, 0.68)}${mug({ mood: 'laugh', ...o })}${line('M0,-38 q-2,-18 -14,-20 M2,-38 q4,-16 16,-16 M0,-38 V-60', 6)}` });
  const grandpa = (o = {}) => fig({ w: 30, hw: 30, leg: 62, tor: 70, c: MID, c2: TAN, cl: L, sleeve: 84, lw: 16, over: line('M0,-130 V-60', 4, L), hy: -34, ...o, head: `${ears(42, 6, 9)}${skull(41, 38, 41, 0.8)}${mug({ my: 24, bw: 7, ...o })}${P('M0,14 C-8,8 -22,12 -26,22 C-14,24 -6,22 0,18 C6,22 14,24 26,22 C22,12 8,8 0,14Z', ink(L, 3.4))}${P('M-42,4 L-60,-6 L-46,-12 L-60,-30 L-40,-26 C-38,-14 -40,-6 -39,4Z M42,4 L60,-6 L46,-12 L60,-30 L40,-26 C38,-14 40,-6 39,4Z', ink(L, 4))}${line('M-8,-38 l-4,-16 M4,-38 l4,-18', 5)}` });
  return [
    // 신발을 휙휙 → 양말도 가방도 휙! 툭!
    SC([0, 2], [0, 1], 'day', [0.5, 0.35],
      () => `${room()}${door(190, 600)}${line('M560,600 V520 H900 V600', 6)}${jo(400, 636, 1.75, { bare: [1, -1], mood: 'laugh', mouth: 'smile', arm: [48, -10], arm2: [-48, 6], lean: -8 })}${shoe(250, 640, 0.95, 178)}${whoosh('M470,560 C560,420 700,420 760,500')}${shoe(800, 530, 1.2, 34)}${line('M860,610 q34,-34 70,0 q24,-26 48,0', 6, MID)}${rack(1080, 600, 0.95)}`,
      () => `${room()}${jo(540, 660, 2, { socks: false, bare: [1, -1], mood: 'laugh', mouth: 'smile', arm: [64, -40], arm2: [-64, -40], hd: -5 })}${sock(170, 250, 1.6, -30)}${whoosh('M420,330 C360,240 300,230 250,240')}${sock(330, 640, 1.2, 80)}${bag(980, 610, 1.6, 24)}${whoosh('M680,330 C780,240 900,280 940,420')}${line('M880,640 l-34,10 M1100,620 l34,8', 8, K)}${shoe(780, 650, 0.9, 8, -1)}`),
    // 신발은 가지런히 → 크면 잘할게요 → 고치기가 더 어렵단다
    SC([3, 4, 5], [2, 3, 4], 'day', [0.5, 0.35],
      () => `${room()}${gm(700, 700, 2.35, { n: 1, mood: 'worry', arm2: [-62, 8], hold2: shoe(-8, -2, 0.6, -8), arm: [30, 48], look: [-1, 0] })}${jo(320, 700, 1.9, { mood: 'flat', look: [1, 0] })}`,
      () => `${glow(600, 330, 330)}${jo(600, 740, 2.85, { n: 1, mood: 'talk', eyes: 'happy', arm: [58, 2], arm2: [-58, 2], hd: 7 })}`,
      () => `${floor(620, MID)}${gm(300, 710, 2.3, { n: 1, mood: 'talk', brow: 'sad', arm: [60, -4], look: [1, 0] })}${think(840, 290, 230, `${line('M-200,130 H200', 9)}${G(-120, 130, young(0.95))}${P('M-60,40 h60 v-18 l34,30 l-34,30 v-18 h-60Z', `fill="${MID}"`)}${G(80, 130, oldTree(1.05))}`, [450, 320])}`),
    // 다음 날 아침 → 양말 한 짝, 열쇠는? → 늦겠어! → 이곳저곳 뒤짐
    SC([6, 7, 8, 9], [5, 6, 7, 7], 'dawn', [0.5, 0.35],
      () => `${dot(190, 210, 66, L, 6)}${rays(190, 210, 84, 9, -170, -10, 28, K, 7)}${box('M390,590 V270 H990 V590Z', TAN, 8)}${box('M350,280 L690,90 L1030,280Z', MID, 8)}${box('M460,340 H620 V470 H460Z', L, 7)}${line('M540,340 V470', 5)}${G(545, 466, fig({ w: 36, hw: 32, legs: false, leg: 0, tor: 40, c: K, hand: K, arm: [46, -40], arm2: [-46, -40], hy: -30, head: spike() + dot(0, 0, 38) }), 0.85)}${box('M760,590 V390 H880 V590Z', MID, 7)}${dot(862, 490, 6, L)}${rays(690, 300, 380, 7, -176, -4, 44, RED, 10)}${floor(590)}`,
      () => `${room()}${dad(600, 760, 2.45, { n: 1, mood: 'worry', arm: [50, -40], arm2: [-60, 0], hold2: sock(0, -8, 0.6, 180, L), look: [1, 0] })}${dim(sock(930, 270, 1.4, 10), 0.4)}${dim(keys(1050, 330, 1.2, 20), 0.4)}`,
      () => `${glow(600, 340, 340)}${dad(600, 850, 3, { n: 1, mood: 'worry', eyes: 'wide', mouth: 'wail', arm: [44, -30], arm2: [-44, -30] })}${G(990, 250, `${dot(0, 0, 90, L, 9)}${list(12, (i) => { const a = i * 0.5236; return line(`M${(74 * Math.cos(a)).toFixed(0)},${(74 * Math.sin(a)).toFixed(0)} L${(64 * Math.cos(a)).toFixed(0)},${(64 * Math.sin(a)).toFixed(0)}`, 6); })}${line('M0,0 V-52', 9)}${line('M0,0 L-30,17', 11, RED)}`)}`,
      () => `${room()}${box('M900,560 V230 H1140 V560Z', TAN, 7)}${box('M884,280 H1110 V340 H884Z M870,390 H1090 V450 H870Z', PALE, 6)}${sock(980, 276, 0.9, 20, MID)}${line('M1010,276 q24,-36 60,0', 14, L)}${line('M1010,276 q24,-36 60,0', 5)}${sofa(380, 604, 1.3)}${G(960, 632, dad(0, 0, 1.75, { mood: 'worry', arm: [66, -34], arm2: [-48, 20], hd: 10, bare: [1] }), 1, 1, -86)}${N('아빠', 590, 440)}`),
    // 양말은 화분 옆, 열쇠는 신발장 위 → 고맙다, 정우야
    SC([10, 11], [8, 9], 'dawn', [0.5, 0.35],
      () => `${room()}${plant(170, 610, 1.5)}${sock(310, 600, 1.5, 6)}${rack(1000, 600, 1.25, dadShoe(-58, -8, 0.7) + dadShoe(60, -8, 0.7))}${keys(1000, 372, 1.05, 80)}${jo(620, 650, 2.05, { n: 1, mood: 'talk', arm: [78, 0], arm2: [-78, 16] })}${rays(320, 480, 40, 3, -150, -30, 26, RED, 8)}${rays(1000, 330, 40, 3, -150, -30, 26, RED, 8)}`,
      () => `${room()}${dad(720, 740, 2.35, { n: 1, mood: 'smile', brow: 'sad', mouth: 'open', arm: [54, -10], hold: keys(4, 14, 0.7), arm2: [-50, 4], hold2: sock(0, -4, 0.65) })}${line('M640,190 q-20,24 0,34 q18,-10 0,-34', 5)}${jo(330, 700, 2, { mood: 'laugh', arm: [40, 40], look: [1, -1] })}`),
    // 네 아빠도 꼭 정우 같았지 → 정말요? → 하하, 들켰네
    SC([12, 14, 15], [10, 11, 12], 'dawn', [0.5, 0.35],
      () => `${floor(620, MID)}${gm(290, 700, 2.25, { n: 1, mood: 'laugh', arm: [18, 0], arm2: [-40, 46] })}${think(830, 290, 235, `${line('M-200,140 H200', 9)}${G(-40, 140, fig({ w: 26, hw: 28, leg: 44, tor: 54, c: L, c2: K, cl: L, sleeve: 46, pants: 50, arm: [50, -34], arm2: [-48, 4], lean: -8, hy: -32, over: P('M-6,-94 H6 L9,-66 L0,-58 L-9,-66Z', ink(RED, 3)), head: `${ears(40, 6, 8)}${skull(41, 38, 38, 0.78)}${mug({ mood: 'laugh', bw: 6 })}${spike()}` }), 1.25)}${dadShoe(110, -80, 0.8, 30)}${dadShoe(130, 120, 0.7, 170)}${line('M20,-110 q34,-30 60,-4', 6, MID)}`, [450, 320])}`,
      () => `${room()}${jo(420, 720, 2.6, { n: 1, mood: 'wow', mouth: 'yell', arm: [30, -2], arm2: [-52, 10], look: [1, -1] })}${dad(860, 740, 2.1, { mood: 'flat', brow: 'sad', look: [-1, 0] })}`,
      () => `${glow(600, 340, 340)}${dad(600, 850, 3, { n: 1, mood: 'laugh', brow: 'sad', arm: [64, -40], arm2: [-54, 40], hd: 6 })}`),
    // 세 살 버릇 여든까지(이 이야기의 그림) → 저도 맨날 찾아 헤매요? → 버릇은 연습으로
    SC([16, 17, 18], [13, 14, 15], 'day', [0.5, 0.35],
      () => `${floor(560, MID)}${line('M-40,560 H1240', 7)}${G(130, 580, baby(), 1.3)}${G(320, 580, fig({ w: 25, hw: 27, leg: 46, tor: 56, c: TAN, c2: MID, cl: L, sleeve: 80, pants: 40, over: hoodie, hy: -31, arm: [50, -34], head: `${ears(38, 6, 8)}${skull(38, 37, 36, 0.5)}${mug({ mood: 'laugh' })}${frec}${spike()}` }), 1.25)}${dad(540, 580, 1.2, { mood: 'laugh', arm: [62, -34] })}${G(770, 580, grandpa({ mood: 'laugh', arm: [58, -32] }), 1.3)}${[[240, 330, 0.75], [430, 260, 0.85], [660, 180, 1], [900, 230, 0.95]].map(([x, y, s], i) => (i < 2 ? shoe : dadShoe)(x, y, s, 24 + i * 8)).join('')}${gm(1040, 660, 1.6, { n: 1, mood: 'talk', arm2: [-62, 4], look: [-1, 0] })}`,
      () => `${floor(620, MID)}${jo(320, 720, 2.55, { n: 1, mood: 'worry', arm: [24, 0], look: [1, -1] })}${think(840, 290, 230, `${line('M-200,140 H200', 9)}${G(0, 140, fig({ w: 34, hw: 32, leg: 60, tor: 68, c: TAN, c2: K, cl: L, sleeve: 84, arm: [40, -44], arm2: [-40, -44], hy: -32, bare: [1], over: line('M-8,-122 V-100 M8,-122 V-100', 3.6, L), head: `${ears(38, 6, 8)}${skull(38, 37, 38, 0.6)}${mug({ mood: 'worry' })}${frec}${spike()}` }), 1.3)}${sock(-140, 100, 0.8, -20)}${bag(140, 134, 0.7, 20)}${dadShoe(-120, -90, 0.6, -30)}`, [450, 320])}`,
      () => `${room()}${gm(690, 720, 2.35, { n: 1, mood: 'kind', mouth: 'open', arm2: [-80, 14], arm: [40, 44] })}${jo(410, 700, 2, { mood: 'smile', look: [1, -1] })}`),
    // 누가 더 잘하나 시합해요! → 좋아!
    SC([19, 20], [16, 17], 'day', [0.5, 0.35],
      () => `${glow(540, 330, 330)}${jo(480, 740, 2.8, { n: 1, mood: 'laugh', brow: 'mad', arm: [58, -40], arm2: [-54, 0] })}${dad(930, 760, 2.05, { mood: 'wow', mouth: 'smile', look: [-1, 0] })}`,
      () => `${room()}${jo(400, 690, 2.2, { mood: 'laugh', arm: [72, -46] })}${dad(790, 740, 2.35, { n: 1, mood: 'laugh', mouth: 'open', arm2: [-82, 24], arm: [44, 40] })}${rays(570, 410, 50, 8, 0, 315, 30, RED, 9)}`),
    // 신발을 나란히 → 열쇠를 바구니에 쏙
    SC([21, 22], [18, 18], 'dusk', [0.5, 0.45],
      () => `${wall(TAN, 0.4)}${box('M-40,500 H1240 V715 H-40Z', PALE, 8)}${jo(420, 620, 2.2, { sit: 'floor', mood: 'smile', eyes: 'shut', arm: [70, 60], arm2: [40, 66] })}${shoe(640, 610, 1.5)}${shoe(760, 640, 1.5)}`,
      () => `${wall(TAN, 0.4)}${box('M240,430 H1160 V715 H240Z', TAN, 9)}${line('M700,440 V715', 7)}${dadShoe(560, 670, 1.35)}${shoe(900, 660, 1.6)}${dad(430, 660, 1.75, { legs: false, mood: 'laugh', arm: [98, -8] })}${G(690, 430, basket(2.1))}${box('M240,430 H1160 V450 H240Z', PALE, 6)}${keys(640, 250, 1.1, 10)}${rays(700, 330, 100, 3, -110, -10, 30, RED, 9)}`),
    // 우리 신발이 나란히 서 있어요 → 좋은 버릇이 두 개나
    SC([23, 24], [19, 19], 'dusk', [0.5, 0.4],
      () => `${room()}${box('M-40,560 H1240 V715 H-40Z', PALE, 8)}${jo(260, 640, 2, { n: 1, mood: 'laugh', arm: [70, 24], arm2: [-50, -10] })}${shoe(560, 620, 1.35)}${shoe(690, 636, 1.35)}${dadShoe(870, 620, 1.1)}${dadShoe(1040, 636, 1.1)}`,
      () => `${room()}${gm(600, 690, 2.3, { n: 1, mood: 'laugh', arm: [70, 34], arm2: [-70, 34] })}${jo(330, 690, 1.95, { mood: 'laugh', arm2: [-50, -20] })}${dad(880, 700, 1.85, { mood: 'laugh', arm: [54, -20] })}`),
    // 세 살 버릇 여든까지 → 굳으면 고치기 어려움 → 좋은 버릇을 하나씩
    SC([25, 26, 27], [20, 20, 21], 'day', [0.5, 0.4],
      () => `${glow(600, 260, 300)}${P('M-40,600 C300,560 800,520 1240,380 V715 H-40Z', `fill="${K}"`)}${G(160, 596, baby(), 1.3)}${G(1010, 480, grandpa({ mood: 'smile', arm: [30, 60], hold: line('M0,-6 V74', 9) }), 1.3)}${list(8, (i) => G(290 + i * 78, 604 - i * i * 1.6 - i * 4 + (i % 2) * 20, oval(0, 0, 9 + i * 1.6, 5 + i * 0.8, L, 0.1) + dot(14 + i * 2, 0, 4 + i * 0.4, L)))}${shoe(260, 330, 0.8, 30)}${whoosh('M300,300 C480,190 700,160 900,190')}${dadShoe(980, 190, 0.8, 20)}`,
      () => `${glow(600, 300, 300)}${floor(600)}${G(560, 604, oldTree(1.9))}${line('M330,300 l-34,-20 M350,260 l-20,-34', 9, RED)}${gm(980, 640, 1.6, { mood: 'flat', brow: 'sad', arm2: [-40, 0], look: [-1, 0] })}${jo(400, 640, 1.5, { mood: 'tight', arm: [74, 10], lean: -10 })}`,
      () => `${glow(600, 300, 300)}${floor(600)}${[0.9, 1.4, 1.9].map((s, i) => G(560 + i * 240, 604, `${line(`M0,0 V${-120 - i * 20}`, 9)}${list(2 + i, (j) => G(0, -46 - j * 34, P('M0,4 Q18,-28 50,-14 Q34,12 0,4Z', ink(TAN, 4)) + `<g transform="scale(-1,1)">${P('M0,4 Q18,-28 50,-14 Q34,12 0,4Z', ink(TAN, 4))}</g>`))}${dot(0, -126 - i * 20, 14, L, 4)}`, s * 0.85)).join('')}${jo(260, 640, 1.9, { mood: 'laugh', arm: [62, 24], hold: `${box('M-20,-30 H26 V20 H-20Z', MID, 5)}${line('M26,-6 L62,-26', 8)}${line('M66,-18 l10,18 M76,-24 l14,18 M58,-12 l4,20', 5)}` })}`),
  ];
};
