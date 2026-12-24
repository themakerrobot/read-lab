// 곰의 꼬리가 짧은 까닭(노르웨이 옛이야기). ko·en: 단계마다 시작하는 본문 줄 번호
// 곰 — 정수리에 삐친 털 한 줌, 두툼한 눈썹, 가슴의 흰 반달, 몸보다 긴 복슬복슬한 꼬리(뒤에는 솔방울만 한 꼬리)    여우 — 반쯤 감은 눈, 검은 발끝, 목에 두른 눈꽃 무늬 손수건
// 얼음 호수 — 얼음과 물속을 자른 모습으로 보여 줌
import stage from './kit-stage.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, at, feat } = k;
  const TAN = '#c8a05a', MID = '#7d5a30', st = stage(k);
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 3) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const dot = (x, y, r, c = L, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
  const oval = (x, y, rx, ry, c = L, sw = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(c, sw)}/>`;
  const earth = (y = 580, c = K) => P(`M-40,${y} C240,${y - 12} 440,${y + 8} 660,${y} C880,${y - 8} 1060,${y + 8} 1240,${y - 6} V715 H-40Z`, `fill="${c}"`);
  const blob = (l, c, sw = 2.6) => l.map(([x, y, r]) => dot(x, y, r, c, `stroke="${K}" stroke-width="${sw * 2}"`)).join('') + l.map(([x, y, r]) => dot(x, y, r, c)).join('');
  const rays = (x, y, r, n = 7, a0 = -160, a1 = -20, l = 40, c = K, sw = 8) => A(Array.from({ length: n }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a); return line(`M${(x + r * C).toFixed(1)},${(y + r * S).toFixed(1)} L${(x + (r + l) * C).toFixed(1)},${(y + (r + l) * S).toFixed(1)}`, sw, c); }).join(''), { s: [1, 1.05], o: [x, y] });
  const tube = (d, sw, c) => line(d, sw + 6) + line(d, sw, c);
  const S = (ko, en, sky, light, ...f) => ({ ko, en, sky, light, draw: () => f[at.step]() });
  const drop = (x, y, s = 1, c = L) => G(x, y, P('M0,-16 C10,-2 10,12 0,12 C-10,12 -10,-2 0,-16Z', ink(c, 3)), s);
  const drops = (l) => A(l.map((a) => drop(...a)).join(''), { t: [[0, 0], [0, 12]] });
  const fir = (x, y, s, o = 1) => G(x, y, st.treeFir({ op: o }), s);
  const TYPES = {
    fox: { c: RED, W: 38, back: P('M-24,-8 L-32,-54 L4,-28Z M38,-8 L46,-54 L10,-28Z', ink(RED, 3)) + P('M-22,-24 l-5,-18 l14,10Z M36,-24 l5,-18 l-14,10Z', `fill="${K}"`), skull: 'M-34,0 C-30,-22 -12,-30 7,-30 C26,-30 44,-22 48,0 C34,8 24,32 7,34 C-10,32 -20,8 -34,0Z', face: P('M-32,1 C-18,-4 -8,2 0,8 H14 C22,2 32,-4 46,1 C34,8 24,31 7,33 C-10,31 -20,8 -32,1Z', `fill="${L}"`) + P('M0,10 H14 Q13,18 7,18 Q1,18 0,10Z', `fill="${K}"`), my: 24, tail: P('M-24,-40 C-60,-20 -110,-40 -106,-96 C-90,-86 -70,-90 -56,-76 C-44,-64 -34,-60 -24,-58Z', ink(RED, 3)) + P('M-104,-92 C-90,-84 -84,-86 -76,-84 C-84,-70 -96,-66 -102,-70Z', `fill="${L}"`), belly: L },
    bear: { c: MID, W: 62, back: dot(-22, -28, 15, MID, `stroke="${K}" stroke-width="3"`) + dot(36, -28, 15, MID, `stroke="${K}" stroke-width="3"`) + dot(-22, -27, 7, TAN) + dot(36, -27, 7, TAN), skull: 'M-32,0 C-32,-24 -12,-34 7,-34 C26,-34 46,-24 46,0 C46,24 28,34 7,34 C-14,34 -32,24 -32,0Z', face: dot(-1, -3, 8.5, TAN) + dot(15, -3, 8.5, TAN) + oval(7, 17, 18, 14, L, 2.4) + P('M-1,6 H15 Q14,15 7,15 Q0,15 -1,6Z', `fill="${K}"`), my: 22, tail: '', belly: TAN },
  };
  const bhead = (t, { mood = 'smile', open = false, mouth, front = '', hat = '', ...o } = {}) => {
    const T = TYPES[t], mo = T.wide ? (mouth === 'flat' || mood === 'sad' ? line('M-14,18 Q7,10 28,18', 3) : open || mouth === 'open' || mouth === 'laugh' ? P('M-20,11 Q7,20 34,11 Q28,28 7,28 Q-14,28 -20,11Z', `fill="${K}"`) : line('M-20,12 Q7,24 34,12', 3)) : '';
    return `${T.back}${P(T.skull, ink(T.c, 3))}${T.face}${feat({ view: 'front', nose: 'M7,8', mood, my: T.my, ...(open ? { mouth: 'laugh' } : mouth ? { mouth } : {}), ...(T.eyes ? { eyes: T.eyes, brow: 'none', mouth: 'none' } : {}), ...o })}${mo}${T.top || ''}${front}${hat}`;
  };
  const beast = (t, { arm = [56, -78], arm2 = [-56, -78], hold = '', hold2 = '', hd = 0, lean = 0, walk = false, sit = false, tail = true, big = 1.3, deco = '', ...o } = {}) => {
    const T = TYPES[t], W = T.W, q = 16, up = sit ? 26 : 0;
    const leg = (x, a) => A(sit ? P(`M${x > 0 ? 6 : -6},-26 Q${x * 2.6},-34 ${x * 2.6},-6 q0,8 -${x > 0 ? 12 : -12},8 H${x > 0 ? 6 : -6}Z`, ink(T.c, 3)) + oval(x * 2.5, -8, 13, 11, T.belly, 3) : tube(`M${x},-34 V-10`, 20, T.c) + P(`M${x - 14},-11 h28 q8,2 6,11 h-36Z`, ink(T.c, 3)), { r: walk ? [-a, a] : [0, 0], o: [x, -36] });
    const lim = ([x, y], s) => { const sx = s * W * 0.68, mx = sx + (x - sx) * 0.4 + s * 8, my = (-108 + y) / 2 + 12; return tube(`M${sx},-108 Q${mx.toFixed(1)},${my} ${x},${y}`, q, T.c) + dot(x, y, 11, T.c, `stroke="${K}" stroke-width="3"`); };
    return `${tail ? G(0, up * 0.6, A(T.tail, { r: [-4, 6], o: [-26, -40] })) : ''}${sit ? '' : leg(-W * 0.45, 14) + leg(W * 0.45, -14)}<g transform="translate(0,${up}) rotate(${lean},0,-40)">${G(arm2[0], arm2[1], hold2)}${lim(arm2, -1)}${P(`M0,-128 C${W * 0.9},-128 ${W * 1.08},-70 ${W},-44 C${W * 0.8},-22 ${-W * 0.8},-22 ${-W},-44 C${-W * 1.08},-70 ${-W * 0.9},-128 0,-128Z`, ink(T.c, 3.4))}${P(`M0,-104 C${W * 0.6},-104 ${W * 0.68},-66 ${W * 0.62},-48 C${W * 0.5},-32 ${-W * 0.5},-32 ${-W * 0.62},-48 C${-W * 0.68},-66 ${-W * 0.6},-104 0,-104Z`, `fill="${T.belly}"`)}${sit ? leg(-W * 0.45, 0) + leg(W * 0.45, 0) : ''}${deco}<g transform="translate(${(-7 * big).toFixed(1)},-150) rotate(${hd}) scale(${big})">${bhead(t, o)}</g>${G(arm[0], arm[1], hold)}${lim(arm, 1)}</g>`;
  };
  const snow = (n = 26, y1 = 640) => A(Array.from({ length: n }, (_, i) => dot(+((i * 211.7 + 40) % 1200).toFixed(0), +((i * 137.3 + 30) % y1).toFixed(0), 5 + (i % 3) * 2.4, L, `stroke="${K}" stroke-width="1.8" stroke-opacity=".55"`)).join(''), { t: [[0, 0], [-10, 16]] });
  const field = (y = 560, c = L) => P(`M-40,${y} C160,${y - 34} 380,${y + 22} 600,${y - 4} C820,${y - 30} 1040,${y + 18} 1240,${y - 14} V715 H-40Z`, ink(c, 5));
  const wash = (c = TAN, o = 1) => P('M-40,-20 H1240 V715 H-40Z', `fill="${c}" opacity="${o}"`);
  const waves = (l, c = L) => line(l.map(([x, y]) => `M${x},${y} q24,-14 48,0 q24,14 48,0`).join(' '), 5, c);
  const flower = (x, y, s = 1, c = L) => G(x, y, line('M0,0 V-26', 4, MID) + blob([[-8, -32, 7], [8, -32, 7], [0, -42, 7], [0, -24, 7]], c, 1.6) + dot(0, -33, 4, MID), s);
  const tuft = (x, y, s = 1) => G(x, y, line('M0,0 C-4,-20 -14,-30 -22,-34 M4,0 C4,-24 4,-34 6,-44 M8,0 C12,-20 20,-28 30,-32', 5, MID), s);
  const fjord = (y = 470, o = 0.45) => `<g opacity="${o}">${P(`M-40,${y} V${y - 230} L60,${y - 330} L170,${y - 200} L240,${y - 260} L330,${y - 60} L380,${y}Z M820,${y} L880,${y - 90} L960,${y - 300} L1050,${y - 220} L1130,${y - 350} L1240,${y - 230} V${y}Z`, ink(MID, 4))}${P(`M10,${y - 280} L60,${y - 330} L112,${y - 268} L86,${y - 276} L64,${y - 250} L40,${y - 276}Z M930,${y - 224} L960,${y - 300} L1004,${y - 258} L980,${y - 250} L962,${y - 232}Z M1090,${y - 290} L1130,${y - 350} L1184,${y - 288} L1150,${y - 292} L1130,${y - 266}Z`, `fill="${L}"`)}</g>`;
  const fish = (x, y, s = 1, r = 0, c = L, f = 1) => G(x, y, P('M34,0 C20,-26 -14,-24 -30,-4 L-56,-20 L-50,0 L-56,20 L-30,4 C-14,24 20,26 34,0Z', ink(c, 4)) + dot(18, -4, 4, K) + line('M4,-12 q-8,12 0,24 M-10,-4 q6,4 0,8', 3), s, f, r);
  const thought = (x, y, rx, ry, inner, tail = []) => tail.map(([a, b, r]) => dot(a, b, r, L, `stroke="${K}" stroke-width="4"`)).join('') + oval(x, y, rx, ry, L, 6) + inner;
  const tuftHair = P('M-8,-30 C-14,-46 -6,-50 0,-40 C0,-56 12,-58 12,-42 C20,-52 28,-44 20,-30Z', ink(MID, 2.6));
  const moonB = P('M-24,-116 C-14,-98 14,-98 24,-116 C18,-88 -18,-88 -24,-116Z', ink(L, 2.4));
  // 복슬복슬한 긴 꼬리: 점들을 따라 부푼 털 뭉치
  const fluff = (pts, r0 = 17, r1 = 30, tip = true) => {
    const seg = pts.slice(1).map(([x, y], i) => Math.hypot(x - pts[i][0], y - pts[i][1])), len = seg.reduce((a, b) => a + b, 0), n = Math.max(4, Math.round(len / (r1 * 0.55)));
    const q = Array.from({ length: n + 1 }, (_, i) => { let d = (len * i) / n, j = 0; while (j < seg.length - 1 && d > seg[j]) d -= seg[j++]; const f = d / seg[j], [a, b] = [pts[j], pts[j + 1]], w = tip ? Math.sin(Math.PI * Math.min(0.86, 0.12 + (0.74 * i) / n)) : 0.9; return [+(a[0] + (b[0] - a[0]) * f).toFixed(1), +(a[1] + (b[1] - a[1]) * f).toFixed(1), +((r0 + (r1 - r0) * w) * (i % 2 ? 0.9 : 1.08)).toFixed(1)]; });
    return blob(q, MID, 3) + (tip ? blob(q.slice(-Math.max(2, Math.round(n * 0.2))), L, 2.6) : '');
  };
  const LONG = [[-46, -44], [-74, -40], [-104, -46], [-130, -66], [-146, -96], [-148, -130], [-136, -160], [-116, -178]];
  const stub = dot(-58, -46, 13, MID, `stroke="${K}" stroke-width="3.4"`);
  const bear = ({ tail = 'long', ...o } = {}) => (tail === 'long' ? A(fluff(LONG), { r: [-3, 4], o: [-46, -44] }) : tail === 'short' ? stub : tail) + beast('bear', { tail: false, brow: 'thick', hat: tuftHair, ...o, deco: moonB + (o.deco || '') });
  const neck = P('M-30,-122 C-14,-108 14,-108 30,-122 L34,-108 C14,-94 -14,-94 -34,-108Z', ink(L, 2.8)) + P('M14,-102 L34,-74 L42,-94 L24,-108Z', ink(L, 2.8)) + dot(-16, -108, 3, RED) + dot(2, -105, 3, RED) + dot(30, -92, 3, RED);
  const half = P('M-10,-10 H8 V-4 H-10Z M8,-10 H25 V-4 H8Z', `fill="${RED}"`) + line('M-8,-4 H6 M9,-4 H23', 2.6);
  const fox = ({ sly = true, ...o } = {}) => beast('fox', { deco: neck, brow: 'none', front: sly ? half : '', ...o });
  const catchL = G(0, 0, line('M0,0 V126', 4, K) + [[0, 14, 25], [0, 48, 25], [0, 82, 25], [0, 116, 25]].map(([x, y, r], i) => fish(x + (i % 2 ? -6 : 6), y + 8, 0.66, i % 2 ? r : -r, L, i % 2 ? 1 : -1)).join(''));
  const bearBack = (s2 = 'short') => dot(-34, -186, 17, MID, `stroke="${K}" stroke-width="4"`) + dot(38, -186, 17, MID, `stroke="${K}" stroke-width="4"`) + tube('M-28,-34 V-8 M28,-34 V-8', 26, MID) + P('M0,-132 C62,-132 78,-70 68,-40 C54,-14 -54,-14 -68,-40 C-78,-70 -62,-132 0,-132Z', ink(MID, 4)) + P('M-46,-150 C-46,-184 -20,-196 2,-196 C26,-196 50,-184 50,-150 C50,-124 28,-112 2,-112 C-22,-112 -46,-124 -46,-150Z', ink(MID, 4)) + (s2 === 'short' ? dot(0, -46, 17, TAN, `stroke="${K}" stroke-width="4"`) + line('M-8,-44 l4,8 M4,-42 l4,8', 2.6) : '');
  // 호수를 자른 모습: 얼음 위 y=T, 두께 h, 구멍 가운데 hx·너비 hw(0이면 막힘)
  const lake = (T, h, hx, hw, { deep = MID } = {}) => `${P(`M-40,${T + 20} H1240 V715 H-40Z`, ink(deep, 5))}${hw ? P(`M-40,${T} H${hx - hw} L${hx - hw + 10},${T + h} H-40Z M${hx + hw},${T} H1240 V${T + h} H${hx + hw - 10}Z`, ink(L, 6)) : P(`M-40,${T} H1240 V${T + h} H-40Z`, ink(L, 6))}${line([80, 240, 860, 1040].map((x, i) => `M${x},${T + h * 0.3} l${40 + i * 6},${h * 0.4} M${x + 60},${T + h * 0.25} l20,${h * 0.3}`).join(' '), 4, TAN)}`;
  const inWater = (hx, T, y1, r = 26) => { const n = 7; return fluff(Array.from({ length: n }, (_, i) => [hx + (i % 2 ? 7 : -7), T + ((y1 - T) * i) / (n - 1)]), r * 0.8, r); };
  const spike = (x, y, s, r = 0) => G(x, y, P('M0,-30 L9,-7 L30,0 L9,7 L0,30 L-9,7 L-30,0 L-9,-7Z', ink(L, 4)), s, 1, r);
  const woods = (l) => l.map((q) => fir(...q)).join('');
  return [
    // 길고 복슬복슬한 꼬리
    S([0, 1], [0, 1], 'winter', [0.5, 0.4],
      () => `${fjord(420, 0.4)}${woods([[1000, 500, 0.8, 0.45], [1130, 510, 1, 0.5]])}${field(540)}${G(700, 670, bear({ mood: 'happy', arm: [60, -70], arm2: [-60, -100] }), 2.1)}${snow(24)}`,
      () => `${woods([[90, 520, 1.1, 0.5], [250, 500, 0.8, 0.4], [1040, 500, 0.9, 0.45], [1150, 520, 1.1, 0.5]])}${field(560)}${line('M130,650 q30,-12 60,0 M230,640 q30,-12 60,0 M330,655 q30,-12 60,0', 5, TAN)}${G(620, 660, fox({ walk: true, mood: 'smile', lean: 6, arm: [66, -120], hold: catchL }), 1.9)}${snow(24)}`),
    // 어디서 났니?
    S([2, 3], [2, 3], 'winter', [0.5, 0.4],
      () => `${field(590)}${G(330, 690, bear({ mood: 'surprise', eyes: 'dot', open: true, lean: 8, arm: [86, -110], arm2: [40, -80] }), 2)}${G(860, 690, fox({ mood: 'smile', arm: [70, -130], arm2: [-70, -90], hold: catchL }), 1.8)}${drops([[420, 420, 0.8]])}${snow(16)}${N('곰', 340, 220)}`,
      () => `${G(560, 860, fox({ mood: 'smile', open: true, hd: -8, arm: [80, -150], arm2: [-60, -92], hold: catchL }), 3.4)}${snow(14)}${N('여우', 530, 90)}`),
    // 꼬리로 잡는 법
    S([4, 5, 6, 7], [4, 5, 6, 7], 'winter', [0.5, 0.4],
      () => `${field(610)}${G(600, 740, bear({ tail: '', mood: 'surprise', eyes: 'dot', mouth: 'open', brow: 'up', hd: -12, arm: [60, -120], arm2: [-70, -100] }), 2.4)}${fluff([[430, 640], [400, 580], [420, 510], [480, 470], [560, 460], [650, 450], [730, 455], [790, 430]], 34, 56)}${dot(462, 500, 27, MID, `stroke="${K}" stroke-width="7"`)}${dot(735, 470, 27, MID, `stroke="${K}" stroke-width="7"`)}${snow(14)}${N('곰', 590, 80)}`,
      () => `${G(260, 760, fox({ mood: 'smile', open: true, arm: [80, -170], arm2: [-60, -90] }), 2.1)}${thought(800, 320, 330, 240, `${P('M500,330 H700 L710,370 H492Z M800,330 H1096 L1100,370 H792Z', ink(L, 5))}${line('M506,352 H700 M800,352 H1090', 3, TAN)}${G(880, 330, beast('bear', { sit: true, tail: false, mood: 'smile', hat: tuftHair, deco: moonB }), 0.95)}${fluff([[820, 300], [790, 290], [760, 310], [750, 350], [752, 390], [748, 430]], 14, 22)}${line('M530,420 q24,-14 48,0 q24,14 48,0 M880,430 q24,-14 48,0 q24,14 48,0', 5, MID)}`, [[400, 470, 14], [450, 430, 20]])}${N('여우', 250, 330)}`,
      () => `${G(260, 760, fox({ mood: 'smile', open: true, arm: [60, -196], arm2: [-60, -90] }), 2.1)}${thought(800, 320, 330, 240, `${line('M560,210 q30,-16 60,0 q30,16 60,0 M900,210 q30,-16 60,0 q30,16 60,0', 5, MID)}${fluff([[790, 120], [796, 170], [788, 220], [798, 270], [790, 330]], 26, 36)}${A(fish(690, 290, 1.4, 10) + fish(900, 300, 1.4, -6, L, -1) + fish(800, 440, 1.4, -80), { t: [[0, 0], [0, -10]] })}${line('M738,250 l-12,-14 M744,330 l-16,8 M846,250 l12,-14 M850,340 l14,8', 6, RED)}`, [[400, 470, 14], [450, 430, 20]])}${N('여우', 250, 330)}`,
      () => `${woods([[80, 520, 1, 0.45], [1120, 520, 1.1, 0.45]])}${field(570)}${G(1010, 640, fox({ mood: 'smile', arm: [44, -150], arm2: [-60, -80], hold2: '' }), 1.15, -1)}${A(G(520, 670, bear({ walk: true, mood: 'happy', open: true, lean: 10, arm: [80, -190], arm2: [-66, -160] }), 1.9), { t: [[0, 0], [0, -20]] })}${snow(18)}${N('곰', 520, 220)}`),
    // 언 호수
    S([8, 9, 10], [8, 8, 9], 'winter', [0.5, 0.4],
      () => `${fjord(330, 0.4)}${woods([[120, 330, 0.5, 0.45], [1060, 330, 0.55, 0.45]])}${P('M-40,330 H1240 V715 H-40Z', ink(L, 5))}${line('M80,420 l90,24 M980,400 l110,30 M180,640 l80,-20 M980,640 l110,-16', 5, TAN)}${`<ellipse cx="800" cy="600" rx="120" ry="40" ${ink(MID, 7)}/>`}${line('M690,570 l-40,-26 M910,570 l46,-24 M800,556 l6,-34', 6)}${G(490, 660, bear({ mood: 'smile', lean: 12, arm: [86, -150], arm2: [60, -110], hold: line('M-50,-70 L70,110', 13, K) + line('M-50,-70 L70,110', 8, TAN) }), 1.8)}${N('곰', 500, 230)}`,
      () => `${lake(400, 50, 520, 70)}${inWater(522, 380, 600, 34)}${fluff([[640, 356], [596, 342], [552, 352], [524, 384]], 24, 32, false)}${G(720, 402, bear({ tail: '', sit: true, mood: 'smile', arm: [54, -60] }), 1.4)}${fish(280, 560, 1.1)}${fish(860, 590, 1, 0, L, -1)}${line('M440,430 q-10,-20 -26,-24 M600,430 q12,-20 26,-22', 5, L)}${snow(14, 380)}`,
      () => `${G(600, 900, bear({ tail: '', mood: 'sad', eyes: 'tight', mouth: 'grin', brow: 'sad', arm: [26, -120], arm2: [-26, -120], sweat: true }), 3.6)}${A(line('M250,300 q-16,20 0,40 q16,20 0,40 M320,240 q-16,20 0,40 q16,20 0,40 M900,240 q16,20 0,40 q-16,20 0,40 M970,300 q16,20 0,40 q-16,20 0,40', 8), { t: [[0, 0], [6, 0]] })}${snow(26)}${N('곰', 600, 60)}`),
    // 따끔따끔
    S([11, 12, 13], [10, 11, 12], 'winter', [0.5, 0.4],
      () => `${fjord(330, 0.35)}${P('M-40,330 H1240 V715 H-40Z', ink(L, 5))}${G(620, 520, fluff([[-50, -30], [-76, -34], [-94, -10], [-98, 10]], 14, 20, false) + bear({ tail: '', sit: true, mood: 'sad', eyes: 'shut' }), 0.8)}${`<ellipse cx="542" cy="532" rx="34" ry="11" ${ink(MID, 5)}/>`}${A(line('M60,150 C300,90 440,190 640,130 M520,240 C760,180 900,280 1150,210 M100,420 C260,380 360,440 460,410 M760,600 C900,560 1020,620 1160,580', 7, MID), { t: [[-20, 0], [30, 0]] })}${snow(70)}`,
      () => `${lake(330, 90, 500, 46)}${inWater(502, 330, 610, 38)}${fluff([[640, 290], [590, 270], [540, 280], [508, 316]], 26, 34, false)}${G(740, 334, bear({ tail: '', sit: true, mood: 'happy', eyes: 'happy', arm: [60, -170], arm2: [-60, -170] }), 1.3)}${A([[420, 470, 1, 10], [590, 500, 1.1, 30], [430, 580, 0.9, 40], [580, 620, 0.8, 0]].map((q) => spike(...q)).join(''), { s: [1, 1.12], o: [500, 540] })}${fish(960, 600, 1, 0, L, 1)}${snow(12, 300)}`,
      () => `${G(330, 780, bear({ tail: '', mood: 'happy', open: true, arm: [50, -110], arm2: [-50, -110] }), 2.3)}${thought(840, 280, 300, 210, [[760, 400], [860, 410], [950, 390], [700, 340], [810, 340], [920, 330], [1010, 340], [760, 270], [870, 270], [970, 270], [820, 200], [920, 200], [870, 135]].map(([x, y], i) => fish(x, y, 1.05, (i * 23) % 40 - 20, L, i % 2 ? 1 : -1)).join(''), [[480, 400, 14], [530, 360, 20]])}${snow(12)}${N('곰', 330, 290)}`),
    // 꽁꽁 언 물
    S([14, 15], [13, 14], 'late', [0.5, 0.45],
      () => `${wash(TAN)}${fluff([[600, -10], [590, 90], [612, 190], [590, 290], [610, 390], [596, 480], [600, 550]], 70, 110)}${A([[380, 160, 2.4, 0], [820, 200, 2.7, 20], [330, 400, 3, 30], [860, 440, 2.6, 0], [460, 590, 2, 10], [740, 620, 2, 40]].map((q) => spike(...q)).join(''), { s: [1, 1.05], o: [600, 340] })}${fish(110, 330, 1.7, 0, L, 1)}${line('M178,280 q14,-16 28,0 M190,250 v-24', 5)}${fish(1090, 340, 1.7, 0, L, -1)}`,
      () => `${dot(180, 110, 44)}${lake(310, 330, 480, 0)}${fluff([[640, 274], [580, 250], [520, 262], [484, 300]], 26, 34, false)}${inWater(482, 310, 560, 36)}${line('M430,330 l-60,50 l20,40 M540,350 l60,40 l-10,50 M430,480 l-70,20 M540,520 l70,30 M482,610 v30', 6, MID)}${G(740, 314, bear({ tail: '', sit: true, mood: 'smile', eyes: 'shut', hat: tuftHair + P('M-30,-18 C-26,-42 40,-42 44,-18 C30,-28 -16,-28 -30,-18Z', ink(L, 2.6)) }), 1.35)}${snow(20, 290)}`),
    // 영차!
    S([16, 17, 18], [15, 16, 17], 'winter', [0.5, 0.4],
      () => `${field(560)}${P('M250,590 C300,560 420,560 470,590 C430,630 290,630 250,590Z', ink(L, 6))}${line('M360,560 l-60,-30 M250,596 l-70,10 M430,620 l40,30', 5)}${fluff([[640, 500], [560, 500], [490, 520], [420, 550], [360, 588]], 26, 38, false)}${G(760, 660, bear({ tail: '', mood: 'angry', eyes: 'tight', mouth: 'grin', lean: 18, arm: [90, -150], arm2: [60, -170], sweat: true }), 2)}${rays(790, 330, 150, 5, -110, 0, 36)}${N('곰', 800, 190)}`,
      () => `${field(600)}${P('M130,610 C180,580 320,580 370,610 C330,650 170,650 130,610Z', ink(L, 6))}${fluff([[330, 480], [290, 520], [262, 560], [250, 604]], 30, 42, false)}${rays(400, 440, 60, 9, -190, 60, 60, K, 10)}${A(G(760, 560, G(-60, -46, stub, 0) + bear({ tail: 'short', mood: 'surprise', lean: 26, arm: [80, -200], arm2: [-40, -210] }), 1.9, 1, 14), { t: [[0, 0], [20, -16]] })}${line('M500,420 h70 M480,480 h60 M520,360 h60', 7, MID)}`,
      () => `${woods([[90, 540, 1, 0.4], [1110, 540, 1.1, 0.4]])}${field(600)}${G(600, 760, bearBack(), 3.2)}${rays(600, 612, 78, 7, -165, -15, 28, L, 8)}${snow(18)}`),
    // 없어진 꼬리
    S([19, 20], [18, 19], 'winter', [0.5, 0.4],
      () => `${field(600)}${`<ellipse cx="250" cy="640" rx="110" ry="30" ${ink(L, 6)}/>`}${fluff([[290, 540], [264, 580], [254, 626]], 26, 36, false)}${G(700, 760, bear({ tail: 'short', mood: 'cry', mouth: 'open', eyes: 'dot', hd: 8, arm: [60, -170], arm2: [-84, -60] }), 2.5)}${N('곰', 690, 90)}`,
      () => `${field(610)}${G(620, 830, fox({ sly: false, mood: 'laugh', open: true, hd: 6, arm: [40, -124], arm2: [-60, -92] }), 3)}${G(330, 720, st.treeFir({ snow: true }), 1.9)}${line('M900,250 l34,-20 M920,320 h44 M880,190 l20,-34', 8)}${snow(16)}${N('여우', 640, 110)}`),
    // 쿵쿵 쫓아가다
    S([21, 22], [20, 20], 'winter', [0.5, 0.4],
      () => `${rays(600, 330, 350, 14, -200, 20, 60, K, 10)}${G(600, 900, bear({ tail: '', mood: 'angry', open: true, brow: 'angry', arm: [70, -160], arm2: [-70, -160] }), 3.6)}${N('곰', 600, 60)}`,
      () => `${woods([[80, 500, 0.9, 0.45], [980, 500, 1, 0.5]])}${field(560)}${A(G(330, 660, bear({ tail: 'short', walk: true, mood: 'angry', brow: 'angry', open: true, lean: 14, arm: [80, -170], arm2: [-60, -180] }), 1.75), { t: [[0, 0], [10, -18]] })}${line('M200,680 l-40,14 M210,650 l-50,-4 M450,690 l40,10', 7)}${G(850, 640, fox({ walk: true, sly: false, mood: 'surprise', lean: 16, arm: [80, -150], arm2: [-60, -150] }), 1.3)}${fir(1090, 700, 1.7)}${snow(16)}`),
    // 그 뒤로
    S([23, 24], [21, 21], 'day', [0.5, 0.4],
      () => `${fjord(430, 0.35)}${earth(570, TAN)}${G(360, 680, bear({ tail: 'short', mood: 'smile', mouth: 'pout', eyes: 'shut', hd: -14, arm: [-20, -90], arm2: [24, -86] }), 2)}${G(850, 680, fox({ mood: 'happy', open: true, arm: [90, -120], arm2: [-60, -160] }), 1.7, -1)}${tuft(120, 660)}${tuft(1080, 640)}`,
      () => `${fjord(420, 0.35)}${woods([[80, 500, 0.8, 0.45], [1120, 500, 0.9, 0.45]])}${earth(520, TAN)}${[[600, 660, 1.6], [380, 670, 0.95], [800, 670, 0.95]].map(([x, y, s]) => G(x, y, bearBack(), s)).join('')}${flower(200, 640, 1.2)}${flower(980, 650, 1.2, RED)}${tuft(1050, 620)}`),
    S([25, 26], [22, 23], 'day', [0.5, 0.35],
      () => `${fjord(470, 0.65)}${P('M340,470 H860 V715 H340Z', ink(L, 4))}${waves([[440, 540], [660, 580], [520, 640]], MID)}${P('M-40,520 C120,490 300,540 400,640 V715 H-40Z M1240,520 C1060,490 900,560 820,640 V715 H1240Z', ink(TAN, 5))}${woods([[70, 540, 0.7], [180, 550, 0.55]])}${G(1020, 580, bear({ tail: 'short', mood: 'smile' }), 0.8, -1)}`,
      () => `${G(420, 780, bear({ tail: 'short', mood: 'smile', eyes: 'dot', brow: 'up', hd: 8, arm: [34, -122], arm2: [-60, -80] }), 2.5)}${thought(880, 260, 210, 170, `${fluff([[960, 190], [960, 240], [930, 290], [880, 310], [820, 300]], 22, 32)}${fish(810, 200, 1.4, -10)}`, [[600, 400, 14], [650, 360, 20]])}`),
  ];
};
