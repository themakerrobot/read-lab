// 순망치한(중국 춘추 시대). ko·en: 단계마다 시작하는 본문 줄 번호
// 진나라 왕 — 껑충한 큰 키, 네모지고 긴 얼굴, 숯검정 눈썹에 뾰족한 검은 수염, 검은 옷과 붉은 띠    우나라 왕 — 땅딸막하고 배가 둥긂, 볼이 발그레, 짧은 콧수염, 환한 옷
// 궁지기 — 마르고 볼이 홀쭉함, 흰 눈썹과 긴 흰 수염, 낮은 두건, 늘 홀을 가슴에 듦    사신 — 실눈에 말려 올라간 콧수염, 뾰족하게 솟은 모자, 소매 넓은 옷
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
  const rays = (x, y, r, n = 7, a0 = -160, a1 = -20, l = 40, c = K, sw = 8) => A(Array.from({ length: n }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a); return line(`M${(x + r * C).toFixed(1)},${(y + r * S).toFixed(1)} L${(x + (r + l) * C).toFixed(1)},${(y + (r + l) * S).toFixed(1)}`, sw, c); }).join(''), { s: [1, 1.05], o: [x, y] });
  const puff = (x, y, s, c = L) => G(x, y, blob([[-50, 0, 26], [-20, -18, 32], [20, -14, 30], [52, 2, 24], [0, 8, 34]], c, 2.6), s);
  const wet = (y, c = MID, o = 0.85) => `${P(`M-40,${y} Q120,${y - 12} 280,${y} T600,${y} T920,${y} T1240,${y} V715 H-40Z`, `fill="${c}" opacity="${o}"`)}${cut(`M90,${y + 34} q40,-10 90,0 M420,${y + 58} q50,-12 110,0 M760,${y + 30} q40,-10 90,0 M1000,${y + 62} q40,-10 90,0`, 5)}`;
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
  const box = (x, y, w, h, c = TAN, sw = 4) => P(`M${x},${y} h${w} v${h} h${-w}Z`, ink(c, sw));
  const beard = (c = L, l = 60) => P(`M-9,18 C-15,34 -4,${l - 8} 6,${l} C17,${l - 8} 25,34 20,18 C12,25 1,25 -9,18Z`, ink(c, 2.4)) + line(`M3,31 q1,${l * 0.24} 3,${l * 0.42} M12,30 q0,${l * 0.2} -2,${l * 0.36}`, 1.8, c === K ? L : K);
  // 쓰개: 머리 가운데가 원점
  const mian = (c = K, b = L) => P('M-21,-13 L-17,-34 H25 L29,-13 C15,-20 -7,-20 -21,-13Z', ink(c, 2)) + P('M-38,-33 L-28,-45 H36 L46,-33Z', ink(c, 2)) + [-34, -26, 34, 42].map((x) => line(`M${x},-32 V-10`, 2) + dot(x, -24, 3, b, `stroke="${K}" stroke-width="1.4"`) + dot(x, -15, 3, b, `stroke="${K}" stroke-width="1.4"`)).join(''); // 임금 면류관
  const guan = (c = TAN) => line('M-20,-40 L30,-46', 4) + P('M-10,-28 L-13,-52 C-4,-58 14,-58 22,-52 L18,-28Z', ink(c, 2.4)) + line('M4,-55 V-30', 2); // 상투관과 비녀
  const cap = (c = MID) => P('M-22,-9 C-28,-34 -12,-46 6,-46 C24,-46 36,-32 30,-9 C16,-18 -8,-18 -22,-9Z', ink(c, 2.4)) + line('M-14,-20 C-10,-34 2,-40 10,-42 M20,-20 C18,-30 12,-38 6,-42', 2, c === K ? L : K); // 부드러운 두건
  const helm = (c = MID, r = RED) => P('M4,-44 C-6,-62 6,-74 18,-70 C14,-60 10,-54 6,-44Z', ink(r, 2)) + P('M-23,-6 C-30,-36 -8,-47 4,-47 C18,-47 38,-34 31,-6 C16,-16 -8,-16 -23,-6Z', ink(c, 2.6)) + P('M-23,-8 C-30,6 -28,18 -20,24 L-15,2Z M31,-8 C38,6 36,18 28,24 L23,2Z', ink(c, 2.2)) + line('M4,-46 V-15', 2); // 투구
  // 곳·물건: 바닥 가운데가 원점
  const roof = (w, h, y = 0) => P(`M${-w - 34},${y - 14} C${-w - 6},${y - 4} ${-w},${y - h * 0.5} ${-w * 0.62},${y - h} H${w * 0.62} C${w},${y - h * 0.5} ${w + 6},${y - 4} ${w + 34},${y - 14} C${w + 10},${y + 10} ${-w - 10},${y + 10} ${-w - 34},${y - 14}Z`, `fill="${K}" stroke="${L}" stroke-width="2"`) + cut([-0.6, -0.3, 0, 0.3, 0.6].map((t) => `M${(t * w * 0.7).toFixed(1)},${y - h + 6} L${(t * w * 1.3).toFixed(1)},${y - 6}`).join(' '), 2.6);
  const flag = (x, y, c = RED, h = 80) => G(x, y, line(`M0,0 V${-h}`, 6) + A(P(`M0,${-h} L52,${-h + 14} L0,${-h + 32}Z`, ink(c, 3)), { s: [1, 0.88], o: [0, -h] }));
  const castle = (c = TAN, fl = RED) => `${flag(0, -196, fl, 70)}${P('M-170,0 L-156,-104 H156 L170,0Z', ink(c, 4))}${line('M-156,-112 H156', 14, K, 'stroke-dasharray="18 22"')}${line('M-160,-70 H-60 M60,-70 H160 M-164,-36 H-60 M60,-36 H164', 2.4)}${P('M-40,0 V-50 C-40,-90 40,-90 40,-50 V0Z', ink(K, 3))}${box(-84, -160, 168, 46, L)}${line('M-50,-160 v46 M-16,-160 v46 M16,-160 v46 M50,-160 v46', 3)}${roof(92, 50, -156)}`;
  const drape = (c = MID) => P('M-40,-20 H1240 V34 Q1180,84 1120,44 Q1040,96 960,44 Q880,96 800,44 Q700,96 600,44 Q500,96 400,44 Q320,96 240,44 Q160,96 80,44 Q20,84 -40,34Z', ink(c, 5)); // 궁궐 휘장
  const hall = (y = 600, dc = MID) => `${wall(TAN, 0.4)}${[60, 1140].map((x) => box(x - 24, 0, 48, y, MID, 4)).join('')}${drape(dc)}${floor(y, MID)}${cut(`M-40,${y + 34} H1240`, 3)}`;
  const seat = (c = MID) => `${box(-86, -196, 172, 190, c, 5)}${line('M-64,-174 H64 V-60 H-64Z', 3, c === K ? L : K)}${dot(0, -196, 13, RED)}${box(-110, -46, 220, 46, K, 3)}`; // 등받이 높은 임금 자리
  const earth = (y = 580, c = K) => P(`M-40,${y} C240,${y - 12} 440,${y + 8} 660,${y} C880,${y - 8} 1060,${y + 8} 1240,${y - 6} V715 H-40Z`, `fill="${c}"`);
  const tuft = (x, y, s = 1, c = K) => G(x, y, line('M-14,0 q-4,-20 -14,-28 M0,0 V-38 M12,0 q4,-20 14,-30', 4.4, c), s);
  const jin = (o = {}) => doll({ w: 1.22, h: 1.16, c: K, c2: K, face: 'long', brow: 'thick', stache: 'droop', front: P('M-4,20 L6,52 L17,20 C10,26 3,26 -4,20Z', ink(K, 1.6)), hat: mian(K, RED), deco: collar(RED) + line('M-25,-99 H28', 9, RED), ...o, ...wrap(K, o) });
  const yu = (o = {}) => doll({ w: 1.62, h: 0.9, c: TAN, c2: TAN, face: 'wide', brow: 'up', blush: true, stache: 'short', hat: mian(MID, L), deco: collar(L) + P('M-31,-106 H35 V-92 H-32Z', ink(MID, 2.4)), low: o.sit ? '' : line('M-46,-34 q12,-12 22,0 q12,-12 22,0 q12,-12 22,0 q12,-12 22,0', 3), ...o, ...wrap(TAN, o) });
  const slab = P('M-9,8 L-13,-62 H13 L9,8Z', ink(L, 3));
  const gong = (o = {}) => doll({ w: 0.98, h: 1.06, c: MID, c2: MID, face: 'hollow', brow: 'white', hair: 'side', hat: cap(TAN), front: beard(L, 66), deco: collar(L) + line('M-20,-99 H23', 7, TAN), arm: [20, -118], hold: slab, ...o, ...wrap(MID, { arm: [20, -118], hold: slab, ...o }) });
  const env = (o = {}) => doll({ w: 1.04, h: 1.02, c: L, c2: MID, face: 'slim', brow: 'up', eyes: 'happy', stache: 'curl', hair: 'up', hat: P('M-18,-22 L-4,-66 L14,-66 L26,-22 C14,-28 -6,-28 -18,-22Z', ink(K, 2)) + line('M-14,-32 H23', 3, L), deco: collar(MID) + line('M-20,-99 H23', 7, RED), ...o, ...wrap(L, o) });
  const jade = (s = 1) => `<g transform="scale(${s})">${dot(0, 0, 40, L, `stroke="${K}" stroke-width="5"`)}${dot(0, 0, 27, TAN, 'opacity=".5"')}${dot(0, 0, 13, MID, `stroke="${K}" stroke-width="4"`)}${line('M0,40 V64 M-7,64 V84 M7,64 V84', 5, RED)}</g>`;
  const shine = (x, y, r) => rays(x, y, r, 9, -170, -10, 34, RED, 7);
  const steed = (o = {}) => an.horse({ white: true, saddle: true, ...o });
  const guard = (x, y, s, i = 0, f = 1) => W('', x, y, doll({ skirt: false, walk: true, w: 1 + (i % 2) * 0.16, h: 0.94 + (i % 3) * 0.06, c: MID, c2: K, face: ['egg', 'wide', 'slim'][i % 3], brow: ['thick', 'soft', 'up'][i % 3], mouth: 'flat', hat: helm(i % 2 ? TAN : MID), deco: collar(L), arm: [50, -120], hold: line('M0,-150 V108', 7) + P('M-9,-146 L0,-184 L9,-146Z', ink(L, 2.6)) }), s, f);
  const kid = (o = {}) => doll({ skirt: false, w: 0.96, h: 0.8, c: TAN, c2: MID, face: 'kid', hair: 'kid', blush: true, big: 1.7, hat: oval(-14, -34, 9, 9, K, 2) + oval(22, -34, 9, 9, K, 2), deco: collar(L), ...o });
  // 커다란 입: 입술 있음·없음
  const mouth = (lips = 1) => `${lips ? P('M-250,0 C-190,-120 -80,-150 0,-104 C80,-150 190,-120 250,0 C170,140 -170,140 -250,0Z', ink(RED, 8)) : P('M-250,0 C-190,-120 -80,-150 0,-104 C80,-150 190,-120 250,0 C170,140 -170,140 -250,0Z', `fill="none" stroke="${MID}" stroke-width="6" stroke-dasharray="10 18"`)}${P('M-196,2 C-120,-66 120,-66 196,2 C120,72 -120,72 -196,2Z', ink(K, 5))}${[-120, -72, -24, 24, 72, 120].map((x) => { const h = 40 - Math.abs(x) / 7; return box(x - 23, 2 - h, 46, h - 2, L, 4) + box(x - 23, 4, 46, h - 4, L, 4); }).join('')}`;
  const gust = (x, y, s = 1, f = 1) => G(x, y, A(line('M0,0 C60,-20 120,14 180,-6 C220,-20 214,-54 186,-50 C168,-46 172,-24 190,-26 M20,36 C80,22 140,50 210,30', 8, MID), { t: [[0, 0], [16, 4]] }), s, f);
  const hills = (y = 560) => P(`M-40,${y} C100,${y - 150} 380,${y - 150} 520,${y - 10} C620,${y + 10} 660,${y - 10} 720,${y - 20} C860,${y - 140} 1100,${y - 140} 1240,${y} V715 H-40Z`, `fill="${MID}"`);
  return [
    SC([0, 1], [0, 1], 'day', [0.5, 0.3],
      () => `${st.mtRidge({ op: 0.3, y: 430 })}${hills()}${G(250, 462, castle(TAN, RED), 0.95)}${G(960, 456, castle(L, MID), 0.85)}${line('M300,474 C420,560 700,600 900,470', 26, L)}${tuft(560, 640, 1.2, L)}`,
      () => `${G(150, 430, castle(TAN, RED), 0.62)}${G(1060, 430, castle(L, MID), 0.58)}${P('M-40,430 H1240 V715 H-40Z', `fill="${TAN}"`)}${W('', 400, 640, doll({ skirt: false, w: 1.1, c: MID, c2: K, face: 'round', mood: 'happy', hat: cap(L), deco: collar(L), arm: [80, -130], arm2: [60, -96] }), 1.45)}${W('', 780, 640, doll({ skirt: false, w: 1, h: 1.06, c: L, c2: MID, face: 'egg', mood: 'laugh', hair: 'up', hat: bun(K, L), deco: collar(MID), arm: [80, -130], arm2: [60, -96] }), 1.45, -1)}${P('M480,440 H700 L676,560 H504Z', ink(MID, 5))}${line('M490,480 H690 M498,520 H682', 4, TAN)}${blob([[520, 430, 24], [566, 416, 28], [616, 414, 28], [662, 430, 24]], L, 3)}`),
    SC([2, 3], [2, 3], 'dusk', [0.5, 0.3],
      () => `${G(630, 560, castle(MID, K), 2.5)}${earth(566)}${G(150, 600, castle(TAN, RED), 0.42)}${G(1070, 600, castle(L, MID), 0.4)}${[260, 960].map((x) => tuft(x, 590)).join('')}`,
      () => `${wall(TAN, 0.4)}${P('M430,90 H1140 V560 H430Z', ink(L, 7))}${line('M430,90 V560 M1140,90 V560', 18)}${G(560, 250, castle(MID, K), 0.55)}${G(790, 370, castle(TAN, RED), 0.45)}${G(1020, 500, castle(L, MID), 0.45)}${line('M600,270 C660,330 690,330 730,370 M850,390 C900,420 920,460 950,480', 9, RED, 'stroke-dasharray="6 18"')}${W('진나라왕', 240, 830, jin({ mood: 'angry', mouth: 'smile', arm: [88, -170], arm2: [-40, -90] }), 2.2)}`),
    SC([4], [], 'dusk', [0.6, 0.35],
      () => `${st.thought(G(720, 370, steed(), 0.85) + G(920, 210, jade(1.15)), { x: 800, y: 270, r: 220, ry: 200, from: [450, 330] })}${W('진나라왕', 280, 850, jin({ mood: 'happy', mouth: 'grin', arm: [30, -170], arm2: [-44, -92] }), 2.3)}`),
    SC([5], [4], 'day', [0.45, 0.35],
      () => `${st.mtRidge({ op: 0.3, y: 450 })}${G(1000, 540, castle(TAN, RED), 0.95)}${earth(560, TAN)}${W('사신', 560, 630, env({ walk: true, mood: 'happy', arm: [60, -120], arm2: [-66, -130], hold: box(-34, -30, 68, 34, RED, 3) + G(0, -58, jade(0.62)) }), 1.3)}${G(260, 636, steed({ walk: true }), 1.2)}${line('M362,452 C420,470 450,470 476,464', 5, RED)}${rays(640, 400, 60, 5, -150, -30, 26, RED, 6)}`),
    SC([6, 7], [5, 6], 'day', [0.5, 0.35],
      () => `${hall(600)}${G(900, 604, seat(), 1.3)}${W('우나라왕', 900, 590, yu({ sit: true, mood: 'smile' }), 1.35, -1, 205)}${W('사신', 400, 650, env({ mood: 'happy', lean: 24, hd: 6, arm: [50, -150], arm2: [36, -150] }), 1.35)}`,
      () => `${wall(TAN, 0.3)}${G(890, 780, steed({ hd: 6 }), 2.1, -1)}${W('사신', 300, 830, env({ mood: 'laugh', arm: [84, -176], arm2: [30, -120], hold: '' }), 2.15)}${G(510, 420, jade(1.5))}${shine(510, 400, 80)}`),
    SC([8], [7], 'day', [0.5, 0.35],
      () => `${glow(600, 330, 340)}${W('우나라왕', 600, 780, yu({ mood: 'laugh', arm: [48, -178], arm2: [-48, -178] }), 2.6, 1, 235)}${G(750, 270, jade(1.5))}${shine(750, 260, 80)}`),
    SC([9, 11], [8, 9], 'day', [0.5, 0.35],
      () => `${hall(600)}${G(980, 604, seat(), 1.15)}${W('우나라왕', 980, 592, yu({ sit: true, mood: 'surprise', eyes: 'dot', arm: [30, -110], hold: jade(0.55) }), 1.2, -1, 205)}${W('궁지기', 420, 690, gong({ mood: 'sad', brow: 'white', mouth: 'open', arm2: [-68, -150] }), 1.75)}`,
      () => `${wall(TAN, 0.35)}${W('우나라왕', 620, 780, yu({ mood: 'talk', hd: 8, arm2: [-66, -150], arm: [40, -116], hold: jade(0.8) }), 2.5, 1, 235)}`),
    SC([12, 13, 14], [10, 11, 12], 'day', [0.6, 0.35],
      () => `${G(760, 300, mouth(1), 1.45)}${W('궁지기', 200, 830, gong({ mood: 'talk', arm2: [-40, -90], arm: [70, -178] }), 1.95)}`,
      () => `${G(790, 330, mouth(0), 1.3)}${gust(470, 160, 1.1)}${gust(560, 540, 1.1)}${A([420, 1130].map((x) => line(`M${x},300 l16,16 l-16,16 l16,16`, 7, MID)).join(''), { t: [[0, 0], [8, 0]] })}${W('궁지기', 200, 830, gong({ mood: 'sad', eyes: 'tight', brow: 'white', arm: [16, -120], arm2: [-10, -118], hold: '' }), 1.95)}`,
      () => `${earth(600, MID)}${G(560, 600, castle(L, MID), 1, 1, 24)}${line('M430,300 q40,-60 110,-66 M400,360 q10,-30 24,-44', 8, MID)}${G(910, 606, castle(TAN, RED), 1, 1, 7)}${line('M1120,300 q36,30 44,80', 8, MID)}${W('궁지기', 210, 830, gong({ mood: 'sad', brow: 'white', mouth: 'open', arm: [78, -170], arm2: [-50, -170] }), 1.95)}`),
    SC([15], [], 'day', [0.5, 0.35],
      () => `${hall(610)}${G(420, 614, seat(), 1.7)}${W('우나라왕', 420, 596, yu({ sit: true, mood: 'happy', arm2: [-76, -160], arm: [34, -100], hold: jade(0.7) }), 1.8, 1, 205)}${W('궁지기', 960, 660, gong({ mood: 'sad', brow: 'white', kneel: true, hd: 6 }), 1.35, -1, 200)}`),
    SC([16], [13], 'dusk', [0.35, 0.4],
      () => `${wall(TAN, 0.35)}${floor(640, MID)}${G(250, 680, steed(), 1.6)}${W('우나라왕', 600, 720, yu({ mood: 'happy', eyes: 'happy', hd: -12, arm: [34, -128], arm2: [-20, -120], hold: jade(1.15) }), 1.8, -1)}${W('궁지기', 980, 680, gong({ mood: 'sad', brow: 'white', hd: 8 }), 1.35, -1)}`),
    SC([17], [], 'dusk', [0.5, 0.35],
      () => `${glow(600, 330, 330)}${W('궁지기', 600, 860, gong({ mood: 'sad', brow: 'white', eyes: 'shut', mouth: 'oh', hd: 8, arm: [20, -112] }), 2.75, 1, 238)}${puff(790, 420, 0.7)}${puff(890, 390, 0.4)}`),
    SC([18], [14], 'dusk', [0.75, 0.4],
      () => `${st.mtRidge({ op: 0.35, y: 440 })}${G(200, 470, castle(TAN, RED), 0.75)}${P('M-40,470 C300,440 760,500 1240,440 V715 H-40Z', `fill="${TAN}"`)}${line('M210,474 C420,520 700,520 1240,600', 60, L, 'opacity=".6"')}${W('궁지기', 900, 620, gong({ mood: 'sad', brow: 'white', walk: true, arm: [40, -96], hold: '', arm2: [-50, -100] }), 1.2)}${W('', 730, 616, doll({ w: 1.06, h: 0.95, c: L, c2: MID, face: 'round', mood: 'sad', hair: 'plain', back: dot(4, -34, 14, K), deco: collar(MID), arm2: [-60, -86], walk: true }), 1.15)}${W('', 610, 616, kid({ mood: 'sad', walk: true, arm: [50, -110], arm2: [-40, -90] }), 1.05)}${G(400, 616, P('M-120,-60 H70 V-30 H-120Z', ink(MID, 4)) + blob([[-86, -80, 26], [-40, -88, 30], [10, -80, 26]], L, 3) + line('M70,-46 L170,-86', 9) + dot(-30, -20, 34, L, `stroke="${K}" stroke-width="9"`) + line('M-30,-50 V10 M-60,-20 H0', 5))}`),
    SC([19, 20], [15, 16], 'dusk', [0.5, 0.35],
      () => `${P('M-40,-20 H1240 V715 H-40Z', `fill="${TAN}" opacity=".55"`)}${G(1040, 190, castle(L, MID), 0.8)}${line('M-60,660 C300,640 420,470 600,420 C780,370 840,240 980,200', 150, L)}${G(330, 270, castle(TAN, RED), 0.85)}${[0, 1, 2, 3, 4, 5].map((i) => guard(130 + i * 142, 650 - i * 72 + (i === 1 ? 30 : 0), 1.02 - i * 0.12, i)).join('')}${[210, 420, 620].map((x, i) => flag(x, [520, 450, 385][i], K, 90)).join('')}`,
      () => `${G(600, 520, castle(TAN, K), 1.75)}${earth(530)}${[90, 230, 370, 830, 970, 1110].map((x, i) => guard(x, 610 + (i % 2) * 14, 0.95, i, x < 600 ? 1 : -1)).join('')}${[160, 300, 900, 1040].map((x) => flag(x, 440, K, 100)).join('')}`),
    SC([21], [17], 'dusk', [0.5, 0.35],
      () => `${glow(600, 300, 360)}${W('진나라왕', 600, 900, jin({ mood: 'laugh', brow: 'thick', arm: [80, -166], arm2: [-80, -166] }), 2.6, 1, 262)}${G(860, 466, castle(L, K), 0.95)}${G(340, 466, castle(TAN, K), 0.95)}`),
    SC([22], [18], 'winter', [0.5, 0.35],
      () => `${earth(630, MID)}${W('우나라왕', 600, 790, yu({ mood: 'cry', arm: [22, -152], arm2: [-60, -100], hat: guan(MID), hair: 'up' }), 2.4, 1, 235)}${gust(120, 200, 1.4)}${gust(860, 330, 1.2)}${gust(90, 470, 1.1)}`),
    SC([24, 25, 26, 27], [19, 21, 22, 22], 'dawn', [0.5, 0.4],
      () => `${G(330, 330, mouth(1), 1)}${G(880, 330, mouth(0), 1)}${gust(620, 170, 0.8)}${gust(760, 520, 0.9)}${P('M600,310 l40,26 l-40,26Z', ink(K, 3))}`,
      () => `${glow(600, 330, 340)}${G(600, 900, kid({ mood: 'happy', mouth: 'M1,11 q7,7 14,0 M4,16 h8', arm: [58, -152], arm2: [-60, -70] }), 3.4)}`,
      () => `${earth(600, MID)}${W('', 460, 640, doll({ skirt: false, w: 1.2, c: MID, c2: K, face: 'wide', mood: 'happy', hat: cap(L), deco: collar(L), lean: 18 }), 2)}${W('', 740, 640, doll({ skirt: false, w: 1, c: L, c2: MID, face: 'egg', mood: 'happy', hair: 'up', hat: bun(K, RED), deco: collar(MID), lean: 18 }), 2, -1)}`,
      () => `${wet(620, TAN)}${G(470, 640, kid({ mood: 'laugh', arm: [70, -160] }), 1.6)}${G(730, 640, kid({ mood: 'happy', c: MID, c2: K, hair: 'plain', hat: line('M-26,-14 h10 M22,-14 h10', 5, RED), arm: [70, -160] }), 1.55, -1)}${line('M600,440 V90', 10)}${P('M330,230 C360,120 520,60 600,56 C680,60 840,120 870,230 Q790,196 735,232 Q670,196 600,232 Q530,196 465,232 Q410,196 330,230Z', ink(L, 6))}${line('M600,58 C540,110 480,170 465,230 M600,58 C660,110 720,170 735,230', 3.4, MID)}${A(line(Array.from({ length: 16 }, (_, i) => `M${(i * 263) % 1220},${(i * 149) % 560} l-10,34`).join(' '), 5, MID), { t: [[0, 0], [-8, 20]] })}`),
  ];
};
