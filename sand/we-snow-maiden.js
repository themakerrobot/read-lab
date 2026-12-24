// 눈 아가씨(러시아 옛이야기). ko·en: 단계마다 시작하는 본문 줄 번호
// 할아버지 — 귀덮개를 늘어뜨린 털모자, 네모난 흰 수염, 옆깃에 붉은 수를 놓은 긴 저고리, 털장화    할머니 — 꽃무늬 짙은 머릿수건을 턱 밑에 묶고 통통한 볼, 가운데 붉은 띠를 댄 긴 치마
// 눈아가씨 — 눈꽃을 단 뾰족한 머리 장식, 하얗게 땋은 머리, 흰 털을 두른 새하얀 외투    친구들 — 방울 모자 주근깨 소년, 붉은 수건 소녀, 큰 털모자 꼬마
import stage from './kit-stage.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, at, fist } = k;
  const TAN = '#c8a05a', MID = '#7d5a30', st = stage(k);
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 3) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const dot = (x, y, r, c = L, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
  const oval = (x, y, rx, ry, c = L, sw = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(c, sw)}/>`;
  const earth = (y = 580, c = K) => P(`M-40,${y} C240,${y - 12} 440,${y + 8} 660,${y} C880,${y - 8} 1060,${y + 8} 1240,${y - 6} V715 H-40Z`, `fill="${c}"`);
  const glow = (x, y, r, o = 0.5) => dot(x, y, r, L, `opacity="${o}"`);
  const blob = (l, c, sw = 2.6) => l.map(([x, y, r]) => dot(x, y, r, c, `stroke="${K}" stroke-width="${sw * 2}"`)).join('') + l.map(([x, y, r]) => dot(x, y, r, c)).join('');
  const rays = (x, y, r, n = 7, a0 = -160, a1 = -20, l = 40, c = K, sw = 8) => A(Array.from({ length: n }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a); return line(`M${(x + r * C).toFixed(1)},${(y + r * S).toFixed(1)} L${(x + (r + l) * C).toFixed(1)},${(y + (r + l) * S).toFixed(1)}`, sw, c); }).join(''), { s: [1, 1.05], o: [x, y] });
  const tube = (d, sw, c) => line(d, sw + 6) + line(d, sw, c);
  const S = (ko, en, sky, light, ...f) => ({ ko, en, sky, light, draw: () => f[at.step]() });
  const drop = (x, y, s = 1, c = L) => G(x, y, P('M0,-16 C10,-2 10,12 0,12 C-10,12 -10,-2 0,-16Z', ink(c, 3)), s);
  const drops = (l) => A(l.map((a) => drop(...a)).join(''), { t: [[0, 0], [0, 12]] });
  // 사람 하나: 발끝 원점. ab 앞팔을 얼굴 뒤로, sc 신발 색, fc 손 색. skirt 치마/바지, c 윗옷·c2 아래옷 짙기, w 너비, h 몸 길이, sit·kneel·walk, arm·arm2 손끝, hold·hold2 든 것, back·front·hat 머리 뒤·얼굴 위·쓰개, deco 몸 위 장식
  const doll = (o = {}) => {
    const { skirt = true, sc = K, ab = true, fc = L, c = K, c2 = c, w = 1, h = 1, arm = [44, -92], arm2 = [-44, -92], hold = '', hold2 = '', hd = 0, lean = 0, walk = false, sit = false, kneel = false, big = 1.5, back = '', front = '', hat = '', deco = '', low = '', ruff = '', hose = L, ...f } = o;
    const ed = (q) => (q === K ? `fill="${K}" stroke="${L}" stroke-width="2" stroke-linejoin="round"` : ink(q, 3.2)), sm = (q) => (q === K ? L : K);
    const limbO = (s, e, hd2, it) => {
      const [dx, dy] = [e[0] - s[0], e[1] - s[1]], d = Math.hypot(dx, dy) || 1, b = Math.sqrt(Math.max(0, 74 * 74 - d * d)) * 0.6, q = (Math.abs(dx / d) < 0.35 ? s[0] * -dy > 0 : dx > 0) ? 1 : -1, m = [s[0] + dx / 2 - (dy / d) * b * q, s[1] + dy / 2 + (dx / d) * b * q];
      const r = `M${s} Q${m[0].toFixed(1)},${m[1].toFixed(1)} ${e}`;
      return `${it ? G(e[0], e[1], it) : ''}${line(r, 21, c === K ? L : K)}${line(r, c === K ? 17 : 15, c)}${fc === L ? fist(e[0], e[1], 9.5) : dot(e[0], e[1], 9.5, fc, `stroke="${K}" stroke-width="3"`)}`;
    };
    const dn = sit || kneel ? 42 : 0, W = (x) => +(x * w).toFixed(1);
    const shoe = (x, y = 0) => P(`M${x - 9},${y - 12} H${x + 8} C${x + 18},${y - 10} ${x + 24},${y - 6} ${x + 22},${y} H${x - 10}Z`, ed(sc));
    const leg = (x, r) => { const d = P(`M${x - 8},-48 H${x + 8} L${x + 7},-8 H${x - 7}Z`, ink(hose, 2.8)) + P(`M${x - 13},-76 H${x + 13} L${x + 11},-34 H${x - 11}Z`, ed(c2)) + shoe(x); return walk ? A(d, { o: [x * 0.3, -70], r }) : d; };
    const under = skirt
      ? (dn ? P(`M${W(-18)},-58 C${W(-54)},-50 ${W(-64)},-20 ${W(-62)},0 H${W(68)} C${W(72)},-26 ${W(56)},-54 ${W(20)},-58Z`, ed(c2)) + line(`M${W(-20)},-44 C${W(-32)},-30 ${W(-34)},-18 ${W(-34)},-8 M${W(16)},-46 C${W(34)},-34 ${W(38)},-20 ${W(38)},-8`, 2.6, sm(c2))
        : (walk ? A(shoe(-20), { o: [0, -60], r: [-10, 10] }) + A(shoe(16), { o: [0, -60], r: [10, -10] }) : shoe(-22) + shoe(14)) + P(`M${W(-17)},-100 C${W(-42)},-84 ${W(-60)},-34 ${W(-62)},-7 C${W(-30)},1 ${W(30)},1 ${W(62)},-7 C${W(60)},-34 ${W(44)},-84 ${W(19)},-100Z`, ed(c2)) + line(`M${W(-9)},-90 C${W(-24)},-62 ${W(-32)},-34 ${W(-32)},-10 M${W(10)},-90 C${W(24)},-62 ${W(34)},-34 ${W(34)},-10`, 2.6, sm(c2)))
      : sit ? line('M-6,-46 H40 V-22', 27, sm(c2)) + line('M-6,-46 H40 V-22', 23, c2) + line('M40,-18 V-8', 15, K) + line('M40,-18 V-8', 10, hose) + shoe(40)
        : kneel ? line('M-6,-44 L-12,-10 L-46,-8', 25, sm(c2)) + line('M-6,-44 L-12,-10 L-46,-8', 21, c2) + line('M6,-46 L42,-44 V-10', 25, sm(c2)) + line('M6,-46 L42,-44 V-14', 21, c2) + shoe(40)
          : leg(-14, [-16, 14]) + leg(14, [14, -16]);
    const top = skirt ? P(`M${W(-20)},-150 C${W(-28)},-130 ${W(-22)},-110 ${W(-18)},-96 H${W(20)} C${W(24)},-110 ${W(30)},-130 ${W(22)},-150 C10,-157 -8,-157 ${W(-20)},-150Z`, ed(c))
      : P(`M${W(-22)},-150 C${W(-32)},-126 ${W(-34)},-96 ${W(-42)},${dn ? -78 : -52} H${W(44)} C${W(36)},-96 ${W(34)},-126 ${W(24)},-150 C10,-157 -8,-157 ${W(-22)},-150Z`, ed(c)) + line(`M2,-146 V${dn ? -82 : -56}`, 2.6, sm(c)) + [-134, -116, -98].map((y) => dot(9, y, 2.8, sm(c))).join('');
    return `<g transform="scale(1,${h})">${under}${low}<g transform="translate(0,${dn}) rotate(${lean},0,-98)">${limbO([W(-17), -140], arm2, 0, hold2)}${ab ? limbO([W(18), -140], arm, 0, hold) : ''}${top}${deco}<g transform="translate(-2,-187) scale(${big},${+(big / h).toFixed(3)}) rotate(${hd - lean * 0.5})">${k.head({ view: 'front', hair: 'none', ...f }, { back, front, hat })}</g>${ruff}${ab ? '' : limbO([W(18), -140], arm, 0, hold)}</g></g>`;
  };
  const cloud = (x, y, s, c = L) => G(x, y, blob([[-60, 0, 28], [-26, -20, 36], [20, -24, 40], [58, -2, 30], [0, 6, 30]], c, 3), s);
  const fir = (x, y, s, o = 1) => G(x, y, st.treeFir({ op: o }), s);
  const table = (x, y, w) => P(`M${x - w},${y} H${x + w} V${y + 24} H${x - w}Z M${x - w + 30},${y + 24} V${y + 150} h24 V${y + 24} M${x + w - 54},${y + 24} V${y + 150} h24 V${y + 24}`, ink(MID, 5));
  const snow = (n = 26, y1 = 640) => A(Array.from({ length: n }, (_, i) => dot(+((i * 211.7 + 40) % 1200).toFixed(0), +((i * 137.3 + 30) % y1).toFixed(0), 5 + (i % 3) * 2.4, L, `stroke="${K}" stroke-width="1.8" stroke-opacity=".55"`)).join(''), { t: [[0, 0], [-10, 16]] });
  const field = (y = 560, c = L) => P(`M-40,${y} C160,${y - 34} 380,${y + 22} 600,${y - 4} C820,${y - 30} 1040,${y + 18} 1240,${y - 14} V715 H-40Z`, ink(c, 5));
  const wash = (c = TAN, o = 1) => P('M-40,-20 H1240 V715 H-40Z', `fill="${c}" opacity="${o}"`);
  // 통나무집 안
  const logs = ({ y = 590, win = 0, c = TAN } = {}) => `${wash(c)}${[60, 150, 240, 330, 420, 510].map((q) => line(`M-40,${q} H1240`, 5, MID)).join('')}${win ? P(`M${win - 90},130 h180 v180 h-180Z`, ink(L, 8)) + line(`M${win},130 v180 M${win - 90},220 h180`, 6) : ''}${P(`M-40,${y} H1240 V715 H-40Z`, ink(MID, 6))}`;
  const birch = (x, y, s, o = 1, leaf = true) => `<g opacity="${o}">${G(x, y, P('M-16,0 C-12,-120 -10,-260 -4,-380 H8 C12,-260 14,-120 18,0Z', ink(L, 4)) + line('M-12,-40 h14 M4,-90 h10 M-10,-140 h12 M2,-200 h8 M-6,-250 h9 M0,-310 h7', 6) + line('M0,-240 C-30,-280 -50,-290 -70,-300 M4,-280 C30,-310 50,-330 60,-350 M2,-330 C-16,-360 -20,-380 -24,-400', 5) + (leaf ? blob([[-70, -310, 34], [-30, -390, 42], [30, -410, 44], [66, -350, 38], [-40, -330, 30], [20, -340, 36]], TAN, 3) : ''), s)}</g>`;
  const flower = (x, y, s = 1, c = L) => G(x, y, line('M0,0 V-26', 4, MID) + blob([[-8, -32, 7], [8, -32, 7], [0, -42, 7], [0, -24, 7]], c, 1.6) + dot(0, -33, 4, MID), s);
  const flame = (x, y, s = 1) => A(G(x, y, P('M0,0 C-50,-4 -48,-46 -26,-68 C-24,-54 -16,-50 -10,-58 C-16,-84 2,-104 12,-116 C12,-90 34,-84 34,-58 C40,-62 42,-70 42,-78 C60,-46 52,-2 0,0Z', ink(RED, 4)) + P('M2,-4 C-20,-8 -18,-34 2,-54 C22,-34 22,-8 2,-4Z', `fill="${L}"`), s), { s: [1, 1.08], o: [x, y] });
  const star8 = (x, y, r, c = L) => P(Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8 - Math.PI / 2, q = i % 2 ? r * 0.36 : i % 4 ? r * 0.7 : r; return `${i ? 'L' : 'M'}${(x + q * Math.cos(a)).toFixed(1)},${(y + q * Math.sin(a)).toFixed(1)}`; }).join(' ') + 'Z', ink(c, 4));
  const flake = (x, y, s = 1, c = MID, r = 0) => G(x, y, line('M0,-24 V24 M-21,-12 L21,12 M-21,12 L21,-12 M-6,-20 L0,-13 L6,-20 M-6,20 L0,13 L6,20 M-20,-4 L-12,-6 L-14,-15 M20,4 L12,6 L14,15 M-20,4 L-12,6 L-14,15 M20,-4 L12,-6 L14,-15', 4, c), s, 1, r);
  const sun = (x, y, r = 56) => dot(x, y, r, L, `stroke="${MID}" stroke-width="5"`) + A(Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6, C = Math.cos(a), W = Math.sin(a), q = r * (i % 2 ? 1.5 : 1.75); return `M${(x + r * 1.25 * C).toFixed(1)},${(y + r * 1.25 * W).toFixed(1)} L${(x + q * C).toFixed(1)},${(y + q * W).toFixed(1)}`; }).map((d) => line(d, 7, MID)).join(''), { r: [0, 12], o: [x, y] });
  // ── 사람 ──
  const flapHat = P('M-24,-6 C-34,4 -34,24 -26,30 L-17,14Z M30,-6 C40,4 40,24 32,30 L23,14Z', ink(MID, 2.6)) + P('M-25,-6 C-28,-36 -10,-46 3,-46 C18,-46 36,-36 31,-6 C16,-14 -10,-14 -25,-6Z', ink(MID, 2.8)) + P('M-20,-8 C-22,-28 -8,-32 3,-32 C14,-32 28,-28 26,-8 C14,-14 -8,-14 -20,-8Z', ink(L, 2.4));
  const beard = P('M-19,8 C-22,34 -16,52 -8,54 H18 C28,50 30,32 26,8 C20,14 14,12 8,9 C2,12 -10,16 -19,8Z', ink(L, 2.6)) + line('M0,26 v18 M10,26 v20', 2, TAN);
  const gp = ({ say = false, ...o } = {}) => doll({ skirt: false, ab: true, c: TAN, c2: K, hose: MID, w: 1.08, h: 1.04, face: 'round', brow: 'white', blush: true, mouth: 'none', nose: 'big', hat: flapHat, front: beard + (say ? oval(7, 19, 6, 5, K, 1) : line('M2,18 q6,5 12,0', 2.2)), deco: P('M-26,-150 L-12,-152 L-14,-100 H-24Z', ink(RED, 2.4)) + P('M-36,-94 H40 L42,-84 H-38Z', ink(L, 2.4)), ...o });
  const shawlB = P('M-30,-4 C-40,18 -28,38 -10,42 H16 C36,38 46,18 36,-4Z', ink(MID, 2.8));
  const kerchief = P('M-26,14 C-36,-22 -16,-38 4,-38 C24,-38 42,-22 32,14 C30,-6 20,-18 3,-20 C-14,-18 -24,-6 -26,14Z', ink(MID, 2.8)) + [[-18, -22], [3, -30], [24, -22]].map(([x, y]) => dot(x, y, 4, L) + dot(x, y, 1.6, RED)).join('') + P('M-4,26 L-14,40 L2,34 L4,30 L8,34 L22,40 L12,26Z', ink(MID, 2.4));
  const gm = (o = {}) => doll({ ab: true, c: L, c2: TAN, w: 1.28, h: 0.96, face: 'wide', nose: 'snub', blush: true, brow: 'soft', back: shawlB, hat: kerchief, low: P('M-9,-98 H12 L18,-8 H-14Z', ink(RED, 2.6)) + line('M-52,-20 C-30,-12 -20,-12 -14,-12 M18,-12 C30,-12 44,-14 54,-20', 5, L), deco: line('M-16,-150 L-12,-98 M18,-150 L14,-98', 7, TAN), ...o });
  const koko = P('M-27,-6 C-34,-34 -12,-40 3,-60 C18,-40 40,-34 33,-6 C20,-20 -12,-20 -27,-6Z', ink(L, 2.8)) + flake(3, -34, 0.44, MID) + [[-18, -20], [24, -20]].map(([x, y]) => dot(x, y, 3, MID)).join('');
  const plait = blob([[-24, -156, 9], [-29, -142, 9], [-31, -127, 8.5], [-32, -113, 8]], L, 2) + P('M-40,-106 L-32,-96 L-24,-106 L-26,-92 L-32,-86 L-38,-92Z', ink(RED, 2));
  const furs = P('M-24,-154 C-14,-164 16,-164 26,-154 C28,-142 16,-138 2,-138 C-12,-138 -26,-142 -24,-154Z', ink(L, 2.6));
  const maid = (o = {}) => doll({ ab: true, c: L, c2: L, w: 0.92, h: 0.8, big: 1.35, hair: 'plain', hairC: 'white', face: 'kid', nose: 'snub', blush: true, hat: koko, ruff: furs + plait, low: P('M-58,-18 C-30,-8 30,-8 58,-18 L62,-2 C30,8 -30,8 -62,-2Z', ink(L, 2.8)) + flake(-26, -40, 0.42) + flake(26, -38, 0.42) + flake(2, -60, 0.36), ...o });
  const pom = P('M-24,-6 C-26,-34 -10,-40 3,-40 C18,-40 32,-34 30,-6 C16,-12 -10,-12 -24,-6Z', ink(TAN, 2.8)) + line('M-22,-14 C-8,-20 14,-20 28,-14', 3, L) + dot(3, -44, 8, L, `stroke="${K}" stroke-width="2.4"`);
  const redK = P('M-24,12 C-32,-20 -14,-34 3,-34 C22,-34 38,-20 30,12 C28,-6 18,-16 3,-18 C-12,-16 -22,-6 -24,12Z', ink(RED, 2.6));
  const bigFur = blob([[-22, -10, 11], [-18, -26, 12], [-2, -34, 12], [14, -34, 12], [27, -24, 12], [29, -9, 11], [4, -20, 14]], MID, 2);
  const kids = [
    (o = {}) => doll({ skirt: false, c: MID, c2: TAN, h: 0.8, w: 0.9, big: 1.35, hair: 'none', face: 'kid', freckle: true, hat: pom, mood: 'happy', ...o }),
    (o = {}) => doll({ c: TAN, c2: MID, h: 0.78, w: 0.95, big: 1.35, hair: 'plain', face: 'round', blush: true, hat: redK, mood: 'happy', ...o }),
    (o = {}) => doll({ skirt: false, c: L, c2: K, h: 0.66, w: 1.05, big: 1.3, hair: 'none', face: 'wide', nose: 'snub', hat: bigFur, mood: 'happy', ...o }),
  ];
  // ── 러시아 통나무집: 톱니 무늬 창틀과 지붕 끝 장식. 바닥 가운데 원점
  const izba = (x, y, s, { snowy = true, lit = L } = {}) => G(x, y, `${P('M-110,0 V-120 L0,-206 L110,-120 V0Z', ink(TAN, 5))}${line('M-110,-30 H110 M-110,-60 H110 M-110,-90 H110', 4)}${[-52, 52].map((q) => P(`M${q - 24},-34 V-88 L${q},-108 L${q + 24},-88 V-34Z`, ink(MID, 3.4)) + P(`M${q - 15},-42 h30 v40 h-30Z`.replace('v40', 'v-42').replace('h-30Z', 'h-30Z'), ink(lit, 3)) + line(`M${q},-42 v-42`, 3)).join('')}${dot(0, -140, 13, lit, `stroke="${K}" stroke-width="4"`)}${P('M-140,-104 L0,-222 L140,-104 L126,-90 L0,-196 L-126,-90Z', ink(snowy ? L : MID, 5))}${P('M44,-190 V-236 H72 V-166Z', ink(MID, 4))}`, s);
  const twig = (x, y, s, r = 0) => G(x, y, line('M-60,20 L50,-14 M0,2 L16,-20', 9), s, 1, r);
  const sled = (x, y, s, r = 0, on = '') => G(x, y, on + P('M-100,-40 H84 V-26 H-100Z', ink(TAN, 4)) + line('M-70,-26 V-6 M40,-26 V-6 M-104,-4 H70 C100,-4 110,-26 96,-44', 8), s, 1, r);
  const fire = (x, y, s) => flame(x, y, s) + G(x, y, tube('M-56,8 L50,-12 M-50,-12 L56,8', 12, MID), s);
  const ball = (x, y, r = 14) => dot(x, y, r, L, `stroke="${K}" stroke-width="3.4"`);
  // 아가씨 얼굴이 있는 흰 구름: 가운데 원점
  const cloudGirl = (o = {}) => G(0, -10, blob([[-150, 40, 46], [-100, 10, 58], [-40, 50, 60], [40, 54, 62], [104, 14, 58], [152, 44, 44], [0, 0, 70]], L, 4) + G(-5, -24, k.head({ view: 'front', hair: 'plain', hairC: 'white', face: 'kid', nose: 'snub', blush: true, ...o }, { hat: koko }), 2.4));
  const pals = (y = 660, s = 1.2, xs = [360, 600, 830], o = {}) => kids.map((f, i) => G(xs[i], y + (i % 2) * 12, f(o), s, i === 2 ? -1 : 1)).join('');
  return [
    // 쓸쓸한 두 사람
    S([0, 1, 2], [0, 1, 2], 'winter', [0.5, 0.4],
      () => `${fir(80, 460, 0.8, 0.4)}${fir(1130, 450, 0.9, 0.4)}${field(450)}${izba(260, 520, 0.8)}${izba(930, 500, 0.72)}${izba(1100, 590, 1)}${G(560, 620, gp(), 0.85)}${G(680, 625, gm(), 0.85)}${snow(44)}`,
      () => `${logs({ win: 600 })}${table(600, 470, 150)}${G(330, 660, gp({ sit: true, mood: 'sad', arm: [40, -96] }), 1.6)}${G(870, 660, gm({ sit: true, mood: 'sad', brow: 'sad' }), 1.6, -1)}${G(600, 640, line('M-34,0 V-60 M34,0 V-60 M-40,-60 H40', 9, K) + line('M-40,-60 V-120 M40,-60 V-120 M-40,-116 H40 M-40,-94 H40', 8, K), 0.8)}${oval(600, 464, 40, 9, L, 4)}`,
      () => `${izba(1040, 560, 1.05)}${field(560)}${G(380, 710, gm({ mood: 'happy', mouth: 'open', arm: [92, -170], arm2: [-60, -100] }), 1.95)}${G(780, 710, gp({ say: true, arm: [44, -206], arm2: [-60, -110] }), 1.8, -1)}${snow(20)}${N('할머니', 380, 190)}${N('할아버지', 780, 180)}`),
    // 눈으로 빚은 아이
    S([4, 5, 6], [4, 5, 5], 'winter', [0.5, 0.45],
      () => `${izba(150, 520, 0.7)}${field(540)}${P('M480,650 C470,560 520,500 600,500 C680,500 730,560 720,650Z', ink(L, 6))}${dot(600, 440, 74, L, `stroke="${K}" stroke-width="6"`)}${line('M560,560 q10,10 24,6 M640,600 q-10,10 -24,4 M570,420 q10,-8 20,0', 5, TAN)}${G(330, 670, gp({ kneel: true, lean: 14, arm: [92, -130], arm2: [76, -96] }), 1.6)}${G(880, 670, gm({ kneel: true, lean: 14, mood: 'smile', arm: [92, -130], arm2: [76, -96] }), 1.6, -1)}${[[460, 670, 18], [740, 676, 22], [700, 690, 14]].map((q) => ball(...q)).join('')}${snow(20)}`,
      () => `${G(560, 420, k.head({ view: 'front', hair: 'none', face: 'kid', nose: 'snub', eyes: 'shut', brow: 'none', mouth: 'smile', blush: false }), 9.4)}${line('M512,330 q34,-26 62,-8', 16)}${P('M1240,40 L960,170 L1000,280 L1240,220Z', ink(L, 8))}${line('M990,164 L1024,270', 20, RED)}${P('M970,180 C900,190 850,220 836,260 C830,284 850,296 872,284 C900,300 960,290 996,262Z', ink(L, 8))}${line('M850,276 L690,320', 14)}${line('M846,250 q14,20 34,20', 6)}${snow(12, 300)}`,
      () => `${rays(612, 330, 330, 14, -200, 20, 60, MID, 9)}${G(590, 400, k.head({ view: 'front', hair: 'plain', hairC: 'white', face: 'kid', nose: 'snub', eyes: 'big', brow: 'up', mouth: 'smile', blush: true }, { hat: koko }), 7.4)}${A(star8(300, 180, 36) + star8(930, 200, 44), { s: [1, 1.2], o: [600, 200] })}`),
    // 안녕하세요?
    S([7, 8], [6, 7], 'winter', [0.5, 0.4],
      () => `${field(600)}${G(600, 690, maid({ mood: 'happy', mouth: 'open', arm: [70, -196], arm2: [-60, -110] }), 2.2)}${G(210, 690, gp({ mood: 'surprise', eyes: 'wide', say: true, arm: [60, -190], arm2: [-60, -180] }), 1.4)}${G(1000, 690, gm({ mood: 'surprise', arm: [60, -190], arm2: [-60, -180] }), 1.4, -1)}${snow(20)}${N('눈아가씨', 600, 90)}`,
      () => `${field(610)}${G(500, 720, maid({ mood: 'laugh', arm: [60, -130], arm2: [-60, -130] }), 1.8)}${G(720, 740, gm({ mood: 'laugh', lean: 8, arm: [104, -120], arm2: [-60, -180] }), 2.05, -1)}${G(240, 720, gp({ eyes: 'happy', say: true, arm: [40, -240], arm2: [-40, -240] }), 1.7)}${A(flake(400, 130, 1.2) + flake(960, 170, 1.4) + flake(80, 200, 1), { t: [[0, 0], [0, 14]] })}${N('할머니', 730, 190)}`),
    // 겨울 내내
    S([9, 10], [8, 8], 'winter', [0.5, 0.4],
      () => `${fir(120, 560, 1.05, 0.4)}${fir(1060, 550, 1.2, 0.4)}${field(590)}${G(600, 800, maid({ mood: 'smile', arm: [50, -190], arm2: [-46, -96] }), 3)}${A(flake(745, 190, 1.3), { t: [[0, 0], [0, -16]] })}${snow(24)}`,
      () => `${izba(1090, 260, 0.5)}${izba(930, 230, 0.4)}${P('M-40,220 C200,240 420,340 620,460 C820,580 1000,640 1240,650 V715 H-40Z', ink(L, 6))}${fir(130, 260, 0.6, 0.6)}${sled(420, 370, 1.05, 30, G(-50, -40, kids[0]({ sit: true, arm: [60, -180], arm2: [-60, -190] }), 0.95) + G(40, -40, maid({ sit: true, mood: 'laugh', arm: [70, -190], arm2: [-60, -180] }), 0.95))}${sled(840, 598, 0.9, 20, G(-40, -40, kids[1]({ sit: true, arm: [60, -190] }), 0.95) + G(44, -40, kids[2]({ sit: true, arm: [70, -170] }), 0.95))}${line('M210,250 L290,292 M180,290 L270,338 M640,500 L700,532', 7, MID)}${snow(20)}`),
    // 눈싸움
    S([11, 12], [9, 9], 'winter', [0.5, 0.4],
      () => `${izba(180, 470, 0.7)}${field(530)}${G(300, 670, kids[0]({ mouth: 'laugh', arm: [70, -210], arm2: [-60, -110], hold: ball(4, -12, 13) }), 1.6)}${G(500, 640, kids[1]({ mouth: 'laugh', arm: [80, -180], arm2: [-60, -180], hold: ball(4, -12, 13) }), 1.45)}${G(150, 690, kids[2]({ mouth: 'laugh', arm: [60, -200], hold: ball(4, -12, 13) }), 1.35)}${A(ball(700, 300, 20) + ball(790, 380, 18) + ball(660, 420, 16), { t: [[-10, 6], [20, -8]] })}${line('M640,320 l-40,16 M730,400 l-40,12', 6, MID)}${G(990, 660, maid({ mood: 'laugh', arm: [70, -200], arm2: [-66, -130] }), 1.55, -1)}${snow(16)}${N('친구들', 330, 250)}`,
      () => `${field(580)}${G(150, 580, kids[0]({ mood: 'surprise' }), 1)}${G(270, 590, kids[1]({ mood: 'surprise' }), 1)}${G(560, 740, maid({ mood: 'happy', mouth: 'laugh', arm: [90, -170], arm2: [-60, -110], hold: ball(8, -16, 24) }), 2.5)}${G(960, 650, [[-90, 0], [-30, 0], [30, 0], [90, 0], [-60, -52], [0, -52], [60, -52], [-30, -104], [30, -104], [0, -156]].map(([x, y]) => ball(x, y, 31)).join(''))}${snow(16)}${N('눈아가씨', 550, 110)}${N('친구들', 210, 330)}`),
    // 봄 햇볕
    S([13, 14, 15], [10, 11, 11], 'day', [0.7, 0.3],
      () => `${sun(960, 150)}${izba(330, 580, 1.8, { snowy: false })}${earth(560, TAN)}${P('M640,650 C700,620 900,622 950,654 C900,682 690,684 640,650Z', ink(L, 4))}${[[700, 660], [900, 640], [1010, 670], [1100, 620], [80, 650]].map(([x, y], i) => flower(x, y, 1.2, i % 2 ? L : RED)).join('')}${drops([[170, 400, 1.1], [560, 400, 1.1], [600, 460, 0.9]])}${G(790, 660, maid({ sit: true, mood: 'sad', eyes: 'shut', hd: 10, arm: [36, -80], arm2: [-40, -84] }), 1.6)}`,
      () => `${earth(610, TAN)}${G(430, 700, maid({ sit: true, mood: 'sad', hd: 8, blush: false, arm: [40, -80], arm2: [-40, -84] }), 2.1)}${G(780, 720, gp({ kneel: true, lean: 12, eyes: 'dot', say: true, front: beard + oval(7, 19, 5, 4, K, 1), brow: 'sad', arm: [112, -140], arm2: [40, -90] }), 2.1, -1)}${flower(1050, 680, 1.4, L)}${flower(1120, 660, 1.2, RED)}${flower(90, 680, 1.3, L)}${N('할아버지', 760, 160)}`,
      () => `${sun(190, 160)}${earth(560, TAN)}${P('M560,600 C700,560 1060,560 1200,610 C1100,690 640,690 560,600Z', `fill="${MID}"`)}${G(1010, 600, P('M-26,0 C-20,-160 -24,-260 -10,-340 H20 C24,-240 24,-120 34,0Z', ink(MID, 5)) + blob([[-150, -330, 74], [-70, -410, 90], [50, -420, 92], [150, -340, 78], [0, -340, 90]], TAN, 4))}${G(800, 660, maid({ sit: true, mood: 'sad', mouth: 'open', arm: [44, -196], arm2: [-40, -84] }), 1.6)}${drops([[720, 380, 0.8], [900, 410, 0.7]])}${N('눈아가씨', 780, 300)}`),
    // 여름 숲
    S([16, 17, 18], [12, 12, 13], 'day', [0.5, 0.4],
      () => `${earth(580, TAN)}${izba(170, 580, 1.1, { snowy: false })}${G(700, 690, maid({ mood: 'sad', brow: 'sad', arm: [70, -120], arm2: [-70, -120] }), 1.6)}${G(480, 690, kids[0]({ lean: -10, mouth: 'laugh', arm: [84, -120], arm2: [-60, -180] }), 1.5)}${G(930, 690, kids[1]({ lean: -10, mouth: 'laugh', arm: [90, -120], arm2: [-60, -180] }), 1.5, -1)}${G(1090, 680, kids[2]({ arm: [60, -200], arm2: [-60, -200] }), 1.3, -1)}${N('친구들', 480, 330)}`,
      () => `${[[90, 480, 1, 0.5], [260, 470, 0.9, 0.45], [980, 480, 0.95, 0.45], [1120, 490, 1.05, 0.5]].map((q) => birch(...q)).join('')}${earth(500, TAN)}${G(250, 640, kids[0]({ walk: true, mouth: 'laugh', arm: [70, -190], arm2: [-54, -110], hold2: line('M-30,14 L30,-10 M-26,2 L34,4 M-28,-8 L28,10', 8) }), 1.4)}${G(480, 650, kids[1]({ walk: true, mouth: 'laugh', arm: [60, -120], hold: line('M-30,14 L30,-10 M-26,2 L34,4', 8) }), 1.4)}${G(690, 640, kids[2]({ walk: true, mouth: 'laugh', arm: [70, -180] }), 1.35)}${G(960, 650, maid({ walk: true, mood: 'smile', brow: 'sad' }), 1.35)}${birch(1150, 700, 1.5)}${N('친구들', 440, 260)}`,
      () => `${[[70, 500, 1.1, 0.5], [230, 480, 0.9, 0.4], [1000, 480, 0.95, 0.4], [1130, 500, 1.1, 0.5]].map((q) => birch(...q)).join('')}${earth(540, MID)}${glow(600, 500, 250, 0.4)}${fire(600, 620, 1.7)}${G(300, 640, kids[0]({ arm: [70, -180], arm2: [-60, -180] }), 1.25)}${G(150, 660, kids[2]({ arm: [70, -130] }), 1.25)}${G(1010, 650, kids[1]({ arm: [70, -180], arm2: [-60, -180] }), 1.25, -1)}${G(810, 650, maid({ mood: 'smile', arm: [70, -130], arm2: [-40, -100], sweat: true }), 1.4, -1)}`),
    // 하얀 구름으로
    S([19, 20, 21], [14, 15, 15], 'dusk', [0.5, 0.35],
      () => `${earth(610, MID)}${fire(270, 640, 1.2)}${A(G(700, 560, maid({ mood: 'smile', eyes: 'happy', arm: [60, -196], arm2: [-60, -196] }), 1.9), { t: [[0, 0], [0, -14]] })}${A(blob([[540, 560, 54], [610, 590, 60], [700, 600, 66], [790, 590, 60], [860, 556, 52], [480, 530, 30], [920, 520, 32]], L, 4), { t: [[0, 0], [0, -14]] })}${A([[470, 420, 13], [930, 390, 15], [420, 300, 10], [980, 270, 12], [520, 210, 11], [890, 160, 10]].map((q) => ball(...q)).join(''), { t: [[0, 10], [0, -14]] })}`,
      () => `${[[60, 500, 1, 0.45], [1140, 500, 1.1, 0.45]].map((q) => birch(...q)).join('')}${earth(570, MID)}${fire(780, 640, 1)}${kids.map((f, i) => G([260, 480, 1010][i], 660, f({ mood: 'surprise', hd: [-10, 0, -8][i], arm: [[60, -180], [44, -204], [70, -150]][i], arm2: [-60, -150] }), 1.55, [-1, 1, -1][i])).join('')}${[[610, 640, 12], [650, 655, 9], [630, 610, 8]].map((q) => ball(...q)).join('')}${cloud(640, 110, 1.1)}${N('친구들', 480, 290)}`,
      () => `${A(G(640, 230, cloudGirl({ mood: 'happy', mouth: 'open' }), 1.15), { t: [[0, 8], [0, -12]] })}${[[60, 640, 0.6], [180, 650, 0.7], [1040, 640, 0.7], [1150, 650, 0.6]].map((q) => birch(...q)).join('')}${earth(620, MID)}${pals(670, 0.75, [430, 600, 760], { hd: -10, arm: [50, -230], arm2: [-50, -200] })}${N('눈아가씨', 640, 34)}`),
    // 창가의 할머니
    S([22], [16], 'dusk', [0.35, 0.4],
      () => `${wash(MID, 0.8)}${P('M90,70 H610 V500 H90Z', ink(L, 14))}${cloud(300, 230, 1.6)}${line('M350,70 V500 M90,290 H610', 10)}${P('M50,496 H650 V530 H50Z', ink(TAN, 7))}${G(850, 790, gm({ mood: 'sad', mouth: 'talk', brow: 'sad', hd: 8, ab: false, arm: [22, -120], arm2: [6, -112] }), 2.5, -1)}${N('할머니', 850, 130)}`),
    // 첫눈
    S([23, 24, 25], [17, 18, 19], 'winter', [0.5, 0.4],
      () => `${fir(560, 430, 0.7, 0.35)}${fir(660, 430, 0.55, 0.3)}${field(430)}${izba(220, 540, 1.05)}${izba(960, 520, 0.95)}${izba(620, 490, 0.55)}${snow(60, 660)}${A(flake(420, 180, 1) + flake(760, 130, 1.2) + flake(1080, 220, 1) + flake(110, 160, 0.9), { t: [[0, 0], [-8, 22]] })}`,
      () => `${field(600)}${G(420, 740, gp({ hd: -8, eyes: 'happy', say: true, arm: [76, -236], arm2: [-60, -120] }), 2.1)}${G(860, 740, gm({ mood: 'surprise', mouth: 'open', hd: -6, arm: [30, -200], arm2: [16, -196] }), 1.95, -1)}${A(flake(620, 160, 2) + flake(260, 140, 1.2) + flake(1050, 170, 1.3), { t: [[0, 0], [-6, 18]] })}${snow(30)}${N('할아버지', 420, 170)}`,
      () => `${G(310, 830, gp({ mood: 'laugh', hd: 4, arm: [84, -150], arm2: [-60, -110], hold: flake(16, -26, 0.8) }), 2.6)}${G(900, 830, gm({ mood: 'laugh', hd: 4, arm: [84, -150], arm2: [-60, -110], hold: flake(16, -26, 0.8) }), 2.5, -1)}${A(flake(130, 200, 1.3) + flake(1080, 170, 1.4) + flake(610, 160, 1.6), { t: [[0, -8], [0, 14]] })}${snow(34)}`),
    S([26, 27], [20, 21], 'winter', [0.5, 0.4],
      () => `${field(500)}${G(320, 540, P('M-150,0 V-130 H150 V0Z', ink(L, 6)) + P('M-40,-130 V-210 H40 V-130Z M-120,-130 V-180 H-70 V-130Z M70,-130 V-180 H120 V-130Z', ink(L, 6)) + [[0, -210, 1.3], [-95, -180, 0.85], [95, -180, 0.85]].map(([x, y, s]) => G(x, y, P('M-26,0 C-52,-30 -30,-58 0,-90 C30,-58 52,-30 26,0Z', ink(MID, 5)) + line('M-14,-6 C-26,-30 -14,-52 0,-76 M14,-6 C26,-30 14,-52 0,-76', 3, L), s)).join('') + P('M-26,0 V-56 Q0,-90 26,-56 V0Z', ink(K, 3)) + line('M-110,-80 v-20 M-80,-80 v-20 M80,-80 v-20 M110,-80 v-20', 12), 1.15)}${izba(700, 560, 0.75)}${G(970, 660, maid({ mood: 'smile', arm: [60, -196], arm2: [-60, -110] }), 1.7)}${fir(1150, 520, 0.7, 0.5)}${snow(40)}`,
      () => `${A(G(780, 200, cloudGirl({ mood: 'happy' }), 0.95), { t: [[0, 0], [0, -10]] })}${field(600)}${izba(1080, 620, 0.7)}${G(260, 680, gp({ hd: -10, eyes: 'happy', arm: [70, -220], arm2: [-54, -100] }), 1.4)}${G(440, 690, gm({ mood: 'happy', hd: -10, arm: [70, -210], arm2: [-60, -110] }), 1.4)}${A([[560, 360], [610, 300], [500, 330]].map(([x, y], i) => G(x, y, P('M0,16 C-34,-8 -24,-34 0,-18 C24,-34 34,-8 0,16Z', ink(RED, 4)), 0.9 - i * 0.15)).join(''), { t: [[0, 0], [8, -12]] })}${snow(22)}`),
  ];
};
