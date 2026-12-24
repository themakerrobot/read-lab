// 관포지교(중국 옛 책 사기, 춘추 시대 제나라). ko·en: 단계마다 시작하는 본문 줄 번호
// 관중 — 마르고 껑충함, 홀쭉한 볼과 뾰족한 염소수염, 끈 풀린 비스듬한 상투, 어깨를 기운 옷(재상이 되면 같은 얼굴에 관과 넓은 소매)
// 포숙 — 둥글고 다부짐, 웃는 실눈, 말린 콧수염, 네모난 두건, 허리에 붉은 끈 달린 옥고리    이웃 — 매부리코에 처진 콧수염, 입을 가리고 수군댐
// 환공 — 떡 벌어진 어깨, 짧고 짙은 구레나룻 수염, 골 진 높은 금관과 비녀, 붉은 띠에 큰 청동 고리    돈은 제나라의 칼 모양 돈
import animals from './kit-animals.js';
import stage from './kit-stage.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, at, fist } = k;
  const TAN = '#c8a05a', MID = '#7d5a30';
  const st = stage(k);
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 3) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const dot = (x, y, r, c = L, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
  const oval = (x, y, rx, ry, c = L, sw = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(c, sw)}/>`;
  const earth = (y = 580, c = K) => P(`M-40,${y} C240,${y - 12} 440,${y + 8} 660,${y} C880,${y - 8} 1060,${y + 8} 1240,${y - 6} V715 H-40Z`, `fill="${c}"`);
  const floor = (y = 590, c = MID) => P(`M-40,${y} H1240 V715 H-40Z`, `fill="${c}"`);
  const wall = (c = TAN, o = 0.5) => P('M-40,-40 H1240 V715 H-40Z', `fill="${c}" opacity="${o}"`);
  const glow = (x, y, r, o = 0.5) => dot(x, y, r, L, `opacity="${o}"`);
  const blob = (l, c, sw = 2.6) => l.map(([x, y, r]) => dot(x, y, r, c, `stroke="${K}" stroke-width="${sw * 2}"`)).join('') + l.map(([x, y, r]) => dot(x, y, r, c)).join('');
  const rays = (x, y, r, n = 7, a0 = -160, a1 = -20, l = 40, c = RED, sw = 8) => A(Array.from({ length: n }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a); return line(`M${(x + r * C).toFixed(1)},${(y + r * S).toFixed(1)} L${(x + (r + l) * C).toFixed(1)},${(y + (r + l) * S).toFixed(1)}`, sw, c); }).join(''), { s: [1, 1.05], o: [x, y] });
  const SC = (ko, en, sky, light, ...f) => ({ ko, en, sky, light, draw: () => f[at.step]() }); // 장면 하나: 단계마다 그림 하나
  const collar = (c = L) => P('M-14,-153 L8,-112 L0,-106 L-20,-146Z M18,-153 L-6,-104 L2,-98 L24,-146Z', ink(c, 2.4)); // 엇갈린 깃
  const hem = (c = K, w = 1) => line(`M${-20 * w},-94 L${-37 * w},-9 H${38 * w} M${4 * w},-94 L${13 * w},-9`, 7, c); // 긴 옷 가장자리
  const white = P('M-21,3 C-31,-18 -15,-33 4,-33 C23,-33 35,-18 29,3 C26,-10 18,-17 5,-19 C-6,-17 -17,-10 -21,3Z', ink(L, 2.4)) + line('M-13,-23 L-8,-17 M21,-24 L15,-17', 1.8); // 흰머리
  const sleeve = (s, e, c, sw) => { const f = e[0] >= s[0] ? 1 : -1; return P(`M${s[0] - 9 * f},${s[1] - 6} L${e[0] + 3 * f},${e[1] - 11} L${e[0] + 2 * f},${e[1] + 36} C${e[0] - 12 * f},${e[1] + 44} ${(s[0] + e[0]) / 2 - 4 * f},${Math.max(s[1], (s[1] + e[1]) / 2) + 34} ${s[0] - 4 * f},${s[1] + 24}Z`, c === K ? `fill="${K}" stroke="${L}" stroke-width="2.4" stroke-linejoin="round"` : ink(c, sw)); }; // 넓은 소매
  // 사람 하나(앞을 보는 얼굴): 발끝 원점. skirt 긴 옷/바지, c·c2 위아래 짙기, w 너비, h 키, arm·arm2 손끝, wide 넓은 소매, bro 평소 눈썹, clasp 두 손 모음, sit·kneel·out 앉기
  const doll = (o = {}) => {
    const { skirt = true, c = K, c2 = c, w = 1, h = 1, arm = [40, -84], arm2 = [-40, -84], hold = '', hold2 = '', hd = 0, lean = 0, walk = false, sit = false, kneel = false, out = false, big = 1.45, wide = false, clasp = false, back = '', front = '', hat = '', deco = '', low = '', cape = '', hose = L, bro, brow = ['angry', 'sad', 'cry', 'surprise'].includes(o.mood) ? undefined : bro, ...f } = o;
    const ed = (q) => (q === K ? `fill="${K}" stroke="${L}" stroke-width="2" stroke-linejoin="round"` : ink(q, 3.2)), sm = (q) => (q === K ? L : K), W = (x) => +(x * w).toFixed(1), S1 = [W(17), -132], S2 = [W(-17), -132];
    const limbO = (s, e, it) => {
      const [dx, dy] = [e[0] - s[0], e[1] - s[1]], d = Math.hypot(dx, dy) || 1, b = Math.sqrt(Math.max(0, 70 * 70 - d * d)) * 0.5, q = dy > 20 && dx * s[0] > 0 && Math.abs(dx) < 45 ? (s[0] > 0 ? -1 : 1) : (Math.abs(dx / d) < 0.35 ? s[0] * -dy > 0 : dx > 0) ? 1 : -1, m = [s[0] + dx / 2 - (dy / d) * b * q, s[1] + dy / 2 + (dx / d) * b * q];
      const r = `M${s} Q${m[0].toFixed(1)},${m[1].toFixed(1)} ${e}`;
      return `${it ? G(e[0], e[1], it) : ''}${wide ? sleeve(s, e, c, 3.2) : line(r, 20, c === K ? L : K) + line(r, c === K ? 16 : 14, c)}${fist(e[0], e[1], 9.5)}`;
    };
    const both = clasp ? P(`M${W(-24)},-140 L${W(-34)},-96 L-16,-74 L4,-80 L24,-74 L${W(36)},-96 L${W(26)},-140 L16,-112 H-10Z`, ed(c)) + line('M4,-108 V-82', 2.6, sm(c)) + fist(4, -110, 10) : '';
    const dn = out ? 74 : sit || kneel ? 42 : 0;
    const shoe = (x, y = 0) => P(`M${x - 9},${y - 12} H${x + 8} C${x + 18},${y - 10} ${x + 24},${y - 6} ${x + 22},${y} H${x - 10}Z`, ed(K));
    const leg = (x, r) => { const d = P(`M${x - 8},-48 H${x + 8} L${x + 7},-8 H${x - 7}Z`, ink(hose, 2.8)) + P(`M${x - 13},-76 H${x + 13} L${x + 11},-34 H${x - 11}Z`, ed(c2)) + shoe(x); return walk ? A(d, { o: [x * 0.3, -70], r }) : d; };
    const under = out ? line('M-4,-20 L30,-30 L58,-9', 24, sm(c2)) + line('M-4,-20 L30,-30 L58,-9', 20, c2) + line('M0,-14 H100', 25, K) + line('M0,-14 H60', 20, c2) + line('M66,-14 H98', 19, hose) + G(110, -12, shoe(0), 1, 1, -80) : skirt
      ? (dn ? P(`M${W(-18)},-58 C${W(-54)},-50 ${W(-64)},-20 ${W(-62)},0 H${W(68)} C${W(72)},-26 ${W(56)},-54 ${W(20)},-58Z`, ed(c2)) + line(`M${W(-20)},-44 C${W(-32)},-30 ${W(-34)},-18 ${W(-34)},-8 M${W(16)},-46 C${W(34)},-34 ${W(38)},-20 ${W(38)},-8`, 2.6, sm(c2))
        : (walk ? A(shoe(-20), { o: [0, -60], r: [-10, 10] }) + A(shoe(16), { o: [0, -60], r: [10, -10] }) : shoe(-22) + shoe(14)) + P(`M${W(-19)},-100 C${W(-30)},-72 ${W(-36)},-34 ${W(-40)},-6 C${W(-20)},1 ${W(20)},1 ${W(41)},-6 C${W(38)},-34 ${W(33)},-72 ${W(21)},-100Z`, ed(c2)) + line(`M${W(-4)},-98 C${W(8)},-66 ${W(14)},-34 ${W(12)},-4`, 2.6, sm(c2)))
      : sit ? line('M-6,-46 H40 V-22', 27, sm(c2)) + line('M-6,-46 H40 V-22', 23, c2) + line('M40,-18 V-8', 15, K) + line('M40,-18 V-8', 10, hose) + shoe(40)
        : kneel ? line('M-6,-44 L-12,-10 L-46,-8', 25, sm(c2)) + line('M-6,-44 L-12,-10 L-46,-8', 21, c2) + line('M6,-46 L42,-44 V-10', 25, sm(c2)) + line('M6,-46 L42,-44 V-14', 21, c2) + shoe(40)
          : leg(-14, [-16, 14]) + leg(14, [14, -16]);
    const top = skirt ? P(`M${W(-20)},-150 C${W(-28)},-130 ${W(-22)},-110 ${W(-18)},-96 H${W(20)} C${W(24)},-110 ${W(30)},-130 ${W(22)},-150 C10,-157 -8,-157 ${W(-20)},-150Z`, ed(c))
      : P(`M${W(-22)},-150 C${W(-32)},-126 ${W(-34)},-96 ${W(-42)},${dn ? -78 : -52} H${W(44)} C${W(36)},-96 ${W(34)},-126 ${W(24)},-150 C10,-157 -8,-157 ${W(-22)},-150Z`, ed(c)) + line(`M${W(-32)},-86 H${W(34)}`, 7, c === K ? L : K) + line(`M${W(6)},-108 L${W(16)},${dn ? -80 : -56}`, 2.4, sm(c));
    const up = arm && arm[1] <= -146;
    return `<g transform="scale(1,${h})">${cape}${under}${low}<g transform="translate(0,${dn}) rotate(${lean},0,-98)">${clasp || !arm2 ? '' : limbO(S2, arm2, hold2)}${top}${deco}${!up && !clasp && arm ? limbO(S1, arm, hold) : ''}${both}<g transform="translate(-2,-187) scale(${big},${+(big / h).toFixed(3)}) rotate(${hd - lean * 0.5})">${k.head({ view: 'front', hair: 'none', brow, ...f }, { back, front, hat })}</g>${up && !clasp ? limbO(S1, arm, hold) : ''}</g></g>`;
  };
  const W = (n, x, y, g, s = 1, f = 1, top = 250) => `${G(x, y, g, s, f)}${n ? N(n, x, Math.max(80, y - top * s)) : ''}`; // 인물과 이름표
  const an = animals(k);
  const jade = line('M10,-96 V-74', 4, RED) + dot(10, -64, 9, L, `stroke="${K}" stroke-width="3"`) + dot(10, -64, 3, K);
  const goat = P('M1,23 C-4,36 2,50 8,56 C12,48 16,36 13,23 C10,26 5,26 1,23Z', ink(K, 1.6));
  const knot2 = P('M2,-29 C0,-52 32,-50 24,-28Z', ink(K, 1.6)) + line('M2,-28 L24,-28', 5, TAN) + line('M4,-28 C-8,-30 -18,-24 -26,-10', 4, TAN);
  const gwan = (o = {}) => doll({ w: 0.92, h: 1.12, c: TAN, c2: MID, face: 'hollow', bro: 'soft', hair: 'up', hat: knot2, front: goat, deco: collar(L) + P('M-22,-144 l16,-4 l4,18 l-16,4Z', ink(L, 2.4)) + line('M-18,-101 H20', 8, K), ...o });
  const high = P('M-12,-26 V-46 L4,-58 L20,-46 V-26 C10,-32 -4,-32 -12,-26Z', ink(K, 1.6)) + line('M-26,-38 H34', 4, RED) + line('M4,-54 V-32', 2.4, L);
  const minis = (o = {}) => gwan({ w: 1.06, c: K, c2: K, wide: true, hat: high, deco: collar(L) + line('M-22,-101 H24', 9, TAN), low: o.sit || o.kneel ? '' : hem(TAN, 1.06), ...o });
  const box = P('M-24,-12 C-26,-24 -22,-44 -18,-46 H26 C30,-42 34,-24 31,-12 C16,-22 -8,-22 -24,-12Z', ink(K, 2)) + line('M-20,-22 C-6,-30 14,-30 28,-22', 3, L);
  const bao = (o = {}) => doll({ w: 1.34, h: 0.95, c: MID, c2: MID, face: 'round', stache: 'curl', bro: 'soft', mood: 'happy', hair: 'up', hat: box, deco: collar(L) + line('M-25,-101 H27', 9, L), low: o.sit || o.kneel ? '' : jade, ...o });
  const nb = (o = {}) => doll({ skirt: false, w: 0.98, h: 0.9, c: L, c2: K, face: 'long', nose: 'hook', stache: 'droop', bro: 'thick', hat: P('M-20,-10 C-26,-36 -4,-44 6,-42 C22,-42 32,-28 27,-10 C14,-18 -8,-18 -20,-10Z', ink(MID, 2.4)) + P('M-16,-16 L-38,-10 L-34,4 L-16,-6Z', ink(MID, 2.2)), deco: collar(MID), ...o });
  const jaw = blob([[-19, 8, 7], [-16, 19, 8], [-6, 27, 9], [6, 30, 10], [18, 27, 9], [27, 18, 8], [28, 8, 7]], K, 0.6);
  const tiara = P('M-20,-20 C-24,-46 -20,-66 -6,-74 C10,-72 26,-54 28,-20 C14,-28 -6,-28 -20,-20Z', ink(TAN, 2.6)) + line('M-13,-28 C-16,-44 -14,-58 -6,-68 M2,-28 V-66 M14,-28 C14,-42 10,-54 4,-62', 2.4) + line('M-20,-22 C-6,-30 14,-30 28,-22', 5, RED) + line('M-34,-36 H42', 4);
  const buckle = line('M-28,-99 H30', 13, RED) + P('M-9,-110 H13 V-88 H-9Z', ink(TAN, 3)) + dot(2, -99, 4, K);
  const hwan = (o = {}) => doll({ w: 1.42, h: 1.06, c: K, c2: K, wide: true, face: 'wide', bro: 'thick', hair: 'up', hat: tiara, front: jaw, deco: collar(TAN) + buckle, ...o });
  const kid = (p, o = {}) => (p ? bao : gwan)({ skirt: false, w: p ? 1.3 : 0.92, h: p ? 0.66 : 0.76, big: 1.65, c2: K, stache: undefined, front: '', face: p ? 'kid' : 'slim', blush: true, hair: p ? 'kid' : 'messy', hat: p ? dot(3, -34, 11, K) + line('M-6,-28 H12', 4, L) : P('M-6,-30 C-10,-48 16,-50 12,-30Z', ink(K, 1.6)) + line('M-6,-30 H12', 4, TAN), low: '', deco: collar(L), ...o });
  // 칼 모양 돈
  const coin = (x, y, s = 1, r = 0) => G(x, y, P('M-34,8 C-20,-6 0,-10 18,-6 L20,4 C0,2 -14,8 -26,18Z', ink(L, 3)) + `<circle cx="28" cy="-1" r="9" fill="none" stroke="${K}" stroke-width="5"/>`, s, 1, r);
  const heap = (x, y, n, s = 1) => Array.from({ length: n }, (_, i) => coin(x + ((i % 3) - 1) * 84 * s, y - Math.floor(i / 3) * 44 * s, s, ((i * 7) % 5) * 3 - 6)).join('');
  const hut = (x, y, s) => G(x, y, P('M-110,0 L-100,-92 H100 L110,0Z', ink(TAN, 5)) + P('M-146,-74 C-120,-120 -90,-146 -60,-154 H70 C100,-144 124,-116 146,-74 C90,-86 -90,-86 -146,-74Z', ink(MID, 5)) + line('M-104,-94 L-70,-140 M-40,-100 V-150 M30,-100 V-150 M100,-94 L72,-140', 4, L) + P('M-24,0 V-62 H24 V0Z', ink(K, 3)) + P('M50,-60 l30,-4 l2,24 l-28,2Z', ink(L, 3)), s);
  const wallCity = (x, y, s, o = 1) => G(x, y, `<g opacity="${o}">${P('M-420,0 V-90 H-110 V-130 H110 V-90 H420 V0Z', ink(TAN, 5))}${line('M-410,-98 H-116 M116,-98 H410 M-104,-138 H104', 12, MID, 'stroke-dasharray="22 20"')}${P('M-44,0 V-70 C-40,-100 40,-100 44,-70 V0Z', ink(K, 3))}${P('M-150,-140 C-110,-150 -90,-184 -80,-200 H80 C90,-184 110,-150 150,-140 C80,-150 -80,-150 -150,-140Z', ink(K, 3))}</g>`, s);
  const mother = (o = {}) => doll({ w: 1.08, h: 0.8, c: L, c2: TAN, face: 'round', mood: 'smile', old: true, brow: 'white', hat: white, back: oval(-20, 14, 13, 12, L, 2.6), deco: collar(MID), lean: 10, ...o });
  const spear = () => line('M0,-170 V110', 7) + P('M-10,-166 L0,-208 L10,-166Z', ink(L, 3)) + line('M-6,-160 q-12,10 -6,24', 4, RED);
  const soldier = (o = {}) => doll({ skirt: false, w: 1.12, h: 0.94, c: MID, c2: K, face: 'egg', mood: 'angry', mouth: 'flat', hat: P('M-23,-2 C-28,-42 34,-42 30,-2 L22,-12 H-14Z', ink(K, 2)) + line('M4,-36 V-52', 6, RED), deco: P('M-24,-146 H26 L32,-70 H-30Z', ink(TAN, 3)) + line('M-26,-128 H28 M-27,-110 H30 M-28,-92 H31 M-8,-146 V-70 M12,-146 V-70', 2.4), arm: [50, -110], hold: spear(), ...o });
  const chariot = (x, y, s, f = 1, on = '') => G(x, y, G(150, 0, an.horse({ run: true }), 0.95) + line('M-40,-96 L110,-110', 9) + on + P('M-150,-70 H-20 V-140 H-34 V-86 H-150Z', ink(TAN, 5)) + dot(-90, -56, 54, L, `stroke="${K}" stroke-width="10"`) + line('M-90,-108 V-4 M-142,-56 H-38 M-127,-93 L-53,-19 M-53,-93 L-127,-19', 6) + dot(-90, -56, 10, RED), s, f);
  const bow = P('M0,-86 C46,-60 34,-20 26,0 C34,20 46,60 0,86', `fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"`) + line('M0,-86 L-40,0 L0,86', 3);
  const arrow = (l = 120) => line(`M0,0 H${l}`, 6) + P(`M${l - 4},-9 L${l + 24},0 L${l - 4},9Z`, ink(L, 3)) + line('M0,0 l-14,-9 M10,0 l-14,-9 M0,0 l-14,9 M10,0 l-14,9', 4, RED);
  const pillars = `${wall(TAN, 0.4)}${[70, 1130].map((x) => P(`M${x - 36},-20 H${x + 36} V600 H${x - 36}Z`, ink(RED, 5))).join('')}${floor(592, MID)}`;
  const throne = P('M-120,0 V-60 H120 V0Z', ink(TAN, 5)) + P('M-104,-60 V-250 L-60,-280 H60 L104,-250 V-60Z', ink(MID, 6)) + line('M-70,-230 H70 M-70,-90 V-230 M70,-90 V-230', 5, TAN);
  const prince = (i, o = {}) => (i ? hwan({ w: 1.3, front: '', stache: 'short', hat: P('M-12,-26 V-44 H20 V-26Z', ink(TAN, 2.4)) + line('M-24,-34 H32', 4, RED), ...o }) : doll({ w: 1, h: 1, c: L, c2: L, wide: true, face: 'slim', bro: 'up', hair: 'up', hat: P('M-10,-26 L-16,-54 C-6,-62 10,-62 22,-54 L18,-26Z', ink(MID, 2.4)) + line('M4,-58 V-28', 2.4) + line('M-19,-36 H27', 4, L), deco: collar(MID) + line('M-20,-101 H22', 9, MID), low: hem(MID), ...o }));
  return [
    SC([0, 1], [0, 1], 'day', [0.5, 0.35],
      () => `${st.mtRidge({ op: 0.22, y: 420 })}${wallCity(640, 470, 1.05)}${earth(560)}${G(480, 640, gwan({ mood: 'smile', arm: [40, -100] }), 1.15)}${G(660, 640, bao({ mood: 'happy' }), 1.15, -1)}`,
      () => `${st.mtRidge({ op: 0.2, y: 480 })}${earth(590)}${G(1010, 590, st.treeWillow({}), 1)}${[[380, 0], [690, 1]].map(([x, p]) => A(G(x, 640, line('M-70,-10 L60,-96', 13, MID) + P('M52,-104 C60,-140 90,-140 104,-118 L112,-96 L88,-96 L70,-80Z', ink(TAN, 4)) + line('M70,-128 l-14,-6', 6) + kid(p, { walk: true, mood: 'laugh', arm: [44, -84], arm2: [-50, -150] }), 1.8), { t: p ? [[0, 0], [16, -14]] : [[16, -14], [0, 0]] })).join('')}`),
    SC([2, 3], [2, 3], 'day', [0.5, 0.35],
      () => `${P('M-40,520 H1240 V715 H-40Z', `fill="${TAN}"`)}${wallCity(1000, 420, 0.5, 0.6)}${G(400, 620, gwan({ mood: 'happy', arm: [70, -170], arm2: [-50, -90] }), 1.45)}${G(800, 620, bao({ mood: 'laugh', arm: [54, -120] }), 1.45, -1)}${P('M200,540 H1000 V570 H200Z', ink(TAN, 5))}${P('M216,570 H984 V680 H216Z', ink(MID, 5))}${[[280, L], [360, RED], [440, TAN]].map(([x, c]) => P(`M${x - 34},538 V496 H${x + 34} V538Z`, ink(c, 4)) + line(`M${x - 34},516 H${x + 34}`, 3)).join('')}${[[720, 0], [790, 1], [860, 0], [930, 1]].map(([x, i]) => P(`M${x - 22},538 C${x - 36},508 ${x - 14},492 ${x - 12},478 H${x + 12} C${x + 14},492 ${x + 36},508 ${x + 22},538Z`, ink(i ? L : K, 4))).join('')}`,
      () => `${wall(TAN, 0.85)}${P('M60,60 H1140 V600 H60Z', ink(L, 7))}${heap(380, 330, 8, 1.35)}${heap(850, 330, 5, 1.35)}${P('M-40,520 L190,430 L240,520 L-40,660Z', ink(TAN, 6))}${fist(236, 460, 42, 6)}${line('M258,436 l28,-8 M268,458 l30,0 M260,480 l26,10', 7)}${P('M1240,520 L1030,430 L980,520 L1240,660Z', ink(MID, 6))}${fist(984, 460, 44, 6)}${line('M960,438 l-28,-8 M952,460 l-30,0 M960,484 l-26,10', 7)}`),
    SC([4, 5], [4, 5], 'day', [0.5, 0.35],
      () => `${G(150, 600, hut(0, 0, 1), 0.9)}${earth(600)}${W('이웃', 480, 760, nb({ mood: 'talk', brow: 'angry', lean: 10, arm: [48, -152], arm2: [-44, -90] }), 2.15, 1, 240)}${G(800, 760, bao({ mood: 'smile', eyes: 'dot' }), 2, -1)}`,
      () => `${W('포숙', 330, 780, bao({ mood: 'happy', arm: [70, -120], arm2: [-56, -120] }), 2.3, 1, 240)}${st.thought(`${G(800, 392, hut(0, 0, 1), 0.95)}${G(960, 420, mother({}), 0.75)}`, { x: 840, y: 290, r: 225, from: [500, 260] })}`),
    SC([6, 7], [], 'day', [0.5, 0.35],
      () => `${st.storm({ h: 190, op: 0.6 })}${earth(610)}${G(470, 620, line('M-160,-60 L190,-20', 16) + P('M-150,-84 L70,-60 L64,-34 L-156,-60Z', ink(TAN, 5)) + dot(-70, -20, 52, L, `stroke="${K}" stroke-width="10"`) + line('M-70,-70 V30 M-120,-20 H-20', 6), 1.3, 1, 6)}${[[720, 640, 20], [790, 650, -30], [860, 636, 70], [650, 650, -10]].map(([x, y, r]) => G(x, y, P('M-22,0 C-36,-30 -14,-46 -12,-60 H12 C14,-46 36,-30 22,0Z', ink(MID, 4)), 0.9, 1, r)).join('')}${G(980, 660, gwan({ kneel: true, mood: 'sad', eyes: 'shut', hd: 8, arm: [36, -80] }), 1.6, -1)}${st.shower({ n: 26 })}`,
      () => `${glow(600, 340, 330)}${G(410, 850, gwan({ mood: 'sad', brow: 'sad', hd: 8 }), 2.3)}${W('포숙', 780, 830, bao({ mood: 'happy', arm: [96, -140], arm2: [-60, -120] }), 2.4, -1, 240)}`),
    SC([8, 9, 10], [6, 7, 8], 'day', [0.5, 0.35],
      () => `${st.mtRidge({ op: 0.3, y: 470 })}${earth(600)}${chariot(960, 560, 0.8, 1)}${[600, 720, 840].map((x, i) => G(x, 616, soldier({ walk: true, lean: 10 }), 1)).join('')}${line('M470,360 h-70 M480,410 h-90 M470,460 h-70', 8, MID)}${G(260, 640, soldier({ walk: true, lean: 6, face: 'hollow', brow: 'sad', mood: 'sad', mouth: 'oh', front: goat, hold: '', arm: [56, -110], hold2: '' }), 1.35, -1)}${G(410, 640, spear(), 1, 1, 82)}`,
      () => `${glow(600, 330, 330)}${W('이웃', 600, 800, nb({ mood: 'sad', eyes: 'shut', mouth: 'pout', brow: 'up', hd: -8, arm: [66, -160], arm2: [-44, -90] }), 2.5, 1, 240)}${A(line('M720,250 q26,-12 0,-26 M752,266 q34,-18 6,-52', 6), { t: [[0, 0], [8, -4]] })}`,
      () => `${W('포숙', 300, 770, bao({ mood: 'smile', eyes: 'dot', brow: 'sad', mouth: 'open', arm: [76, -140], arm2: [-50, -90] }), 2.2, 1, 240)}${G(870, 600, hut(0, 0, 1), 2)}${G(870, 640, mother({ arm: [50, -140], arm2: [-20, -84] }), 1.7, -1)}${floor(630, K)}`),
    SC([11, 12], [9, 9], 'day', [0.5, 0.35],
      () => st.split(`${st.mtRidge({ op: 0.3, y: 470 })}${earth(590)}${G(160, 620, gwan({ mood: 'smile', clasp: true }), 1.25)}${G(370, 620, prince(0, { mood: 'smile' }), 1.25, -1)}`, `${earth(590)}${G(840, 620, prince(1, { mood: 'smile' }), 1.25)}${G(1050, 620, bao({ mood: 'smile', clasp: true }), 1.25, -1)}`),
      () => `${pillars}${G(600, 596, throne, 1.2)}${G(330, 650, prince(0, { mood: 'angry', mouth: 'flat', arm: [84, -130] }), 1.45)}${G(870, 650, prince(1, { mood: 'angry', mouth: 'flat', arm: [84, -130] }), 1.4, -1)}${G(140, 640, gwan({ mood: 'smile', mouth: 'flat' }), 1.05)}${G(1070, 640, bao({ mood: 'smile', eyes: 'dot', mouth: 'flat' }), 1.05, -1)}`),
    SC([13, 14], [10, 11], 'day', [0.5, 0.35],
      () => `${st.mtRidge({ op: 0.25, y: 470 })}${earth(610)}${G(300, 720, gwan({ mood: 'angry', mouth: 'flat', arm: [86, -146], hold: G(6, 0, bow, 0.9), arm2: [22, -142] }), 1.9)}${A(G(560, 440, arrow(150), 1.2), { t: [[0, 0], [70, -4]] })}${line('M500,400 h-50 M520,480 h-60', 7, MID)}${chariot(1010, 590, 0.62, 1, G(-80, -70, prince(1, { mood: 'surprise' }), 0.95))}`,
      () => `${wall(K, 0.85)}${P('M-40,250 H1240 V480 H-40Z', ink(RED, 8))}${P('M430,190 H770 V540 H430Z', ink(TAN, 12))}${P('M500,260 H700 V470 H500Z', `fill="none" stroke="${K}" stroke-width="9"`)}${line('M470,226 q30,20 0,40 M730,226 q-30,20 0,40 M470,504 q30,-20 0,-40 M730,504 q-30,-20 0,-40', 8)}${G(90, 366, line('M0,0 H390', 22, L) + line('M0,0 H390', 15, MID) + P('M386,-30 L460,0 L386,30Z', ink(L, 6)) + line('M0,0 l-50,-36 M40,0 l-50,-36 M0,0 l-50,36 M40,0 l-50,36', 12, L))}${rays(600, 366, 100, 5, -75, 75, 60, L, 11)}`),
    SC([15, 16], [12, 13], 'day', [0.5, 0.35],
      () => `${pillars}${G(600, 600, throne, 1.45)}${G(600, 556, hwan({ kneel: true, mood: 'smile', arm: [50, -96], arm2: [-50, -96] }), 1.5)}${G(270, 650, bao({ clasp: true, lean: 12, mood: 'happy' }), 1.2)}${[850, 970].map((x, i) => G(x, 650, soldier({ mood: 'smile', w: 1 + i * 0.1 }), 1.1, -1)).join('')}`,
      () => `${glow(600, 340, 330)}${W('환공', 600, 860, hwan({ mood: 'angry', mouth: 'laugh', arm: [100, -150], arm2: [-60, -110] }), 2.55, 1, 250)}${rays(600, 260, 260, 5, -160, -110, 40, RED, 10)}`),
    SC([17, 18, 19], [14, 15, 16], 'day', [0.5, 0.35],
      () => `${pillars}${G(950, 600, throne, 1.3)}${G(950, 560, hwan({ kneel: true, mood: 'angry', mouth: 'flat', arm: [50, -96] }), 1.3, -1)}${W('포숙', 400, 690, bao({ kneel: true, clasp: true, lean: 14, mood: 'smile', eyes: 'dot', brow: 'sad', mouth: 'open' }), 1.9, 1, 200)}`,
      () => `${W('포숙', 330, 790, bao({ mood: 'happy', arm: [86, -170], arm2: [-70, -150] }), 2.35, 1, 240)}${st.thought(`${G(820, 460, gwan({ mood: 'smile', arm: [54, -170] }), 1.15)}${rays(830, 260, 110, 7, -170, -10, 30, RED, 7)}`, { x: 820, y: 290, r: 220, from: [510, 260] })}`,
      () => `${glow(600, 340, 330)}${W('환공', 600, 850, hwan({ mood: 'smile', brow: 'up', eyes: 'dot', arm: [32, -154], arm2: [-60, -92], hd: 6 }), 2.55, 1, 250)}`),
    SC([20, 21], [17, 17], 'day', [0.5, 0.35],
      () => `${pillars}${G(330, 680, hwan({ mood: 'happy', arm: [86, -120] }), 1.75)}${G(860, 690, minis({ mood: 'smile', lean: 12, arm: [76, -104], arm2: [70, -100] }), 1.75, -1)}${G(516, 462, P('M-40,0 V-34 H40 V0Z', ink(L, 5)) + P('M-16,-34 C-20,-60 20,-60 16,-34Z', ink(TAN, 5)) + line('M0,-54 q20,10 34,-6', 6, RED), 1.15)}`,
      () => `${P('M-40,300 C300,250 800,250 1240,290 V715 H-40Z', `fill="${TAN}"`)}${wallCity(620, 330, 0.95)}${P('M-40,420 C300,380 700,460 1240,400 V500 C800,540 400,470 -40,520Z', ink(L, 4))}${[[260, 470], [900, 474]].map(([x, y]) => G(x, y, line('M0,-14 V-100', 7) + P('M6,-98 C50,-80 50,-40 8,-22Z', ink(L, 4)) + P('M-60,-18 H64 L46,10 H-44Z', ink(MID, 4)))).join('')}${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => G(60 + i * 150, 640, line('M-20,0 q-4,-40 -14,-56 M0,0 V-70 M20,0 q4,-40 16,-56', 6) + blob([[-36, -62, 9], [0, -78, 10], [38, -62, 9]], L, 2), 1.1)).join('')}${G(600, 660, minis({ mood: 'happy', arm: [80, -150], arm2: [-60, -96] }), 1.15)}`),
    SC([22], [18], 'dusk', [0.5, 0.35],
      () => `${W('관중', 330, 830, minis({ mood: 'smile', eyes: 'shut', arm: [24, -120], arm2: [-44, -90] }), 2.3, 1, 268)}${st.thought(`${G(780, 420, kid(0, { mood: 'happy', arm2: [-40, -84], arm: [60, -120] }), 1.25)}${G(920, 420, kid(1, { mood: 'laugh', arm: [54, -120] }), 1.25, -1)}`, { x: 850, y: 290, r: 225, from: [490, 260] })}`),
    SC([23, 24, 25], [19, 20, 21], 'day', [0.5, 0.4],
      () => `${glow(600, 340, 330)}${G(430, 830, minis({ mood: 'happy', arm: [84, -120], arm2: [-44, -90] }), 2.2)}${G(780, 810, bao({ mood: 'laugh', arm: [72, -128], arm2: [-60, -110] }), 2.3, -1)}`,
      () => `${dot(600, 300, 190, RED, 'opacity=".4"')}${P('M-40,470 C300,450 800,450 1240,470 V715 H-40Z', `fill="${TAN}"`)}${G(400, 474, line('M0,0 V-170', 46) + blob([[-90, -200, 76], [0, -280, 92], [90, -210, 80], [0, -180, 70]], MID, 5), 1)}${G(800, 474, line('M0,0 V-170', 46) + blob([[-90, -210, 80], [0, -280, 92], [90, -200, 76], [0, -180, 70]], TAN, 5), 1)}${line('M400,470 C420,560 540,520 600,570 C660,620 720,590 760,650 M800,470 C780,560 660,520 600,570 C540,620 480,590 440,650 M400,470 C360,540 330,580 300,640 M800,470 C840,540 870,580 900,640', 17)}`,
      () => `${st.mtRidge({ op: 0.2, y: 470 })}${earth(600)}${G(420, 690, kid(0, { mood: 'happy', arm: [64, -110] }), 2.1)}${G(760, 690, kid(1, { mood: 'happy', arm: [64, -110], arm2: [-50, -140] }), 2.1, -1)}${G(590, 480, P('M0,24 C-40,10 -40,-36 -6,-34 C0,-40 40,-36 34,0 C30,18 14,26 0,24Z', ink(RED, 5)) + line('M0,-34 q4,-20 18,-24', 6), 1)}`),
  ];
};
