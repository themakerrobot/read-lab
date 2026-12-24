// 일거양득(변장자와 호랑이 두 마리, 중국 옛 노나라·사기). ko·en: 단계마다 시작하는 본문 줄 번호
// 변장자 — 떡 벌어진 어깨, 네모지게 넓은 얼굴, 뻗친 구레나룻, 맨팔에 털가죽 조끼, 어깨에 늘 메고 다니는 밧줄    꼬마 — 앞머리만 동그랗게 남긴 까까머리, 붉은 배두렁이, 맨발에 짧은 바지
// 큰 호랑이 — 우람한 어깨와 볼 갈기    작은 호랑이 — 큰 머리에 접힌 귀, 왕방울 눈    소 — 누렁소, 말뚝에 매여 있음
import stage from './kit-stage.js';
import animals from './kit-animals.js';
import beasts from './kit-beasts.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, cut, at, fist } = k;
  const TAN = '#c8a05a', MID = '#7d5a30', st = stage(k), an = animals(k), bs = beasts(k);
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 3) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const dot = (x, y, r, c = L, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
  const floor = (y = 590, c = K) => P(`M-40,${y} H1240 V715 H-40Z`, `fill="${c}"`);
  const glow = (x, y, r, o = 0.5) => dot(x, y, r, L, `opacity="${o}"`);
  const blob = (l, c, sw = 2.6) => l.map(([x, y, r]) => dot(x, y, r, c, `stroke="${K}" stroke-width="${sw * 2}"`)).join('') + l.map(([x, y, r]) => dot(x, y, r, c)).join('');
  const SC = (ko, en, sky, light, ...f) => ({ ko, en, sky, light, draw: () => f[at.step]() }); // 장면 하나: 단계마다 그림 하나
  const doll = (o = {}) => {
    const { skirt = true, c = K, c2 = c, w = 1, h = 1, arm = [44, -92], arm2 = [-44, -92], hold = '', hold2 = '', hd = 0, lean = 0, walk = false, sit = false, kneel = false, out = false, splint = '', big = 1.5, back = '', front = '', hat = '', deco = '', low = '', ruff = '', hose = L, sc = c, ...f } = o;
    const ed = (q) => (q === K ? `fill="${K}" stroke="${L}" stroke-width="2" stroke-linejoin="round"` : ink(q, 3.2)), sm = (q) => (q === K ? L : K);
    const limbO = (s, e, hd2, it) => {
      const [dx, dy] = [e[0] - s[0], e[1] - s[1]], d = Math.hypot(dx, dy) || 1, b = Math.sqrt(Math.max(0, 74 * 74 - d * d)) * 0.6, q = dy > 20 && dx * s[0] > 0 && Math.abs(dx) < 45 ? (s[0] > 0 ? -1 : 1) : (Math.abs(dx / d) < 0.35 ? s[0] * -dy > 0 : dx > 0) ? 1 : -1, m = [s[0] + dx / 2 - (dy / d) * b * q, s[1] + dy / 2 + (dx / d) * b * q];
      const r = `M${s} Q${m[0].toFixed(1)},${m[1].toFixed(1)} ${e}`;
      return `${it ? G(e[0], e[1], it) : ''}${line(r, 21, sc === K ? L : K)}${line(r, sc === K ? 17 : 15, sc)}${fist(e[0], e[1], 9.5)}`;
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
  const earth = (y = 580, c = K) => P(`M-40,${y} C240,${y - 12} 440,${y + 8} 660,${y} C880,${y - 8} 1060,${y + 8} 1240,${y - 6} V715 H-40Z`, `fill="${c}"`);
  const rays = (x, y, r, n = 7, a0 = -160, a1 = -20, l = 40, c = K, sw = 8) => A(Array.from({ length: n }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a); return line(`M${(x + r * C).toFixed(1)},${(y + r * S).toFixed(1)} L${(x + (r + l) * C).toFixed(1)},${(y + (r + l) * S).toFixed(1)}`, sw, c); }).join(''), { s: [1, 1.05], o: [x, y] });
  const spark = (l, c = L) => A(l.map(([x, y, s = 1]) => G(x, y, P('M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5Z', ink(c, 2.4)), s)).join(''), { t: [[0, 0], [4, -6]] });
  const puff = (x, y, s, c = L) => G(x, y, blob([[-50, 0, 26], [-20, -18, 32], [20, -14, 30], [52, 2, 24], [0, 8, 34]], c, 2.6), s);
  const tuft = (x, y, s = 1, c = K) => G(x, y, line('M-14,0 q-4,-20 -14,-28 M0,0 V-38 M12,0 q4,-20 14,-30', 4.4, c), s);
  const drop = (x, y, s = 1, c = L) => G(x, y, P('M0,-16 C10,-2 10,10 0,12 C-10,10 -10,-2 0,-16Z', ink(c, 2.6)), s);
  // 흙벽 집: 이엉 지붕(tile 이면 기와)
  const hut = (s = 1, tile = false) => `<g transform="scale(${s})">${P('M-140,0 L-130,-110 H130 L140,0Z', ink(TAN, 5))}${tile ? P('M-184,-92 C-150,-104 -130,-140 -112,-172 H112 C130,-140 150,-104 184,-92 L176,-80 C120,-98 -120,-98 -176,-80Z M-120,-184 H120 V-168 H-120Z', `fill="${K}" stroke="${L}" stroke-width="2"`) + cut('M-90,-104 L-70,-160 M-45,-106 L-34,-160 M0,-107 V-160 M45,-106 L34,-160 M90,-104 L70,-160', 3) : P('M-172,-98 C-150,-140 -110,-176 -80,-184 H80 C110,-176 150,-140 172,-98 C120,-108 -120,-108 -172,-98Z', `fill="${K}" stroke="${L}" stroke-width="2"`) + cut('M-130,-120 L-90,-168 M-70,-116 L-46,-174 M0,-114 V-176 M70,-116 L46,-174 M130,-120 L90,-168', 3)}${P('M-30,0 V-82 H30 V0Z', ink(MID, 4))}${P('M62,-40 V-74 H104 V-40Z', ink(L, 4))}${line('M76,-74 V-40 M90,-74 V-40', 3)}</g>`;
  const coil = (s = 1) => `<g transform="scale(${s})">${[0, 7, 14].map((i) => `<ellipse cx="0" cy="0" rx="${36 - i}" ry="${46 - i}" fill="none" stroke="${K}" stroke-width="7"/><ellipse cx="0" cy="0" rx="${36 - i}" ry="${46 - i}" fill="none" stroke="${L}" stroke-width="3.6"/>`).join('')}${line('M-8,-46 v26 M8,-46 v26', 5, MID)}</g>`;
  const mane = blob([[-20, 12, 6], [-19, 22, 7], [-9, 30, 7], [3, 34, 8], [15, 30, 7], [25, 22, 7], [26, 12, 6]], K, 0.5);
  const byun = (o = {}) => doll({ skirt: false, w: 1.55, h: 1.08, c: MID, c2: K, sc: L, face: 'wide', brow: 'thick', stache: 'short', behind: mane, hair: 'up', back: P('M-10,-28 C-20,-52 -4,-56 4,-46 C14,-58 28,-48 16,-28Z', `fill="${K}"`), hat: line('M-19,-13 C-8,-19 14,-19 26,-13', 5.4) + line('M-19,-13 C-8,-19 14,-19 26,-13', 2.8, L) + line('M-7,-33 H14', 4, L), deco: P('M-36,-152 L-26,-136 L-34,-124 L-20,-118 L-26,-104 L-10,-104 L0,-116 L-6,-134 L-14,-153Z M40,-152 L30,-136 L38,-124 L24,-118 L30,-104 L14,-104 L6,-116 L12,-134 L18,-153Z', ink(TAN, 2.4)) + (o.bare ? '' : G(-34, -112, coil(0.62), 1, 1, 18)), ...o });
  const kid = (o = {}) => doll({ skirt: false, w: 1.05, h: 0.72, big: 1.5, c: RED, c2: TAN, sc: L, face: 'kid', blush: true, hat: P('M-10,-20 C-12,-36 16,-36 18,-20 C14,-14 10,-18 4,-13 C-2,-18 -6,-14 -10,-20Z', `fill="${K}"`) + dot(-21, -8, 5, K) + dot(28, -8, 5, K), deco: line('M-16,-150 L-4,-138 L18,-150', 3, L) + dot(2, -112, 6, L), ...o });
  const big = (o = {}) => bs.tigerBrave(o), small = (o = {}) => bs.tigerSilly(o);
  const cow = (o = {}) => an.ox(o);
  const peg = (x, y) => G(x, y, line('M0,0 V-90', 15) + line('M0,-70 q30,26 56,20', 5, MID));
  const bush = (x, y, s, c = K) => G(x, y, blob([[-150, -20, 50], [-90, -60, 60], [-20, -84, 66], [60, -66, 62], [130, -28, 52], [0, -10, 80]], c, 1) + cut('M-120,-60 q18,-24 40,-16 M-40,-110 q20,-22 44,-10 M50,-90 q20,-18 40,-6 M-60,-40 q20,-18 40,-6 M80,-40 q16,-16 34,-4', 5), s);
  const bands = (l) => l.map(([x, y0, y1, b = 10]) => line(`M${x},${y0} q${b},${(y1 - y0) / 2} 0,${y1 - y0}`, 13) + line(`M${x},${y0} q${b},${(y1 - y0) / 2} 0,${y1 - y0}`, 8, L)).join('');
  const knot = (x, y) => G(x, y, `<ellipse cx="-17" cy="-6" rx="17" ry="10" ${ink(L, 4)}/><ellipse cx="17" cy="-6" rx="17" ry="10" ${ink(L, 4)}/>${line('M0,0 l-14,26 M0,0 l16,24', 9)}${line('M0,0 l-14,26 M0,0 l16,24', 5, L)}${dot(0, -4, 8, L, `stroke="${K}" stroke-width="4"`)}`);
  const tiedBig = big({ lie: true, shut: false }) + bands([[-74, -84, -4], [-30, -88, -4], [14, -88, -4]]) + line('M-74,-52 H14', 13) + line('M-74,-52 H14', 8, L) + knot(-30, -90);
  const tiedSmall = small({ lie: true, shut: false }) + bands([[-66, -70, -4], [-26, -74, -4]]) + line('M-66,-42 H-26', 13) + line('M-66,-42 H-26', 8, L) + knot(-46, -78);
  const town = (y = 560) => `${G(860, y, hut(0.72))}${G(1060, y - 6, hut(0.56))}${G(700, y - 4, hut(0.5))}`;
  const stars = (l) => spark(l.map(([x, y, s]) => [x, y, s]), RED);
  return [
    SC([0, 1, 2, 3], [0, 1, 2, 3], 'day', [0.45, 0.35],
      () => `${st.mtRidge({ op: 0.35, y: 500 })}${earth(566)}${town(570)}${G(330, 800, byun({ mood: 'smile', arm: [52, -96], arm2: [-52, -96] }), 2.3)}`,
      () => `${glow(600, 330, 330)}${floor(610)}${A(G(600, 206, P('M-150,40 C-190,-20 -130,-90 -40,-96 C50,-110 160,-70 166,0 C164,40 90,60 0,58 C-70,60 -130,56 -150,40Z', ink(MID, 7)) + cut('M-100,-30 q50,-40 110,-30 M20,20 q50,10 90,-20 M-110,20 q30,10 60,6', 6)), { t: [[0, 0], [0, -14]] })}${G(600, 640, byun({ mood: 'happy', arm: [64, -230], arm2: [-64, -230] }), 1.6)}${line('M360,200 l-44,-20 M350,260 h-50 M840,200 l44,-20 M850,260 h50', 8)}`,
      () => `${P('M-40,470 C160,300 330,210 560,220 C720,240 800,420 1240,470 V715 H-40Z', `fill="${TAN}" opacity=".75"`)}${G(300, 326, big({ walk: true }), 0.62)}${G(540, 232, small({ hd: 6 }), 0.5)}${earth(570)}${G(950, 580, hut(0.9))}${G(1120, 576, hut(0.6))}${G(720, 584, cow({ horn: false }), 0.6)}${tuft(140, 570, 1.4)}${tuft(470, 576)}`,
      () => `${G(860, 610, cow({ low: 40 }), 1.15)}${floor(606)}${peg(1100, 610)}${G(270, 330, big({ big: true, mood: 'mad', look: [1, 0.3], open: true }), 0.72)}${G(560, 430, small({ big: true, look: [1, 0.2], open: true }), 0.42)}${bush(210, 680, 1.55)}${bush(570, 660, 1.15)}`),
    SC([4, 5, 6, 7, 8, 9], [4, 5, 6, 7, 8, 9], 'day', [0.5, 0.35],
      () => `${glow(560, 330, 330)}${W('변장자', 560, 830, byun({ mood: 'angry', mouth: 'laugh', arm: [76, -206], arm2: [-66, -120], lean: 5 }), 2.45, 1, 262)}${line('M210,300 h90 M180,370 h110 M220,440 h80', 8, MID)}`,
      () => `${st.mtRidge({ op: 0.3, y: 500 })}${earth(596)}${G(720, 606, byun({ mood: 'surprise', walk: true, lean: 10, arm: [70, -120], arm2: [-40, -110] }), 1.75)}${W('꼬마', 420, 606, kid({ mood: 'surprise', mouth: 'open', lean: 16, arm: [104, -120], arm2: [70, -90] }), 1.55, 1, 200)}${line('M556,430 L650,440', 6, MID)}`,
      () => `${W('변장자', 800, 860, byun({ mood: 'surprise', eyes: 'big', mouth: 'open', hd: 10, arm: [40, -180], arm2: [-60, -100] }), 2.5, -1, 262)}${G(300, 700, kid({ mood: 'smile', hd: -14, arm: [60, -130] }), 1.35)}`,
      () => `${W('꼬마', 300, 760, kid({ mood: 'happy', arm: [80, -176], arm2: [-44, -92] }), 2.3, 1, 205)}${st.thought(`${G(800, 380, cow({ horn: false }), 0.52)}${G(700, 270, big({ hd: 4 }), 0.42)}${G(912, 270, small(), 0.42, -1)}`, { x: 805, y: 290, r: 222, from: [450, 300] })}`,
      () => `${W('꼬마', 300, 760, kid({ mood: 'laugh', arm: [60, -130], arm2: [-50, -170] }), 2.3, 1, 205)}${st.thought(`${G(720, 330, big({ lie: true }), 0.5)}${G(890, 430, small({ lie: true }), 0.5, -1)}${spark([[690, 190, 1.1], [800, 160, 0.9], [930, 290, 1]])}`, { x: 805, y: 300, r: 222, from: [450, 300] })}`,
      () => `${floor(620, MID)}${W('변장자', 700, 800, byun({ mood: 'smile', arm: [22, -176], arm2: [-56, -96] }), 2.25, -1, 262)}${G(320, 690, kid({ mood: 'happy', arm: [50, -180], arm2: [-40, -100] }), 1.5)}`),
    SC([10, 11, 12], [10, 11, 12], 'day', [0.6, 0.3],
      () => `${st.mtRidge({ op: 0.25, y: 420 })}${P('M-40,440 H1240 V715 H-40Z', `fill="${TAN}" opacity=".7"`)}${G(880, 440, cow({ low: 40, horn: false }), 0.4)}${G(735, 440, big(), 0.42)}${G(1050, 440, small(), 0.42, -1)}${G(330, 640, byun({ mood: 'smile', brow: 'up', mouth: 'flat', arm: [26, -170] }), 1.7)}${G(560, 640, kid({ mood: 'smile', eyes: 'big', arm: [30, -160] }), 1.7)}${bush(300, 660, 1.5)}${bush(700, 700, 1.25)}`,
      () => `${earth(586)}${G(610, 600, cow({ low: 10 }), 0.95)}${A(G(215, 600, big({ open: true, hd: 4 }), 1), { t: [[-10, 0], [14, 0]] })}${A(G(995, 600, small({ open: true, hd: -4 }), 0.92, -1), { t: [[10, 0], [-14, 0]] })}${rays(600, 330, 90, 5, -150, -30, 50, RED, 9)}`,
      () => `${earth(600)}${A(`${line('M330,430 C240,420 210,330 260,300', 26)}${line('M850,480 C950,500 990,430 960,390', 24)}${line('M290,310 l24,16 M940,410 l28,-6', 7, L)}${blob([[480, 420, 130], [640, 350, 150], [760, 450, 130], [580, 510, 120], [420, 500, 80], [820, 540, 70], [500, 300, 70]], TAN, 3)}${G(560, 340, big({ big: true, shut: true, open: true }), 0.4, 1, -16)}${G(720, 470, small({ big: true, shut: true, open: true }), 0.34, 1, 20)}${[[380, 350, -50], [860, 370, 50], [440, 590, -140]].map(([x, y, a]) => G(x, y, P('M-18,40 V-10 C-34,-30 -14,-46 0,-36 C14,-46 34,-30 18,-10 V40Z', ink(K, 1)) + cut('M-8,-30 v14 M8,-30 v14', 4), 1.2, 1, a)).join('')}`, { r: [-5, 5], o: [600, 430] })}${stars([[300, 220, 1.5], [900, 230, 1.7], [660, 150, 1.4], [230, 540, 1.2], [1000, 560, 1.3]])}`),
    SC([13, 14], [13, 14], 'day', [0.5, 0.4],
      () => `${earth(600)}${G(620, 610, small({ sit: true, hd: 14, open: true }), 1.7)}${puff(420, 610, 0.9)}${puff(890, 610, 0.7)}${drop(870, 200, 1.6)}${drop(900, 270, 1.2)}${line('M340,440 v60 M300,460 v50', 8, MID)}`,
      () => `${G(600, 400, big({ big: true, mood: 'sad', open: true, look: [0, 0.4] }), 1.05)}${A(puff(960, 480, 0.8) + puff(1080, 420, 0.5), { t: [[0, 0], [24, -8]] })}${drop(230, 180, 2)}${drop(180, 290, 1.5)}${drop(980, 170, 1.7)}`),
    SC([15, 16, 17], [15, 16, 16], 'day', [0.5, 0.35],
      () => `${G(480, 640, byun({ mood: 'smile', mouth: 'flat', brow: 'up', arm: [30, -100] }), 1.9)}${W('꼬마', 740, 660, kid({ mood: 'happy', mouth: 'laugh', arm: [100, -190], arm2: [-60, -110] }), 2, 1, 205)}${bush(480, 700, 1.7)}${bush(900, 740, 1.2)}`,
      () => `${earth(600)}${W('변장자', 500, 610, byun({ bare: true, mood: 'angry', mouth: 'laugh', walk: true, lean: 14, arm: [90, -190], arm2: [-70, -150], hold: G(0, -6, coil(1.1)) }), 1.8, 1, 262)}${line('M130,300 h130 M90,390 h160 M140,480 h110', 9, MID)}${puff(270, 610, 0.7)}`,
      () => `${glow(600, 340, 320, 0.4)}${earth(590)}${G(620, 596, byun({ bare: true, mood: 'happy', arm: [70, -120], arm2: [-70, -120] }), 1.7)}${G(330, 600, tiedBig, 1.2)}${G(890, 610, tiedSmall, 1.2, -1)}`),
    SC([18, 19, 20], [17, 17, 18], 'day', [0.5, 0.35],
      () => `${st.mtRidge({ op: 0.3, y: 480 })}${earth(596)}${G(300, 606, byun({ bare: true, mood: 'happy', arm: [26, -120], arm2: [-54, -96] }), 1.45)}${G(650, 610, tiedSmall, 0.9, -1)}${G(950, 600, tiedBig, 1, -1)}${line('M900,512 C760,360 520,360 340,436 M692,536 C600,440 480,420 340,436', 14)}${line('M900,512 C760,360 520,360 340,436 M692,536 C600,440 480,420 340,436', 8, L)}${fist(338, 436, 13)}`,
      () => `${glow(600, 330, 330)}${floor(620)}${A(W('꼬마', 600, 600, kid({ mood: 'laugh', arm: [70, -210], arm2: [-66, -210] }), 2.2, 1, 215), { t: [[0, 0], [0, -26]] })}${rays(600, 340, 270, 8, -160, -20, 44, RED, 8)}`,
      () => `${W('변장자', 690, 850, byun({ bare: true, mood: 'happy', arm: [92, -106], arm2: [-54, -94] }), 2.4, -1, 262)}${W('꼬마', 400, 770, kid({ mood: 'happy', arm: [40, -96], arm2: [-40, -96] }), 1.75, 1, 200)}`),
    SC([21, 22, 23, 24], [19, 20, 21, 22], 'dawn', [0.5, 0.35],
      () => `${st.mtPeaks({ op: 0.55, y: 470 })}${P('M-40,480 C240,440 420,470 640,480 C860,490 1040,450 1240,470 V715 H-40Z', `fill="${TAN}"`)}${G(330, 456, big({ walk: true }), 0.38, -1)}${G(500, 470, small({ walk: true }), 0.36, -1)}${G(180, 480, st.treeFir({}), 0.5)}${G(90, 500, st.treeFir({}), 0.62)}${earth(590)}${G(880, 600, hut(0.95))}${G(1100, 596, hut(0.65))}${G(660, 604, cow({ low: 40, horn: false }), 0.6)}`,
      () => `${line('M600,250 C520,330 420,330 320,360 M600,250 C680,330 780,330 880,360', 16)}${line('M600,250 C520,330 420,330 320,360 M600,250 C680,330 780,330 880,360', 9, L)}${line('M600,-10 V250', 16)}${line('M600,-10 V250', 9, L)}${line('M600,-10 V120', 46, K)}${line('M600,-10 V120', 38, L)}${fist(600, 160, 40)}${[[310, tiedBig, 1], [890, tiedSmall, -1]].map(([x, g, f]) => dot(x, 440, 172, L, `stroke="${K}" stroke-width="8"`) + G(x, 500, g, 0.74, f)).join('')}`,
      () => `${G(170, 600, line('M0,0 C10,-60 20,-90 60,-110', 1))}${earth(610)}${line('M190,560 C360,300 640,200 900,240', 8, MID, 'stroke-dasharray="4 26"')}${dot(540, 300, 26, K)}${cut('M526,292 q10,-10 24,-6', 4)}${A(G(760, 250, an.bird({ fly: true }), 1.7), { t: [[0, 0], [8, -10]] })}${A(G(980, 200, an.bird({ fly: true }), 1.7), { t: [[0, -8], [8, 6]] })}${G(180, 625, kid({ mood: 'happy', arm: [70, -190], arm2: [-40, -100] }), 1.25)}`,
      () => `${dot(850, 330, 120, RED, 'opacity=".6"')}${st.mtRidge({ op: 0.35, y: 470 })}${earth(560, MID)}${P('M420,715 C560,640 700,600 760,556 L840,556 C860,610 840,660 800,715Z', ink(L, 5))}${G(556, 350, kid({ sit: true, mood: 'happy', arm: [70, -190], arm2: [-66, -190] }), 1.05)}${line('M530,330 L524,452 M590,330 L598,452', 21)}${line('M530,330 L524,452 M590,330 L598,452', 15, L)}${G(560, 660, byun({ bare: true, mood: 'happy', walk: true, arm: [34, -146], arm2: [-34, -146] }), 1.35)}${G(1010, 566, hut(0.6))}`),
  ];
};
