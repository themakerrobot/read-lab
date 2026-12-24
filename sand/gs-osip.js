// 오십보백보(중국 옛 책 맹자의 비유를 달리기로). ko·en: 단계마다 시작하는 본문 줄 번호
// 동이 — 통통한 몸, 정수리에 뾰족하게 묶은 외상투와 붉은 끈, 벌어진 앞니    순이 — 가늘고 껑충, 귀 옆에 늘어뜨린 땋은 고리 머리, 주근깨, 밝은 옷에 붉은 띠
// 선생님 — 키 크고 어깨가 좁음, 학자의 낮은 관, 짧은 염소수염, 짙은 깃을 두른 밝은 긴 옷, 작은 깃발    다른 아이들 — 머리 모양과 옷 빛이 모두 다름
import stage from './kit-stage.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, at, fist } = k;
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
  const SC = (ko, en, sky, light, ...f) => ({ ko, en, sky, light, draw: () => f[at.step]() }); // 장면 하나: 단계마다 그림 하나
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
  const beard = { long: P('M-8,19 C-15,40 -4,66 6,80 C18,64 25,40 20,19 C12,26 1,26 -8,19Z', ink(L, 2.4)) + line('M2,34 q2,16 4,28 M12,32 q0,14 -2,24', 2), goat: P('M1,23 C-3,34 2,46 7,50 C12,44 16,34 13,23 C10,26 5,26 1,23Z', ink(K, 1.6)), full: blob([[-17, 17, 8], [-10, 28, 9], [4, 33, 11], [18, 28, 9], [24, 17, 8]], L, 1.6) + line('M-10,27 q3,4 6,3 M12,31 q4,1 6,-3', 1.8) };
  const top1 = P('M-4,-30 C-12,-40 -4,-52 4,-62 C12,-52 20,-40 12,-30Z', ink(K, 1.6)) + line('M-4,-33 H12', 6, RED) + line('M12,-33 q12,2 14,12', 4, RED);
  const dong = (o = {}) => doll({ skirt: false, w: 1.3, h: 0.78, c: MID, c2: K, face: 'wide', brow: 'thick', hair: 'kid', hat: top1, front: '', deco: collar(L), ...o });
  const loop2 = [[-24, 12], [31, 12]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="15" fill="none" stroke="${K}" stroke-width="7"/>` + line(`M${x - 6},${y - 14} h12`, 5.5, RED)).join('');
  const sun = (o = {}) => doll({ skirt: false, w: 0.96, h: 0.86, c: L, c2: TAN, face: 'egg', brow: 'soft', freckle: true, hair: 'plain', back: loop2, deco: collar(TAN) + line('M-31,-86 H33', 9, RED), ...o });
  const robeEdge = line('M-20,-96 L-38,-8 M2,-96 L10,-6', 7, K);
  const SHOUT = 'M1,20 Q8,7 15,20 Q8,16 1,20Z M4,17 Q8,11 12,17 M6,15 h4'; // 따지는 입(양끝이 처진 벌린 입)
  const flag = line('M0,40 V-96', 7) + P('M2,-94 L70,-76 L2,-50Z', ink(RED, 3));
  const tea = (o = {}) => doll({ w: 1.02, h: 1.22, c: L, c2: L, face: 'slim', brow: 'soft', mood: 'smile', hair: 'up', hat: P('M-18,-18 C-18,-34 -8,-46 6,-46 L28,-38 L24,-16 C12,-24 -6,-24 -18,-18Z', ink(MID, 2.4)) + line('M-16,-24 C-6,-30 12,-30 24,-24', 2.4, L), front: beard.goat, deco: collar(K) + line('M-20,-102 H22', 9, K), low: o.sit || o.kneel ? '' : robeEdge, ...o, ...wrap(L, o) });
  const kid = (i, o = {}) => doll({ skirt: false, w: [1, 1.15, 0.92][i], h: [0.84, 0.74, 0.8][i], c: [TAN, L, MID][i], c2: [K, MID, TAN][i], face: ['round', 'kid', 'long'][i], brow: ['up', 'soft', 'thick'][i], hair: ['up', 'kid', 'messy'][i], hat: [bun(K, L), [[-14, -32], [21, -32]].map(([x, y]) => dot(x, y, 9, K)).join(''), ''][i], deco: collar([L, MID, TAN][i]), ...o });
  const run = (g, x, y, s, j = 0) => A(G(x, y, g, s), { t: [[0, 0], [14, j ? -10 : 8]] });
  const dust = (x, y, s = 1) => A(blob([[0, 0, 16], [24, -12, 20], [50, 0, 14]], TAN, 2.4), { t: [[x, y], [x - 12, y + 4]] }).replace('<g ', `<g data-s="${s}" `);
  // 큰 느티나무
  const big = (x, y, s, o = 1) => G(x, y, `<g opacity="${o}">${P('M-34,0 C-20,-60 -24,-120 -30,-170 L30,-170 C24,-120 22,-60 40,0 L14,-10 L0,4 L-16,-10Z', ink(K, 2))}${blob([[-110, -210, 62], [-50, -270, 74], [40, -290, 76], [116, -220, 64], [0, -200, 70]], MID, 4)}${line('M-90,-230 q20,-26 46,-10 M20,-300 q26,-20 48,2 M70,-210 q20,-20 40,-4 M-20,-220 q20,-18 40,0', 5, L)}</g>`, s);
  const roof = (x, y, s) => G(x, y, P('M-100,0 V-76 H100 V0Z', ink(TAN, 4)) + P('M-136,-64 C-110,-76 -84,-108 -76,-126 H76 C84,-108 110,-76 136,-64 C90,-72 -90,-72 -136,-64Z', ink(K, 2)) + P('M-22,0 V-54 H22 V0Z', ink(L, 3)), s);
  const foot = (x, y, s, r = 90, c = K) => G(x, y, P('M-6,14 C-12,4 -10,-14 -2,-20 C8,-22 12,-8 7,4 C6,12 4,18 -6,14Z', `fill="${c}"`), s, 1, r);
  const steps = (x0, x1, y, n, s = 1, c = K) => Array.from({ length: n }, (_, i) => foot(x0 + ((x1 - x0) * i) / (n - 1), y + (i % 2 ? 12 : -12), s, 90, c)).join('');
  const topTree = (x, y, r) => blob([0, 60, 120, 180, 240, 300].map((a) => [x + r * 0.6 * Math.cos((a * Math.PI) / 180), y + r * 0.6 * Math.sin((a * Math.PI) / 180), r * 0.5]).concat([[x, y, r * 0.6]]), MID, 3);
  const hill = `${P('M700,470 C820,330 900,190 990,180 C1080,190 1130,330 1240,420 V600 H700Z', `fill="${MID}" opacity=".45"`)}`;
  return [
    SC([0, 1, 2], [0, 1, 2], 'day', [0.5, 0.35],
      () => `${st.mtRidge({ op: 0.25, y: 500 })}${earth(570)}${roof(170, 570, 1.3)}${roof(1040, 570, 1.15)}${line('M330,200 V600 M870,200 V600', 13)}${line('M330,214 Q600,270 870,214', 6)}${[400, 490, 600, 710, 800].map((x, i) => P(`M${x - 26},${236 + [0, 8, 12, 8, 0][i]} h52 l-26,50Z`, ink([RED, L, MID, L, RED][i], 3))).join('')}${G(420, 620, kid(0, { mood: 'happy' }), 1.05)}${G(530, 620, dong({ mood: 'happy' }), 1.05)}${G(650, 620, sun({ mood: 'happy' }), 1.05)}${G(765, 620, kid(1, { mood: 'happy' }), 1.05)}`,
      () => `${hill}${earth(560)}${big(960, 566, 1.12)}${P('M-40,640 C240,600 520,640 900,572 L960,574 C640,660 300,660 -40,715Z', `fill="${TAN}"`)}${[90, 150, 206].map((x, i) => G(x, 628 - i * 6, kid(i, {}), 0.4)).join('')}`,
      () => `${glow(600, 330, 330)}${earth(640)}${W('선생님', 600, 830, tea({ mood: 'happy', mouth: 'laugh', arm: [66, -198], arm2: [-44, -92], hold: flag }), 2.4, 1, 290)}`),
    SC([3, 4], [3, 3], 'day', [0.5, 0.35],
      () => `${st.mtRidge({ op: 0.3, y: 470 })}${earth(570)}${[60, 210, 380].map((x) => dust(x, 596)).join('')}${run(kid(2, { walk: true, lean: 12, mood: 'happy', arm: [60, -130], arm2: [-58, -110] }), 260, 620, 1.3, 1)}${run(sun({ walk: true, lean: 12, mood: 'happy', arm: [60, -110], arm2: [-58, -130] }), 460, 620, 1.3)}${run(kid(0, { walk: true, lean: 12, mood: 'laugh', arm: [60, -130], arm2: [-58, -110] }), 650, 620, 1.3, 1)}${run(dong({ walk: true, lean: 12, mood: 'laugh', arm: [64, -110], arm2: [-60, -130] }), 850, 620, 1.3)}${run(kid(1, { walk: true, lean: 12, mood: 'happy', arm: [60, -130], arm2: [-58, -110] }), 1040, 620, 1.3, 1)}`,
      () => `${earth(630)}${line('M60,250 h150 M30,330 h130 M80,420 h110', 9, MID)}${run(dong({ walk: true, lean: 14, mood: 'smile', mouth: 'grin', brow: 'angry', arm: [70, -124], arm2: [-66, -110] }), 420, 690, 2.25)}${run(sun({ walk: true, lean: 14, mood: 'smile', brow: 'angry', arm: [66, -110], arm2: [-62, -130] }), 830, 690, 2.25, 1)}`),
    SC([5, 6, 7, 8], [4, 5, 6, 7], 'day', [0.5, 0.35],
      () => `${glow(600, 330, 320)}${W('순이', 600, 820, sun({ lean: 10, mood: 'sad', eyes: 'shut', mouth: 'laugh', blush: true, sweat: true, arm: [34, -92], arm2: [-40, -92] }), 2.85, 1, 222)}${line('M800,330 q40,-10 60,8 M810,370 q30,4 50,24', 7, MID)}`,
      () => `${st.mtRidge({ op: 0.3, y: 470 })}${earth(590)}${G(520, 630, sun({ out: true, mood: 'sad', eyes: 'shut', mouth: 'open', arm: [-10, -84], arm2: [-52, -84] }), 1.8)}${dust(330, 610)}${line('M440,360 l-16,-30 M560,350 l10,-34', 7, RED)}${run(dong({ walk: true, lean: 10, mood: 'sad', mouth: 'open', arm: [64, -110], arm2: [-60, -130] }), 980, 610, 0.95)}`,
      () => `${glow(600, 330, 320)}${W('동이', 600, 800, dong({ lean: 16, mood: 'sad', eyes: 'tight', mouth: 'laugh', blush: true, sweat: true, arm: [44, -84], arm2: [-30, -84] }), 2.85, 1, 210)}${line('M830,360 q40,-10 60,8 M836,400 q30,4 50,24', 7, MID)}`,
      () => `${P('M-40,-40 H1240 V715 H-40Z', `fill="${TAN}" opacity=".5"`)}${P('M-40,230 C300,200 800,250 1240,220 V480 C800,450 300,500 -40,470Z', `fill="${L}"`)}${line('M90,214 V486', 16, K, 'stroke-dasharray="20 22"')}${steps(140, 380, 300, 12, 0.95, MID)}${G(440, 336, sun({ out: true, mood: 'sad', eyes: 'shut' }), 0.62)}${steps(140, 700, 410, 24, 0.95)}${G(770, 446, dong({ mood: 'sad', mouth: 'open', sweat: true }), 0.62)}${topTree(1090, 340, 100)}${line('M424,200 V170 M748,280 V170', 5, K, 'stroke-dasharray="4 14"')}${line('M90,150 H424', 12, MID)}${line('M90,112 H748', 12, RED)}${line('M424,134 v32 M748,96 v32 M90,96 v70', 8)}${topTree(200, 590, 50)}${topTree(560, 610, 42)}${topTree(920, 580, 54)}`),
    SC([9, 10], [8, 8], 'day', [0.5, 0.35],
      () => `${st.mtRidge({ op: 0.3, y: 470 })}${earth(580)}${G(260, 590, `<g>${P('M-30,0 C-20,-120 -26,-240 -40,-330 H30 C24,-240 20,-120 40,0Z', ink(K, 2))}</g>`, 1.32)}${blob([[60, 110, 100], [240, 70, 120], [420, 110, 96], [540, 60, 80]], MID, 4)}${P('M60,600 C200,580 460,580 600,604 C460,640 200,640 60,600Z', `fill="${L}" opacity=".28"`)}${G(360, 630, sun({ out: true, mood: 'smile', arm: [30, -92] }), 1.35)}${G(530, 640, dong({ out: true, mood: 'smile', arm: [30, -92] }), 1.35)}${[0, 1, 2].map((i) => run(kid(i, { walk: true, lean: 10, mood: 'happy', arm: [60, -110], arm2: [-58, -120] }), 800 + i * 130, 590, 0.85, i % 2)).join('')}`,
      () => `${hill}${earth(580)}${big(700, 586, 1.5)}${G(380, 630, kid(0, { mood: 'laugh', arm: [54, -206], arm2: [-54, -206] }), 1.45)}${A(G(560, 640, kid(1, { mood: 'laugh', arm: [60, -170], arm2: [-54, -200] }), 1.45), { t: [[0, 0], [0, -20]] })}${G(890, 630, kid(2, { mood: 'laugh', arm: [54, -206], arm2: [-62, -160] }), 1.45)}`),
    SC([11, 13, 14, 15, 16], [9, 10, 11, 12, 13], 'day', [0.5, 0.35],
      () => `${earth(630)}${G(950, 660, sun({ mood: 'sad', mouth: 'flat' }), 1.3, -1)}${W('동이', 470, 780, dong({ mood: 'laugh', hd: -8, arm: [88, -150], arm2: [6, -96] }), 2.6, 1, 205)}`,
      () => `${glow(600, 330, 320)}${W('순이', 560, 820, sun({ mood: 'angry', brow: 'angry', mouth: SHOUT, arm: [84, -150], arm2: [-42, -92] }), 2.75, 1, 222)}${rays(590, 300, 220, 6, -170, -110, 36, RED, 8)}`,
      () => `${W('동이', 320, 760, dong({ mood: 'smile', eyes: 'happy', mouth: 'grin', brow: 'up', arm: [60, -196], arm2: [-54, -92], hd: -6 }), 2.2, 1, 205)}${st.thought(`${steps(720, 960, 250, 9, 0.9)}${steps(720, 960, 300, 9, 0.9)}${steps(720, 960, 390, 9, 0.9, MID)}`, { x: 840, y: 310, r: 200, from: [480, 260] })}`,
      () => `${earth(590)}${big(960, 594, 0.62, 0.8)}${[900, 960, 1020].map((x, i) => G(x, 612, kid(i, { mood: 'happy', arm: [54, -206], arm2: [-54, -206] }), 0.42)).join('')}${W('순이', 470, 760, sun({ mood: 'angry', brow: 'angry', mouth: SHOUT, arm: [80, -166], arm2: [-42, -92] }), 2.2, 1, 222)}${G(190, 740, dong({ mood: 'surprise', mouth: 'flat' }), 1.8)}${N('동이', 190, 330)}`,
      () => `${glow(600, 330, 320)}${earth(650)}${A(G(410, 770, dong({ blush: true, lean: 12, mood: 'angry', brow: 'angry', mouth: SHOUT, arm: [30, -86], arm2: [-60, -110] }), 2.4), { t: [[0, 0], [12, 0]] })}${A(G(800, 800, sun({ blush: true, lean: 12, mood: 'angry', brow: 'angry', mouth: SHOUT, arm: [30, -86], arm2: [-60, -110] }), 2.35, -1), { t: [[0, 0], [-12, 0]] })}${P('M604,150 L584,220 L620,214 L596,290 L650,200 L616,206 L640,150Z', ink(RED, 3))}`),
    SC([17, 18, 21, 22], [14, 14, 16, 17], 'day', [0.5, 0.35],
      () => `${earth(630)}${big(180, 640, 1)}${W('선생님', 640, 700, tea({ mood: 'smile', arm: [80, -118], arm2: [-80, -118] }), 1.85, 1, 290)}${G(420, 710, dong({ mood: 'sad', brow: 'angry' }), 1.75)}${G(870, 710, sun({ mood: 'sad', brow: 'angry' }), 1.75, -1)}${N('동이', 420, 380)}`,
      () => `${floor(-40, TAN)}${P('M120,120 H1160 V600 H120Z', `fill="${L}" opacity=".5"`)}${steps(170, 420, 260, 9, 1.2, MID)}${steps(170, 700, 400, 18, 1.2)}${line('M440,210 v100', 12, RED)}${line('M722,350 v100', 12, RED)}${line('M740,400 H1000 M460,260 H1000', 8, MID, 'stroke-dasharray="6 26"')}${topTree(1080, 330, 90)}${line('M920,634 L738,428', 9, K)}${W('선생님', 1040, 905, tea({ mood: 'smile', mouth: 'open', arm: [80, -150], arm2: [-44, -92] }), 1.5, -1, 290)}${W('동이', 230, 835, dong({ mood: 'smile', mouth: 'open', brow: 'up', arm: [56, -150], arm2: [-50, -92] }), 1.6, 1, 215)}`,
      () => `${glow(600, 330, 320)}${W('동이', 600, 800, dong({ mood: 'surprise', arm: [30, -196], arm2: [-50, -92], blush: true }), 2.75, 1, 205)}`,
      () => `${earth(630)}${G(780, 720, dong({ mood: 'sad', mouth: 'smile', blush: true }), 1.9, -1)}${W('순이', 440, 730, sun({ mood: 'smile', brow: 'sad', mouth: 'open', arm: [40, -100], arm2: [-42, -92], hd: 6 }), 2.05, 1, 222)}`),
    SC([23, 24], [18, 19], 'day', [0.5, 0.35],
      () => `${glow(600, 330, 320)}${earth(640)}${W('동이', 440, 740, dong({ lean: 20, mood: 'sad', eyes: 'shut', blush: true, arm: [40, -80], arm2: [20, -76] }), 2.2, 1, 205)}${G(810, 740, sun({ mood: 'smile', eyes: 'big' }), 2, -1)}`,
      () => `${glow(600, 330, 330)}${G(400, 780, dong({ mood: 'happy', blush: true, arm: [82, -130], arm2: [-50, -92] }), 2.35)}${W('순이', 790, 800, sun({ mood: 'laugh', arm: [74, -120], arm2: [-60, -190] }), 2.35, -1, 222)}${N('동이', 400, 290)}`),
    SC([25, 27], [20, 22], 'day', [0.5, 0.35],
      () => `${st.mtRidge({ op: 0.25, y: 400 })}${P('M-40,400 H1240 V715 H-40Z', `fill="${TAN}"`)}${big(1030, 440, 0.75)}${steps(80, 330, 500, 8, 1.4, MID)}${steps(80, 600, 610, 16, 1.4)}${G(430, 520, sun({ mood: 'sad' }), 0.95)}${G(710, 630, dong({ mood: 'sad' }), 1.05)}${line('M500,500 H880 M790,610 H960', 8, L, 'stroke-dasharray="6 26"')}`,
      () => `${big(1040, 330, 0.72, 0.7)}${P('M-40,316 C300,300 900,300 1240,326 V350 H-40Z', `fill="${K}"`)}${P('M-40,346 H1240 V715 H-40Z', `fill="${TAN}"`)}${G(600, 336, dong({ kneel: true, mood: 'smile', eyes: 'big', arm: [30, -80] }), 1.6)}<g opacity=".7">${G(600, 352, `<g transform="scale(1,-1)">${dong({ kneel: true, mood: 'smile', eyes: 'big', arm: [30, -80] })}</g>`, 1.6)}</g>${line('M120,430 q50,-12 100,0 M260,560 q50,-12 100,0 M860,470 q50,-12 100,0 M960,590 q50,-12 100,0 M420,640 h360', 6, L)}`),
  ];
};
