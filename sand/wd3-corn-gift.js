// 옥수수의 선물(북아메리카 큰 호수 둘레 오지브웨의 옛이야기). ko·en: 단계마다 시작하는 본문 줄 번호
// 운지 — 야윈 소년, 어깨까지 오는 곧은 머리, 가슴에 꽃을 수놓은 사슴 가죽 옷, 붉은 허리띠    아버지 — 큰 키, 두 갈래로 땋은 머리, 넓은 어깨, 네모난 얼굴
// 손님 몬다민 — 껑충하고 날렵함, 옥수수 잎처럼 겹겹인 옷, 머리 위에 옥수수 꽃대 같은 깃 술, 반달 눈썹    집은 자작나무 껍질을 덮은 둥근 집
import stage from './kit-stage.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, cut, at, fist, feat, moon, when, grass } = k;
  const SKIN = '#b8874c'; // 이 겨레 사람의 살빛
  const TAN = '#c8a05a', MID = '#7d5a30', PALE = '#ead9b0', DK = '#5e4324', st = stage(k);
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 3) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const dot = (x, y, r, c = L, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
  const oval = (x, y, rx, ry, c = L, sw = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(c, sw)}/>`;
  const earth = (y = 580, c = K) => P(`M-40,${y} C240,${y - 12} 440,${y + 8} 660,${y} C880,${y - 8} 1060,${y + 8} 1240,${y - 6} V715 H-40Z`, `fill="${c}"`);
  const floor = (y = 590, c = K) => P(`M-40,${y} H1240 V715 H-40Z`, `fill="${c}"`);
  const glow = (x, y, r, o = 0.5) => dot(x, y, r, L, `opacity="${o}"`);
  const blob = (l, c, sw = 2.6) => l.map(([x, y, r]) => dot(x, y, r, c, `stroke="${K}" stroke-width="${sw * 2}"`)).join('') + l.map(([x, y, r]) => dot(x, y, r, c)).join('');
  const rays = (x, y, r, n = 7, a0 = -160, a1 = -20, l = 40, c = K, sw = 8) => A(Array.from({ length: n }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a); return line(`M${(x + r * C).toFixed(1)},${(y + r * S).toFixed(1)} L${(x + (r + l) * C).toFixed(1)},${(y + (r + l) * S).toFixed(1)}`, sw, c); }).join(''), { s: [1, 1.05], o: [x, y] });
  // 사람 하나: 발끝 원점. c 윗옷·c2 아래옷, ac 팔(맨팔이면 SKIN), sc 신발, bare 맨발, skirt 치마/바지, w 너비·h 몸 길이, sit·kneel·walk, arm·arm2 손끝, hold·hold2 든 것, back·front·hat 머리 뒤·얼굴 위·머리 위, deco·low·ruff 몸 장식
  const sleeve = (c) => P('M-30,-12 L10,-10 L8,40 C-6,44 -20,42 -28,36Z', ink(c, 3));
  const doll = (o = {}) => {
    const { skirt = true, c = K, c2 = c, w = 1, h = 1, arm = [44, -92], arm2 = [-44, -92], hold = '', hold2 = '', hd = 0, lean = 0, walk = false, sit = false, kneel = false, big = 1.5, back = '', front = '', hat = '', deco = '', low = '', ruff = '', sk = SKIN, hose = sk, ac = c, sc = K, flare = 1, btn = true, slv, bare = false, ...f } = o;
    const ed = (q) => (q === K ? `fill="${K}" stroke="${L}" stroke-width="2" stroke-linejoin="round"` : ink(q, 3.2)), sm = (q) => (q === K ? L : K);
    const limbO = (s, e, hd2, it) => {
      const [dx, dy] = [e[0] - s[0], e[1] - s[1]], d = Math.hypot(dx, dy) || 1, b = Math.sqrt(Math.max(0, 74 * 74 - d * d)) * 0.6, q = (Math.abs(dx / d) < 0.35 ? s[0] * -dy > 0 : dx > 0) ? 1 : -1, m = [s[0] + dx / 2 - (dy / d) * b * q, s[1] + dy / 2 + (dx / d) * b * q];
      const r = `M${s} Q${m[0].toFixed(1)},${m[1].toFixed(1)} ${e}`;
      return `${it ? G(e[0], e[1], it) : ''}${line(r, 21, ac === K ? L : K)}${line(r, ac === K ? 17 : 15, ac)}${fist(e[0], e[1], 9.5).replaceAll(L, sk)}`;
    };
    const dn = sit || kneel ? 42 : 0, W = (x) => +(x * w).toFixed(1);
    const shoe = (x, y = 0) => P(`M${x - 9},${y - 12} H${x + 8} C${x + 18},${y - 10} ${x + 24},${y - 6} ${x + 22},${y} H${x - 10}Z`, bare ? ink(sk, 2.8) : ed(sc));
    const leg = (x, r) => { const d = P(`M${x - 8},-48 H${x + 8} L${x + 7},-8 H${x - 7}Z`, ink(hose, 2.8)) + P(`M${x - 13},-76 H${x + 13} L${x + 11},-34 H${x - 11}Z`, ed(c2)) + shoe(x); return walk ? A(d, { o: [x * 0.3, -70], r }) : d; };
    const under = skirt
      ? (dn ? P(`M${W(-18)},-58 C${W(-54)},-50 ${W(-64)},-20 ${W(-62)},0 H${W(68)} C${W(72)},-26 ${W(56)},-54 ${W(20)},-58Z`, ed(c2)) + line(`M${W(-20)},-44 C${W(-32)},-30 ${W(-34)},-18 ${W(-34)},-8 M${W(16)},-46 C${W(34)},-34 ${W(38)},-20 ${W(38)},-8`, 2.6, sm(c2))
        : (walk ? A(shoe(-20), { o: [0, -60], r: [-10, 10] }) + A(shoe(16), { o: [0, -60], r: [10, -10] }) : shoe(-22) + shoe(14)) + P(`M${W(-18)},-100 C${W(-30 - 12 * flare)},${-72 - 12 * flare} ${W(-36 - 24 * flare)},-34 ${W(-40 - 22 * flare)},-7 C${W(-20 - 10 * flare)},1 ${W(20 + 10 * flare)},1 ${W(41 + 21 * flare)},-7 C${W(38 + 22 * flare)},-34 ${W(33 + 11 * flare)},${-72 - 12 * flare} ${W(20)},-100Z`, ed(c2)) + (flare > 0.5 ? line(`M${W(-9)},-90 C${W(-24)},-62 ${W(-32)},-34 ${W(-32)},-10 M${W(10)},-90 C${W(24)},-62 ${W(34)},-34 ${W(34)},-10`, 2.6, sm(c2)) : line(`M${W(-4)},-98 C${W(8)},-66 ${W(14)},-34 ${W(12)},-4`, 2.6, sm(c2))))
      : sit ? line('M-6,-46 H40 V-22', 27, sm(c2)) + line('M-6,-46 H40 V-22', 23, c2) + line('M40,-18 V-8', 15, K) + line('M40,-18 V-8', 10, hose) + shoe(40)
        : kneel ? line('M-6,-44 L-12,-10 L-46,-8', 25, sm(c2)) + line('M-6,-44 L-12,-10 L-46,-8', 21, c2) + line('M6,-46 L42,-44 V-10', 25, sm(c2)) + line('M6,-46 L42,-44 V-14', 21, c2) + shoe(40)
          : leg(-14, [-16, 14]) + leg(14, [14, -16]);
    const top = skirt ? P(`M${W(-20)},-150 C${W(-28)},-130 ${W(-22)},-110 ${W(-18)},-96 H${W(20)} C${W(24)},-110 ${W(30)},-130 ${W(22)},-150 C10,-157 -8,-157 ${W(-20)},-150Z`, ed(c))
      : P(`M${W(-22)},-150 C${W(-32)},-126 ${W(-34)},-96 ${W(-42)},${dn ? -78 : -52} H${W(44)} C${W(36)},-96 ${W(34)},-126 ${W(24)},-150 C10,-157 -8,-157 ${W(-22)},-150Z`, ed(c)) + line(`M2,-146 V${dn ? -82 : -56}`, 2.6, sm(c)) + (btn ? [-134, -116, -98].map((y) => dot(9, y, 2.8, sm(c))).join('') : '');
    return `<g transform="scale(1,${h})">${under}${low}<g transform="translate(0,${dn}) rotate(${lean},0,-98)">${limbO([W(-17), -140], arm2, 0, (slv ? `<g transform="scale(-1,1)">${sleeve(slv)}</g>` : '') + hold2)}${top}${deco}<g transform="translate(-2,-187) scale(${big},${+(big / h).toFixed(3)}) rotate(${hd - lean * 0.5})">${k.head({ view: 'front', hair: 'none', ...f }, { back: '<!--b-->', front: '<!--f-->', hat: '<!--h-->' }).replaceAll(L, sk).replace('<!--b-->', () => back).replace('<!--f-->', () => front).replace('<!--h-->', () => hat)}</g>${ruff}${limbO([W(18), -140], arm, 0, (slv ? sleeve(slv) : '') + hold)}</g></g>`;
  };
  const face = (x, y, s, o = {}) => G(x, y, feat({ view: 'front', ...o }), s);
  const tube = (d, sw, c) => line(d, sw + 6) + line(d, sw, c);
  const S = (ko, en, sky, light, ...f) => ({ ko, en, sky, light, draw: () => f[at.step]() });
  // ── 사람들 ──
  const longH = P('M-24,-8 C-34,16 -34,40 -28,52 H-10 V20 H16 V52 H35 C40,38 40,14 31,-8Z', `fill="${K}"`);
  const braid = (x, s = 1) => G(x, 14, [0, 1, 2, 3].map((i) => `<ellipse cx="0" cy="${i * 13}" rx="${8 - i * 0.6}" ry="8" fill="${K}" stroke="${TAN}" stroke-width="1.4"/>`).join('') + line('M-6,48 h12', 5, RED), s);
  const braids = P('M-24,-8 C-32,6 -32,16 -28,24 H36 C40,14 38,4 31,-8Z', `fill="${K}"`) + braid(-26) + braid(33);
  const blossom = (x, y, s = 1) => G(x, y, line('M0,0 V18 M0,14 q-10,0 -12,-8 M0,14 q10,0 12,-8', 2.6, DK) + [0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-6" rx="4.4" ry="6" ${ink(RED, 1.4)} transform="rotate(${a})"/>`).join('') + dot(0, 0, 3), s);
  const fringe = (y, w, c = DK) => line(Array.from({ length: 9 }, (_, i) => `M${(-w + (i * 2 * w) / 8).toFixed(1)},${y} v12`).join(' '), 3, c);
  const boy = (o = {}) => { const low = o.sit || o.kneel; return doll({ skirt: false, btn: false, c: PALE, c2: TAN, sc: TAN, hose: TAN, w: 0.9, h: 0.92, big: 1.62, face: 'egg', hair: 'plain', back: longH, brow: 'soft', deco: blossom(0, -128, 1.05) + (low ? line('M-34,-92 H38', 8, RED) : line('M-33,-84 H36', 8, RED) + fringe(-50, 36)), ...o }); };
  const dad = (o = {}) => doll({ skirt: false, btn: false, c: MID, c2: DK, sc: TAN, hose: TAN, w: 1.2, h: 1.14, big: 1.5, face: 'wide', hair: 'plain', back: braids, brow: 'thick', nose: 'big', deco: P('M-26,-150 C-20,-128 24,-128 30,-150 C12,-142 -8,-142 -26,-150Z', ink(PALE, 2.6)) + blossom(-14, -112, 0.8) + blossom(20, -112, 0.8) + (o.sit || o.kneel ? '' : fringe(-50, 46, PALE)), ...o });
  const mom = (o = {}) => doll({ c: PALE, c2: MID, sc: TAN, w: 1.1, face: 'round', hair: 'plain', back: braids, blush: true, deco: line('M-18,-146 q20,22 38,0', 5, RED), low: o.sit || o.kneel ? '' : line('M-58,-22 Q0,-10 58,-22', 6, RED), ...o });
  const sis = (o = {}) => doll({ c: TAN, c2: PALE, sc: TAN, h: 0.66, big: 1.6, face: 'kid', hair: 'plain', back: longH, blush: true, ...o });
  // ── 손님 ── 잎이 겹겹인 옷, 꽃대 같은 머리 장식
  const lf = (x, y, l, r, c) => G(x, y, P(`M-11,0 C-17,${l * 0.4} -8,${l * 0.8} 0,${l} C8,${l * 0.8} 17,${l * 0.4} 11,0Z`, ink(c, 2.6)) + line(`M0,6 V${l * 0.75}`, 2, c === MID ? PALE : DK), 1, 1, r);
  // 옥수수 꽃대 술: 끝이 바깥으로 휘는 가는 깃 다섯 가닥
  const tassel = (x, y, s) => G(x, y, [[-2, 50], [2, 50], [-1, 60], [1, 60], [0, 66]].map(([q, l]) => { const e = q * 21, c = q * 7; return P(`M-3,0 C${c - 7},${-l * 0.5} ${e * 0.7 - 8},${-l * 0.95} ${e * 1.25},${-l + Math.abs(q) * 7} C${e * 0.8 + 7},${-l * 0.72} ${c + 8},${-l * 0.4} 3,0Z`, ink(PALE, 2.4)) + line([0.35, 0.55, 0.75].map((t) => { const px = c * t + e * t * t * 0.7, py = -l * t * 0.95; return `M${(px - 5).toFixed(1)},${(py - 4).toFixed(1)} L${px.toFixed(1)},${(py + 3).toFixed(1)} L${(px + 5).toFixed(1)},${(py - 4).toFixed(1)}`; }).join(' '), 1.8, MID); }).join(''), s);
  const plume = A(tassel(3, -21, 0.82), { r: [-4, 5], o: [3, -20] });
  const leafLow = [-46, -28, -10, 10, 28, 46].map((x, i) => lf(x * 0.8, -62, 56, -x * 0.34, i % 2 ? TAN : MID)).join('') + [-34, -17, 0, 17, 34].map((x, i) => lf(x * 0.62, -94, 58, -x * 0.36, i % 2 ? MID : PALE)).join('');
  const leafTop = [-20, -7, 7, 20].map((x, i) => lf(x, -148, 44, -x * 0.7, i % 2 ? TAN : MID)).join('') + line('M-20,-98 H22', 7, RED);
  const yHair = P('M-23,-4 C-32,16 -30,36 -22,44 L-14,20 H18 L30,44 C38,34 38,14 31,-4Z', `fill="${K}"`);
  const guest = (o = {}) => doll({ c: PALE, c2: TAN, sc: TAN, w: 0.95, h: 1.16, flare: 0.8, big: 1.5, face: 'slim', hair: 'plain', back: yHair, brow: 'up', hat: plume, low: o.kneel || o.sit ? [-40, -20, 0, 20, 40].map((x, i) => lf(x, -54, 50, -x * 0.4, i % 2 ? TAN : MID)).join('') : leafLow, deco: leafTop, ...o });
  // ── 옥수수 ──
  const cob = (x, y, s = 1, r = 0, open = 1) => G(x, y, line('M-8,-84 q-10,-22 -24,-26 M0,-88 q0,-22 -4,-34 M8,-84 q12,-18 26,-20', 5, RED) + P('M0,-92 C22,-84 28,-40 20,0 H-20 C-28,-40 -22,-84 0,-92Z', ink(L, 4)) + Array.from({ length: 6 }, (_, j) => [-14, -5, 5, 14].map((q) => `<ellipse cx="${(q * (1 - Math.max(0, j - 3) * 0.16)).toFixed(1)}" cy="${-8 - j * 13}" rx="4.6" ry="5.8" ${ink(TAN, 1.6)}/>`).join('')).join('') + (open ? P('M0,16 C-34,8 -46,-30 -36,-64 C-26,-40 -18,-22 0,-6Z', ink(MID, 4)) + P('M0,16 C34,8 46,-30 36,-64 C26,-40 18,-22 0,-6Z', ink(MID, 4)) : ''), s, 1, r);
  const leafC = (y, f, l = 120, c = MID) => `<g transform="translate(0,${y}) scale(${f},1)">${P(`M0,6 C${l * 0.3},-${l * 0.5} ${l * 0.8},-${l * 0.46} ${l},${l * 0.14} C${l * 0.74},-${l * 0.2} ${l * 0.36},-${l * 0.16} 0,18Z`, ink(c, 4))}</g>`;
  const corn = (x, y, s = 1, ears = true) => G(x, y, line('M0,0 V-360', 15) + line('M0,0 V-360', 8, TAN) + leafC(-50, 1, 120) + leafC(-90, -1, 126, TAN) + leafC(-160, 1, 130, TAN) + leafC(-200, -1, 126) + leafC(-270, 1, 100) + leafC(-296, -1, 96, TAN) + tassel(0, -350, 1.15) + (ears ? cob(24, -150, 0.8, 22) + cob(-22, -210, 0.7, -22) : ''), s);
  const sprout = (x, y, s = 1) => G(x, y, line('M0,0 V-34', 8) + P('M0,-26 C-10,-54 -34,-64 -44,-62 C-40,-44 -22,-26 0,-20Z M0,-30 C6,-62 26,-78 38,-78 C36,-54 20,-32 0,-24Z', ink(TAN, 3.6)), s);
  const mound = (x, y, s = 1) => G(x, y, P('M-190,10 C-150,-50 -60,-74 0,-74 C70,-74 150,-46 190,10Z', ink(DK, 5)) + line('M-90,-26 q14,-10 28,0 M10,-46 q14,-10 28,0 M70,-16 q14,-10 28,0 M-30,-10 q14,-10 28,0', 4, TAN), s);
  // ── 호숫가 ── 자작나무 껍질 집
  const lodge = (x, y, s, o = 1) => G(x, y, `<g opacity="${o}">${P('M-150,0 C-156,-130 -70,-176 0,-176 C70,-176 156,-130 150,0Z', ink(PALE, 5))}${line('M-146,-60 C-90,-46 90,-46 146,-60 M-122,-116 C-70,-102 70,-102 122,-116 M-76,-52 V0 M76,-52 V0 M-40,-106 V-52 M44,-106 V-52 M-84,-110 V-54 M88,-110 V-54', 4, MID)}${line('M-116,-34 h16 M96,-26 h18 M-14,-136 h18 M-62,-82 h14 M56,-84 h14 M20,-70 h12 M-110,-88 h12', 4)}${P('M-34,0 V-64 Q0,-92 34,-64 V0Z', ink(K, 4))}${P('M-22,-172 h44 l-6,12 h-32Z', ink(K, 3))}</g>`, s);
  const birch = (x, y, s, o = 1, leaf = true) => G(x, y, `<g opacity="${o}">${P('M-15,0 L-10,-420 H8 L15,0Z', ink(L, 4))}${line('M-12,-60 h12 M2,-120 h10 M-11,-180 h12 M0,-240 h10 M-9,-300 h10 M0,-350 h7 M8,-200 L50,-270 M-8,-270 L-46,-330', 5)}${leaf ? blob([[-50, -350, 40], [50, -300, 38], [0, -430, 54], [-36, -400, 40], [44, -390, 44]], TAN, 2.4) : ''}</g>`, s);
  const lake = (y) => P(`M-40,${y} C200,${y - 6} 500,${y + 6} 800,${y} C960,${y - 4} 1100,${y + 4} 1240,${y} V715 H-40Z`, ink(L, 5)) + line(`M200,${y + 26} q24,-12 48,0 M620,${y + 20} q24,-12 48,0 M960,${y + 34} q24,-12 48,0`, 4, MID);
  const hut = (x, y, s) => G(x, y, P('M-130,0 C-134,-110 -60,-150 0,-150 C60,-150 134,-110 130,0Z', ink(TAN, 5)) + line('M-108,-60 C-60,-50 60,-50 108,-60 M-74,-116 C-40,-106 40,-106 74,-116 M-60,0 C-60,-60 -30,-120 0,-150 M60,0 C60,-60 30,-120 0,-150', 5, DK) + P('M-40,0 V-70 Q0,-104 40,-70 V0Z', ink(K, 4)), s);
  const inL = `${P('M-40,-20 H1240 V715 H-40Z', `fill="${MID}"`)}${P('M60,640 C40,220 300,40 600,40 C900,40 1160,220 1140,640Z', ink(PALE, 7))}${line('M80,440 C300,470 900,470 1120,440 M170,250 C400,284 800,284 1030,250 M340,620 C330,340 420,130 540,46 M860,620 C870,340 780,130 660,46', 6, TAN)}`;
  const flame = (x, y, s = 1) => G(x, y, A(P('M0,0 C-34,-6 -40,-44 -20,-70 C-18,-56 -12,-52 -8,-50 C-14,-86 2,-112 18,-126 C14,-100 22,-90 30,-74 C34,-80 34,-86 34,-92 C52,-62 46,-6 0,0Z', ink(RED, 4)) + P('M2,-4 C-14,-8 -16,-30 -4,-44 C0,-34 8,-38 10,-58 C24,-40 22,-8 2,-4Z', `fill="${L}"`), { s: [1, 1.1], o: [0, 0] }), s);
  const fire = (x, y, s = 1) => G(x, y, line('M-62,-4 L52,-26 M62,-4 L-52,-26', 20) + line('M-62,-4 L52,-26 M62,-4 L-52,-26', 12, MID) + flame(0, -14, 1), s);
  const grassT = (x, y, s) => G(x, y, line('M0,0 Q-8,-24 -22,-34 M0,0 V-42 M0,0 Q10,-24 24,-32', 6, MID), s);
  const wrestle = (x, y, s, a = {}, b = {}, move = true) => { const g = G(x - 74 * s, y, boy({ lean: 14, arm: [92, -146], arm2: [60, -108], eyes: 'tight', mouth: 'flat', ...a }), s) + G(x + 76 * s, y, guest({ lean: 12, arm: [88, -134], arm2: [70, -100], mood: 'smile', ...b }), s, -1); return move ? A(g, { r: [-3, 3], o: [x, y] }) : g; };
  return [
    // 큰 호수와 오지브웨 사람들
    S([0, 1], [0, 1], 'day', [0.55, 0.35],
      () => `${P('M-40,400 C120,350 260,370 420,392 C640,340 900,350 1240,396 V430 H-40Z', ink(MID, 4))}${lake(410)}${G(620, 480, P('M-150,-26 C-160,-60 -140,-70 -128,-58 C-110,-34 110,-34 128,-58 C140,-70 160,-60 150,-26 C120,14 -120,14 -150,-26Z', ink(PALE, 5)) + line('M-104,-16 h26 M-30,-8 h26 M50,-10 h26', 4), 0.8)}${P('M-40,540 C200,510 420,560 640,570 C860,560 1040,520 1240,540 V715 H-40Z', ink(TAN, 5))}${lodge(270, 600, 0.85)}${lodge(960, 600, 1)}${lodge(700, 590, 0.55)}${birch(90, 630, 0.95)}${birch(1140, 640, 1.05)}${G(480, 640, mom({ mood: 'happy', walk: true }), 0.7)}`,
      () => `${inL}${floor(630, TAN)}${G(330, 650, doll({ skirt: false, btn: false, sit: true, c: MID, c2: DK, sc: TAN, old: true, face: 'round', hair: 'plain', back: longH, w: 1.1, mood: 'happy', mouth: 'open', arm: [76, -170], arm2: [-44, -100] }), 1.6)}${G(720, 650, sis({ sit: true, mood: 'surprise', eyes: 'big', hd: -8 }), 1.35, -1)}${G(880, 650, sis({ sit: true, c: PALE, c2: TAN, mood: 'happy', hd: -8 }), 1.35, -1)}${G(1020, 650, mom({ sit: true, mood: 'happy' }), 1.25, -1)}${fire(560, 650, 0.9)}`),
    // 마음 깊은 운지
    S([2, 3], [2, 2], 'day', [0.5, 0.4],
      () => `${dot(600, 340, 320, L, 'opacity=".5"')}${birch(130, 660, 1.2, 0.45)}${birch(1070, 660, 1.1, 0.45)}${floor(640, TAN)}${G(580, 830, boy({ mood: 'smile', eyes: 'dot', arm: [92, -146], arm2: [-14, -112], hd: 6 }), 2.8)}${G(850, 396, P('M-30,0 C-34,-26 -10,-36 6,-34 C10,-54 40,-54 42,-34 L58,-30 L42,-24 C40,0 10,8 -10,4 L-58,16 L-34,-6Z', ink(TAN, 4)) + dot(28, -38, 4, K) + line('M-2,6 v14 M10,4 v14', 4), 1.2)}`,
      () => `${inL}${floor(620, TAN)}${G(260, 660, dad({ sit: true, mood: 'happy', arm: [66, -100], arm2: [40, -90] }), 1.4)}${G(480, 660, sis({ sit: true, mood: 'happy', eyes: 'big' }), 1.35)}${G(960, 660, mom({ sit: true, mood: 'happy', arm: [70, -100], arm2: [40, -90] }), 1.4, -1)}${G(760, 664, boy({ sit: true, mood: 'happy', arm: [40, -96], arm2: [20, -96] }), 1.35, -1)}${G(608, 620, P('M-70,-34 H70 C64,6 40,16 0,16 C-40,16 -64,6 -70,-34Z', ink(MID, 5)) + `<ellipse cx="0" cy="-34" rx="70" ry="13" ${ink(L, 4)}/>` + dot(-8, -36, 7, DK) + dot(12, -33, 6, DK), 0.9)}${line('M590,560 q-10,-14 0,-26 q10,-14 0,-26 M624,560 q-10,-14 0,-26', 5, MID)}`),
    // 금식할 나이, 봄 숲의 작은 오두막
    S([4, 5], [3, 4], 'day', [0.5, 0.4],
      () => `${lodge(1040, 570, 0.9, 0.6)}${floor(620, TAN)}${G(400, 720, dad({ mood: 'smile', mouth: 'open', hd: 8, lean: 6, arm: [104, -120], arm2: [-52, -96] }), 2)}${G(740, 700, boy({ mood: 'smile', eyes: 'dot', hd: -10 }), 1.75, -1)}${N('아버지', 405, 130)}`,
      () => `${[90, 260, 960, 1120].map((x, i) => birch(x, 600 + (i % 2) * 20, 1.15, 1, true)).join('')}${floor(610, TAN)}${hut(560, 630, 1.25)}${G(300, 650, dad({ mood: 'smile', lean: 8, arm: [92, -150], arm2: [-50, -96], hold: line('M-60,30 L30,-20', 9) }), 1.2)}${G(840, 650, boy({ mood: 'smile', eyes: 'dot' }), 1.15, -1)}${[[180, 660], [440, 680], [720, 676], [1000, 664]].map(([x, y]) => blossom(x, y, 1.6)).join('')}`),
    // 더 좋은 길이 없을까요
    S([6, 7], [5, 6], 'dusk', [0.55, 0.4],
      () => `${birch(80, 640, 1.2, 0.6)}${floor(630, TAN)}${G(400, 690, boy({ sit: true, mood: 'sad', mouth: 'open', brow: 'sad', hd: 4, arm: [34, -118], arm2: [-30, -80] }), 2)}${st.thought(`${P('M600,60 H1130 V480 H600Z', `fill="${L}"`)}${floor(400, TAN)}${G(760, 410, mom({ sit: true, mood: 'sad', hd: 10 }), 0.95)}${G(870, 410, sis({ sit: true, mood: 'sad', hd: 8, arm: [6, -80], arm2: [-6, -80] }), 0.95)}${G(980, 410, dad({ sit: true, mood: 'sad', hd: 8 }), 0.85, -1)}${G(870, 440, P('M-50,-24 H50 C46,4 28,12 0,12 C-28,12 -46,4 -50,-24Z', ink(MID, 5)) + `<ellipse cx="0" cy="-24" rx="50" ry="9" ${ink(L, 4)}/>`, 0.8)}`, { x: 870, y: 280, r: 230, ry: 190, from: [500, 280] })}${N('운지', 400, 220)}`,
      () => `${st.sunRays(980, 120, 54, 9)}${birch(100, 660, 1.3)}${birch(1110, 680, 1)}${floor(620, TAN)}${hut(260, 630, 1)}${G(620, 680, boy({ kneel: true, mood: 'smile', eyes: 'shut', mouth: 'open', hd: -12, arm: [70, -196], arm2: [-66, -196] }), 2)}${N('운지', 610, 190)}`),
    // 하늘에서 내려온 젊은이
    S([8, 9], [7, 8], 'day', [0.6, 0.3],
      () => `${P('M560,-40 H860 L980,640 H440Z', `fill="${L}" opacity=".75"`)}${rays(710, 60, 200, 7, 20, 160, 60, TAN, 7)}${birch(110, 640, 1.1)}${birch(1100, 640, 1.1)}${floor(620, TAN)}${hut(270, 630, 0.85)}${G(420, 650, boy({ kneel: true, mood: 'surprise', eyes: 'big', hd: -16, arm: [40, -170] }), 1.05)}${A(G(710, 450, guest({ mood: 'happy', arm: [70, -150], arm2: [-70, -150] }), 1.25), { t: [[0, -14], [0, 14]] })}`,
      () => `${dot(600, 360, 380, L, 'opacity=".6"')}${G(600, 770, guest({ mood: 'smile', eyes: 'dot', arm: [64, -84], arm2: [-64, -84] }), 2.2)}${rays(600, 350, 400, 12, -200, 20, 40, TAN, 8)}`),
    // 일어나서 나와 씨름을 하자
    S([10, 11, 12], [9, 10, 11], 'day', [0.5, 0.4],
      () => `${birch(80, 640, 1, 0.5)}${floor(620, TAN)}${G(700, 720, guest({ mood: 'smile', mouth: 'open', hd: 4, arm: [104, -130], arm2: [-50, -110] }), 1.95, -1)}${G(290, 680, boy({ sit: true, mood: 'surprise', eyes: 'dot', hd: -12 }), 1.55)}${N('손님', 690, 80)}`,
      () => `${dot(600, 380, 330, L, 'opacity=".5"')}${floor(640, TAN)}${G(600, 720, boy({ brow: 'angry', eyes: 'dot', mouth: 'flat', arm: [52, -160], arm2: [-52, -160], sweat: true }), 2.3)}${rays(600, 360, 290, 8, -200, 20, 44)}`,
      () => `${st.sunset(600, 560, 150)}${birch(90, 620, 1.05)}${birch(1120, 620, 1.05)}${floor(590, DK)}${wrestle(600, 610, 1.55)}${line('M380,610 q-30,-10 -50,4 M830,610 q30,-10 50,4', 7, TAN)}`),
    // 내일 또 오겠다. 날마다 찾아온 손님
    S([13, 14, 15], [], 'dusk', [0.5, 0.35],
      () => `${birch(80, 640, 1.05, 0.7)}${floor(630, DK)}${P('M640,-40 H920 L980,640 H560Z', `fill="${L}" opacity=".45"`)}${G(290, 680, boy({ sit: true, mood: 'sad', mouth: 'oh', sweat: true, hd: -8 }), 1.4)}${A(G(780, 560, guest({ mood: 'smile', mouth: 'open', arm: [60, -196], arm2: [-54, -96] }), 1.65, -1), { t: [[0, 0], [0, -20]] })}${N('손님', 790, 40)}`,
      () => `${[[210, 0], [600, 1], [990, 2]].map(([x, i]) => `${P(`M${x - 176},90 H${x + 176} V560 H${x - 176}Z`, ink([PALE, TAN, PALE][i], 6))}${dot(x + [-90, 0, 90][i], 180, 34, L, `stroke="${K}" stroke-width="4"`)}${P(`M${x - 173},500 H${x + 173} V557 H${x - 173}Z`, `fill="${DK}"`)}${wrestle(x, 508, 0.9, { lean: [20, 14, 4][i] }, { lean: [4, 12, 18][i] }, i === 1)}`).join('')}`,
      () => `${dot(600, 380, 330, L, 'opacity=".45"')}${floor(650, DK)}${G(570, 800, boy({ mood: 'smile', eyes: 'shut', mouth: 'flat', brow: 'thick', cheek: true, face: 'long', arm: [2, -118], arm2: [-54, -84], w: 0.8 }), 2.6)}`),
    // 내일이면 네가 이길 것이다
    S([16, 17], [12, 13], 'day', [0.5, 0.4],
      () => `${birch(1100, 660, 1.1, 0.5)}${floor(630, TAN)}${G(420, 740, guest({ mood: 'happy', mouth: 'open', arm: [100, -130], arm2: [-52, -100] }), 2, 1)}${G(800, 700, boy({ mood: 'smile', eyes: 'big', sweat: true, hd: -10 }), 1.6, -1)}${N('손님', 420, 70)}`,
      () => `${floor(650, TAN)}${G(300, 720, guest({ mood: 'smile', mouth: 'open', hd: 6, arm: [76, -140], arm2: [-48, -100] }), 1.8)}${st.thought(`${P('M600,40 H1160 V520 H600Z', `fill="${L}"`)}${floor(400, TAN)}${mound(870, 420, 0.85)}${G(740, 440, boy({ kneel: true, mood: 'smile', eyes: 'dot', hd: 8, arm: [64, -80] }), 0.95)}${grassT(960, 416, 1.2)}${grassT(1010, 424, 1)}`, { x: 870, y: 290, r: 250, ry: 210, from: [410, 270] })}${N('손님', 300, 100)}`),
    // 이긴 운지, 부드러운 흙
    S([18, 19], [14, 14], 'day', [0.5, 0.4],
      () => `${st.sunRays(980, 110, 46, 9)}${birch(90, 640, 1.05)}${floor(610, TAN)}${G(470, 660, boy({ mood: 'laugh', arm: [56, -210], arm2: [-56, -210] }), 1.75)}${G(830, 660, guest({ sit: true, mood: 'happy', hd: -8, arm: [60, -84], arm2: [-56, -60] }), 1.5, -1)}${line('M330,330 l-28,-18 M620,330 l28,-18 M470,190 v-30', 8)}`,
      () => `${birch(1110, 650, 1.05, 0.7)}${floor(610, TAN)}${mound(780, 640, 1.5)}${G(1010, 600, [-40, -14, 14, 40].map((x, i) => lf(x * 0.7, -30, 62, -x * 1.1 + 180, i % 2 ? TAN : MID)).join('') + line('M-30,-30 H30', 9, RED), 1.9)}${G(370, 690, boy({ kneel: true, mood: 'smile', mouth: 'open', hd: 8, lean: 10, arm: [96, -104], arm2: [70, -90] }), 1.85)}${N('운지', 390, 230)}`),
    // 봄비와 싹, 여름 내내 돌본 밭
    S([20, 21], [15, 16], 'late', [0.5, 0.45],
      () => `${blob([[160, 60, 70], [270, 40, 80], [400, 56, 70], [760, 50, 74], [890, 36, 84], [1020, 58, 70]], MID, 2.6)}${A(line(Array.from({ length: 26 }, (_, i) => `M${(i * 97 + 30) % 1200},${150 + ((i * 61) % 300)} l-8,34`).join(' '), 5, L), { t: [[0, 0], [-6, 22]] })}${floor(600, TAN)}${mound(690, 640, 1.8)}${[[480, 575, 1], [590, 535, 1.3], [700, 515, 1.5], [810, 540, 1.3], [910, 580, 1]].map((a) => sprout(...a)).join('')}${G(230, 690, boy({ kneel: true, mood: 'happy', hd: 6, arm: [70, -120] }), 1.45)}`,
      () => `${dot(990, 130, 62, L, `stroke="${K}" stroke-width="5"`)}${rays(990, 130, 80, 12, 0, 330, 26, K, 6)}${floor(590, TAN)}${[[640, 620], [800, 640], [960, 620], [1110, 640]].map(([x, y]) => mound(x, y, 0.42) + corn(x, y - 26, 0.52, false)).join('')}${G(330, 700, boy({ kneel: true, mood: 'smile', eyes: 'dot', sweat: true, lean: 14, hd: 8, arm: [96, -84], arm2: [70, -80], hold: grassT(6, 6, 1) }), 1.8)}${grassT(150, 660, 1.4)}${G(110, 690, grassT(0, 0, 1.2) + grassT(20, 6, 1.1), 1)}`),
    // 아버지, 이리 와 보세요! 키 큰 풀
    S([22, 23, 24, 25], [17, 17, 18, 19], 'day', [0.5, 0.4],
      () => `${lodge(960, 570, 1, 0.8)}${floor(610, TAN)}${G(420, 680, boy({ mood: 'laugh', walk: true, lean: 8, arm: [70, -196], arm2: [-66, -170] }), 1.85)}${G(870, 640, dad({ mood: 'surprise', arm: [44, -100] }), 1.05, -1)}${rays(560, 250, 30, 3, -40, 30, 30)}${N('운지', 430, 200)}`,
      () => `${floor(620, TAN)}${dot(640, 330, 330, L, 'opacity=".5"')}${[[470, 0.98], [640, 1.22], [820, 1.05], [980, 0.9]].map(([x, s]) => corn(x, 660, s)).join('')}${G(260, 660, boy({ mood: 'happy', arm: [80, -190] }), 1.15)}${G(120, 664, dad({ mood: 'surprise', eyes: 'big', hd: -10 }), 1.05)}${N('운지', 262, 350)}`,
      () => `${corn(1070, 700, 1.5)}${corn(110, 720, 1.4)}${floor(660, TAN)}${G(520, 790, dad({ mood: 'surprise', eyes: 'big', mouth: 'open', arm: [92, -150], arm2: [76, -110] }), 2.2)}${cob(740, 470, 1.9, 8)}${N('아버지', 520, 80)}`,
      () => `${dot(600, 350, 340, L, 'opacity=".5"')}${corn(150, 700, 1.35)}${corn(1050, 700, 1.35)}${floor(660, TAN)}${G(590, 830, boy({ mood: 'laugh', arm: [30, -92], arm2: [-26, -92] }), 2.75)}${cob(600, 650, 1.55, 6)}${G(684, 582, G(-18, 0, fist(0, 0, 24, 7).replaceAll(L, SKIN)), 1)}${N('운지', 585, 80)}`),
    // 고마움을 나누는 저녁
    S([26, 27], [20, 21], 'dusk', [0.5, 0.55],
      () => `${lodge(180, 560, 0.85, 0.7)}${corn(1010, 590, 0.9)}${corn(1110, 600, 1)}${floor(590, DK)}${dot(600, 520, 230, L, 'opacity=".5"')}${G(240, 660, dad({ sit: true, mood: 'happy', eyes: 'shut', arm: [30, -112], arm2: [10, -112] }), 1.3)}${G(430, 650, boy({ sit: true, mood: 'laugh', arm: [36, -130], arm2: [20, -124], hold: cob(0, 24, 0.62, 80, 0) }), 1.25)}${G(800, 650, sis({ sit: true, mood: 'happy', arm: [34, -120], arm2: [16, -116], hold: cob(0, 24, 0.7, 80, 0) }), 1.3, -1)}${G(960, 660, mom({ sit: true, mood: 'happy', arm: [40, -120] }), 1.3, -1)}${fire(610, 650, 1.1)}${G(610, 540, line('M-110,8 H110', 8) + cob(-30, 24, 0.62, 86, 0) + cob(40, 24, 0.62, 86, 0), 1)}`,
      () => `${dot(860, 330, 300, L, 'opacity=".55"')}${floor(620, DK)}${corn(560, 650, 0.95)}${corn(1130, 650, 1)}${corn(860, 660, 1.4)}<g opacity=".5">${G(700, 640, guest({ mood: 'happy', arm: [60, -170], arm2: [-54, -96] }), 1.5, -1)}</g>${G(290, 660, boy({ mood: 'happy', hd: -8, arm: [70, -190] }), 1.55)}`),
  ];
};
