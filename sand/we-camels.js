// 열일곱 마리 낙타(아라비아 옛이야기). ko·en: 단계마다 시작하는 본문 줄 번호
// 첫째 — 훌쩍 큰 키, 짧은 까만 턱수염, 짙은 머릿수건    둘째 — 옆으로 퍼진 몸, 처진 콧수염, 줄무늬 겉옷    막내 — 작은 키, 곱슬머리에 흰 옷과 붉은 허리띠
// 노인 — 가슴까지 오는 흰 수염, 흰 머릿수건, 굽은 지팡이    노인의 낙타 — 혼자만 하얀 털에 술 달린 붉은 안장보(마지막에 남는 한 마리)
import stage from './kit-stage.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, cut, at, fist, feat } = k;
  const TAN = '#c8a05a', MID = '#7d5a30', st = stage(k);
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 3) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const dot = (x, y, r, c = L, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
  const oval = (x, y, rx, ry, c = L, sw = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(c, sw)}/>`;
  const earth = (y = 580, c = K) => P(`M-40,${y} C240,${y - 12} 440,${y + 8} 660,${y} C880,${y - 8} 1060,${y + 8} 1240,${y - 6} V715 H-40Z`, `fill="${c}"`);
  const glow = (x, y, r, o = 0.5) => dot(x, y, r, L, `opacity="${o}"`);
  const blob = (l, c, sw = 2.6) => l.map(([x, y, r]) => dot(x, y, r, c, `stroke="${K}" stroke-width="${sw * 2}"`)).join('') + l.map(([x, y, r]) => dot(x, y, r, c)).join('');
  const rays = (x, y, r, n = 7, a0 = -160, a1 = -20, l = 40, c = K, sw = 8) => A(Array.from({ length: n }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a); return line(`M${(x + r * C).toFixed(1)},${(y + r * S).toFixed(1)} L${(x + (r + l) * C).toFixed(1)},${(y + (r + l) * S).toFixed(1)}`, sw, c); }).join(''), { s: [1, 1.05], o: [x, y] });
  const tube = (d, sw, c) => line(d, sw + 6) + line(d, sw, c);
  const who = (name, x, y, s, svg, flip = 1, hh = 250, dx = 0) => G(x, y, svg, s, flip) + N(name, Math.round(x + dx * s * flip), Math.max(34, Math.round(y - hh * s)));
  const S = (ko, en, sky, light, ...f) => ({ ko, en, sky, light, draw: () => f[at.step]() });
  const drop = (x, y, s = 1, c = L) => G(x, y, P('M0,-16 C10,-2 10,12 0,12 C-10,12 -10,-2 0,-16Z', ink(c, 3)), s);
  const drops = (l) => A(l.map((a) => drop(...a)).join(''), { t: [[0, 0], [0, 12]] });
  // 사람 하나: 발끝 원점. ab 앞팔을 얼굴 뒤로, sc 신발 색, fc 손 색. skirt 치마/바지, c 윗옷·c2 아래옷 짙기, w 너비, h 몸 길이, sit·kneel·walk, arm·arm2 손끝, hold·hold2 든 것, back·front·hat 머리 뒤·얼굴 위·쓰개, deco 몸 위 장식
  const doll = (o = {}) => {
    const { skirt = true, sc = K, ab = false, fc = L, c = K, c2 = c, w = 1, h = 1, arm = [44, -92], arm2 = [-44, -92], hold = '', hold2 = '', hd = 0, lean = 0, walk = false, sit = false, kneel = false, big = 1.5, back = '', front = '', hat = '', deco = '', low = '', ruff = '', hose = L, ...f } = o;
    const ed = (q) => (q === K ? `fill="${K}" stroke="${L}" stroke-width="2" stroke-linejoin="round"` : ink(q, 3.2)), sm = (q) => (q === K ? L : K);
    const limbO = (s, e, hd2, it) => {
      const [dx, dy] = [e[0] - s[0], e[1] - s[1]], d = Math.hypot(dx, dy) || 1, b = Math.sqrt(Math.max(0, 74 * 74 - d * d)) * 0.6, q = (Math.abs(dx / d) < 0.35 ? s[0] * -dy > 0 : dx > 0) ? 1 : -1, m = [s[0] + dx / 2 - (dy / d) * b * q, s[1] + dy / 2 + (dx / d) * b * q];
      const r = `M${s} Q${m[0].toFixed(1)},${m[1].toFixed(1)} ${e}`;
      return `${it ? G(e[0], e[1], it) : ''}${line(r, 21, c === K ? L : K)}${line(r, c === K ? 17 : 15, c)}${fc === L ? fist(e[0], e[1], 9.5) : dot(e[0], e[1], 9.5, fc, `stroke="${K}" stroke-width="3"`)}`;
    };
    const dn = sit || kneel ? 42 : 0, W = (x) => +(x * w).toFixed(1);
    const shoe = (x, y = 0) => P(`M${x - 9},${y - 12} H${x + 8} C${x + 18},${y - 10} ${x + 24},${y - 6} ${x + 22},${y} H${x - 10}Z`, ed(sc));
    const leg = (x, r) => { const d = P(`M${x - 8},-48 H${x + 8} L${x + 7},-8 H${x - 7}Z`, ink(hose, 2.8)) + P(`M${x - 13},-76 H${x + 13} L${x + 11},-34 H${x - 11}Z`, ed(c2)) + shoe(x); return walk ? A(d, { o: [x * 0.3, -70], r }) : d; };
    const under = skirt
      ? (dn ? P(`M${W(-18)},-58 C${W(-54)},-50 ${W(-64)},-20 ${W(-62)},0 H${W(68)} C${W(72)},-26 ${W(56)},-54 ${W(20)},-58Z`, ed(c2)) + line(`M${W(-20)},-44 C${W(-32)},-30 ${W(-34)},-18 ${W(-34)},-8 M${W(16)},-46 C${W(34)},-34 ${W(38)},-20 ${W(38)},-8`, 2.6, sm(c2))
        : (walk ? A(shoe(-20), { o: [0, -60], r: [-10, 10] }) + A(shoe(16), { o: [0, -60], r: [10, -10] }) : shoe(-22) + shoe(14)) + P(`M${W(-17)},-100 C${W(-42)},-84 ${W(-60)},-34 ${W(-62)},-7 C${W(-30)},1 ${W(30)},1 ${W(62)},-7 C${W(60)},-34 ${W(44)},-84 ${W(19)},-100Z`, ed(c2)) + line(`M${W(-9)},-90 C${W(-24)},-62 ${W(-32)},-34 ${W(-32)},-10 M${W(10)},-90 C${W(24)},-62 ${W(34)},-34 ${W(34)},-10`, 2.6, sm(c2)))
      : sit ? line('M-6,-46 H40 V-22', 27, sm(c2)) + line('M-6,-46 H40 V-22', 23, c2) + line('M40,-18 V-8', 15, K) + line('M40,-18 V-8', 10, hose) + shoe(40)
        : kneel ? line('M-6,-44 L-12,-10 L-46,-8', 25, sm(c2)) + line('M-6,-44 L-12,-10 L-46,-8', 21, c2) + line('M6,-46 L42,-44 V-10', 25, sm(c2)) + line('M6,-46 L42,-44 V-14', 21, c2) + shoe(40)
          : leg(-14, [-16, 14]) + leg(14, [14, -16]);
    const top = skirt ? P(`M${W(-20)},-150 C${W(-28)},-130 ${W(-22)},-110 ${W(-18)},-96 H${W(20)} C${W(24)},-110 ${W(30)},-130 ${W(22)},-150 C10,-157 -8,-157 ${W(-20)},-150Z`, ed(c))
      : P(`M${W(-22)},-150 C${W(-32)},-126 ${W(-34)},-96 ${W(-42)},${dn ? -78 : -52} H${W(44)} C${W(36)},-96 ${W(34)},-126 ${W(24)},-150 C10,-157 -8,-157 ${W(-22)},-150Z`, ed(c)) + line(`M2,-146 V${dn ? -82 : -56}`, 2.6, sm(c)) + [-134, -116, -98].map((y) => dot(9, y, 2.8, sm(c))).join('');
    return `<g transform="scale(1,${h})">${under}${low}<g transform="translate(0,${dn}) rotate(${lean},0,-98)">${limbO([W(-17), -140], arm2, 0, hold2)}${ab ? limbO([W(18), -140], arm, 0, hold) : ''}${top}${deco}<g transform="translate(-2,-187) scale(${big},${+(big / h).toFixed(3)}) rotate(${hd - lean * 0.5})">${k.head({ view: 'front', hair: 'none', ...f }, { back, front, hat })}</g>${ruff}${ab ? '' : limbO([W(18), -140], arm, 0, hold)}</g></g>`;
  };
  const cloth = (c) => ({ back: P('M-28,-14 C-46,10 -44,44 -40,60 L-14,48 H22 L48,60 C52,44 54,10 36,-14Z', ink(c, 2.8)), hat: P('M-30,4 C-36,-28 -18,-44 4,-44 C28,-44 46,-28 38,4 C34,-10 26,-18 4,-19 C-18,-18 -26,-10 -30,4Z', ink(c, 2.8)) + line('M-31,-19 C-14,-29 22,-29 39,-19', 6) });
  const one = (o = {}) => doll({ ab: true, c: L, c2: L, w: 0.95, h: 1.14, hair: 'none', face: 'long', brow: 'thick', ...cloth(MID), front: P('M-19,8 C-22,28 -6,40 5,40 C18,40 32,28 28,8 L23,14 C22,24 14,29 5,29 C-6,29 -14,24 -14,14Z', `fill="${K}"`), deco: P('M-24,-152 L-42,-60 L-20,-58 L-10,-154Z M26,-152 L44,-60 L22,-58 L14,-154Z', ink(MID, 2.8)), ...o });
  const two = (o = {}) => doll({ ab: true, c: TAN, c2: TAN, w: 1.38, h: 0.96, hair: 'none', face: 'wide', stache: 'droop', nose: 'big', ...cloth(TAN), low: line('M-40,-80 L-66,-10 M-14,-94 L-20,-8 M14,-94 L20,-8 M40,-80 L66,-10', 5, MID), deco: line('M-22,-98 Q0,-90 24,-98', 9, MID), ...o });
  const three = (o = {}) => doll({ ab: true, c: L, c2: L, w: 0.92, h: 0.76, big: 1.42, hair: 'none', face: 'kid', blush: true, hat: blob([[-20, -14, 10], [-14, -27, 11], [0, -33, 11], [15, -32, 11], [26, -23, 11], [29, -11, 9], [4, -22, 11]], K, 0), deco: line('M-17,-102 Q0,-94 19,-102', 9, RED), ...o });
  const om = { smile: line('M0,22 q7,6 14,0', 2.4), open: P('M-1,19 Q7,21 15,19 Q15,30 7,30 Q-1,30 -1,19Z', `fill="${K}"`), laugh: P('M-5,18 Q7,22 19,18 Q18,33 7,33 Q-4,33 -5,18Z', `fill="${K}"`) };
  const old = ({ m = 'smile', ...o } = {}) => doll({ ab: true, c: MID, c2: MID, w: 1.08, h: 1.02, hair: 'none', face: 'egg', brow: 'white', old: true, ...cloth(L), front: P('M-21,4 C-28,40 -10,74 6,84 C22,74 40,40 31,4 C24,13 14,11 7,9 C0,11 -12,13 -21,4Z', ink(L, 2.8)) + P('M7,10 C-2,7 -10,12 -16,17 C-6,21 2,19 7,14 C12,19 20,21 30,17 C24,12 16,7 7,10Z', ink(L, 2.2)) + om[m], ...o, mouth: 'none' });
  const stick = line('M0,120 V-90 C0,-124 34,-124 32,-94', 9);
  // 낙타: 발끝 원점, 오른쪽을 봄, 키 약 260. mine 은 노인의 흰 낙타
  const camel = ({ c = TAN, mine = false, walk = false, sad = false, on = '' } = {}) => {
    const q = mine ? L : c, leg = (x, r) => { const d = tube(`M${x},-104 L${x - 3},-56 L${x},-8`, 14, q) + P(`M${x - 12},-10 h24 q6,4 4,10 h-30Z`, ink(MID, 3)); return walk ? A(d, { r, o: [x, -104] }) : d; };
    return `${A(tube('M-88,-126 C-108,-112 -106,-90 -104,-76', 5, q) + dot(-104, -70, 8, K), { r: [-6, 8], o: [-88, -126] })}${leg(-58, [-10, 10])}${leg(50, [10, -10])}${line('M76,-122 C126,-104 132,-160 128,-214', 40)}${P('M-92,-126 C-98,-150 -72,-160 -48,-160 C-32,-204 18,-208 36,-160 C64,-158 88,-146 96,-124 C98,-98 66,-88 0,-88 C-66,-88 -88,-98 -92,-126Z', ink(q, 4))}${line('M76,-122 C126,-104 132,-160 128,-214', 33, q)}${leg(-74, [10, -10])}${leg(68, [-10, 10])}${mine ? P('M-54,-158 C-34,-206 22,-208 42,-158 L50,-108 H-62Z', ink(RED, 4)) + line('M-58,-124 H46', 5, L) + line('M-52,-106 v14 M-26,-106 v14 M0,-106 v14 M26,-106 v14 M44,-106 v14', 5) : line('M-24,-176 q8,-10 16,-10', 3, MID)}${on}${G(130, -226, P('M-16,-18 C-34,-24 -38,-36 -30,-40 C-20,-40 -8,-32 -6,-24Z M2,-26 C-6,-38 0,-48 8,-46 C16,-42 16,-32 14,-26Z', ink(q, 3)) + P('M-24,2 C-30,-22 -10,-34 8,-30 C22,-28 34,-16 52,-12 C68,-8 70,8 60,14 C40,22 -14,24 -24,2Z', ink(q, 4)) + line(sad ? 'M34,8 q12,-8 24,0' : 'M32,4 q12,9 26,0', 3) + dot(54, -4, 2.6, K) + (sad ? dot(14, -12, 4, K) + line('M4,-22 L18,-26', 3) : line('M6,-10 q8,8 16,0 M6,-6 l-5,5 M22,-6 l5,5', 3)))}`;
  };
  const herd = (n, x0, y0, dx, s, { per = 9, dy = 130, last = false, f = 1 } = {}) => Array.from({ length: n }, (_, i) => G(x0 + (i % per) * dx, y0 + Math.floor(i / per) * dy, camel({ mine: last && i === n - 1, c: i % 3 === 1 ? MID : TAN }), s, f)).join('');
  const dune = (y = 560, o = 0.5) => `<g opacity="${o}">${P(`M-40,${y} C120,${y - 130} 260,${y - 150} 400,${y - 60} C520,${y - 170} 700,${y - 190} 840,${y - 70} C960,${y - 140} 1100,${y - 130} 1240,${y - 40} V${y + 20} H-40Z`, ink(TAN, 4))}</g>`;
  const sand = (y = 580) => P(`M-40,${y} C200,${y - 26} 420,${y + 16} 660,${y - 6} C880,${y - 22} 1060,${y + 12} 1240,${y - 10} V715 H-40Z`, ink(TAN, 5)) + line(`M100,${y + 50} q50,-14 110,0 M620,${y + 66} q60,-16 130,0 M960,${y + 44} q40,-12 90,0`, 4, MID);
  // 검은 염소 털 천막
  const tent = (x, y, s) => G(x, y, P('M-230,0 L-180,-92 L-90,-130 L0,-104 L96,-138 L180,-92 L230,0Z', ink(MID, 6)) + P('M-60,0 C-56,-60 -20,-90 6,-98 C30,-88 60,-56 66,0Z', ink(K, 4)) + line('M-186,-80 L-270,0 M186,-80 L270,0 M-90,-130 V-150 M96,-138 V-158', 5) + line('M-200,-40 H-66 M72,-40 H206', 7, L), s);
  const pie = (x, y, r, n) => G(x, y, dot(0, 0, r, L, `stroke="${K}" stroke-width="7"`) + (() => { const a = (2 * Math.PI) / n, X = r * Math.sin(a), Y = -r * Math.cos(a); return P(n === 2 ? `M0,${-r} A${r},${r} 0 0 1 0,${r}Z` : `M0,0 L0,${-r} A${r},${r} 0 0 1 ${X.toFixed(1)},${Y.toFixed(1)}Z`, ink(RED, 5)); })() + Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * i) / n; return line(`M0,0 L${(r * Math.sin(a)).toFixed(1)},${(-r * Math.cos(a)).toFixed(1)}`, 4); }).join(''));
  const ring = (x, y, rx, ry, c = MID) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${c}" stroke-width="8"/>`;
  const peb = (x, y) => oval(x, y, 15, 12, MID, 4);
  const palm = (x, y, s, op) => G(x, y, st.treePalm(op ? { op } : {}), s);
  const angry = { mood: 'angry', brow: 'angry', mouth: 'open' };
  return [
    S([0, 1, 2], [0, 1, 2], 'day', [0.5, 0.3],
      () => `${dune(330, 0.5)}${sand(330)}${tent(190, 330, 0.62)}${palm(1120, 330, 0.55)}${G(420, 345, old({ m: 'smile', ...cloth(TAN), front: P('M-19,8 C-22,34 -6,46 5,46 C18,46 32,34 28,8 C20,14 -10,14 -19,8Z', `fill="${K}"`) + line('M1,24 q5,4 10,0', 2.4, L) }), 0.62)}${herd(17, 90, 500, 122, 0.46, { dy: 145 })}`,
      () => `${dune(480, 0.4)}${tent(900, 560, 0.9)}${sand(560)}${G(280, 640, old({ m: 'smile', walk: true, arm: [70, -190], arm2: [-60, -120], ...cloth(TAN), front: P('M-19,8 C-22,34 -6,46 5,46 C18,46 32,34 28,8 C20,14 -10,14 -19,8Z', `fill="${K}"`) + line('M1,24 q5,4 10,0', 2.4, L), hold2: P('M-26,20 C-34,-10 -14,-20 -6,-30 H8 C16,-20 36,-10 28,20Z', ink(TAN, 3.4)) }), 1.35, -1)}${G(640, 640, one({ mood: 'smile', arm: [66, -190] }), 1.2, -1)}${G(810, 640, two({ mood: 'smile' }), 1.2, -1)}${G(960, 640, three({ mood: 'smile', arm: [60, -190] }), 1.2, -1)}`,
      () => `${pie(220, 210, 130, 2)}${pie(600, 210, 130, 3)}${pie(980, 210, 130, 9)}${G(220, 800, one({}), 1.5)}${G(600, 760, two({}), 1.55)}${G(980, 745, three({}), 1.65)}`),
    // 나누어지지 않아
    S([3, 4, 5], [4, 5, 6], 'day', [0.5, 0.4],
      () => `${sand(600)}${G(290, 690, one({ mood: 'sad', mouth: 'open', brow: 'sad', arm: [70, -170] }), 1.65)}${G(700, 620, camel({ sad: true }), 1.6)}${line('M702,150 V640', 9, RED, 'stroke-dasharray="6 24"')}${line('M1080,200 q0,-46 40,-46 q40,0 40,38 q0,30 -40,46 v26', 12)}${dot(1120, 302, 9, K)}${N('첫째', 290, 150)}`,
      () => `${P('M-40,-20 H1240 V715 H-40Z', `fill="${TAN}" opacity=".55"`)}${[320, 590, 860].map((x) => ring(x, 230, 120, 95) + [[-46, -26], [40, -30], [-4, 4], [-50, 38], [46, 40]].map(([a, b]) => peb(x + a, 230 + b)).join('')).join('')}${peb(1040, 200)}${peb(1090, 250)}${line('M1010,290 q30,20 100,8', 6, RED)}${G(600, 830, two({ mood: 'sad', mouth: 'open', brow: 'sad', arm: [96, -160], arm2: [-96, -160] }), 1.9)}${N('둘째', 600, 370)}`,
      () => `${G(600, 790, three({ mood: 'sad', eyes: 'dot', brow: 'sad', mouth: 'open', arm: [64, -200], arm2: [-60, -120], hd: 9 }), 3.1)}${line('M880,150 q0,-46 40,-46 q40,0 40,38 q0,30 -40,46 v26', 12)}${dot(920, 252, 9, K)}${N('막내', 600, 110)}`),
    // 옥신각신
    S([6, 7, 8], [7, 8, 9], 'day', [0.5, 0.4],
      () => `${dune(440, 0.4)}${sand(560)}${[130, 1070].map((x, i) => G(x, 580, camel({ sad: true }), 1, i ? -1 : 1)).join('')}${G(360, 650, one({ ...angry, lean: 12, arm: [84, -170], arm2: [-60, -180] }), 1.5)}${G(860, 650, two({ ...angry, lean: 12, arm: [90, -160], arm2: [-70, -170] }), 1.45, -1)}${G(610, 670, three({ mood: 'cry', arm: [70, -160], arm2: [-70, -160] }), 1.3)}${A(line('M560,130 l30,40 l30,-40 l30,40 l30,-40 M590,220 l20,24 l20,-24 l20,24', 9, RED), { t: [[0, 0], [0, -10]] })}`,
      () => `${G(600, 880, one({ ...angry, ab: false, arm: [6, -112], arm2: [-90, -180] }), 2.8)}${rays(590, 290, 270, 10, -200, 20, 60)}${N('첫째', 600, 60)}`,
      () => `${dune(500, 0.35)}${sand(600)}${G(760, 700, two({ ...angry, arm: [100, -150], arm2: [-90, -190] }), 2.05, -1)}${G(290, 660, one({ mood: 'angry', brow: 'angry', mouth: 'flat', arm: [40, -100], arm2: [-40, -100] }), 1.35)}${line('M520,200 l-40,-20 M510,260 h-46 M530,150 l-26,-36', 9)}${N('둘째', 760, 170)}${N('첫째', 290, 200)}`),
    // 낙타 탄 노인
    S([9, 10, 11, 12], [10, 11, 12, 13], 'dusk', [0.7, 0.35],
      () => `${st.sunRays(860, 230, 70, 9)}${dune(420, 0.35)}${P('M-40,640 C240,600 520,520 760,440 C920,390 1080,400 1240,430 V715 H-40Z', ink(TAN, 6))}${G(850, 428, camel({ mine: true, walk: true, on: G(-6, -170, old({ sit: true, arm: [60, -70], hold: stick }), 0.72) }), 1, -1)}${[[1000, 410], [1060, 412], [1120, 418], [1180, 428]].map(([x, y]) => oval(x, y + 12, 9, 4, MID, 1)).join('')}${G(150, 640, one({}), 0.5)}${G(215, 645, two({}), 0.5)}${G(275, 640, three({}), 0.5)}`,
      () => `${sand(620)}${G(720, 640, camel({ mine: true, on: G(-6, -172, old({ sit: true, m: 'open', brow: 'up', arm: [70, -100], arm2: [-50, -80] }), 0.9) }), 1.55, -1)}${G(150, 660, one({ mood: 'surprise' }), 1.05)}${G(270, 670, two({ mood: 'surprise' }), 1)}${G(380, 665, three({ mood: 'surprise' }), 1.05)}${N('노인', 740, 30)}`,
      () => `${dune(430, 0.4)}${sand(520)}${herd(4, 760, 520, 125, 0.5, { per: 4 })}${G(560, 680, three({ mood: 'sad', mouth: 'open', brow: 'sad', arm: [84, -170], arm2: [-60, -120] }), 2)}${G(210, 700, old({ m: 'smile', arm: [58, -110], hold: stick }), 1.75)}${N('막내', 560, 240)}${N('노인', 210, 190)}`,
      () => `${sand(610)}${G(420, 680, old({ m: 'open', mood: 'happy', arm: [92, -150], arm2: [-60, -110], hold2: stick }), 1.8)}${line('M590,412 C640,440 680,350 720,290', 6, RED)}${G(960, 650, camel({ mine: true }), 1.6, -1)}${N('노인', 420, 160)}`),
    // 모두 열여덟 마리
    S([13], [], 'day', [0.5, 0.35],
      () => `${dune(280, 0.45)}${sand(290)}${herd(18, 90, 440, 122, 0.47, { dy: 170, last: true })}${ring(1072, 556, 84, 84, RED)}`),
    // 아홉, 여섯, 둘
    S([14, 15, 16], [14, 14, 15], 'day', [0.5, 0.35],
      () => `${sand(250)}${herd(9, 560, 270, 220, 0.72, { per: 3, dy: 190 })}${G(330, 650, one({ mood: 'happy', arm: [80, -150] }), 1.35)}${G(130, 660, old({ m: 'open', arm: [70, -180] }), 1.35)}${N('노인', 130, 290)}${N('첫째', 330, 250)}`,
      () => `${dune(220, 0.4)}${sand(230)}${herd(9, 90, 210, 100, 0.36, { per: 9 })}${G(1050, 232, one({ mood: 'happy' }), 0.6, -1)}${herd(6, 560, 420, 220, 0.78, { per: 3, dy: 215 })}${G(340, 660, two({ mood: 'happy', arm: [84, -150] }), 1.35)}${G(130, 660, old({ m: 'open', arm: [70, -180] }), 1.35)}${N('노인', 130, 290)}`,
      () => `${dune(460, 0.4)}${sand(590)}${G(630, 610, camel({}), 1.05)}${G(960, 640, camel({ c: MID }), 1.05)}${G(370, 670, three({ mood: 'laugh', arm: [70, -200], arm2: [-70, -200] }), 1.6)}${G(150, 670, old({ m: 'open', arm: [70, -180] }), 1.45)}${N('노인', 150, 250)}${N('막내', 370, 330)}`),
    // 남은 한 마리
    S([17, 18, 19], [16, 17, 18], 'day', [0.5, 0.4],
      () => `${P('M-40,-20 H1240 V715 H-40Z', `fill="${TAN}" opacity=".5"`)}${ring(270, 280, 250, 230)}${ring(740, 280, 200, 200)}${ring(1080, 280, 110, 160)}${herd(9, 130, 210, 135, 0.46, { per: 3, dy: 125 })}${Array.from({ length: 6 }, (_, i) => G(660 + (i % 2) * 150, 220 + Math.floor(i / 2) * 118, camel({ c: i % 3 === 1 ? MID : TAN }), 0.46)).join('')}${G(1070, 260, camel({}), 0.5)}${G(1070, 400, camel({ c: MID }), 0.5)}${G(270, 690, one({ mood: 'happy' }), 0.75)}${G(740, 690, two({ mood: 'happy' }), 0.8)}${G(1080, 690, three({ mood: 'happy' }), 0.9)}`,
      () => `${dune(480, 0.4)}${sand(600)}${G(380, 690, three({ mood: 'surprise', mouth: 'open', arm: [92, -160], arm2: [-60, -120] }), 2.2)}${G(910, 650, camel({ mine: true }), 1.45, -1)}${line('M550,150 q0,-40 34,-40 q34,0 34,32 q0,26 -34,40 v22', 11)}${dot(584, 236, 8, K)}${N('막내', 380, 220)}`,
      () => `${sand(620)}${G(840, 670, camel({ mine: true }), 1.65, -1)}${G(330, 720, old({ m: 'laugh', mood: 'happy', arm: [96, -200], arm2: [-60, -110], hold2: stick }), 2)}${A(G(470, 130, P('M0,14 C-22,-4 -16,-20 0,-10 C16,-20 22,-4 0,14Z', ink(RED, 3)), 2), { t: [[0, 0], [0, -14]] })}${N('노인', 330, 130)}`),
    // 휘파람
    S([20], [19], 'dusk', [0.75, 0.35],
      () => `${dot(1090, 340, 96, RED, 'opacity=".75"')}${dune(470, 0.45)}${P('M-40,560 C300,500 560,440 820,450 C980,455 1120,490 1240,520 V715 H-40Z', ink(TAN, 6))}${G(780, 465, camel({ mine: true, walk: true, on: G(-6, -170, old({ sit: true, m: 'smile', mood: 'happy', arm: [60, -70], hold: stick }), 0.76) }), 1.1)}${A([[960, 150], [1030, 110], [1100, 160]].map(([x, y]) => line(`M${x},${y} v-46 l24,-8`, 6) + oval(x - 8, y, 10, 8, K, 1)).join(''), { t: [[0, 0], [8, -12]] })}${[[640, 480], [560, 496], [480, 514], [400, 534], [310, 560], [210, 590]].map(([x, y]) => oval(x, y, 11, 5, MID, 1)).join('')}`),
    // 미안해
    S([21, 22, 23], [20, 20, 21], 'dusk', [0.5, 0.4],
      () => `${dune(420, 0.4)}${herd(5, 120, 460, 220, 0.55, { per: 5 })}${sand(480)}${G(600, 670, one({ mood: 'laugh', arm: [88, -200], arm2: [-88, -200] }), 1.7)}${G(290, 660, two({ mood: 'happy' }), 1.45)}${G(900, 660, three({ mood: 'happy' }), 1.55, -1)}${N('첫째', 600, 130)}`,
      () => `${G(730, 760, two({ mood: 'sad', mouth: 'open', brow: 'sad', arm: [30, -92], arm2: [-30, -92], hd: 6, lean: 8 }), 2.2, -1)}${G(290, 760, one({ mood: 'smile', brow: 'up', arm: [70, -120] }), 1.95)}${N('둘째', 700, 190)}${N('첫째', 290, 110)}`,
      () => `${tent(600, 480, 1)}${sand(480)}${G(470, 680, one({ mood: 'happy', mouth: 'open', arm: [86, -150], arm2: [-60, -110] }), 1.7)}${G(760, 680, two({ mood: 'happy', arm: [86, -150] }), 1.7, -1)}${G(615, 690, three({ mood: 'laugh', arm: [60, -190], arm2: [-60, -190] }), 1.35)}${N('첫째', 470, 140)}${N('둘째', 760, 180)}`),
    S([24, 25], [22, 23], 'late', [0.5, 0.35],
      () => `${st.stars({ n: 40, y1: 300 })}${st.crescent(240, 140, 46)}${P('M-40,470 C260,330 520,360 760,470 C940,540 1100,520 1240,460 V715 H-40Z', ink(MID, 5))}${[[330, 402], [470, 402], [610, 428], [745, 480]].map(([x, y], i) => G(x, y, camel({ walk: true, mine: i === 3 }), 0.5)).join('')}${P('M-40,600 C300,520 800,660 1240,580 V715 H-40Z', ink(TAN, 5))}${tent(1010, 610, 0.7)}`,
      () => `${glow(600, 350, 300, 0.6)}${[['M-40,120 L420,300', L, 470, 330], ['M1240,110 L790,300', TAN, 740, 330], ['M-40,640 L430,430', L, 480, 410], ['M1240,650 L780,430', MID, 730, 410]].map(([d, c, x, y]) => tube(d, 96, c) + oval(x, y, 74, 54, L, 7)).join('')}${line('M530,300 q14,20 4,44 M556,316 q10,16 0,36 M680,300 q-14,20 -4,44 M654,316 q-10,16 0,36', 5)}${G(604, 350, P('M0,34 C-54,-10 -40,-50 0,-26 C40,-50 54,-10 0,34Z', ink(RED, 5)), 1.4)}${rays(600, 340, 180, 5, -130, -50, 44)}`),
  ];
};
