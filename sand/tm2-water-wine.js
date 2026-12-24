// 물이 된 포도주(탈무드). ko·en: 단계마다 시작하는 본문 줄 번호
// 촌장 — 통처럼 둥근 몸, 부채꼴로 퍼진 흰 수염에 말아 올린 콧수염, 꼭지 달린 높은 둥근 모자, 넓은 줄무늬 띠
// 아저씨 — 껑충하고 구부정, 갸름한 얼굴에 가는 콧수염과 턱 끝 수염, 비뚜름한 납작 머릿수건, 팔꿈치 기운 옷    아주머니 — 넓적한 얼굴에 볼 점, 물방울무늬 머릿수건, 앞치마
// 아이 — 솜사탕처럼 부푼 곱슬머리에 벌어진 앞니, 소매가 긴 헐렁한 옷    통 — 사람 키만 한 나무통. 빨강은 진짜 포도주에만 씀(물은 희게)
import stage from './kit-stage.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, at, fist, feat } = k;
  const TAN = '#c8a05a', MID = '#7d5a30', st = stage(k);
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 3) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const dot = (x, y, r, c = L, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
  const oval = (x, y, rx, ry, c = L, sw = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(c, sw)}/>`;
  const glow = (x, y, r, o = 0.5) => dot(x, y, r, L, `opacity="${o}"`);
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
  const quest = (x, y, s = 1, c = K) => G(x, y, line('M-20,-24 q0,-34 28,-34 q30,0 30,30 q0,20 -26,34 v18', 12, c) + dot(12, 46, 8.5, c), s);
  const heart = (x, y, s = 1) => A(G(x, y, P('M0,14 C-22,-4 -16,-20 0,-10 C16,-20 22,-4 0,14Z', ink(RED, 3)), s), { t: [[0, 0], [0, -12]] });
  const drop = (x, y, s = 1, c = L) => G(x, y, P('M0,-16 C10,-2 10,12 0,12 C-10,12 -10,-2 0,-16Z', ink(c, 3)), s);
  const land = (y = 580, c = TAN, m = MID) => P(`M-40,${y} C200,${y - 14} 420,${y + 10} 660,${y - 4} C880,${y - 12} 1060,${y + 8} 1240,${y - 6} V715 H-40Z`, ink(c, 5)) + line(`M90,${y + 40} h60 M520,${y + 52} h80 M930,${y + 38} h70`, 4, m);
  const olive = (x, y, s, op = 1) => G(x, y, st.treeOlive({ op }), s);
  const lampO = (x, y, s) => glow(x + 34 * s, y - 50 * s, 90 * s, 0.45) + G(x, y, P('M-34,-8 C-36,-28 20,-32 38,-20 L48,-26 L46,-10 C30,6 -24,8 -34,-8Z', ink(TAN, 4)) + A(P('M44,-28 C32,-46 46,-60 46,-74 C58,-58 60,-40 50,-28Z', ink(RED, 3)), { s: [1, 1.12], o: [46, -28] }), s);
  const jud = (y = 470, o = 0.5) => `<g opacity="${o}">${P(`M-40,${y} C120,${y - 130} 260,${y - 120} 400,${y - 50} C520,${y - 150} 720,${y - 160} 860,${y - 60} C980,${y - 120} 1120,${y - 110} 1240,${y - 40} V${y + 60} H-40Z`, ink(TAN, 4))}</g>`;
  const plip = (x, y0, y1, s = 1) => A(drop(x, 0, s), { t: [[0, y0], [0, y1]] });
  const shout = (x, y, s = 1, f = 1) => A(G(x, y, line('M0,-30 q22,30 0,60 M34,-52 q38,52 0,104 M70,-74 q54,74 0,148', 9), s, f), { s: [1, 1.08], o: [x, y] });
  const veil = (c, len = 50) => ({ back: P(`M-24,-6 C-44,8 -42,${len - 10} -46,${len} L-12,${len - 6} L-10,0Z M30,-6 C50,8 48,${len - 10} 52,${len} L18,${len - 6} L16,0Z`, ink(c, 2.6)), hat: P('M-26,12 C-34,-28 -12,-38 4,-38 C22,-38 42,-28 34,12 C30,-10 20,-20 4,-20 C-10,-20 -20,-10 -26,12Z', ink(c, 2.6)) });
  const run = (x, y, s = 1) => line([[0, 0], [-14, 34], [6, 68]].map(([a, b]) => `M${x + a * s},${y + b * s} h${-60 * s}`).join(' '), 8);
  const wall = (x0, y0, x1, y1, c = L, sw = 5) => { let d = ''; for (let y = y0 + 44, i = 0; y < y1 - 8; y += 46, i++) for (let x = x0 + 26 + (i % 2) * 58; x < x1 - 50; x += 128) d += `M${x},${y} h42 `; return `${P(`M${x0},${y0} H${x1} V${y1} H${x0}Z`, ink(c, sw))}${line(d || 'M0,0', 3.4, MID)}`; };
  const arch = (x, y, w, h, c = K, sw = 5) => P(`M${x - w / 2},${y} V${y - h + w / 2} A${w / 2},${w / 2} 0 0 1 ${x + w / 2},${y - h + w / 2} V${y}Z`, ink(c, sw));
  const home = (x, y, s = 1, { o = 1, c = L, stair = true, f = 1, up = true } = {}) => G(x, y, `<g opacity="${o}">${up ? wall(-20, -300, 120, -190, c, 4) + P('M-28,-300 H128 V-316 H-28Z', ink(TAN, 4)) + arch(50, -210, 34, 56, MID, 3.4) : ''}${wall(-150, -190, 150, 0, c, 4)}${P('M-160,-190 H160 V-208 H-160Z', ink(TAN, 4))}${arch(-60, 0, 74, 126, MID, 4)}${stair ? P('M40,0 V-30 H68 V-60 H96 V-90 H124 V-120 H150 V0Z', ink(TAN, 4)) : arch(72, -70, 44, 64, MID, 3.4)}</g>`, s, f);
  const town = (y, o = 0.45) => `<g opacity="${o}">${[[90, 0.62, 1], [300, 0.5, -1], [470, 0.7, 1], [690, 0.52, 1], [860, 0.66, -1], [1080, 0.58, 1]].map(([x, s, f], i) => home(x, y, s, { f, up: i % 2 === 0, stair: i % 3 !== 1 })).join('')}</g>`;
  const dark = (o = 0.4) => P('M-40,-20 H1240 V715 H-40Z', `fill="${K}" opacity="${o}"`);
  const wash = (o = 0.35, c = TAN) => P('M-40,-20 H1240 V715 H-40Z', `fill="${c}" opacity="${o}"`);
  const floor = (y = 600, c = MID) => P(`M-40,${y} H1240 V715 H-40Z`, ink(c, 5));
  const nod = (s, a = 6, o = [0, 0]) => A(s, { r: [-a, a], o });
  // 머리만(누운 얼굴·아주 가까운 얼굴). 인물 옵션을 그대로 받음
  const face = ({ back = '', front = '', hat = '', ...o }) => k.head({ view: 'front', hair: 'none', ...o }, { back, front, hat });
  // ── 사람들 ──
  const fan = P('M-23,3 C-36,18 -42,40 -30,52 C-22,50 -18,58 -10,56 C-4,62 8,62 14,57 C22,60 28,52 36,53 C48,40 42,18 29,3 C22,12 14,11 7,10 C0,11 -14,12 -23,3Z', ink(L, 2.8)) + line('M-26,28 l-4,14 M-10,34 l-3,14 M8,36 v14 M24,34 l3,12 M34,26 l5,12', 2, MID);
  const curl = P('M7,8 C-2,4 -10,14 -18,8 C-22,4 -18,0 -14,3 C-24,-2 -28,10 -18,15 C-8,19 2,16 7,12 C12,16 22,19 32,15 C42,10 38,-2 28,3 C32,0 36,4 32,8 C24,14 16,4 7,8Z', ink(L, 2.2));
  const chief = ({ m = 'smile', ...o } = {}) => doll({ tuck: true, w: 1.5, h: 0.95, flare: 0.25, c: MID, c2: MID, face: 'wide', brow: 'white', old: true, blush: false, hat: P('M-25,-10 C-26,-44 -10,-54 4,-54 C20,-54 36,-44 31,-10 C16,-20 -10,-20 -25,-10Z', ink(TAN, 2.8)) + dot(4, -57, 6, MID, `stroke="${K}" stroke-width="2.6"`) + line('M-25,-16 C-10,-26 16,-26 31,-16', 6, MID) + line('M-14,-50 L-16,-28 M4,-52 V-30 M22,-49 L24,-28', 2.2), deco: P('M-30,-112 H33 V-90 H-30Z', ink(L, 2.6)) + line('M-20,-110 v18 M-6,-110 v18 M8,-110 v18 M22,-110 v18', 4, MID), ...o, mouth: 'none', front: fan + curl + lips(m, K, 21) });
  const goat = P('M-1,24 C-2,38 4,44 8,50 C12,44 18,38 17,24 C12,29 4,29 -1,24Z', `fill="${K}"`);
  const man = (o = {}) => doll({ w: 0.86, h: 1.12, flare: 0.2, lean: 5, c: TAN, c2: TAN, face: 'egg', brow: 'thick', front: goat + line('M7,10 C2,6 -4,8 -9,13 M9,10 C14,6 20,8 25,13', 2.6) + (o.f2 || ''), my: 18, hat: `<g transform="rotate(-8)">${P('M-24,-8 C-34,-14 -32,-30 -18,-34 C-6,-42 20,-42 28,-32 C40,-28 40,-14 31,-8 C16,-18 -10,-18 -24,-8Z', ink(L, 2.8))}${line('M-26,-17 C-8,-28 18,-28 33,-17', 6, MID)}</g>`, deco: line('M-18,-102 Q0,-94 20,-102', 7, MID) + P('M-14,-138 h14 v14 h-14Z', ink(L, 2)), ...o });
  const V = veil(TAN, 34);
  const lady = (o = {}) => doll({ w: 1.16, h: 0.94, flare: 1, c: L, c2: MID, face: 'wide', mole: true, brow: 'soft', back: V.back, hat: V.hat + [[-16, -20], [-4, -30], [12, -29], [24, -18]].map(([x, y]) => dot(x, y, 2.8, K)).join(''), low: P('M-20,-96 L-32,-22 H34 L22,-96Z', ink(L, 2.6)), ...o });
  const mop = blob([[-22, 2, 9], [-25, -11, 10], [-16, -24, 11], [-3, -31, 12], [12, -31, 12], [25, -23, 11], [32, -10, 10], [29, 3, 9], [-8, -21, 7], [4, -23, 7], [16, -21, 7]], K, 0);
  const teeth = P('M-1,9 H17 Q15,21 8,21 Q1,21 -1,9Z', `fill="${K}"`) + P('M3,9 h4 v4 h-4Z M10,9 h4 v4 h-4Z', `fill="${L}"`);
  const kid = ({ grin = false, ...o } = {}) => doll({ tuck: true, skirt: false, btn: false, bare: true, w: 0.92, h: 0.66, c: L, c2: TAN, face: 'kid', blush: false, hat: mop, deco: line('M-34,-92 H38', 5, TAN), ...o, ...(grin ? { mouth: 'none', front: teeth } : {}) });
  // 이웃들
  const FOLK = [
    { c: MID, c2: TAN, w: 1.2, h: 1, face: 'round', hair: 'none', front: P('M-20,8 C-16,28 -4,32 4,32 C14,32 24,26 26,8 C16,17 -10,17 -20,8Z', `fill="${K}"`), mouth: 'none', hat: P('M-23,-10 C-22,-34 28,-34 29,-10 Q4,-22 -23,-10Z', ink(L, 2.6)), beard: 1 },
    { c: TAN, c2: L, w: 0.9, h: 1.06, face: 'slim', hair: 'none', V: 1 },
    { c: L, c2: MID, w: 1, h: 0.98, face: 'hollow', hair: 'messy', stache: 'droop' },
    { c: MID, c2: MID, w: 1.1, h: 0.9, face: 'round', hair: 'none', V: 2, old: true },
    { c: TAN, c2: MID, w: 0.95, h: 1.1, face: 'long', hair: 'plain', freckle: true },
  ];
  const nb = (i, o = {}) => { const { V: q, beard, ...F } = FOLK[i], v = q && veil([0, MID, L][q], 44); return doll({ ...F, ...(q ? { back: v.back, hat: v.hat } : {}), ...o, ...(beard ? { front: F.front + lips(o.mood === 'sad' ? 'sad' : o.mood === 'laugh' || o.mood === 'happy' ? 'laugh' : o.mood === 'surprise' ? 'oh' : 'smile', L, 17), mouth: 'none' } : {}) }); };
  // ── 물건 ──
  // 병: 손잡이 자리(목)가 원점. c 는 속에 든 것
  const bottle = (c = RED, s = 1, r = 0) => G(0, 0, P('M-8,-34 H8 V-8 C10,6 26,8 26,28 V72 Q26,80 18,80 H-18 Q-26,80 -26,72 V28 C-26,8 -10,6 -8,-8Z', ink(L, 4)) + P('M-21,32 Q0,24 21,32 V74 H-21Z', `fill="${c}"${c === L ? ` stroke="${MID}" stroke-width="2.4"` : ''}`) + (c === L ? line('M-14,44 q7,-6 14,0 t14,0 M-14,58 q7,-6 14,0 t14,0', 2.6, MID) : line('M-12,42 V62', 4, L)) + P('M-9,-46 H9 V-30 H-9Z', ink(MID, 3)), s, 1, r);
  const cup = (c = RED, s = 1) => `<g transform="scale(${s})">${P('M-22,-30 H22 C22,-6 14,2 4,4 V18 H14 V24 H-14 V18 H-4 V4 C-14,2 -22,-6 -22,-30Z', ink(TAN, 3.4))}<ellipse cx="0" cy="-30" rx="22" ry="7" ${ink(c, 3)}/></g>`;
  // 큰 통: 바닥 가운데 원점, 높이 300
  const barrel = (x, y, s, { top = K, tap = true, open = false } = {}) => G(x, y, P('M-120,-290 C-162,-200 -162,-90 -120,0 H120 C162,-90 162,-200 120,-290Z', ink(MID, 6)) + line('M-72,-280 C-96,-200 -96,-90 -72,-8 M-24,-276 C-32,-200 -32,-90 -24,-4 M24,-276 C32,-200 32,-90 24,-4 M72,-280 C96,-200 96,-90 72,-8', 3.4) + line('M-137,-236 Q0,-206 137,-236 M-137,-52 Q0,-24 137,-52', 17) + line('M-137,-236 Q0,-206 137,-236 M-137,-52 Q0,-24 137,-52', 10, TAN) + `<ellipse cx="0" cy="-290" rx="120" ry="28" ${ink(TAN, 6)}/><ellipse cx="0" cy="-289" rx="102" ry="20" ${ink(top, 4)}/>` + (tap ? P('M-15,-108 h30 v30 h-30Z', ink(TAN, 4)) + (open ? '' : P('M-9,-104 h18 v44 h-18Z', ink(L, 4))) : ''), s);
  const steps = (x, y, s, f = 1) => G(x, y, P('M0,0 V-60 H60 V-120 H120 V-180 H200 V0Z', ink(L, 5)) + line('M20,-30 h26 M80,-84 h26 M80,-30 h40 M140,-140 h34 M140,-70 h36', 3.4, MID), s, f);
  // 쪼르르: (x,y) 에서 h 만큼 떨어지는 줄기
  const pour = (x, y, h, c = L, w = 16) => A(line(`M${x},${y} V${y + h}`, w + 7) + line(`M${x},${y} V${y + h}`, w, c), { s: [1, 1.03], o: [x, y] });
  const bunting = (y0, dy, n = 11) => line(`M-20,${y0} Q600,${y0 + dy * 2} 1220,${y0}`, 5) + Array.from({ length: n }, (_, i) => { const t = (i + 0.7) / (n + 0.4), x = -20 + 1240 * t, y = y0 + dy * 4 * t * (1 - t); return P(`M${x - 24},${y} h48 l-24,46Z`, ink([TAN, MID, L][i % 3], 4)); }).join('');
  const drum = (x, y, s) => G(x, y, P('M-60,-80 L-46,0 H46 L60,-80Z', ink(MID, 5)) + line('M-54,-60 L-30,-6 L-8,-70 L14,-6 L36,-68 L48,-14', 4, L) + `<ellipse cx="0" cy="-82" rx="60" ry="18" ${ink(L, 5)}/>`, s);
  const plaza = (y = 590) => `${town(y - 150, 0.45)}${land(y)}`;
  return [
    // 잔치를 앞둔 마을
    S([0, 1, 2], [0, 1, 2], 'day', [0.5, 0.35],
      () => `${jud(330, 0.45)}${home(200, 520, 0.95)}${home(500, 470, 0.72, { f: -1, up: false })}${home(1010, 520, 1.02, { f: -1 })}${olive(745, 480, 0.8, 0.8)}${land(510)}${bunting(110, 52)}${G(420, 630, nb(1, { arm: [40, -178], arm2: [-56, -120], mood: 'happy' }), 0.95)}${G(640, 640, nb(2, { arm: [66, -170], mood: 'happy' }), 0.95)}${G(860, 630, nb(3, { mood: 'happy' }), 0.95, -1)}`,
      () => `${rays(420, 330, 250, 9, -200, 20, 38, TAN)}${who('촌장', 400, 860, 2.35, chief({ m: 'open', arm: [86, -168], arm2: [-86, -120] }), 1, 270)}${st.thought(`${G(840, 200, bottle(RED), 1.9)}${G(980, 270, cup(RED), 2)}`, { x: 900, y: 240, r: 190, ry: 160, from: [540, 230] })}`,
      () => `${plaza(560)}${barrel(640, 650, 1.35)}${who('촌장', 270, 650, 1.35, chief({ m: 'open', arm: [88, -160], arm2: [-60, -84] }), 1, 270)}${A(G(1000, 380, bottle(RED), 1.6, 1, -28), { t: [[14, -10], [-14, 10]] })}${line('M930,230 C880,180 810,180 768,220 m2,-34 l-4,36 l36,2', 9)}`),
    S([3], [], 'day', [0.5, 0.35],
      () => `${bunting(60, 30)}${nod(G(130, 760, nb(0, { mood: 'happy' }), 1.75), 2.5, [130, 640])}${nod(G(355, 780, man({ mood: 'smile' }), 1.75), -2.5, [355, 640])}${nod(G(615, 770, lady({ mood: 'happy' }), 1.8), 2.5, [615, 640])}${nod(G(850, 760, nb(4, { mood: 'smile' }), 1.7, -1), -2.5, [850, 640])}${nod(G(1070, 760, nb(1, { mood: 'happy' }), 1.75, -1), 2.5, [1070, 640])}${[130, 355, 615, 850, 1070].map((x, i) => line(`M${x + 66},${222 + (i % 2) * 30} q16,22 0,44`, 7)).join('')}`),
    // 그날 밤, 아저씨
    S([4, 5, 6], [3, 4, 5], 'late', [0.4, 0.4],
      () => `${dark(0.42)}${wall(760, -30, 1250, 720, MID, 5)}${P('M860,120 h200 v200 h-200Z', ink(K, 8))}${st.crescent(960, 220, 60)}${glow(420, 380, 330, 0.45)}${G(420, 850, man({ m: 0, mood: 'sad', eyes: 'dot', brow: 'sad', mouth: 'flat', sweat: true, arm: [58, -130], hold: bottle(RED, 0.72), arm2: [-20, -128] }), 2.2)}${lampO(700, 610, 1.3)}`,
      () => `${dark(0.42)}${glow(360, 400, 300, 0.45)}${who('아저씨', 330, 850, 2.2, man({ mood: 'smile', brow: 'up', mouth: 'open', eyes: 'dot', arm: [20, -166], arm2: [-60, -100] }), 1, 285, 6)}${G(730, 330, bottle(RED), 2.2)}${G(1000, 330, bottle(L), 2.2)}${line('M810,340 h84 m-24,-22 l24,22 l-24,22', 10, L)}`,
      () => `${dark(0.42)}${glow(300, 400, 280, 0.45)}${who('아저씨', 290, 850, 2.1, man({ mood: 'smile', brow: 'up', mouth: 'open', eyes: 'happy', arm: [64, -150], hold: bottle(L, 0.72), arm2: [-60, -100] }), 1, 285, 6)}${st.thought(`${barrel(860, 430, 0.62, { top: RED, tap: false })}${[[742, 200, 130], [820, 160, 155], [900, 160, 205], [978, 200, 230]].map(([x, y, r]) => G(x, y, bottle(RED), 0.62, 1, r)).join('')}`, { x: 860, y: 270, r: 260, ry: 190, from: [440, 230] })}`),
    // 몰래 쪼르르
    S([7], [6], 'late', [0.6, 0.35],
      () => `${dark(0.45)}${st.stars({ n: 22, y1: 200 })}${st.crescent(1040, 120, 50)}${town(470, 0.4)}${P('M-40,560 H1240 V715 H-40Z', ink(MID, 5))}${steps(60, 740, 1.8)}${barrel(790, 900, 1.75)}${pour(676, 346, 92, L, 14)}${G(420, 560, man({ lean: 12, mood: 'smile', eyes: 'dot', brow: 'up', mouth: 'pout', arm: [104, -148], hold: bottle(L, 0.66, 112), arm2: [-46, -90] }), 1.75)}${line('M730,372 q14,-12 20,-28 M752,392 q16,-6 30,-20', 7, L)}`),
    // 아주머니도
    S([8, 10], [7, 8], 'late', [0.4, 0.4],
      () => `${dark(0.42)}${wall(-40, -30, 330, 720, MID, 5)}${arch(150, 640, 190, 380, K, 7)}${glow(600, 380, 320, 0.45)}${who('아주머니', 600, 830, 2.3, lady({ mood: 'smile', brow: 'up', mouth: 'open', eyes: 'dot', arm: [50, -176], arm2: [-72, -120], hold2: bottle(L, 0.68) }), 1, 262)}${G(1000, 440, barrel(0, 0, 0.9), 0.62)}${line('M790,300 q26,-22 52,0 M856,330 q26,-22 52,0', 7, L)}`,
      () => `${dark(0.45)}${st.stars({ n: 14, y1: 130 })}<ellipse cx="560" cy="600" rx="470" ry="150" ${ink(TAN, 9)}/><ellipse cx="560" cy="600" rx="410" ry="118" ${ink(K, 7)}/><ellipse cx="560" cy="640" rx="330" ry="72" ${ink(L, 4)}/>${line('M330,640 q28,-14 56,0 t56,0 M620,664 q28,-14 56,0 t56,0', 5, MID)}${pour(716, 440, 180, L, 20)}${line('M660,616 q-20,-16 -28,-36 M772,616 q20,-16 28,-36', 7, L)}${G(980, 620, lady({ mood: 'smile', mouth: 'pout', brow: 'up', lean: 10, arm: [118, -138], hold: bottle(L, 0.62, 118), arm2: [-40, -100] }), 1.75, -1)}`),
    // 집집마다 — 위에서 본 통
    S([11], [9], 'late', [0.5, 0.45],
      () => { const c = [600, 330], n = 8; return `${dark(0.4)}${glow(600, 330, 420, 0.25)}${dot(600, 330, 216, MID, `stroke="${K}" stroke-width="9"`)}${line(Array.from({ length: 20 }, (_, i) => { const a = (i / 20) * 6.283; return `M${(600 + 182 * Math.cos(a)).toFixed(0)},${(330 + 182 * Math.sin(a)).toFixed(0)} L${(600 + 214 * Math.cos(a)).toFixed(0)},${(330 + 214 * Math.sin(a)).toFixed(0)}`; }).join(' '), 3.4)}${dot(600, 330, 180, K)}${dot(600, 330, 164, L, `stroke="${TAN}" stroke-width="6"`)}${line('M500,320 q25,-18 50,0 t50,0 t50,0 t50,0 M530,375 q25,-18 50,0 t50,0 t50,0 M540,270 q25,-18 50,0 t50,0', 6, MID)}${Array.from({ length: n }, (_, i) => { const a = ((i + 0.5) / n) * 360; return `<g transform="translate(${c}) rotate(${a})">${A(`${line('M430,0 L262,0', 52)}${line('M430,0 L262,0', 42, [TAN, L, MID, TAN, L, TAN, MID, L][i])}${G(236, 0, bottle(L), 0.95, 1, 90)}${fist(250, 0, 23, 5)}${line('M196,0 H140', 20)}${line('M196,0 H138', 12, L)}`, { t: [[0, 0], [i % 2 ? 12 : -8, 0]] })}</g>`; }).join('')}`; }),
    // 드디어 잔치 날
    S([12, 13], [10, 11], 'day', [0.5, 0.35],
      () => `${jud(330, 0.4)}${home(150, 480, 0.8)}${home(1060, 480, 0.85, { f: -1 })}${land(500)}${bunting(90, 60)}${barrel(620, 600, 0.95)}${G(260, 640, nb(2, { mood: 'laugh', arm: [52, -106], arm2: [-52, -140], hold: line('M0,0 L40,18', 8) }), 1.15)}${drum(345, 650, 0.95)}${shout(420, 470, 0.7)}${G(870, 640, nb(1, { mood: 'laugh', arm: [70, -190], arm2: [-60, -180] }), 1.1)}${G(1030, 640, kid({ mood: 'laugh', arm: [60, -170], arm2: [-60, -170] }), 1.25)}`,
      () => `${bunting(40, 24)}${G(170, 800, nb(4, { mood: 'happy', arm: [52, -200], hold: cup(TAN, 0.8) }), 1.5)}${G(1030, 800, nb(0, { mood: 'laugh', arm: [52, -200], hold: cup(TAN, 0.8) }), 1.5, -1)}${who('촌장', 590, 860, 2.35, chief({ m: 'laugh', mood: 'happy', arm: [66, -206], arm2: [-84, -110], hold: cup(TAN, 0.85) }), 1, 270)}`),
    // 콸콸콸
    S([14], [12], 'day', [0.5, 0.4],
      () => `${barrel(690, 640, 2.6, { open: true })}${G(690, 398, P('M-46,-44 h92 v84 h-92Z', ink(TAN, 7)))}${A(P('M668,372 C780,340 960,420 1000,720 H860 C850,560 780,440 676,424Z', ink(L, 8)) + line('M720,384 C830,390 910,500 936,700 M716,406 C800,430 870,540 890,700', 6, MID), { t: [[0, 0], [8, 6]] })}${rays(960, 640, 90, 6, -80, 10, 44)}${drop(1080, 440, 2)}${drop(1130, 540, 1.6)}${G(230, 890, chief({ m: 'laugh', mood: 'happy', brow: 'up', arm: [120, -196], arm2: [-60, -100] }), 2.35)}`),
    S([15, 16], [13, 13], 'day', [0.5, 0.4],
      () => `${G(600, 390, cup(L), 8.2)}${line('M500,140 q25,-14 50,0 t50,0 t50,0 M560,162 q25,-14 50,0 t50,0', 6, MID)}${fist(772, 330, 46, 8)}${line('M810,350 C930,420 1040,480 1240,520', 86)}${line('M810,350 C930,420 1040,480 1240,520', 72, TAN)}${fist(772, 330, 46, 8)}${quest(300, 230, 1.5)}`,
      () => `${wash(0.25)}${rays(560, 300, 330, 9, -200, 20, 40)}${who('아이', 560, 760, 3.2, kid({ grin: true, mood: 'surprise', brow: 'up', arm: [70, -168], hold: cup(L, 0.8), arm2: [-66, -150] }), 1, 212)}${plip(812, 260, 330, 1.7)}`),
    // 얼굴이 빨개져서
    S([17], [], 'day', [0.5, 0.35],
      () => `${floor(640, TAN)}${G(150, 800, nb(3, { mood: 'sad', eyes: 'dot', blush: true, hd: -6 }), 1.75)}${G(390, 820, man({ mood: 'sad', mouth: 'flat', blush: true, sweat: true, arm: [44, -196], arm2: [-44, -90] }), 1.8)}${G(690, 800, lady({ mood: 'sad', mouth: 'flat', blush: true, arm: [26, -156], arm2: [-30, -110] }), 1.85, -1)}${G(960, 810, nb(4, { mood: 'sad', mouth: 'flat', blush: true, sweat: true }), 1.75, -1)}`),
    S([18, 19], [14, 15], 'day', [0.5, 0.35],
      () => `${barrel(960, 640, 1.2, { top: L })}${land(640)}${who('아저씨', 440, 870, 2.35, man({ mood: 'sad', brow: 'sad', eyes: 'shut', mouth: 'open', hd: 6, blush: true, arm: [50, -200], arm2: [-60, -90] }), 1, 285, 8)}`,
      () => `${barrel(230, 640, 1.2, { top: L })}${land(640)}${G(520, 720, man({ mood: 'sad', eyes: 'dot', blush: true, arm: [44, -90] }), 1.35)}${who('아주머니', 850, 850, 2.35, lady({ mood: 'sad', mouth: 'open', blush: true, arm: [36, -128], arm2: [-20, -122] }), -1, 262)}`),
    // 나 하나쯤이 모여
    S([20], [16], 'day', [0.5, 0.35],
      () => `${land(620)}${barrel(860, 660, 1.45, { top: L })}${[[700, 90, 150], [790, 60, 165], [900, 60, 195], [1000, 90, 212]].map(([x, y, r]) => G(x, y + 20, bottle(L), 0.8, 1, r)).join('')}${line('M730,150 L770,200 M812,130 L826,186 M886,130 L880,186 M976,150 L944,200', 7, MID)}${who('촌장', 330, 850, 2.2, chief({ m: 'open', mood: 'smile', brow: 'sad', arm: [92, -150], arm2: [-60, -90] }), 1, 270)}`),
    S([21], [17], 'day', [0.5, 0.35],
      () => `${rays(600, 300, 300, 9, -190, 10, 44, TAN)}${G(600, 640, P('M-120,0 V-110 H120 V0Z', ink(MID, 6)) + line('M-116,-74 H116 M-116,-36 H116', 4))}${who('아이', 600, 536, 1.95, kid({ grin: true, mood: 'laugh', eyes: 'big', brow: 'up', arm: [84, -170], hold: bottle(RED, 0.6), arm2: [-80, -150] }), 1, 212, -10)}${G(130, 900, nb(3, { mood: 'smile' }), 1.6)}${G(310, 960, man({ mood: 'smile' }), 1.6)}${G(890, 940, lady({ mood: 'smile' }), 1.7, -1)}${G(1080, 920, nb(0, { mood: 'smile' }), 1.6, -1)}`),
    // 이번에는 진짜 포도주
    S([22], [], 'day', [0.5, 0.35],
      () => `${home(130, 440, 0.7)}${home(380, 420, 0.55, { f: -1, up: false })}${land(450)}${barrel(1000, 600, 1.2, { top: RED })}${G(180, 640, lady({ walk: true, mood: 'laugh', lean: 10, arm: [66, -150], hold: bottle(RED, 0.62) }), 1.15)}${G(420, 650, man({ walk: true, mood: 'laugh', lean: 14, arm: [66, -150], hold: bottle(RED, 0.62) }), 1.12)}${G(640, 650, nb(0, { walk: true, mood: 'laugh', lean: 10, arm: [66, -150], hold: bottle(RED, 0.62) }), 1.12)}${G(810, 655, kid({ walk: true, mood: 'laugh', arm: [70, -150], hold: bottle(RED, 0.55) }), 1.15)}${run(100, 520, 0.8)}${run(330, 530, 0.8)}`),
    S([23], [18], 'dusk', [0.5, 0.4],
      () => `${bunting(70, 44)}${land(520)}${barrel(600, 590, 1.1, { top: RED })}${pour(600, 482, 70, RED, 12)}${G(600, 588, P('M-60,-50 H60 L44,0 H-44Z', ink(TAN, 5)))}${G(180, 640, man({ mood: 'laugh', arm: [60, -196], hold: cup(RED, 0.8), arm2: [-60, -150] }), 1.2)}${G(380, 650, lady({ mood: 'laugh', arm: [56, -196], hold: cup(RED, 0.8), arm2: [-66, -120] }), 1.2)}${G(850, 650, nb(2, { mood: 'laugh', arm: [60, -196], hold: cup(RED, 0.8), arm2: [-66, -150] }), 1.2, -1)}${G(1040, 650, nb(1, { mood: 'laugh', arm: [60, -196], hold: cup(RED, 0.8), arm2: [-66, -150] }), 1.2, -1)}`),
    S([24], [], 'dusk', [0.5, 0.4],
      () => `${glow(600, 330, 340, 0.4)}${who('촌장', 430, 860, 2.35, chief({ m: 'open', mood: 'happy', arm: [70, -130], hold: cup(RED, 0.8), arm2: [-86, -130] }), 1, 270)}${G(830, 720, kid({ grin: true, mood: 'happy', arm: [40, -120], arm2: [-60, -110] }), 2, -1)}${heart(840, 190, 1.8)}`),
    S([25], [19], 'day', [0.5, 0.4],
      () => `${line('M330,250 Q470,280 552,330 M870,250 Q730,280 648,330 M440,130 Q540,180 580,320 M760,130 Q660,180 620,320', 22)}${line('M330,250 Q470,280 552,330 M870,250 Q730,280 648,330 M440,130 Q540,180 580,320 M760,130 Q660,180 620,320', 13, RED)}${G(600, 520, cup(RED), 6.6)}${[[-1, 230], [1, 230], [-1, 90], [1, 90]].map(([f, y], i) => { const x = 600 + f * (i < 2 ? 330 : 210), r = f * (i < 2 ? 118 : 140) * -1; return G(x, y, bottle(RED), 1.25, 1, r) + line(`M${x + f * 26},${y + 6} L${x + f * 420},${y + 60 - i * 30}`, 58) + line(`M${x + f * 26},${y + 6} L${x + f * 420},${y + 60 - i * 30}`, 46, [TAN, L, L, MID][i]) + fist(x + f * 10, y, 27, 6); }).join('')}`),
  ];
};
