// 물방울과 바위(탈무드). ko·en: 단계마다 시작하는 본문 줄 번호
// 아키바 — 떡 벌어진 어깨, 굵은 눈썹, 두 갈래로 갈라진 까만 수염, 한쪽으로 꼬리를 늘어뜨린 줄무늬 머릿수건, 복슬복슬한 양털 조끼와 갈고리 지팡이. 나이 들면 수염이 희고 길어짐
// 아들 — 바가지 같은 앞머리에 귀가 큰 아이(자라서도 귀가 크고 앞머리가 같음)    양 — 구름 같은 털에 졸린 얼굴    곳 — 유대 산지의 돌우물, 올리브나무
// 물방울 — 처음부터 끝까지 따라다니는 이 이야기의 주인공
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
  const heart = (x, y, s = 1) => A(G(x, y, P('M0,14 C-22,-4 -16,-20 0,-10 C16,-20 22,-4 0,14Z', ink(RED, 3)), s), { t: [[0, 0], [0, -12]] });
  const drop = (x, y, s = 1, c = L) => G(x, y, P('M0,-16 C10,-2 10,12 0,12 C-10,12 -10,-2 0,-16Z', ink(c, 3)), s);
  const land = (y = 580, c = TAN, m = MID) => P(`M-40,${y} C200,${y - 14} 420,${y + 10} 660,${y - 4} C880,${y - 12} 1060,${y + 8} 1240,${y - 6} V715 H-40Z`, ink(c, 5)) + line(`M90,${y + 40} h60 M520,${y + 52} h80 M930,${y + 38} h70`, 4, m);
  const olive = (x, y, s, op = 1) => G(x, y, st.treeOlive({ op }), s);
  // 돌집: 바닥 가운데 원점. w 폭, h 높이, door 열린 문, stair 바깥 계단
  const sth = (x, y, s, { w = 240, h = 220, c = L, door = K, win = 1, dx = 0, stair = false } = {}) => G(x, y, P(`M${-w / 2},0 V${-h} H${w / 2} V0Z`, ink(c, 6)) + line([[-0.42, 0.2], [0.3, 0.14], [-0.4, 0.62], [0.34, 0.5], [0.05, 0.86], [-0.2, 0.9]].map(([a, b]) => `M${(a * w).toFixed(0)},${(-b * h).toFixed(0)} h${(w * 0.12).toFixed(0)} v-12`).join(' '), 3, MID) + P(`M${-w / 2 - 12},${-h} H${w / 2 + 12} V${-h - 22} H${-w / 2 - 12}Z`, ink(MID, 5)) + (door ? P(`M${dx - 30},0 V-74 Q${dx},-118 ${dx + 30},-74 V0Z`, ink(door, 5)) : '') + (win ? [-1, 1].map((q) => P(`M${q * w * 0.31 - 15},${-h * 0.56} v-26 q15,-20 30,0 v26Z`, ink(TAN, 4))).join('') : '') + (stair ? P(`M${w / 2},0 h110 v-36 h-28 v-36 h-28 v-36 h-28 v-36 h-26Z`, ink(TAN, 5)) : ''), s);

  // 동물 얼굴(앞모습)
  const TYPES = {};
  const bhead = (t, { mood = 'smile', open = false, mouth, front = '', hat = '', ...o } = {}) => {
    const T = TYPES[t];
    return `${T.back || ''}${P(T.skull, ink(T.c, 3))}${T.face || ''}${feat({ view: 'front', nose: 'M7,8', mood, my: T.my, ...(open ? { mouth: 'laugh' } : mouth ? { mouth } : {}), ...o, ...(T.beak ? { mouth: 'none' } : {}) })}${T.beak ? T.beak(open) : ''}${T.top || ''}${front}${hat}`;
  };
  // ── 아키바와 아들 ──
  const wrap = P('M-26,-8 C-34,-40 38,-42 33,-8 C16,-20 -10,-20 -26,-8Z', ink(L, 2.8)) + line('M-22,-22 C-6,-34 16,-34 29,-23 M-16,-32 C-4,-39 12,-39 22,-32', 3.4, MID) + P('M-25,-10 C-34,-8 -36,8 -44,20 L-28,24 C-26,10 -22,2 -20,-10Z', ink(L, 2.8)) + line('M-36,14 l12,4', 3, MID) + line('M-26,-9 C-10,-20 16,-20 33,-9', 5);
  const forkB = (m) => P('M-19,5 C-24,24 -18,36 -8,48 C-2,44 2,40 5,34 C9,40 14,44 20,48 C30,36 35,22 28,5 C22,13 14,11 7,10 C0,11 -12,13 -19,5Z', `fill="${K}"`) + lips(m, L, 19);
  const longB = (m) => P('M-19,5 C-26,34 -20,60 -10,84 C-2,76 2,66 5,52 C10,66 16,76 24,84 C34,58 36,30 28,5 C22,13 14,11 7,10 C0,11 -12,13 -19,5Z', ink(L, 2.8)) + line('M-12,34 q0,20 4,32 M20,34 q0,20 0,32', 2, MID) + P('M7,9 C-2,6 -11,11 -16,17 C-6,21 2,18 7,13 C12,18 21,21 29,16 C24,10 16,6 7,9Z', ink(L, 2.2)) + lips(m, K, 21);
  const fleece = blob([[-25, -140, 9], [-29, -126, 9], [-30, -111, 9], [-24, -98, 8], [-12, -98, 7], [27, -140, 9], [31, -126, 9], [32, -111, 9], [26, -98, 8], [14, -98, 7], [-15, -146, 8], [17, -146, 8], [-17, -128, 9], [-17, -112, 9], [19, -128, 9], [19, -112, 9]], L, 2.4);
  const crook = line('M0,120 V-96 C0,-132 38,-130 34,-98', 8);
  const aki = ({ m = 'smile', ...o } = {}) => doll({ c: TAN, c2: TAN, w: 1.22, h: 1.06, flare: 0.3, face: 'long', brow: 'thick', front: forkB(m), hat: wrap, deco: fleece, ...o, mouth: 'none' });
  const sage = ({ m = 'smile', ...o } = {}) => doll({ c: TAN, c2: TAN, w: 1.22, h: 1.06, flare: 0.3, face: 'long', brow: 'white', old: true, front: longB(m), hat: wrap, deco: P('M-28,-152 L-46,-70 L-20,-66 L-8,-155Z M30,-152 L48,-70 L22,-66 L10,-155Z', ink(L, 2.8)) + line('M-42,-86 l22,4 M-40,-96 l22,4 M44,-86 l-22,4 M42,-96 l-22,4', 3.2, MID), ...o, mouth: 'none' });
  const bowlHair = P('M-25,2 C-32,-36 38,-38 32,2 L25,-7 H-18Z', `fill="${K}"`) + line('M-10,-26 l-4,16 M4,-29 v18 M17,-26 l4,16', 2, L);
  const son = (o = {}) => doll({ skirt: false, btn: false, bare: true, c: L, c2: L, w: 0.9, h: 0.68, big: 1.46, face: 'kid', ear: 'big', blush: true, hat: bowlHair, deco: P('M-36,-88 C-10,-80 12,-80 39,-88 L40,-76 C14,-68 -12,-68 -38,-76Z', ink(RED, 2.6)), ...o });
  const grown = (o = {}) => doll({ c: MID, c2: MID, w: 1.02, h: 1.02, flare: 0.3, face: 'egg', ear: 'big', hat: bowlHair, front: P('M-13,12 C-12,30 -2,35 7,35 C16,35 22,28 22,12 C17,18 12,17 7,17 C2,17 -8,18 -13,12Z', `fill="${K}"`) + lips('open', L, 22), deco: line('M-20,-102 Q0,-94 22,-102', 8, RED), ...o, mouth: 'none' });
  // ── 양 ──
  TYPES.sheep = { c: TAN, my: 26, back: P('M-12,-6 L-38,-2 C-36,12 -22,12 -12,6Z M26,-6 L52,-2 C50,12 36,12 26,6Z', ink(TAN, 3)), skull: 'M-14,-14 C-14,-28 28,-28 28,-14 C28,4 24,14 21,26 C18,38 -4,38 -7,26 C-10,14 -14,4 -14,-14Z', top: blob([[-10, -22, 10], [2, -29, 11], [15, -29, 11], [26, -21, 10], [8, -20, 11]], L, 2.6) };
  const sheep = (x, y, s, f = 1, o = {}) => { const { walk = false, low = false, ...q } = o; const leg = (a, r) => A(line(`M${a},-44 V-6`, 15) + line(`M${a},-44 V-8`, 9, MID), { r: walk ? [-r, r] : [0, 0], o: [a, -44] }); return G(x, y, `${leg(-36, 10)}${leg(34, -10)}${leg(-20, -10)}${leg(20, 10)}${blob([[-48, -74, 22], [-34, -94, 22], [-8, -102, 24], [20, -98, 23], [42, -82, 22], [38, -60, 20], [10, -52, 21], [-20, -52, 21], [-44, -58, 19], [0, -76, 30], [-26, -74, 26], [24, -76, 26]], L, 3)}${G(low ? 70 : 58, low ? -46 : -104, bhead('sheep', { eyes: 'shut', ...q }), 1.05)}`, s, f); };
  // ── 우물·바위·두레박 ──
  const bucket = (x, y, s) => G(x, y, line('M-34,-60 C-34,-104 34,-104 34,-60', 6) + P('M-40,-60 H40 L30,8 H-30Z', ink(MID, 5)) + line('M-38,-44 H38 M-32,-8 H32', 5, L) + line('M-14,-58 L-11,6 M14,-58 L11,6', 3), s);
  const rock = (x, y, s, { hole = 1, wet = true } = {}) => G(x, y, P('M-150,0 C-176,-50 -130,-104 -76,-118 C-30,-134 50,-132 92,-112 C146,-92 170,-44 150,0Z', ink(TAN, 7)) + line('M-120,-34 l26,-22 l-6,-22 M100,-30 l-18,-26 l12,-20 M-40,-14 l20,-16', 4, MID) + (hole ? `<ellipse cx="6" cy="-98" rx="${40 * hole}" ry="${15 * hole}" ${ink(K, 4)}/>` + (wet ? `<ellipse cx="6" cy="-94" rx="${26 * hole}" ry="${7 * hole}" fill="${L}"/>` : '') : ''), s);
  const well = (x, y, s, on = '') => G(x, y, line('M-96,-90 V-330 M96,-90 V-330', 16, MID) + line('M-104,-90 V-330 M-88,-90 V-330 M88,-90 V-330 M104,-90 V-330', 3) + line('M-130,-326 H330', 22) + line('M-128,-326 H328', 14, MID) + line('M290,-318 V-250', 4) + bucket(290, -160, 0.95) + P('M-120,0 V-90 H120 V0Z', ink(L, 6)) + `<ellipse cx="0" cy="-90" rx="120" ry="24" ${ink(K, 6)}/>` + line('M-118,-46 H118 M-70,-66 V-46 M0,-64 V-46 M70,-66 V-46 M-36,-46 V-2 M38,-46 V-2 M-92,-46 V-4 M94,-46 V-4', 4) + on, s);
  const plip = (x, y0, y1, s = 1) => A(drop(x, 0, s), { t: [[0, y0], [0, y1]] });
  const jud = (y = 470, o = 0.5) => `<g opacity="${o}">${P(`M-40,${y} C120,${y - 130} 260,${y - 120} 400,${y - 50} C520,${y - 150} 720,${y - 160} 860,${y - 60} C980,${y - 120} 1120,${y - 110} 1240,${y - 40} V${y + 60} H-40Z`, ink(TAN, 4))}</g>`;
  // 글자판: 읽을 수 있는 글자는 없고 둥근 자국뿐
  const slate = (x, y, s, n = 1, r = 0) => G(x, y, P('M-64,-50 H64 V50 H-64Z', ink(MID, 6)) + P('M-52,-38 H52 V38 H-52Z', ink(L, 3)) + (n === 1 ? line('M-2,2 q8,-10 14,2 q2,18 -18,16 q-24,-6 -18,-30 q14,-20 36,-8', 6) : line('M-38,-20 q9,-8 18,0 t18,0 t18,0 t18,0 M-38,2 q9,-8 18,0 t18,0 t18,0 M-38,22 q9,-8 18,0 t18,0 t18,0', 4)), s, 1, r);
  const roll = (x, y, s, r = 0) => G(x, y, P('M-84,-40 H84 V40 H-84Z', ink(L, 5)) + line('M-62,-18 q10,-9 20,0 t20,0 t20,0 t20,0 t20,0 t20,0 M-62,2 q10,-9 20,0 t20,0 t20,0 t20,0 M-62,22 q10,-9 20,0 t20,0 t20,0 t20,0 t20,0', 4, MID) + [-90, 90].map((q) => P(`M${q - 11},-52 h22 V52 h-22Z`, ink(TAN, 5)) + line(`M${q},-52 v-14 M${q},52 v14`, 9)).join(''), s, 1, r);
  const desk = (x, y, s) => G(x, y, P('M-190,-66 H190 V-46 H-190Z', ink(MID, 5)) + line('M-160,-44 V0 M160,-44 V0', 14), s);
  const lampO = (x, y, s) => glow(x + 34 * s, y - 50 * s, 90 * s, 0.45) + G(x, y, P('M-34,-8 C-36,-28 20,-32 38,-20 L48,-26 L46,-10 C30,6 -24,8 -34,-8Z', ink(TAN, 4)) + A(P('M44,-28 C32,-46 46,-60 46,-74 C58,-58 60,-40 50,-28Z', ink(RED, 3)), { s: [1, 1.12], o: [46, -28] }), s);
  const TOWN = [
    { c: MID, c2: MID, w: 1.3, h: 0.95, face: 'wide', nose: 'big', stache: 'curl', hat: P('M-25,-6 C-34,-36 40,-36 33,-6 C16,-18 -8,-18 -25,-6Z', ink(TAN, 2.8)) },
    { c: L, c2: TAN, w: 0.9, h: 1.1, face: 'hollow', hat: P('M-26,20 C-34,-28 -12,-38 4,-38 C24,-38 42,-26 34,20 C32,-8 22,-19 4,-19 C-14,-19 -24,-8 -26,20Z', ink(MID, 2.8)) },
    { c: TAN, c2: MID, w: 1.1, h: 1, face: 'round', hair: 'messy', front: P('M-19,10 C-14,28 -4,31 4,31 C14,31 24,26 24,9 C16,17 -10,17 -19,10Z', ink(TAN, 2.6)) + lips('laugh', K, 19), mouth: 'none' },
    { c: L, c2: L, w: 0.92, h: 0.9, face: 'slim', hair: 'kid', freckle: true }, { c: MID, c2: L, w: 1.05, h: 1.02, face: 'egg', hair: 'plain', stache: 'short' },
  ];
  const tp = (i, o = {}) => doll({ mood: 'laugh', ...TOWN[i % 5], ...o });
  return [
    // 글자를 모르는 양치기
    S([0, 1, 2], [0, 1, 2], 'day', [0.5, 0.35],
      () => `${jud(360, 0.5)}${olive(1050, 420, 0.9, 0.8)}${P('M-40,470 C260,380 620,360 1240,450 V715 H-40Z', ink(TAN, 5))}${G(560, 440, aki({ arm: [58, -110], hold: crook }), 0.8)}${sheep(250, 520, 0.8, 1, { low: true })}${sheep(400, 590, 0.9)}${sheep(720, 540, 0.8, -1, { low: true })}${sheep(900, 600, 0.95, -1)}${sheep(150, 640, 0.95)}${sheep(600, 650, 1, 1, { low: true })}${sheep(1090, 530, 0.75, -1)}`,
      () => `${G(600, 880, aki({ m: 'flat', brow: 'sad', eyes: 'dot', sweat: true, arm: [92, -112], arm2: [-92, -112] }), 2.4)}${G(600, 610, P('M-190,-66 H190 V66 H-190Z', ink(L, 7)) + line('M-150,-30 q16,-14 32,0 t32,0 t32,0 t32,0 t32,0 t32,0 t32,0 t32,0 M-150,4 q16,-14 32,0 t32,0 t32,0 t32,0 t32,0 M-150,36 q16,-14 32,0 t32,0 t32,0 t32,0 t32,0 t32,0', 6, MID) + [-200, 200].map((q) => P(`M${q - 17},-84 h34 V84 h-34Z`, ink(TAN, 6))).join(''), 0.95)}${quest(930, 190, 1.2)}${quest(280, 230, 0.9)}`,
      () => `${jud(430, 0.4)}${P('M-40,560 C260,470 660,470 1240,570 V715 H-40Z', ink(TAN, 5))}${who('아키바', 330, 620, 1.45, aki({ sit: true, m: 'open', brow: 'sad', arm: [40, -72], arm2: [-40, -84] }), 1, 226)}${sheep(570, 640, 0.95, -1, { eyes: 'dot', brow: 'sad' })}${st.thought(`${sth(840, 330, 0.8)}${G(730, 340, tp(3, { mood: 'happy' }), 0.42)}${G(960, 340, tp(4, { mood: 'happy' }), 0.42)}`, { x: 850, y: 240, r: 200, ry: 160, from: [430, 290] })}`),
    // 우물 옆의 바위
    S([3, 4, 5, 6], [3, 4, 4, 5], 'day', [0.5, 0.35],
      () => `${jud(340, 0.45)}${olive(130, 450, 1, 0.8)}${land(450)}${well(870, 560, 0.62)}${G(520, 600, aki({ walk: true, arm: [62, -112], hold: crook }), 0.95)}${sheep(360, 630, 0.75, 1, { walk: true })}${sheep(230, 590, 0.7, 1, { walk: true })}${sheep(100, 640, 0.75, 1, { walk: true })}${rock(1050, 566, 0.42, { hole: 0 })}`,
      () => `${land(560)}${well(420, 620, 1.18)}${rock(764, 640, 0.95, { hole: 0 })}${line('M930,460 l40,-24 M950,520 h46', 8)}`,
      () => `${land(600)}${rock(600, 700, 3.3, { wet: false })}${rays(620, 370, 170, 5, -150, -30, 40, RED)}`,
      () => `${land(600)}${rock(830, 680, 1.7, {})}${who('아키바', 340, 760, 2, aki({ m: 'oh', mood: 'surprise', brow: 'up', lean: 14, arm: [92, -150], arm2: [-60, -100] }), 1, 262, 40)}${quest(590, 170, 1)}`),
    // 똑, 똑
    S([7, 8, 9], [6, 7, 7], 'day', [0.5, 0.35],
      () => `${P('M-40,40 H1240 V100 H-40Z', ink(MID, 6))}${line('M760,100 V190', 8)}${bucket(760, 380, 2)}${plip(760, 430, 500, 1.7)}${plip(760, 560, 640, 1.7)}${G(330, 930, aki({ m: 'oh', eyes: 'big', brow: 'up', hd: -18, arm: [70, -196], arm2: [-50, -90] }), 2.4)}`,
      () => `${rock(600, 760, 3.5, { hole: 1.1 })}${A(G(600, 0, P('M0,-90 C44,-20 62,20 62,52 C62,92 34,116 0,116 C-34,116 -62,92 -62,52 C-62,20 -44,-20 0,-90Z', ink(L, 8)) + line('M-34,46 C-34,74 -20,88 -4,92', 8, MID)), { t: [[0, 120], [0, 190]] })}${line('M500,370 q-30,-26 -34,-60 M720,370 q30,-26 34,-60 M470,400 q-50,-14 -70,-46 M750,400 q50,-14 70,-46', 8)}`,
      () => `${land(600)}${[[220, 0.35, 0], [600, 0.7, 1], [980, 1.05, 2]].map(([x, h], i) => rock(x, 620, 1, { hole: h }) + drop(x + 6, 300 + i * 30, 1.5) + drop(x + 6, 400 + i * 14, 1.2)).join('')}${line('M385,560 h50 m-16,-14 l16,14 l-16,14 M765,560 h50 m-16,-14 l16,14 l-16,14', 7, RED)}${[[220, 6], [600, 6], [980, 6]].map(([x], j) => dot(x, 160, 38, j === 1 ? L : RED, `stroke="${K}" stroke-width="5"`) + Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return line(`M${(x + 50 * Math.cos(a)).toFixed(0)},${(160 + 50 * Math.sin(a)).toFixed(0)} L${(x + 66 * Math.cos(a)).toFixed(0)},${(160 + 66 * Math.sin(a)).toFixed(0)}`, 6); }).join('')).join('')}`),
    // 나도 날마다 조금씩
    S([10, 11], [8, 9], 'day', [0.5, 0.35],
      () => `${land(620)}${rock(840, 700, 2)}${plip(852, 300, 420, 1.6)}${who('아키바', 380, 800, 2.1, aki({ m: 'open', mood: 'happy', eyes: 'big', arm: [96, -140], arm2: [-60, -100] }), 1, 262)}`,
      () => `${rays(600, 330, 330, 9, -190, 10, 44)}${G(600, 960, aki({ m: 'laugh', mood: 'happy', arm: [60, -206], arm2: [-84, -170] }), 2.9)}${plip(690, 60, 120, 1.7)}${N('아키바', 480, 150)}`),
    // 아들과 나란히
    S([12, 13, 14, 15], [10, 10, 11, 12], 'day', [0.5, 0.35],
      () => `${jud(400, 0.4)}${land(520)}${sth(860, 560, 1.4)}${G(420, 640, aki({ walk: true, m: 'smile', arm: [54, -96], arm2: [-70, -110] }), 1.3)}${G(610, 640, son({ walk: true, mood: 'laugh', arm: [70, -160], arm2: [-60, -120] }), 1.3)}${sheep(130, 600, 0.8, 1, { eyes: 'dot' })}`,
      () => `${P('M-40,-20 H1240 V715 H-40Z', `fill="${TAN}" opacity=".35"`)}${P('M540,60 h120 v120 h-120Z', ink(L, 6))}${line('M600,60 v120 M540,120 h120', 5)}${land(630, MID, K)}${G(470, 680, aki({ sit: true, m: 'smile', arm: [40, -100] }), 1.6)}${G(770, 690, son({ sit: true, mood: 'happy', arm: [40, -110] }), 1.75, -1)}${desk(620, 690, 1.6)}${slate(545, 582, 0.55)}${slate(700, 582, 0.55)}`,
      () => `${G(250, 830, aki({ m: 'smile', brow: 'up', arm: [44, -92] }), 2)}${slate(640, 420, 2.1, 1, -4)}${who('아들', 980, 800, 2.6, son({ mood: 'smile', mouth: 'open', eyes: 'big', arm: [80, -176], arm2: [-50, -100] }), -1, 205)}`,
      () => `${who('아키바', 470, 880, 2.45, aki({ m: 'laugh', mood: 'happy', arm: [84, -120], arm2: [-60, -100] }), 1, 262)}${G(790, 820, son({ mood: 'laugh', arm: [50, -190], arm2: [-60, -120] }), 2.4, -1)}${heart(930, 180, 1.8)}`),
    // 웃는 사람들
    S([16, 17, 18], [13, 13, 14], 'day', [0.5, 0.35],
      () => `${G(230, 640, tp(0, { arm: [84, -140] }), 1.5)}${G(420, 640, tp(1, { arm: [24, -170] }), 1.4)}${G(990, 640, tp(2, { arm: [84, -140] }), 1.45, -1)}${P('M-40,500 H1240 V715 H-40Z', ink(L, 6))}${line('M-40,560 H1240 M-40,620 H1240 M120,500 V560 M360,500 V560 M620,500 V560 M880,500 V560 M1100,500 V560 M240,560 V620 M500,560 V620 M760,560 V620 M1000,560 V620', 4, MID)}${G(640, 690, aki({ sit: true, m: 'flat', arm: [40, -90] }), 1.15)}${G(770, 690, son({ sit: true, mood: 'sad', arm: [40, -90] }), 1.2, -1)}${line('M330,120 q14,-14 28,0 M560,140 q14,-14 28,0 M800,130 q14,-14 28,0', 7, RED)}`,
      () => `<g opacity=".45">${G(170, 470, tp(0, { arm: [84, -140] }), 1)}${G(330, 470, tp(1, { arm: [24, -170] }), 0.95)}${G(1080, 470, tp(2, { arm: [84, -140] }), 1, -1)}</g>${land(480)}${G(820, 740, aki({ m: 'smile', arm: [44, -92] }), 1.75, -1)}${who('아들', 420, 780, 2.6, son({ mood: 'sad', mouth: 'open', brow: 'sad', arm: [70, -150], arm2: [-50, -100] }), 1, 205)}`,
      () => `${who('아키바', 340, 850, 2.4, aki({ m: 'smile', mood: 'happy', arm: [84, -150], arm2: [-60, -100] }), 1, 262)}${st.thought(`${rock(860, 400, 1.15, { hole: 0 })}${plip(866, 120, 200, 1.7)}`, { x: 860, y: 260, r: 230, ry: 190, from: [480, 220] })}${G(660, 760, son({ mood: 'smile', eyes: 'big' }), 1.5)}`),
    // 하루도 빠지지 않고
    S([19, 20], [15, 15], 'late', [0.45, 0.4],
      () => `${P('M-40,-20 H1240 V715 H-40Z', `fill="${K}" opacity=".45"`)}${P('M860,60 h200 v200 h-200Z', ink(MID, 7))}${st.crescent(960, 150, 46)}${glow(560, 470, 270, 0.4)}${G(400, 690, aki({ sit: true, m: 'flat', eyes: 'dot', hd: 6, arm: [66, -96] }), 1.8)}${desk(640, 690, 1.6)}${roll(560, 556, 0.85)}${lampO(790, 588, 1.2)}${G(1000, 700, son({ sit: true, mood: 'sleep', hd: 14, arm: [30, -80] }), 1.5, -1)}`,
      () => `${land(620)}${[[170, 1], [480, 2]].map(([x, n], i) => slate(x, 300, 1.35, n)).join('')}${line('M280,300 h70 m-22,-18 l22,18 l-22,18 M600,300 h70 m-22,-18 l22,18 l-22,18', 8, RED)}${roll(920, 300, 2)}${[170, 480, 920].map((x) => plip(x, 90, 140, 1.4)).join('')}${G(600, 700, aki({ m: 'smile', mood: 'happy', arm: [84, -140], arm2: [-84, -140] }), 1.1)}`),
    // 오랜 세월
    S([21], [16], 'dusk', [0.6, 0.35],
      () => `${jud(430, 0.4)}${land(560)}${G(150, 630, aki({ walk: true, m: 'smile', arm: [54, -100], hold: roll(16, 0, 0.36, 60) }), 1.05)}${G(450, 630, aki({ walk: true, m: 'smile', brow: 'thick', arm: [54, -100], hold: roll(16, 0, 0.36, 60), front: P('M-19,5 C-26,30 -20,48 -9,64 C-2,58 2,50 5,42 C9,50 15,58 22,64 C32,48 35,26 28,5 C22,13 14,11 7,10 C0,11 -12,13 -19,5Z', ink(MID, 2.8)) + lips('smile', L, 19) }), 1.05)}${G(760, 630, sage({ walk: true, arm: [54, -100], hold: roll(16, 0, 0.36, 60) }), 1.05)}${G(270, 636, son({ walk: true, mood: 'happy' }), 0.95)}${G(580, 636, son({ walk: true, mood: 'happy', h: 0.85, big: 1.42, face: 'round' }), 1.05)}${G(900, 632, grown({ walk: true, mood: 'happy', deco: line('M-20,-102 Q0,-94 22,-102', 8, RED) }), 1)}${line('M60,200 H1100 m-30,-22 l30,22 l-30,22', 9, RED)}${[200, 420, 640, 860].map((x, i) => (i % 2 ? st.crescent(x, 120, 34) + line(`M${x - 14},92 a34,34 0 1 0 34,44 a28,28 0 0 1 -34,-44Z`, 5) : dot(x, 120, 30, L, `stroke="${K}" stroke-width="6"`))).join('')}`),
    // 지혜로운 선생님
    S([22, 23], [17, 17], 'day', [0.5, 0.35],
      () => `${rays(600, 330, 320, 11, -200, 20, 44)}${G(600, 860, sage({ mood: 'happy', arm: [92, -150], arm2: [-92, -150] }), 2.4)}`,
      () => `${jud(300, 0.4)}${olive(600, 400, 1.35)}${land(390)}${G(600, 450, sage({ m: 'open', mood: 'happy', arm: [84, -160], arm2: [-50, -100] }), 0.95)}${[0, 1, 2].map((r) => Array.from({ length: 7 + r }, (_, i) => { const n = 7 + r, x = 600 + (i - (n - 1) / 2) * (150 + r * 8), y = 520 + r * 90; return Math.abs(x - 600) < 60 && r === 0 ? '' : G(x, y, blob([[0, -50, 26]], [K, MID, L, TAN][(i * 3 + r) % 4], 3) + P('M-44,30 C-44,-22 -20,-30 0,-30 C20,-30 44,-22 44,30Z', ink([TAN, L, MID, L, TAN][(i + r * 2) % 5], 4)), 1 + r * 0.14); }).join('')).join('')}`),
    // 정말 물방울처럼
    S([24], [18], 'day', [0.5, 0.35],
      () => `${land(620)}${G(330, 780, sage({ m: 'laugh', mood: 'happy', arm: [60, -120], arm2: [-60, -100] }), 2)}${who('아들', 830, 780, 2.05, grown({ mood: 'happy', arm: [92, -150], arm2: [-60, -100] }), -1, 250)}${drop(580, 200, 3)}${heart(590, 330, 1.4)}`),
    S([25], [19], 'day', [0.5, 0.4],
      () => `${jud(330, 0.4)}${land(470)}${well(360, 600, 0.95)}${rock(636, 640, 0.85)}${plip(642, 480, 530, 1.1)}${G(860, 650, sage({ m: 'smile', arm: [50, -96] }), 1.15, -1)}${G(1030, 650, grown({ mood: 'happy', arm: [60, -150] }), 1.1, -1)}`),
  ];
};
