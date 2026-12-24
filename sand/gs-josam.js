// 조삼모사(중국 옛 책 열자·장자, 송나라). ko·en: 단계마다 시작하는 본문 줄 번호
// 저공 — 키 작고 배가 둥근 할아버지, 납작한 헝겊 모자, 세 갈래로 가른 흰 수염, 주먹코, 도토리 주머니 찬 넓은 옷
// 대장원숭이 — 가장 크고 어깨가 벌어짐, 이마의 뾰족 털과 굵은 눈썹, 붉은 목도리    꼬마원숭이 — 조그맣고 귀가 큼, 정수리 털 한 가닥, 왕방울 눈    다른 원숭이들 — 털빛과 볼털이 저마다 다름
import stage from './kit-stage.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, cut, at, fist, feat } = k;
  const TAN = '#c8a05a', MID = '#7d5a30', st = stage(k);
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 3) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const dot = (x, y, r, c = L, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
  const oval = (x, y, rx, ry, c = L, sw = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(c, sw)}/>`;
  const earth = (y = 580, c = K) => P(`M-40,${y} C240,${y - 12} 440,${y + 8} 660,${y} C880,${y - 8} 1060,${y + 8} 1240,${y - 6} V715 H-40Z`, `fill="${c}"`);
  const floor = (y = 590, c = K) => P(`M-40,${y} H1240 V715 H-40Z`, `fill="${c}"`);
  const glow = (x, y, r, o = 0.5) => dot(x, y, r, L, `opacity="${o}"`);
  const blob = (l, c, sw = 2.6) => l.map(([x, y, r]) => dot(x, y, r, c, `stroke="${K}" stroke-width="${sw * 2}"`)).join('') + l.map(([x, y, r]) => dot(x, y, r, c)).join('');
  const rays = (x, y, r, n = 7, a0 = -160, a1 = -20, l = 40, c = K, sw = 8) => A(Array.from({ length: n }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a); return line(`M${(x + r * C).toFixed(1)},${(y + r * S).toFixed(1)} L${(x + (r + l) * C).toFixed(1)},${(y + (r + l) * S).toFixed(1)}`, sw, c); }).join(''), { s: [1, 1.05], o: [x, y] });
  const tube = (d, sw, c) => line(d, sw + 6) + line(d, sw, c);
  const SC = (ko, en, sky, light, ...f) => ({ ko, en, sky, light, draw: () => f[at.step]() }); // 장면 하나: 단계마다 그림 하나
  const wall = (c = TAN, o = 1) => P('M-40,-20 H1240 V715 H-40Z', `fill="${c}" opacity="${o}"`);
  const collar = (c = L) => P('M-14,-153 L8,-112 L0,-106 L-20,-146Z M18,-153 L-6,-104 L2,-98 L24,-146Z', ink(c, 2.4));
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
  const W = (n, x, y, g, s = 1, f = 1, top = 250) => `${G(x, y, g, s, f)}${n ? N(n, x, Math.max(80, y - top * s)) : ''}`; // 인물과 이름표
  const white = P('M-21,3 C-31,-18 -15,-33 4,-33 C23,-33 35,-18 29,3 C26,-10 18,-17 5,-19 C-6,-17 -17,-10 -21,3Z', ink(L, 2.4)) + line('M-13,-23 L-8,-17 M21,-24 L15,-17', 1.8); // 흰머리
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
  const cap = P('M-26,-8 C-28,-22 -22,-32 -10,-36 L22,-36 C32,-30 36,-20 32,-8 C20,-18 -12,-18 -26,-8Z', ink(K, 1.6)) + cut('M-24,-15 C-10,-24 20,-24 31,-15', 2.6) + P('M-10,-36 q14,-12 32,0Z', ink(MID, 2));
  const beard3 = P('M-12,18 C-24,30 -26,50 -22,64 C-10,56 -4,44 -2,34 C0,50 2,62 7,72 C13,62 16,50 17,34 C20,46 26,56 36,62 C40,48 38,30 26,18 C16,26 0,26 -12,18Z', ink(L, 2.4)) + P('M7,9 C0,5 -10,8 -16,18 C-6,18 2,16 7,13 C12,16 20,18 30,18 C24,8 14,5 7,9Z', ink(L, 2));
  const pouch = P('M-34,-88 C-46,-80 -48,-58 -34,-54 C-20,-56 -18,-78 -26,-88Z', ink(RED, 2.4)) + line('M-36,-86 H-24', 4);
  const ju = (o = {}) => doll({ w: 1.5, h: 0.92, c: TAN, c2: MID, face: 'wide', nose: 'big', blush: true, brow: 'white', mood: 'happy', hat: P('M-23,-6 L-32,4 L-26,14 L-20,8Z M29,-6 L38,4 L32,14 L26,8Z', ink(L, 2)) + cap, front: beard3, deco: collar(L) + line('M-31,-98 H33', 9, K) + pouch, ...o });
  const ear = (c) => oval(-28, 0, 13, 15, L, 3) + oval(42, 0, 13, 15, L, 3) + '';
  const mask = P('M7,-14 C-2,-24 -20,-18 -18,-2 C-18,4 -14,6 -14,12 C-14,24 -2,30 7,30 C16,30 28,24 28,12 C28,6 32,4 32,-2 C34,-18 16,-24 7,-14Z', `fill="${L}"`) + dot(4, 8, 1.8, K) + dot(11, 8, 1.8, K);
  const sk = 'M-26,0 C-28,-22 -12,-33 7,-33 C26,-33 42,-22 40,0 C42,22 26,32 7,32 C-12,32 -28,22 -26,0Z';
  const tl = (c) => tube('M-24,-40 C-70,-30 -90,-80 -66,-112 C-50,-124 -44,-104 -58,-98', 8, c);
  const TYPES = {
    boss: { c: MID, W: 50, back: P('M-26,-20 L-44,-10 L-34,0 L-46,12 L-30,16 L-20,30 L34,30 L44,16 L60,12 L48,0 L58,-10 L40,-20Z', ink(MID, 3)) + ear(), top: P('M-14,-26 L-20,-48 L-4,-38 L4,-60 L14,-40 L30,-50 L26,-26Z', ink(K, 2)), skull: sk, face: mask, my: 17, tail: tl(MID), belly: TAN },
    kid: { c: TAN, W: 34, back: oval(-33, -2, 18, 20, L, 3) + oval(47, -2, 18, 20, L, 3), top: line('M6,-30 C2,-44 12,-52 20,-46', 6), skull: sk, face: mask, my: 17, tail: tl(TAN), belly: L },
    m1: { c: TAN, W: 40, back: ear(), top: P('M-8,-30 L2,-44 L8,-32 L18,-42 L22,-28Z', ink(MID, 2)), skull: sk, face: mask, my: 17, tail: tl(TAN), belly: L },
    m2: { c: L, W: 38, back: ear(), top: P('M-20,-22 C-10,-44 24,-44 34,-22 C20,-30 -6,-30 -20,-22Z', ink(MID, 2)), skull: sk, face: mask, my: 17, tail: tl(L), belly: TAN },
    m3: { c: K, W: 40, back: ear(), top: '', skull: sk, face: mask, my: 17, tail: tl(K), belly: MID },
  };
  const boss = (o = {}) => beast('boss', { brow: 'thick', deco: P('M-34,-124 C-20,-108 20,-108 34,-124 L30,-108 C16,-98 -16,-98 -30,-108Z M10,-106 L30,-70 L14,-72 L2,-104Z', ink(RED, 2.6)), ...o });
  const palms = G(-10, -84, oval(0, 0, 12, 19, L, 3), 1, 1, -14) + G(12, -86, oval(0, 0, 12, 19, L, 3) + line('M-3,-14 V-4 M4,-14 V-4', 2.4), 1, 1, 14); // 손뼉: 가슴 앞에 맞댄 두 손바닥
  const kid = (o = {}) => beast('kid', { eyes: 'big', blush: true, ...o });
  const mk = (i, o = {}) => beast(['m1', 'm2', 'm3'][i % 3], { ...o });
  // ── 도토리 ── 가운데 원점, 높이 약 60
  const nut = (x, y, s = 1, c = TAN) => G(x, y, P('M-18,-8 C-20,16 -8,28 0,34 C8,28 20,16 18,-8Z', ink(c, 3.4)) + P('M-22,-6 C-22,-28 22,-28 22,-6 C10,0 -10,0 -22,-6Z', ink(K, 2)) + line('M0,-24 q0,-8 6,-12', 5) + cut('M-10,4 q0,10 4,16', 3), s);
  const nuts = (n, x, y, s = 1, gap = 54, c = TAN) => Array.from({ length: n }, (_, i) => nut(x + (i - (n - 1) / 2) * gap * s, y, s, c)).join('');
  const sunI = (x, y, r) => dot(x, y, r, L, `stroke="${RED}" stroke-width="${r * 0.22}"`) + rays(x, y, r * 1.35, 10, 0, 324, r * 0.4, RED, 7);
  const moonI = (x, y, r) => dot(x, y, r, K) + dot(x + r * 0.42, y - r * 0.2, r * 0.82, MID);
  // 아침·저녁 두 판: 왼쪽 해, 오른쪽 달
  const deal = (a, b) => `${P('M80,70 H590 V560 H80Z', ink(L, 9))}${P('M610,70 H1120 V560 H610Z', ink(MID, 9))}${sunI(180, 170, 48)}${dot(1020, 170, 50)}${dot(1040, 158, 42, MID)}${a > 3 ? nuts(2, 335, 280, 1.75) + nuts(2, 335, 420, 1.75) : nuts(3, 335, 350, 1.75, 70)}${b > 3 ? nuts(2, 865, 280, 1.75) + nuts(2, 865, 420, 1.75) : nuts(3, 865, 350, 1.75, 70)}`;
  // ── 마당 ── 흙담과 둥근 문, 기와지붕
  const house = (x, y, s) => G(x, y, P('M-190,0 V-120 H190 V0Z', ink(TAN, 5)) + P('M-250,-104 C-206,-118 -176,-160 -160,-196 H160 C176,-160 206,-118 250,-104 C160,-120 -160,-120 -250,-104Z', `fill="${K}" stroke="${L}" stroke-width="2"`) + cut('M-150,-128 L-134,-188 M-76,-126 L-66,-190 M0,-124 V-190 M76,-126 L66,-190 M150,-128 L134,-188', 3) + P('M-40,0 V-88 H40 V0Z', ink(L, 4)) + line('M0,-88 V0', 4) + P('M-140,-34 V-82 H-76 V-34Z M76,-34 V-82 H140 V-34Z', ink(L, 4)) + line('M-118,-82 V-34 M-98,-82 V-34 M98,-82 V-34 M118,-82 V-34', 3), s);
  const fence = (y = 470) => `${P(`M-40,${y} V${y - 96} H1240 V${y}Z`, ink(L, 5))}${P(`M-40,${y - 92} V${y - 118} H1240 V${y - 92}Z`, `fill="${K}"`)}${line(`M-40,${y - 104} H1240`, 4, L, 'stroke-dasharray="30 14"')}`;
  const oak = (x, y, s, n = 3) => G(x, y, line('M0,0 C-8,-80 8,-140 -4,-200 M0,-120 C40,-150 60,-180 80,-210 M-2,-150 C-40,-170 -60,-190 -80,-220', 22) + blob([[-80, -240, 52], [0, -280, 64], [84, -236, 54], [10, -210, 50]], MID, 3.4) + [[-70, -200], [60, -190], [4, -240], [-30, -270], [100, -250], [50, -290], [-90, -250]].slice(0, n).map(([a, b]) => nut(a, b, 0.62)).join(''), s);
  const pot = (x, y, s, inner = '') => G(x, y, P('M-70,-130 C-110,-90 -100,-20 -60,0 H60 C100,-20 110,-90 70,-130Z', ink(MID, 5)) + oval(0, -130, 72, 18, K, 4) + inner + line('M-88,-70 q88,26 176,0', 4, L), s);
  const heap = (x, y, s = 1) => [[-81, 0], [-27, 0], [27, 0], [81, 0], [-54, -44], [0, -44], [54, -44]].map(([a, b]) => nut(x + a * s, y + b * s, s)).join('');
  return [
    SC([0, 1, 2], [0, 1, 1], 'day', [0.5, 0.35],
      () => `${glow(600, 330, 330)}${G(730, 560, kid({ mood: 'happy', arm: [48, -110], arm2: [-56, -150] }), 1.3, -1)}${G(560, 850, ju({ mouth: 'laugh', arm: [50, -112], arm2: [-50, -92] }), 2.5)}`,
      () => `${fence(430)}${P('M-40,430 H1240 V715 H-40Z', `fill="${TAN}"`)}${house(600, 440, 1.3)}${oak(1090, 470, 1, 3)}${[[120, 540, 0], [270, 620, 1], [430, 560, 2], [900, 560, 1], [1040, 630, 0]].map(([x, y, i], j) => A(G(x, y, mk(i, { mood: j % 2 ? 'happy' : 'smile', sit: j % 2 === 0, arm: j % 2 ? [50, -150] : [44, -80] }), 0.75, j > 2 ? -1 : 1), { t: [[0, 0], [0, j % 2 ? -14 : 0]] })).join('')}${G(600, 640, ju({ arm: [50, -92] }), 0.95)}${G(780, 600, boss({ mood: 'smile' }), 0.85, -1)}${G(700, 650, kid({ mood: 'happy' }), 0.55, -1)}`,
      () => `${glow(600, 330, 330)}${floor(600, TAN)}${G(260, 640, mk(0, { sit: true, mood: 'happy', arm: [14, -106], arm2: [-14, -100], front: G(7, 40, nut(0, 0, 0.75)) }), 1.7)}${G(600, 650, mk(1, { sit: true, mood: 'happy', eyes: 'happy', arm: [12, -106], arm2: [-14, -100], front: G(7, 40, nut(0, 0, 0.75)) }), 1.8)}${G(940, 640, mk(2, { sit: true, mood: 'happy', arm: [14, -106], arm2: [-14, -100], front: G(7, 40, nut(0, 0, 0.75)) }), 1.7)}${[[420, 650], [770, 640], [1080, 650]].map(([x, y]) => nut(x, y, 0.8)).join('')}`),
    SC([3, 4], [2, 3], 'dusk', [0.5, 0.35],
      () => `${earth(600)}${oak(600, 610, 1.55, 2)}${[[430, 590], [740, 600], [820, 590]].map(([x, y]) => G(x, y, P('M-20,0 C-10,-14 10,-14 20,0 C10,8 -10,8 -20,0Z', ink(MID, 2.4)))).join('')}${G(270, 650, mk(0, { mood: 'sad', hd: -10, arm: [50, -150] }), 1)}${G(950, 650, mk(1, { mood: 'sad', hd: -10 }), 1, -1)}`,
      () => `${wall(TAN, 0.4)}${floor(620, MID)}${pot(850, 660, 2, nut(-20, -128, 0.6) + nut(22, -126, 0.6))}${W('저공', 400, 780, ju({ mood: 'sad', eyes: 'dot', mouth: 'sad', arm: [30, -100], arm2: [-50, -92], hd: 6 }), 2.2, 1, 245)}`),
    SC([5, 6], [4, 4], 'day', [0.5, 0.35],
      () => `${fence(400)}${P('M-40,400 H1240 V715 H-40Z', `fill="${TAN}"`)}${W('저공', 600, 560, ju({ mouth: 'open', arm: [70, -190], arm2: [-70, -190] }), 1.45, 1, 245)}${[[90, 0, 1], [230, 1, 1], [370, 2, 1], [830, 1, -1], [970, 0, -1], [1110, 2, -1]].map(([x, i, f], j) => A(G(x, 640 - (j % 3 === 1 ? 20 : 0), mk(i, { walk: true, mood: 'smile' }), 0.82, f), { t: [[0, 0], [f * 14, 0]] })).join('')}`,
      () => `${deal(3, 4)}${G(600, 700, ju({ mood: 'smile', mouth: 'open', arm: [72, -172], arm2: [-72, -172] }), 1.15)}${N('저공', 600, 430)}`),
    SC([7, 8, 9], [5, 6, 7], 'day', [0.5, 0.35],
      () => `${glow(600, 330, 330)}${rays(600, 330, 260, 9, -170, -10, 40, RED, 9)}${W('대장원숭이', 600, 740, boss({ mood: 'angry', brow: 'angry', mouth: 'laugh', open: true, arm: [96, -150], arm2: [-96, -150] }), 2.5, 1, 232)}`,
      () => `${glow(600, 330, 330)}${W('꼬마원숭이', 600, 700, kid({ mood: 'sad', brow: 'sad', mouth: 'open', arm: [20, -66], arm2: [-20, -66] }), 2.5, 1, 215)}`,
      () => `${P('M-40,560 H1240 V715 H-40Z', `fill="${TAN}"`)}${[[120, 540, 0], [320, 470, 1], [520, 560, 2], [900, 460, 0], [1090, 550, 1]].map(([x, y, i], j) => A(G(x, y, mk(i, { mood: 'angry', open: true, arm: [70, -170], arm2: [-70, -170], walk: true }), 1.05), { t: [[0, j % 2 ? 20 : 0], [0, j % 2 ? -14 : 30]] })).join('')}${A(G(710, 570, boss({ mood: 'angry', open: true, brow: 'angry', arm: [90, -170], arm2: [-90, -170] }), 1.25), { t: [[0, 0], [0, -26]] })}`),
    SC([10, 11], [8, 9], 'day', [0.5, 0.35],
      () => `${glow(600, 330, 330)}${W('저공', 520, 850, ju({ mood: 'smile', eyes: 'shut', arm: [20, -126], arm2: [-50, -92], hd: -4 }), 2.6, 1, 240)}${st.thought(nut(890, 236, 2.4), { x: 890, y: 240, r: 120, from: [660, 330] })}`,
      () => `${deal(4, 3)}${G(600, 700, ju({ mood: 'happy', mouth: 'open', arm: [72, -172], arm2: [-72, -172] }), 1.15)}${N('저공', 600, 430)}`),
    SC([12, 13, 14], [10, 11, 12], 'day', [0.5, 0.35],
      () => `${glow(600, 330, 330)}${W('대장원숭이', 420, 740, boss({ mood: 'laugh', open: true, arm: [80, -160], arm2: [-70, -90] }), 2.2, 1, 232)}${nuts(4, 840, 330, 1.5, 66)}${rays(988, 330, 66, 5, -140, -40, 34, RED, 8)}`,
      () => `${earth(620)}${G(420, 760, ju({ mouth: 'laugh', arm: [50, -92], arm2: [-54, -92] }), 1.9)}${A(W('꼬마원숭이', 800, 640, kid({ mood: 'laugh', open: true, arm: [60, -170], arm2: [-60, -170] }), 1.6, -1, 215), { t: [[0, 0], [0, -34]] })}`,
      () => `${P('M-40,560 H1240 V715 H-40Z', `fill="${TAN}"`)}${[[110, 590, 1], [300, 640, 2], [900, 640, 0], [1090, 590, 2]].map(([x, y, i], j) => G(x, y, mk(i, { mood: 'happy', open: true, arm: [26, -72], arm2: [-24, -70], deco: palms, walk: true }), 1.25)).join('')}${G(500, 620, boss({ mood: 'happy', open: true, arm: [28, -72], arm2: [-26, -70], deco: P('M-34,-124 C-20,-108 20,-108 34,-124 L30,-108 C16,-98 -16,-98 -30,-108Z', ink(RED, 2.6)) + palms }), 1.4)}${G(720, 640, kid({ mood: 'laugh', open: true, arm: [26, -72], arm2: [-24, -70], deco: palms }), 1.2)}${[[110, 450], [300, 500], [500, 462], [720, 510], [900, 500], [1090, 450]].map(([x, y]) => line(`M${x - 62},${y + 56} l-24,-16 M${x + 62},${y + 56} l24,-16`, 7, RED)).join('')}`),
    SC([15, 16], [13, 14], 'day', [0.5, 0.4],
      () => `${P('M60,60 H1140 V640 H60Z', ink(L, 7))}${sunI(170, 160, 40)}${nuts(3, 380, 165, 1.3, 78)}${dot(690, 160, 42, MID)}${dot(708, 148, 36)}${nuts(4, 920, 165, 1.15, 76, MID)}${line('M120,300 H1080', 7, MID)}${nuts(3, 328, 440, 1.7, 80)}${nuts(4, 804, 440, 1.7, 80, MID)}${line('M150,540 C150,580 580,540 600,590 C620,540 1050,580 1050,540', 8, RED)}`,
      () => `${P('M60,60 H1140 V640 H60Z', ink(L, 7))}${sunI(160, 160, 40)}${nuts(4, 390, 165, 1.15, 76)}${dot(730, 160, 42, MID)}${dot(748, 148, 36)}${nuts(3, 950, 165, 1.3, 78, MID)}${line('M120,300 H1080', 7, MID)}${nuts(4, 396, 440, 1.7, 80)}${nuts(3, 872, 440, 1.7, 80, MID)}${line('M150,540 C150,580 580,540 600,590 C620,540 1050,580 1050,540', 8, RED)}`),
    SC([17, 18, 19, 20], [15, 16, 17, 18], 'dusk', [0.5, 0.35],
      () => `${earth(610)}${G(820, 660, boss({ sit: true, mood: 'smile', arm: [30, -70] }), 1.7, -1)}${W('꼬마원숭이', 400, 660, kid({ mood: 'smile', mouth: 'open', hd: -6, arm: [70, -110] }), 1.45, 1, 215)}`,
      () => `${floor(560, TAN)}${W('대장원숭이', 600, 590, boss({ sit: true, mood: 'smile', eyes: 'big', brow: 'up', mouth: 'oh', arm: [50, -30], arm2: [-60, -66] }), 2.1, 1, 200)}${nuts(7, 600, 640, 1.1, 92)}`,
      () => `${floor(600, TAN)}${G(1010, 640, boss({ sit: true, mood: 'surprise', eyes: 'dot', brow: 'up' }), 1.3, -1)}${W('꼬마원숭이', 480, 690, kid({ mood: 'smile', mouth: 'open', brow: 'up', arm: [84, -150], arm2: [-50, -60] }), 2.35, 1, 215)}${nuts(7, 830, 200, 0.75, 70)}`,
      () => `${glow(600, 330, 330)}${W('대장원숭이', 600, 740, boss({ mood: 'laugh', open: true, blush: true, sweat: true, arm: [58, -186], arm2: [-60, -80], hd: 6 }), 2.45, 1, 232)}`),
    SC([21, 22], [19, 19], 'dusk', [0.5, 0.35],
      () => `${fence(420)}${P('M-40,420 H1240 V715 H-40Z', `fill="${TAN}"`)}${W('저공', 600, 770, ju({ mouth: 'laugh', arm: [74, -120], arm2: [-74, -120] }), 2.1, 1, 245)}${G(860, 660, kid({ mood: 'happy' }), 1.25, -1)}${G(330, 670, boss({ mood: 'happy' }), 1.25)}`,
      () => `${fence(420)}${P('M-40,420 H1240 V715 H-40Z', `fill="${TAN}"`)}${W('저공', 1010, 660, ju({ mouth: 'laugh' }), 1.25, -1, 245)}${[[120, 0], [290, 1], [700, 2], [850, 0]].map(([x, i], j) => G(x, 640, mk(i, { mood: 'smile', brow: 'sad', blush: true, arm: [40, -186], arm2: [-44, -76] }), 1.05)).join('')}${G(490, 650, boss({ mood: 'smile', brow: 'sad', blush: true, arm: [52, -190], arm2: [-60, -76] }), 1.4)}`),
    SC([23, 24, 26], [20, 21, 22], 'dawn', [0.5, 0.4],
      () => st.split(`${earth(610)}${sunI(150, 130, 50)}${G(300, 640, mk(0, { sit: true, mood: 'smile' }), 1.4)}${nuts(3, 300, 270, 1.2, 74)}`, `${P('M560,-40 H1240 V715 H560Z', `fill="${MID}" opacity=".7"`)}${earth(610)}${P('M1053.8,80.2 A50,50 0 1 0 1094,153.8 A42,42 0 1 1 1053.8,80.2Z', `fill="${L}"`)}${G(900, 640, mk(0, { sit: true, mood: 'smile' }), 1.4, -1)}${nuts(4, 890, 270, 1.2, 66)}`, { x: 600, slant: 30 }),
      () => `${glow(600, 330, 330)}${earth(620)}${line('M600,620 V200', 18, MID)}${line('M250,210 H950', 16)}${dot(600, 200, 20, RED, `stroke="${K}" stroke-width="4"`)}${[250, 950].map((x, i) => line(`M${x},210 L${x - 130},440 M${x},210 L${x + 130},440`, 5) + P(`M${x - 160},436 H${x + 160} C${x + 130},510 ${x - 130},510 ${x - 160},436Z`, ink(TAN, 5)) + (i ? nuts(4, x, 400, 0.85, 62) + nuts(3, x, 348, 0.85, 62, MID) : nuts(4, x, 400, 0.85, 62, MID) + nuts(3, x, 348, 0.85, 62))).join('')}`,
      () => `${glow(600, 330, 330)}${W('', 480, 690, kid({ mood: 'happy', arm: [80, -110], arm2: [-56, -170] }), 2.3)}${heap(860, 560, 1.5)}${floor(630, TAN)}`),
  ];
};
