// 미운 아이 떡 하나(속담 이야기, 옛날 장터 어귀의 떡집). ko·en: 단계마다 시작하는 본문 줄 번호
// 덕구 — 밤송이처럼 짧게 뻗친 더벅머리, 볼에 긁힌 자국 두 줄, 짝짝이로 걷은 바지, 기운 저고리, 넓은 볼    분이 — 정수리 가르마에 가늘고 긴 댕기머리 하나, 반달 눈썹, 갸름한 얼굴, 붉은 치마, 공깃돌 주머니
// 할머니 — 떡시루만큼 넉넉한 몸집, 가르마 타 쪽 찐 잿빛 머리에 은비녀, 늘 웃는 눈과 볼우물, 앞치마    인절미 — 콩고물 묻은 네모 떡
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
  const collar = (y, w = 15, c = L) => box(`M${w},${y - 4} L-4,${y + 30} L6,${y + 34} L${w + 9},${y + 2}Z M${-w},${y - 4} L6,${y + 34} L-6,${y + 36} L${-w - 9},${y + 2}Z`, c, 3.4);
  const tie = (y, c = K) => line(`M2,${y} q-12,12 -5,28 M2,${y} q14,8 13,22`, 5, c);
  const dkHead = (o) => `${ears(44, 8, 11)}${skull(44, 36, 34, 0.9)}${box('M-45,2 L-58,-10 L-46,-16 L-60,-34 L-40,-34 L-46,-58 L-26,-48 L-22,-70 L-6,-52 L4,-72 L14,-52 L30,-66 L32,-46 L52,-50 L44,-32 L60,-26 L46,-14 L56,-4 L44,2 C40,-18 26,-24 14,-20 L8,-28 L0,-18 L-10,-28 L-16,-18 C-30,-22 -40,-14 -45,2Z', K, 2)}${mug({ my: 21, e: 18, bw: 6, ...o })}${line('M-4,7 q4,4 8,0', 3.6)}${line('M24,14 l12,-5 M26,21 l12,-5', 3)}${o.puff ? dot(-30, 20, 11, L, 4) + dot(30, 20, 11, L, 4) : ''}`;
  const dk = put((o) => fig({ w: 28, hw: 31, leg: 42, tor: 50, c: TAN, c2: MID, sleeve: 66, pants: 70, foot: L, hy: -31, aw: 17, lw: 19, over: `${collar(-90)}${tie(-60)}${box('M10,-58 h18 v16 h-18Z', L, 3)}${line('M12,-54 l4,4 M20,-54 l4,4', 2.6)}`, ...o, head: dkHead(o) }), '덕구', 184);
  const braidB = `${line('M-28,16 C-48,34 -44,66 -52,104', 15)}${line('M-42,34 l-10,2 M-46,52 l-10,1 M-46,70 l-11,0 M-49,88 l-10,-2', 3, L)}${box('M-60,100 L-44,102 L-42,132 L-52,122 L-64,130Z', RED, 3.4)}`;
  const buHead = (o) => `${ears(36, 8, 8)}${skull(36, 38, 42, 0.45)}${cap('M-37,8 C-46,-58 46,-58 37,8 C34,-12 20,-26 0,-38 C-20,-26 -34,-12 -37,8Z')}${line('M0,-38 V-48', 3, L)}${mug({ my: 24, e: 14, er: 5.6, ...o })}${dot(-22, 20, 5.5, RED)}${dot(22, 20, 5.5, RED)}${line('M-20,-6 l-6,-4 M20,-6 l6,-4', 2.8)}`;
  const bu = put((o) => fig({ w: 20, hw: 23, leg: 48, tor: 44, skirt: 34, c: L, c2: RED, sleeve: 80, pants: 0, foot: K, hy: -36, aw: 14, lw: 12, over: `${collar(-88, 13, PALE)}${tie(-60, RED)}`, under: G(0, -112, braidB), ...o, head: buHead(o) }), '분이', 178);
  const haHead = (o) => `${line('M22,30 L78,18', 9)}${line('M22,30 L78,18', 3.6, L)}${oval(52, 22, 18, 16, GY, 4.6)}${line('M42,18 q10,-8 20,0', 3)}${ears(44, 8, 10)}${skull(45, 40, 38, 0.85)}${box('M-44,0 C-52,-60 52,-60 44,0 C36,-18 18,-26 0,-34 C-18,-26 -36,-18 -44,0Z', GY, 4.6)}${line('M-28,-20 Q-18,-38 -2,-44 M28,-20 Q18,-38 2,-44 M-38,-14 Q-34,-30 -22,-38 M38,-14 Q34,-30 22,-38', 3)}${line('M0,-46 V-34', 4, L)}${mug({ my: 22, e: 17, bw: 5, eyes: 'happy', ...o })}${line('M-34,18 q-6,6 -1,11 M34,18 q6,6 1,11', 3.4)}${line('M-3,10 q3,3 6,0', 3)}`;
  const ha = put((o) => fig({ egg: true, w: 40, hw: 48, leg: 32, tor: 78, skirt: 20, c: PALE, c2: MID, sleeve: 74, pants: 0, foot: K, hy: -30, aw: 22, lw: 16, over: `${collar(-108, 18)}${box('M-36,-66 Q0,-58 36,-66 L48,-10 Q0,2 -48,-10Z', L, 4)}${line('M-36,-66 Q-50,-64 -54,-60 M36,-66 Q50,-64 54,-60', 6)}`, ...o, head: haHead(o) }), '할머니', 200);
  // ── 물건·곳 ──
  const inj = (x, y, s = 1, r = 0, bite = false) => G(x, y, `${box(bite ? 'M-34,-16 Q-32,-24 -22,-24 H4 Q0,-12 10,-8 Q8,4 20,6 Q22,16 32,16 V18 Q32,24 24,24 H-26 Q-36,24 -36,12Z' : 'M-36,-14 Q-34,-24 -22,-24 H24 Q36,-24 36,-12 V12 Q36,24 24,24 H-26 Q-36,24 -36,12Z', PALE, 5)}${[[-22, -10], [-6, 2], [bite ? -12 : 12, -12], [-24, 10], [8, 14], [bite ? -2 : 24, bite ? 14 : 4], [-10, 16]].map(([a, b]) => dot(a, b, 3.4, MID)).join('')}`, s, 1, r);
  const gong = (x, y, r = 14) => dot(x, y, r, L, 5) + line(`M${x - r * 0.4},${y - r * 0.2} q${r * 0.3},${-r * 0.4} ${r * 0.6},${-r * 0.2}`, 3);
  const ground = (y = 590, c = TAN) => cap(`M-40,${y} H1240 V715 H-40Z`, c) + line(`M-40,${y} H1240`, 6);
  const steam = (x, y, s = 1) => G(x, y, A(line('M-26,0 q-18,-24 0,-46 q18,-24 0,-48 M22,-6 q-18,-24 0,-46 q18,-24 0,-48', 10, L) + line('M-26,0 q-18,-24 0,-46 q18,-24 0,-48 M22,-6 q-18,-24 0,-46 q18,-24 0,-48', 4, MID), { t: [[0, 0], [6, -10]] }), s);
  // 떡집: 초가지붕, 앞이 트인 가게와 좌판. inner 는 가게 안 인물
  const shop = (x, y, s = 1, inner = '') => G(x, y, `${box('M-230,0 V-230 H230 V0Z', MID, 7)}${box('M-250,0 V-230 H-218 V0Z M218,0 V-230 H250 V0Z', TAN, 5)}${inner}${box('M-240,0 V-86 H240 V0Z', TAN, 6)}${line('M-240,-46 H240 M-120,-46 V0 M0,-46 V0 M120,-46 V0', 4)}${box('M-256,-100 H256 V-80 H-256Z', PALE, 6)}${[-170, -110, 110, 170].map((a) => inj(a, -118, 0.8)).join('')}${inj(-140, -150, 0.8)}${inj(140, -150, 0.8)}${box('M-330,-210 C-300,-320 -160,-390 0,-390 C160,-390 300,-320 330,-210 C200,-236 -200,-236 -330,-210Z', TAN, 8)}${line('M-240,-250 q20,-50 70,-84 M-120,-256 q10,-60 40,-104 M0,-258 V-370 M120,-256 q-10,-60 -40,-104 M240,-250 q-20,-50 -70,-84', 4)}`, s);
  const hut = (x, y, s = 1) => G(x, y, `${box('M-90,0 V-74 H90 V0Z', PALE, 5)}${box('M-24,0 V-58 H24 V0Z', L, 4)}${line('M0,0 V-58 M-24,-30 H24', 3)}${box('M-130,-62 C-120,-110 -60,-142 0,-142 C60,-142 120,-110 130,-62 C60,-76 -60,-76 -130,-62Z', TAN, 6)}`, s);
  const grass = (x, y, s = 1, n = 6, c = K) => list(n, (i) => A(P(`M${x + i * 26 * s - 8},${y} Q${x + i * 26 * s - 10},${y - 60 * s} ${x + (i * 26 - 24 + (i % 3) * 24) * s},${y - (90 + (i % 2) * 40) * s} Q${x + i * 26 * s + 10},${y - 40 * s} ${x + i * 26 * s + 10},${y}Z`, `fill="${c}"`), { r: [-3, 4], o: [x + i * 26 * s, y] }));
  const heart = (x, y, s = 1, c = RED) => G(x, y, P('M0,24 C-42,-4 -28,-36 0,-14 C28,-36 42,-4 0,24Z', ink(c, 4)), s);
  const armB = (d, c = L, w = 60) => line(d, w + 14) + line(d, w, c);
  const kids = (i, o) => fig({ w: 22, hw: 24, leg: 40, tor: 46, c: [L, MID][i], c2: [MID, L][i], sleeve: 76, foot: L, skirt: i ? 30 : 0, over: collar(-86), ...o, head: `${i ? '' : line('M26,14 C48,28 42,52 50,76', 14) + box('M42,72 L58,72 L64,98 L51,89 L40,98Z', MID, 3.4)}${skull([34, 38][i], 36, [38, 34][i], 0.6)}${cap('M-39,4 C-46,-56 46,-56 39,4 C30,-14 14,-24 0,-28 C-14,-24 -30,-14 -39,4Z')}${mug({ my: 19, ...o })}` });
  return [
    // 장터 어귀의 떡집 → 구수한 냄새를 따라 모인 아이들
    SC([0, 1], [0, 0], 'day', [0.5, 0.3],
      () => `${far(400, 0.35)}${ground(470)}${hut(130, 480, 0.8)}${hut(1070, 480, 0.9)}${hut(300, 470, 0.6)}${shop(640, 590, 0.95, G(0, -30, ha(0, 0, 1.15, { mood: 'kind' })))}${steam(440, 440, 0.9)}`,
      () => `${ground(560)}${shop(870, 600, 1.05, G(0, -30, ha(0, 0, 1.15, { mood: 'laugh' })))}${A(line('M690,420 C600,360 560,440 480,390 C420,350 380,400 330,370', 13, L) + line('M690,420 C600,360 560,440 480,390 C420,350 380,400 330,370', 5, MID), { t: [[0, 0], [-8, -8]] })}${bu(410, 660, 1.35, { mood: 'laugh', look: [1, 0], arm: [40, 10] })}${G(250, 660, kids(0, { mood: 'kind', walk: true, arm: [44, 0] }), 1.3)}${G(100, 660, kids(1, { mood: 'laugh', walk: true, arm: [44, 0] }), 1.25)}`),
    // 덕구가 공깃돌을 흩어 놓았어요! → 메롱!
    SC([2, 3], [1, 2], 'day', [0.5, 0.35],
      () => `${ground(620)}${bu(440, 700, 2.45, { n: 1, mood: 'mad', mouth: 'open', arm: [66, 0], arm2: [-54, 34], look: [1, 0] })}${[[660, 640], [740, 664], [800, 636], [870, 660], [930, 638]].map(([x, y]) => gong(x, y, 17)).join('')}${dk(1050, 650, 1, { walk: true, lean: 14, mood: 'laugh' })}${line('M950,540 h-60 M940,580 h-70 M950,616 h-46', 7, MID)}`,
      () => `${ground(630)}${dk(560, 730, 2.9, { n: 1, mood: 'laugh', eyes: 'tight', brow: 'up', mouth: 'tongue', arm: [58, -34], arm2: [-58, -34], hd: 8 })}${line('M340,230 q-24,-6 -36,14 M330,270 q-24,0 -32,20 M790,230 q24,-6 36,14 M800,270 q24,0 32,20', 8, RED)}`),
    // 제일가는 심술꾸러기 → 줄 감추고, 빨랫줄 흔들고, 문 두드리고 달아남
    SC([4, 5], [3, 3], 'day', [0.5, 0.35],
      () => `${far(330, 0.35)}${ground(470)}${[[120, 480, 0.8], [330, 470, 0.7], [900, 475, 0.75], [1100, 480, 0.85]].map(([x, y, s]) => hut(x, y, s)).join('')}${dk(600, 640, 2, { mood: 'smile', brow: 'mad', arm: [30, 40], arm2: [-30, 40], look: [1, 0], walk: true })}${line('M430,300 q-20,-18 -40,0 M770,300 q20,-18 40,0', 8, MID)}`,
      () => `${line('M400,-10 V715 M800,-10 V715', 9)}${ground(600)}${line('M400,-10 V715 M800,-10 V715', 9)}${dk(200, 660, 1.5, { mood: 'smile', brow: 'mad', arm: [14, 40], arm2: [-14, 40], look: [1, 0], under: line('M-20,-60 C-80,-50 -90,0 -50,20 C-20,30 -70,50 -84,30', 9, RED) })}${line('M430,230 Q600,290 770,220', 6)}${A(`${box('M470,246 h70 v90 l-20,16 h-50Z', L, 5)}${box('M600,256 h40 l10,90 h-26 l-6,-50 l-6,50 h-26Z', PALE, 5)}${box('M690,244 h54 v70 h-54Z', TAN, 5)}`, { r: [-3, 5], o: [600, 240] })}${dk(600, 680, 1.35, { mood: 'laugh', arm: [40, -70], arm2: [-40, -70] })}${box('M830,600 V260 H960 V600Z', PALE, 7)}${line('M895,260 V600 M830,340 H960 M830,430 H960 M830,520 H960', 4)}${line('M980,380 q14,14 0,30 M1000,366 q24,28 0,58', 7, RED)}${dk(1090, 660, 1.35, { mood: 'laugh', walk: true, lean: 14, arm: [44, 0], arm2: [-44, 10] })}`),
    // 덕구야, 이리 오너라 → 자라처럼 목을 움츠림
    SC([6, 7], [4, 5], 'day', [0.5, 0.35],
      () => `${ground(630)}${ha(420, 790, 2.5, { n: 1, mood: 'smile', eyes: 'dot', mouth: 'open', look: [1, 0], arm: [92, 0] })}${dk(1010, 660, 1.25, { mood: 'wow', look: [-1, 0] })}`,
      () => `${glow(600, 340, 330)}${ground(630)}${dk(600, 760, 2.9, { mood: 'tight', eyes: 'tight', brow: 'sad', mouth: 'flat', hy: -12, arm: [12, 10], arm2: [-12, 10] })}${line('M390,330 q-18,10 -10,34 M360,320 q-26,20 -12,60 M810,330 q18,10 10,34 M840,320 q26,20 12,60', 8, MID)}${G(960, 200, `${box('M-90,40 C-90,-30 60,-40 80,40Z', MID, 6)}${line('M-50,36 L-30,-2 L10,-6 L40,36', 4)}${oval(96, 26, 22, 16, TAN, 5)}${dot(102, 22, 4)}${oval(-60, 48, 18, 9, TAN, 5)}${oval(48, 48, 18, 9, TAN, 5)}`, 0.95)}`),
    // 너는 하나 더 가져가거라(이 이야기의 그림) → 저한테 떡을 더 주신다고요? → 왜 떡을 더 주세요?
    SC([8, 9, 10], [6, 7, 8], 'day', [0.5, 0.35],
      () => `${glow(600, 340, 340)}${ground(650)}${ha(260, 850, 2.7, { n: 1, mood: 'kind', mouth: 'open', look: [1, 0], arm: [108, -14], hold: inj(10, -24, 0.95), arm2: [-60, 50] })}${dk(950, 760, 2.5, { mood: 'wow', mouth: 'flat', look: [-1, 0], arm2: [-66, 4], hold2: inj(-6, -22, 0.95), arm: [44, 40] })}${line('M590,330 C650,290 700,300 740,360 M706,350 L744,370 L754,326', 10, RED)}`,
      () => `${ground(630)}${dk(600, 750, 2.9, { n: 1, mood: 'wow', mouth: 'open', arm: [44, 6], arm2: [-44, 6], hold: inj(0, -20, 0.8), hold2: inj(0, -20, 0.8) })}${rays(600, 270, 260, 6, -165, -15, 34, RED, 9)}`,
      () => `${ground(630)}${ha(930, 790, 2.05, { mood: 'smile', look: [-1, 0] })}${bu(420, 730, 2.75, { n: 1, mood: 'mad', mouth: 'open', look: [1, -0.4], arm: [58, 20], arm2: [-50, 20] })}`),
    // 미운 아이 떡 하나 더 → 잘해 주면 마음이 풀리거든 → 말없이 우물우물
    SC([11, 12, 13], [9, 10, 11], 'day', [0.5, 0.35],
      () => `${ground(630)}${ha(420, 800, 2.6, { n: 1, mood: 'laugh', arm: [70, 0], hold: inj(8, -24, 0.7), arm2: [-60, 40] })}${bu(900, 710, 1.7, { mood: 'flat', look: [-1, -0.4] })}`,
      () => `${wall(PALE, 0.4)}${ha(1060, 720, 1.5, { n: 1, mood: 'kind', mouth: 'open', arm2: [-74, -10] })}${line('M470,40 V640', 7, MID, 'stroke-dasharray="4 20"')}${G(230, 330, `${box('M0,90 C-150,0 -110,-120 0,-50 C110,-120 150,0 0,90Z', MID, 8)}${line('M-70,-50 L-20,0 L-60,20 M60,-60 L20,-10 L70,20 M0,50 L-10,10', 7, L)}${list(8, (i) => { const a = i * 45 * Math.PI / 180; return line(`M${120 * Math.cos(a)},${110 * Math.sin(a)} l${22 * Math.cos(a)},${22 * Math.sin(a)}`, 9); })}`, 1)}${heart(720, 330, 3.8)}${line('M560,120 q26,-18 50,0 t50,0 M790,110 q26,-18 50,0 t50,0 M590,560 q26,-18 50,0 t50,0', 8, L)}${inj(450, 520, 1.1)}${line('M400,430 H540 M510,404 L546,430 L510,456', 10, RED)}`,
      () => `${ground(630)}${dk(600, 760, 3, { mood: 'flat', brow: 'sad', puff: true, look: [0, 1], arm: [58, -6], hold: inj(16, -10, 0.8, 0, true), arm2: [-20, 40] })}${A(line('M430,430 q-14,10 0,22 M770,430 q14,10 0,22', 7, MID), { t: [[0, 0], [0, 6]] })}`),
    // 공깃돌은 왜 흩어 놓았니? → 나도 같이 놀고 싶은데 → 분이의 눈이 동그래짐
    SC([14, 15, 16], [12, 13, 13], 'dusk', [0.5, 0.35],
      () => `${ground(620)}${ha(410, 680, 1.95, { n: 1, sit: 'floor', mood: 'smile', eyes: 'dot', mouth: 'open', look: [1, 0.4], arm: [80, 10] })}${dk(730, 700, 1.7, { sit: 'floor', mood: 'sad', look: [0, 1] })}${bu(1060, 690, 1.3, { mood: 'flat', look: [-1, 0] })}`,
      () => `${ground(640)}${dk(340, 750, 2.4, { n: 1, mood: 'sad', mouth: 'open', look: [0, 1], hd: 8, arm: [12, 30], arm2: [-12, 30] })}${think(850, 290, 245, `${bu(-90, 90, 0.95, { sit: 'floor', mood: 'laugh', arm: [40, 20] })}${G(10, 60, kids(0, { sit: 'floor', mood: 'laugh' }), 0.95)}${[[-60, 110], [-30, 124], [0, 112]].map(([x, y]) => gong(x, y, 9)).join('')}${line('M70,-120 V150', 5, MID, 'stroke-dasharray="4 14"')}${dk(150, 100, 0.95, { mood: 'sad', look: [-1, 0] })}`, [500, 350])}`,
      () => `${glow(500, 330, 330)}${ground(640)}${bu(520, 750, 3, { mood: 'wow', mouth: 'flat', look: [1, 0], arm: [14, 14], arm2: [-14, 14] })}${dk(1010, 720, 1.5, { n: 1, mood: 'sad', look: [-1, 1], hd: -8 })}`),
    // 놀자고 말을 하지, 장난은 싫었어 → 미안해, 다 주워 올게
    SC([17, 18], [14, 15], 'dusk', [0.5, 0.35],
      () => `${ground(640)}${bu(430, 740, 2.6, { n: 1, mood: 'talk', brow: 'sad', arm: [60, 24], arm2: [-44, 40], look: [1, 0] })}${dk(880, 740, 2, { mood: 'sad', look: [-1, 0.6] })}`,
      () => `${ground(640)}${dk(600, 760, 2.8, { n: 1, mood: 'sad', mouth: 'open', hd: 10, lean: 8, arm: [14, 44], arm2: [-14, 44], look: [0, 1] })}`),
    // 풀숲을 뒤져 공깃돌 다섯 개 → 품에서 남은 인절미 하나
    SC([19, 20], [16, 17], 'dusk', [0.5, 0.4],
      () => `${far(340, 0.35)}${ground(470)}${dk(600, 700, 2.2, { mood: 'laugh', eyes: 'dot', look: [0, 1], arm: [76, 4], arm2: [-60, 30], hold: G(8, -22, [[-26, 0], [0, 4], [26, 0], [-13, -22], [13, -22]].map(([x, y]) => gong(x, y, 13)).join('')) })}${grass(40, 700, 1.9, 7)}${grass(820, 700, 1.9, 8)}${grass(420, 720, 1.1, 14)}`,
      () => `${glow(600, 350, 330)}${ground(640)}${dk(560, 760, 2.9, { n: 1, mood: 'smile', brow: 'sad', arm: [66, 16], hold: inj(8, -22, 0.85), arm2: [-6, 30], look: [1, 0] })}`),
    // 이거 너 먹어 → 콩고물이 다 묻었네, 반씩 → 멋쩍게 웃으며 옆에 앉음
    SC([21, 22, 23], [18, 18, 18], 'dusk', [0.5, 0.35],
      () => `${ground(640)}${dk(390, 740, 2.4, { n: 1, mood: 'talk', brow: 'sad', arm: [84, 6], hold: inj(12, -22, 0.8), look: [1, 0] })}${bu(830, 730, 2.3, { mood: 'wow', look: [-1, 0], arm2: [-44, 20] })}${N('분이', 830, 300)}`,
      () => `${ground(640)}${bu(560, 740, 2.8, { n: 1, mood: 'laugh', arm: [62, 6], arm2: [-62, 6], hold: inj(4, -16, 0.6, 14, true), hold2: G(0, 0, inj(-4, -16, 0.6, 14, true), 1, -1) })}${list(12, (i) => dot(330 + ((i * 137) % 470), 440 + ((i * 71) % 140), 5 + (i % 3), MID))}`,
      () => `${shop(990, 560, 0.7)}${ground(560)}${bu(410, 690, 2, { n: 1, sit: 'floor', mood: 'laugh', arm: [20, 20], hold: inj(-6, -10, 0.5, 0, true) })}${dk(700, 700, 2.05, { sit: 'floor', mood: 'kind', brow: 'sad', hot: true, arm: [40, -60], arm2: [-26, 20], hold2: inj(6, -10, 0.5, 0, true) })}${[[520, 670], [560, 684], [545, 654], [585, 662], [600, 690]].map(([x, y]) => gong(x, y, 11)).join('')}`),
    // 떡집 앞에서 들리는 덕구의 웃음소리
    SC([24], [19], 'day', [0.5, 0.35],
      () => `${far(380, 0.3)}${ground(520)}${shop(880, 580, 0.95, G(0, -30, ha(0, 0, 1.15, { mood: 'laugh' })))}${bu(180, 660, 1.35, { sit: 'floor', mood: 'laugh', arm: [44, -30] })}${dk(360, 664, 1.4, { sit: 'floor', mood: 'laugh', arm: [40, -40], arm2: [-40, -40] })}${G(540, 664, kids(0, { sit: 'floor', mood: 'laugh', arm2: [-44, -10] }), 1.3)}${A([[230, 400], [270, 360], [310, 396], [420, 380], [460, 420]].map(([x, y]) => gong(x, y, 12)).join(''), { t: [[0, 0], [0, 30]] })}${line('M300,300 q24,-20 48,0 M372,290 q24,-20 48,0', 0.1)}`),
    // 미운 사람일수록 더 따뜻하게 → 어려울 때는 어른에게
    SC([25, 26], [20, 21], 'dusk', [0.5, 0.35],
      () => `${ground(620)}${bu(300, 710, 2, { mood: 'kind', arm: [70, -6], hold: G(6, -26, heart(0, 0, 1)), look: [1, 0] })}${dk(890, 710, 2, { mood: 'wow', look: [-1, 0], arm2: [-60, 10] })}${[[540, 300, 0.7], [620, 260, 1], [710, 300, 1.4]].map(([x, y, s]) => heart(x, y, s)).join('')}`,
      () => `${glow(600, 330, 350)}${ground(630)}${ha(640, 760, 2.3, { sit: 'floor', mood: 'kind', arm: [80, 40], arm2: [-84, 20], look: [-1, 0] })}${bu(290, 710, 1.8, { sit: 'floor', mood: 'worry', look: [1, -1], arm: [20, 14] })}${dk(1010, 720, 1.75, { sit: 'floor', mood: 'smile', look: [-1, -0.6] })}`),
  ];
};
