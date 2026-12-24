// 괄목상대(중국 삼국 시대 오나라). ko·en: 단계마다 시작하는 본문 줄 번호
// 여몽 — 산만 한 덩치, 뺨을 따라 뻗친 구레나룻, 붉은 끈 상투, 비늘 갑옷에 어깨 가리개, 커다란 손    손권 — 네모난 얼굴에 풍성한 자줏빛(중간 짙기) 수염, 금관, 검은 옷에 밝은 깃
// 노숙 — 호리호리, 세 갈래로 늘어진 수염, 띠 두 가닥 달린 높은 두건, 밝은 긴 옷, 긴 소매    어머니 — 자그마한 흰머리 할머니
import stage from './kit-stage.js';
import animals from './kit-animals.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, cut, at, fist, feat } = k;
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
  const cap = (c = MID) => P('M-22,-9 C-28,-34 -12,-46 6,-46 C24,-46 36,-32 30,-9 C16,-18 -8,-18 -22,-9Z', ink(c, 2.4)) + line('M-14,-20 C-10,-34 2,-40 10,-42 M20,-20 C18,-30 12,-38 6,-42', 2, c === K ? L : K); // 부드러운 두건
  const roof = (w, h, y = 0) => P(`M${-w - 34},${y - 14} C${-w - 6},${y - 4} ${-w},${y - h * 0.5} ${-w * 0.62},${y - h} H${w * 0.62} C${w},${y - h * 0.5} ${w + 6},${y - 4} ${w + 34},${y - 14} C${w + 10},${y + 10} ${-w - 10},${y + 10} ${-w - 34},${y - 14}Z`, `fill="${K}" stroke="${L}" stroke-width="2"`) + cut([-0.6, -0.3, 0, 0.3, 0.6].map((t) => `M${(t * w * 0.7).toFixed(1)},${y - h + 6} L${(t * w * 1.3).toFixed(1)},${y - 6}`).join(' '), 2.6);
  const flag = (x, y, c = RED, h = 80) => G(x, y, line(`M0,0 V${-h}`, 6) + A(P(`M0,${-h} L52,${-h + 14} L0,${-h + 32}Z`, ink(c, 3)), { s: [1, 0.88], o: [0, -h] }));
  const castle = (c = TAN, fl = RED) => `${flag(0, -196, fl, 70)}${P('M-170,0 L-156,-104 H156 L170,0Z', ink(c, 4))}${line('M-156,-112 H156', 14, K, 'stroke-dasharray="18 22"')}${line('M-160,-70 H-60 M60,-70 H160 M-164,-36 H-60 M60,-36 H164', 2.4)}${P('M-40,0 V-50 C-40,-90 40,-90 40,-50 V0Z', ink(K, 3))}${box(-84, -160, 168, 46, L)}${line('M-50,-160 v46 M-16,-160 v46 M16,-160 v46 M50,-160 v46', 3)}${roof(92, 50, -156)}`;
  const house = (c = TAN) => `${box(-110, -110, 220, 110, c)}${box(-30, -84, 60, 84, MID)}${box(-92, -78, 44, 40, L, 3)}${box(50, -78, 44, 40, L, 3)}${line('M-70,-78 v40 M72,-78 v40', 3)}${roof(124, 62, -104)}`;
  const drape = (c = MID) => P('M-40,-20 H1240 V34 Q1180,84 1120,44 Q1040,96 960,44 Q880,96 800,44 Q700,96 600,44 Q500,96 400,44 Q320,96 240,44 Q160,96 80,44 Q20,84 -40,34Z', ink(c, 5)); // 궁궐 휘장
  const hall = (y = 600, dc = MID) => `${wall(TAN, 0.4)}${[60, 1140].map((x) => box(x - 24, 0, 48, y, MID, 4)).join('')}${drape(dc)}${floor(y, MID)}${cut(`M-40,${y + 34} H1240`, 3)}`;
  const seat = (c = MID) => `${box(-86, -196, 172, 190, c, 5)}${line('M-64,-174 H64 V-60 H-64Z', 3, c === K ? L : K)}${dot(0, -196, 13, RED)}${box(-110, -46, 220, 46, K, 3)}`; // 등받이 높은 임금 자리
  const desk = (w = 200, c = MID) => `${box(-w / 2 - 10, -58, w + 20, 14, c)}${P(`M${-w / 2 + 6},-44 C${-w / 2 + 20},-20 ${-w / 2 - 4},-14 ${-w / 2 + 2},0 h18 C${-w / 2 + 14},-20 ${-w / 2 + 36},-20 ${-w / 2 + 30},-44Z M${w / 2 - 6},-44 C${w / 2 - 20},-20 ${w / 2 + 4},-14 ${w / 2 - 2},0 h-18 C${w / 2 - 14},-20 ${w / 2 - 36},-20 ${w / 2 - 30},-44Z`, ink(c, 3))}`;
  const slips = (n = 7, h = 60) => `${Array.from({ length: n }, (_, i) => box((i - n / 2) * 13, -h / 2, 13, h, L, 2.4) + line(`M${(i - n / 2) * 13 + 6.5},${-h / 2 + 14} V${h / 2 - 14}`, 2.2, MID, 'stroke-dasharray="4 7"')).join('')}${line(`M${-n * 6.5},${-h / 4} H${n * 6.5} M${-n * 6.5},${h / 4} H${n * 6.5}`, 2.6, RED)}`; // 대나무 책
  const roll = line('M-26,0 H26', 22) + line('M-26,0 H26', 15, L) + line('M-8,-9 V9 M8,-9 V9', 3, RED); // 만 대나무 책
  const earth = (y = 580, c = K) => P(`M-40,${y} C240,${y - 12} 440,${y + 8} 660,${y} C880,${y - 8} 1060,${y + 8} 1240,${y - 6} V715 H-40Z`, `fill="${c}"`);
  const plates = (x0, y0, c, r, w = 15) => Array.from({ length: r }, (_, j) => Array.from({ length: c }, (_, i) => P(`M${x0 + i * w + (j % 2 ? w / 2 : 0)},${y0 + j * 11} v7 q${w / 2},9 ${w},0 v-7Z`, ink(TAN, 1.8))).join('')).join('');
  const whisk = P('M-20,-6 L-32,2 L-22,6 L-32,16 L-20,16 L-26,28 L-12,24 L-10,34 L0,28 L6,38 L12,28 L22,34 L22,23 L35,26 L29,15 L40,12 L30,5 L38,-2 L26,-6 C28,10 20,19 4,20 C-12,19 -21,10 -20,-6Z', ink(K, 1.4));
  const pad = [-1, 1].map((q) => P(`M${q * 20},-156 C${q * 44},-160 ${q * 56},-140 ${q * 54},-118 L${q * 30},-122Z`, ink(MID, 2.8))).join('') + [-1, 1].map((q) => line(`M${q * 34},-150 L${q * 44},-122`, 2, L)).join('');
  const meng = (o = {}) => doll({ skirt: false, w: 1.5, h: 1.06, c: MID, c2: K, face: 'wide', brow: 'thick', my: 11, front: whisk, hair: 'up', hat: bun(K, RED) + line('M-6,-32 L-22,-24', 5, RED), deco: plates(-30, -138, 4, 3) + collar(RED) + pad, ...o });
  const purple = blob([[-17, 14, 8], [-13, 25, 10], [-4, 36, 11], [6, 41, 11], [17, 35, 11], [25, 24, 10], [27, 13, 8], [-6, 26, 8], [4, 28, 8], [14, 26, 8]], MID, 1.4) + line('M7,9 C0,7 -6,12 -12,18 M9,9 C16,7 22,12 27,18', 4.5, MID) + line('M-4,28 q2,8 0,14 M7,30 v16 M17,28 q0,8 -3,13', 2);
  const crown = line('M-28,-44 L38,-44', 5) + P('M-20,-14 L-22,-32 H30 L28,-14 C16,-20 -8,-20 -20,-14Z', ink(TAN, 2.4)) + P('M-14,-32 L-20,-62 C-6,-72 14,-72 28,-62 L22,-32Z', ink(TAN, 2.4)) + line('M-4,-66 V-34 M12,-66 V-34', 2) + dot(4, -24, 5, RED);
  const quan = (o = {}) => doll({ w: 1.34, h: 1.08, c: K, c2: MID, face: 'round', brow: 'thick', my: 11, front: purple, hair: 'up', hat: crown, deco: collar(L) + line('M-26,-99 H30', 9, TAN), low: o.sit ? '' : line('M-38,-24 h16 v-14 h16 v14 h16 v-14 h16 v14 h14', 3, TAN), ...o, ...wrap(K, o) });
  const three = P('M1,22 C-2,40 0,66 7,82 C14,66 16,40 13,22Z', ink(K, 1.4)) + line('M-8,14 C-16,28 -14,44 -20,58 M22,14 C30,28 28,44 34,58', 5);
  const su = (o = {}) => doll({ w: 1, h: 1.16, c: L, c2: TAN, face: 'egg', brow: 'soft', stache: 'M7,9 C1,7 -5,11 -9,16 M9,9 C15,7 20,11 24,16', hair: 'side', front: three, back: line('M-10,-34 C-40,-20 -44,10 -58,30 M-10,-34 C-36,-10 -36,20 -46,46', 7, MID), hat: P('M-20,-12 L-24,-56 C-8,-68 18,-68 34,-56 L28,-12 C14,-20 -6,-20 -20,-12Z', ink(MID, 2.4)) + line('M-21,-28 H30', 3, L), deco: collar(MID) + line('M-20,-99 H24', 7, MID), ...o, ...wrap(L, o) });
  const mom = (o = {}) => doll({ w: 1.06, h: 0.78, c: MID, c2: TAN, face: 'round', mood: 'happy', brow: 'white', hat: white, back: oval(-20, -20, 11, 10, L, 2.4), deco: collar(L), big: 1.6, ...o, ...wrap(MID, o) });
  const spear = line('M0,-190 V120', 10) + line('M0,-190 V120', 4, TAN) + P('M0,-246 C16,-226 14,-206 0,-186 C-14,-206 -16,-226 0,-246Z', ink(L, 3)) + P('M-10,-186 H10 L16,-158 L6,-166 L0,-154 L-6,-166 L-16,-158Z', ink(RED, 2.4));
  const tent = `${P('M-190,0 L-150,-150 L0,-240 L150,-150 L190,0Z', ink(TAN, 5))}${line('M-150,-150 H150 M0,-240 V-150', 4)}${P('M-44,0 L-10,-140 H10 L44,0Z', ink(K, 3))}${flag(0, -236, RED, 60)}`;
  const inTent = `${P('M-40,-20 H1240 V715 H-40Z', `fill="${TAN}" opacity=".5"`)}${line('M600,-30 L-60,330 M600,-30 L1260,330 M600,-30 L240,620 M600,-30 L960,620', 9, MID)}${floor(620, MID)}`;
  const candle = (s = 1) => `<g transform="scale(${s})">${dot(0, -150, 100, L, 'opacity=".55"')}${line('M0,0 V-84 M-26,0 H26', 10)}${P('M-24,-84 H24 L16,-64 H-16Z', ink(MID, 4))}${A(P('M0,-88 C-22,-114 -2,-126 0,-152 C16,-128 22,-110 0,-88Z', ink(RED, 3)), { r: [-5, 5], o: [0, -88] })}</g>`;
  const pile = (c, r, s = 1) => `<g transform="scale(${s})">${Array.from({ length: r }, (_, j) => Array.from({ length: c }, (_, i) => G((i - (c - 1) / 2) * 56 + (j % 2) * 8, -13 - j * 25, roll)).join('')).join('')}</g>`;
  const map = (s = 1) => `<g transform="scale(${s})">${P('M-190,-70 H190 L220,70 H-220Z', ink(L, 6))}${line('M-190,-10 C-100,-50 -40,40 60,0 C110,-20 150,20 200,0', 12, TAN)}${P('M-130,-20 l20,-34 l20,34Z M100,-24 l18,-30 l18,30Z', ink(MID, 3))}</g>`;
  const pcs = (x, y, c) => G(x, y, line('M0,0 V-46', 6) + P('M0,-46 L34,-34 L0,-22Z', ink(c, 3)) + oval(0, 2, 12, 6, K, 2));
  const ship = (s = 1, c = MID) => `<g transform="scale(${s})">${line('M0,-30 V-200', 9)}${P('M8,-192 C70,-180 80,-90 60,-50 H8Z', ink(L, 4))}${line('M8,-150 H74 M8,-110 H76', 3)}${P('M-130,-34 H130 C120,0 90,14 60,14 H-70 C-100,10 -120,-6 -130,-34Z', ink(c, 5))}</g>`;
  const rub = (o) => ({ arm: [20, -188], arm2: [-20, -126], ruff: line('M-19,-140 Q-66,-168 -6,-187', 21) + line('M-19,-140 Q-66,-168 -6,-187', 15, L) + fist(-5, -188, 9.5), ...o });
  const kid = (o = {}) => doll({ skirt: false, w: 0.96, h: 0.8, c: TAN, c2: MID, face: 'kid', blush: true, brow: 'up', hair: 'kid', big: 1.7, hat: P('M-4,-28 C-10,-50 16,-50 10,-28Z', `fill="${K}"`) + line('M-5,-30 H11', 6, RED), deco: collar(L), ...o });
  const studying = (x, y, s, o = {}) => G(x, y, meng({ sit: true, mood: 'smile', hd: 8, arm: [40, -92], arm2: [-40, -92], ...o }) + G(0, 14, desk(150, TAN), 0.9) + G(0, -56, slips(9, 40), 1), s);
  return [
    SC([0, 1], [0, 1], 'day', [0.5, 0.3],
      () => `${st.mtPeaks({ op: 0.3, y: 420 })}${wet(430, TAN)}${G(220, 500, ship(0.8))}${G(1010, 480, ship(0.65, K))}${P('M-40,590 H1240 V715 H-40Z', `fill="${K}"`)}${flag(880, 590, RED, 240)}${W('여몽', 600, 640, meng({ mood: 'smile', brow: 'thick', arm: [66, -130], hold: spear, arm2: [-54, -92] }), 1.5)}`,
      () => `${wall(TAN, 0.4)}${floor(610, MID)}${W('여몽', 380, 760, meng({ mood: 'happy', brow: 'thick', arm: [54, -204], arm2: [-64, -200] }), 2)}${G(900, 610, pile(5, 4, 1.1))}${line('M1080,300 L760,490 M1080,300 L860,500 M1080,300 L960,500 M1080,300 L1060,500 M1010,342 C1020,370 1040,384 1070,390 M940,384 C960,430 1010,450 1064,450 M860,432 C890,470 930,490 980,490', 3.4, MID)}${G(980, 440, an.spider({}), 0.62)}`),
    SC([2, 3], [2, 2], 'day', [0.5, 0.35],
      () => `${hall(600)}${G(850, 606, seat(), 1.35)}${W('손권', 850, 590, quan({ sit: true, mood: 'smile', arm: [74, -150] }), 1.35, -1, 215)}${W('여몽', 380, 640, meng({ kneel: true, mood: 'smile', brow: 'thick', arm: [34, -128], arm2: [20, -124] }), 1.45, 1, 205)}`,
      () => `${wall(TAN, 0.35)}${W('손권', 480, 850, quan({ mood: 'talk', brow: 'thick', arm: [84, -164], arm2: [-44, -92] }), 2.3, 1, 246)}${G(790, 440, slips(11, 74), 2)}`),
    SC([4], [3], 'day', [0.6, 0.35],
      () => `${st.thought(`${P('M560,360 H1100 V480 H560Z', `fill="${MID}"`)}${G(740, 370, tent, 0.66)}${G(930, 380, an.horse({ saddle: true }), 0.62)}${[830, 1000].map((x) => G(x, 420, spear, 0.5)).join('')}`, { x: 820, y: 260, r: 230, ry: 200, from: [480, 330] })}${W('여몽', 290, 840, meng({ mood: 'sad', brow: 'sad', mouth: 'open', sweat: true, arm: [36, -196], arm2: [-60, -100] }), 2.15, 1, 226)}`),
    SC([5, 6], [4, 4], 'day', [0.5, 0.35],
      () => `${wall(TAN, 0.4)}${floor(620, MID)}${G(230, 620, pile(4, 5, 1.05))}${G(980, 620, candle(1.2))}${W('손권', 600, 720, quan({ sit: true, mood: 'happy', brow: 'thick', arm: [40, -100], arm2: [-40, -100] }), 2, 1, 215)}${G(600, 520, slips(13, 60), 1.35)}`,
      () => `${st.thought(G(820, 260, slips(24, 300), 1.3) + G(740, 330, ship(0.55)) + G(910, 330, castle(MID, RED), 0.42), { x: 820, y: 260, r: 220, ry: 196, from: [480, 330] })}${W('손권', 290, 860, quan({ mood: 'smile', brow: 'thick', mouth: 'open', arm: [44, -198], arm2: [-44, -92] }), 2.2, 1, 246)}`),
    SC([7], [5], 'day', [0.5, 0.35],
      () => `${rays(600, 330, 270, 9, -170, -10, 40, RED, 8)}${W('여몽', 600, 850, meng({ mood: 'happy', brow: 'thick', arm: [14, -128], arm2: [-10, -128], eyes: 'dot' }), 2.6, 1, 226)}`),
    SC([8, 9], [6, 7], 'late', [0.5, 0.4],
      () => `${inTent}${G(1000, 620, candle(1.2))}${G(140, 640, spear, 1.6, 1, 8)}${studying(560, 680, 2)}${N('여몽', 560, 210)}`,
      () => `${inTent}${G(1010, 620, candle(1.1))}${A(W('여몽', 520, 700, meng({ sit: true, mood: 'sleep', brow: 'soft', mouth: 'oh', hd: 22, lean: 14, arm: [50, -80], arm2: [-20, -80] }), 2, 1, 200), { r: [0, 5], o: [520, 700] })}${G(560, 720, desk(190, TAN), 1.6)}${G(560, 612, slips(12, 40), 1.4)}${[[760, 270, 1], [830, 200, 1.4], [920, 120, 1.9]].map(([x, y, s]) => dot(x, y, 14 * s, L, `stroke="${K}" stroke-width="5"`)).join('')}`),
    SC([10], [8], 'late', [0.5, 0.35],
      () => `${inTent}${G(960, 560, candle(1.6))}${W('여몽', 520, 780, meng({ mood: 'laugh', brow: 'thick', eyes: 'dot', arm: [60, -130], arm2: [-30, -118] }), 2.4, 1, 226)}${G(570, 540, slips(15, 90), 1.5, 1, -5)}`),
    SC([11], [9], 'day', [0.5, 0.35],
      () => { const pane = (x, g, o) => `${box(x, 60, 272, 330, L, 9)}${g}${P(`M${x},300 h272 v90 h-272Z`, ink(o, 6))}${G(x + 136, 580, meng({ sit: true, mood: 'happy', hd: 8, arm: [36, -96], arm2: [-36, -96] }) + G(0, -60, slips(8, 40), 1.05), 0.95)}`; const tr = (x, c) => `${line(`M${x},310 C${x - 10},250 ${x + 10},220 ${x},170 M${x},240 l-44,-50 M${x},220 l46,-46`, 13)}${c ? blob([[x - 50, 170, 34], [x, 140, 44], [x + 50, 160, 34], [x + 10, 190, 30]], c, 2.6) : ''}`;
        return `${wall(MID, 0.55)}${floor(596, MID)}${pane(26, tr(160, L) + [[90, 250], [230, 230], [200, 280], [70, 180]].map(([x, y]) => dot(x, y, 8, RED)).join(''), TAN)}${pane(318, tr(450, MID) + dot(550, 104, 24, RED), MID)}${pane(610, tr(740, RED) + [[660, 260], [820, 240], [800, 284]].map(([x, y]) => dot(x, y, 9, RED)).join(''), TAN)}${pane(902, tr(1036, '') + [[930, 100], [980, 150], [1100, 110], [1140, 200], [960, 230], [1080, 260], [1150, 280], [930, 280]].map(([x, y]) => dot(x, y, 8, TAN, `stroke="${K}" stroke-width="2.4"`)).join(''), L)}${N('여몽', 600, 40)}`; }),
    SC([12], [10], 'day', [0.5, 0.35],
      () => `${wall(TAN, 0.35)}${floor(620, MID)}${G(600, 620, pile(8, 7, 1.05))}${W('여몽', 600, 440, meng({ sit: true, mood: 'happy', brow: 'thick', arm: [44, -100], arm2: [-44, -100], hold: '' }) + G(0, -66, slips(9, 46), 1), 1.25, 1, 205)}${[[130, 0], [1070, 1]].map(([x, i]) => W('', x, 660, doll({ w: 0.98, h: 1, c: i ? L : MID, c2: TAN, face: i ? 'slim' : 'hollow', mood: 'surprise', stache: i ? 'short' : undefined, front: i ? '' : beard(L, 54), hair: 'side', hat: cap(i ? MID : TAN), deco: collar(i ? MID : L), hd: -10, arm: [60, -170] }), 1.3, i ? -1 : 1)).join('')}`),
    SC([13, 14], [11, 12], 'day', [0.5, 0.35],
      () => `${st.mtPeaks({ op: 0.3, y: 430 })}${P('M-40,450 H1240 V715 H-40Z', `fill="${TAN}"`)}${G(930, 560, tent, 1.1)}${G(690, 540, tent, 0.6)}${G(230, 640, an.horse({ saddle: true }), 1.05)}${W('노숙', 460, 650, su({ mood: 'smile', walk: true, arm: [26, -124], arm2: [-44, -92] }), 1.4)}`,
      () => `${st.thought(G(830, 440, meng({ mood: 'angry', arm: [60, -200], arm2: [-60, -200], hold: `<g transform="rotate(90) translate(0,20)">${spear}</g>` }), 1.35), { x: 830, y: 270, r: 220, ry: 200, from: [480, 320] })}${W('노숙', 300, 850, su({ mood: 'smile', brow: 'up', arm: [30, -150], arm2: [-44, -92] }), 2.2, 1, 256)}`),
    SC([15, 16, 17], [13, 14, 14], 'day', [0.5, 0.35],
      () => `${inTent}${W('노숙', 330, 670, su({ sit: true, mood: 'talk', arm: [74, -130] }), 1.7, 1, 226)}${W('여몽', 870, 670, meng({ sit: true, mood: 'smile', brow: 'thick', arm: [46, -92] }), 1.65, -1, 205)}${G(600, 690, desk(230, TAN), 1.2)}${[540, 660].map((x) => G(x, 616, P('M-18,-24 H18 L12,0 H-12Z', ink(L, 3)))).join('')}`,
      () => `${wall(TAN, 0.35)}${W('여몽', 560, 620, meng({ mood: 'talk', brow: 'thick', arm: [80, -130], arm2: [-70, -120] }), 1.9, 1, 226)}${G(600, 560, map(2.1))}${pcs(330, 580, K)}${pcs(420, 610, K)}${pcs(760, 540, RED)}${pcs(850, 590, RED)}${pcs(930, 540, RED)}${line('M470,590 C540,560 620,560 700,560', 9, RED, 'stroke-dasharray="4 18"')}`,
      () => `${glow(420, 330, 300)}${W('여몽', 360, 850, meng({ mood: 'happy', brow: 'thick', eyes: 'dot', arm: [80, -170], arm2: [-54, -100] }), 2.25, 1, 226)}${A(line('M600,360 C700,300 760,420 860,340 C940,280 1000,360 1120,290 M600,430 C700,380 780,490 880,410 C960,350 1020,430 1140,370 M610,500 C700,450 780,550 880,480 C960,420 1040,500 1140,450', 13, TAN), { t: [[-8, 0], [12, 0]] })}${[[720, 340, castle(MID, RED), 0.28], [880, 400, ship(0.36), 1], [1030, 350, spear, 0.42]].map(([x, y, g, s]) => G(x, y, g, s)).join('')}`),
    SC([18, 19], [15, 16], 'day', [0.5, 0.35],
      () => `${rays(600, 320, 270, 11, -170, -10, 44, RED, 9)}${W('노숙', 600, 860, su({ mood: 'surprise', arm: [70, -150], arm2: [-70, -150] }), 2.55, 1, 258)}`,
      () => `${inTent}${W('노숙', 360, 700, su({ mood: 'happy', arm: [80, -150], arm2: [-30, -110] }), 1.75, 1, 256)}${W('여몽', 820, 690, meng({ mood: 'smile', brow: 'thick', arm: [30, -196], arm2: [-54, -96] }), 1.7, -1, 226)}${G(1090, 620, pile(3, 5, 0.95))}`),
    SC([20], [17], 'day', [0.5, 0.35],
      () => `${wall(TAN, 0.3)}${W('여몽', 380, 830, meng({ mood: 'laugh', brow: 'thick', hd: -6, arm: [66, -150], arm2: [-54, -100] }), 2.1, 1, 226)}${G(870, 830, A(su(rub({ mood: 'smile', eyes: 'tight' })), { r: [-1.5, 1.5], o: [0, -100] }), 2, -1)}${N('노숙', 870, 310)}`),
    SC([21], [18], 'dusk', [0.5, 0.35],
      () => `${G(910, 560, house(TAN), 1.6)}${earth(560, TAN)}${W('', 900, 640, mom({ arm: [40, -110], arm2: [-30, -110] }), 1.5, -1)}${W('노숙', 560, 650, su({ mood: 'happy', lean: 26, arm: [44, -140], arm2: [34, -140] }), 1.4, 1, 235)}${W('여몽', 300, 660, meng({ mood: 'laugh', brow: 'thick', arm: [70, -130], arm2: [-54, -96] }), 1.45, 1, 226)}`),
    SC([22, 23, 24, 25], [19, 21, 22, 22], 'dawn', [0.5, 0.4],
      () => `${glow(600, 330, 340)}${A(W('노숙', 600, 900, su(rub({ mood: 'smile', eyes: 'tight', mouth: 'oh' })), 2.8, 1, 260), { r: [-1.5, 1.5], o: [600, 500] })}`,
      () => `${earth(590, MID)}${[[180, 0.5], [420, 0.85]].map(([x, s]) => G(x, 590, line('M0,0 C-4,-30 4,-60 0,-90', 9) + P('M0,-60 C-34,-60 -44,-84 -44,-94 C-18,-96 -4,-84 0,-60Z M0,-84 C34,-84 46,-110 46,-120 C18,-122 4,-108 0,-84Z', ink(MID, 4)), s * 1.5)).join('')}${G(780, 594, st.treeZelkova({}), 1.15)}${W('', 1080, 640, kid({ mood: 'surprise', hd: -14, arm: [50, -190], arm2: [-60, -150] }), 1.35, -1)}`,
      () => `${wall(TAN, 0.35)}${floor(630, MID)}${G(760, 350, `${P('M-190,-190 H190 V200 H-190Z', ink(L, 8))}${line('M10,-20 C-10,-90 70,-100 50,-30 C120,-60 120,20 50,10 C70,80 -10,80 10,14 C-60,40 -70,-40 10,-20Z', 12)}${dot(32, -8, 13, RED)}${line('M24,60 C40,90 -20,110 -10,170 M-8,130 C-50,90 -90,110 -100,130 C-70,150 -40,150 -10,138', 13)}${dot(-120, -90, 11, K)}${dot(-96, -120, 7, K)}`)}${G(360, 720, kid({ mood: 'smile', brow: 'sad', sweat: true, front: P('M-14,8 q6,-3 9,2 q-3,6 -8,4Z', `fill="${K}"`), arm: [84, -176], hold: G(8, 0, line('M0,30 V-34', 9) + P('M-8,-34 H8 C10,-52 4,-58 0,-74 C-4,-58 -10,-52 -8,-34Z', ink(K, 2)), 1, 1, 70) }), 2.1)}`,
      () => `${earth(604, TAN)}${dot(960, 200, 70, RED, 'opacity=".6"')}${[1, 2, 3, 4].map((n) => G(170 + n * 190, 604, pile(2, n * 2 - 1, 1.15))).join('')}${[[1, 0.7], [2, 0.95], [3, 1.2], [4, 1.5]].map(([n, s]) => G(170 + n * 190, 604 - (n * 2 - 1) * 29, kid({ mood: n > 3 ? 'laugh' : 'happy', walk: n < 4, arm: n > 3 ? [60, -200] : [50, -110], arm2: n > 3 ? [-60, -200] : [-44, -90] }), s * 0.9)).join('')}`),
  ];
};
