// 화사첨족(중국 옛 책 전국책, 초나라). ko·en: 단계마다 시작하는 본문 줄 번호
// 주인 — 배가 나오고 턱이 두 겹, 납작한 검은 관과 양 갈래 콧수염, 무늬 넣은 짙은 옷    돌쇠 — 떡 벌어진 어깨, 더벅머리에 붉은 띠, 짙은 눈썹과 벌어진 이, 소매 없는 조끼
// 복남이 — 홀쭉하고 귀가 큼, 천으로 감싼 상투, 차분한 눈, 밝은 저고리    다른 일꾼 둘 — 대머리 아저씨, 땋은 머리 젊은이    뱀 그림 — 땅에 그은 흰 선
import stage from './kit-stage.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, cut, at, fist } = k;
  const TAN = '#c8a05a', MID = '#7d5a30', st = stage(k);
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 3) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const dot = (x, y, r, c = L, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
  const oval = (x, y, rx, ry, c = L, sw = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(c, sw)}/>`;
  const earth = (y = 580, c = K) => P(`M-40,${y} C240,${y - 12} 440,${y + 8} 660,${y} C880,${y - 8} 1060,${y + 8} 1240,${y - 6} V715 H-40Z`, `fill="${c}"`);
  const floor = (y = 590, c = K) => P(`M-40,${y} H1240 V715 H-40Z`, `fill="${c}"`);
  const glow = (x, y, r, o = 0.5) => dot(x, y, r, L, `opacity="${o}"`);
  const rays = (x, y, r, n = 7, a0 = -160, a1 = -20, l = 40, c = K, sw = 8) => A(Array.from({ length: n }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a); return line(`M${(x + r * C).toFixed(1)},${(y + r * S).toFixed(1)} L${(x + (r + l) * C).toFixed(1)},${(y + (r + l) * S).toFixed(1)}`, sw, c); }).join(''), { s: [1, 1.05], o: [x, y] });
  const SC = (ko, en, sky, light, ...f) => ({ ko, en, sky, light, draw: () => f[at.step]() }); // 장면 하나: 단계마다 그림 하나
  const spark = (l, c = L) => A(l.map(([x, y, s = 1]) => G(x, y, P('M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5Z', ink(c, 2.4)), s)).join(''), { t: [[0, 0], [4, -6]] });
  const collar = (c = L) => P('M-14,-153 L8,-112 L0,-106 L-20,-146Z M18,-153 L-6,-104 L2,-98 L24,-146Z', ink(c, 2.4));
  const slv = (c) => P('M-30,-12 L10,-10 L8,38 C-6,44 -22,40 -30,34Z', c === K ? `fill="${K}" stroke="${L}" stroke-width="2"` : ink(c, 3));
  const doll = (o = {}) => {
    const { skirt = true, c = K, c2 = c, w = 1, h = 1, arm = [44, -92], arm2 = [-44, -92], hold = '', hold2 = '', hd = 0, lean = 0, walk = false, sit = false, kneel = false, out = false, splint = '', big = 1.5, back = '', front = '', hat = '', deco = '', low = '', ruff = '', hose = L, ...f } = o;
    const ed = (q) => (q === K ? `fill="${K}" stroke="${L}" stroke-width="2" stroke-linejoin="round"` : ink(q, 3.2)), sm = (q) => (q === K ? L : K);
    const limbO = (s, e, hd2, it) => {
      const [dx, dy] = [e[0] - s[0], e[1] - s[1]], d = Math.hypot(dx, dy) || 1, b = Math.sqrt(Math.max(0, 74 * 74 - d * d)) * 0.6, q = dy > 20 && dx * s[0] > 0 && Math.abs(dx) < 45 ? (s[0] > 0 ? -1 : 1) : (Math.abs(dx / d) < 0.35 ? s[0] * -dy > 0 : dx > 0) ? 1 : -1, m = [s[0] + dx / 2 - (dy / d) * b * q, s[1] + dy / 2 + (dx / d) * b * q];
      const r = `M${s} Q${m[0].toFixed(1)},${m[1].toFixed(1)} ${e}`;
      return `${it ? G(e[0], e[1], it) : ''}${line(r, 21, c === K ? L : K)}${line(r, c === K ? 17 : 15, c)}${fist(e[0], e[1], 9.5)}`;
    };
    const dn = out ? 74 : sit || kneel ? 42 : 0, W = (x) => +(x * w).toFixed(1);
    const shoe = (x, y = 0) => P(`M${x - 9},${y - 12} H${x + 8} C${x + 18},${y - 10} ${x + 24},${y - 6} ${x + 22},${y} H${x - 10}Z`, ed(K));
    const leg = (x, r) => { const d = P(`M${x - 8},-48 H${x + 8} L${x + 7},-8 H${x - 7}Z`, ink(hose, 2.8)) + P(`M${x - 13},-76 H${x + 13} L${x + 11},-34 H${x - 11}Z`, ed(c2)) + shoe(x); return walk ? A(d, { o: [x * 0.3, -70], r }) : d; };
    const under = out ? line('M-4,-20 L30,-30 L58,-9', 24, sm(c2)) + line('M-4,-20 L30,-30 L58,-9', 20, c2) + line('M0,-14 H100', 25, K) + line('M0,-14 H60', 20, c2) + line('M66,-14 H98', 19, hose) + G(110, -12, shoe(0), 1, 1, -80) + splint : skirt
      ? (dn ? P(`M${W(-18)},-58 C${W(-54)},-50 ${W(-64)},-20 ${W(-62)},0 H${W(68)} C${W(72)},-26 ${W(56)},-54 ${W(20)},-58Z`, ed(c2)) + line(`M${W(-20)},-44 C${W(-32)},-30 ${W(-34)},-18 ${W(-34)},-8 M${W(16)},-46 C${W(34)},-34 ${W(38)},-20 ${W(38)},-8`, 2.6, sm(c2))
        : (walk ? A(shoe(-20), { o: [0, -60], r: [-10, 10] }) + A(shoe(16), { o: [0, -60], r: [10, -10] }) : shoe(-22) + shoe(14)) + P(`M${W(-19)},-100 C${W(-30)},-72 ${W(-36)},-34 ${W(-40)},-6 C${W(-20)},1 ${W(20)},1 ${W(41)},-6 C${W(38)},-34 ${W(33)},-72 ${W(21)},-100Z`, ed(c2)) + line(`M${W(-4)},-98 C${W(8)},-66 ${W(14)},-34 ${W(12)},-4`, 2.6, sm(c2)))
      : sit ? line('M-6,-46 H40 V-22', 27, sm(c2)) + line('M-6,-46 H40 V-22', 23, c2) + line('M40,-18 V-8', 15, K) + line('M40,-18 V-8', 10, hose) + shoe(40)
        : kneel ? line('M-6,-44 L-12,-10 L-46,-8', 25, sm(c2)) + line('M-6,-44 L-12,-10 L-46,-8', 21, c2) + line('M6,-46 L42,-44 V-10', 25, sm(c2)) + line('M6,-46 L42,-44 V-14', 21, c2) + shoe(40)
          : leg(-14, [-16, 14]) + leg(14, [14, -16]);
    const top = skirt ? P(`M${W(-20)},-150 C${W(-28)},-130 ${W(-22)},-110 ${W(-18)},-96 H${W(20)} C${W(24)},-110 ${W(30)},-130 ${W(22)},-150 C10,-157 -8,-157 ${W(-20)},-150Z`, ed(c))
      : P(`M${W(-22)},-150 C${W(-32)},-126 ${W(-34)},-96 ${W(-42)},${dn ? -78 : -52} H${W(44)} C${W(36)},-96 ${W(34)},-126 ${W(24)},-150 C10,-157 -8,-157 ${W(-22)},-150Z`, ed(c)) + line(`M${W(-32)},${dn ? -84 : -86} H${W(34)}`, 7, c === K ? L : K) + line(`M${W(6)},-108 L${W(16)},${dn ? -80 : -56}`, 2.4, sm(c));
    return `<g transform="scale(1,${h})">${under}${low}<g transform="translate(0,${dn}) rotate(${lean},0,-98)">${limbO([W(-17), -140], arm2, 0, hold2)}${top}${deco}${arm[1] > -148 ? limbO([W(18), -140], arm, 0, hold) : ''}<g transform="translate(-2,-187) scale(${big},${+(big / h).toFixed(3)}) rotate(${hd - lean * 0.5})">${k.head({ view: 'front', hair: 'none', ...f }, { back, front, hat })}</g>${ruff}${arm[1] > -148 ? '' : limbO([W(18), -140], arm, 0, hold)}</g></g>`;
  };
  const wrap = (c, o) => ({ hold: ((o.arm || [0, 0])[1] < -160 ? '' : slv(c)) + (o.hold || ''), hold2: `<g transform="scale(-1,1)">${(o.arm2 || [0, 0])[1] < -160 ? '' : slv(c)}</g>${o.hold2 || ''}` });
  const W = (n, x, y, g, s = 1, f = 1, top = 250) => `${G(x, y, g, s, f)}${n ? N(n, x, Math.max(80, y - top * s)) : ''}`; // 인물과 이름표
  const host = (o = {}) => doll({ w: 1.6, h: 0.98, c: K, c2: K, face: 'wide', brow: 'soft', stache: 'droop', blush: true, mood: 'happy', hair: 'plain', hat: P('M-23,-10 C-26,-30 -16,-38 -8,-38 L-4,-50 H14 L18,-38 C30,-38 36,-28 31,-10 C16,-20 -8,-20 -23,-10Z', ink(K, 1.6)) + cut('M-22,-18 C-8,-27 16,-27 30,-18', 3) + dot(5, -30, 5, RED), front: line('M-6,31 q10,6 20,0', 2.2), deco: collar(L) + P('M-33,-112 H35 V-94 H-33Z', ink(RED, 2.4)) + cut('M-24,-128 q6,-8 12,0 M14,-128 q6,-8 12,0', 2.6), low: o.sit ? '' : cut('M-38,-60 q10,-10 20,0 M-8,-60 q10,-10 20,0 M22,-60 q10,-10 20,0 M-48,-28 q10,-10 20,0 M-14,-28 q10,-10 20,0 M24,-28 q10,-10 20,0', 3), ...o, ...wrap(K, o) });
  const band = P('M-22,-13 C-8,-21 16,-21 28,-13 L28,-6 C16,-14 -8,-14 -22,-6Z', ink(RED, 1.8)) + line('M-20,-9 L-38,0 M-20,-9 L-36,-16', 5, RED);
  const dol = (o = {}) => doll({ skirt: false, w: 1.46, h: 1, c: L, c2: K, face: 'wide', brow: 'thick', nose: 'snub', mood: 'smile', hair: 'messy', hat: band, deco: P('M-30,-153 L-10,-150 L-4,-60 H-60 C-54,-90 -46,-124 -30,-153Z M34,-153 L14,-150 L8,-60 H62 C56,-90 50,-124 34,-153Z', ink(MID, 2.8)) + line('M-46,-84 H50', 8), ...o });
  const wrapBun = P('M-10,-28 C-20,-56 26,-56 16,-28Z', ink(TAN, 2.4)) + line('M-11,-32 H17', 5) + line('M14,-32 l16,8 M14,-32 l18,-2', 4, TAN);
  const bok = (o = {}) => doll({ skirt: false, w: 0.98, h: 1.1, c: TAN, c2: MID, face: 'slim', ear: 'big', brow: 'soft', mood: 'smile', hair: 'up', hat: wrapBun, deco: collar(L), ...o });
  const SHOUT = 'M1,20 Q8,7 15,20 Q8,16 1,20Z M4,17 Q8,11 12,17 M6,15 h4'; // 따지는 입(양끝이 처진 벌린 입)
  const w1 = (o = {}) => doll({ skirt: false, w: 1.24, h: 0.9, c: MID, c2: TAN, face: 'round', stache: 'short', brow: 'thick', hat: line('M-8,-19 q5,3 10,0 M10,-20 q5,3 9,0', 1.8), deco: collar(TAN), ...o });
  const w2 = (o = {}) => doll({ skirt: false, w: 1.02, h: 0.98, c: L, c2: K, face: 'long', brow: 'up', freckle: true, hair: 'plain', back: dot(-24, 14, 12, K) + line('M-20,6 l-6,14', 4, MID), deco: collar(MID), ...o });
  const stick = line('M0,-34 L0,64', 8, MID) + line('M0,-8 l14,-14', 5, MID);
  // 꿀물 단지: 아래 가운데 원점, 높이 120
  const jar = (s = 1, inner = '') => `<g transform="scale(${s})">${P('M-34,-104 C-74,-84 -66,-14 -36,0 H36 C66,-14 74,-84 34,-104Z', ink(MID, 4.4))}${P('M-40,-104 H40 V-120 H-40Z', ink(TAN, 3.6))}${line('M-58,-62 q58,22 116,0', 4, L)}${line('M-58,-50 q58,22 116,0', 7, RED)}${inner}</g>`;
  // ── 땅에 그린 뱀 ── 가운데 원점, 길이 약 460. n 발 수, p 그린 만큼(0~1)
  const body = 'M-210,30 C-170,-60 -110,-60 -70,10 C-30,80 30,80 70,10 C100,-46 140,-60 178,-30';
  const snake = ({ n = 0, p = 1, s = 1, c = L, w = 1 } = {}) => `<g transform="scale(${s})">${[-150, -44, 36, 118].slice(0, n).map((x, i) => { const y = [-36, 50, 58, -36][i], d = [1, 1, 1, 1][i]; return line(`M${x},${y + 14 * d} v34 l-14,16 M${x},${y + 48} l0,18 M${x},${y + 48} l14,16`, 9 * w, RED); }).join('')}${P(body, `fill="none" stroke="${c}" stroke-width="${34 * w}" stroke-linecap="round"${p < 1 ? ` stroke-dasharray="${(560 * p).toFixed(0)} 900"` : ''}`)}${P(body, `fill="none" stroke="${K}" stroke-width="${22 * w}" stroke-linecap="round"${p < 1 ? ` stroke-dasharray="${(560 * p).toFixed(0)} 900"` : ''}`)}${P(body, `fill="none" stroke="${c}" stroke-width="${8 * w}" stroke-dasharray="${p < 1 ? Array(Math.max(1, Math.round((560 * p) / 26))).fill('4 22').join(' ') + ' 0 900' : '4 22'}"`)}${p < 1 ? '' : P('M158,-52 C190,-74 236,-60 240,-30 C236,-6 190,-2 162,-14Z', `fill="${K}" stroke="${c}" stroke-width="7"`) + dot(206, -40, 7, c) + line('M240,-28 h26 l12,-10 M266,-28 l12,10', 5, RED)}</g>`;
  const dirt = `${P('M-40,-40 H1240 V715 H-40Z', `fill="${K}"`)}${[[80, 90], [300, 620], [560, 60], [1080, 110], [1130, 560], [60, 480], [760, 640]].map(([x, y]) => line(`M${x},${y} q16,-10 34,0`, 5, MID)).join('')}`;
  const hand = (x, y, c, f = 1, a = 0) => G(x, y, line('M0,0 L74,-86', 13, MID) + P('M60,-60 C110,-110 260,-220 420,-330 L480,-250 C330,-170 180,-70 110,-20Z', ink(c, 5)) + dot(80, -44, 34, L, `stroke="${K}" stroke-width="5"`) + line('M50,-50 l34,-26 M54,-30 l36,-24', 16) + line('M50,-50 l34,-26 M54,-30 l36,-24', 9, L), 1, f, a);
  // ── 곳 ── 초나라 큰 집: 높은 기둥, 치켜든 처마, 붉은 등
  const hall = (x, y, s) => G(x, y, P('M-260,0 V-22 H260 V0Z', ink(TAN, 4)) + P('M-210,-22 V-150 H210 V-22Z', ink(TAN, 4)) + [-206, -104, 104, 206].map((q) => line(`M${q},-22 V-150`, 15, RED) + line(`M${q - 8},-22 V-150 M${q + 8},-22 V-150`, 2.6)).join('') + P('M-300,-150 C-250,-150 -220,-176 -190,-220 H190 C220,-176 250,-150 300,-150 C284,-136 262,-134 240,-136 H-240 C-262,-134 -284,-136 -300,-150Z', `fill="${K}" stroke="${L}" stroke-width="2"`) + cut('M-180,-150 L-160,-208 M-90,-146 L-82,-212 M0,-146 V-212 M90,-146 L82,-212 M180,-150 L160,-208', 3) + P('M-60,-22 V-122 H60 V-22Z', ink(L, 4)), s);
  const altar = `${P('M-90,0 V-10 H90 V0Z M-76,-10 V-60 H76 V-10Z M-100,-60 H100 V-74 H-100Z', ink(MID, 4))}${dot(-52, -90, 14, RED, `stroke="${K}" stroke-width="3"`)}${dot(-24, -90, 14, RED, `stroke="${K}" stroke-width="3"`)}${dot(-38, -112, 14, RED, `stroke="${K}" stroke-width="3"`)}${P('M20,-74 L14,-100 H66 L60,-74Z', ink(TAN, 3))}${[30, 40, 50].map((x) => line(`M${x},-100 V-138`, 4)).join('')}${A(line('M40,-146 q-18,-26 0,-46 q18,-22 0,-46', 7, MID), { t: [[0, 0], [8, -6]] })}`;
  const yard = (y = 580) => `${st.mtPillar({ op: 0.22, y: 540 })}${earth(y)}`;
  const cup = (x, y, s = 1, f = 0) => G(x, y, P('M-30,-26 C-28,6 28,6 30,-26Z', ink(L, 3.6)) + oval(0, -26, 30, 8, f ? TAN : L, 3) + line('M-14,4 H14', 6), s);
  const squat = (g, x, y, s, f = 1) => G(x, y, g, s, f);
  const draw = { kneel: true, lean: 14, arm: [58, -66], arm2: [30, -80], hold: G(0, 0, stick, 1, 1, 24) };
  return [
    SC([0, 1, 2], [0, 0, 1], 'day', [0.5, 0.35],
      () => `${yard(570)}${hall(600, 580, 1.35)}${G(600, 566, altar, 0.62)}${G(1090, 580, st.treeGinkgo({ op: 0.9 }), 0.8)}`,
      () => `${yard(590)}${G(330, 640, host({ mood: 'happy', arm: [70, -118], arm2: [40, -100], hold: G(4, 40, jar(0.62)) }), 1.45)}${G(610, 640, dol({ mood: 'laugh', arm: [40, -96] }), 1.3, -1)}${G(780, 640, bok({ mood: 'happy' }), 1.25, -1)}${G(930, 640, w1({ mood: 'happy' }), 1.25, -1)}${G(1070, 640, w2({ mood: 'happy' }), 1.25, -1)}`,
      () => `${glow(600, 330, 330)}${W('주인', 540, 840, host({ mood: 'happy', mouth: 'laugh', arm: [60, -122], arm2: [-60, -92], hold: '' }), 2.4, 1, 255)}${G(850, 600, jar(2))}`),
    SC([3, 4, 5, 6], [2, 3, 4, 6], 'day', [0.5, 0.35],
      () => `${floor(-40, TAN)}${dot(600, 330, 220, MID, `stroke="${K}" stroke-width="12"`)}${dot(600, 330, 158, K, `stroke="${TAN}" stroke-width="16"`)}${dot(600, 344, 66, '#d9a441')}${line('M566,330 q24,-12 50,0', 6, L)}${[[180, 170], [180, 510], [1020, 170], [1020, 510]].map(([x, y]) => dot(x, y, 74, L, `stroke="${K}" stroke-width="8"`) + dot(x, y, 52, L, `stroke="${TAN}" stroke-width="6"`)).join('')}`,
      () => `${glow(600, 330, 330)}${W('복남이', 520, 830, bok({ mood: 'sad', mouth: 'open', brow: 'sad', arm: [70, -132], arm2: [-42, -92], hold: G(0, -4, cup(0, 0, 0.8)) }), 2.5, 1, 252)}`,
      () => `${yard(620)}${W('돌쇠', 480, 760, dol({ mood: 'happy', mouth: 'grin', arm: [66, -196], arm2: [-60, -92], hold: G(0, 0, stick, 1, 1, 14) }), 2.2, 1, 255)}${st.thought(snake({ s: 0.62, c: K, w: 1 }).replace('<g', '<g data-a="1"').replace(/^/, '<g transform="translate(905,270)">') + '</g>', { x: 905, y: 260, r: 170, from: [640, 300] })}`,
      () => `${yard(600)}${W('복남이', 330, 660, bok({ mood: 'happy', mouth: 'open', arm: [56, -196], hold: stick }), 1.55, 1, 252)}${W('돌쇠', 590, 660, dol({ mood: 'laugh', arm: [70, -190], hold: stick }), 1.55, 1, 250)}${G(840, 660, w1({ mood: 'happy', arm: [60, -186], hold: stick }), 1.45)}${G(1050, 660, w2({ mood: 'happy', arm: [56, -190], hold: stick }), 1.45)}`),
    SC([7, 8], [7, 8], 'day', [0.5, 0.35],
      () => `${st.mtPillar({ op: 0.2, y: 420 })}${P('M-40,400 H1240 V715 H-40Z', `fill="${K}"`)}${G(150, 540, dol({ ...draw, mood: 'smile', mouth: 'flat' }), 1.15)}${G(400, 470, bok({ ...draw, mood: 'smile', mouth: 'flat' }), 1.05)}${G(690, 470, w1({ ...draw, mood: 'smile', mouth: 'flat' }), 1.05)}${G(950, 540, w2({ ...draw, mood: 'smile', mouth: 'flat' }), 1.1)}${G(330, 620, snake({ p: 0.5, s: 0.42 }))}${G(560, 530, snake({ p: 0.3, s: 0.36 }))}${G(850, 530, snake({ p: 0.25, s: 0.36 }))}${G(1110, 620, snake({ p: 0.3, s: 0.4 }))}`,
      () => `${dirt}${G(560, 330, snake({ s: 1.75 }))}${hand(860, 520, L)}${line('M870,470 q20,-16 10,-40 M820,560 q-10,20 10,36', 7, L)}`),
    SC([9, 10], [9, 10], 'day', [0.5, 0.35],
      () => `${glow(600, 330, 330)}${earth(640)}${A(W('돌쇠', 600, 720, dol({ mood: 'laugh', walk: true, arm: [60, -200], arm2: [-60, -196], hold: G(0, 0, stick), hold2: G(-14, 0, jar(0.66)) }), 2.05, 1, 255), { t: [[0, 0], [0, -30]] })}${rays(600, 320, 270, 7, -160, -20, 34, RED, 8)}`,
      () => `${yard(610)}${G(520, 720, dol({ mood: 'smile', eyes: 'big', hd: 4, arm: [64, -134], arm2: [-50, -92], hold: G(6, 40, jar(0.72)) }), 2.05)}${G(960, 640, w1({ ...draw, mood: 'smile' }), 0.85)}${G(1090, 640, w2({ ...draw, mood: 'smile' }), 0.85)}`),
    SC([11], [], 'day', [0.5, 0.35],
      () => `${dirt}${G(200, 200, snake({ p: 0.66, s: 0.72 }))}${G(640, 380, snake({ p: 0.5, s: 0.8 }))}${G(900, 160, snake({ p: 0.4, s: 0.72 }))}${hand(270, 238, TAN)}${hand(640, 420, MID)}${hand(880, 180, L)}`),
    SC([12, 13, 14], [11, 12, 13], 'day', [0.5, 0.35],
      () => `${glow(600, 330, 330)}${W('돌쇠', 520, 830, dol({ mood: 'smile', eyes: 'happy', mouth: 'grin', brow: 'up', hd: -8, arm: [62, -128], arm2: [-54, -92], hold: G(0, 0, stick, 1, 1, -16) }), 2.45, 1, 255)}${st.thought(line('M880,200 v60 l-26,30 M880,260 v34 M880,260 l26,30', 14, RED), { x: 880, y: 240, r: 110, from: [660, 300] })}`,
      () => `${dirt}${G(540, 290, snake({ s: 1.75, n: 4 }))}${hand(775, 385, L, 1, 78)}`,
      () => `${st.mtPillar({ op: 0.2, y: 400 })}${P('M-40,440 H1240 V715 H-40Z', `fill="${K}"`)}${W('돌쇠', 330, 560, dol({ mood: 'laugh', arm: [88, -110], arm2: [-60, -196], hold: '', hold2: G(-14, 0, jar(0.6)) }), 1.75, 1, 255)}${G(830, 530, snake({ s: 1.05, n: 4 }))}`),
    SC([15, 16, 17], [14, 15, 16], 'day', [0.5, 0.35],
      () => `${dirt}${G(560, 330, snake({ s: 1.6 }))}${hand(930, 330, TAN)}${N('복남이', 1050, 90)}`,
      () => `${yard(600)}${P('M-40,600 H1240 V715 H-40Z', `fill="${K}"`)}${W('복남이', 560, 640, bok({ mood: 'laugh', arm: [56, -198], arm2: [-56, -196], hold: stick }), 1.85, 1, 252)}${G(230, 642, snake({ s: 0.52 }))}${G(990, 640, dol({ mood: 'surprise', arm: [50, -92], arm2: [-40, -100], hold2: G(-10, 40, jar(0.6)) }), 1.35, -1)}`,
      () => `${glow(600, 340, 330)}${earth(650)}${W('돌쇠', 370, 760, dol({ mood: 'angry', brow: 'angry', mouth: SHOUT, arm: [88, -118], arm2: [-60, -92], hold: '' }), 2.05, 1, 255)}${G(840, 760, bok({ mood: 'angry', brow: 'angry', mouth: 'sad', arm: [82, -118], arm2: [-42, -92] }), 2.05, -1)}${A(G(610, 600, jar(1.15)), { r: [-5, 5], o: [610, 600] })}${line('M520,430 l-20,-30 M700,430 l20,-30', 8, RED)}`),
    SC([18, 19, 20], [17, 18, 19], 'day', [0.5, 0.35],
      () => `${st.mtPillar({ op: 0.2, y: 400 })}${P('M-40,440 H1240 V715 H-40Z', `fill="${K}"`)}${W('복남이', 260, 580, bok({ mood: 'smile', brow: 'up', mouth: 'open', lean: 12, arm: [78, -96], hold: G(0, 0, stick, 1, 1, 130) }), 1.8, 1, 250)}${G(710, 530, snake({ s: 1.05, n: 4 }))}${G(1100, 540, dol({ mood: 'smile', mouth: 'flat', eyes: 'big' }), 1.2, -1)}`,
      () => `${glow(600, 330, 330)}${W('돌쇠', 600, 830, dol({ mood: 'surprise', brow: 'sad', sweat: true, blush: true, arm: [50, -190], arm2: [-60, -92] }), 2.5, 1, 255)}`,
      () => `${dirt}${G(330, 220, snake({ s: 1.05 }))}${G(330, 480, snake({ s: 1.05, n: 4 }))}${G(930, 740, bok({ mood: 'smile', eyes: 'dot', mouth: 'open', arm: [84, -148], arm2: [-42, -92] }), 2, -1)}${N('복남이', 930, 200)}<g fill="none" stroke="${L}" stroke-width="6" stroke-dasharray="9 12">${[[172, 482], [284, 576], [368, 584], [454, 482]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="34" ry="44"/>`).join('')}</g>${spark([[640, 130, 1.3], [90, 120, 1]])}`),
    SC([21, 22], [20, 21], 'day', [0.5, 0.35],
      () => `${glow(600, 330, 330)}${G(560, 830, bok({ mood: 'happy', eyes: 'happy', hd: -14, arm: [40, -150], arm2: [16, -140], blush: true }), 2.5)}${G(740, 360, jar(1.35), 1, 1, -112)}${[[690, 440], [712, 480]].map(([x, y]) => P(`M${x},${y} q-12,20 0,26 q12,-8 0,-26Z`, ink(L, 3))).join('')}`,
      () => `${st.mtPillar({ op: 0.2, y: 400 })}${P('M-40,440 H1240 V715 H-40Z', `fill="${K}"`)}${W('돌쇠', 380, 600, dol({ out: true, mood: 'sad', brow: 'sad', arm: [36, -84], arm2: [-54, -84], hd: 8 }), 2.0, 1, 185)}${G(860, 535, snake({ s: 1, n: 4 }))}${G(980, 420, bok({ mood: 'happy' }), 0.8, -1)}`),
    SC([23, 25, 26], [22, 23, 23], 'day', [0.5, 0.35],
      () => `${dirt}${G(560, 310, snake({ s: 2, n: 4 }))}`,
      () => `${st.mtPillar({ op: 0.2, y: 400 })}${P('M-40,440 H1240 V715 H-40Z', `fill="${K}"`)}${G(600, 545, snake({ s: 0.95, n: 4 }))}${G(200, 610, dol({ mood: 'sad', brow: 'sad', arm: [30, -190], arm2: [-54, -92] }), 1.7)}${G(1010, 610, bok({ mood: 'happy', arm: [52, -110], arm2: [-10, -100], hold: G(-14, 40, jar(0.6)) }), 1.65, -1)}`,
      () => `${dirt}${G(540, 300, snake({ s: 1.6 }))}${G(640, 560, stick, 2.2, 1, 82)}${spark([[250, 520, 1.6], [1010, 170, 1.8], [960, 540, 1.2]])}`),
  ];
};
