// 아버지의 낮잠(탈무드). ko·en: 단계마다 시작하는 본문 줄 번호
// 다마 — 짧고 동글동글한 까만 수염에 물결 머리, 이마 띠 한가운데 보석, 마름모무늬 앞자락, 허리의 연장 주머니, 볼우물 웃음
// 아버지 — 아주 작고 동글납작한 몸, 큰 귀, 반들반들한 이마에 옆머리만 부숭부숭, 볼까지 처진 흰 눈썹, 가느다란 긴 흰 수염, 흰 잠옷
// 학자 셋 — 말하는 이는 키가 크고 네모난 잿빛 수염에 줄무늬 숄을 머리까지 씀 / 짧고 둥근 이 / 마르고 까만 수염인 이    곳 — 바닷가 도시의 흰 돌집. 빨강은 보석과 송아지에만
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
  const quest = (x, y, s = 1, c = K) => G(x, y, line('M-20,-24 q0,-34 28,-34 q30,0 30,30 q0,20 -26,34 v18', 12, c) + dot(12, 46, 8.5, c), s);
  const heart = (x, y, s = 1) => A(G(x, y, P('M0,14 C-22,-4 -16,-20 0,-10 C16,-20 22,-4 0,14Z', ink(RED, 3)), s), { t: [[0, 0], [0, -12]] });
  const land = (y = 580, c = TAN, m = MID) => P(`M-40,${y} C200,${y - 14} 420,${y + 10} 660,${y - 4} C880,${y - 12} 1060,${y + 8} 1240,${y - 6} V715 H-40Z`, ink(c, 5)) + line(`M90,${y + 40} h60 M520,${y + 52} h80 M930,${y + 38} h70`, 4, m);
  const jud = (y = 470, o = 0.5) => `<g opacity="${o}">${P(`M-40,${y} C120,${y - 130} 260,${y - 120} 400,${y - 50} C520,${y - 150} 720,${y - 160} 860,${y - 60} C980,${y - 120} 1120,${y - 110} 1240,${y - 40} V${y + 60} H-40Z`, ink(TAN, 4))}</g>`;
  const shout = (x, y, s = 1, f = 1) => A(G(x, y, line('M0,-30 q22,30 0,60 M34,-52 q38,52 0,104 M70,-74 q54,74 0,148', 9), s, f), { s: [1, 1.08], o: [x, y] });
  const veil = (c, len = 50) => ({ back: P(`M-24,-6 C-44,8 -42,${len - 10} -46,${len} L-12,${len - 6} L-10,0Z M30,-6 C50,8 48,${len - 10} 52,${len} L18,${len - 6} L16,0Z`, ink(c, 2.6)), hat: P('M-26,12 C-34,-28 -12,-38 4,-38 C22,-38 42,-28 34,12 C30,-10 20,-20 4,-20 C-10,-20 -20,-10 -26,12Z', ink(c, 2.6)) });
  const run = (x, y, s = 1) => line([[0, 0], [-14, 34], [6, 68]].map(([a, b]) => `M${x + a * s},${y + b * s} h${-60 * s}`).join(' '), 8);
  const wall = (x0, y0, x1, y1, c = L, sw = 5) => { let d = ''; for (let y = y0 + 44, i = 0; y < y1 - 8; y += 46, i++) for (let x = x0 + 26 + (i % 2) * 58; x < x1 - 50; x += 128) d += `M${x},${y} h42 `; return `${P(`M${x0},${y0} H${x1} V${y1} H${x0}Z`, ink(c, sw))}${line(d || 'M0,0', 3.4, MID)}`; };
  const arch = (x, y, w, h, c = K, sw = 5) => P(`M${x - w / 2},${y} V${y - h + w / 2} A${w / 2},${w / 2} 0 0 1 ${x + w / 2},${y - h + w / 2} V${y}Z`, ink(c, sw));
  const home = (x, y, s = 1, { o = 1, c = L, stair = true, f = 1, up = true } = {}) => G(x, y, `<g opacity="${o}">${up ? wall(-20, -300, 120, -190, c, 4) + P('M-28,-300 H128 V-316 H-28Z', ink(TAN, 4)) + arch(50, -210, 34, 56, MID, 3.4) : ''}${wall(-150, -190, 150, 0, c, 4)}${P('M-160,-190 H160 V-208 H-160Z', ink(TAN, 4))}${arch(-60, 0, 74, 126, MID, 4)}${stair ? P('M40,0 V-30 H68 V-60 H96 V-90 H124 V-120 H150 V0Z', ink(TAN, 4)) : arch(72, -70, 44, 64, MID, 3.4)}</g>`, s, f);
  const town = (y, o = 0.45) => `<g opacity="${o}">${[[90, 0.62, 1], [300, 0.5, -1], [470, 0.7, 1], [690, 0.52, 1], [860, 0.66, -1], [1080, 0.58, 1]].map(([x, s, f], i) => home(x, y, s, { f, up: i % 2 === 0, stair: i % 3 !== 1 })).join('')}</g>`;
  const wash = (o = 0.35, c = TAN) => P('M-40,-20 H1240 V715 H-40Z', `fill="${c}" opacity="${o}"`);
  const floor = (y = 600, c = MID) => P(`M-40,${y} H1240 V715 H-40Z`, ink(c, 5));
  const bob = (s, d = 10) => A(s, { t: [[0, 0], [0, -d]] });
  // 머리만(누운 얼굴·아주 가까운 얼굴). 인물 옵션을 그대로 받음
  const face = ({ back = '', front = '', hat = '', ...o }) => k.head({ view: 'front', hair: 'none', ...o }, { back, front, hat });
  const zzz = (x, y, s = 1, c = K) => bob([[0, 0, 1], [44, -46, 1.3], [100, -100, 1.7]].map(([a, b, q]) => line(`M${x + a * s},${y + b * s} h${20 * q * s} l${-20 * q * s},${24 * q * s} h${20 * q * s}`, 7 * s, c)).join(''), 12);
  const coin = (x, y, r = 16, c = TAN) => dot(x, y, r, c, `stroke="${K}" stroke-width="3.4"`) + dot(x, y, r * 0.55, 'none', `stroke="${K}" stroke-width="2.4"`);
  const sack = (x, y, s) => G(x, y, P('M-22,-92 C-10,-84 10,-84 22,-92 L30,-116 H-30Z', ink(TAN, 4)) + P('M-22,-90 C-80,-60 -86,0 -50,0 H50 C86,0 80,-60 22,-90Z', ink(TAN, 5)) + line('M-26,-88 H26', 8, MID) + coin(0, -40, 22, L), s);
  // ── 사람들 ──
  const HR = blob([[-23, 4, 8], [-25, -7, 8], [-21, -18, 9], [-11, -26, 9], [2, -29, 10], [15, -27, 9], [26, -19, 9], [30, -7, 8], [29, 4, 8]], K, 0);
  const dbeard = blob([[-19, 9, 6], [-17, 18, 7], [-9, 25, 8], [2, 29, 8], [13, 28, 8], [22, 21, 7], [26, 11, 6]], K, 0) + P('M-18,9 Q4,15 26,8 Q27,32 4,36 Q-17,32 -18,9Z', `fill="${K}"`) + line('M0,10 q4,-4 7,-1 q4,-3 9,1', 3.4);
  const gem = (x, y, s = 1, c = RED) => G(x, y, P('M-22,-8 L-12,-20 H12 L22,-8 L0,20Z', ink(c, 3)) + line('M-22,-8 H22 M-10,-8 L0,18 L10,-8 M-12,-19 L-6,-8 L0,-19 L6,-8 L12,-19', 1.8, c === K ? L : K), s);
  const dama = ({ m = 'smile', ...o } = {}) => doll({ w: 1.02, h: 1.05, flare: 0.3, c: L, c2: TAN, face: 'round', brow: 'soft', back: HR, hat: P('M-23,-8 C-10,-20 16,-20 28,-8 L27,-18 C14,-28 -10,-28 -22,-18Z', ink(L, 2.4)) + gem(3, -20, 0.36), deco: P('M-12,-152 H14 V-96 H-12Z', ink(MID, 2.4)) + line('M1,-148 l8,10 l-8,10 l-8,-10Z M1,-124 l8,10 l-8,10 l-8,-10Z', 2.2, L), low: P('M10,-100 h26 v26 q-13,10 -26,0Z', ink(MID, 2.6)), ...o, mouth: 'none', front: dbeard + ({ smile: line('M0,21 q7,6 14,0', 2.4, L), sad: line('M1,26 q6,-6 12,0', 2.4, L), flat: line('M2,22 h10', 2.4, L), oh: oval(7, 23, 4, 5, L, 0), open: P('M-1,18 Q7,20 15,18 Q14,29 7,29 Q0,29 -1,18Z', `fill="${L}"`), laugh: P('M-3,17 Q7,20 17,17 Q16,31 7,31 Q-2,31 -3,17Z', `fill="${L}"`) })[m] });
  const dadO = ({ m = 'smile', ...o } = {}) => ({ tuck: true, w: 1.18, h: 0.78, flare: 0.8, c: TAN, c2: TAN, face: 'round', ear: 'big', brow: 'none', back: blob([[-26, -10, 8], [-31, -2, 7], [-29, 9, 6], [32, -10, 8], [37, -2, 7], [35, 9, 6]], L, 2.2), hat: line('M-4,-22 q4,-10 10,-4', 2.6), deco: line('M-10,-148 L2,-134 L14,-148 M2,-134 V-100', 3, MID), ...o, mouth: 'none', front: P('M-3,-14 C-12,-17 -20,-10 -20,-1 C-14,-6 -8,-8 -2,-8Z M10,-14 C19,-17 28,-10 28,-1 C22,-6 16,-8 10,-8Z', ink(L, 2.2)) + P('M-4,24 C-8,44 0,58 5,78 C12,58 20,44 18,24 C12,28 2,28 -4,24Z', ink(L, 2.4)) + line('M3,34 q-1,16 2,26 M12,34 q0,14 -4,24', 1.8, MID) + P('M7,9 C-2,8 -8,12 -14,22 C-4,22 2,18 7,13 C12,18 20,22 29,22 C22,12 16,8 7,9Z', ink(L, 2.2)) + lips(m, K, 21) });
  const dad = (o = {}) => doll(dadO(o)), nap = (o = {}) => face(dadO({ eyes: 'shut', m: 'smile', ...o }));
  const shawl = (c, c2) => ({ back: P('M-28,-10 C-48,10 -46,50 -44,84 L-18,78 L-12,0Z M34,-10 C54,10 52,50 50,84 L24,78 L18,0Z', ink(c, 2.8)) + line('M-43,60 l24,-4 M-43,70 l24,-4 M49,60 l-24,-4 M49,70 l-24,-4', 3.4, c2), hat: P('M-27,10 C-36,-32 -12,-42 4,-42 C22,-42 44,-32 34,10 C30,-10 20,-22 4,-22 C-10,-22 -20,-10 -27,10Z', ink(c, 2.8)) + line('M-28,-16 C-18,-34 26,-34 36,-16', 3.4, c2) });
  const sq = P('M-18,6 L-22,42 Q-14,50 5,50 Q24,50 31,42 L26,6 C21,14 14,12 7,11 C0,12 -12,14 -18,6Z', ink('#a08a66', 2.8)) + line('M-12,24 v18 M-2,30 v14 M12,30 v14 M22,24 v18', 2, K);
  const sch = ({ m = 'smile', ...o } = {}) => { const s = shawl(L, MID); return doll({ tuck: true, w: 1.1, h: 1.18, flare: 0.25, c: MID, c2: MID, face: 'long', brow: 'thick', back: s.back, hat: s.hat, deco: P('M-24,-152 L-34,-66 L-12,-62 L-8,-154Z M26,-152 L36,-66 L14,-62 L10,-154Z', ink(L, 2.6)) + line('M-32,-82 l20,3 M-31,-92 l20,3 M34,-82 l-20,3 M33,-92 l-20,3', 3, MID), ...o, mouth: 'none', front: sq + lips(m, K, 19) }); };
  const s2 = ({ m = 'smile', ...o } = {}) => doll({ w: 1.4, h: 0.86, flare: 0.5, c: TAN, c2: TAN, face: 'wide', brow: 'soft', hat: P('M-26,-7 C-36,-34 44,-36 34,-7 C18,-20 -10,-20 -26,-7Z', ink(L, 2.8)) + line('M-22,-18 C-4,-32 16,-32 30,-18', 3, MID), ...o, mouth: 'none', front: blob([[-18, 12, 8], [-13, 23, 9], [-2, 30, 10], [12, 31, 10], [23, 24, 9], [28, 12, 8]], TAN, 2.4) + P('M-16,14 Q6,8 26,14 Q22,30 6,32 Q-10,30 -16,14Z', `fill="${TAN}"`) + lips(m, K, 16) });
  const s3 = ({ m = 'smile', ...o } = {}) => { const v = veil(MID, 40); return doll({ w: 0.84, h: 1.08, flare: 0.1, c: L, c2: L, face: 'hollow', brow: 'up', back: v.back, hat: v.hat, ...o, mouth: 'none', front: P('M-13,13 C-12,34 0,42 6,58 C12,42 22,34 22,13 C16,18 0,18 -13,13Z', `fill="${K}"`) + lips(m, L, 19) }); };
  // 네발짐승(머리는 앞얼굴)
  const TYPES = {};
  const bhead = (t, { mood = 'smile', open = false, mouth, ...o } = {}) => { const T = TYPES[t]; return `${T.back || ''}${P(T.skull, ink(T.c, 3))}${T.face || ''}${feat({ view: 'front', nose: 'M7,8', mood, my: T.my, ...(open ? { mouth: 'laugh' } : mouth ? { mouth } : {}), ...o })}${T.top || ''}`; };
  const quad = (t, { walk = false, lie = false, hd = 0, dx = 0, dy = 0, big = 1.2, deco = '', load = '', ...o } = {}) => {
    const T = TYPES[t], q = T.q, ll = lie ? 8 : q.leg, cy = -(ll + q.bh - 10), H = [q.head[0] + dx, q.head[1] + dy + (lie ? q.leg - 8 : 0)], len = q.len, bh = q.bh;
    const leg = (x, c, a) => { const d = `M${x},${cy + 10} L${x + 1},${-10}`; return A(line(d, q.lw + 6) + line(d, q.lw, c) + P(`M${x - q.lw * 0.6},-13 h${q.lw * 1.2} l3,13 h-${q.lw * 1.2 + 6}Z`, ink(K, 2)), { r: walk ? [-a, a] : [0, 0], o: [x, cy] }); };
    const legs = lie ? P(`M${-len + 6},0 C${-len + 6},-22 ${-len + 54},-24 ${-len + 60},0Z M${len - 44},0 C${len - 40},-20 ${len + 24},-20 ${len + 30},0Z`, ink(T.c, 3)) : '';
    const nk = `M${len - 24},${cy - bh * 0.1} Q${len + 2},${cy - bh * 0.4} ${H[0]},${H[1] + 14}`;
    return `${G(-len + 6, cy - bh * 0.4, A(q.tail, { r: [-6, 8], o: [0, 0] }))}${lie ? '' : leg(-len + 34, q.far || MID, -12) + leg(len - 14, q.far || MID, 12)}${lie ? '' : leg(-len + 16, T.c, 12) + leg(len - 32, T.c, -12)}${line(nk, q.nw + 6.5)}${P(`M${-len},${cy} C${-len},${cy - bh * 1.1} ${-len * 0.5},${cy - bh} 0,${cy - bh + 4} C${len * 0.5},${cy - bh - 2} ${len},${cy - bh} ${len},${cy} C${len},${cy + bh} ${len * 0.5},${cy + bh} 0,${cy + bh} C${-len * 0.6},${cy + bh} ${-len},${cy + bh} ${-len},${cy}Z`, ink(T.c, 3.4))}${line(nk, q.nw, T.c)}${P(`M${-len * 0.7},${cy + bh * 0.5} C${-len * 0.3},${cy + bh * 0.7} ${len * 0.3},${cy + bh * 0.7} ${len * 0.7},${cy + bh * 0.5} C${len * 0.5},${cy + bh * 0.94} ${-len * 0.5},${cy + bh * 0.94} ${-len * 0.7},${cy + bh * 0.5}Z`, `fill="${T.belly}"`)}${legs}${G(0, cy, (q.mark || '') + deco)}${load}<g transform="translate(${(H[0] - 7 * big).toFixed(1)},${H[1]}) rotate(${hd}) scale(${big})">${bhead(t, o)}</g>`;
  };
  const horn = P('M-8,-24 C-22,-34 -24,-46 -18,-52 C-14,-40 -4,-36 2,-28Z M24,-24 C38,-34 40,-46 34,-52 C30,-40 20,-36 14,-28Z', ink(L, 3)), ears = (c) => P('M-14,-14 L-46,-20 C-46,0 -30,6 -16,2Z M30,-14 L62,-20 C62,0 46,6 32,2Z', ink(c, 3));
  const SK = 'M-19,-10 C-19,-32 35,-32 35,-10 C35,4 30,14 30,26 C30,42 -14,42 -14,26 C-14,14 -19,4 -19,-10Z', MZ = P('M-16,22 C-14,12 30,12 32,22 C34,44 -18,44 -16,22Z', ink(L, 2.6)) + dot(1, 21, 2.8, K) + dot(16, 21, 2.8, K), TL = line('M0,-6 C-24,10 -22,50 -18,72', 6) + P('M-26,66 h14 l3,28 h-20Z', `fill="${K}"`);
  TYPES.cow = { c: TAN, belly: TAN, my: 29, back: ears(MID) + horn, skull: SK, face: MZ, q: { len: 104, leg: 50, bh: 56, lw: 19, nw: 46, head: [128, -176], tail: TL } };
  TYPES.calf = { c: RED, belly: RED, my: 29, back: ears(RED), skull: SK, face: MZ, top: blob([[2, -29, 6], [10, -32, 7], [18, -29, 6]], RED, 2.2), q: { len: 60, leg: 54, bh: 32, lw: 14, nw: 32, head: [82, -142], tail: `<g transform="scale(.66)">${TL}</g>`, far: '#a83226' } };
  // ── 곳과 물건 ──
  const sea = (y, y1 = 715) => P(`M-40,${y} H1240 V${y1} H-40Z`, ink(L, 4)) + A(line([0, 1, 2, 3].map((r) => Array.from({ length: 6 }, (_, i) => `M${i * 220 + (r % 2) * 100 - 20},${y + 26 + r * 34} q26,-14 52,0 t52,0`).join(' ')).join(' '), 5, MID), { t: [[0, 0], [16, 0]] });
  const boat = (x, y, s) => bob(G(x, y, line('M0,-20 V-130', 7) + P('M6,-126 C60,-110 74,-70 66,-34 H6Z', ink(L, 4)) + P('M-70,-22 H84 C70,6 50,14 0,14 C-44,14 -62,4 -70,-22Z', ink(MID, 5)), s), 6);
  const white = (x, y, s, f = 1) => home(x, y, s, { f });
  const bed = (x, y, s, on = '') => G(x, y, line('M-300,-96 V0 M300,-96 V0', 20) + P('M-316,-240 H-284 V-60 H-316Z M286,-170 H316 V-60 H286Z', ink(MID, 5)) + P('M-300,-110 H300 V-58 H-300Z', ink(MID, 5)) + P('M-286,-150 H290 V-106 H-286Z', ink(L, 5)) + P('M-282,-150 C-300,-200 -270,-216 -230,-208 C-190,-216 -140,-214 -112,-204 C-90,-190 -96,-150 -110,-150Z', ink(L, 5)) + on, s);
  const quilt = P('M-110,-108 C-120,-170 -60,-226 10,-230 C80,-250 130,-206 190,-210 C250,-216 292,-190 296,-150 V-70 H-110Z', ink(TAN, 5)) + line('M-60,-190 q40,20 20,80 M40,-228 q40,40 20,140 M150,-206 q40,40 20,120 M240,-206 q20,40 10,130', 5, MID);
  const sleeper = (x, y, s, o) => bed(x, y, s, G(-170, -240, nap(o), 2.1, 1, -26) + A(quilt, { s: [1, 1.04], o: [90, -80] }));
  const chamber = () => `${wash(0.4)}${floor(640, MID)}`;
  const key = (x, y, s, r = 0) => G(x, y, line('M20,0 H118 M94,0 V26 M112,0 V30', 20) + line('M20,0 H118 M94,0 V26 M112,0 V30', 10, L) + dot(-6, 0, 28, L, `stroke="${K}" stroke-width="6"`) + dot(-6, 0, 12, K), s, 1, r);
  const chest = (x, y, s, { open = true } = {}) => G(x, y, (open ? P('M-150,-110 C-150,-230 150,-230 150,-110Z', ink(MID, 7)) + P('M-126,-112 C-126,-200 126,-200 126,-112Z', ink(K, 4)) : P('M-150,-110 C-150,-190 150,-190 150,-110Z', ink(MID, 7))) + (open ? [[-100, -112, 1.5, RED], [-52, -122, 1.8, L], [4, -132, 2.1, RED], [60, -122, 1.7, TAN], [106, -110, 1.5, L], [-24, -104, 1.4, TAN], [34, -102, 1.4, RED]].map(([a, b, q, c]) => gem(a, b, q, c)).join('') : '') + P('M-156,-104 H156 V0 H-156Z', ink(MID, 7)) + line('M-104,-104 V0 M104,-104 V0', 14, TAN) + P('M-24,-84 h48 v50 h-48Z', ink(TAN, 5)) + dot(0, -64, 7, K) + line('M0,-64 V-46', 6), s);
  const twinkle = (l) => A(l.map(([x, y, r]) => P(`M${x},${y - r} Q${x},${y} ${x + r},${y} Q${x},${y} ${x},${y + r} Q${x},${y} ${x - r},${y} Q${x},${y} ${x},${y - r}Z`, ink(L, 4))).join(''), { s: [1, 1.04], o: [600, 300] });
  const temple = (x, y, s) => G(x, y, P('M-150,0 V-150 H150 V0Z', ink(L, 5)) + P('M-166,-150 H166 V-176 H-166Z', ink(TAN, 5)) + [-120, -60, 60, 120].map((q) => P(`M${q - 12},0 v-150 h24 v150Z`, ink(TAN, 4))).join('') + arch(0, 0, 60, 116, K, 4) + P('M-180,0 H180 V20 H-180Z', ink(TAN, 5)), s);
  return [
    // 바닷가 도시의 보석 상인
    S([0, 1], [0, 1], 'day', [0.5, 0.35],
      () => `${sea(330, 620)}${boat(760, 400, 0.8)}${boat(980, 450, 1.1)}${P('M-40,470 C160,440 360,470 520,540 C700,600 900,610 1240,600 V715 H-40Z', ink(TAN, 5))}${white(150, 500, 0.8)}${white(400, 560, 0.95, -1)}${G(610, 640, dama({ m: 'smile', arm: [70, -160], hold: gem(6, -22, 1) }), 1.1)}${line('M250,150 q22,-18 40,0 q20,-18 40,0 M620,120 q18,-14 32,0 q16,-14 32,0', 6)}`,
      () => `${chest(600, 640, 2.3)}${twinkle([[270, 170, 40], [930, 150, 46], [1040, 330, 30], [170, 350, 30], [600, 90, 30]])}`),
    // 멀리서 온 학자들
    S([2, 3, 4], [2, 3, 4], 'day', [0.5, 0.35],
      () => `${jud(380, 0.5)}${P('M-40,520 C240,480 700,560 1240,500 V715 H-40Z', ink(TAN, 5))}${white(1060, 560, 1.05, -1)}${G(560, 640, sch({ walk: true, arm: [60, -108], hold: line('M0,110 V-90', 9) }), 1.1)}${G(370, 640, s2({ walk: true, arm: [50, -90] }), 1.1)}${G(190, 640, s3({ walk: true, arm: [50, -90] }), 1.1)}${run(110, 540, 0.7)}`,
      () => `${who('학자', 330, 890, 2.25, sch({ m: 'open', arm: [92, -150], arm2: [-60, -100] }), 1, 285)}${st.thought(`${temple(850, 380, 0.95)}${gem(850, 160, 2.2)}`, { x: 850, y: 250, r: 230, ry: 190, from: [490, 200] })}`,
      () => `${who('다마', 480, 850, 2.35, dama({ m: 'open', mood: 'happy', arm: [96, -170], arm2: [-14, -118] }), 1, 256)}${line('M760,440 h100 m-34,-30 l34,30 l-34,30', 11)}${chest(1050, 540, 0.8, { open: false })}`),
    // 베개 밑의 열쇠
    S([5, 6, 7], [5, 6, 7], 'day', [0.45, 0.35],
      () => `${wash(0.35)}${P('M-40,560 H1240 V715 H-40Z', ink(L, 7))}${key(770, 530, 2, 8)}${P('M60,480 C10,360 60,300 200,320 C420,290 700,290 860,330 C980,340 990,440 940,490 C700,520 300,520 60,480Z', ink(L, 9))}${G(500, 280, nap(), 4.8, 1, -14)}${rays(960, 560, 90, 4, -40, 40, 36, RED)}`,
      () => `${chamber()}${P('M870,90 h170 v170 h-170Z', ink(L, 7))}${line('M955,90 v170 M870,175 h170', 6)}${sleeper(560, 640, 1.45)}${zzz(470, 200, 1.1)}`,
      () => `${wash(0.4)}${floor(640, MID)}${P('M700,-30 H1240 V715 H700Z', ink(L, 6))}${arch(950, 640, 330, 600, MID, 9)}${sleeper(280, 640, 0.98)}${zzz(200, 330, 0.8)}${who('다마', 930, 740, 1.85, dama({ m: 'open', brow: 'up', eyes: 'dot', arm: [66, -104], arm2: [-22, -120] }), -1, 256)}`),
    S([8], [], 'day', [0.6, 0.4],
      () => `${chamber()}${arch(1010, 640, 230, 470, L, 9)}${sleeper(280, 640, 0.98)}${zzz(200, 330, 0.8)}${A(G(740, 640, dama({ m: 'smile', walk: true, lean: 10, eyes: 'dot', arm: [20, -162], arm2: [-70, -120] }), 1.35), { t: [[0, 0], [24, -10]] })}${line('M590,650 q14,-14 28,0 M660,662 q14,-14 28,0', 6, L)}`),
    // 값을 훨씬 더
    S([9, 10, 11], [8, 9, 10], 'day', [0.5, 0.35],
      () => `${sea(380, 560)}${land(540)}${G(890, 640, sch({ m: 'flat', arm: [50, -100] }), 1.2, -1)}${G(1070, 640, s2({ m: 'flat' }), 1.15, -1)}${who('다마', 400, 830, 2.15, dama({ m: 'open', brow: 'sad', arm: [88, -120], arm2: [-88, -120], hd: 5 }), 1, 256)}`,
      () => `${land(620)}${who('학자', 330, 880, 2.2, sch({ m: 'open', brow: 'up', arm: [90, -140], arm2: [-60, -100] }), 1, 285)}${sack(690, 660, 2)}${sack(900, 670, 2.5)}${coin(600, 640, 26)}${coin(1050, 640, 28)}${coin(790, 660, 26)}`,
      () => `${who('다마', 400, 860, 2.35, dama({ m: 'open', brow: 'soft', arm: [92, -176], arm2: [-20, -124] }), 1, 256)}${st.thought(sleeper(870, 370, 0.62), { x: 870, y: 270, r: 240, ry: 180, from: [560, 220] })}`),
    // 그냥 돌아간 학자들
    S([12, 13], [11, 11], 'day', [0.5, 0.35],
      () => `${land(620)}${who('학자', 470, 880, 2.25, sch({ m: 'open', brow: 'sad', arm: [84, -110], arm2: [-84, -110] }), 1, 285)}${G(800, 800, s2({ m: 'sad', brow: 'sad', arm: [40, -90] }), 1.75, -1)}${G(1010, 800, s3({ m: 'flat', arm: [40, -90] }), 1.75, -1)}`,
      () => `${sea(300, 520)}${boat(300, 370, 0.7)}${P('M-40,470 C300,420 800,520 1240,450 V715 H-40Z', ink(TAN, 5))}${white(130, 560, 1, 1)}${G(300, 640, dama({ m: 'smile', arm: [60, -170] }), 0.95)}${G(700, 600, sch({ walk: true, m: 'flat', hd: 14, arm: [50, -100] }), 0.85)}${G(840, 590, s2({ walk: true, m: 'flat', hd: -12 }), 0.85)}${G(960, 580, s3({ walk: true, m: 'flat', hd: 14 }), 0.85)}${quest(720, 290, 0.75)}${quest(860, 330, 0.65)}${quest(980, 270, 0.7)}`),
    // 기지개
    S([14, 15, 16], [12, 12, 12], 'day', [0.45, 0.4],
      () => `${chamber()}${bed(600, 660, 1.45, G(-60, -90, dad({ m: 'oh', eyes: 'tight', arm: [94, -196], arm2: [-94, -196], sit: true }), 1.3) + P('M-120,-108 C-120,-170 -80,-176 40,-170 C160,-176 280,-180 296,-140 V-70 H-120Z', ink(TAN, 5)))}${rays(520, 260, 230, 7, -170, -10, 40)}`,
      () => `${wash(0.25)}${who('아버지', 530, 820, 2.7, dad({ m: 'open', brow: 'none', eyes: 'dot', arm: [66, -120], arm2: [-50, -90] }), 1, 226)}${quest(900, 220, 1.4)}`,
      () => `${who('다마', 330, 850, 2.25, dama({ m: 'open', arm: [92, -150], arm2: [-50, -90] }), 1, 256)}${st.thought(`${land(400)}${G(760, 430, sch({ walk: true, m: 'flat' }), 0.62)}${G(870, 430, s2({ walk: true, m: 'flat' }), 0.62)}${G(970, 430, s3({ walk: true, m: 'flat' }), 0.62)}`, { x: 860, y: 280, r: 240, ry: 180, from: [490, 210] })}`),
    // 큰돈보다
    S([17, 18, 19], [13, 14, 15], 'day', [0.5, 0.4],
      () => `${who('아버지', 400, 800, 2.6, dad({ m: 'oh', mood: 'surprise', arm: [80, -170], arm2: [-80, -170] }), 1, 226)}${A(`${sack(920, 370, 1.6)}${P('M840,300 C780,240 760,180 780,150 C820,170 850,220 868,270Z M1000,300 C1060,240 1080,180 1060,150 C1020,170 990,220 972,270Z', ink(L, 5))}`, { t: [[0, 20], [0, -20]] })}`,
      () => `${wash(0.25)}${who('다마', 400, 800, 1.95, dama({ kneel: true, m: 'smile', mood: 'happy', arm: [98, -112], arm2: [70, -104] }), 1, 214)}${G(800, 720, dad({ m: 'smile', eyes: 'dot', arm: [96, -112], arm2: [-40, -84] }), 2, -1)}${heart(600, 190, 1.8)}`,
      () => `${G(790, 820, dama({ m: 'laugh', mood: 'happy', hd: -8, arm: [30, -90], arm2: [-40, -84] }), 2.1, -1)}${who('아버지', 430, 780, 2.7, dad({ m: 'laugh', eyes: 'happy', arm: [98, -186], arm2: [-60, -90] }), 1, 226)}${heart(610, 130, 1.5)}`),
    // 소문
    S([20, 21], [16, 16], 'day', [0.5, 0.35],
      () => `${town(470, 0.5)}${land(500)}${G(300, 650, s3({ m: 'open', mood: 'happy', arm: [66, -176], arm2: [-40, -90] }), 1.35)}${shout(400, 340, 0.55)}${G(600, 650, s2({ m: 'oh', eyes: 'big', brow: 'up', arm: [44, -196] }), 1.35, -1)}${G(850, 660, sch({ m: 'oh', eyes: 'big', brow: 'up', arm: [46, -198] }), 1.3, -1)}`,
      () => `${who('학자', 340, 900, 2.35, sch({ m: 'open', mood: 'happy', arm: [40, -120], arm2: [-20, -110] }), 1, 285)}${st.thought(`${G(780, 400, dama({ kneel: true, m: 'smile', mood: 'happy', arm: [84, -112] }), 1)}${G(950, 400, dad({ m: 'smile', arm: [84, -112] }), 1.1, -1)}`, { x: 860, y: 260, r: 230, ry: 190, from: [510, 180] })}`),
    // 이듬해, 붉은 송아지
    S([22, 23], [17, 18], 'day', [0.5, 0.35],
      () => `${jud(330, 0.45)}${P('M-40,460 C300,410 800,480 1240,430 V715 H-40Z', ink(TAN, 5))}${G(190, 520, quad('cow', { mood: 'happy' }), 0.8)}${G(1040, 510, quad('cow', { mood: 'smile' }), 0.75, -1)}${G(400, 650, quad('cow', { mood: 'happy', dy: 20 }), 1.15)}${bob(G(760, 650, quad('calf', { mood: 'laugh', open: true }), 1.35), 14)}${twinkle([[720, 330, 26], [960, 330, 30], [1010, 460, 22]])}`,
      () => `${land(560)}${white(120, 600, 0.9)}${G(330, 650, quad('calf', { mood: 'smile' }), 1.3)}${G(700, 650, sch({ walk: true, m: 'open', mood: 'happy', arm: [84, -150] }), 1.2, -1)}${G(880, 650, s2({ walk: true, m: 'laugh', mood: 'happy' }), 1.2, -1)}${G(1050, 650, s3({ walk: true, m: 'smile' }), 1.2, -1)}`),
    S([24], [19], 'day', [0.5, 0.35],
      () => `${land(590)}${G(180, 660, dad({ m: 'laugh', eyes: 'happy', arm: [60, -180] }), 1.45)}${who('다마', 440, 690, 1.65, dama({ m: 'laugh', mood: 'happy', arm: [90, -120], arm2: [-50, -90] }), 1, 256)}${line('M588,492 Q660,540 736,500', 6)}${G(720, 680, quad('calf', { mood: 'happy' }), 1.45)}${G(1050, 680, sch({ m: 'smile', mood: 'happy', arm: [66, -140], arm2: [-40, -90] }), 1.4, -1)}`),
    S([25], [], 'day', [0.5, 0.35],
      () => `${who('다마', 360, 860, 2.35, dama({ m: 'open', mood: 'smile', arm: [98, -132], arm2: [-20, -124], }), 1, 256)}${sack(740, 640, 1.7)}${line('M880,560 h70 M880,596 h70', 12)}${gem(1050, 570, 3.2)}`),
    // 복으로 돌아온 마음
    S([26, 27], [20, 21], 'dusk', [0.5, 0.45],
      () => `${sea(300, 540)}${boat(880, 370, 0.9)}${P('M-40,500 C300,450 800,530 1240,490 V715 H-40Z', ink(TAN, 5))}${white(150, 560, 0.95)}${G(420, 650, dama({ m: 'laugh', mood: 'happy', arm: [70, -110] }), 1.3)}${G(560, 650, dad({ m: 'laugh', eyes: 'happy', arm: [66, -130] }), 1.3)}${G(920, 650, quad('calf', { mood: 'laugh', open: true }), 1.25, -1)}${twinkle([[330, 190, 26], [560, 150, 34], [780, 200, 26]])}`,
      () => `${rays(600, 330, 360, 13, -200, 20, 44, TAN)}${G(410, 800, dama({ m: 'smile', mood: 'happy', hd: 10, arm: [86, -130] }), 2.1)}${G(740, 770, dad({ m: 'smile', eyes: 'happy', hd: 8, arm: [60, -100] }), 2.35, -1)}${heart(590, 170, 2.6)}${gem(130, 540, 1.6, TAN)}${gem(1070, 540, 1.6, TAN)}`),
  ];
};
