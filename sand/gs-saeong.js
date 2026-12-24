// 새옹지마(중국 옛 책 회남자). ko·en: 단계마다 시작하는 본문 줄 번호
// 할아버지 — 긴 흰 수염, 나무 비녀 꽂은 흰 상투, 늘 웃는 실눈, 털깃 두른 긴 옷과 지팡이    아들 — 붉은 머리띠에 뻗친 머리, 주근깨, 짧은 저고리
// 이웃 — 둥글넓적한 얼굴, 처진 콧수염, 머릿수건, 앞치마, 늘 두 손이 먼저 나감    말 — 할아버지 말은 짙은 빛에 붉은 굴레, 새로 온 말은 흰빛
import stage from './kit-stage.js';
import animals from './kit-animals.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, cut, at, fist } = k;
  const TAN = '#c8a05a', MID = '#7d5a30', st = stage(k), an = animals(k);
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 3) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const dot = (x, y, r, c = L, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
  const oval = (x, y, rx, ry, c = L, sw = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(c, sw)}/>`;
  const floor = (y = 590, c = K) => P(`M-40,${y} H1240 V715 H-40Z`, `fill="${c}"`);
  const glow = (x, y, r, o = 0.5) => dot(x, y, r, L, `opacity="${o}"`);
  const blob = (l, c, sw = 2.6) => l.map(([x, y, r]) => dot(x, y, r, c, `stroke="${K}" stroke-width="${sw * 2}"`)).join('') + l.map(([x, y, r]) => dot(x, y, r, c)).join('');
  const SC = (ko, en, sky, light, ...f) => ({ ko, en, sky, light, draw: () => f[at.step]() }); // 장면 하나: 단계마다 그림 하나
  const wall = (c = TAN, o = 1) => P('M-40,-20 H1240 V715 H-40Z', `fill="${c}" opacity="${o}"`);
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
  const bun = (c = K, r = RED) => (c === K ? P('M-9,-30 C-16,-54 22,-54 15,-30Z', `fill="${K}"`) : oval(3, -39, 11, 10, c, 2.4)) + line('M-6,-30 H12', 5, r); // 상투
  const white = P('M-21,3 C-31,-18 -15,-33 4,-33 C23,-33 35,-18 29,3 C26,-10 18,-17 5,-19 C-6,-17 -17,-10 -21,3Z', ink(L, 2.4)) + line('M-13,-23 L-8,-17 M21,-24 L15,-17', 1.8); // 흰머리
  const beard = { long: P('M-8,19 C-15,40 -4,66 6,80 C18,64 25,40 20,19 C12,26 1,26 -8,19Z', ink(L, 2.4)) + line('M2,34 q2,16 4,28 M12,32 q0,14 -2,24', 2), goat: P('M1,23 C-3,34 2,46 7,50 C12,44 16,34 13,23 C10,26 5,26 1,23Z', ink(K, 1.6)), full: blob([[-17, 17, 8], [-10, 28, 9], [4, 33, 11], [18, 28, 9], [24, 17, 8]], L, 1.6) + line('M-10,27 q3,4 6,3 M12,31 q4,1 6,-3', 1.8) };
  const old = (o = {}) => doll({ w: 1.12, h: 1.04, c: MID, c2: MID, face: 'long', mood: 'happy', mouth: 'smile', brow: 'white', hat: white + bun(L, MID) + line('M-18,-44 L24,-36', 4), front: beard.long, deco: P('M-24,-155 C-34,-150 -32,-138 -20,-136 L4,-126 L26,-136 C38,-138 38,-150 28,-155 C14,-147 -10,-147 -24,-155Z', ink(TAN, 2.8)) + line('M-21,-98 H23', 7, TAN), ...o, ...wrap(MID, o) });
  const son = (o = {}) => doll({ skirt: false, w: 1.08, h: 1, c: MID, c2: TAN, face: 'egg', brow: 'thick', freckle: true, hair: 'messy', hat: P('M-21,-14 C-8,-22 16,-22 27,-14 L27,-7 C16,-15 -8,-15 -21,-7Z', ink(RED, 1.8)) + line('M-20,-10 L-38,-2 M-20,-10 L-36,-16', 5, RED), deco: collar(L), ...o });
  const nb = (o = {}) => doll({ skirt: false, w: 1.36, h: 0.88, c: K, c2: MID, face: 'wide', stache: 'droop', brow: 'up', hat: P('M-25,-6 C-32,-34 -8,-44 6,-42 C24,-42 38,-28 31,-6 C18,-16 -10,-16 -25,-6Z', ink(TAN, 2.4)) + P('M-22,-14 L-44,-26 L-40,-8Z M-22,-12 L-42,4 L-28,8Z', ink(TAN, 2.2)) + line('M-22,-16 C-8,-24 16,-24 29,-16', 2.2), deco: collar(L) + P('M-22,-92 H26 L30,-46 H-28Z', ink(L, 2.4)), ...o });
  const reins = (c = RED) => line('M66,-196 L92,-176 M78,-206 L70,-180', 5, c);
  const dark = (o = {}) => an.horse(o) + (o.lie ? '' : '');
  const pale = (o = {}) => an.horse({ white: true, ...o });
  const steppe = (y = 560, c = K) => `${P(`M-40,${y - 60} C200,${y - 110} 420,${y - 50} 640,${y - 84} C880,${y - 120} 1060,${y - 60} 1240,${y - 96} V715 H-40Z`, `fill="${MID}" opacity=".45"`)}${P(`M-40,${y} C240,${y - 16} 440,${y + 10} 660,${y} C880,${y - 10} 1060,${y + 10} 1240,${y - 8} V715 H-40Z`, `fill="${c}"`)}`;
  const tuft = (x, y, s = 1, c = K) => G(x, y, line('M-14,0 q-4,-20 -14,-28 M0,0 V-38 M12,0 q4,-20 14,-30', 4.4, c), s);
  // 흙벽 집: 이엉 지붕, 굴뚝
  const hut = (s = 1) => `<g transform="scale(${s})">${P('M80,-150 V-210 H112 V-140Z', ink(MID, 4))}${P('M-140,0 L-130,-110 H130 L140,0Z', ink(TAN, 5))}${P('M-172,-98 C-150,-140 -110,-176 -80,-184 H80 C110,-176 150,-140 172,-98 C120,-108 -120,-108 -172,-98Z', `fill="${K}" stroke="${L}" stroke-width="2"`)}${cut('M-130,-120 L-90,-168 M-70,-116 L-46,-174 M0,-114 V-176 M70,-116 L46,-174 M130,-120 L90,-168', 3)}${P('M-30,0 V-82 H30 V0Z', ink(MID, 4))}${P('M62,-40 V-74 H104 V-40Z', ink(L, 4))}${line('M76,-74 V-40 M90,-74 V-40', 3)}</g>`;
  // 변방 성벽과 봉수대
  const tower = (x, y, s, fire = 0) => G(x, y, P('M-50,0 L-32,-150 H32 L50,0Z', ink(MID, 4)) + line('M-44,-44 H44 M-40,-88 H40', 3) + (fire ? P('M-40,-148 H40 V-162 H-40Z', ink(MID, 4)) + P('M-18,-164 C-34,-194 -6,-204 -4,-230 C16,-212 32,-188 16,-164Z', ink(RED, 3)) + A(blob([[8, -262, 22], [26, -298, 28], [58, -332, 34]], MID, 3), { t: [[0, 0], [10, -8]] }) : line('M-24,-150 V-178 M24,-150 V-178', 7) + P('M-56,-172 C-34,-178 -26,-194 -20,-204 H20 C26,-194 34,-178 56,-172 C30,-180 -30,-180 -56,-172Z', `fill="${K}"`)), s);
  const rampart = (y, o = 0.6, fire = 0) => `<g opacity="${o}">${P(`M-40,${y - 70} L260,${y - 130} L620,${y - 84} L960,${y - 150} L1240,${y - 100} V${y} H-40Z`, `fill="${TAN}" stroke="${K}" stroke-width="4"`)}${line(`M-40,${y - 78} L260,${y - 138} L620,${y - 92} L960,${y - 158} L1240,${y - 108}`, 11, MID, 'stroke-dasharray="20 22"')}</g>${tower(260, y - 90, 0.8, fire)}${tower(960, y - 110, 0.8, fire)}`;
  const post = (x, y, rope = '') => G(x, y, line('M-80,0 V-120 M80,0 V-120', 16) + line('M-104,-104 H104', 13, MID) + rope);
  const cane = line('M4,-120 C16,-134 28,-122 20,-108 M6,-122 L0,88', 8, MID);
  const splint = P('M50,-30 H100 V2 H50Z', ink(L, 3)) + line('M60,-28 v28 M75,-28 v28 M90,-28 v28', 4, RED), cast = P('M4,-50 h24 v40 h-24Z', ink(L, 3)) + line('M4,-40 h24 M4,-30 h24 M4,-20 h24', 3.4, RED);
  const youth = (x, y, i, s) => W('', x, y, doll({ skirt: false, walk: true, w: 1 + (i % 2) * 0.14, h: 0.96 + (i % 3) * 0.05, c: i % 2 ? TAN : MID, c2: K, face: ['egg', 'round', 'slim', 'wide'][i % 4], brow: ['thick', 'soft', 'up', 'sad'][i % 4], mouth: 'flat', hair: 'up', hat: bun(K, [L, RED, L, MID][i % 4]), deco: collar(L), arm: [50, -120], hold: line('M0,-150 V110', 7) + P('M-9,-146 L0,-184 L9,-146Z', ink(L, 2.6)) }), s, -1);
  const seat = (x, y, s, horse, rider, f = 1, rot = 0) => G(x, y, horse + G(-14, -92, rider, 0.92), s, f, rot);
  return [
    SC([0, 1], [0, 1], 'day', [0.45, 0.3],
      () => `${rampart(470)}${steppe(560)}${G(820, 566, hut(1.05))}${W('할아버지', 560, 580, old({ hold: cane, arm: [50, -90] }), 0.72)}${tuft(200, 566, 1.2)}${tuft(330, 572)}${tuft(1090, 562, 1.3)}`,
      () => `${glow(640, 320, 330)}${G(850, 760, dark({ hd: 6 }) + reins(), 2.3, -1)}${W('할아버지', 330, 850, old({ arm: [86, -160], arm2: [-40, -90], hold: '' }), 2.3)}`),
    SC([2], [2], 'day', [0.7, 0.35],
      () => `${steppe(590)}${G(860, 470, dark({ run: true, open: true, hd: -12 }) + reins(), 1.15)}${line('M560,372 h110 M520,416 h120 M570,458 h80', 7, MID)}${[[640, 480], [590, 500], [690, 496]].map(([x, y]) => dot(x, y, 15, TAN)).join('')}${G(180, 596, line('M0,0 V-116', 17) + line('M0,-88 q40,30 66,66 q8,16 -6,26', 6, RED))}${tuft(430, 590, 1.2)}`),
    SC([3, 4], [3, 4], 'day', [0.4, 0.35],
      () => `${steppe(620)}${post(900, 640, line('M30,-104 q-14,40 4,84', 6, RED))}${P('M820,640 h160 l-14,-34 h-132Z', ink(MID, 4))}${W('이웃', 420, 790, nb({ mood: 'sad', brow: 'sad', mouth: 'oh', arm: [70, -196], arm2: [-66, -196], sweat: true }), 2.3)}`,
      () => `${glow(600, 320, 320)}${W('할아버지', 600, 850, old({ mood: 'happy', mouth: 'laugh', arm: [40, -88], arm2: [-40, -88], hd: -5 }), 2.75, 1, 232)}`),
    SC([6, 7], [5, 6], 'dawn', [0.6, 0.35],
      () => `${rampart(420, 0.45)}${P('M-40,600 C300,560 520,440 760,420 C940,404 1100,440 1240,470 V715 H-40Z', `fill="${K}"`)}${G(800, 426, dark({ run: true }) + reins(), 0.86, -1)}${line('M940,330 h80 M960,362 h90', 6, MID)}${G(210, 594, hut(0.8))}`,
      () => `${glow(600, 330, 330)}${steppe(620)}${G(400, 650, dark({ hd: -4 }) + reins(), 1.9)}${G(830, 650, pale({ hd: -8 }), 2.05, -1)}${line('M588,150 v-40 M560,160 l-20,-34 M616,160 l20,-34', 7, RED)}`),
    SC([8, 9], [7, 8], 'day', [0.5, 0.3],
      () => `${steppe(590)}${G(850, 594, pale(), 1.3, -1)}${G(1010, 604, dark() + reins(), 1.2, -1)}${W('이웃', 380, 720, nb({ mood: 'laugh', arm: [74, -204], arm2: [-74, -204], skirt: false }), 1.8)}`,
      () => `${steppe(600)}${G(230, 610, dark() + reins(), 1.05)}${G(390, 616, pale(), 1.05)}${W('할아버지', 790, 800, old({ arm: [56, -110], hold: cane, arm2: [8, -146], hd: 4 }), 2.2, -1)}`),
    SC([10, 11], [9, 9], 'day', [0.6, 0.35],
      () => `${steppe(600)}${G(760, 606, pale({ hd: 4 }), 1.5, -1)}${W('아들', 400, 616, son({ mood: 'happy', arm: [78, -140], arm2: [-40, -96] }), 1.3)}${tuft(1080, 600, 1.4)}`,
      () => `${G(850, 700, pale({ hd: 4 }), 2.3, -1)}${W('아들', 330, 800, son({ mood: 'happy', mouth: 'laugh', arm: [70, -190], arm2: [-48, -92], hd: -4 }), 2.35)}`),
    SC([12, 13, 14], [10, 10, 11], 'day', [0.5, 0.35],
      () => `${st.mtRidge({ op: 0.3, y: 480 })}${steppe(600)}${seat(600, 560, 1.35, pale({ run: true }), son({ sit: true, mood: 'laugh', arm: [64, -104], arm2: [50, -100], lean: 8 }))}${N('아들', 580, 130)}${line('M270,330 h120 M230,390 h130 M280,450 h90', 8, MID)}`,
      () => `${steppe(600)}${G(880, 560, pale({ run: true, hd: -16, open: true }), 1.25)}${G(440, 610, son({ mood: 'surprise', eyes: 'tight', arm: [70, -190], arm2: [-60, -190], sit: true }), 1.5, 1, -24)}${P('M330,640 l-46,-22 l34,-4 l-24,-38 l42,22 l8,-44 l22,40 l36,-30 l-6,44Z', ink(L, 4))}${line('M600,590 l40,-30 M620,620 l54,-8', 8, RED)}${N('아들', 400, 230)}`,
      () => `${glow(600, 340, 300)}${steppe(640)}${W('아들', 520, 660, son({ out: true, mood: 'cry', eyes: 'tight', mouth: 'sad', arm: [52, -98], arm2: [36, -84] }), 2.1, 1, 175)}${[[720, 540], [770, 580], [700, 500]].map(([x, y]) => line(`M${x},${y} l30,-14`, 7, RED)).join('')}`),
    SC([15, 16], [12, 13], 'dusk', [0.5, 0.35],
      () => `${wall(TAN, 0.45)}${floor(620, MID)}${P('M760,120 h240 v170 h-240Z', ink(L, 9))}${line('M840,120 v170 M920,120 v170', 5)}${P('M470,470 H1130 V560 H470Z', ink(MID, 6))}${line('M510,560 V640 M1090,560 V640', 20)}${G(860, 472, son({ out: true, splint, mood: 'sad', arm: [40, -88], arm2: [-40, -86] }), 1.5)}${W('이웃', 300, 700, nb({ mood: 'sad', brow: 'sad', mouth: 'open', arm: [76, -130], arm2: [-20, -150] }), 1.75)}${N('아들', 850, 170)}`,
      () => `${wall(TAN, 0.45)}${P('M720,90 h360 v330 h-360Z', ink(L, 11))}${line('M840,90 v330 M960,90 v330', 6)}${G(900, 300, blob([[-50, 0, 26], [-10, -20, 34], [40, -4, 28]], TAN, 2.6))}${W('할아버지', 410, 850, old({ mood: 'smile', eyes: 'happy', arm: [58, -168], arm2: [-44, -92], hold: '' }), 2.7, 1, 232)}`),
    SC([17, 18], [14, 15], 'dusk', [0.5, 0.4],
      () => `${rampart(500, 0.9, 1)}${steppe(600)}${[[420, 560], [520, 540], [620, 560], [720, 546], [820, 562]].map(([x, y], i) => G(x, y, line('M0,0 V-120', 6) + A(P('M0,-120 L62,-104 L0,-84Z', ink(i % 2 ? MID : TAN, 3)), { s: [1, 0.86], o: [0, -100] }), 0.8)).join('')}`,
      () => `${st.mtRidge({ op: 0.35, y: 440 })}${steppe(590)}${G(1090, 590, hut(0.75))}${[200, 360, 520, 680, 840].map((x, i) => youth(x, 606 + (i % 2) * 14, i, 1.12)).join('')}`),
    SC([19, 20, 22], [16, 17, 19], 'day', [0.5, 0.35],
      () => `${P('M-40,-20 H1240 V715 H-40Z', `fill="${MID}"`)}${P('M300,90 H900 V640 H300Z', ink(L, 12))}${st.mtRidge ? P('M306,470 C440,430 560,480 700,440 C800,420 860,440 894,430 V500 H306Z', `fill="${TAN}"`) : ''}${line('M340,500 C520,470 700,520 894,470', 5, MID)}${[420, 480, 540].map((x) => G(x, 470, dot(0, -34, 8, K) + line('M0,-26 V0 M9,-50 V0', 7), 0.8)).join('')}${floor(636, K)}${W('아들', 690, 660, son({ mood: 'smile', brow: 'sad', arm: [52, -96], hold: line('M-14,-24 H16 M0,-24 L4,92', 9, MID), low: cast }), 1.55, -1)}`,
      () => `${glow(600, 330, 330)}${W('아들', 420, 830, son({ mood: 'happy', arm: [74, -150], arm2: [-40, -96] }), 2.4)}${W('할아버지', 790, 850, old({ mouth: 'laugh', arm: [70, -160], arm2: [-44, -92] }), 2.35, -1, 236)}`,
      () => `${steppe(600)}${G(980, 604, hut(1.15))}${W('할아버지', 700, 660, old({ arm: [50, -90], hold: cane }), 1.3, -1)}${W('아들', 870, 660, son({ mood: 'happy', arm: [46, -96], hold: line('M-14,-24 H16 M0,-24 L4,92', 8, MID), low: cast }), 1.25, -1)}${W('이웃', 340, 690, nb({ mood: 'laugh', brow: 'up', arm: [44, -190], arm2: [-54, -88] }), 1.6)}`),
    SC([23, 25], [20, 22], 'dawn', [0.5, 0.45],
      () => { const R = (x, y, g) => `${dot(x, y, 104, L, `stroke="${K}" stroke-width="8"`)}${g}`; return `${line('M600,60 A270,270 0 0 1 870,330 A270,270 0 0 1 600,610 A270,270 0 0 1 330,330 A270,270 0 0 1 600,60', 9, MID, 'stroke-dasharray="4 24"')}${R(600, 130, G(610, 190, dark({ run: true }), 0.6))}${R(890, 340, G(850, 390, dark(), 0.42) + G(926, 398, pale(), 0.42, -1))}${R(600, 540, G(590, 594, son({ out: true, mood: 'cry', arm: [52, -98], arm2: [36, -84] }), 0.8))}${R(310, 340, G(270, 420, old({}), 0.66) + G(346, 420, son({ mood: 'happy' }), 0.66, -1))}${[[770, 180, 45], [780, 480, 135], [430, 490, 225], [430, 190, 315]].map(([x, y, a]) => G(x, y, P('M-16,-20 L22,0 L-16,20Z', ink(RED, 3)), 1, 1, a)).join('')}`; },
      () => `${dot(600, 360, 150, RED, 'opacity=".55"')}${rampart(480, 0.5)}${steppe(590)}${G(330, 600, dark({ walk: true }) + reins(), 1.05)}${W('할아버지', 560, 606, old({ hold: cane, arm: [50, -90], walk: true }), 1.05)}${W('아들', 730, 606, son({ mood: 'happy', arm: [60, -120], low: '' }), 1.05)}${G(960, 602, pale({ walk: true }), 1.05)}`),
  ];
};
