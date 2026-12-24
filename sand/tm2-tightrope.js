// 밧줄 타는 아이(탈무드). ko·en: 단계마다 시작하는 본문 줄 번호
// 소녀 — 양쪽으로 동글동글 묶은 곱슬머리에 붉은 끈, 주근깨, 흰 웃옷에 붉은 허리띠, 맨발    소년 — 동글납작한 얼굴에 삐죽삐죽한 머리, 줄무늬 웃옷, 앞니가 보이는 큰 입
// 할아버지 — 배꼽까지 오는 가늘고 긴 흰 수염, 납작한 둥근 모자, 구부정한 등에 지팡이    곳 — 언덕 위 돌집 마을, 두 지붕 사이의 밧줄
import stage from './kit-stage.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, at, fist } = k;
  const TAN = '#c8a05a', MID = '#7d5a30', st = stage(k);
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 3) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const dot = (x, y, r, c = L, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
  const oval = (x, y, rx, ry, c = L, sw = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(c, sw)}/>`;
  const blob = (l, c, sw = 2.6) => l.map(([x, y, r]) => dot(x, y, r, c, `stroke="${K}" stroke-width="${sw * 2}"`)).join('') + l.map(([x, y, r]) => dot(x, y, r, c)).join('');
  const rays = (x, y, r, n = 7, a0 = -160, a1 = -20, l = 40, c = K, sw = 8) => A(Array.from({ length: n }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a); return line(`M${(x + r * C).toFixed(1)},${(y + r * S).toFixed(1)} L${(x + (r + l) * C).toFixed(1)},${(y + (r + l) * S).toFixed(1)}`, sw, c); }).join(''), { s: [1, 1.05], o: [x, y] });
  // 사람 하나: 발끝 원점. flare 치마폭 0~1, slv 넓은 소매 빛깔, bare 맨발, btn 단추. skirt 치마/바지, c 윗옷·c2 아래옷 짙기, w 너비, h 몸 길이, sit·kneel·walk, arm·arm2 손끝, hold·hold2 든 것, back·front·hat 머리 뒤·얼굴 위·쓰개, deco 몸 위 장식
  const doll = (o = {}) => {
    const { skirt = true, c = K, c2 = c, w = 1, h = 1, arm = [44, -92], arm2 = [-44, -92], hold = '', hold2 = '', hd = 0, lean = 0, walk = false, sit = false, kneel = false, big = 1.5, back = '', front = '', hat = '', deco = '', low = '', ruff = '', hose = L, flare = 1, btn = true, slv, bare = false, sk = L, ab = arm[0] >= 26 || arm[1] < -108, ...f } = o;
    const ed = (q) => (q === K ? `fill="${K}" stroke="${L}" stroke-width="2" stroke-linejoin="round"` : ink(q, 3.2)), sm = (q) => (q === K ? L : K);
    const limbO = (s, e, hd2, it) => {
      const [dx, dy] = [e[0] - s[0], e[1] - s[1]], d = Math.hypot(dx, dy) || 1, b = Math.sqrt(Math.max(0, 74 * 74 - d * d)) * 0.6, q = (Math.abs(dx / d) < 0.72 ? s[0] * -dy > 0 : dx > 0) ? 1 : -1, m = [s[0] + dx / 2 - (dy / d) * b * q, s[1] + dy / 2 + (dx / d) * b * q];
      const r = `M${s} Q${m[0].toFixed(1)},${m[1].toFixed(1)} ${e}`;
      return `${it ? G(e[0], e[1], it) : ''}${line(r, 21, c === K ? L : K)}${line(r, c === K ? 17 : 15, c)}${fist(e[0], e[1], 9.5).replaceAll(L, sk)}`;
    };
    const dn = sit || kneel ? 42 : 0, W = (x) => +(x * w).toFixed(1);
    const shoe = (x, y = 0) => P(`M${x - 9},${y - 12} H${x + 8} C${x + 18},${y - 10} ${x + 24},${y - 6} ${x + 22},${y} H${x - 10}Z`, bare ? ink(sk, 2.8) : ed(K));
    const leg = (x, r) => { const d = P(`M${x - 8},-48 H${x + 8} L${x + 7},-8 H${x - 7}Z`, ink(hose === L ? sk : hose, 2.8)) + P(`M${x - 13},-76 H${x + 13} L${x + 11},-34 H${x - 11}Z`, ed(c2)) + shoe(x); return walk ? A(d, { o: [x * 0.3, -70], r }) : d; };
    const under = skirt
      ? (dn ? P(`M${W(-18)},-58 C${W(-54)},-50 ${W(-64)},-20 ${W(-62)},0 H${W(68)} C${W(72)},-26 ${W(56)},-54 ${W(20)},-58Z`, ed(c2)) + line(`M${W(-20)},-44 C${W(-32)},-30 ${W(-34)},-18 ${W(-34)},-8 M${W(16)},-46 C${W(34)},-34 ${W(38)},-20 ${W(38)},-8`, 2.6, sm(c2))
        : (walk ? A(shoe(-20), { o: [0, -60], r: [-10, 10] }) + A(shoe(16), { o: [0, -60], r: [10, -10] }) : shoe(-22) + shoe(14)) + P(`M${W(-18)},-100 C${W(-30 - 12 * flare)},${-72 - 12 * flare} ${W(-36 - 24 * flare)},-34 ${W(-40 - 22 * flare)},-7 C${W(-20 - 10 * flare)},1 ${W(20 + 10 * flare)},1 ${W(41 + 21 * flare)},-7 C${W(38 + 22 * flare)},-34 ${W(33 + 11 * flare)},${-72 - 12 * flare} ${W(20)},-100Z`, ed(c2)) + (flare > 0.5 ? line(`M${W(-9)},-90 C${W(-24)},-62 ${W(-32)},-34 ${W(-32)},-10 M${W(10)},-90 C${W(24)},-62 ${W(34)},-34 ${W(34)},-10`, 2.6, sm(c2)) : line(`M${W(-4)},-98 C${W(8)},-66 ${W(14)},-34 ${W(12)},-4`, 2.6, sm(c2))))
      : sit ? line('M-6,-46 H40 V-22', 27, sm(c2)) + line('M-6,-46 H40 V-22', 23, c2) + line('M40,-18 V-8', 15, K) + line('M40,-18 V-8', 10, hose) + shoe(40)
        : kneel ? line('M-6,-44 L-12,-10 L-46,-8', 25, sm(c2)) + line('M-6,-44 L-12,-10 L-46,-8', 21, c2) + line('M6,-46 L42,-44 V-10', 25, sm(c2)) + line('M6,-46 L42,-44 V-14', 21, c2) + shoe(40)
          : leg(-14, [-16, 14]) + leg(14, [14, -16]);
    const top = skirt ? P(`M${W(-20)},-150 C${W(-28)},-130 ${W(-22)},-110 ${W(-18)},-96 H${W(20)} C${W(24)},-110 ${W(30)},-130 ${W(22)},-150 C10,-157 -8,-157 ${W(-20)},-150Z`, ed(c))
      : P(`M${W(-22)},-150 C${W(-32)},-126 ${W(-34)},-96 ${W(-42)},${dn ? -78 : -52} H${W(44)} C${W(36)},-96 ${W(34)},-126 ${W(24)},-150 C10,-157 -8,-157 ${W(-22)},-150Z`, ed(c)) + line(`M2,-146 V${dn ? -82 : -56}`, 2.6, sm(c)) + (btn ? [-134, -116, -98].map((y) => dot(9, y, 2.8, sm(c))).join('') : '');
    return `<g transform="scale(1,${h})">${under}${low}<g transform="translate(0,${dn}) rotate(${lean},0,-98)">${limbO([W(-17), -140], arm2, 0, (slv ? `<g transform="scale(-1,1)">${sleeve(slv)}</g>` : '') + hold2)}${ab ? limbO([W(18), -140], arm, 0, (slv ? sleeve(slv) : '') + hold) : ''}${top}${deco}<g transform="translate(-2,-187) scale(${big},${+(big / h).toFixed(3)}) rotate(${hd - lean * 0.5})">${k.head({ view: 'front', hair: 'none', ...f }, { back: '<!--b-->', front: '<!--f-->', hat: '<!--h-->' }).replaceAll(L, sk).replace('<!--b-->', () => back).replace('<!--f-->', () => front).replace('<!--h-->', () => hat)}</g>${ruff}${ab ? '' : limbO([W(18), -140], arm, 0, (slv ? sleeve(slv) : '') + hold)}</g></g>`;
  };
  const S = (ko, en, sky, light, ...f) => ({ ko, en, sky, light, draw: () => f[at.step]() });
  // 인물 하나와 이름표: hh 는 머리 꼭대기 높이
  const who = (name, x, y, s, svg, flip = 1, hh = 255, dx = 0) => G(x, y, svg, s, flip) + N(name, Math.round(x + dx * s * flip), Math.max(34, Math.round(y - hh * s)));
  // 수염 위에 얹는 입
  const lips = (m = 'smile', c = K, y = 20) => ({ smile: line(`M0,${y} q7,6 14,0`, 2.4, c), flat: line(`M2,${y + 2} h10`, 2.4, c), sad: line(`M1,${y + 4} q6,-6 12,0`, 2.4, c), open: P(`M-1,${y - 2} Q7,${y} 15,${y - 2} Q14,${y + 9} 7,${y + 9} Q0,${y + 9} -1,${y - 2}Z`, `fill="${c}"`), laugh: P(`M-4,${y - 3} Q7,${y + 1} 18,${y - 3} Q17,${y + 12} 7,${y + 12} Q-3,${y + 12} -4,${y - 3}Z`, `fill="${c}"`), oh: oval(7, y + 3, 4.6, 6, c, 0) })[m] || '';
  const quest = (x, y, s = 1, c = K) => G(x, y, line('M-20,-24 q0,-34 28,-34 q30,0 30,30 q0,20 -26,34 v18', 12, c) + dot(12, 46, 8.5, c), s);
  const puff = (x, y, s = 1, f = 1) => A(G(x, y, line('M0,0 q20,-14 34,0 q14,14 30,2 M6,22 q14,-8 24,0', 6), s, f), { t: [[0, 0], [8 * f, 0]] });
  const land = (y = 580, c = TAN, m = MID) => P(`M-40,${y} C200,${y - 14} 420,${y + 10} 660,${y - 4} C880,${y - 12} 1060,${y + 8} 1240,${y - 6} V715 H-40Z`, ink(c, 5)) + line(`M90,${y + 40} h60 M520,${y + 52} h80 M930,${y + 38} h70`, 4, m);
  const cyp = (x, y, s, o = 1) => G(x, y, `<g opacity="${o}">${P('M-6,0 V-24 C-40,-50 -28,-190 0,-260 C28,-190 40,-50 6,-24 V0Z', `fill="${K}"`)}${line('M-10,-70 q8,-16 2,-34 M8,-110 q-8,-16 -2,-34 M-6,-160 q6,-12 2,-26', 3, L, 'opacity=".5"')}</g>`, s);
  const olive = (x, y, s, op = 1) => G(x, y, st.treeOlive({ op }), s);
  // 돌집: 바닥 가운데 원점. w 폭, h 높이, door 열린 문, stair 바깥 계단
  const sth = (x, y, s, { w = 240, h = 220, c = L, door = K, win = 1, dx = 0, stair = false } = {}) => G(x, y, P(`M${-w / 2},0 V${-h} H${w / 2} V0Z`, ink(c, 6)) + line([[-0.42, 0.2], [0.3, 0.14], [-0.4, 0.62], [0.34, 0.5], [0.05, 0.86], [-0.2, 0.9]].map(([a, b]) => `M${(a * w).toFixed(0)},${(-b * h).toFixed(0)} h${(w * 0.12).toFixed(0)} v-12`).join(' '), 3, MID) + P(`M${-w / 2 - 12},${-h} H${w / 2 + 12} V${-h - 22} H${-w / 2 - 12}Z`, ink(MID, 5)) + (door ? P(`M${dx - 30},0 V-74 Q${dx},-118 ${dx + 30},-74 V0Z`, ink(door, 5)) : '') + (win ? [-1, 1].map((q) => P(`M${q * w * 0.31 - 15},${-h * 0.56} v-26 q15,-20 30,0 v26Z`, ink(TAN, 4))).join('') : '') + (stair ? P(`M${w / 2},0 h110 v-36 h-28 v-36 h-28 v-36 h-28 v-36 h-26Z`, ink(TAN, 5)) : ''), s);

  // ── 소녀·소년·할아버지 ──
  const puffs = (q) => { const x = q > 0 ? 34 : -28; return blob([[x, -20, 10], [x + q * 9, -10, 10], [x + q * 7, 3, 9], [x - q * 2, -6, 11]], K, 0) + line(`M${x - q * 9},-12 l${q * 3},12`, 4.5, RED); };
  const girl = (o = {}) => doll({ skirt: false, btn: false, bare: true, c: L, c2: MID, w: 0.86, h: 0.86, face: 'long', freckle: true, blush: true, hair: 'plain', back: puffs(-1) + puffs(1), deco: P('M-28,-92 C-8,-84 14,-84 31,-92 L33,-77 C14,-69 -10,-69 -31,-77Z', ink(RED, 2.8)) + line('M26,-80 L38,-52 M22,-80 L26,-50', 5, RED), ...o });
  const spike = P('M-23,4 L-31,-6 L-24,-10 L-31,-22 L-20,-22 L-20,-34 L-9,-28 L0,-38 L8,-29 L20,-34 L22,-23 L33,-20 L28,-9 L34,-2 L27,5 C26,-6 20,-13 10,-14 C-2,-16 -16,-10 -23,4Z', `fill="${K}"`);
  const boy = (o = {}) => doll({ skirt: false, btn: false, c: TAN, c2: L, w: 1.14, h: 0.76, face: 'wide', blush: true, hat: spike, deco: line('M-31,-124 H33 M-36,-102 H38 M-41,-80 H43', 6, L) + line('M-31,-128.5 H33 M-31,-119.5 H33 M-36,-106.5 H38 M-36,-97.5 H38 M-41,-84.5 H43 M-41,-75.5 H43', 1.8), ...o });
  const cane = line('M0,128 V-46 C0,-72 -26,-72 -26,-52', 8);
  const gb = (m) => P('M-14,12 C-18,34 -8,70 6,92 C20,70 28,34 25,12 C18,8 12,9 6,11 C0,9 -8,8 -14,12Z', ink(L, 2.6)) + line('M0,38 q2,20 5,34 M13,38 q-1,18 -4,30', 1.8, MID) + P('M6,9 C-2,5 -10,9 -17,17 C-7,20 2,17 6,13 C11,17 20,20 30,17 C23,9 14,5 6,9Z', ink(L, 2.2)) + lips(m, K, 22);
  const gpa = ({ m = 'smile', ...o } = {}) => doll({ c: MID, c2: MID, w: 0.96, h: 1, lean: 7, flare: 0.3, face: 'hollow', brow: 'white', old: true, front: gb(m), hat: P('M-24,-14 C-26,-34 30,-34 31,-14 C14,-22 -8,-22 -24,-14Z', ink(TAN, 2.8)) + line('M-23,-15 C-8,-22 14,-22 30,-15', 5, K), ruff: '', deco: P('M-24,-152 L-34,-102 L-14,-100 L-8,-154Z M26,-152 L36,-102 L16,-100 L10,-154Z', ink(L, 2.8)), arm: [54, -96], hold: cane, ...o, mouth: 'none' });
  // 마을 사람 여섯
  const FOLK = [
    { c: TAN, c2: TAN, w: 1.2, face: 'round', hair: 'plain', hat: P('M-26,8 C-36,-28 -12,-38 4,-38 C24,-38 42,-26 33,8 C32,-8 22,-18 4,-19 C-14,-18 -24,-8 -26,8Z', ink(L, 2.8)) },
    { c: MID, c2: L, w: 1, h: 1.1, face: 'long', brow: 'thick', stache: 'droop', hat: P('M-21,-8 C-22,-34 28,-34 27,-8 C12,-16 -6,-16 -21,-8Z', `fill="${K}"`) },
    { c: L, c2: MID, w: 0.95, h: 0.72, face: 'kid', blush: true, hair: 'kid' },
    { c: MID, c2: MID, w: 1.3, h: 0.94, face: 'wide', nose: 'big', front: P('M-23,4 C-26,24 -10,36 4,36 C20,36 34,24 30,4 C24,13 14,11 8,10 C0,11 -14,13 -23,4Z', `fill="${K}"`) + lips('laugh', L, 20), hat: P('M-23,-10 C-24,-32 30,-32 30,-10 C14,-18 -8,-18 -23,-10Z', ink(TAN, 2.8)), mouth: 'none' },
    { c: L, c2: TAN, w: 0.9, h: 1, face: 'slim', hair: 'up', mole: true, back: dot(3, -36, 12, K) },
    { c: TAN, c2: MID, w: 1.05, h: 0.7, face: 'round', hair: 'messy', freckle: true },
  ];
  const folk = (i, o = {}) => doll({ mood: 'happy', ...FOLK[i % 6], ...o });
  // ── 곳 ──
  const flags = (d, pts) => line(d, 4) + pts.map(([x, y], i) => P(`M${x - 17},${y} h34 l-17,36Z`, ink(i % 3 === 1 ? RED : i % 3 ? TAN : L, 3))).join('');
  const bunt = flags('M-20,60 Q300,150 620,70 Q900,150 1220,50', [[80, 85], [180, 103], [290, 110], [400, 104], [510, 90], [720, 92], [820, 106], [930, 108], [1040, 92], [1140, 70]]);
  const drum = (x, y, s) => G(x, y, P('M-120,-140 L-96,0 C-60,26 60,26 96,0 L120,-140Z', ink(TAN, 7)) + line('M-116,-116 L-70,6 L-36,-104 L0,18 L36,-104 L70,6 L116,-116', 5) + `<ellipse cx="0" cy="-140" rx="122" ry="36" ${ink(L, 7)}/>` + `<ellipse cx="0" cy="-140" rx="78" ry="20" fill="none" stroke="${MID}" stroke-width="4"/>`, s);
  const roofs = (y = 330, a = 210, b = 990) => sth(a - 70, 600, 1, { w: 270, h: 600 - y - 22, win: 1, stair: true }) + sth(b + 70, 600, 1, { w: 270, h: 600 - y - 22, c: TAN });
  const rope = (x0, y0, x1, y1, sag = 16, sw = 9) => line(`M${x0},${y0} Q${(x0 + x1) / 2},${y0 + sag * 2} ${x1},${y1}`, sw, MID) + line(`M${x0},${y0} Q${(x0 + x1) / 2},${y0 + sag * 2} ${x1},${y1}`, 2, L, 'stroke-dasharray="9 12"');
  const crowd = (y, s, l, o = {}) => l.map(([x, i, q = 0]) => G(x, y + q, folk(i, { mood: 'smile', hd: -8, arm2: [-40, -90], arm: [40, -90], ...o }), s)).join('');
  const arr = (x, y, s, f, c = RED) => A(G(x, y, P('M-60,-12 H20 V-34 L66,0 L20,34 V12 H-60Z', ink(c, 5)), s, f), { t: [[0, 0], [12 * f, 0]] });
  // 줄 위에서 기운 소녀: a 기울기. 옅은 그림자는 똑바로 섰을 때의 자리
  const sway = (x, y, s, a, o = {}) => G(x, y, girl(o), s, 1, a);
  const scroll = (x, y, s, r = 0) => G(x, y, P('M-54,-36 H54 V36 H-54Z', ink(L, 4)) + line('M-36,-16 q9,-8 18,0 t18,0 t18,0 t18,0 M-36,4 q9,-8 18,0 t18,0 t18,0 M-36,22 q9,-8 18,0 t18,0', 3.4, MID) + [-60, 60].map((q) => P(`M${q - 9},-46 h18 V46 h-18Z`, ink(TAN, 4)) + line(`M${q},-46 v-10 M${q},46 v10`, 7)).join(''), s, 1, r);
  const ball = (x, y, s) => G(x, y, dot(0, 0, 32, L, `stroke="${K}" stroke-width="5"`) + P('M-30,-10 C-10,-22 14,-22 31,-8 L31,10 C12,-2 -12,-2 -30,12Z', ink(RED, 3)), s);
  const top = (x, y, s) => G(x, y, P('M-30,-40 H30 C34,-18 12,-4 0,8 C-12,-4 -34,-18 -30,-40Z', ink(TAN, 4)) + line('M0,-40 V-60 M-30,-28 H30', 6), s);
  return [
    // 둥둥, 북소리와 두 지붕 사이의 밧줄
    S([0, 1, 2], [0, 1, 2], 'day', [0.5, 0.35],
      () => `<g opacity=".55">${sth(150, 470, 0.9)}${sth(1040, 470, 1, { c: TAN })}${cyp(330, 470, 0.7)}</g>${bunt}${land(480)}${crowd(560, 0.8, [[120, 0], [260, 3], [950, 4], [1090, 1]], { mood: 'happy' })}${drum(600, 600, 1.45)}${A(line('M330,560 L420,410 L520,330', 44, K) + line('M330,560 L420,410 L520,330', 34, L) + dot(524, 326, 30, L, `stroke="${K}" stroke-width="6"`), { t: [[0, 0], [16, 46]] })}${A(line('M880,560 L790,410 L690,330', 44, K) + line('M880,560 L790,410 L690,330', 34, L) + dot(686, 326, 30, L, `stroke="${K}" stroke-width="6"`), { t: [[-12, 46], [0, 0]] })}${rays(600, 330, 150, 5, -140, -40, 40, RED)}`,
      () => `${P('M-40,470 C200,380 420,400 620,440 C820,380 1040,390 1240,450 V620 H-40Z', `fill="${TAN}" opacity=".5"`)}${olive(600, 520, 0.6, 0.6)}${roofs(230)}${rope(280, 226, 920, 226, 8, 11)}${land(600)}${crowd(660, 0.5, [[330, 0], [400, 2, 6], [470, 1], [540, 4, 4], [660, 3], [740, 5, 8], [810, 0], [880, 1, 4]])}`,
      () => `${P('M-40,530 H140 V730 H-40Z', ink(L, 7))}${P('M-40,500 H164 V534 H-40Z', ink(MID, 5))}${P('M1060,530 H1240 V730 H1060Z', ink(TAN, 7))}${P('M1036,500 H1240 V534 H1036Z', ink(MID, 5))}${line('M40,600 h30 v-14 M1130,610 h34 v-14 M70,660 h30', 4, MID)}${rope(150, 498, 1050, 498, 20, 20)}${G(600, 524, girl({ walk: true, mood: 'smile', arm: [84, -168], arm2: [-84, -168] }), 1.75)}${A(line('M330,330 q16,-14 32,0 q16,-14 32,0 M850,250 q14,-12 28,0 q14,-12 28,0', 5), { t: [[0, 0], [14, -8]] })}`),
    // 저렇게 가는 줄 위를? 기우뚱
    S([3, 4, 5, 6], [3, 4, 5, 5], 'day', [0.5, 0.35],
      () => `${rope(-40, 120, 1240, 120, 8, 18)}${A(P('M700,-20 L712,86 H760 C776,92 778,108 764,110 H690 L664,-20Z', ink(L, 6)), { r: [-3, 3], o: [690, -20] })}${P('M790,-20 L800,84 H846 C862,90 864,108 850,110 H778 L750,-20Z', ink(L, 6))}${who('소년', 560, 820, 2.75, boy({ mood: 'surprise', mouth: 'open', eyes: 'big', brow: 'up', hd: -14, arm: [84, -168], arm2: [-60, -112] }), 1, 226)}`,
      () => `${roofs(330, 60, 1140)}${rope(136, 326, 1064, 326, 18, 14)}${sway(620, 346, 1.3, 13, { mood: 'surprise', mouth: 'oh', arm: [84, -120], arm2: [-80, -190] })}${line('M800,110 q26,40 16,90 M840,100 q30,50 18,110', 7, RED)}${crowd(705, 0.85, [[180, 0], [330, 3], [470, 4], [620, 1, 10], [770, 0], [920, 5, -10], [1060, 3]], { mood: 'surprise', mouth: 'oh', arm: [14, -160], arm2: [-14, -160] })}`,
      () => `${sth(880, 700, 1.7, { w: 420, h: 220, c: TAN })}${cyp(1120, 326, 0.6)}${rope(-40, 296, 620, 296, 8, 16)}${G(790, 292, girl({ mood: 'laugh', arm: [84, -176], arm2: [-84, -176] }), 1.18)}${rays(790, 170, 190, 7, -190, 10, 36)}${[70, 200, 330, 460].map((x) => line(`M${x},276 h34`, 6, RED)).join('')}`,
      () => `${bunt}${land(520)}${crowd(560, 0.95, [[110, 4], [300, 1], [490, 0], [700, 3], [900, 4], [1080, 1]], { mood: 'laugh', arm: [26, -166], arm2: [-20, -166] })}${crowd(720, 1.35, [[200, 3], [450, 5], [760, 0], [1010, 2]], { mood: 'laugh', ab: false, arm: [30, -120], arm2: [-22, -120] })}${A([[330, 170], [610, 190], [890, 170]].map(([x, y]) => line(`M${x - 24},${y} l-16,-16 M${x},${y - 12} v-24 M${x + 24},${y} l16,-16`, 7, RED)).join(''), { s: [1, 1.08], o: [600, 180] })}`),
    // 잔치가 끝나고
    S([7, 8], [6, 6], 'dusk', [0.6, 0.35],
      () => `${sth(170, 520, 0.9)}${sth(1050, 520, 1, { c: TAN })}${line('M-20,60 Q300,150 620,70 Q900,150 1220,50', 4)}${land(520)}${drum(980, 640, 0.6)}${G(760, 650, girl({ mood: 'smile', arm: [46, -80], arm2: [-50, -90], hold2: G(0, 26, `<ellipse cx="0" cy="0" rx="30" ry="22" fill="none" stroke="${MID}" stroke-width="10"/><ellipse cx="0" cy="6" rx="22" ry="17" fill="none" stroke="${K}" stroke-width="4"/>`) }), 1.35, -1)}${who('소년', 380, 640, 1.5, boy({ walk: true, lean: 14, mood: 'happy', arm: [80, -160], arm2: [-70, -110] }), 1, 220)}${puff(150, 610, 1)}`,
      () => `${land(610)}${who('소년', 370, 760, 2.3, boy({ mood: 'smile', mouth: 'open', eyes: 'big', brow: 'up', arm: [84, -140], arm2: [-60, -100] }), 1, 226)}${G(860, 760, girl({ mood: 'smile', arm: [40, -88], arm2: [-40, -88] }), 1.95, -1)}${quest(610, 170, 1.1)}`),
    // 비밀은 아주 간단해
    S([9, 10, 11], [7, 8, 9], 'dusk', [0.5, 0.35],
      () => `${rays(600, 330, 320, 9, -190, 10, 44)}${who('줄타기소녀', 600, 860, 2.9, girl({ mood: 'laugh', arm: [52, -206], arm2: [-60, -96] }), 1, 226)}`,
      () => `${rope(60, 560, 1140, 560, 10, 16)}<g opacity=".28">${G(600, 566, girl({ arm: [84, -150], arm2: [-84, -150] }), 1.75)}</g>${G(600, 566, girl({ mood: 'smile', arm: [84, -120], arm2: [-78, -186] }), 1.75, 1, 14)}${arr(300, 200, 1.1, -1)}${N('줄타기소녀', 690, 130)}`,
      () => `${rope(60, 560, 1140, 560, 10, 16)}<g opacity=".28">${G(600, 566, girl({ arm: [84, -150], arm2: [-84, -150] }), 1.75)}</g>${G(600, 566, girl({ mood: 'smile', arm: [78, -186], arm2: [-84, -120] }), 1.75, 1, -14)}${arr(900, 200, 1.1, 1)}${N('줄타기소녀', 510, 130)}`),
    // 확 가면 쿵
    S([12, 13], [10, 11], 'dusk', [0.5, 0.35],
      () => `${land(620)}${G(900, 680, girl({ mood: 'smile', arm: [44, -90] }), 1.6, -1)}${G(430, 680, boy({ mood: 'surprise', mouth: 'open', eyes: 'big', lean: 0, arm: [88, -150], arm2: [-80, -170] }), 2, 1, 26)}${N('소년', 620, 260)}${line('M600,150 q70,30 100,100', 9, RED)}${line('M704,216 l-4,36 l-34,-12', 9, RED)}`,
      () => `${land(630)}${who('줄타기소녀', 280, 700, 1.95, girl({ mood: 'smile', mouth: 'open', brow: 'up', arm: [30, -196], arm2: [-50, -96] }), 1, 232)}${st.thought(`${rope(560, 210, 1130, 210, 6, 11)}${P('M620,470 C640,420 700,430 730,410 C780,390 820,420 850,440 C880,450 890,470 890,480 H610Z', ink(TAN, 5))}${G(760, 420, girl({ mood: 'surprise', mouth: 'oh', eyes: 'tight', arm: [80, -180], arm2: [-80, -180] }), 0.92, 1, -72)}${line('M900,250 q30,70 -20,130', 8, RED)}${rays(740, 440, 130, 5, -10, 60, 26)}`, { x: 830, y: 280, r: 280, ry: 220, from: [400, 260] })}`),
    // 허허, 할아버지
    S([14, 15, 16], [12, 12, 13], 'dusk', [0.5, 0.4],
      () => `${olive(200, 560, 1.35)}${land(560)}${P('M80,640 V560 H380 V640Z', ink(L, 6))}${G(230, 640, gpa({ m: 'laugh', mood: 'happy', sit: true, lean: 0, arm: [62, -110], hold: line('M0,110 V-46 C0,-72 -26,-72 -26,-52', 8) }), 1.45)}${G(760, 650, boy({ mood: 'smile', eyes: 'big' }), 1.35, -1)}${G(1000, 650, girl({ mood: 'smile' }), 1.35, -1)}${line('M420,250 q12,14 0,28 M450,236 q18,26 0,54', 6)}`,
      () => `${who('할아버지', 590, 870, 2.7, gpa({ m: 'open', mood: 'happy', eyes: 'dot', lean: 0, hd: 4, arm: [88, -160], hold: '', arm2: [-58, -100] }), 1, 236)}`,
      () => `${olive(1060, 580, 1.2, 0.7)}${land(600)}${who('할아버지', 860, 690, 1.7, gpa({ m: 'smile', arm: [58, -100] }), -1, 240)}${who('소년', 380, 700, 2, boy({ mood: 'smile', mouth: 'open', brow: 'up', hd: -8, arm: [60, -170], arm2: [-50, -94] }), 1, 222)}${quest(590, 200, 0.9)}`),
    // 놀이 쪽, 공부 쪽
    S([17, 18, 19], [14, 14, 15], 'dusk', [0.55, 0.35],
      () => `${rope(330, 500, 1240, 500, 8, 14)}${G(790, 508, boy({ mood: 'laugh', arm: [88, -140], arm2: [-70, -190], hold: ball(20, -14, 0.8) }), 1.55, 1, 24)}${ball(1110, 440, 1.1)}${top(1130, 270, 1)}${ball(1040, 200, 0.7)}${scroll(450, 390, 0.8, -8)}${who('할아버지', 170, 740, 1.75, gpa({ m: 'open', arm: [56, -110], hold: '' }), 1, 240)}`,
      () => `${rope(330, 500, 1240, 500, 8, 14)}${G(790, 508, boy({ mood: 'smile', arm: [80, -170], arm2: [-86, -140], hold2: scroll(-26, -10, 0.55, -6) }), 1.55, 1, -5)}${arr(620, 130, 0.8, -1)}${ball(1070, 420, 1.1)}${top(1130, 280, 1)}${scroll(450, 390, 0.8, -8)}${who('할아버지', 170, 740, 1.75, gpa({ m: 'open', arm: [70, -150], hold: '' }), 1, 240)}`,
      () => `${rope(330, 500, 1240, 500, 8, 14)}${G(760, 508, boy({ mood: 'sad', eyes: 'shut', sweat: true, arm: [80, -190], arm2: [-86, -130], hold2: scroll(-26, -10, 0.6, -6) }), 1.55, 1, -20)}${scroll(450, 390, 0.95, -8)}${scroll(430, 270, 0.8, 6)}${scroll(470, 170, 0.7, -5)}${arr(950, 150, 0.9, 1)}${ball(1080, 420, 1.1)}${who('할아버지', 170, 740, 1.75, gpa({ m: 'open', arm: [70, -150], hold: '' }), 1, 240)}`),
    // 먹는 것, 자는 것, 화내는 것
    S([20], [], 'dusk', [0.5, 0.35],
      () => `${[[260, L], [600, L], [940, L]].map(([x]) => dot(x, 220, 146, L, `stroke="${K}" stroke-width="7"`)).join('')}${G(260, 330, boy({ mood: 'happy', arm: [46, -150], arm2: [-46, -130], hold: G(0, -6, P('M-30,10 C-34,-20 34,-20 30,10Z', ink(TAN, 4)) + line('M-14,-6 l6,10 M4,-10 l6,12', 3)) }), 0.98)}${P('M490,250 H710 V290 H490Z', ink(MID, 5))}${G(560, 214, k.head({ view: 'front', hair: 'none', face: 'wide', blush: true, mood: 'sleep' }, { hat: spike }), 1.3, 1, -80)}${P('M596,236 C620,190 690,190 704,250 H590Z', ink(TAN, 5))}${line('M600,140 h22 l-22,22 h22 M640,110 h16 l-16,16 h16', 5)}${G(940, 330, boy({ mood: 'angry', mouth: 'flat', arm: [40, -100], arm2: [-40, -100] }), 0.98)}${line('M1024,130 l16,-20 M1040,152 l24,-10', 7, RED)}${who('할아버지', 600, 800, 1.6, gpa({ m: 'open', lean: 0, arm: [88, -180], arm2: [-88, -180], hold: '' }), 1, 240)}`),
    // 아하!
    S([21], [16], 'dusk', [0.5, 0.35],
      () => `${rays(600, 330, 330, 9, -190, 10, 44, RED)}${who('소년', 590, 850, 3, boy({ mood: 'laugh', arm: [72, -196], arm2: [-72, -196] }), 1, 226)}`),
    // 땅바닥에 그은 줄
    S([22, 23, 24], [17, 17, 18], 'night', [0.4, 0.35],
      () => `${st.stars({ n: 30, y1: 220 })}${st.crescent(960, 120, 44)}${sth(170, 400, 0.8, { c: MID, door: L })}${sth(1040, 400, 0.7, { c: MID, door: K })}${P('M-40,400 H1240 V715 H-40Z', ink(TAN, 5))}${line('M150,610 C420,560 760,600 1080,520', 16, L)}${line('M150,610 C420,560 760,600 1080,520', 8, K)}${G(300, 600, boy({ mood: 'smile', brow: 'up', arm: [84, -160], arm2: [-84, -160] }), 1.2)}`,
      () => `${st.stars({ n: 26, y1: 200 })}${P('M-40,470 H1240 V715 H-40Z', ink(TAN, 5))}${line('M-40,640 C320,620 820,650 1240,620', 26, L)}${line('M-40,640 C320,620 820,650 1240,620', 11, K)}${A(G(600, 640, boy({ mood: 'smile', eyes: 'dot', mouth: 'pout', arm: [88, -150], arm2: [-88, -150] }), 2.3), { r: [-9, 9], o: [600, 640] })}${line('M250,300 q-24,50 0,110 M950,300 q24,50 0,110', 8, RED)}`,
      () => `${st.stars({ n: 26, y1: 260 })}${st.crescent(200, 130, 50)}${P('M-40,560 H1240 V715 H-40Z', ink(TAN, 5))}${line('M-40,650 H620', 14, L)}${line('M-40,650 H620', 9, K)}${A(who('소년', 700, 650, 2.1, boy({ mood: 'laugh', arm: [84, -196], arm2: [-84, -196] }), 1, 226), { t: [[0, 0], [0, -26]] })}${rays(700, 330, 260, 7, -160, 60, 34, RED)}`),
    // 조금씩 균형
    S([25], [19], 'day', [0.5, 0.35],
      () => `${P('M-40,420 C260,330 520,360 760,420 C940,360 1100,370 1240,410 V715 H-40Z', `fill="${TAN}" opacity=".5"`)}${sth(40, 640, 1, { w: 200, h: 200 })}${sth(1160, 640, 1, { w: 200, h: 200, c: TAN })}${rope(140, 420, 1060, 420, 14, 14)}${G(380, 432, girl({ mood: 'happy', arm: [84, -170], arm2: [-84, -140] }), 1.6)}${G(820, 432, boy({ mood: 'happy', arm: [84, -140], arm2: [-84, -170] }), 1.7)}${land(630)}${G(600, 850, gpa({ m: 'laugh', mood: 'happy', lean: 0, arm: [84, -176], arm2: [-84, -176], hold: '' }), 1.5)}`),
  ];
};
