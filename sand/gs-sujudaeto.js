// 수주대토(중국 옛 책 한비자, 송나라). ko·en: 단계마다 시작하는 본문 줄 번호
// 농부 — 껑충하고 마른 몸, 뾰족한 대나무 삿갓, 들창코에 졸린 눈, 걷어 올린 바지와 맨다리    아내 — 다부지고 동그란 얼굴, 붉은 머릿수건, 걷어붙인 팔
// 마을사람 — 작고 배 나옴, 말린 콧수염, 두 끝이 늘어진 두건, 어깨에 멜대    토끼 — 하얀 산토끼, 한쪽 귀 끝이 꺾임    그루터기 — 나이테와 옹이가 얼굴처럼 보임
import stage from './kit-stage.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, at, fist } = k;
  const TAN = '#c8a05a', MID = '#7d5a30', st = stage(k);
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 3) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const dot = (x, y, r, c = L, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
  const oval = (x, y, rx, ry, c = L, sw = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(c, sw)}/>`;
  const earth = (y = 580, c = K) => P(`M-40,${y} C240,${y - 12} 440,${y + 8} 660,${y} C880,${y - 8} 1060,${y + 8} 1240,${y - 6} V715 H-40Z`, `fill="${c}"`);
  const glow = (x, y, r, o = 0.5) => dot(x, y, r, L, `opacity="${o}"`);
  const blob = (l, c, sw = 2.6) => l.map(([x, y, r]) => dot(x, y, r, c, `stroke="${K}" stroke-width="${sw * 2}"`)).join('') + l.map(([x, y, r]) => dot(x, y, r, c)).join('');
  const SC = (ko, en, sky, light, ...f) => ({ ko, en, sky, light, draw: () => f[at.step]() }); // 장면 하나: 단계마다 그림 하나
  const puff = (x, y, s, c = L) => G(x, y, blob([[-50, 0, 26], [-20, -18, 32], [20, -14, 30], [52, 2, 24], [0, 8, 34]], c, 2.6), s);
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
  const cone = P('M-46,-12 C-20,-26 -4,-44 4,-58 C12,-44 28,-26 54,-12 C30,-4 -22,-4 -46,-12Z', ink(TAN, 2.8)) + line('M4,-56 L-24,-12 M4,-56 L-4,-9 M4,-56 L14,-9 M4,-56 L34,-12 M-26,-24 C-8,-18 16,-18 34,-24', 2);
  const farmer = (o = {}) => doll({ skirt: false, w: 0.94, h: 1.12, c: TAN, c2: MID, hose: L, face: 'slim', nose: 'snub', brow: 'soft', hair: 'plain', hat: cone, deco: collar(L) + P('M-26,-80 h16 v16 h-16Z', ink(L, 2)), ...o });
  const wife = (o = {}) => doll({ skirt: false, w: 1.3, h: 0.92, c: MID, c2: K, face: 'round', blush: true, brow: 'up', hair: 'plain', hat: P('M-26,-4 C-30,-38 38,-38 33,-4 C22,-20 -14,-20 -26,-4Z', ink(RED, 2.4)) + P('M-24,-6 L-42,4 L-36,10 L-24,2Z', ink(RED, 2)) + [[-10, -22], [6, -26], [20, -20]].map(([x, y]) => dot(x, y, 2.6)).join(''), deco: collar(L), ...o });
  const pole = line('M-120,-20 Q0,-40 120,-20', 8) + [-116, 116].map((x) => line(`M${x},-20 L${x - 18},20 M${x},-20 L${x + 18},20`, 3) + P(`M${x - 28},18 H${x + 28} L${x + 20},48 H${x - 20}Z`, ink(TAN, 3))).join('');
  const man2 = (o = {}) => doll({ skirt: false, w: 1.42, h: 0.8, c: L, c2: MID, face: 'wide', stache: 'curl', mood: 'laugh', brow: 'thick', hat: P('M-24,-8 C-26,-40 34,-40 31,-8 C18,-18 -10,-18 -24,-8Z', ink(K, 1.6)) + line('M-20,-14 L-34,6 M-22,-12 L-42,-4', 6), deco: line('M-46,-84 H48', 8, MID) + (o.pole ? G(0, -140, pole) : '') + collar(TAN), ...o });
  const hoe = line('M0,92 L0,-92', 9, MID) + P('M-4,-98 H10 L54,-76 L48,-66 L6,-80 H-4Z', ink(K, 1.6));
  // ── 토끼 ── 발끝 원점, 오른쪽을 봄
  const eyeR = (x, y, m) => (m === 'x' ? line(`M${x - 5},${y - 5} l10,10 M${x + 5},${y - 5} l-10,10`, 3.4) : m === 'wide' ? dot(x, y, 8, L, `stroke="${K}" stroke-width="2.6"`) + dot(x + 2, y, 3.4, K) : dot(x, y, 4.4, K));
  const headR = (m) => P('M-10,-26 C-34,-50 -50,-78 -40,-88 C-28,-92 -8,-62 0,-30Z', ink(L, 4)) + P('M2,-28 C-8,-60 -10,-92 4,-96 L22,-84 C18,-66 18,-48 14,-26Z', ink(L, 4)) + P('M4,-96 L22,-84 L34,-94 L18,-104Z', ink(TAN, 3)) + P('M-26,0 C-28,-22 -10,-32 8,-30 C28,-28 42,-12 40,0 C36,14 14,20 0,18 C-16,18 -26,12 -26,0Z', ink(L, 4)) + eyeR(14, -9, m) + dot(38, -2, 4.6, RED) + line('M34,8 q-6,5 -12,1', 2.8);
  const rab = ({ kind = 'run', m } = {}) => (kind === 'run' ? A(P('M-60,-40 C-96,-30 -110,-10 -124,2 L-112,10 C-90,0 -60,-6 -44,-22Z M46,-36 C70,-24 84,-10 104,-4 L98,8 C74,4 48,-4 34,-22Z', ink(L, 4)), { r: [0, 8], o: [0, -40] }) + dot(-70, -62, 13, L, `stroke="${K}" stroke-width="4"`) + P('M-68,-44 C-64,-80 -10,-84 30,-70 C58,-60 56,-28 30,-22 C-10,-12 -66,-14 -68,-44Z', ink(L, 4)) + G(62, -78, headR(m || 'wide'))
    : kind === 'flat' ? line('M-30,-46 L-44,-78 M6,-48 L10,-84', 13) + line('M-30,-46 L-44,-78 M6,-48 L10,-84', 6, L) + P('M-66,-20 C-64,-54 -20,-60 20,-52 C50,-44 54,-10 24,-4 C-14,2 -64,4 -66,-20Z', ink(L, 4)) + line('M-46,-14 C-20,-6 10,-8 30,-20', 3, TAN) + G(62, -30, headR('x'), 1, -1, 90) + G(-72, -20, dot(0, 0, 12, L, `stroke="${K}" stroke-width="4"`))
      : dot(-42, -18, 13, L, `stroke="${K}" stroke-width="4"`) + P('M-40,0 C-56,-50 -10,-78 18,-66 C40,-50 38,-10 36,0Z', ink(L, 4)) + line('M-8,-2 C-26,-26 -8,-44 10,-36', 3) + G(26, -88, headR(m)));
  // ── 그루터기 ── 바닥 원점, 폭 약 200
  const stump = P('M-84,-96 C-86,-50 -96,-20 -140,4 L-90,-4 L-60,12 L-10,0 L40,14 L70,-2 L130,6 C98,-20 86,-52 84,-96Z', ink(MID, 5)) + oval(0, -96, 85, 26, L, 5) + '<g fill="none">' + [[60, 17], [36, 10], [14, 4]].map(([a, b]) => `<ellipse cx="0" cy="-96" rx="${a}" ry="${b}" stroke="${MID}" stroke-width="4"/>`).join('') + '</g>' + line('M-54,-62 q-6,30 -20,50 M54,-60 q4,30 18,50', 4, L) + `<ellipse cx="-14" cy="-38" rx="10" ry="14" fill="${K}"/><ellipse cx="24" cy="-40" rx="8" ry="12" fill="${K}"/>` + P('M70,-70 L104,-92 L110,-82 L80,-56Z', ink(MID, 4)) + G(110, -92, P('M0,0 C-4,-20 10,-30 24,-28 C24,-12 14,0 0,0Z', ink(TAN, 3)));
  // ── 밭 ── kind: young 새싹, tall 자란 것, weed 잡초와 시든 곡식
  const sprout = (x, y, s) => G(x, y, line('M0,0 V-22 M0,-10 q-14,-4 -16,-18 M0,-10 q14,-4 16,-18', 5), s);
  const weed = (x, y, s, i = 0) => G(x, y, A(i % 3 === 0 ? line('M0,0 q-8,-60 -34,-92 M0,0 q0,-70 6,-124 M0,0 q10,-56 40,-84', 7) : i % 3 === 1 ? line('M0,0 V-110 M0,-30 q-24,-8 -30,-30 M0,-46 q24,-8 30,-30 M0,-70 q-20,-8 -24,-26', 6) + dot(0, -116, 13, MID, `stroke="${K}" stroke-width="3"`) : line('M0,0 q-4,-50 -20,-74 M0,0 q8,-60 24,-86 M0,0 V-60', 7), { r: [-3, 4], o: [0, 0] }), s);
  const wilt = (x, y, s) => G(x, y, line('M0,0 C2,-40 0,-64 -6,-76 C-12,-90 -30,-86 -34,-64 M0,-40 q14,-10 18,12', 6, MID) + oval(-35, -56, 7, 13, TAN, 2.4), s);
  const field = (y = 420, inner = '') => `${P(`M-40,${y} H1240 V715 H-40Z`, `fill="${TAN}"`)}${[0, 1, 2, 3].map((i) => line(`M-40,${y + 34 + i * i * 20 + i * 22} H1240`, 6 + i * 3, MID)).join('')}${inner}`;
  const rowS = (y, s, n, o = 0) => Array.from({ length: n }, (_, i) => sprout(o + (1200 / n) * (i + 0.5), y, s)).join('');
  const green = (y = 420) => field(y, rowS(y + 30, 0.7, 14) + rowS(y + 70, 1, 10, 20) + rowS(y + 132, 1.4, 8));
  const wild = (y = 420, n = 1) => field(y, Array.from({ length: 13 }, (_, i) => weed(40 + i * 92, y + 50, 0.7 * n, i)).join('') + Array.from({ length: 6 }, (_, i) => wilt(110 + i * 200, y + 110, 1.1)).join(''));
  const far = st.mtRidge({ op: 0.28, y: 420 });
  const hut = (x, y, s) => G(x, y, P('M-90,0 V-70 H90 V0Z', ink(L, 4)) + P('M-124,-58 L-70,-116 H70 L124,-58Z', ink(K, 2)) + P('M-20,0 V-50 H20 V0Z', ink(MID, 3)), s);
  const web = line('M0,0 L120,70 M0,0 L96,110 M0,0 L50,130 M40,24 Q38,44 32,48 L18,48 M76,46 Q72,78 60,70 L32,86', 3);
  return [
    SC([0, 1, 2], [0, 1, 2], 'day', [0.5, 0.3],
      () => `${far}${field(480)}${hut(1000, 484, 1)}${G(520, 830, farmer({ mood: 'happy', arm: [62, -110], arm2: [-42, -90], hold: hoe }), 2.5)}`,
      () => `${far}${green(420)}${A(G(420, 620, farmer({ lean: 14, mood: 'smile', arm: [66, -112], arm2: [40, -90], hold: G(10, 0, hoe, 1, 1, 34), sweat: true }), 1.5), { r: [0, 3], o: [420, 620] })}${line('M600,640 q20,-26 44,-10 M640,650 q20,-26 44,-10', 8)}${dot(1040, 120, 48, L, `stroke="${RED}" stroke-width="8"`)}`,
      () => `${far}${green(420)}${G(600, 610, stump, 1.9)}`),
    SC([3, 4, 5], [3, 3, 3], 'day', [0.5, 0.35],
      () => `${far}${green(420)}${G(880, 600, stump, 1.15)}${G(420, 640, farmer({ out: true, mood: 'smile', eyes: 'shut', sweat: true, arm: [40, -190], hold: P('M-20,-10 C0,-20 26,-10 24,10 L8,34 L-6,14Z', ink(L, 3)), arm2: [-46, -88] }), 1.75)}${G(230, 640, hoe, 1.1, 1, -80)}`,
      () => `${far}${field(440)}${G(1010, 610, stump, 1.1)}${A(G(530, 560, rab(), 1.7), { t: [[0, 0], [30, -34]] })}${Array.from({ length: 8 }, (_, i) => weed(20 + i * 44, 650, 1.15, i)).join('')}${line('M210,430 h120 M180,480 h110 M230,530 h90', 8, MID)}${N('농부', 1100, 90)}`,
      () => `${glow(620, 340, 340)}${field(560)}${G(800, 640, stump, 2)}${G(0, 0, P('M640,330 L600,270 L648,286 L650,220 L686,276 L734,232 L728,294 L784,290 L738,330 L770,370 L712,358Z', ink(L, 6)))}${G(480, 520, rab({ m: 'x' }), 1.9, 1, 12)}${line('M650,200 l-10,-60 M740,210 l28,-54 M800,270 l58,-26', 10, RED)}`),
    SC([6, 7, 8], [4, 5, 6], 'day', [0.5, 0.35],
      () => `${far}${field(470)}${G(1010, 610, stump, 1.35)}${G(590, 650, rab({ kind: 'flat' }), 1.4)}${A(line('M650,530 q20,-24 44,0 M720,510 l10,-20 M620,500 l-6,-20', 5, RED), { t: [[0, 0], [8, -8]] })}${W('농부', 260, 700, farmer({ kneel: true, lean: 8, mood: 'laugh', eyes: 'big', arm: [66, -190], arm2: [-60, -190] }), 1.9, 1, 230)}`,
      () => `${far}${field(440)}${G(520, 600, stump, 1.1)}${W('농부', 280, 660, farmer({ mood: 'surprise', lean: 14, arm: [78, -120], arm2: [66, -96] }), 1.55, 1, 270)}${A(G(910, 540, rab(), 1.35), { t: [[0, 0], [50, -26]] })}${line('M690,480 h70 M670,520 h80 M700,556 h60', 8, MID)}`,
      () => `${W('농부', 350, 830, farmer({ mood: 'smile', eyes: 'happy', mouth: 'grin', arm: [24, -150], arm2: [-42, -90] }), 2.4, 1, 270)}${st.thought(`${G(690, 380, rab({ kind: 'sit' }), 0.85)}${G(830, 390, rab({ kind: 'sit' }), 0.95)}${G(970, 380, rab({ kind: 'sit' }), 0.85)}${G(765, 280, rab({ kind: 'sit' }), 0.7)}${G(895, 280, rab({ kind: 'sit' }), 0.7)}`, { x: 830, y: 280, r: 225, from: [500, 260] })}`),
    SC([10, 11], [8, 9], 'day', [0.5, 0.35],
      () => `${field(180, '')}${G(560, 470, hoe, 2.6, 1, 78)}${[[170, 420], [360, 640], [800, 640], [1060, 420]].map(([x, y]) => sprout(x, y, 2)).join('')}${G(960, 200, `${P('M-46,-14 L-48,-84 H-12 L-14,-14Z M26,-14 L24,-84 H60 L58,-14Z', ink(L, 4))}${P('M-60,-76 L-56,-220 H70 L74,-76 H12 L6,-190 L0,-76Z', ink(MID, 4))}${P('M-46,0 V-24 H-10 C6,-20 20,-14 20,0Z M26,0 V-24 H60 C76,-20 90,-14 90,0Z', ink(K, 2))}`, 1.15)}`,
      () => `${far}${green(420)}${G(700, 600, stump, 1.05)}${G(560, 612, farmer({ out: true, mood: 'smile', eyes: 'big', arm: [30, -92], arm2: [-40, -88] }), 1.05)}${dot(980, 110, 46, L, `stroke="${RED}" stroke-width="8"`)}${hut(180, 420, 0.6)}`),
    SC([12, 13], [10, 11], 'day', [0.5, 0.35],
      () => `${far}${field(440, [60, 190, 720, 860, 1000, 1130].map((x, i) => weed(x, 540, 0.8, i)).join(''))}${G(900, 620, stump, 1.3)}${G(760, 640, farmer({ out: true, eyes: 'big', arm: [30, -92] }), 1.3)}${W('아내', 370, 720, wife({ mood: 'angry', mouth: 'oh', arm: [44, -92], arm2: [-46, -92] }), 2)}${[90, 230, 520].map((x, i) => weed(x, 670, 1.1, i + 1)).join('')}`,
      () => `${glow(600, 340, 340)}${W('농부', 600, 850, farmer({ mood: 'smile', eyes: 'big', brow: 'up', mouth: 'pout', arm: [14, -157], arm2: [-60, -110], lean: 4 }), 2.7, 1, 262)}${line('M646,362 V322', 24)}${line('M646,362 V322', 16, L)}`),
    SC([14, 15, 16], [12, 13, 14], 'day', [0.5, 0.35],
      () => { const p = (x, c, sun, n) => `${P(`M${x},-20 h400 v735 h-400Z`, `fill="${c}" opacity=".5"`)}${sun}${P(`M${x},560 h400 v160 h-400Z`, `fill="${K}"`)}${G(x + 250, 566, stump, 0.72)}${G(x + 130, 568, farmer({ out: true, arm: [30, -92], ...n }), 0.92)}`; return `${p(0, L, dot(90, 120, 44, L, `stroke="${RED}" stroke-width="8"`), { eyes: 'big' })}${p(400, TAN, dot(600, 130, 46, RED, 'opacity=".8"'), { mouth: 'flat' }) + weed(740, 566, 0.6, 1)}${p(800, MID, P('M1093.8,80.2 A50,50 0 1 0 1134,153.8 A42,42 0 1 1 1093.8,80.2Z', `fill="${L}"`), { mood: 'sleep' }) + weed(1150, 566, 0.9, 1) + weed(830, 566, 0.8, 2)}${line('M400,-20 V715 M800,-20 V715', 12, L)}`; },
      () => `${far}${wild(420, 0.8)}${P('M420,715 C500,600 560,520 580,420 H640 C660,520 720,600 840,715Z', ink(L, 4))}${line('M600,470 q20,6 0,20 M610,530 q26,8 0,26 M620,610 q30,10 0,30', 4, TAN)}${st.wind({ x: 700, y: 230, s: 0.9 })}`,
      () => `${glow(600, 340, 340)}${G(960, 700, stump, 2.2)}${G(632, 312, web, 1.35)}${W('농부', 440, 840, farmer({ mood: 'sad', eyes: 'dot', mouth: 'sad', arm: [36, -150], arm2: [-42, -90], hd: 8 }), 2.45, 1, 268)}${G(792, 480, line('M0,-76 V0', 3) + dot(0, 6, 13, K) + line('M-24,-6 L0,6 L24,-6 M-24,20 L0,6 L24,20', 4))}`),
    SC([17, 18], [15, 16], 'day', [0.5, 0.35],
      () => `${far}${wild(380, 1)}${G(640, 560, stump, 1)}${G(500, 580, farmer({ out: true, mood: 'sad', eyes: 'shut' }), 1.1)}${Array.from({ length: 11 }, (_, i) => (i % 2 ? wilt(40 + i * 112, 690, 1.7) : weed(40 + i * 112, 690, 1.35, i))).join('')}`,
      () => `${far}${wild(420, 0.9)}${G(980, 590, stump, 0.85)}${G(870, 600, farmer({ out: true, mood: 'sad' }), 0.9)}${[700, 780, 1060, 1140].map((x, i) => weed(x, 640, 0.9, i)).join('')}${W('마을사람', 370, 740, man2({ arm: [80, -150], arm2: [-44, -90], pole: true }), 1.95, 1, 235)}`),
    SC([19, 20], [17, 18], 'dusk', [0.5, 0.35],
      () => `${field(560)}${G(840, 700, stump, 1.7)}${G(690, 720, farmer({ out: true, mood: 'sad', eyes: 'big', arm: [30, -92] }), 1.75)}${W('아내', 330, 740, wife({ mood: 'smile', brow: 'sad', mouth: 'open', arm: [76, -160], arm2: [-40, -92] }), 1.95)}${st.thought(G(900, 230, rab(), 0.8), { x: 900, y: 180, r: 120, from: [560, 250] })}`,
      () => `${glow(600, 340, 330)}${W('농부', 480, 840, farmer({ mood: 'sad', mouth: 'smile', brow: 'sad', blush: true, hd: 10, arm: [44, -186], arm2: [-42, -90] }), 2.4, 1, 268)}${G(890, 840, wife({ mood: 'happy' }), 2.1, -1)}`),
    SC([22, 23], [19, 19], 'day', [0.5, 0.35],
      () => `${far}${field(420, rowS(450, 0.7, 14))}${G(1040, 470, stump, 0.6)}${A(G(330, 640, farmer({ lean: 14, mood: 'happy', arm: [66, -112], arm2: [40, -90], hold: G(10, 0, hoe, 1, 1, 34) }), 1.55), { r: [0, 3], o: [330, 640] })}${A(G(760, 640, wife({ lean: 12, mood: 'happy', arm: [66, -112], arm2: [40, -90], hold: G(10, 0, hoe, 1, 1, 34) }), 1.5), { r: [3, 0], o: [760, 640] })}${[[560, 680], [620, 690], [1010, 680], [1070, 690]].map(([x, y]) => dot(x, y, 14, MID)).join('')}`,
      () => `${G(1030, 560, st.treeMaple({}), 0.95)}${earth(560)}${G(420, 680, farmer({ mood: 'happy', arm: [52, -110], arm2: [10, -100], hold: '' }), 1.7)}${G(500, 520, line('M-26,60 L-50,-80 M-12,60 L-20,-96 M0,60 V-100 M12,60 L20,-96 M26,60 L50,-80', 8, MID) + [[-52, -86], [-21, -104], [0, -110], [21, -104], [52, -86]].map(([x, y]) => oval(x, y, 12, 21, L, 3.4)).join('') + line('M-24,6 H24', 13, RED), 1.3)}${G(760, 680, wife({ mood: 'happy', arm: [50, -100] }), 1.65, -1)}${G(960, 660, P('M-60,0 C-76,-70 -30,-96 -24,-104 H24 C30,-96 76,-70 60,0Z', ink(TAN, 5)) + line('M-28,-98 H28', 10, RED), 0.85)}`),
    SC([24, 25], [20, 22], 'day', [0.5, 0.35],
      () => `${glow(600, 330, 330)}${field(560)}${G(780, 690, stump, 2)}${G(570, 690, farmer({ out: true, mood: 'sleep' }), 1.9)}${G(860, 200, puff(0, 0, 2.2))}${G(850, 226, rab(), 0.78)}`,
      () => `${dot(860, 350, 150, RED, 'opacity=".5"')}${far}${field(440)}${G(420, 480, hoe, 2, 1, 8)}${[600, 720, 840, 960, 1080].map((x, i) => sprout(x, 590, 1.3 + i * 0.32)).join('')}${G(180, 560, stump, 0.8)}`),
  ];
};
