// 가는 말 오는 말(속담 이야기). ko·en: 단계마다 시작하는 본문 줄 번호
// 다람쥐 — 도토리 깍정이를 모자로 쓴 꼬마, 등 뒤로 말아 올린 큰 줄무늬 꼬리, 볼이 불룩    토끼 — 흰 털, 한쪽 귀가 꺾임, 물방울무늬 앞치마, 속눈썹
// 고슴도치 할아버지 — 온몸이 뾰족 가시, 높은 빵 모자, 흰 콧수염, 땅딸막함    고운 말은 꽃, 미운 말은 뾰족 번개로 그림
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
  const spikes = (rx, ry, n, d, c = K) => P('M' + Array.from({ length: n * 2 }, (_, i) => { const a = (i * Math.PI) / n, r = i % 2 ? 1 : d; return `${(Math.sin(a) * rx * r).toFixed(1)},${(-Math.cos(a) * ry * r).toFixed(1)}`; }).join(' L') + 'Z', `fill="${c}" stroke="${c}" stroke-width="4" stroke-linejoin="round"`);
  const sqTail = `${box('M6,-4 C60,14 96,-26 88,-82 C84,-122 44,-138 26,-112 C16,-94 34,-78 46,-88 C54,-66 40,-40 4,-26Z', TAN)}${line('M30,-8 C68,-14 76,-60 66,-96 C60,-112 46,-114 40,-106', 11, K)}${line('M30,-8 C68,-14 76,-60 66,-96', 4, L)}`;
  const cap = `${box('M-34,-20 C-36,-56 36,-56 34,-20 C16,-28 -16,-28 -34,-20Z', MID)}${line('M0,-46 q2,-12 9,-16', 7)}${line('M-24,-30 L-10,-44 M-8,-26 L12,-44 M10,-26 L26,-38 M24,-30 L10,-44 M8,-26 L-12,-44 M-10,-26 L-26,-38', 2.6)}`;
  const sqHead = (o) => `${dot(-31, -30, 14, TAN, 5)}${dot(31, -30, 14, TAN, 5)}${P('M-42,2 C-44,-48 44,-48 42,2 C54,14 46,38 24,38 Q0,42 -24,38 C-46,38 -54,14 -42,2Z', ink(TAN))}${P('M-44,14 C-40,2 -22,2 -8,10 H8 C22,2 40,2 44,14 C46,32 22,36 0,36 C-22,36 -46,32 -44,14Z', `fill="${L}"`)}${o.puff ? line('M-40,10 q-14,12 0,24 M40,10 q14,12 0,24', 4.4) : ''}${mug({ my: 24, ms: 0.85, ey: -2, ...o })}${P('M-6,9 h12 l-6,7Z', `fill="${K}"`)}${cap}`;
  const squirrel = put((o) => fig({ egg: true, w: 25, hw: 27, leg: 24, tor: 54, c: TAN, cl: TAN, c2: TAN, hand: TAN, sleeve: 0, foot: TAN, aw: 13, lw: 13, belly: oval(0, -46, 16, 23, L, 0.1), tail: G(-6, 10, sqTail, 1, -1), hy: -26, ...o, head: sqHead(o) }), '다람쥐', 176);
  const rEar = (c = L) => `${box('M-30,-26 C-46,-70 -40,-118 -24,-118 C-6,-116 -6,-66 -8,-32Z', c)}${line('M-24,-42 C-28,-66 -26,-88 -22,-98', 7, MID)}`;
  const rBent = `${box('M10,-32 C8,-72 20,-94 38,-90 C70,-82 82,-56 72,-46 C60,-40 46,-62 38,-60 C32,-54 32,-40 30,-26Z')}${line('M22,-40 C20,-62 28,-76 38,-74', 6, MID)}`;
  const raHead = (o) => `${o.ears || rEar() + rBent}${skull(39, 36, 35, 0.6)}${o.back ? '' : `${mug({ my: 24, ms: 0.85, ey: 0, ...o })}${line('M-22,-4 l-7,-4 M22,-4 l7,-4', 3.4)}${P('M-6,9 h12 l-6,7Z', ink(MID, 3))}${o.teeth ? P('M-6,24 h12 v10 h-12Z', ink(L, 3)) : ''}`}`;
  const apron = `${P('M-15,-88 H15 L25,-34 H-25Z', ink(TAN, 4))}${dot(-9, -74, 3.4)}${dot(9, -70, 3.4)}${dot(-14, -52, 3.4)}${dot(2, -56, 3.4)}${dot(16, -48, 3.4)}${line('M-15,-88 L-19,-100 M15,-88 L19,-100', 4)}`;
  const rabbit = put((o) => fig({ egg: true, w: 26, hw: 30, leg: 34, tor: 66, c: L, cl: L, c2: L, hand: L, sleeve: 0, foot: L, aw: 14, lw: 15, over: o.back ? line('M-26,-62 H26', 6, TAN) + box('M-4,-62 L-20,-76 V-50Z M4,-62 L20,-76 V-50Z', TAN, 3.4) + dot(0, -36, 13, L, 5) : apron, hy: -26, ...o, head: raHead(o) }), '토끼', 252);
  const puffy = `${P('M-24,-32 C-52,-44 -40,-78 -20,-70 C-14,-92 16,-92 20,-70 C40,-78 52,-44 24,-32Z', ink(L, 5))}${P('M-26,-36 H26 V-22 H-26Z', ink(L, 5))}`;
  const heHead = (o) => `${spikes(52, 48, 15, 1.24)}${P('M-36,4 C-36,-34 36,-34 36,4 C36,26 18,36 0,36 C-18,36 -36,26 -36,4Z', ink(PALE))}${mug({ my: 27, ms: 0.75, ey: -2, brow: o.brow || 'soft', bw: 6, bc: K, ...o })}${dot(0, 8, 7.5)}${P('M0,15 C-8,10 -22,12 -26,22 C-14,24 -6,22 0,18 C6,22 14,24 26,22 C22,12 8,10 0,15Z', ink(L, 3.4))}${puffy}`;
  const hedge = put((o) => fig({ egg: true, w: 32, hw: 36, leg: 20, tor: 58, c: PALE, cl: PALE, c2: PALE, hand: PALE, sleeve: 0, foot: PALE, aw: 14, lw: 14, under: G(0, -50, spikes(48, 46, 14, 1.26)), over: P('M-20,-66 H20 L28,-20 H-28Z', ink(L, 4)), hy: -28, ...o, head: heHead(o) }), '고슴도치', 194);
  // ── 물건·곳 ──
  const carrot = (s = 1, r = 0) => `<g transform="rotate(${r}) scale(${s})">${line('M0,-20 L-14,-46 M0,-20 V-52 M0,-20 L14,-46', 7)}${box('M-15,-20 C-10,-28 10,-28 15,-20 C14,10 6,34 0,44 C-6,34 -14,10 -15,-20Z', RED, 4)}${line('M-12,-6 h10 M12,6 h-9', 3)}</g>`;
  const pile = (x, y, s = 1) => G(x, y, [[-66, 0], [-22, 0], [22, 0], [66, 0], [-44, -34], [0, -34], [44, -34], [-20, -66], [22, -66], [0, -94]].map(([a, b], i) => G(a, b, carrot(0.8, i % 2 ? 74 : 104))).join(''), s);
  const stump = (x, y, s = 1, door = true) => G(x, y, `${box('M-74,0 C-60,-40 -66,-120 -60,-170 H60 C66,-120 60,-40 74,0Z', TAN)}${box('M-96,-160 C-90,-230 -40,-262 0,-262 C40,-262 90,-230 96,-160 C50,-176 -50,-176 -96,-160Z', MID)}${door ? box('M-24,0 V-62 C-24,-92 24,-92 24,-62 V0Z', K) + dot(12, -36, 4, L) + dot(0, -124, 15, L, 5) + line('M0,-138 v28 M-14,-124 h28', 4) : ''}`, s);
  const pine = (x, y, s = 1, o = 0.4) => dim(G(x, y, P('M-10,0 V-40 H-64 L-24,-96 H-50 L-14,-150 H-34 L0,-214 L34,-150 H14 L50,-96 H24 L64,-40 H10 V0Z', `fill="${K}"`), s), o);
  const hill = (y = 590) => P(`M-40,${y} C220,${y - 14} 460,${y + 8} 680,${y - 2} C900,${y - 10} 1080,${y + 6} 1240,${y - 6} V715 H-40Z`, `fill="${K}"`);
  // 토끼네 가게: 줄무늬 차양과 당근 좌판
  const shop = (who = '', p = 1) => `${box('M640,150 V600 H1120 V150Z', TAN, 7)}${P('M668,214 H1092 V470 H668Z', ink(MID, 6))}${who}${pile(965, 446, p * 1.15)}${box('M620,470 H1140 V600 H620Z', PALE, 7)}${line('M620,514 H1140 M620,558 H1140', 4)}${list(8, (i) => box(`M${600 + i * 70},130 H${670 + i * 70} V200 q-35,34 -70,0Z`, i % 2 ? L : MID, 5))}${G(880, 96, carrot(0.9, 90))}`;
  const bolt = (x, y, s = 1, r = 0, c = K) => G(x, y, P('M-34,6 L8,-22 L4,-4 L36,-10 L-6,24 L-2,6Z', `fill="${c}"`), s, 1, r);
  const bloom = (x, y, s = 1, c = RED) => G(x, y, list(5, (i) => `<g transform="rotate(${i * 72})">${oval(0, -15, 9.5, 12, c, 3.4)}</g>`) + dot(0, 0, 8, L, 3.4), s);
  const bun = (x, y, s = 1) => G(x, y, box('M-44,0 C-52,-40 52,-40 44,0Z', TAN, 5) + line('M-20,-24 l10,14 M4,-28 l10,16', 4), s);
  const basket = `${line('M-24,0 C-24,-46 24,-46 24,0', 6)}${box('M-32,-4 H32 L24,34 H-24Z', TAN, 5)}${line('M-28,12 H28', 3)}`;
  const steam = (x, y, s = 1) => G(x, y, A(line('M-34,0 q-18,-18 0,-32 q14,-12 0,-26 M34,0 q18,-18 0,-32 q-14,-12 0,-26', 8), { t: [[0, 0], [0, -10]] }), s);
  // 고슴도치네 빵집: 큰 빵 간판, 안에서 내다보는 창
  const bakery = (x, y, s, who = '') => G(x, y, `${box('M-200,0 V-300 H200 V0Z', TAN, 7)}${box('M-236,-290 C-160,-400 160,-400 236,-290Z', MID, 7)}${box('M-150,-100 V-262 H110 V-100Z', MID, 7)}${who}${box('M-172,-104 H132 V-78 H-172Z', PALE, 6)}${G(0, -372, bun(0, 20, 1.5))}`, s);
  const field = (g = '') => `${pine(80, 580, 1.1)}${pine(200, 584, 0.8, 0.3)}${pine(1130, 584, 1.2)}${g}${hill(590)}`;
  const inShop = (o) => rabbit(770, 600, 1.35, o);
  return [
    // 숲속 마을의 꼬마 다람쥐 → 퉁명스럽게 말하는 버릇
    SC([0, 1], [0, 1], 'day', [0.45, 0.3],
      () => `${glow(560, 250, 200)}${pine(50, 560, 2.1, 0.25)}${pine(700, 560, 1.7, 0.25)}${stump(250, 584, 1.6)}${stump(880, 570, 1.15)}${stump(1090, 590, 1.45)}${hill(576)}${squirrel(560, 612, 1.5, { arm: [54, -34], mood: 'smile' })}${list(5, (i) => line(`M${120 + i * 190},640 q-4,-14 -12,-20 M${126 + i * 190},640 q4,-14 12,-20`, 4, L))}`,
      () => `${glow(420, 330, 320)}${squirrel(420, 670, 3.1, { mood: 'shout', mouth: 'open', brow: 'mad', arm: [30, 34], arm2: [-30, 34], puff: true })}${bolt(740, 240, 1.7, -14)}${bolt(850, 370, 2.1, 6)}${bolt(740, 500, 1.6, 22)}`),
    // 엄마 심부름 → 당근이 수북한 토끼네 가게
    SC([2, 3], [2, 2], 'dawn', [0.5, 0.35],
      () => `${glow(1000, 200, 120)}${P('M260,600 C420,560 560,640 760,600 C900,570 1020,520 1240,510 V715 H100Z', `fill="${TAN}" opacity=".7"`)}${stump(230, 580, 1.3)}${hill(610)}${G(390, 616, fig({ egg: true, w: 27, hw: 32, leg: 30, tor: 66, c: TAN, cl: TAN, c2: TAN, hand: TAN, sleeve: 0, foot: TAN, aw: 14, lw: 14, tail: G(-6, 10, sqTail, 1, -1), over: P('M-16,-78 H16 L30,-32 H-30Z', ink(L, 4)), arm: [58, -56], hy: -26, head: `${sqHead({ mood: 'kind' })}${P('M-38,-14 C-38,-58 38,-58 38,-14 C16,-28 -16,-28 -38,-14Z', ink(L, 5))}${box('M30,-24 l18,-10 v20Z', L, 4)}` }), 1.1)}${squirrel(800, 610, 1.2, { walk: true, arm: [40, 34], hold: G(0, 8, basket, 0.9), mood: 'smile' })}`,
      () => `${pine(80, 580, 1.2, 0.3)}${shop(inShop({ mood: 'kind' }), 1.1)}${floor(600)}${squirrel(330, 628, 1.35, { mood: 'flat', arm: [44, 30], hold: G(0, 8, basket, 0.9) })}`),
    // 야, 당근 내놔 → 뭐라고? → 귀가 그렇게 큰데 → 흥!
    SC([4, 5, 6, 7], [3, 4, 5, 6], 'day', [0.45, 0.35],
      () => `${floor(620, MID)}${squirrel(370, 710, 2.7, { n: 1, mood: 'shout', arm: [84, -20], arm2: [-48, 40] })}${bolt(690, 330, 1.5, -6)}${bolt(720, 440, 1.9, 10)}${rabbit(990, 710, 2.1, { mood: 'wow', arm: [40, 10], arm2: [-40, 10] })}`,
      () => `${glow(600, 330, 330)}${rabbit(600, 770, 2.6, { n: 1, mood: 'worry', brow: 'mad', arm: [70, 14], arm2: [-70, 14], hd: -6 })}${line('M330,230 l-40,-26 M320,290 h-50 M880,230 l40,-26 M890,290 h50', 9, RED)}`,
      () => `${floor(620, MID)}${rabbit(930, 770, 2.2, { mood: 'flat', eyes: 'half', arm: [30, 50] })}${squirrel(350, 690, 2.5, { n: 1, mood: 'shout', arm: [54, -50], arm2: [-54, -50] })}${bolt(620, 300, 1.4, -14)}${line('M700,150 C690,96 760,70 800,96 M700,250 C660,210 672,180 700,170', 8, RED, 'stroke-dasharray="2 18"')}`,
      () => `${glow(660, 320, 300)}${rabbit(700, 760, 2.6, { n: 1, mood: 'mad', eyes: 'shut', mouth: 'pout', hd: 9, arm: [-22, 40], arm2: [24, 34] })}${squirrel(230, 640, 1.3, { mood: 'wow' })}${line('M860,300 q30,-14 54,4 q24,18 50,2', 9)}${line('M866,340 q24,-10 44,4', 7)}`),
    // 쌩하니 돌아앉음 → 왜 저렇게 쌀쌀맞지?
    SC([8, 9], [], 'day', [0.5, 0.35],
      () => `${floor(600)}${shop(rabbit(770, 600, 1.35, { back: true, arm: [-6, 40], arm2: [6, 40] }), 1.1)}${squirrel(330, 628, 1.35, { mood: 'wow', arm: [44, 40], arm2: [-44, 40] })}${line('M1010,300 q30,10 30,44 M1030,270 q44,18 44,70', 7, L)}`,
      () => `${dim(G(280, 200, shop(rabbit(770, 600, 1.35, { back: true })), 0.55), 0.55)}${floor(580)}${squirrel(330, 670, 2.4, { n: 1, mood: 'mad', mouth: 'open', puff: true, arm: [30, 34], arm2: [-30, 34] })}`),
    // 씩씩거리며 빵집 앞 → 왜 볼이 부었니 → 흥, 그랬어요
    SC([10, 11, 12], [7, 8, 9], 'day', [0.55, 0.35],
      () => `${field(bakery(820, 600, 1.2, bun(-90, -100, 0.9) + bun(10, -100, 0.9)))}${squirrel(330, 622, 1.4, { walk: true, mood: 'mad', puff: true })}${steam(330, 366)}`,
      () => `${G(860, 690, `${box('M-420,40 V-560 H420 V40Z', TAN, 8)}${box('M-300,-60 V-500 H290 V-60Z', MID, 8)}`)}${hedge(840, 652, 2.1, { n: 1, mood: 'smile', brow: 'up', arm: [-60, 24], lean: -5 })}${box('M530,626 H1180 V660 H530Z', PALE, 7)}${bun(1090, 626, 1)}${squirrel(300, 710, 2.4, { mood: 'mad', mouth: 'pout', puff: true, arm: [30, 34], arm2: [-30, 34] })}`,
      () => `${floor(620, MID)}${squirrel(360, 730, 2.7, { n: 1, mood: 'worry', arm: [76, 6], look: [1, 0] })}${think(850, 270, 200, G(0, 216, rabbit(0, 0, 1.36, { mood: 'mad', eyes: 'shut', mouth: 'pout', hd: 8, arm: [-20, 40], arm2: [22, 34] })), [500, 420])}`),
    // 너는 뭐라고 말했는데? → 야, 당근 내놔, 그랬죠
    SC([13, 14], [10, 11], 'day', [0.5, 0.35],
      () => `${glow(620, 330, 330)}${hedge(620, 770, 3, { n: 1, mood: 'talk', brow: 'up', arm: [30, -2], arm2: [-54, 40], hd: 5 })}${G(980, 560, bun(0, 0, 1.4) + bun(60, 30, 1.2))}${floor(630, MID)}`,
      () => `${floor(620, MID)}${squirrel(320, 740, 2.6, { n: 1, mood: 'flat', brow: 'sad', mouth: 'open', arm: [30, 0], look: [-1, 0] })}${think(840, 280, 210, `${squirrel(-80, 130, 1.25, { mood: 'shout', arm: [66, -16] })}${bolt(50, -40, 0.9)}${bolt(60, 10, 1.1, 14)}${G(130, 40, carrot(1.1, 30))}`, [470, 410])}`),
    // 야, 빵 사 가! → 기분이 나쁠 것 같아요 → 고운 말을 보내야 고운 말이 돌아온단다
    SC([15, 16, 17], [12, 13, 14], 'day', [0.5, 0.35],
      () => `${floor(620, MID)}${hedge(760, 740, 2.6, { n: 1, mood: 'shout', arm: [60, 30], arm2: [-92, -14], hold2: G(-10, 8, bun(0, 0, 1)) })}${bolt(420, 330, 1.3, 190)}${bolt(400, 430, 1.6, 174)}${squirrel(210, 670, 2, { mood: 'wow', lean: -8, arm: [42, 20], arm2: [-42, 10] })}`,
      () => `${glow(600, 340, 310)}${squirrel(600, 770, 3.1, { n: 1, mood: 'sad', arm: [6, 32], arm2: [-10, 36], hd: 6 })}${dim(bolt(270, 300, 1.4, 20), 0.5)}${dim(bolt(930, 280, 1.4, 160), 0.5)}`,
      () => `${glow(600, 260, 260)}${hill(600)}${line('M330,300 C460,90 760,90 880,290', 6, MID, 'stroke-dasharray="3 18"')}${line('M880,420 C760,540 470,540 330,420', 6, MID, 'stroke-dasharray="3 18"')}${[[400, 214], [530, 150], [680, 150], [800, 212]].map(([x, y], i) => bloom(x, y, 1 + i * 0.12)).join('')}${[[790, 480], [670, 512], [540, 512], [420, 480]].map(([x, y], i) => bloom(x, y, 1 + i * 0.12, PALE)).join('')}${box('M892,262 l14,44 l-42,-14Z', K, 3)}${box('M318,452 l-10,-44 l44,14Z', K, 3)}${squirrel(210, 612, 1.4, { mood: 'laugh', arm: [54, -20] })}${rabbit(990, 620, 1.3, { mood: 'laugh', arm2: [-56, -20] })}${hedge(600, 440, 1.05, { n: 1, mood: 'talk', arm: [58, -34], arm2: [-58, -34] })}`),
    // 곰곰이 생각하다 다시 가게로 → 미안해 → 하나만 팔아 줄 수 있니?
    SC([18, 19, 20], [15, 16, 16], 'day', [0.5, 0.35],
      () => `${pine(120, 470, 0.9, 0.3)}${pine(1090, 480, 1, 0.3)}${P('M380,715 C420,600 700,580 760,500 C790,460 780,430 770,420 H830 C860,450 850,500 800,560 C760,610 800,660 820,715Z', `fill="${TAN}" stroke="${K}" stroke-width="5"`)}${G(520, 220, shop(), 0.32)}${squirrel(560, 680, 1.8, { walk: true, mood: 'flat', look: [0, -1], arm: [16, -6] })}`,
      () => `${floor(620, MID)}${squirrel(400, 690, 2.3, { n: 1, mood: 'sad', lean: 10, hd: 8, arm: [12, 40], arm2: [-10, 42] })}${rabbit(860, 740, 2.05, { mood: 'wow', mouth: 'flat', arm: [40, 50] })}`,
      () => `${glow(420, 330, 300)}${squirrel(410, 710, 2.6, { n: 1, mood: 'kind', brow: 'sad', mouth: 'open', arm: [8, 22], arm2: [-8, 22] })}${bloom(640, 270, 1.5)}${bloom(720, 370, 1.9)}${bloom(650, 470, 1.4)}${rabbit(1000, 710, 1.9, { mood: 'smile', look: [-1, 0] })}`),
    // 나도 기분이 좋다 → 당근 두 개, 하나는 덤
    SC([21, 22], [17, 17], 'day', [0.5, 0.35],
      () => `${glow(600, 330, 340)}${rabbit(600, 770, 2.6, { n: 1, mood: 'laugh', arm: [34, 0], arm2: [-34, 0], ears: rEar() + `<g transform="scale(-1,1)">${rEar()}</g>` })}${bloom(300, 330, 1.7)}${bloom(910, 330, 1.7)}${bloom(230, 480, 1.2)}${bloom(980, 480, 1.2)}`,
      () => `${floor(620, MID)}${rabbit(830, 740, 2.2, { n: 1, mood: 'laugh', arm: [54, 40], arm2: [-92, -10], hold2: G(-30, 0, carrot(1.05, 24)) + G(4, -14, carrot(1.05, -14)) })}${squirrel(300, 710, 2.3, { mood: 'wow', mouth: 'laugh', arm: [70, -24], arm2: [-60, -34] })}`),
    // 고마워, 내일 또 올게 → 당근을 안고 쪼르르
    SC([23, 24], [18, 18], 'dusk', [0.5, 0.35],
      () => `${floor(600)}${G(330, 60, shop(rabbit(770, 600, 1.35, { mood: 'laugh', arm2: [-60, -46] }), 1.1), 0.9)}${squirrel(330, 700, 2, { n: 1, mood: 'laugh', arm: [64, -44], arm2: [2, 36], hold2: G(-34, 4, carrot(1, -38)) + G(38, 4, carrot(1, 38)) })}`,
      () => `${glow(900, 250, 130)}${stump(980, 590, 1.35)}${pine(120, 584, 1.2)}${pine(300, 586, 0.9, 0.3)}${hill(600)}${squirrel(560, 616, 1.7, { n: 1, walk: true, lean: 8, mood: 'laugh', arm: [4, 34], arm2: [-4, 38], hold: G(-40, 2, carrot(1.05, -38)) + G(32, 2, carrot(1.05, 38)) })}${line('M300,470 h90 M270,520 h110 M310,570 h70', 8, MID)}`),
    // 가는 말이 고우면 → 오는 말도 고움 → 오늘은 어떤 고운 말을?
    SC([25, 26, 27], [19, 20, 22], 'day', [0.5, 0.4],
      () => `${glow(600, 300, 280)}${P('M-40,560 C120,470 300,480 420,600 L780,600 C900,480 1080,470 1240,560 V715 H-40Z', `fill="${K}"`)}${squirrel(210, 508, 1.5, { mood: 'laugh', arm: [66, -34], arm2: [-60, -10] })}${rabbit(1000, 508, 1.35, { mood: 'wow', mouth: 'smile' })}${line('M320,390 C440,190 640,170 760,240', 7, MID, 'stroke-dasharray="3 18"')}${bloom(780, 250, 2.6)}`,
      () => `${glow(600, 300, 280)}${P('M-40,560 C120,470 300,480 420,600 L780,600 C900,480 1080,470 1240,560 V715 H-40Z', `fill="${K}"`)}${squirrel(210, 508, 1.5, { mood: 'laugh', arm: [60, -46], arm2: [-60, -46] })}${rabbit(1000, 508, 1.35, { mood: 'laugh', arm2: [-62, -36] })}${line('M900,370 C780,170 580,170 470,250', 7, MID, 'stroke-dasharray="3 18"')}${bloom(440, 280, 2.6)}${bloom(530, 210, 1.7, PALE)}`,
      () => `${field()}${squirrel(300, 640, 1.7, { mood: 'laugh', arm: [52, 0], hold: bloom(8, -20, 1.4) })}${hedge(600, 640, 1.5, { mood: 'kind', arm: [66, 26], arm2: [-66, 26] })}${rabbit(890, 640, 1.45, { mood: 'laugh', arm2: [-54, 0], hold2: bloom(-8, -20, 1.4) })}`),
  ];
};
