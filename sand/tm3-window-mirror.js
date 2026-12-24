// 창문과 거울(탈무드). ko·en: 단계마다 시작하는 본문 줄 번호
// 부자 — 배가 앞으로 불룩하고 턱이 두 겹, 턱을 따라 가늘게 다듬은 까만 수염, 깃털 꽂은 높은 터번, 털 두른 겉옷에 굵은 목걸이. 뉘우치면 터번 깃이 내려앉음
// 선생님 — 등이 굽고 마른 몸, 갸름한 얼굴에 배꼽까지 오는 한 가닥 흰 수염, 듬성한 흰 옆머리, 납작한 작은 모자, 기운 조끼    아이 — 눈이 크고 야윈 얼굴, 삐죽 솟은 머리 한 가닥, 큰 조끼에 맨발
// 이웃 — 물동이 인 아주머니, 지팡이 할아버지(허리가 굽음), 뛰노는 아이 둘    곳 — 돌집 마을과 선생님의 작은 방. 그림의 뼈대는 '창'과 '거울' 두 네모
import stage from './kit-stage.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, at, fist, feat } = k;
  const TAN = '#c8a05a', MID = '#7d5a30', st = stage(k);
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 3) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const dot = (x, y, r, c = L, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
  const oval = (x, y, rx, ry, c = L, sw = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(c, sw)}/>`;
  const blob = (l, c, sw = 2.6) => l.map(([x, y, r]) => dot(x, y, r, c, `stroke="${K}" stroke-width="${sw * 2}"`)).join('') + l.map(([x, y, r]) => dot(x, y, r, c)).join('');
  const rays = (x, y, r, n = 7, a0 = -160, a1 = -20, l = 40, c = K, sw = 8) => A(Array.from({ length: n }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a); return line(`M${(x + r * C).toFixed(1)},${(y + r * S).toFixed(1)} L${(x + (r + l) * C).toFixed(1)},${(y + (r + l) * S).toFixed(1)}`, sw, c); }).join(''), { s: [1, 1.05], o: [x, y] });
  const sleeve = (c) => P('M-30,-12 L10,-10 L8,40 C-6,44 -20,42 -28,36Z', ink(c, 3));
  // 사람 하나: 발끝 원점. flare 치마폭 0~1, slv 넓은 소매 빛깔, bare 맨발, btn 단추. skirt 치마/바지, c 윗옷·c2 아래옷 짙기, w 너비, h 몸 길이, sit·kneel·walk, arm·arm2 손끝, hold·hold2 든 것, back·front·hat 머리 뒤·얼굴 위·쓰개, deco 몸 위 장식
  const doll = (o = {}) => {
    const { skirt = true, c = K, c2 = c, w = 1, h = 1, arm = [44, -92], arm2 = [-44, -92], hold = '', hold2 = '', hd = 0, lean = 0, walk = false, sit = false, kneel = false, big = 1.5, back = '', front = '', hat = '', deco = '', low = '', ruff = '', hose = L, flare = 1, btn = true, slv, tuck = false, bare = false, sk = L, ...f } = o;
    const ed = (q) => (q === K ? `fill="${K}" stroke="${L}" stroke-width="2" stroke-linejoin="round"` : ink(q, 3.2)), sm = (q) => (q === K ? L : K);
    const limbO = (s, e, hd2, it) => {
      const [dx, dy] = [e[0] - s[0], e[1] - s[1]], d = Math.hypot(dx, dy) || 1, b = Math.sqrt(Math.max(0, 74 * 74 - d * d)) * 0.6, q = (Math.abs(dx / d) < 0.62 ? s[0] * -dy > 0 : dx > 0) ? 1 : -1, m = [s[0] + dx / 2 - (dy / d) * b * q, s[1] + dy / 2 + (dx / d) * b * q];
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
    // tuck: 긴 수염이 앞팔을 덮음(손이 얼굴에 닿는 자세는 빼고)
    const near = (t) => (t === (tuck && !(arm[1] < -155 && arm[0] < 62)) ? limbO([W(18), -140], arm, 0, (slv ? sleeve(slv) : '') + hold) : '');
    return `<g transform="scale(1,${h})">${under}${low}<g transform="translate(0,${dn}) rotate(${lean},0,-98)">${limbO([W(-17), -140], arm2, 0, (slv ? `<g transform="scale(-1,1)">${sleeve(slv)}</g>` : '') + hold2)}${top}${deco}${near(true)}<g transform="translate(-2,-187) scale(${big},${+(big / h).toFixed(3)}) rotate(${hd - lean * 0.5})">${k.head({ view: 'front', hair: 'none', ...f }, { back: '<!--b-->', front: '<!--f-->', hat: '<!--h-->' }).replaceAll(L, sk).replace('<!--b-->', () => back).replace('<!--f-->', () => front).replace('<!--h-->', () => hat)}</g>${ruff}${near(false)}</g></g>`;
  };
  const S = (ko, en, sky, light, ...f) => ({ ko, en, sky, light, draw: () => f[at.step]() });
  // 인물 하나와 이름표: hh 는 머리 꼭대기 높이
  const who = (name, x, y, s, svg, flip = 1, hh = 255, dx = 0) => G(x, y, svg, s, flip) + N(name, Math.round(x + dx * s * flip), Math.max(34, Math.round(y - hh * s)));
  // 수염 위에 얹는 입
  const lips = (m = 'smile', c = K, y = 20) => ({ smile: line(`M0,${y} q7,6 14,0`, 2.4, c), flat: line(`M2,${y + 2} h10`, 2.4, c), sad: line(`M1,${y + 4} q6,-6 12,0`, 2.4, c), open: P(`M-1,${y - 2} Q7,${y} 15,${y - 2} Q14,${y + 9} 7,${y + 9} Q0,${y + 9} -1,${y - 2}Z`, `fill="${c}"`), laugh: P(`M-4,${y - 3} Q7,${y + 1} 18,${y - 3} Q17,${y + 12} 7,${y + 12} Q-3,${y + 12} -4,${y - 3}Z`, `fill="${c}"`), oh: oval(7, y + 3, 4.6, 6, c, 0) })[m] || '';
  const heart = (x, y, s = 1) => A(G(x, y, P('M0,14 C-22,-4 -16,-20 0,-10 C16,-20 22,-4 0,14Z', ink(RED, 3)), s), { t: [[0, 0], [0, -12]] });
  const land = (y = 580, c = TAN, m = MID) => P(`M-40,${y} C200,${y - 14} 420,${y + 10} 660,${y - 4} C880,${y - 12} 1060,${y + 8} 1240,${y - 6} V715 H-40Z`, ink(c, 5)) + line(`M90,${y + 40} h60 M520,${y + 52} h80 M930,${y + 38} h70`, 4, m);
  const olive = (x, y, s, op = 1) => G(x, y, st.treeOlive({ op }), s);
  const sth = (x, y, s, { w = 240, h = 220, c = L, door = K, win = 1, dx = 0, stair = false } = {}) => G(x, y, P(`M${-w / 2},0 V${-h} H${w / 2} V0Z`, ink(c, 6)) + line([[-0.42, 0.2], [0.3, 0.14], [-0.4, 0.62], [0.34, 0.5], [0.05, 0.86], [-0.2, 0.9]].map(([a, b]) => `M${(a * w).toFixed(0)},${(-b * h).toFixed(0)} h${(w * 0.12).toFixed(0)} v-12`).join(' '), 3, MID) + P(`M${-w / 2 - 12},${-h} H${w / 2 + 12} V${-h - 22} H${-w / 2 - 12}Z`, ink(MID, 5)) + (door ? P(`M${dx - 30},0 V-74 Q${dx},-118 ${dx + 30},-74 V0Z`, ink(door, 5)) : '') + (win ? [-1, 1].map((q) => P(`M${q * w * 0.31 - 15},${-h * 0.56} v-26 q15,-20 30,0 v26Z`, ink(TAN, 4))).join('') : '') + (stair ? P(`M${w / 2},0 h110 v-36 h-28 v-36 h-28 v-36 h-28 v-36 h-26Z`, ink(TAN, 5)) : ''), s);
  const jud = (y = 470, o = 0.5) => `<g opacity="${o}">${P(`M-40,${y} C120,${y - 130} 260,${y - 120} 400,${y - 50} C520,${y - 150} 720,${y - 160} 860,${y - 60} C980,${y - 120} 1120,${y - 110} 1240,${y - 40} V${y + 60} H-40Z`, ink(TAN, 4))}</g>`;
  const veil = (c, len = 50) => ({ back: P(`M-24,-6 C-44,8 -42,${len - 10} -46,${len} L-12,${len - 6} L-10,0Z M30,-6 C50,8 48,${len - 10} 52,${len} L18,${len - 6} L16,0Z`, ink(c, 2.6)), hat: P('M-26,12 C-34,-28 -12,-38 4,-38 C22,-38 42,-28 34,12 C30,-10 20,-20 4,-20 C-10,-20 -20,-10 -26,12Z', ink(c, 2.6)) });
  const wall = (x0, y0, x1, y1, c = L, sw = 5) => { let d = ''; for (let y = y0 + 44, i = 0; y < y1 - 8; y += 46, i++) for (let x = x0 + 26 + (i % 2) * 58; x < x1 - 50; x += 128) d += `M${x},${y} h42 `; return `${P(`M${x0},${y0} H${x1} V${y1} H${x0}Z`, ink(c, sw))}${line(d || 'M0,0', 3.4, MID)}`; };
  const arch = (x, y, w, h, c = K, sw = 5) => P(`M${x - w / 2},${y} V${y - h + w / 2} A${w / 2},${w / 2} 0 0 1 ${x + w / 2},${y - h + w / 2} V${y}Z`, ink(c, sw));
  const home = (x, y, s = 1, { o = 1, c = L, stair = true, f = 1, up = true } = {}) => G(x, y, `<g opacity="${o}">${up ? wall(-20, -300, 120, -190, c, 4) + P('M-28,-300 H128 V-316 H-28Z', ink(TAN, 4)) + arch(50, -210, 34, 56, MID, 3.4) : ''}${wall(-150, -190, 150, 0, c, 4)}${P('M-160,-190 H160 V-208 H-160Z', ink(TAN, 4))}${arch(-60, 0, 74, 126, MID, 4)}${stair ? P('M40,0 V-30 H68 V-60 H96 V-90 H124 V-120 H150 V0Z', ink(TAN, 4)) : arch(72, -70, 44, 64, MID, 3.4)}</g>`, s, f);
  const town = (y, o = 0.45) => `<g opacity="${o}">${[[90, 0.62, 1], [300, 0.5, -1], [470, 0.7, 1], [690, 0.52, 1], [860, 0.66, -1], [1080, 0.58, 1]].map(([x, s, f], i) => home(x, y, s, { f, up: i % 2 === 0, stair: i % 3 !== 1 })).join('')}</g>`;
  const wash = (o = 0.35, c = TAN) => P('M-40,-20 H1240 V715 H-40Z', `fill="${c}" opacity="${o}"`);
  const floor = (y = 600, c = MID) => P(`M-40,${y} H1240 V715 H-40Z`, ink(c, 5));
  const bob = (s, d = 10) => A(s, { t: [[0, 0], [0, -d]] });
  // 머리만(누운 얼굴·아주 가까운 얼굴). 인물 옵션을 그대로 받음
  const face = ({ back = '', front = '', hat = '', ...o }) => k.head({ view: 'front', hair: 'none', ...o }, { back, front, hat });
  const coin = (x, y, r = 16, c = TAN) => dot(x, y, r, c, `stroke="${K}" stroke-width="3.4"`) + dot(x, y, r * 0.55, 'none', `stroke="${K}" stroke-width="2.4"`);
  // ── 사람들 ──
  const strap = P('M-23,-2 C-26,18 -16,34 3,34 C22,34 32,18 29,-2 C28,12 22,22 14,24 C8,20 -2,20 -8,24 C-16,20 -21,12 -23,-2Z', `fill="${K}"`) + line('M7,10 C2,6 -3,8 -7,11 M9,10 C14,6 19,8 23,11', 3.2);
  const plume = (d) => `<g transform="translate(4,-36) rotate(${d})">${P('M0,0 C-14,-14 -12,-34 4,-44 C12,-30 12,-12 0,0Z', ink(RED, 2.4))}${line('M0,-2 C2,-16 2,-26 3,-36', 1.8)}</g>`;
  const turban = (d = 10) => plume(d) + P('M-27,-7 C-42,-22 -30,-44 -10,-44 C0,-52 22,-50 28,-40 C46,-34 44,-14 33,-7 C18,-18 -10,-18 -27,-7Z', ink(L, 2.8)) + line('M-32,-20 C-10,-34 10,-40 26,-41 M-18,-14 C4,-20 24,-26 39,-24', 2.6, MID) + dot(4, -30, 5, TAN, `stroke="${K}" stroke-width="2.6"`);
  const rich = ({ m = 'smile', f = 10, ...o } = {}) => doll({ w: 1.55, h: 1, flare: 0.35, c: MID, c2: MID, face: 'wide', brow: 'thick', hat: turban(f), deco: P('M-14,-152 L-30,-96 L-16,-94 L2,-134 L20,-94 L34,-96 L18,-152Z', ink(L, 2.6)) + line('M-24,-140 Q2,-104 28,-140', 6, TAN) + dot(2, -120, 8, RED, `stroke="${K}" stroke-width="2.6"`), low: P('M-12,-98 L-20,-4 H24 L16,-98Z', ink(L, 2.6)) + line('M2,-94 V-8', 2.4, MID), ...o, mouth: 'none', front: lips(m, K, 15) + strap });
  const wisp = (m) => P('M-10,12 C-14,30 -6,40 -4,58 C-2,76 4,86 10,96 C14,78 20,66 18,48 C22,36 24,24 19,12 C12,18 0,18 -10,12Z', ink(L, 2.6)) + line('M0,30 q0,24 6,44 M11,28 q2,18 -1,32', 1.8, MID) + line('M8,9 C2,7 -6,10 -9,16 M8,9 C14,7 20,10 23,16', 3.6) + line('M8,9 C2,7 -6,10 -9,16 M8,9 C14,7 20,10 23,16', 1.4, L) + lips(m, K, 18);
  const sage = ({ m = 'smile', ...o } = {}) => doll({ tuck: true, w: 0.92, h: 1, flare: 0.3, lean: 7, c: TAN, c2: TAN, face: 'slim', brow: 'white', old: true, back: blob([[-19, 0, 6], [-21, 8, 5], [24, 0, 6], [26, 8, 5]], L, 2.2), hat: P('M-16,-19 C-14,-33 20,-33 22,-19 Q4,-26 -16,-19Z', ink(MID, 2.6)), deco: P('M-20,-150 L-26,-98 L-8,-98 L-8,-154Z M22,-150 L26,-98 L10,-98 L10,-154Z', ink(MID, 2.4)) + P('M13,-122 h10 v12 h-10Z', ink(L, 1.8)), ...o, mouth: 'none', front: wisp(m) });
  const kid = (o = {}) => doll({ tuck: true, skirt: false, btn: false, bare: true, w: 0.76, h: 0.68, big: 1.46, c: TAN, c2: L, face: 'slim', hair: 'kid', eyes: 'big', hat: line('M4,-28 C2,-40 8,-46 16,-46', 5), deco: P('M-24,-150 L-36,-70 H-12 L-6,-150Z M22,-150 L38,-70 H14 L10,-150Z', ink(MID, 2.6)), ...o });
  // 이웃
  const vl = veil(TAN, 40);
  const jarOn = P('M-14,-62 C-34,-70 -34,-104 -10,-110 V-122 H18 V-110 C42,-104 42,-70 22,-62Z', ink(MID, 3)) + line('M-26,-88 H34', 3, L);
  const waterW = (o = {}) => doll({ w: 0.96, h: 1.04, flare: 0.6, c: L, c2: TAN, face: 'round', mood: 'smile', back: vl.back, hat: vl.hat + `<g transform="translate(0,24)">${jarOn}</g>`, arm: [44, -224], ...o });
  const gramp = (o = {}) => doll({ w: 1.05, h: 0.84, lean: 16, flare: 0.3, c: MID, c2: MID, face: 'hollow', old: true, brow: 'white', stache: 'droop', hat: P('M-22,-9 C-22,-32 28,-32 28,-9 Q4,-22 -22,-9Z', ink(L, 2.6)), arm: [66, -112], hold: line('M0,112 V-26 C0,-46 -24,-44 -22,-28', 8), ...o });
  const tot = (i, o = {}) => doll({ tuck: true, skirt: i === 1, btn: false, bare: true, w: 0.9, h: 0.62, c: [L, TAN][i], c2: [MID, TAN][i], face: 'kid', ...(i ? { hair: 'plain', back: line('M-22,4 q-16,10 -14,28 M28,4 q16,10 14,28', 8) } : { hair: 'messy' }), mood: 'laugh', ...o });
  const wife = (o = {}) => doll({ w: 1.2, h: 0.95, flare: 1, c: MID, c2: L, face: 'wide', blush: false, freckle: true, hair: 'plain', mood: 'laugh', ...o });
  // ── 물건과 곳 ──
  const loaf = (x, y, s) => G(x, y, P('M-60,0 C-76,-40 -40,-56 0,-56 C40,-56 76,-40 60,0Z', ink(TAN, 5)) + line('M-28,-44 l10,24 M-2,-48 l8,26 M24,-46 l6,22', 5, MID), s);
  const steam = (x, y, s = 1) => A(line(`M${x - 20 * s},${y} q${-16 * s},${-22 * s} 0,${-44 * s} q${16 * s},${-22 * s} 0,${-44 * s} M${x + 20 * s},${y} q${-16 * s},${-22 * s} 0,${-44 * s} q${16 * s},${-22 * s} 0,${-44 * s}`, 6 * s, MID), { t: [[0, 6], [0, -8]] });
  // 문이 있는 큰 집
  const mansion = (x, y, s, shut = true) => G(x, y, `${wall(-230, -330, 230, 0, L, 6)}${P('M-250,-330 H250 V-362 H-250Z', ink(MID, 6))}${[-150, 150].map((q) => P(`M${q - 32},-150 v-70 q32,-40 64,0 v70Z`, ink(TAN, 5)) + line(`M${q},-152 v-84 M${q - 30},-184 h60`, 4)).join('')}${arch(0, 0, 130, 220, MID, 7)}${shut ? line('M0,-4 V-218', 5) + [-40, 40].map((q) => line(`M${q - 14},-60 h28 M${q - 14},-130 h28`, 7)).join('') + dot(-12, -96, 6, L) + dot(12, -96, 6, L) : ''}${[-120, 120].map((q) => P(`M${q - 14},0 V-250 h28 V0Z M${q - 22},-250 h44 v-18 h-44Z`, ink(TAN, 5))).join('')}`, s);
  const M0 = (x, y, w, h) => `M${x - w / 2},${y - h / 2} h${w} v${h} h${-w}Z`;
  // 창: 틀 안에 바깥 풍경(inner). 유리의 반짝임
  const pane = (x, y, w, h, inner, id) => `<clipPath id="${id}"><path d="${M0(x, y, w, h)}"/></clipPath>${P(M0(x, y, w, h), ink(L, 4))}<g clip-path="url(#${id})">${inner}</g>${line(M0(x, y, w, h), 30)}${line(M0(x, y, w, h), 20, TAN)}${P(`M${x - w / 2 - 34},${y + h / 2 + 8} h${w + 68} v26 h${-w - 68}Z`, ink(MID, 6))}`;
  // 거울: 은을 바른 유리(뒤가 어두움)에 비친 것만
  const glassM = (x, y, rx, ry, inner, id, c = '#d8c29a') => `<clipPath id="${id}"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/></clipPath><ellipse cx="${x}" cy="${y}" rx="${rx + 26}" ry="${ry + 26}" ${ink(MID, 7)}/>${Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 6.283; return dot(+(x + (rx + 13) * Math.cos(a)).toFixed(0), +(y + (ry + 13) * Math.sin(a)).toFixed(0), 6, TAN); }).join('')}<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(c, 6)}/><g clip-path="url(#${id})">${inner}</g>`;
  const shine = (x, y, s = 1) => line(`M${x},${y} l${40 * s},${-56 * s} M${x + 30 * s},${y + 8 * s} l${24 * s},${-34 * s}`, 7 * s, L);
  const outside = (o = 1) => `${town(400, 0.5)}${land(420)}`;
  const inroom = () => `${wash(0.38)}${floor(630, MID)}`;
  const selves = (x, y, s, o = {}) => G(x, y, rich(o), s, -1);
  const table = (x, y, w, s = 1) => G(x, y, line(`M${-w * 0.42},-60 V0 M${w * 0.42},-60 V0`, 18) + P(`M${-w / 2},-84 H${w / 2} V-58 H${-w / 2}Z`, ink(MID, 6)), s);
  return [
    // 나누지 않는 부자
    S([0, 1], [0, 1], 'day', [0.5, 0.35],
      () => `${jud(330, 0.4)}${home(130, 520, 0.6)}${home(1060, 520, 0.6, { f: -1 })}${land(510)}${mansion(600, 560, 1.12)}${G(600, 640, rich({ m: 'flat', eyes: 'shut', brow: 'up', arm: [34, -96], arm2: [-34, -96] }), 1.05)}`,
      () => `${wash(0.3)}${[[190, 640], [270, 640], [350, 640], [230, 600], [310, 600], [270, 560], [860, 640], [940, 640], [1020, 640], [1100, 640], [900, 600], [980, 600], [1060, 600], [940, 560], [1020, 560], [980, 520]].map(([x, y]) => coin(x, y, 42)).join('')}${G(600, 850, rich({ m: 'smile', eyes: 'shut', brow: 'angry', arm: [92, -130], arm2: [-92, -130] }), 2.4)}`),
    // 빵 한 조각만
    S([2, 3], [2, 3], 'day', [0.5, 0.35],
      () => `${land(620)}${G(870, 860, rich({ m: 'flat', eyes: 'dot', hd: 4, arm: [66, -150], hold: loaf(0, -4, 0.62), arm2: [-60, -100] }), 2.3, -1)}${who('아이', 330, 700, 2, kid({ mood: 'sad', mouth: 'open', brow: 'sad', hd: -8, arm: [70, -150], arm2: [52, -120] }), 1, 210)}`,
      () => `${rays(560, 330, 330, 9, -190, 10, 40)}${who('부자', 560, 860, 2.55, rich({ m: 'laugh', mood: 'angry', eyes: 'tight', f: 22, arm: [98, -160], arm2: [-36, -124], hold2: loaf(-6, -6, 0.6) }), 1, 290)}`),
    S([4], [], 'day', [0.5, 0.35],
      () => `${wall(-40, -30, 1240, 640, L, 6)}${floor(620, TAN)}${arch(720, 620, 330, 540, TAN, 9)}${arch(720, 620, 270, 505, MID, 7)}${line('M720,120 V616 M610,260 h70 M760,260 h70 M610,470 h70 M760,470 h70', 9)}${dot(700, 380, 12, L)}${dot(740, 380, 12, L)}${A(line('M520,240 l-60,-26 M510,330 h-70 M520,420 l-60,26 M920,240 l60,-26 M930,330 h70 M920,420 l60,26', 13, RED), { t: [[0, 0], [0, 6]] })}${G(260, 680, kid({ mood: 'sad', eyes: 'shut', hd: 12, arm: [26, -80], arm2: [-26, -80] }), 1.6)}`),
    // 지혜로운 선생님 댁
    S([5], [4], 'day', [0.5, 0.35],
      () => `${jud(360, 0.45)}${olive(1050, 500, 1.05, 0.9)}${land(520)}${sth(720, 570, 1.35, { w: 260, h: 200, door: K, dx: 40 })}${G(650, 640, sage({ m: 'smile', arm: [60, -150] }), 1.2, -1)}${G(340, 640, rich({ m: 'flat', walk: true, arm: [54, -96] }), 1.25)}`),
    S([6, 7], [], 'day', [0.5, 0.35],
      () => `${inroom()}${pane(860, 270, 330, 300, outside(), 'wa')}${who('선생님', 420, 820, 2.15, sage({ m: 'open', arm: [90, -176], arm2: [-40, -90] }), 1, 240, 10)}`,
      () => `${inroom()}${pane(780, 290, 420, 350, `<g transform="translate(180,40)">${outside()}</g>`, 'wb')}${shine(650, 260, 1.4)}${G(420, 750, rich({ m: 'flat', eyes: 'dot', arm: [60, -100] }), 1.75)}`),
    // 창으로 보이는 이웃들
    S([8, 9], [5, 6], 'day', [0.5, 0.35],
      () => `${inroom()}${pane(720, 280, 420, 350, `<g transform="translate(120,40)">${outside()}</g>`, 'wc')}${who('선생님', 280, 780, 1.95, sage({ m: 'open', brow: 'up', arm: [84, -170] }), 1, 240, 8)}${G(1060, 780, rich({ m: 'flat' }), 1.8, -1)}`,
      () => `${wash(0.5, MID)}${pane(660, 300, 900, 480, `${town(330, 0.5)}${land(380)}${G(470, 510, waterW({ walk: true }), 1.15)}${bob(G(760, 520, tot(0, { arm: [60, -160], arm2: [-60, -160], walk: true }), 1.25), 16)}${G(930, 520, tot(1, { arm: [60, -150], arm2: [-60, -110], walk: true }), 1.25, -1)}`, 'wd')}${who('부자', 130, 830, 1.9, rich({ m: 'open', brow: 'up', eyes: 'dot', arm: [70, -150] }), 1, 270)}`),
    S([10], [], 'day', [0.5, 0.35],
      () => `${wash(0.5, MID)}${pane(660, 300, 900, 480, `${town(330, 0.5)}${land(380)}${A(G(700, 520, gramp({ walk: true }), 1.5), { t: [[-20, 0], [20, 0]] })}${olive(1010, 480, 0.8)}`, 'we')}${who('부자', 130, 830, 1.9, rich({ m: 'open', brow: 'soft', eyes: 'dot', arm: [70, -150] }), 1, 270)}`),
    // 거울에는
    S([11, 12], [7, 8], 'day', [0.5, 0.35],
      () => `${inroom()}${glassM(850, 290, 160, 210, shine(780, 300, 1.8), 'ma')}${who('선생님', 380, 820, 2.15, sage({ m: 'open', eyes: 'happy', arm: [92, -172], arm2: [-40, -90] }), 1, 240, 10)}`,
      () => `${wash(0.45)}${glassM(780, 320, 235, 285, `${selves(780, 850, 2.35, { m: 'oh', brow: 'up', eyes: 'big', arm: [50, -90] })}${shine(600, 330, 1.5)}`, 'mb')}${who('부자', 270, 900, 2.35, rich({ m: 'oh', brow: 'up', eyes: 'big', arm: [96, -140] }), 1, 285)}`),
    // 창과 거울, 똑같은 유리
    S([13, 14, 15], [9, 10, 11], 'day', [0.5, 0.35],
      () => `${wash(0.25)}${pane(300, 230, 250, 270, `<g transform="translate(-170,30) scale(.8)">${outside()}</g>`, 'wf')}${glassM(910, 230, 125, 155, shine(850, 250, 1.4), 'mc')}${line('M556,240 h88 M556,282 h88', 14)}${who('선생님', 600, 890, 1.75, sage({ m: 'open', arm: [84, -168], arm2: [-90, -168] }), 1, 240, 8)}`,
      () => `${wash(0.25)}${G(470, 330, P('M-60,-220 L40,-250 V210 L-60,240Z', ink(L, 7)) + shine(-40, 0, 1.1))}${G(640, 330, P('M-50,-224 L50,-250 V210 L-50,236Z', ink('#8f8f8f', 7)) + line('M-30,-150 l60,-16 M-30,-60 l60,-16 M-30,30 l60,-16 M-30,120 l60,-16', 5, L))}${line('M740,200 h110 m-90,-26 l-26,26 l26,26', 9, RED)}${G(960, 200, line('M0,0 L120,-90', 20) + line('M0,0 L120,-90', 10, MID) + P('M-60,50 L-10,-16 L18,12 L-34,70Z', ink('#8f8f8f', 5)))}${who('선생님', 170, 850, 1.9, sage({ m: 'open', arm: [80, -150] }), 1, 240, 8)}`,
      () => `${wash(0.3)}${pane(330, 300, 380, 420, `${`<g transform="translate(-280,60)">${outside()}</g>`}${G(260, 480, waterW(), 0.9)}${G(400, 480, tot(0, { arm: [60, -160] }), 1)}`, 'wg')}${glassM(890, 300, 180, 215, selves(890, 700, 1.75, { m: 'flat', arm: [50, -90] }), 'md')}${who('선생님', 604, 800, 1.3, sage({ m: 'open', arm: [84, -168], arm2: [-90, -168] }), 1, 240, 8)}`),
    // 오래오래
    S([16, 17], [12, 13], 'day', [0.5, 0.35],
      () => `${wash(0.55, MID)}${glassM(600, 300, 300, 270, `${selves(600, 1080, 3.6, { m: 'flat', eyes: 'dot', brow: 'sad', f: 34, arm: [50, -90] })}`, 'me')}`,
      () => `${wash(0.4)}${glassM(950, 300, 150, 200, selves(950, 700, 1.75, { m: 'sad', eyes: 'shut', brow: 'sad', f: 50 }), 'mf')}${who('부자', 420, 880, 2.45, rich({ m: 'sad', eyes: 'shut', brow: 'sad', f: 62, hd: 8, arm: [22, -124], arm2: [-50, -90] }), 1, 285)}`),
    S([18, 19, 20], [14, 15, 16], 'day', [0.5, 0.35],
      () => `${who('부자', 260, 860, 2.2, rich({ m: 'sad', brow: 'sad', eyes: 'dot', f: 62, arm: [20, -124], arm2: [-50, -90] }), 1, 285)}${st.thought(`${[0, 1, 2, 3].map((c) => Array.from({ length: 2 + c * 2 }, (_, i) => coin(690 + c * 100, 420 - i * 30, 26)).join('')).join('')}${G(960, 210, face({ face: 'wide', brow: 'thick', eyes: 'shut', mouth: 'none', front: lips('flat', K, 15) + strap, hat: turban(10) }), 1.2)}`, { x: 850, y: 290, r: 270, ry: 210, from: [430, 220] })}`,
      () => `${wash(0.3)}${pane(820, 310, 430, 420, `<g transform="translate(220,60)">${outside()}</g>${G(740, 490, waterW(), 1.05)}${G(920, 490, tot(1, { arm: [60, -160] }), 1.15)}${P('M600,90 H1040 V230 C980,280 940,200 880,250 C820,300 780,210 720,260 C680,290 640,240 600,270Z', ink('#8f8f8f', 6))}${line('M640,130 h70 M760,170 h80 M900,120 h80', 6, L)}`, 'wh')}${who('선생님', 330, 830, 2.05, sage({ m: 'open', eyes: 'happy', arm: [98, -176], hold: P('M-8,-24 C24,-34 50,-20 44,6 C30,22 0,20 -8,2Z', ink(L, 3)), arm2: [-40, -90] }), 1, 240, 10)}`,
      () => `${inroom()}${pane(930, 270, 300, 320, `<g transform="translate(330,40)">${outside()}</g>`, 'wi')}${rays(440, 330, 280, 7, -170, -10, 36, TAN)}${who('부자', 440, 860, 2.35, rich({ m: 'open', mood: 'happy', brow: 'soft', f: 8, arm: [26, -124], arm2: [-60, -96] }), 1, 285)}`),
    // 다시 만난 아이
    S([21, 22, 23], [17, 18, 19], 'dusk', [0.5, 0.4],
      () => `${jud(330, 0.4)}${home(170, 500, 0.75)}${home(1040, 480, 0.7, { f: -1 })}${olive(640, 460, 0.9, 0.8)}${P('M-40,500 C300,470 800,540 1240,490 V715 H-40Z', ink(TAN, 5))}${G(330, 640, rich({ walk: true, m: 'smile', arm: [66, -176] }), 1.15)}${G(860, 640, kid({ mood: 'surprise', mouth: 'flat', eyes: 'dot', arm: [34, -90] }), 1.2, -1)}`,
      () => `${land(620)}${who('부자', 420, 720, 1.85, rich({ kneel: true, m: 'open', mood: 'smile', brow: 'sad', arm: [96, -118], arm2: [-20, -120] }), 1, 250)}${G(820, 680, kid({ mood: 'smile', arm: [70, -130] }), 1.95, -1)}`,
      () => `${rays(600, 330, 330, 9, -200, 20, 44, TAN)}${who('아이', 600, 790, 3.3, kid({ mood: 'laugh', eyes: 'happy', arm: [84, -176], arm2: [-84, -176] }), 1, 212)}`),
    // 이웃과 둘러앉은 식탁
    S([24, 25], [20, 20], 'dusk', [0.5, 0.45],
      () => `${wash(0.35)}${G(130, 700, gramp({ sit: true, lean: 6, hold: '', arm: [50, -96], mood: 'laugh' }), 1.4)}${G(330, 690, waterW({ sit: true, hat: vl.hat, arm: [50, -110], mood: 'laugh' }), 1.4)}${G(590, 690, rich({ sit: true, m: 'laugh', mood: 'happy', arm: [70, -180], hold: loaf(4, -14, 0.62), arm2: [-60, -110] }), 1.45)}${G(840, 700, kid({ sit: true, mood: 'laugh', arm: [40, -120] }), 1.6, -1)}${G(960, 710, tot(0, { sit: true, arm: [40, -120] }), 1.5, -1)}${G(1090, 710, wife({ sit: true, arm: [44, -100] }), 1.4, -1)}${table(600, 730, 1160)}${loaf(230, 645, 0.75)}${loaf(470, 645, 0.75)}${loaf(730, 645, 0.75)}${loaf(1010, 645, 0.7)}`,
      () => `${wash(0.25)}${G(170, 640, kid({ mood: 'laugh', arm: [70, -150] }), 2.1)}${G(1010, 640, tot(1, { arm: [70, -150] }), 2.1, -1)}${steam(430, 330, 1.4)}${steam(620, 270, 1.6)}${steam(800, 330, 1.4)}${loaf(430, 560, 2)}${loaf(800, 560, 2)}${loaf(615, 570, 2.7)}${P('M-40,560 H1240 V715 H-40Z', ink(MID, 7))}`),
    S([26], [21], 'dusk', [0.5, 0.4],
      () => `${wash(0.55, MID)}${pane(600, 300, 940, 470, `${town(330, 0.5)}${land(400)}${G(330, 520, waterW(), 1.05)}${G(470, 520, rich({ m: 'laugh', mood: 'happy', arm: [66, -190] }), 1.1)}${G(620, 525, kid({ mood: 'laugh', arm: [60, -170], arm2: [-60, -120] }), 1.2)}${G(760, 520, gramp({ lean: 8, mood: 'laugh' }), 1.05)}${G(900, 525, tot(0, { arm: [60, -170] }), 1.1, -1)}${heart(620, 170, 1.6)}`, 'wj')}`),
  ];
};
