// 형설지공(중국 옛 책 진서·몽구, 진나라). ko·en: 단계마다 시작하는 본문 줄 번호
// 차윤 — 작고 둥글둥글, 동그란 볼에 주근깨, 정수리에서 삐죽 솟은 상투와 붉은 끈, 팔꿈치를 기운 옷, 반딧불 주머니    집은 여름 들판의 이엉집
// 손강 — 길쭉하고 껑충, 긴 얼굴에 일자 눈썹, 뒤로 늘어뜨린 두건, 솜 누빈 두꺼운 옷과 목도리    집은 산골 귀틀집, 눈과 달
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
  const glow = (x, y, r, o = 0.5) => dot(x, y, r, L, `opacity="${o}"`);
  const blob = (l, c, sw = 2.6) => l.map(([x, y, r]) => dot(x, y, r, c, `stroke="${K}" stroke-width="${sw * 2}"`)).join('') + l.map(([x, y, r]) => dot(x, y, r, c)).join('');
  const SC = (ko, en, sky, light, ...f) => ({ ko, en, sky, light, draw: () => f[at.step]() }); // 장면 하나: 단계마다 그림 하나
  const collar = (c = L) => P('M-14,-153 L8,-112 L0,-106 L-20,-146Z M18,-153 L-6,-104 L2,-98 L24,-146Z', ink(c, 2.4)); // 엇갈린 깃
  const hem = (c = K, w = 1) => line(`M${-20 * w},-94 L${-37 * w},-9 H${38 * w} M${4 * w},-94 L${13 * w},-9`, 7, c); // 긴 옷 가장자리
  const bun = (c = K, r = RED) => (c === K ? P('M-9,-30 C-16,-54 22,-54 15,-30Z', `fill="${K}"`) : oval(3, -39, 11, 10, c, 2.4)) + line('M-6,-30 H12', 5, r); // 상투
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
  const topk = P('M-3,-29 C-12,-40 0,-52 -6,-66 C10,-60 22,-44 13,-29Z', ink(K, 1.6)) + line('M-4,-31 H14', 6, RED) + line('M14,-31 q14,0 16,12', 4, RED);
  const cha = (o = {}) => doll({ w: 1.2, h: 0.9, c: MID, c2: MID, face: 'round', freckle: true, blush: true, bro: 'up', hair: 'plain', hat: topk, deco: collar(L) + line('M-22,-100 H24', 8, L) + P('M-28,-128 l14,-4 l3,16 l-14,4Z', ink(TAN, 2.4)), low: o.sit || o.kneel ? '' : P('M8,-52 h18 v20 h-18Z', ink(TAN, 2.4)) + line('M10,-46 h-5 M10,-38 h-5 M26,-46 h5 M26,-38 h5', 2.4, L), ...o });
  const hood = P('M-23,2 C-32,-26 -14,-40 6,-39 C26,-38 34,-22 28,-6 C18,-16 0,-20 -14,-12Z', ink(K, 1.6)) + P('M-22,-10 L-46,22 L-34,30 L-16,4Z', ink(K, 1.6)) + line('M-18,-14 C-4,-24 16,-22 28,-10', 4.4, TAN);
  const son = (o = {}) => { const { coat = false, ...f } = o; return doll({ w: coat ? 1.3 : 0.96, h: 1.14, c: L, c2: L, face: 'egg', brow: ['sad', 'surprise'].includes(o.mood) ? undefined : 'M-8,-10 h11 M10,-10 h11', hair: 'plain', hat: hood, deco: (coat ? line('M-26,-134 L4,-104 M-26,-116 L-6,-98 M30,-134 L2,-104 M30,-116 L14,-98', 2.6, MID) + P('M-22,-156 C-34,-150 -30,-136 -18,-136 H24 C36,-138 36,-150 26,-156Z', ink(TAN, 3)) : collar(TAN)) + line(`M${coat ? -23 : -18},-101 H${coat ? 25 : 20}`, 9, TAN), low: o.sit || o.kneel ? '' : coat ? line('M-28,-70 L30,-40 M-34,-40 L20,-10 M30,-70 L-30,-40 M38,-40 L-20,-10', 2.6, MID) : hem(TAN, 0.96), ...f }); };
  // 펼친 두루마리(글자 대신 짧은 줄)
  const scroll = (w = 120, h = 60) => P(`M${-w / 2},${-h / 2} H${w / 2} V${h / 2} H${-w / 2}Z`, ink(L, 4)) + Array.from({ length: Math.floor(w / 18) - 1 }, (_, i) => line(`M${-w / 2 + 18 + i * 18},${-h / 2 + 11} v${h * 0.28 + ((i * 7) % 9)} M${-w / 2 + 18 + i * 18},${h * 0.1} v${h * 0.2 + ((i * 5) % 8)}`, 3, MID)).join('') + [-1, 1].map((q) => P(`M${(q * w) / 2 - 6},${-h / 2 - 9} h12 v${h + 18} h-12Z`, ink(TAN, 3))).join('');
  const desk = P('M-110,-50 H110 V-34 H-110Z', ink(TAN, 5)) + line('M-90,-32 V0 M90,-32 V0', 12);
  // 반딧불이: 밝은 꽁무니
  const fly = (x, y, s = 1, i = 0) => A(G(x, y, dot(0, 0, 26, L, 'opacity=".28"') + dot(0, 0, 13, L, 'opacity=".75"') + oval(4, -8, 6, 9, K, 1) + line('M0,-14 l-12,-8 M8,-14 l12,-8', 3) + dot(0, 2, 6, L), s), { t: i % 2 ? [[0, 0], [10, -14]] : [[8, -10], [0, 0]] });
  const flies = (l) => l.map(([x, y, s], i) => fly(x, y, s || 1, i)).join('');
  // 반딧불 주머니: 매듭이 원점, 아래로 늘어짐
  const bag = (s = 1) => G(0, 0, dot(0, 62, 130, L, 'opacity=".25"') + dot(0, 62, 88, L, 'opacity=".45"') + P('M-14,6 C-60,30 -66,120 0,126 C66,120 60,30 14,6Z', ink(L, 5)) + P('M-14,6 L-24,-20 H24 L14,6Z', ink(L, 4)) + line('M-16,6 H16', 7, RED) + [[-24, 56], [10, 44], [28, 78], [-8, 86], [-34, 90], [12, 106], [-4, 64]].map(([x, y]) => dot(x, y, 9, TAN, 'opacity=".5"') + oval(x, y - 3, 4, 6, K, 1)).join(''), s);
  const hut = (x, y, s, lit = 0) => G(x, y, P('M-130,0 L-120,-104 H120 L130,0Z', ink(MID, 5)) + P('M-176,-84 C-144,-140 -110,-180 -70,-194 H70 C110,-180 144,-140 176,-84 C110,-98 -110,-98 -176,-84Z', ink(TAN, 5)) + line('M-120,-110 L-84,-172 M-60,-108 L-40,-184 M0,-106 V-188 M60,-108 L40,-184 M120,-110 L84,-172', 4, MID) + P('M-36,0 V-74 H20 V0Z', ink(K, 3)) + P('M50,-38 V-80 H98 V-38Z', ink(lit ? L : K, 4)) + (lit ? line('M66,-80 V-38 M82,-80 V-38', 3) : ''), s);
  const log = (x, y, s, open = 0) => G(x, y, `${[0, 1, 2, 3].map((i) => P(`M-136,${-28 * i} h272 v-28 h-272Z`, ink(MID, 4)) + oval(-136, -28 * i - 14, 12, 14, TAN, 3) + oval(136, -28 * i - 14, 12, 14, TAN, 3)).join('')}${P('M-44,0 V-96 H22 V0Z', ink(open ? L : K, 4))}${P('M-190,-104 L-90,-196 H90 L190,-104 C150,-118 120,-96 90,-112 C50,-98 10,-122 -30,-106 C-80,-94 -140,-122 -190,-104Z', ink(L, 5))}`, s);
  const snow = (y = 540) => P(`M-40,${y} C200,${y - 50} 420,${y + 20} 640,${y - 20} C860,${y - 50} 1060,${y + 10} 1240,${y - 30} V715 H-40Z`, ink(L, 5));
  const moon = (x, y, r) => dot(x, y, r * 1.8, L, 'opacity=".25"') + dot(x, y, r * 1.35, L, 'opacity=".35"') + dot(x, y, r);
  const reeds = (n, y, s, x0 = 0) => Array.from({ length: n }, (_, i) => G(x0 + ((1200 - x0) * (i + 0.5)) / n, y, A(line('M-12,0 q-6,-60 -30,-90 M0,0 V-120 M10,0 q6,-60 34,-84', 8), { r: [-3, 4], o: [0, 0] }), s * (0.85 + (i % 3) * 0.15))).join('');
  const dark = (o = 0.5) => P('M-40,-40 H1240 V715 H-40Z', `fill="${MID}" opacity="${o}"`);
  const lamp = (x, y, s) => G(x, y, line('M0,0 V-110 M-40,0 H40', 11) + P('M-46,-126 C-40,-98 40,-98 46,-126Z', ink(TAN, 5)) + line('M20,-124 q10,-6 16,-18', 5), s);
  const flake = (n) => Array.from({ length: n }, (_, i) => dot((i * 173) % 1200, 60 + ((i * 97) % 430), 5 + (i % 3) * 2)).join('');
  const officer = (g, o) => g({ kneel: false, c: K, c2: K, wide: true, coat: false, hat: P('M-20,-18 V-44 H24 V-18 C12,-26 -8,-26 -20,-18Z', ink(K, 2)) + P('M-20,-34 L-8,-58 H12 L24,-34Z', ink(K, 2)) + line('M-18,-26 C-4,-32 12,-32 24,-26', 3, L), deco: collar(L) + line('M-22,-101 H24', 9, RED), low: hem(TAN), ...o });
  return [
    SC([0, 1], [0, 1], 'day', [0.5, 0.35],
      () => `${st.mtRidge({ op: 0.25, y: 470 })}${earth(590)}${G(980, 590, st.treeWillow({}), 0.95)}${hut(740, 596, 1.15)}${W('차윤', 400, 640, cha({ mood: 'happy', arm: [44, -96], hold: G(0, 0, line('M-34,0 H34', 13, L) + line('M-34,0 H34', 4)) }), 1.3)}`,
      () => `${glow(600, 340, 330)}${G(600, 800, cha({ mood: 'smile', eyes: 'happy', arm: [56, -96], arm2: [-56, -96] }), 2.5)}${G(600, 560, scroll(330, 130))}${fist(420, 566, 26, 6)}${fist(780, 566, 26, 6)}`),
    SC([2, 3], [2, 3], 'night', [0.5, 0.35],
      () => `${dark(0.4)}${floor(600, K)}${lamp(660, 600, 2.4)}${G(860, 600, P('M-40,0 C-60,-50 -30,-80 -22,-100 H22 C30,-80 60,-50 40,0Z', ink(MID, 5)), 1)}${G(360, 660, cha({ mood: 'sad', arm: [54, -120], hold: G(10, 10, P('M-22,-20 C-40,20 -20,44 6,44 C30,44 44,16 24,-20Z', ink(L, 4)) + P('M-14,-20 V-34 H16 V-20Z', ink(L, 3)), 1, 1, 125) }), 1.8)}${A(P('M486,500 q8,14 0,20 q-8,-6 0,-20Z', ink(L, 3)), { op: [1, 0.6] })}`,
      () => `${P('M-40,-40 H1240 V715 H-40Z', `fill="${K}" opacity=".72"`)}${P('M800,110 h230 v210 h-230Z', ink(MID, 9))}${line('M876,110 v210 M954,110 v210', 6)}${st.crescent(910, 200, 34, -20)}${W('차윤', 460, 850, cha({ mood: 'sad', eyes: 'big', mouth: 'sad', arm: [54, -110], arm2: [-40, -86] }), 2.4, 1, 250)}${G(610, 600, scroll(170, 90), 1, 1, -6)}`),
    SC([4, 5], [4, 5], 'night', [0.5, 0.4],
      () => `${st.mtRidge({ op: 0.4, y: 450 })}${P('M-40,520 C300,500 800,510 1240,520 V715 H-40Z', `fill="${K}"`)}${flies([[180, 420], [300, 300, 1.2], [420, 440, 0.8], [540, 230], [650, 380, 1.3], [760, 170], [830, 330, 0.8], [960, 250, 1.2], [1060, 400], [250, 160, 0.7], [470, 120, 0.8], [1110, 180, 0.7]])}${reeds(13, 640, 1.3)}`,
      () => `${W('차윤', 420, 850, cha({ mood: 'surprise', eyes: 'big', mouth: 'open', arm: [76, -180], arm2: [-60, -100] }), 2.45, 1, 250)}${flies([[640, 330, 2.2], [800, 220, 1.6], [910, 400, 1.5], [1020, 260, 1.3], [180, 230, 1.3], [760, 480, 1.1]])}`),
    SC([6, 7, 8], [6, 7, 8], 'night', [0.5, 0.4],
      () => `${st.mtRidge({ op: 0.4, y: 450 })}${earth(570)}${G(500, 640, cha({ walk: true, lean: 10, mood: 'happy', arm: [86, -176], arm2: [-54, -110], hold2: G(0, 6, bag(0.42)) }), 1.55)}${flies([[700, 330, 1.2], [800, 230], [880, 380, 1.2], [1000, 280], [960, 470], [260, 280], [160, 400, 1.2], [330, 180, 0.8], [1100, 420]])}${reeds(9, 690, 1.1)}`,
      () => `${dark(0.35)}${dot(600, 370, 300, L, 'opacity=".3"')}${G(600, 230, bag(2.5))}${line('M600,-20 V190', 7)}`,
      () => `${dark(0.35)}${dot(760, 420, 330, L, 'opacity=".35"')}${W('차윤', 430, 790, cha({ kneel: true, mood: 'happy', eyes: 'big', mouth: 'laugh', arm: [60, -84], arm2: [-50, -90] }), 2.6, 1, 190)}${G(800, 660, desk, 1.7)}${G(790, 570, scroll(240, 90), 1.1)}${line('M850,-20 V190', 6)}${G(850, 210, bag(1.45))}`),
    SC([9], [8], 'night', [0.5, 0.45],
      () => `${st.milkyway({})}${P('M-40,580 H1240 V715 H-40Z', `fill="${K}"`)}${G(600, 600, P('M-300,0 V-220 H300 V0Z', ink(MID, 6)) + P('M-390,-190 C-320,-280 -240,-350 -160,-372 H160 C240,-350 320,-280 390,-190 C250,-216 -250,-216 -390,-190Z', ink(K, 4)) + line('M-250,-226 L-180,-350 M-120,-222 L-80,-362 M0,-220 V-366 M120,-222 L80,-362 M250,-226 L180,-350', 5, TAN) + P('M-170,-20 V-190 H170 V-20Z', ink(L, 8)))}${G(560, 572, cha({ kneel: true, mood: 'smile', eyes: 'big', arm: [50, -84] }), 0.8)}${G(660, 578, desk, 0.62)}${G(655, 544, scroll(110, 44), 0.8)}${G(690, 424, bag(0.5))}${flies([[120, 380, 0.8], [230, 470, 0.7], [1010, 420, 0.8], [1110, 330, 0.7]])}${N('차윤', 560, 330)}`),
    SC([10, 11], [9, 10], 'winter', [0.5, 0.35],
      () => `${st.mtSnowcap({ op: 0.4, y: 480 })}${P('M-40,560 C200,540 420,570 640,556 C860,540 1060,570 1240,550 V715 H-40Z', `fill="${MID}"`)}${log(800, 580, 1.15)}${G(400, 640, son({ mood: 'smile', arm: [44, -96], hold: G(0, 0, line('M-34,0 H34', 13, L) + line('M-34,0 H34', 4)) }), 1.25)}${G(1080, 580, st.treeBare({}), 0.8)}`,
      () => `${dark(0.6)}${floor(610, K)}${lamp(860, 620, 1.7)}${W('손강', 440, 850, son({ mood: 'sad', eyes: 'shut', mouth: 'open', hd: 8, arm: [50, -90], arm2: [-44, -90], hold: G(8, 0, scroll(90, 54)) }), 2.3, 1, 275)}`),
    SC([12, 13, 14], [11, 12, 13], 'night', [0.5, 0.4],
      () => `${P('M-40,-40 H1240 V715 H-40Z', `fill="${K}" opacity=".85"`)}${P('M380,60 H840 V640 H380Z', ink(L, 9))}${P('M390,70 H830 V430 H390Z', `fill="${MID}" opacity=".5"`)}${P('M386,430 C480,390 600,450 700,410 C770,390 810,420 834,410 V636 H386Z', ink(L, 4))}${[[450, 130], [560, 200], [690, 120], [770, 240], [480, 300], [640, 320], [750, 360]].map(([x, y]) => dot(x, y, 8)).join('')}${P('M840,60 L980,20 V690 L840,640Z', ink(TAN, 8))}${line('M880,60 V650 M930,40 V660', 4, MID)}${G(560, 690, son({ mood: 'surprise', arm: [86, -130], arm2: [-60, -110] }), 1.45)}`,
      () => `${moon(860, 170, 72)}${st.mtSnowcap({ op: 0.45, y: 450 })}${snow(480)}${log(290, 500, 0.95, 1)}${[[620, 1], [760, 0.7], [1080, 1.2]].map(([x, s]) => G(x, 500, line('M0,0 V-150', 12) + P('M-70,-50 L0,-190 L70,-50 C30,-66 -30,-66 -70,-50Z', ink(L, 5)) + P('M-54,-110 L0,-230 L54,-110 C24,-124 -24,-124 -54,-110Z', ink(L, 5)), s)).join('')}${line('M560,600 q60,-20 120,0 M860,570 q60,-20 120,0', 4, TAN)}`,
      () => `${moon(930, 150, 60)}${snow(560)}${W('손강', 460, 830, son({ mood: 'happy', eyes: 'big', mouth: 'open', arm: [82, -186], arm2: [-66, -170] }), 2.35, 1, 275)}`),
    SC([15, 16], [14, 15], 'night', [0.5, 0.4],
      () => `${moon(250, 150, 58)}${snow(500)}${G(700, 560, P('M-170,40 C-170,-60 -80,-150 20,-150 C130,-150 190,-60 200,40Z', ink(L, 6)))}${line('M620,480 q30,-20 60,-10 M760,470 q30,-10 50,8', 4, TAN)}${G(430, 650, son({ coat: true, kneel: true, mood: 'smile', eyes: 'big', arm: [60, -80], arm2: [-46, -84] }), 1.75)}${G(560, 520, scroll(180, 80), 1, 1, -8)}`,
      () => `${dark(0.2)}${W('손강', 600, 850, son({ coat: true, mood: 'happy', blush: true, clasp: true, eyes: 'happy', mouth: 'oh' }), 2.6, 1, 275)}${A(blob([[752, 400, 16], [790, 380, 22], [836, 352, 28]], L, 2.4), { t: [[0, 0], [14, -10]] })}${flake(18)}`),
    SC([17], [15], 'night', [0.5, 0.45],
      () => `${moon(600, 190, 96)}${st.mtSnowcap({ op: 0.45, y: 430 })}${snow(480)}${log(1010, 510, 0.7)}${G(600, 600, P('M-90,10 C-60,-30 60,-40 100,10Z', `fill="${TAN}" opacity=".5"`))}${G(580, 606, son({ coat: true, kneel: true, mood: 'smile', eyes: 'dot', arm: [54, -84] }), 0.95)}${G(652, 540, scroll(120, 50), 0.8, 1, -8)}${[0, 1, 2, 3, 4, 5].map((i) => line(`M${930 - i * 56},${530 + i * 9} q12,-6 22,0`, 6, TAN)).join('')}${N('손강', 580, 330)}`),
    SC([18, 19], [16, 17], 'night', [0.5, 0.4],
      () => st.split(`${flies([[70, 200, 0.8], [180, 120, 0.7], [500, 230, 0.8], [90, 380, 0.7]])}${P('M-40,600 H640 V715 H-40Z', `fill="${K}"`)}${G(210, 640, cha({ kneel: true, mood: 'smile', eyes: 'big', arm: [54, -84] }), 1.5)}${G(380, 650, desk, 0.95)}${G(375, 600, scroll(130, 54), 1)}${G(400, 250, bag(0.9))}`, `${moon(1060, 140, 48)}${P('M600,570 C760,530 1000,590 1240,550 V715 H560Z', ink(L, 5))}${G(820, 650, son({ coat: true, kneel: true, mood: 'smile', arm: [54, -84] }), 1.4)}${G(930, 555, scroll(130, 54), 1, 1, -6)}${[[720, 160], [860, 220], [980, 300], [1130, 330], [760, 320]].map(([x, y]) => dot(x, y, 7)).join('')}`),
      () => `${dot(600, 330, 420, L, 'opacity=".85"')}${G(600, 600, P('M-330,0 V-30 H330 V0Z M-280,-30 V-60 H280 V-30Z', ink(TAN, 5)) + line('M-230,-60 V-300 M230,-60 V-300', 26, RED) + P('M-330,-290 L-230,-390 H230 L330,-290 C220,-306 -220,-306 -330,-290Z', ink(K, 3)) + line('M-190,-380 L-230,-306 M-90,-384 L-108,-304 M0,-384 V-302 M90,-384 L108,-304 M190,-380 L230,-306', 4, L), 1.15)}${G(480, 540, officer(cha, { mood: 'happy', clasp: true }), 1.15)}${G(720, 540, officer(son, { mood: 'smile', clasp: true }), 1.1, -1)}${P('M-40,596 H1240 V715 H-40Z', `fill="${K}"`)}`),
    SC([20, 21], [], 'day', [0.5, 0.35],
      () => `${W('차윤', 400, 800, officer(cha, { mood: 'happy', arm: [84, -150], arm2: [-56, -100], hold: G(0, 10, bag(0.42)) }), 2.35, 1, 255)}${G(930, 790, officer(son, { mood: 'smile' }), 1.9, -1)}`,
      () => `${W('손강', 790, 830, officer(son, { mood: 'happy', mouth: 'open', arm: [76, -176], arm2: [-56, -100] }), 2.3, -1, 275)}${G(330, 760, officer(cha, { mood: 'happy' }), 1.95)}${[[520, 180], [560, 260], [500, 330], [610, 140], [470, 240]].map(([x, y]) => G(x, y, line('M-14,0 H14 M-7,-12 L7,12 M7,-12 L-7,12', 5, MID))).join('')}`),
    SC([22, 23, 24], [18, 19, 21], 'night', [0.5, 0.4],
      () => `${dark(0.3)}${dot(330, 330, 210, L, 'opacity=".35"')}${dot(870, 330, 210, L, 'opacity=".35"')}${G(330, 200, bag(1.7))}${G(870, 440, P('M-190,0 C-170,-130 -60,-190 20,-190 C130,-180 180,-90 200,0Z', ink(L, 7)) + line('M-90,-60 q30,-20 60,-8 M30,-110 q30,-14 50,4', 5, TAN))}${G(600, 600, scroll(460, 80), 1)}`,
      () => `${dark(0.3)}${[...Array(9)].map((_, i) => G(600, 640 - i * 34, line('M-90,0 H90', 32, K) + line('M-88,0 H88', 24, i % 3 === 1 ? RED : i % 3 ? L : TAN) + oval(90, 0, 9, 14, L, 3), 1, 1, (i % 2 ? 2 : -2))).join('')}${G(600, 340, cha({ kneel: true, mood: 'smile', eyes: 'big', arm: [44, -90], arm2: [-44, -90] }), 1.1)}${G(604, 268, scroll(130, 50), 0.9)}${flies([[300, 200], [380, 340, 0.8], [860, 180], [920, 330, 0.8], [230, 420, 0.8], [1000, 470]])}`,
      () => `${dot(600, 500, 260, L, 'opacity=".4"')}${P('M-40,600 H1240 V715 H-40Z', `fill="${K}"`)}${G(430, 660, doll({ skirt: false, w: 1.05, h: 0.68, big: 1.6, c: TAN, c2: MID, face: 'kid', eyes: 'big', mood: 'happy', blush: true, hair: 'kid', hat: bun(K, RED), deco: collar(L), arm: [70, -130] }), 1.9)}${[0, 1, 2, 3, 4].map((i) => G(640 + i * 110, 604 - i * 62, P('M-55,0 H55 V200 H-55Z', ink(MID, 4)))).join('')}${flies([[640, 540, 1.1], [750, 470, 1.3], [860, 400, 1.5], [970, 330, 1.7], [1080, 250, 2.2]])}`),
  ];
};
