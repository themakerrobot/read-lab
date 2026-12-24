// 윗물이 맑아야(속담 이야기, 오늘날 집과 여름 개울). ko·en: 단계마다 시작하는 본문 줄 번호
// 아빠 — 떡 벌어진 어깨와 네모 턱, 까슬까슬한 수염 자국, 까치집 머리, 굵은 가로줄 옷    엄마 — 귀밑 단발에 머리띠, 물방울 귀고리, 단추 달린 겉옷
// 준서 — 호리호리한 형, 한쪽 눈썹까지 내린 앞머리, 별 하나 그린 옷    막내 — 정수리에 사과 꼭지처럼 묶은 머리, 볼이 터질 듯한 꼬마, 반바지    보리 — 눈을 덮은 삽살 털의 작은 흰 강아지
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
  const feet = { bare: [-1, 1] };
  const jaw = [[-24, 24], [-14, 31], [-4, 34], [6, 34], [16, 30], [25, 23], [-20, 32], [20, 25], [-29, 16], [29, 16]].map(([x, y]) => dot(x, y, 2.5, MID)).join('');
  const dadHead = (o) => o.back ? `${ears(43, 4, 9)}${cap('M-45,10 C-50,-28 -52,-40 -60,-46 L-40,-48 L-46,-66 L-22,-58 L-16,-76 L2,-58 L18,-74 L24,-56 L46,-62 L40,-44 L58,-38 C48,-28 48,-12 45,10 C40,30 24,36 0,36 C-24,36 -40,30 -45,10Z')}` : `${ears(43, 4, 9)}${skull(43, 38, 40, 0.95)}${cap('M-45,2 C-50,-28 -52,-40 -60,-46 L-40,-48 L-46,-66 L-22,-58 L-16,-76 L2,-58 L18,-74 L24,-56 L46,-62 L40,-44 L58,-38 C48,-28 48,-12 45,2 C40,-16 30,-22 12,-18 L4,-26 L-8,-18 C-28,-22 -38,-16 -45,2Z')}${jaw}${line('M-2,4 q-7,9 4,10', 4)}${mug({ e: 17, my: 22, ey: 0, bw: 7, ...o })}`;
  const dad = put((o) => fig({ c: L, c2: MID, sleeve: 44, pants: 78, foot: K, w: 40, hw: 38, leg: 58, tor: 78, aw: 21, lw: 21, hy: -34, ...feet, over: `${line('M-36,-108 H36 M-37,-88 H37 M-36,-68 H36', 9, MID)}`, ...o, head: dadHead(o) }), '아빠', 262);
  const momHead = (o) => `${box('M-46,34 C-56,-60 -24,-58 0,-58 C24,-58 56,-60 46,34 Q36,44 22,38 H-22 Q-36,44 -46,34Z', K, 4)}${skull(34, 36, 40, 0.5)}${cap('M-36,-2 C-40,-52 40,-52 36,-2 C28,-22 6,-30 -8,-32 C-18,-24 -30,-18 -36,-2Z')}${line('M-40,-30 C-28,-54 28,-54 40,-30', 5, TAN)}${drop(-39, 30, 0.62)}${drop(39, 30, 0.62)}${mug({ e: 14, my: 20, ey: 2, ...o })}${line('M-23,-2 l-6,-4 M23,-2 l6,-4', 3.4)}`;
  const mom = put((o) => fig({ c: TAN, c2: K, sleeve: 84, pants: 90, foot: PALE, w: 27, hw: 32, leg: 58, tor: 66, aw: 16, hy: -40, ...feet, over: `${box('M-10,-128 L0,-104 L10,-128 L8,-54 H-8Z', L, 4)}${dot(17, -92, 4, L)}${dot(17, -72, 4, L)}`, ...o, head: momHead(o) }), '엄마', 244);
  const junHead = (o) => `${ears(38, 6, 9)}${skull(37, 38, 40, 0.55)}${cap('M-40,6 C-50,-62 46,-66 40,6 C38,-10 34,-20 26,-28 C14,-14 -8,-6 -30,-4 C-34,-2 -38,0 -40,6Z')}${line('M-8,-46 C0,-34 10,-30 20,-30', 3.4, L)}${mug({ e: 14, my: 20, ey: 5, ...o })}`;
  const star = P('M0,-14 L4,-4 L14,-4 L6,3 L9,13 L0,7 L-9,13 L-6,3 L-14,-4 L-4,-4Z', `fill="${L}"`);
  const jun = put((o) => fig({ c: MID, c2: PALE, sleeve: 50, pants: 90, foot: L, w: 24, hw: 25, leg: 56, tor: 58, aw: 14, lw: 15, hy: -38, ...feet, over: G(0, -86, star), ...o, head: junHead(o) }), '준서', 212);
  const makHead = (o) => `${line('M0,-46 C-4,-60 -10,-66 -20,-68 M0,-46 V-72 M0,-46 C4,-60 10,-66 20,-68', 9)}${dot(0, -48, 6.5, RED, 3.4)}${skull(46, 32, 34, 0.85)}${cap('M-47,2 C-50,-54 50,-54 47,2 C42,-20 28,-26 20,-22 C10,-30 -10,-30 -20,-22 C-28,-26 -42,-20 -47,2Z')}${dot(-31, 16, 8.5, RED)}${dot(31, 16, 8.5, RED)}${mug({ e: 16, my: 16, ey: 2, er: 6, ...o })}`;
  const mak = put((o) => fig({ c: L, c2: TAN, sleeve: 40, pants: 48, foot: PALE, w: 24, hw: 28, leg: 32, tor: 44, aw: 14, lw: 16, hy: -32, ...feet, over: box('M-13,-58 H13 V-46 Q13,-36 0,-34 Q-13,-36 -13,-46Z', TAN, 4), ...o, head: makHead(o) }), '막내', 158);
  // 보리: 눈을 덮는 털
  const mop = (o = {}) => `${box('M-34,-22 C-58,-16 -60,30 -44,46 L-26,20Z M34,-22 C58,-16 60,30 44,46 L26,20Z', TAN, 5)}${fluff([[-26, -20, 17], [0, -30, 19], [26, -20, 17], [-32, 6, 17], [32, 6, 17], [-18, 26, 17], [18, 26, 17], [0, 10, 30]], L)}${line('M-22,-14 q-8,12 -4,22 M-8,-22 q-4,12 -2,22 M8,-22 q4,12 2,22 M22,-14 q8,12 4,22', 4, TAN)}${dot(-13, 5, 4.6)}${dot(13, 5, 4.6)}${oval(0, 16, 9, 7, K, 0.1)}${o.sock ? line('M-10,28 h20', 5) : P('M-10,25 Q0,31 10,25 Q8,40 0,40 Q-8,40 -10,25Z', ink(RED, 3.4))}`;
  const bori = (x, y, s = 1, o = {}, f = 1) => G(x, y, `${A(fluff([[-62, -56, 12], [-72, -70, 12], [-68, -86, 11]], L), { r: [-8, 10], o: [-52, -46] })}${[-38, -16, 14, 36].map((a) => box(`M${a - 10},-26 V0 h20 V-26Z`, L, 4)).join('')}${fluff([[-40, -46, 24], [-16, -52, 25], [10, -52, 25], [32, -46, 24], [-28, -32, 20], [20, -32, 20]], L)}${G(44, -84, mop(o), 1, 1, o.hd || 0)}`, s, f);
  // ── 물건 ──
  const sock = (x, y, s = 1, r = 0, c = PALE) => G(x, y, `${box('M-16,-46 H16 V8 C18,20 36,22 48,30 C60,44 46,54 32,52 C8,50 -14,44 -16,20Z', c, 6)}${line('M-16,-30 H16', 6)}${line('M32,30 q-8,8 -4,20 M-14,10 q12,-2 16,16', 3.6)}`, s, 1, r);
  const whoosh = (x, y, s = 1, r = 0) => G(x, y, line('M0,0 C-40,-10 -90,-8 -130,10 M-6,24 C-40,18 -70,20 -100,32', 7, MID), s, 1, r);
  const home = (y = 540) => `${wall(PALE, 0.35)}${floor(y, TAN)}${line(`M-40,${y} H1240`, 6)}${line(`M-40,${y + 60} H1240 M180,${y} L120,${y + 180} M560,${y} L540,${y + 180} M960,${y} L1010,${y + 180}`, 3, MID)}`;
  const sofa = (x, y, s = 1) => G(x, y, `${box('M-170,-40 V-150 Q-170,-176 -140,-176 H140 Q170,-176 170,-150 V-40Z', MID, 6)}${line('M0,-172 V-80', 5)}${box('M-160,-20 V-84 H160 V-20Z', TAN, 6)}${line('M0,-84 V-20', 5)}${box('M-206,-6 V-96 Q-206,-116 -184,-116 Q-162,-116 -162,-96 V-6Z M206,-6 V-96 Q206,-116 184,-116 Q162,-116 162,-96 V-6Z', MID, 6)}`, s);
  const tv = (x, y, s = 1) => G(x, y, `${box('M-180,0 V-70 H180 V0Z', TAN, 6)}${line('M0,-70 V0 M-20,-36 h8 M20,-36 h-8', 5)}${box('M-30,-70 V-92 H30 V-70Z', K)}${box('M-150,-92 V-270 H150 V-92Z', K, 6)}${box('M-136,-106 V-256 H136 V-106Z', MID, 0.1)}${line('M-110,-130 L-40,-230 M-70,-130 L-20,-200', 8, TAN)}`, s);
  const plant = (x, y, s = 1) => G(x, y, `${line('M0,-80 C-6,-130 6,-160 0,-200', 8)}${box('M0,-110 C-60,-120 -90,-170 -84,-200 C-40,-196 -10,-160 0,-110Z M0,-130 C50,-140 84,-180 80,-216 C36,-212 6,-176 0,-130Z M0,-180 C-30,-210 -30,-250 -10,-276 C20,-250 24,-214 0,-180Z', TAN, 5)}${box('M-46,0 L-58,-84 H58 L46,0Z', MID, 6)}${box('M-66,-80 V-100 H66 V-80Z', MID, 6)}`, s);
  const basket = (x, y, s = 1, n = 0) => G(x, y, `${n ? list(n, (i) => sock([-46, 0, 44, -20, 26][i], -178 - (i % 2) * 14, 0.8, [150, 176, 200, 160, 190][i], [PALE, L, TAN, L, PALE][i])) : ''}${box('M-84,0 L-100,-160 H100 L84,0Z', L, 7)}${line('M-94,-120 H94 M-90,-80 H90 M-86,-40 H86 M-50,-160 L-42,0 M0,-160 V0 M50,-160 L42,0', 4)}${box('M-110,-150 V-174 H110 V-150Z', TAN, 6)}`, s);
  // 개울: 물속을 옆에서 자른 모습. d 0 맑음 ~ 1 흐림
  const pebbles = (y = 640) => list(13, (i) => oval(30 + i * 98, y - 6 - ((i * 37) % 24), 40 + ((i * 13) % 16), 24 + ((i * 7) % 10), [L, TAN, PALE][i % 3], 5));
  const cutWater = (y, d = 0) => `${P(`M-40,${y} H1240 V715 H-40Z`, `fill="${d ? MID : L}" opacity="${d ? 0.95 : 0.6}"`)}${d ? '' : pebbles()}${d ? list(7, (i) => line(`M${60 + i * 170},${y + 60 + (i % 3) * 70} q30,-34 60,0 q-30,30 -44,4`, 8, TAN)) : [[260, y + 110], [900, y + 80]].map(([x, yy]) => G(x, yy, box('M-26,0 Q0,-20 26,0 L42,-13 V13 L26,0 Q0,20 -26,0Z', K, 1))).join('')}${line(`M-40,${y} q40,-14 80,0 ${'t80,0 '.repeat(15)}`, 8)}`;
  const boat = (x, y, s = 1) => A(G(x, y, `${box('M-60,-8 H60 L36,28 H-36Z', L, 5)}${box('M-26,-8 L0,-58 L26,-8Z', L, 5)}${line('M0,-54 V-10', 3)}`, s), { r: [-4, 4], o: [x, y] });
  const flow = (x, y, w, c = L) => line(`M${x},${y} q${w / 4},-14 ${w / 2},0 t${w / 2},0`, 7, c);
  const splash = (x, y, s = 1) => G(x, y, `${line('M0,0 C-10,-50 -40,-80 -70,-74 M10,0 C6,-60 10,-90 6,-120 M24,0 C34,-50 60,-80 90,-72', 14)}${line('M0,0 C-10,-50 -40,-80 -70,-74 M10,0 C6,-60 10,-90 6,-120 M24,0 C34,-50 60,-80 90,-72', 6, L)}${drop(-90, -96, 0.9)}${drop(-10, -140, 0.9)}${drop(108, -98, 0.9)}`, s);
  const pine = (x, y, s = 1) => G(x, y, `${cap('M-10,0 V-50 H10 V0Z')}${box('M-70,-36 L0,-140 L70,-36Z M-54,-92 L0,-190 L54,-92Z', MID, 5)}`, s);
  // 위에서 아래로 굽이쳐 내려오는 개울(멀리). m: 흐린 곳 1 위 2 아래 3 모두
  const valley = (m = 0) => `${P('M-40,330 C160,240 360,300 560,220 C760,150 980,150 1240,90 V715 H-40Z', `fill="${TAN}"`)}${box('M900,120 C840,210 960,250 860,320 C740,390 560,380 480,470 C420,540 500,640 440,740 H20 C90,620 80,520 200,430 C340,330 600,330 660,260 C710,210 700,170 740,130Z', m ? MID : L, 7)}${[[760, 210, 90], [690, 310, 110], [420, 400, 130], [250, 500, 150], [180, 620, 170]].map(([x, y, w]) => flow(x, y, w, m ? PALE : MID)).join('')}`;
  const arrow = (d, tip, c = RED) => `${line(d, 14, c)}${box(tip, c, 4)}`;
  const heart = (x, y, s) => G(x, y, P('M0,22 C-40,-4 -26,-34 0,-14 C26,-34 40,-4 0,22Z', ink(RED, 4)), s);
  return [
    // 휙! 아빠 → 준서 → 막내 → 보리 → 양말 눈이 내리네
    SC([0, 1, 2, 3, 4], [0, 1, 2, 3, 3], 'day', [0.5, 0.35],
      () => `${home()}${sofa(860, 580, 1.35)}${dad(270, 650, 1.55, { mood: 'flat', arm: [70, -64], arm2: [-52, 50], lean: -4 })}${whoosh(650, 200, 1.3, 14)}${sock(720, 210, 1.15, 40)}${line('M800,240 C860,270 900,300 920,330', 6, MID, 'stroke-dasharray="3 16"')}`,
      () => `${home()}${tv(840, 590, 1.35)}${jun(300, 660, 1.75, { mood: 'flat', arm: [64, -44], arm2: [-34, 46], lean: -5 })}${whoosh(530, 330, 1, 12)}${sock(1130, 610, 1.05, 70, L)}${line('M560,330 C760,130 1100,170 1136,540', 6, RED, 'stroke-dasharray="3 18"')}`,
      () => `${home()}${plant(960, 610, 1.6)}${mak(320, 700, 2.4, { n: 1, mood: 'laugh', arm: [54, -44], arm2: [-54, -44] })}${whoosh(700, 200, 1.1, 6)}${sock(930, 250, 1, 20, PALE)}`,
      () => `${home(560)}${bori(420, 660, 2.7, { sock: 1, hd: -12 })}${line('M640,340 C700,180 800,130 900,170', 7, RED, 'stroke-dasharray="3 18"')}${sock(960, 210, 1.3, 60, L)}${rays(960, 210, 100, 5, -110, 20, 30)}`,
      () => `${home(600)}${list(12, (i) => A(sock([70, 190, 330, 500, 640, 760, 880, 1010, 1120, 270, 930, 1110][i], [110, 330, 170, 130, 90, 190, 340, 130, 300, 430, 500, 490][i], 0.72 + (i % 3) * 0.14, (i * 67) % 360, [PALE, L, TAN][i % 3]), { t: [[0, 0], [i % 2 ? 6 : -6, 18]] }))}${mom(600, 850, 2.5, { n: 1, mood: 'sad', eyes: 'half', mouth: 'flat', arm: [66, 0], arm2: [-66, 0] })}`),
    // 빨래 통에 넣어야지! → 아빠도 던졌잖아요 → 그, 그건 말이지
    SC([5, 6, 7], [4, 5, 6], 'day', [0.5, 0.35],
      () => `${home()}${basket(930, 640, 1.5)}${dad(400, 780, 2.1, { n: 1, mood: 'talk', brow: 'mad', arm: [86, 0], arm2: [-58, 50] })}`,
      () => `${home()}${dad(900, 760, 1.9, { mood: 'wow', look: [-1, 0.4], arm: [50, 40], arm2: [-50, 40] })}${mak(330, 760, 2.3, { n: 1, mood: 'worry', brow: 'up', look: [1, -1], arm: [70, -10], arm2: [-36, 34] })}${G(590, 330, sock(0, 0, 0.9, 20))}${line('M590,250 v-30 M530,280 l-22,-18 M650,280 l22,-18', 8, RED)}`,
      () => `${home(620)}${glow(600, 330, 300)}${dad(600, 850, 2.4, { n: 1, mood: 'worry', look: [-1, 0], arm: [44, -62], arm2: [-56, 50], hd: 6 })}${drop(800, 250, 1.7)}${drop(830, 330, 1.2)}`),
    // 맑은 개울 나들이 → 종이배 → 물속 조약돌이 다 보여!
    SC([8, 9, 10], [7, 8, 9], 'day', [0.6, 0.3],
      () => `${valley()}${[[60, 330, 1.1], [230, 290, 0.9], [1080, 230, 1], [1170, 300, 1.2]].map((a) => pine(...a)).join('')}${dad(760, 640, 0.95, { walk: true, mood: 'laugh', arm: [40, -40], bare: [] })}${mom(880, 650, 0.95, { walk: true, mood: 'kind', bare: [] })}${jun(630, 640, 0.95, { walk: true, mood: 'smile', bare: [] })}${mak(540, 650, 0.95, { walk: true, mood: 'laugh', bare: [] })}${bori(1010, 660, 0.75)}`,
      () => `${dim(pine(120, 330, 1.4) + pine(1080, 330, 1.5), 0.5)}${P('M-40,330 H1240 V440 H-40Z', `fill="${TAN}"`)}${jun(330, 610, 1.6, { mood: 'smile', look: [1, 1], arm: [70, 44] })}${mak(880, 600, 1.8, { mood: 'laugh', arm: [-56, 30], arm2: [-40, -30] })}${P('M-40,520 H1240 V715 H-40Z', `fill="${L}"`)}${line(`M-40,520 q40,-12 80,0 ${'t80,0 '.repeat(15)}`, 7)}${boat(560, 560, 1.4)}${boat(720, 620, 1.2)}${flow(120, 600, 170, MID)}${flow(900, 640, 200, MID)}`,
      () => `${jun(420, 560, 2.1, { n: 1, mood: 'laugh', look: [1, 1], arm: [44, 30], arm2: [-40, 40] })}${cutWater(420)}${boat(860, 408, 1.3)}`),
    // 갑자기 흙탕물 → 조약돌이 안 보여 → 위에서 내려오는 물이야
    SC([11, 12, 13], [10, 11, 12], 'day', [0.35, 0.35],
      () => `${cutWater(300)}${P('M1240,296 H560 C500,330 590,370 520,420 C470,470 600,500 540,560 C500,610 580,650 560,715 H1240Z', `fill="${MID}"`)}${list(8, (i) => line(`M${660 + (i % 4) * 140},${380 + Math.floor(i / 4) * 160 + (i % 2) * 40} q36,-40 72,0 q-36,36 -52,4`, 9, TAN))}${line('M1200,250 H1000 M1030,226 L994,250 L1030,274', 12, RED)}${boat(270, 286, 1.3)}`,
      () => `${mak(560, 500, 2.3, { n: 1, mood: 'worry', look: [0, 1], arm: [44, 10], arm2: [-44, 10] })}${cutWater(430, 1)}${line('M880,330 q0,-44 34,-44 q36,4 30,36 q-6,20 -28,24 v18', 10, RED)}${dot(916, 388, 7, RED)}`,
      () => `${P('M540,720 C640,560 700,420 960,280 C1060,230 1140,220 1240,210 V720Z', `fill="${TAN}"`)}${box('M1130,214 C1000,300 1060,380 940,440 C820,500 880,620 760,740 H1120 C1130,620 1060,560 1160,470 C1220,420 1200,330 1260,240Z', MID, 7)}${flow(960, 480, 120, TAN)}${flow(920, 590, 150, TAN)}${flow(1060, 340, 100, TAN)}${jun(350, 830, 2.35, { n: 1, mood: 'shout', mouth: 'laugh', brow: 'mad', look: [1, -1], arm: [92, -50], arm2: [-36, 44] })}`),
    // 첨벙첨벙 → 아래도 흐려졌어요! → 미안하다! → 윗물이 맑아야
    SC([14, 15, 16, 17], [13, 14, 15, 16], 'day', [0.5, 0.35],
      () => `${dim(pine(100, 360, 1.5) + pine(1110, 360, 1.6), 0.5)}${P('M-40,350 H1240 V715 H-40Z', `fill="${TAN}"`)}${A(dad(430, 640, 1.75, { mood: 'laugh', arm: [70, -60], arm2: [-70, -60], walk: true }), { t: [[0, 0], [0, -14]] })}${A(bori(850, 560, 1.8, { hd: -8 }, -1), { t: [[0, -14], [0, 0]] })}${P('M-40,560 H1240 V715 H-40Z', `fill="${MID}"`)}${splash(240, 590, 1.3)}${splash(620, 590, 1.5)}${splash(1020, 590, 1.2)}${line('M80,650 q30,-26 60,0 M400,660 q30,-26 60,0 M740,650 q30,-26 60,0 M1090,660 q30,-26 60,0', 8, TAN)}`,
      () => `${P('M-40,460 H1240 V715 H-40Z', `fill="${TAN}"`)}${jun(340, 760, 2, { n: 1, mood: 'shout', look: [1, 0], arm: [78, 10], arm2: [-36, 40] })}${mak(150, 700, 1.5, { mood: 'mad', look: [1, 0] })}${dad(880, 720, 1.8, { mood: 'wow', look: [-1, 0], arm: [52, 40], arm2: [-52, 40] })}${box('M1260,560 C1100,590 860,570 700,600 C600,620 560,660 540,730 H1260Z', MID, 7)}${flow(700, 650, 160, TAN)}${flow(980, 630, 160, TAN)}`,
      () => `${glow(540, 330, 300)}${dad(520, 850, 2.4, { n: 1, mood: 'worry', arm: [22, -4], arm2: [-22, -4], hd: 9 })}${drop(730, 270, 1.4)}${bori(1000, 660, 1.6, { hd: 14 }, -1)}`,
      () => `${mom(270, 800, 2.1, { n: 1, mood: 'talk', eyes: 'happy', arm: [74, -34], arm2: [-40, 44] })}<circle cx="830" cy="320" r="276" fill="${L}" stroke="${K}" stroke-width="6" stroke-dasharray="3 14" stroke-linecap="round"/>${G(830, 320, `${box('M-210,-120 H-20 V-60 H40 V60 H100 V170 H-210Z', TAN, 6)}${line('M-180,-132 H-6 V-72 H54 V48 H112 V158 H200', 26)}${line('M-180,-132 H-6 V-72 H54 V48 H112 V158 H200', 15, L)}${[[-150, -190, 1], [-80, -176, 0.7], [150, 96, 1], [196, 118, 0.7]].map(([x, y, s]) => G(x, y, box('M0,-26 L7,-7 L26,0 L7,7 L0,26 L-7,7 L-26,0 L-7,-7Z', L, 5), s)).join('')}`)}`),
    // 가만히 바라보기 → 위가 맑아지자 아래도 → 양말도 나부터였어!
    SC([18, 19, 20], [17, 17, 17], 'day', [0.5, 0.35],
      // 뒷모습
      () => `${valley(1)}${dad(860, 700, 1.9, { back: 1, arm: [48, 60], arm2: [-48, 60] })}`,
      () => `${valley()}${P('M20,740 C90,620 80,520 200,430 L480,470 C420,540 500,640 440,740Z', `fill="${MID}" opacity=".25"`)}${arrow('M800,180 C760,260 700,310 560,340 C400,380 300,450 280,560', 'M250,556 H312 L282,604Z')}${dad(1060, 640, 1.15, { mood: 'smile', look: [-1, 0.6] })}${jun(640, 670, 1, { mood: 'laugh', arm2: [-44, -40] })}${mak(760, 670, 1, { mood: 'laugh', arm: [44, -40], arm2: [-44, -40] })}`,
      () => `${dad(330, 830, 2.2, { n: 1, mood: 'laugh', brow: 'up', arm: [48, -54], arm2: [-56, 50] })}${think(850, 300, 230, `${sock(-100, -60, 1.7, 0)}${sock(40, 20, 1.15, 0, L)}${sock(140, 90, 0.8, 0, TAN)}${line('M-20,-70 q50,-10 60,30 M88,8 q40,0 44,28', 7, RED, 'stroke-dasharray="3 14"')}`, [490, 240])}`),
    // 쏙! → 쏙! 쏙! → 보리도!
    SC([21, 22, 23], [18, 19, 20], 'day', [0.5, 0.4],
      () => `${home(560)}${basket(700, 660, 1.8)}${dad(330, 740, 1.95, { mood: 'smile', look: [1, 0.8], arm: [104, -28], arm2: [-54, 50] })}${sock(610, 300, 1.2, 0)}${line('M560,372 v28 M610,390 v20 M664,372 v28', 8, RED)}`,
      () => `${home(560)}${basket(600, 660, 1.7, 1)}${jun(300, 720, 1.95, { mood: 'smile', look: [1, 0.6], arm: [76, -14] })}${sock(500, 300, 1, 0, L)}${mak(930, 720, 2.1, { mood: 'laugh', arm2: [-72, -36], arm: [36, 30] })}${sock(730, 300, 0.8, 0, TAN)}`,
      () => `${home(560)}${basket(830, 640, 1.3, 3)}${bori(620, 640, 1.5, { sock: 1, hd: -10 })}${sock(706, 512, 0.9, 30, PALE)}${mak(270, 760, 2.4, { n: 1, mood: 'laugh', arm: [56, -30], arm2: [-40, -40] })}`),
    // 윗사람이 바르면 아랫사람도 → 여러분이 바로 윗물
    SC([24, 25], [20, 21], 'day', [0.5, 0.35],
      () => `${box('M-40,300 H380 V420 H720 V520 H1240 V720 H-40Z', TAN, 7)}${line('M-40,292 H392 V412 H732 V512 H1240', 30)}${line('M-40,292 H392 V412 H732 V512 H1240', 18, L)}${dad(190, 280, 0.92, { mood: 'smile', arm: [58, 20], hold: sock(4, 34, 0.7) })}${jun(560, 400, 1, { mood: 'smile', arm: [46, 20], hold: sock(4, 34, 0.6, 0, L) })}${mak(930, 500, 1.15, { mood: 'laugh', arm: [46, 14], hold: sock(4, 34, 0.55, 0, TAN) })}`,
      () => `${glow(600, 320, 320)}${home(600)}${jun(330, 830, 2.3, { mood: 'kind', look: [1, 0.6], arm: [70, -40], hold: sock(4, 36, 0.8, 0, PALE) })}${mak(860, 800, 2.2, { mood: 'laugh', look: [-1, -0.6], arm2: [-72, -34], hold2: sock(-4, 34, 0.6, 0, TAN) })}${heart(620, 200, 1.7)}`),
  ];
};
