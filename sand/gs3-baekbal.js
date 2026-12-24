// 백발백중(중국 초나라 활잡이 양유기). ko·en: 단계마다 시작하는 본문 줄 번호
// 양유기 — 반듯한 어깨, 긴 꿩 깃을 꽂은 붉은 이마 띠, 뾰족한 턱수염, 가죽 가슴막이와 팔목 싸개, 등에 화살통    구경꾼 — 키 작고 통통, 볼이 발그레, 머리에 버들잎이 붙음, 앞니가 큼
// 나그네 — 해진 큰 삿갓, 한쪽 눈썹이 올라감, 잿빛 콧수염, 보따리 맨 지팡이, 기운 겉옷    버드나무 — 이야기 내내 나오는 과녁
import stage from './kit-stage.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, cut, at, fist, feat } = k;
  const TAN = '#c8a05a', MID = '#7d5a30', st = stage(k);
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
  const box = (x, y, w, h, c = TAN, sw = 4) => P(`M${x},${y} h${w} v${h} h${-w}Z`, ink(c, sw));
  const guan = (c = TAN) => line('M-20,-40 L30,-46', 4) + P('M-10,-28 L-13,-52 C-4,-58 14,-58 22,-52 L18,-28Z', ink(c, 2.4)) + line('M4,-55 V-30', 2); // 상투관과 비녀
  const cap = (c = MID) => P('M-22,-9 C-28,-34 -12,-46 6,-46 C24,-46 36,-32 30,-9 C16,-18 -8,-18 -22,-9Z', ink(c, 2.4)) + line('M-14,-20 C-10,-34 2,-40 10,-42 M20,-20 C18,-30 12,-38 6,-42', 2, c === K ? L : K); // 부드러운 두건
  const slips = (n = 7, h = 60) => `${Array.from({ length: n }, (_, i) => box((i - n / 2) * 13, -h / 2, 13, h, L, 2.4) + line(`M${(i - n / 2) * 13 + 6.5},${-h / 2 + 14} V${h / 2 - 14}`, 2.2, MID, 'stroke-dasharray="4 7"')).join('')}${line(`M${-n * 6.5},${-h / 4} H${n * 6.5} M${-n * 6.5},${h / 4} H${n * 6.5}`, 2.6, RED)}`; // 대나무 책
  const earth = (y = 580, c = K) => P(`M-40,${y} C240,${y - 12} 440,${y + 8} 660,${y} C880,${y - 8} 1060,${y + 8} 1240,${y - 6} V715 H-40Z`, `fill="${c}"`);
  const bow = (p = 0, arrow = 0) => `${line('M-16,-96 C-4,-86 24,-46 14,0 C24,46 -4,86 -16,96', 13)}${line('M-16,-96 C-4,-86 24,-46 14,0 C24,46 -4,86 -16,96', 6, TAN)}${line(`M-16,-96 L${p ? -p : -16},0 L-16,96`, 3)}${arrow ? shaft(-p, 44) : ''}`;
  const shaft = (a, b) => `${line(`M${a},0 H${b}`, 6)}${P(`M${b},-9 L${b + 24},0 L${b},9Z`, ink(K, 1.6))}${P(`M${a},0 L${a - 12},-11 H${a + 12} L${a + 24},0 L${a + 12},11 H${a - 12}Z`, ink(RED, 2))}`;
  const quiver = `<g transform="rotate(-18)">${[-10, 0, 10].map((x) => line(`M${x},-150 V-196`, 4) + P(`M${x - 6},-184 L${x},-206 L${x + 6},-184Z`, ink(RED, 1.6))).join('')}${box(-6, -154, 34, 76, MID, 3)}</g>`;
  const yang = (o = {}) => `${o.sit || o.noq ? '' : `<g transform="scale(1,1.08)">${quiver}</g>`}${doll({ skirt: false, w: 1.14, h: 1.08, c: L, c2: MID, face: 'egg', brow: 'thick', stache: 'short', front: P('M2,22 L8,46 L14,22 C11,26 5,26 2,22Z', ink(K, 1.4)), hair: 'up', hat: bun(K, L) + P('M-22,-13 C-8,-21 16,-21 27,-13 L27,-5 C16,-13 -8,-13 -22,-5Z', ink(RED, 1.8)) + P('M-18,-14 C-40,-40 -44,-74 -30,-98 C-24,-70 -20,-44 -10,-16Z', ink(TAN, 2.2)) + line('M-30,-84 l-6,6 M-28,-68 l-9,8 M-24,-52 l-10,8', 2), deco: collar(MID) + P('M-22,-146 L-14,-120 H22 L28,-146 L36,-98 H-34Z', ink(MID, 2.6)) + line('M-8,-112 h20 M-10,-104 h24', 2.4, L), ...o })}`;
  const leaf = (s = 1, c = MID) => `<g transform="scale(${s})">${P('M0,-60 C22,-30 20,30 0,62 C-20,30 -22,-30 0,-60Z', ink(c, 3))}${line('M0,-60 V50 M0,-20 l12,-10 M0,4 l12,-10 M0,28 l10,-9 M0,-8 l-12,-10 M0,16 l-12,-10', 2.2, L)}${line('M0,-60 V-84', 4)}</g>`;
  const fan1 = (o = {}) => doll({ skirt: false, w: 1.46, h: 0.86, c: TAN, c2: MID, face: 'wide', brow: 'up', blush: true, hair: 'up', hat: bun(K, L) + G(16, -34, leaf(0.34, L), 1, 1, 60), front: P('M4,14 h5 v7 h-5Z M9,14 h5 v7 h-5Z', ink(L, 1.4)), deco: collar(L) + line('M-26,-62 H30', 3), ...o });
  const pack = line('M-60,-100 L60,60', 8, MID) + P('M-60,-104 C-100,-100 -104,-50 -70,-44 C-36,-40 -30,-90 -60,-104Z', ink(L, 3)) + line('M-60,-104 l-14,-14 M-60,-104 l6,-18', 6, L);
  const hatS = P('M-66,-6 C-40,-18 -16,-32 0,-54 H8 C24,-32 48,-18 74,-6 C40,-16 -32,-16 -66,-6Z', ink(TAN, 2.6)) + line('M-36,-15 L0,-48 M44,-15 L8,-48 M4,-17 V-50 M-14,-16 L2,-46 M22,-16 L6,-46', 1.8);
  const trav = (o = {}) => doll({ w: 1.12, h: 1.1, c: MID, c2: MID, face: 'long', brow: 'M-8,-7 q5,-3 9,-1 M12,-13 q6,-5 10,1', stache: 'M7,9 C0,8 -8,12 -12,22 M9,9 C16,8 24,12 28,22', hair: 'side', hat: hatS, deco: collar(TAN) + P('M-20,-124 h16 v16 h-16Z', ink(L, 2.2)) + line('M-22,-99 H26', 7, TAN), low: o.sit || o.kneel ? '' : P('M10,-60 h18 v18 h-18Z', ink(TAN, 2.2)) + line('M-30,-26 h12 v-12', 2.4, TAN), ...o, ...wrap(MID, o) });
  const crowd = (l, s, o = {}) => l.map(([x, y, i, f = 1]) => W('', x, y, doll({ skirt: i % 2 > 0, w: 1 + (i % 3) * 0.15, h: 0.88 + ((i * 7) % 5) * 0.05, c: [MID, L, K][i % 3], c2: [TAN, MID, K][(i * 2) % 3], face: ['slim', 'round', 'egg', 'wide'][i % 4], mood: ['laugh', 'happy', 'smile'][i % 3], stache: i % 4 === 2 ? 'droop' : undefined, hair: i % 2 ? 'plain' : 'up', back: i % 2 ? dot(4, -34, 14, K) : '', hat: i % 2 ? '' : [bun(K, L), cap(TAN), guan(MID)][(i / 2) % 3], deco: collar(i % 3 === 1 ? MID : L), ...o }), s, f)).join('');
  const willow = (x, y, s, f = 1) => G(x, y, st.treeWillow({}), s, f);
  const field = (y = 570) => `${st.mtRidge({ op: 0.28, y: y - 110 })}${P(`M-40,${y - 60} C300,${y - 80} 800,${y - 50} 1240,${y - 66} V715 H-40Z`, `fill="${TAN}"`)}`;
  const shoot = (o = {}) => yang({ mood: 'smile', brow: 'thick', mouth: 'flat', arm: [86, -152], arm2: [-34, -156], hold: '', ...o });
  const fly = (x, y, r = 0, s = 1) => `${G(x, y, shaft(-60, 50) + line('M-100,-14 h-70 M-96,14 h-90', 5, MID), s, 1, r)}`;
  // 백 번: 열 줄 열 칸 버들잎
  const hundred = (x, y, g, off = () => '') => Array.from({ length: 100 }, (_, i) => { const c = i % 10, r = Math.floor(i / 10); return G(x + c * g, y + r * 50, P('M-20,0 C-8,-13 8,-13 20,0 C8,13 -8,13 -20,0Z', ink(MID, 2.4)) + dot(0, 0, 5, RED), 1, 1, -20 + (off(i, 'r') || 0)).replace('<g ', `<g ${off(i, 'o') || ''} `); }).join('');
  const clap = (x, y, s = 1, sl = MID) => G(x, y, `${P('M-150,160 L-60,40 L-14,76 L-90,200Z', ink(sl, 5))}${P('M150,160 L60,40 L14,76 L90,200Z', ink(sl === MID ? TAN : MID, 5))}${P('M-64,48 C-70,0 -40,-60 -14,-84 C2,-92 8,-76 2,-60 L2,60 C-10,82 -50,84 -64,48Z', ink(L, 5))}${P('M64,48 C70,0 40,-60 14,-84 C0,-92 -4,-70 4,-54 L4,60 C10,82 50,84 64,48Z', ink(L, 5))}`, s);
  const kid = (o = {}) => doll({ skirt: false, w: 0.96, h: 0.8, c: TAN, c2: MID, face: 'kid', blush: true, brow: 'up', hair: 'kid', big: 1.7, hat: oval(3, -38, 10, 10, K, 2) + line('M-4,-30 H10', 5, RED), deco: collar(L), ...o });
  return [
    SC([0, 1, 2], [0, 1, 2], 'day', [0.5, 0.3],
      () => `${st.mtPillar({ op: 0.3, y: 430 })}${wet(470, TAN)}${willow(200, 590, 1.1)}${earth(584)}${W('양유기', 640, 650, yang({ mood: 'smile', arm: [70, -130], hold: bow(), arm2: [-50, -92] }), 1.6)}`,
      () => `${rays(560, 330, 270, 9, -175, -5, 40, RED, 8)}${W('양유기', 500, 830, shoot({ hold: '' }), 2.3)}${G(698, 480, bow(276 / 1.7, 1), 1.7)}`,
      () => `${field(560)}${willow(1080, 560, 1.05)}${line('M170,600 H1000', 5, K, 'stroke-dasharray="3 22"')}${G(130, 596, shoot(), 0.62)}${G(184, 502, bow(74 / 0.62, 1), 0.62)}${N('양유기', 130, 420)}${dot(960, 380, 40, 'none', `stroke="${RED}" stroke-width="6"`)}${G(960, 380, leaf(0.4, K), 1, 1, 10)}`),
    SC([3], [3], 'day', [0.5, 0.35],
      () => `${G(1000, 660, st.treeWillow({}), 1.5)}${W('구경꾼', 400, 780, fan1({ mood: 'surprise', eyes: 'big', mouth: 'open', arm: [80, -180], arm2: [-54, -90] }), 2.4, 1, 222)}${G(610, 330, leaf(0.75))}${fist(592, 348, 22, 6)}`),
    SC([4, 5], [4, 4], 'day', [0.5, 0.35],
      () => `${field(500)}${willow(1090, 490, 0.85)}${W('양유기', 700, 500, yang({ mood: 'smile', arm: [70, -130], hold: bow(), arm2: [-50, -92] }), 0.9)}${[90, 230, 370, 510, 650, 790, 930, 1070].map((x, i) => G(x, 760 + (i % 2) * 24, `${P(`M${-62 - (i % 3) * 8},0 C-60,-80 -40,-104 0,-106 C40,-104 60,-80 ${62 + (i % 3) * 8},0Z`, ink([MID, TAN, L][i % 3], 5))}${P('M-34,-140 C-36,-190 36,-190 34,-140 C32,-96 -32,-96 -34,-140Z', ink(K, 3))}${i % 3 === 1 ? P('M-90,-140 C-40,-170 -16,-196 0,-222 C16,-196 40,-170 90,-140 C40,-156 -40,-156 -90,-140Z', ink(TAN, 4)) : i % 3 === 2 ? P('M-36,-140 C-44,-200 44,-200 36,-140 C20,-152 -20,-152 -36,-140Z', ink(L, 4)) : dot(0, -190, 18, K) + line('M-14,-178 H14', 7, RED)}`)).join('')}`,
      () => `${G(1010, 610, st.treeWillow({}), 0.75)}${W('양유기', 480, 850, yang({ mood: 'talk', arm: [84, -176], arm2: [-60, -130], hold2: bow() }), 2.35, 1, 254)}`),
    SC([6, 7], [5, 5], 'day', [0.5, 0.35],
      () => `${G(390, 900, shoot({ mood: 'angry', mouth: 'flat', eyes: 'dot', arm: [200, -152], arm2: [-52, -160] }), 2.7)}${G(960, 456, bow(715 / 2.3, 1), 2.3)}${N('양유기', 390, 90)}${line('M1040,160 l40,-30 M1080,240 l50,-16', 8, RED)}`,
      () => `${[[90, -20], [230, -60], [980, -40], [1120, -10]].map(([x, y]) => line(`M${x},${y} C${x + 24},200 ${x - 20},420 ${x + 14},660`, 9, MID) + [120, 230, 340, 450, 560].map((q, i) => G(x + (i % 2 ? 24 : -20), q + y, leaf(0.55, TAN), 1, 1, i % 2 ? -30 : 30)).join('')).join('')}${line('M640,-20 C620,40 640,70 620,110', 12, MID)}${G(620, 330, leaf(3.2))}${G(620, 338, `${line('M-430,0 H20', 20)}${line('M-430,0 H10', 9, TAN)}${P('M-430,0 L-480,-46 H-350 L-310,0 L-350,46 H-480Z', ink(RED, 5))}${P('M20,-26 L96,0 L20,26Z', ink(K, 3))}`)}${rays(640, 338, 110, 8, -80, 80, 44, RED, 9)}`),
    SC([8], [6], 'day', [0.5, 0.35],
      () => `${field(560)}${crowd([[200, 650, 1], [340, 640, 0], [900, 650, 3, -1], [1040, 640, 2, -1]], 1.2, { mood: 'laugh', arm: [60, -200], arm2: [-60, -200] })}${W('구경꾼', 610, 680, fan1({ mood: 'laugh', arm: [70, -200], arm2: [-70, -200] }), 1.7, 1, 225)}`),
    SC([9, 10], [7, 8], 'day', [0.5, 0.35],
      () => `${field(590)}${willow(1060, 590, 1.35)}${W('양유기', 170, 640, shoot(), 1.3)}${G(282, 426, bow(156 / 1.2, 1), 1.2)}${[[470, 380, -4], [640, 320, 0], [560, 460, 2], [770, 390, 3]].map(([x, y, r]) => fly(x, y, r, 0.85)).join('')}${[[950, 330], [990, 420], [930, 480], [1090, 360], [1130, 460]].map(([x, y]) => G(x, y, leaf(0.42, K) + shaft(-66, 6), 0.9)).join('')}`,
      () => `${P('M150,50 H1050 V580 H150Z', ink(L, 7))}${hundred(222, 92, 84)}`),
    SC([11, 12], [9, 9], 'day', [0.5, 0.35],
      () => `${glow(600, 330, 340)}${W('구경꾼', 600, 780, fan1({ mood: 'laugh', eyes: 'wide', arm: [40, -186], arm2: [-40, -186] }), 2.7, 1, 222)}`,
      () => { const c = { arm: [8, -120], arm2: [-8, -120] }, cl = (x, y, s) => A(G(x, y, G(-3, 0, oval(0, -14, 8, 18, L, 3), 1, 1, -26) + G(5, 0, oval(0, -14, 8, 18, L, 3), 1, 1, 26), s), { r: [-7, 7], o: [x, y] }) + line(`M${x - 34 * s},${y - 14 * s} l${-16 * s},${-8 * s} M${x - 36 * s},${y + 2 * s} h${-18 * s} M${x + 34 * s},${y - 14 * s} l${16 * s},${-8 * s} M${x + 36 * s},${y + 2 * s} h${18 * s}`, 6, RED);
        return `${field(500)}${crowd([[130, 600, 0], [330, 610, 1], [870, 610, 3], [1070, 600, 2]], 1.4, c)}${W('구경꾼', 600, 700, fan1({ mood: 'laugh', ...c }), 1.9, 1, 222)}${[[133, 452], [326, 444], [882, 448], [1078, 452]].map(([x, y]) => cl(x, y, 1.1)).join('')}${cl(606, 498, 1.6)}`; }),
    SC([13, 14], [10, 11], 'day', [0.5, 0.35],
      () => `${field(560)}${crowd([[470, 620, 0], [590, 630, 1], [710, 620, 4], [830, 630, 3]], 0.95)}${W('나그네', 960, 660, trav({ mood: 'smile', arm: [40, -110], arm2: [-50, -130], hold2: `<g transform="translate(0,30)">${pack}</g>` }), 1.5, -1)}${P('M-40,-20 H200 C150,160 190,420 120,700 H-40Z', `fill="${K}"`)}${line('M190,40 C240,160 230,260 260,360 M170,30 C200,200 190,300 210,440 M200,30 C300,120 300,200 330,270', 8, MID)}`,
      () => `${glow(600, 330, 340)}${W('나그네', 560, 860, trav({ mood: 'smile', mouth: 'smile', arm: [74, -150], arm2: [-46, -90] }), 2.6, 1, 246)}`),
    SC([15, 16], [12, 12], 'day', [0.5, 0.35],
      () => `${rays(600, 330, 260, 9, -170, -10, 44, RED, 9)}${W('양유기', 600, 860, yang({ mood: 'angry', eyes: 'big', mouth: 'open', arm: [20, -128], arm2: [-60, -96] }), 2.6, 1, 262)}`,
      () => `${field(500)}${W('양유기', 440, 600, yang({ mood: 'angry', noq: true, arm: [34, -104], arm2: [-34, -104], hd: -6 }), 1.65)}${G(700, 560, bow(), 1.45, 1, 80)}${G(700, 604, shaft(-90, 60), 1.1)}${W('나그네', 980, 600, trav({ mood: 'smile', arm: [40, -100] }), 1.3, -1)}`),
    SC([17, 18, 19, 20], [13, 14, 15, 16], 'day', [0.5, 0.35],
      () => `${field(520)}${willow(1080, 540, 1)}${W('나그네', 680, 660, trav({ mood: 'smile', eyes: 'happy', arm: [70, -196], arm2: [-44, -92] }), 1.75)}${G(320, 580, bow(), 1.45, 1, 80)}`,
      () => `${st.thought(`${G(720, 420, shoot({ mood: 'sad', mouth: 'flat' }), 0.95)}${G(802, 263, bow(122, 1), 0.92)}${line('M680,130 C780,70 880,80 940,170', 5, MID, 'stroke-dasharray="4 14"')}${dot(690, 140, 22, RED)}${P('M930,150 a26,26 0 1 0 22,40 a22,22 0 0 1 -22,-40Z', ink(L, 3))}${[[900, 250], [950, 300], [910, 340]].map(([x, y]) => G(x, y, shaft(-26, 24), 0.8)).join('')}`, { x: 820, y: 270, r: 230, ry: 210, from: [480, 330] })}${W('나그네', 290, 850, trav({ mood: 'talk', arm: [80, -170], arm2: [-44, -92] }), 2.2, 1, 246)}`,
      () => `${G(420, 760, yang({ mood: 'sad', eyes: 'tight', mouth: 'oh', sweat: true, lean: 14, arm: [66, -96], arm2: [-20, -96] }), 2)}${G(560, 560, bow(), 1.5, 1, 30)}${puff(620, 330, 0.5)}${puff(690, 300, 0.32)}${line('M280,300 q-20,-20 -44,-14 M270,350 h-46', 8, MID)}${line('M700,300 C800,240 900,320 960,470', 5, MID, 'stroke-dasharray="4 16"')}${G(968, 500, shaft(-60, 40), 1, 1, 74)}${line('M1090,60 C1080,120 1100,160 1090,190', 7, MID)}${G(1090, 290, leaf(1.3))}${G(112, 0, `<g transform="translate(0,640)">${trav({ mood: 'talk' })}</g>`, 1).replace('<g ', '<g opacity="1" ')}${N('나그네', 112, 350)}`,
      () => `${hundred(420, 80, 74, (i, w) => (w === 'o' ? `opacity="${[1, 0.8, 0.55, 0.3, 0.16][Math.min(4, Math.floor((i % 10) / 2.4 + Math.floor(i / 10) / 5))]}"` : 0))}${A(Array.from({ length: 40 }, (_, i) => dot(700 + ((i * 97) % 480), 120 + ((i * 61) % 470), 4 + (i % 4) * 1.6, MID)).join(''), { t: [[0, 0], [26, 10]] })}${G(960, 610, shaft(-90, 60), 1.2, 1, 12)}${W('나그네', 200, 760, trav({ mood: 'sad', eyes: 'shut', arm: [66, -170], arm2: [-40, -92] }), 1.85, 1, 246)}`),
    SC([21, 22], [17, 18], 'dusk', [0.5, 0.35],
      () => `${glow(600, 330, 340)}${W('양유기', 600, 860, yang({ mood: 'smile', eyes: 'shut', mouth: 'smile', arm: [20, -150], arm2: [-44, -92], hd: 6, noq: true }), 2.6, 1, 262)}`,
      () => `${st.mtRidge({ op: 0.3, y: 430 })}${wet(450, TAN)}${G(640, 610, st.treeWillow({}), 1.75)}${earth(600)}${G(210, 480, bow(), 1.25, 1, 14)}${W('양유기', 400, 640, yang({ sit: true, skirt: false, mood: 'happy', noq: true, arm: [46, -100], hold: P('M-10,-10 H16 L10,8 H-4Z', ink(L, 3)) }), 1.4, 1, 230)}${W('나그네', 880, 650, trav({ sit: true, mood: 'happy', arm: [40, -96] }), 1.3, -1, 215)}${box(330, 596, 130, 26, MID, 4)}`),
    SC([23, 24, 25, 26], [19, 19, 20, 21], 'dawn', [0.5, 0.4],
      () => `${wall(TAN, 0.4)}${floor(560, MID)}${G(600, 330, slips(56, 320), 1.2)}${G(420, 460, `<g opacity=".95">${shoot()}</g>`, 0.95)}${G(502, 303, bow(114, 1), 0.92)}${G(760, 450, st.treeWillow({}), 0.62)}`,
      () => `${[[300, 200], [600, 160], [900, 200], [300, 440], [600, 410], [900, 440]].map(([x, y]) => G(x, y, leaf(1.3), 1, 1, 8) + G(x, y, shaft(-120, 10), 1.15)).join('')}`,
      () => `${earth(610, TAN)}${W('', 280, 650, kid({ mood: 'happy', arm: [80, -180], arm2: [-44, -90] }), 1.75)}${G(850, 640, `${[[-22, -20], [-8, -6], [8, 8], [22, 20]].map(([a, b]) => line(`M${a * 0.6},-110 L${b * 1.6},-220`, 6) + P(`M${b * 1.6 - 8},-214 L${b * 1.6 + 2},-242 L${b * 1.6 + 10},-212Z`, ink(RED, 2))).join('')}${P('M-26,-150 H26 L20,-104 C70,-90 74,-10 40,0 H-40 C-74,-10 -70,-90 -20,-104Z', ink(MID, 5))}${line('M-54,-60 H54', 5, L)}`, 1.2)}${line('M450,320 C560,190 700,190 800,270', 6, MID, 'stroke-dasharray="4 18"')}${G(640, 222, shaft(-50, 36), 0.95, 1, 4)}`,
      () => `${st.mtRidge({ op: 0.3, y: 450 })}${G(820, 620, st.treeWillow({}), 1.7)}${earth(610)}${W('', 520, 680, kid({ sit: true, mood: 'happy', eyes: 'shut', mouth: 'smile', arm: [44, -90], arm2: [-44, -90], hd: 8 }), 1.8)}${G(330, 650, slips(6, 40) + '', 1.1, 1, 6)}${G(700, 664, shaft(-60, 40), 1)}${dot(180, 160, 56, RED, 'opacity=".6"')}`),
  ];
};
