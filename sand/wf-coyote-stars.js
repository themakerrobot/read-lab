// 코요테가 뿌린 별(북아메리카 남서쪽 책상 산 고장의 옛이야기). ko·en: 단계마다 시작하는 본문 줄 번호
// 별지기 할머니 — 뒤로 묶어 흰 실을 감은 센머리, 위아래에 붉은 띠를 두른 짙은 모직 옷, 굵은 목걸이, 느긋한 눈웃음. 넓은 줄무늬 담요에 반짝이는 돌이 가득
// 코요테 — 어리고 통통함, 한쪽 귀가 접힘, 정수리에 뻗친 털 한 줌, 앞니 하나, 늘 까딱거리는 큰 꼬리
import stage from './kit-stage.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, cut, at, fist, feat, moon, when, grass } = k;
  const SKIN = '#b8874c'; // 이 겨레 사람의 살빛
  const TAN = '#c8a05a', MID = '#7d5a30', PALE = '#ead9b0', DK = '#5e4324', st = stage(k);
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 3) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const dot = (x, y, r, c = L, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
  const oval = (x, y, rx, ry, c = L, sw = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(c, sw)}/>`;
  const earth = (y = 580, c = K) => P(`M-40,${y} C240,${y - 12} 440,${y + 8} 660,${y} C880,${y - 8} 1060,${y + 8} 1240,${y - 6} V715 H-40Z`, `fill="${c}"`);
  const floor = (y = 590, c = K) => P(`M-40,${y} H1240 V715 H-40Z`, `fill="${c}"`);
  const glow = (x, y, r, o = 0.5) => dot(x, y, r, L, `opacity="${o}"`);
  const blob = (l, c, sw = 2.6) => l.map(([x, y, r]) => dot(x, y, r, c, `stroke="${K}" stroke-width="${sw * 2}"`)).join('') + l.map(([x, y, r]) => dot(x, y, r, c)).join('');
  const rays = (x, y, r, n = 7, a0 = -160, a1 = -20, l = 40, c = K, sw = 8) => A(Array.from({ length: n }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a); return line(`M${(x + r * C).toFixed(1)},${(y + r * S).toFixed(1)} L${(x + (r + l) * C).toFixed(1)},${(y + (r + l) * S).toFixed(1)}`, sw, c); }).join(''), { s: [1, 1.05], o: [x, y] });
  // 사람 하나: 발끝 원점. c 윗옷·c2 아래옷, ac 팔(맨팔이면 SKIN), sc 신발, bare 맨발, skirt 치마/바지, w 너비·h 몸 길이, sit·kneel·walk, arm·arm2 손끝, hold·hold2 든 것, back·front·hat 머리 뒤·얼굴 위·머리 위, deco·low·ruff 몸 장식
  const sleeve = (c) => P('M-30,-12 L10,-10 L8,40 C-6,44 -20,42 -28,36Z', ink(c, 3));
  const doll = (o = {}) => {
    const { skirt = true, c = K, c2 = c, w = 1, h = 1, arm = [44, -92], arm2 = [-44, -92], hold = '', hold2 = '', hd = 0, lean = 0, walk = false, sit = false, kneel = false, big = 1.5, back = '', front = '', hat = '', deco = '', low = '', ruff = '', sk = SKIN, hose = sk, ac = c, sc = K, flare = 1, btn = true, slv, bare = false, ...f } = o;
    const ed = (q) => (q === K ? `fill="${K}" stroke="${L}" stroke-width="2" stroke-linejoin="round"` : ink(q, 3.2)), sm = (q) => (q === K ? L : K);
    const limbO = (s, e, hd2, it) => {
      const [dx, dy] = [e[0] - s[0], e[1] - s[1]], d = Math.hypot(dx, dy) || 1, b = Math.sqrt(Math.max(0, 74 * 74 - d * d)) * 0.6, q = (Math.abs(dx / d) < 0.35 ? s[0] * -dy > 0 : dx > 0) ? 1 : -1, m = [s[0] + dx / 2 - (dy / d) * b * q, s[1] + dy / 2 + (dx / d) * b * q];
      const r = `M${s} Q${m[0].toFixed(1)},${m[1].toFixed(1)} ${e}`;
      return `${it ? G(e[0], e[1], it) : ''}${line(r, 21, ac === K ? L : K)}${line(r, ac === K ? 17 : 15, ac)}${fist(e[0], e[1], 9.5).replaceAll(L, sk)}`;
    };
    const dn = sit || kneel ? 42 : 0, W = (x) => +(x * w).toFixed(1);
    const shoe = (x, y = 0) => P(`M${x - 9},${y - 12} H${x + 8} C${x + 18},${y - 10} ${x + 24},${y - 6} ${x + 22},${y} H${x - 10}Z`, bare ? ink(sk, 2.8) : ed(sc));
    const leg = (x, r) => { const d = P(`M${x - 8},-48 H${x + 8} L${x + 7},-8 H${x - 7}Z`, ink(hose, 2.8)) + P(`M${x - 13},-76 H${x + 13} L${x + 11},-34 H${x - 11}Z`, ed(c2)) + shoe(x); return walk ? A(d, { o: [x * 0.3, -70], r }) : d; };
    const under = skirt
      ? (dn ? P(`M${W(-18)},-58 C${W(-54)},-50 ${W(-64)},-20 ${W(-62)},0 H${W(68)} C${W(72)},-26 ${W(56)},-54 ${W(20)},-58Z`, ed(c2)) + line(`M${W(-20)},-44 C${W(-32)},-30 ${W(-34)},-18 ${W(-34)},-8 M${W(16)},-46 C${W(34)},-34 ${W(38)},-20 ${W(38)},-8`, 2.6, sm(c2))
        : (walk ? A(shoe(-20), { o: [0, -60], r: [-10, 10] }) + A(shoe(16), { o: [0, -60], r: [10, -10] }) : shoe(-22) + shoe(14)) + P(`M${W(-18)},-100 C${W(-30 - 12 * flare)},${-72 - 12 * flare} ${W(-36 - 24 * flare)},-34 ${W(-40 - 22 * flare)},-7 C${W(-20 - 10 * flare)},1 ${W(20 + 10 * flare)},1 ${W(41 + 21 * flare)},-7 C${W(38 + 22 * flare)},-34 ${W(33 + 11 * flare)},${-72 - 12 * flare} ${W(20)},-100Z`, ed(c2)) + (flare > 0.5 ? line(`M${W(-9)},-90 C${W(-24)},-62 ${W(-32)},-34 ${W(-32)},-10 M${W(10)},-90 C${W(24)},-62 ${W(34)},-34 ${W(34)},-10`, 2.6, sm(c2)) : line(`M${W(-4)},-98 C${W(8)},-66 ${W(14)},-34 ${W(12)},-4`, 2.6, sm(c2))))
      : sit ? line('M-6,-46 H40 V-22', 27, sm(c2)) + line('M-6,-46 H40 V-22', 23, c2) + line('M40,-18 V-8', 15, K) + line('M40,-18 V-8', 10, hose) + shoe(40)
        : kneel ? line('M-6,-44 L-12,-10 L-46,-8', 25, sm(c2)) + line('M-6,-44 L-12,-10 L-46,-8', 21, c2) + line('M6,-46 L42,-44 V-10', 25, sm(c2)) + line('M6,-46 L42,-44 V-14', 21, c2) + shoe(40)
          : leg(-14, [-16, 14]) + leg(14, [14, -16]);
    const top = skirt ? P(`M${W(-20)},-150 C${W(-28)},-130 ${W(-22)},-110 ${W(-18)},-96 H${W(20)} C${W(24)},-110 ${W(30)},-130 ${W(22)},-150 C10,-157 -8,-157 ${W(-20)},-150Z`, ed(c))
      : P(`M${W(-22)},-150 C${W(-32)},-126 ${W(-34)},-96 ${W(-42)},${dn ? -78 : -52} H${W(44)} C${W(36)},-96 ${W(34)},-126 ${W(24)},-150 C10,-157 -8,-157 ${W(-22)},-150Z`, ed(c)) + line(`M2,-146 V${dn ? -82 : -56}`, 2.6, sm(c)) + (btn ? [-134, -116, -98].map((y) => dot(9, y, 2.8, sm(c))).join('') : '');
    return `<g transform="scale(1,${h})">${under}${low}<g transform="translate(0,${dn}) rotate(${lean},0,-98)">${limbO([W(-17), -140], arm2, 0, (slv ? `<g transform="scale(-1,1)">${sleeve(slv)}</g>` : '') + hold2)}${top}${deco}<g transform="translate(-2,-187) scale(${big},${+(big / h).toFixed(3)}) rotate(${hd - lean * 0.5})">${k.head({ view: 'front', hair: 'none', ...f }, { back: '<!--b-->', front: '<!--f-->', hat: '<!--h-->' }).replaceAll(L, sk).replace('<!--b-->', () => back).replace('<!--f-->', () => front).replace('<!--h-->', () => hat)}</g>${ruff}${limbO([W(18), -140], arm, 0, (slv ? sleeve(slv) : '') + hold)}</g></g>`;
  };
  const face = (x, y, s, o = {}) => G(x, y, feat({ view: 'front', ...o }), s);
  const tube = (d, sw, c) => line(d, sw + 6) + line(d, sw, c);
  const S = (ko, en, sky, light, ...f) => ({ ko, en, sky, light, draw: () => f[at.step]() });
  const TYPES = {
    coyote: { c: TAN, W: 45, back: P('M-24,-10 L-34,-64 L6,-30Z', ink(TAN, 3)) + P('M-20,-26 L-28,-52 L-6,-32Z', `fill="${DK}"`) + P('M12,-28 C16,-50 28,-58 38,-56 L62,-34 L46,-30 L38,-10Z', ink(TAN, 3)) + P('M38,-56 L64,-32 L44,-30Z', ink(DK, 2.6)), skull: 'M-34,0 C-33,-22 -14,-32 7,-32 C28,-32 47,-22 48,0 L58,8 L46,12 L50,24 L34,22 C26,32 18,37 7,37 C-4,37 -12,32 -20,22 L-36,24 L-32,12 L-44,8Z', face: P('M-26,10 C-14,-2 -4,4 0,-4 H14 C18,4 28,-2 40,10 C34,28 22,35 7,35 C-8,35 -20,28 -26,10Z', `fill="${L}"`) + P('M-2,8 H16 Q15,19 7,19 Q-1,19 -2,8Z', `fill="${K}"`), top: P('M-4,-30 C-14,-44 -8,-52 -2,-56 C0,-48 4,-46 6,-44 C8,-54 16,-58 22,-58 C16,-48 20,-40 16,-30Z', ink(DK, 2.4)), my: 26, tail: P('M-28,-54 C-70,-64 -118,-56 -140,-104 C-160,-60 -140,-14 -92,-6 C-62,-2 -40,-14 -26,-28Z', ink(TAN, 3)) + P('M-140,-104 C-156,-76 -152,-54 -144,-40 C-136,-50 -130,-46 -122,-60 C-132,-70 -138,-84 -140,-104Z', `fill="${DK}"`), qt: '', belly: PALE },
  };
  // 두 발로 선 동물: 발끝 원점, 키 약 200, 앞얼굴
  const bhead = (t, { mood = 'smile', open = false, mouth, front = '', hat = '', ...o } = {}) => {
    const T = TYPES[t], mo = T.wide ? (mouth === 'flat' || mood === 'sad' ? line('M-14,18 Q7,10 28,18', 3) : open || mouth === 'open' || mouth === 'laugh' ? P('M-20,11 Q7,20 34,11 Q28,28 7,28 Q-14,28 -20,11Z', `fill="${K}"`) : line('M-20,12 Q7,24 34,12', 3)) : '';
    return `${T.back || ''}${P(T.skull, ink(T.c, 3))}${T.face || ''}${feat({ view: 'front', nose: 'M7,8', mood, my: T.my, ...(open ? { mouth: 'laugh' } : mouth ? { mouth } : {}), ...(T.eyes ? { eyes: T.eyes, brow: 'none', mouth: 'none' } : {}), ...o, ...(T.beak ? { mouth: 'none' } : {}) })}${T.beak ? T.beak(open) : ''}${mo}${T.top || ''}${front}${hat}`;
  };
  const beast = (t, { arm = [56, -78], arm2 = [-56, -78], hold = '', hold2 = '', hd = 0, lean = 0, walk = false, sit = false, tail = true, big = 1.3, deco = '', ...o } = {}) => {
    const T = TYPES[t], W = T.W, q = 16, up = sit ? 26 : 0;
    const leg = (x, a) => A(sit ? P(`M${x > 0 ? 6 : -6},-26 Q${x * 2.6},-34 ${x * 2.6},-6 q0,8 -${x > 0 ? 12 : -12},8 H${x > 0 ? 6 : -6}Z`, ink(T.c, 3)) + oval(x * 2.5, -8, 13, 11, T.belly, 3) : tube(`M${x},-34 V-10`, 20, T.c) + P(`M${x - 14},-11 h28 q8,2 6,11 h-36Z`, ink(T.c, 3)), { r: walk ? [-a, a] : [0, 0], o: [x, -36] });
    const lim = ([x, y], s) => { const sx = s * W * 0.68, mx = sx + (x - sx) * 0.4 + s * 8, my = (-108 + y) / 2 + 12; return tube(`M${sx},-108 Q${mx.toFixed(1)},${my} ${x},${y}`, q, T.c) + dot(x, y, 11, T.c, `stroke="${K}" stroke-width="3"`); };
    return `${tail ? G(0, up * 0.6, A(T.tail, { r: [-4, 6], o: [-26, -40] })) : ''}${sit ? '' : leg(-W * 0.45, 14) + leg(W * 0.45, -14)}<g transform="translate(0,${up}) rotate(${lean},0,-40)">${G(arm2[0], arm2[1], hold2)}${lim(arm2, -1)}${P(`M0,-128 C${W * 0.9},-128 ${W * 1.08},-70 ${W},-44 C${W * 0.8},-22 ${-W * 0.8},-22 ${-W},-44 C${-W * 1.08},-70 ${-W * 0.9},-128 0,-128Z`, ink(T.c, 3.4))}${P(`M0,-104 C${W * 0.6},-104 ${W * 0.68},-66 ${W * 0.62},-48 C${W * 0.5},-32 ${-W * 0.5},-32 ${-W * 0.62},-48 C${-W * 0.68},-66 ${-W * 0.6},-104 0,-104Z`, `fill="${T.belly}"`)}${sit ? leg(-W * 0.45, 0) + leg(W * 0.45, 0) : ''}${deco}<g transform="translate(${(-7 * big).toFixed(1)},-150) rotate(${hd}) scale(${big})">${bhead(t, o)}</g>${G(arm[0], arm[1], hold)}${lim(arm, 1)}</g>`;
  };
  // 네 발 동물: 발끝 원점, 오른쪽을 봄, 몸 길이 약 200, 앞얼굴. ride 등에 탄 것(등 높이 -118), hold 입에 문 것, low 몸을 낮춤
  const quad = (t, { run = false, walk = false, low = 0, hd = 0, neck = [92, -146], big = 1.25, hold = '', ride = '', deco = '', ...o } = {}) => {
    const T = TYPES[t], q = T.lw || 20;
    const leg = (x, r, c) => { const h = -70 + low, d = tube(`M${x},${h} Q${x + (x > 0 ? 6 : -8)},${h * 0.5} ${x},-10`, q, c) + P(T.hoof ? `M${x - 12},-14 h24 l4,14 h-32Z` : `M${x - 13},-13 h26 q10,3 8,13 h-36Z`, ink(T.hoof ? K : c, 3)); return run || walk ? A(d, { r, o: [x, h] }) : d; };
    const R = run ? [[-42, 26], [44, -24], [-30, 36], [34, -34]] : [[-12, 12], [12, -12], [12, -12], [-12, 12]];
    return `<g transform="translate(0,${low})">${A(T.qt, { r: [-6, 8], o: [-88, -100] })}</g>${leg(70, R[0], T.far || T.c)}${leg(-52, R[1], T.far || T.c)}<g transform="translate(0,${low})">${line(`M66,-92 L${neck[0] - 6},${neck[1] + 14}`, 50)}${P('M-92,-112 C-58,-126 40,-126 78,-122 C104,-102 98,-66 64,-60 C20,-50 -46,-50 -80,-62 C-106,-74 -108,-100 -92,-112Z', ink(T.c, 4))}${line(`M66,-92 L${neck[0] - 6},${neck[1] + 14}`, 42, T.c)}${P('M-70,-66 C-30,-58 24,-58 62,-68 C40,-84 -44,-84 -70,-66Z', `fill="${T.belly}"`)}${T.mark || ''}${deco}</g>${leg(46, R[2], T.c)}${leg(-76, R[3], T.c)}<g transform="translate(0,${low})">${ride}<g transform="translate(${neck[0] - 7 * big},${neck[1]}) rotate(${hd})">${`<g transform="scale(${big})">${bhead(t, o)}</g>`}${hold ? G(7 * big, 34 * big, hold) : ''}</g></g>`;
  };
  const coy = (o = {}) => beast('coyote', { big: 1.45, blush: true, ...o });
  // ── 별 ──
  const tw = (x, y, s = 1, c = L) => G(x, y, P('M0,-24 L6,-6 L24,0 L6,6 L0,24 L-6,6 L-24,0 L-6,-6Z', c === L ? `fill="${L}"` : ink(c, 3)), s);
  const blink = (l) => l.map(([x, y, s], i) => A(tw(x, y, s), { s: i % 2 ? [0.85, 1.15] : [1.15, 0.85], o: [x, y] })).join('');
  const gem = (x, y, s = 1) => G(x, y, P('M0,-20 L17,-8 L13,14 L-13,14 L-17,-8Z', ink(L, 3)) + line('M-17,-8 H17 M0,-20 L-5,-8 L0,14 M0,-20 L5,-8', 2, MID), s);
  const dip = [[0, 0], [52, 22], [104, 26], [160, 44], [168, 98], [250, 104], [262, 44]];
  const dipper = (x, y, s, ln = false) => `${ln ? line(`M${dip.map(([a, b]) => `${x + a * s},${y + b * s}`).join(' L')} L${x + 160 * s},${y + 44 * s}`, 3.5, L, 'opacity=".7" stroke-dasharray="2 9"') : ''}${blink(dip.map(([a, b]) => [x + a * s, y + b * s, 0.75 * s + 0.2]))}`;
  const pole = (x, y, s = 1.5) => `${dot(x, y, 34 * s, L, 'opacity=".25"')}${tw(x, y, s * 1.2)}${G(x, y, line('M-34,-34 L-22,-22 M34,-34 L22,-22 M-34,34 L-22,22 M34,34 L22,22', 4, L), s * 0.8)}`;
  const many = (n, x0, x1, y0, y1, q = 0) => Array.from({ length: n }, (_, i) => { const f = (v) => v - Math.floor(v), x = x0 + f(i * 0.618 + q) * (x1 - x0), y = y0 + f(i * 0.417 + i * i * 0.013 + q) * (y1 - y0); return i % 4 ? dot(x.toFixed(0), y.toFixed(0), 3.6 + (i % 3) * 1.5, L) : tw(x.toFixed(0), y.toFixed(0), 0.4 + (i % 3) * 0.13); }).join('');
  // 은하수: 왼쪽 아래에서 오른쪽 위로
  const river = (o = 1, dy = 0) => `<g opacity="${o}">${P(`M-60,${430 + dy} C200,${360 + dy} 360,${190 + dy} 640,${190 + dy} C860,${190 + dy} 1000,${60 + dy} 1240,${-30 + dy} V${110 + dy} C1040,${190 + dy} 900,${320 + dy} 660,${316 + dy} C440,${320 + dy} 240,${500 + dy} -60,${560 + dy}Z`, `fill="${L}" opacity=".32"`)}${Array.from({ length: 90 }, (_, i) => { const t = i / 90, x = -30 + t * 1260, c = 495 - 200 * (1 / (1 + Math.exp(-(x - 260) / 90))) - 260 * (1 / (1 + Math.exp(-(x - 980) / 110))) + dy, y = c + (((i * 0.618) % 1) - 0.5) * 110; return dot(x.toFixed(0), y.toFixed(0), 3.4 + (i % 4) * 1.4, L); }).join('')}</g>`;
  // ── 할머니 ──
  const wrapH = P('M-24,10 C-38,-24 -14,-41 4,-41 C22,-41 44,-24 33,10 C33,-6 22,-19 6,-27 C-10,-19 -23,-6 -24,10Z', ink(PALE, 2.6)) + line('M5,-40 V-28 M-8,-36 C-18,-28 -24,-16 -25,-4 M18,-36 C28,-28 33,-16 34,-4 M-18,-30 C-24,-22 -28,-12 -28,-2', 2, MID);
  const bunB = G(-23, 12, P('M-12,-18 C-26,-24 -26,-6 -14,-4 C-28,0 -26,22 -10,18 C2,20 4,4 -4,0 C6,-6 2,-22 -12,-18Z', ink(PALE, 2.8)) + line('M-18,-3 H2 M-18,2 H2', 3, DK), 0.95);
  const beads = [[-22, -144], [-18, -130], [-8, -120], [4, -117], [16, -120], [25, -130], [28, -144]].map(([x, y]) => dot(x, y, 6.5, L, `stroke="${K}" stroke-width="2.4"`)).join('') + P('M-6,-114 a10,10 0 1 0 20,0 l-6,0 a4,5 0 1 1 -8,0Z', ink(PALE, 2));
  const band = (y, w) => line(`M${-w},${y} Q0,${y + 8} ${w},${y}`, 11, RED);
  const gran = (o = {}) => doll({ c: K, c2: K, sc: TAN, w: 1.2, flare: 0.75, face: 'round', mood: 'happy', cheek: false, back: bunB, hat: wrapH, onFace: line('M-15,14 q-4,-3 -4,-7 M22,14 q4,-3 4,-7', 1.8), low: o.sit || o.kneel ? band(-14, 66) : band(-24, 58), deco: line('M-20,-104 H22', 8, RED) + beads, ...o });
  // 담요: 가운데 원점, 돌이 가득
  const rug = 'M-190,-26 C-120,-46 120,-46 190,-26 L230,44 C140,64 -140,64 -230,44Z';
  const pile = [[-120, 0], [-84, 14], [-50, -6], [-20, 18], [14, -8], [46, 16], [82, -4], [116, 12], [-100, -22], [-60, -28], [-16, -32], [30, -34], [70, -28], [104, -20], [-40, -48], [2, -56], [44, -52]];
  const blanket = (x, y, s, n = 17) => G(x, y, P(rug, ink(PALE, 5)) + line('M-204,-4 C-130,-22 130,-22 204,-4', 13, DK) + line('M-216,20 C-130,4 130,4 216,20', 9, RED) + (n ? dot(0, -20, 130, L, 'opacity=".35"') : '') + pile.slice(0, n).map(([a, b], i) => gem(a, b - 6, 0.9 + (i % 3) * 0.12)).join(''), s);
  // ── 땅 ── 책상 산과 바위
  const mesa = (x, y, s, o = 1, c = DK) => G(x, y, `<g opacity="${o}">${P('M-200,0 L-150,-60 L-126,-66 L-116,-160 L118,-160 L130,-64 L156,-56 L210,0Z', ink(c, 4))}${line('M-116,-130 H118 M-122,-96 H124 M-60,-158 L-64,-70 M20,-158 L22,-70 M76,-158 L82,-70', 3.4, c === DK ? MID : DK)}</g>`, s);
  const land = (y = 560, c = DK) => P(`M-40,${y} C240,${y - 14} 500,${y + 10} 760,${y - 4} C960,${y - 12} 1100,${y + 8} 1240,${y - 6} V715 H-40Z`, ink(c, 5));
  const sage = (x, y, s) => G(x, y, line('M0,0 Q-20,-30 -44,-40 M0,0 Q-10,-40 -16,-62 M0,0 Q12,-36 20,-60 M0,0 Q24,-24 46,-36', 7, TAN), s);
  const ledge = P('M-40,715 V470 C60,440 240,430 470,440 C560,446 600,470 590,520 C560,560 560,620 600,715Z', ink(DK, 6)) + line('M20,520 H300 M60,590 H420 M10,650 H260', 5, MID);
  const backG = (s = 1) => `${P('M-70,0 C-66,-70 -40,-130 0,-134 C40,-130 66,-70 70,0Z', `fill="${K}" stroke="${L}" stroke-width="3"`)}${line('M-64,-20 Q0,-8 64,-20', 10, RED)}${dot(0, -168, 38, PALE, `stroke="${K}" stroke-width="4"`)}${G(0, -156, P('M-14,-20 C-26,-22 -24,-4 -12,-2 C-24,2 -24,20 -8,18 H8 C24,20 24,2 12,-2 C24,-4 26,-22 14,-20 C6,-26 -6,-26 -14,-20Z', ink(L, 3)) + line('M-14,-4 H14 M-14,1 H14', 3, DK), 1)}`;
  const backC = `${G(40, -10, P('M0,0 C60,10 110,-10 100,-70 C70,-60 30,-50 0,-30Z', ink(TAN, 4)) + P('M100,-70 C108,-40 96,-22 84,-12 C78,-26 80,-40 76,-54Z', `fill="${DK}"`), 1)}${P('M-54,0 C-60,-60 -40,-112 0,-114 C40,-112 60,-60 54,0Z', ink(TAN, 4))}${P('M-34,-160 L-46,-220 L-4,-184Z M12,-184 C20,-210 34,-214 44,-206 L66,-178 L44,-168Z', ink(TAN, 4))}${dot(0, -150, 44, TAN, `stroke="${K}" stroke-width="4"`)}`;
  // 어두운 밤하늘 위에 그림
  const D = (ko, en, sky, light, ...f) => S(ko, en, sky, light, ...f.map((g) => () => P('M-40,-20 H1240 V715 H-40Z', `fill="${K}" opacity=".48"`) + g()));
  return [
    // 별 없는 하늘, 별 담요
    D([0, 1, 2], [0, 0, 1], 'night', [0.5, 0.5],
      () => `${mesa(250, 566, 1.3)}${mesa(930, 566, 1.6)}${mesa(610, 566, 0.7, 0.6)}${land(560, K)}${sage(180, 620, 0.9)}${sage(560, 640, 1)}${sage(1020, 620, 0.8)}`,
      () => `${P('M-40,-20 H1240 V715 H-40Z', `fill="${K}" opacity=".5"`)}${dot(600, 500, 150, L, 'opacity=".12"')}${land(600, K)}${G(600, 640, doll({ skirt: false, c: PALE, c2: TAN, hair: 'plain', face: 'egg', btn: false, mood: 'sad', eyes: 'big', sc: TAN, arm: [88, -130], arm2: [-88, -130], back: P('M-24,-8 C-32,10 -30,34 -24,40 H32 C38,30 38,8 31,-8Z', `fill="${K}"`), hat: line('M-24,-8 C-12,-20 20,-20 31,-8', 6, RED) }), 1.25)}${[[180, 470], [1010, 430], [930, 545]].map(([x, y]) => dot(x, y, 8) + dot(x + 26, y, 8)).join('')}${line('M480,330 q-10,-26 12,-34 q26,-4 22,18 q-2,14 -18,20 v12 M496,372 v2 M700,320 q-10,-26 12,-34 q26,-4 22,18 q-2,14 -18,20 v12 M716,362 v2', 7, L)}`,
      () => `${mesa(1010, 560, 1.2, 0.6)}${land(570, K)}${dot(650, 520, 300, L, 'opacity=".3"')}${G(330, 650, gran({ sit: true, arm: [76, -110], arm2: [20, -76] }), 1.75)}${blanket(730, 600, 1.35)}${blink([[560, 420, 0.7], [800, 380, 0.9], [960, 470, 0.6], [690, 460, 0.6]])}`),
    // 하나씩 놓아야지
    D([3, 4], [2, 3], 'night', [0.5, 0.45],
      () => `${dot(760, 330, 260, L, 'opacity=".35"')}${land(640, K)}${G(420, 800, gran({ mood: 'smile', mouth: 'open', brow: 'soft', hd: -4, arm: [96, -170], arm2: [-30, -90] }), 2.75)}${G(706, 296, gem(0, 0, 2.6))}${blink([[800, 200, 0.8], [830, 330, 0.6], [640, 190, 0.6]])}${N('별지기', 410, 90)}`,
      () => `${land(620, K)}${G(300, 690, gran({ mouth: 'open', hd: -6, arm: [70, -180], arm2: [-40, -96] }), 1.95)}${st.thought(`${P('M560,40 H1140 V520 H560Z', `fill="${MID}"`)}${tw(900, 140, 1.8)}${mesa(700, 390, 0.7)}${P('M560,380 C740,360 960,400 1140,376 V520 H560Z', ink(DK, 4))}${[[760, 0.62], [850, 0.7], [940, 0.56]].map(([x, s], i) => G(x, 440, doll({ skirt: i === 1, c: [PALE, TAN, PALE][i], c2: [TAN, PALE, MID][i], btn: false, hair: 'plain', face: 'egg', mood: 'happy', hd: -10, arm: [60, -170], back: P('M-24,-8 C-32,10 -30,34 -24,40 H32 C38,30 38,8 31,-8Z', `fill="${K}"`) }), s)).join('')}`, { x: 860, y: 270, r: 230, ry: 200, from: [430, 260] })}${N('별지기', 300, 210)}`),
    // 천천히, 정성껏. 북쪽 별과 국자 별
    D([5, 6], [4, 4], 'night', [0.55, 0.4],
      () => `${ledge}${G(400, 456, gran({ mood: 'smile', eyes: 'dot', hd: -12, arm: [66, -206], arm2: [-40, -96] }), 1.5)}${G(1000, 780, blanket(0, 0, 1), 1)}${blink([[512, 128, 1.5], [700, 90, 1.1], [880, 150, 1.1]])}${dot(512, 128, 60, L, 'opacity=".25"')}${line('M512,128 Q600,70 700,90 Q800,100 880,150', 4, L, 'stroke-dasharray="3 16" opacity=".7"')}${mesa(980, 690, 1)}`,
      () => `${pole(880, 110)}${dipper(260, 180, 1.35, true)}${mesa(150, 600, 0.9)}${mesa(1060, 600, 1.1)}${land(590, K)}${G(600, 620, gran({ mood: 'happy', hd: -10, arm: [50, -210], arm2: [-50, -210] }), 0.95)}`),
    // 어슬렁어슬렁 온 코요테
    D([7, 8, 9, 10, 11], [5, 6, 6, 6, 7], 'night', [0.55, 0.5],
      () => `${pole(930, 90, 1)}${dipper(560, 110, 0.8)}${mesa(980, 566, 1, 0.7)}${land(560, K)}${G(1010, 610, gran({ mood: 'happy', hd: -8, arm: [40, -200] }), 0.95, -1)}${blanket(820, 630, 0.6)}${G(280, 660, coy({ walk: true, mood: 'smile', eyes: 'dot', hd: 6, arm: [50, -60], arm2: [-60, -70] }), 1.7)}${[[70, 650], [30, 662]].map(([x, y]) => dot(x, y, 7, TAN)).join('')}`,
      () => `${dot(760, 560, 330, L, 'opacity=".3"')}${land(640, K)}${blanket(830, 640, 1.3)}${G(380, 720, coy({ mood: 'happy', eyes: 'big', open: true, lean: 10, arm: [96, -120], arm2: [-70, -160] }), 2.25)}${blink([[640, 330, 0.9], [760, 420, 0.7], [960, 380, 0.9], [860, 300, 0.7]])}${N('코요테', 400, 140)}`,
      () => `${pole(870, 100, 1.1)}${dipper(560, 130, 0.9)}${land(620, K)}${G(330, 720, gran({ mouth: 'open', hd: -6, arm: [84, -196], arm2: [-50, -96] }), 2.05)}${G(860, 670, coy({ mood: 'surprise', eyes: 'big', mouth: 'smile', hd: -14 }), 1.35, -1)}${N('별지기', 330, 200)}`,
      () => `${land(620, K)}${A(G(600, 640, coy({ mood: 'laugh', arm: [70, -190], arm2: [-70, -190] }), 1.95), { t: [[0, 0], [0, -26]] })}${G(1010, 660, gran({ mood: 'smile', brow: 'up' }), 1.15, -1)}${line('M430,300 l-26,-16 M770,300 l26,-16 M600,650 h2', 8, L)}${N('코요테', 600, 150)}`,
      () => `${dot(600, 420, 260, L, 'opacity=".3"')}${land(640, K)}${G(330, 720, gran({ mouth: 'open', lean: 8, arm: [106, -150], arm2: [92, -120] }), 2)}${G(600, 416, gem(0, 0, 2))}${G(880, 700, coy({ mood: 'happy', arm: [92, -160], arm2: [60, -120] }), 1.7, -1)}${N('별지기', 330, 220)}`),
    // 하나, 또 하나. 너무 느려요
    D([12, 13, 14, 15], [8, 9, 10, 11], 'night', [0.5, 0.45],
      () => `${ledge}${G(430, 452, coy({ mood: 'smile', eyes: 'up', mouth: 'flat', hd: -10, lean: 6, arm: [62, -200], arm2: [-40, -70] }), 1.45)}${blink([[522, 160, 1.4], [700, 210, 1]])}${dipper(820, 70, 0.8)}${pole(760, 90, 0.7)}${mesa(980, 690, 1)}`,
      () => `${land(630, K)}${blanket(870, 630, 1.15)}${G(400, 700, coy({ sit: true, mood: 'sad', mouth: 'open', hd: 8, arm: [44, -190], arm2: [-60, -190] }), 2.1)}${line('M190,300 q-20,14 0,28 q18,14 0,28 M600,270 q20,14 0,28 q-18,14 0,28', 7, L)}${N('코요테', 390, 160)}`,
      () => `${dot(560, 330, 330, L, 'opacity=".28"')}${G(560, 850, gran({ mood: 'smile', mouth: 'open', brow: 'up', arm: [50, -196], arm2: [-60, -110], hd: 4 }), 2.8)}${pole(960, 130, 1)}${dipper(60, 120, 0.9)}${N('별지기', 550, 70)}`,
      () => `${land(620, K)}${blanket(930, 640, 1.15)}${G(480, 780, coy({ mood: 'smile', mouth: 'grin', eyes: 'big', brow: 'up', hd: 8, arm: [30, -110], arm2: [-14, -106] }), 2.5)}${rays(560, 150, 40, 3, -50, 10, 30, L)}${N('코요테', 470, 130)}`),
    // 휙! 촤르르르(이 이야기의 그림)
    D([16, 17, 18], [12, 13, 14], 'night', [0.55, 0.4],
      () => `${land(620, K)}${dot(700, 300, 280, L, 'opacity=".25"')}${G(360, 690, coy({ mood: 'laugh', lean: -10, arm: [92, -170], arm2: [-10, -190] }), 1.85)}${A(P('M470,330 C560,270 600,420 700,330 C780,260 840,340 920,250 L980,420 C900,480 840,430 760,500 C660,580 600,450 500,500 C470,440 460,390 470,330Z', ink(PALE, 6)) + line('M478,380 C570,330 610,470 710,386 C790,316 850,390 940,306', 15, DK) + line('M486,430 C580,390 620,520 730,440 C800,376 860,430 960,360', 10, RED), { r: [-4, 5], o: [470, 380] })}${blink([[640, 220, 1.2], [760, 160, 1], [860, 190, 1.3], [980, 130, 1], [1060, 220, 1.1], [560, 150, 0.8], [900, 80, 0.9], [1100, 90, 0.8]])}${G(1100, 670, gran({ mood: 'surprise', arm: [50, -190], arm2: [-50, -190] }), 0.95, -1)}`,
      () => `${many(90, 10, 1190, 20, 480, 0.2)}${Array.from({ length: 9 }, (_, i) => { const a = (-165 + i * 18) * Math.PI / 180; return line(`M${(600 + 120 * Math.cos(a)).toFixed(0)},${(560 + 120 * Math.sin(a)).toFixed(0)} L${(600 + 330 * Math.cos(a)).toFixed(0)},${(560 + 330 * Math.sin(a)).toFixed(0)}`, 6, L, 'opacity=".55" stroke-dasharray="2 20"'); }).join('')}${mesa(180, 600, 0.9)}${mesa(1040, 600, 1)}${land(590, K)}${G(600, 640, coy({ mood: 'surprise', eyes: 'big', arm: [70, -180], arm2: [-70, -180] }), 0.95)}`,
      () => `${river()}${many(36, 20, 560, 20, 230, 0.4)}${many(26, 700, 1190, 340, 500, 0.7)}${mesa(260, 640, 0.8)}${mesa(960, 640, 1)}${land(630, K)}`),
    // 제멋대로 흩어졌구나
    D([19, 20], [15, 16], 'night', [0.5, 0.5],
      () => `${many(50, 10, 1190, 20, 330, 0.3)}${land(640, K)}${G(480, 800, gran({ mood: 'sad', mouth: 'open', brow: 'sad', hd: -6, arm: [48, -170], arm2: [-48, -170] }), 2.35)}${G(910, 680, coy({ mood: 'surprise', mouth: 'flat', eyes: 'dot' }), 1.25, -1)}${N('별지기', 470, 80)}`,
      () => `${many(40, 10, 1190, 20, 260, 0.6)}${land(620, K)}${G(560, 700, coy({ mood: 'sad', open: false, mouth: 'open', brow: 'sad', hd: 14, arm: [20, -84], arm2: [-18, -84] }), 2.15)}${G(960, 640, P(rug, ink(PALE, 5)) + line('M-204,-4 C-130,-22 130,-22 204,-4', 13, DK) + line('M-216,20 C-130,4 130,4 216,20', 9, RED), 0.9)}${N('코요테', 550, 200)}`),
    // 괜찮다
    D([21, 22], [17, 17], 'night', [0.5, 0.5],
      () => `${river(0.9, -60)}${many(40, 10, 1190, 20, 200, 0.1)}${land(620, K)}${G(420, 700, gran({ mouth: 'open', lean: 8, hd: 4, arm: [96, -130], arm2: [-40, -96] }), 1.9)}${G(710, 690, coy({ mood: 'smile', eyes: 'dot', hd: -10 }), 1.4, -1)}${N('별지기', 420, 220)}`,
      () => `${many(16, 20, 1180, 30, 460, 0.5)}${pole(980, 110, 1.3)}${dipper(430, 70, 1.1, true)}${land(640, K)}${G(300, 780, gran({ mouth: 'open', hd: -8, arm: [92, -200], arm2: [-40, -100] }), 2.3)}${line('M560,300 L900,150', 5, L, 'stroke-dasharray="3 18" opacity=".7"')}${G(980, 660, coy({ mood: 'happy', hd: -14 }), 1.1, -1)}${N('별지기', 290, 170)}`),
    // 가지런한 별, 흩뿌려진 별, 은하수
    D([23, 24], [], 'night', [0.5, 0.35],
      () => `${line('M600,20 V560', 4, L, 'stroke-dasharray="2 18" opacity=".5"')}${dipper(130, 130, 1.25, true)}${pole(470, 90, 1.2)}${many(70, 650, 1190, 20, 460, 0.35)}${mesa(300, 640, 0.9)}${mesa(900, 640, 0.9)}${land(620, K)}`,
      () => `${river(1, 40)}${many(20, 20, 460, 20, 200, 0.2)}${land(640, K)}${G(520, 660, backG(), 0.95)}${G(690, 662, backC, 0.85)}`),
    D([25], [18], 'night', [0.5, 0.45], () => `${river(0.7, -80)}${dot(600, 400, 330, L, 'opacity=".28"')}${land(650, K)}${G(560, 780, coy({ mood: 'laugh', arm: [70, -196], arm2: [-60, -90] }), 2.5)}${N('코요테', 550, 110)}`),
    // 오늘 밤 하늘, 천천히 정성껏
    D([26, 27], [19, 20], 'night', [0.5, 0.4],
      () => `${river(0.9, 0)}${many(30, 20, 1180, 20, 180, 0.8)}${P('M-40,715 C200,600 460,560 640,560 C860,560 1040,610 1240,715Z', ink(K, 5))}${[[520, 1, PALE, 'M-26,-104 V-60 M26,-104 V-60'], [650, 0.8, RED, '']].map(([x, s, c, d]) => G(x, 580, P('M-44,0 C-46,-60 -26,-82 0,-82 C26,-82 46,-60 44,0Z', ink(c, 4)) + dot(0, -112, 34, K, `stroke="${L}" stroke-width="3"`) + (d ? line(d, 13) : '') + line('M34,-60 Q64,-90 70,-150', 18) + line('M34,-60 Q64,-90 70,-150', 11, c) + dot(71, -156, 9, SKIN, `stroke="${K}" stroke-width="3"`), s)).join('')}`,
      () => `${dot(604, 310, 210, L, 'opacity=".3"')}${pole(604, 310, 2.6)}${line('M-20,620 C140,520 300,420 452,330', 92)}${line('M-20,620 C140,520 300,420 452,330', 78, SKIN)}${line('M-60,650 C40,590 90,556 150,518', 116)}${line('M-60,650 C40,590 90,556 150,518', 100, DK)}${line('M96,484 L176,586', 14, RED)}${P('M420,300 C450,262 500,250 530,262 C546,272 536,290 514,294 C536,300 548,314 534,326 C540,340 526,350 508,344 C500,366 460,384 436,372 C404,356 400,326 420,300Z', ink(SKIN, 7))}${line('M514,294 C500,298 490,300 480,300 M534,326 C516,322 500,322 486,322', 5)}${line('M1240,660 C1080,560 920,440 760,340', 100)}${line('M1240,660 C1080,560 920,440 760,340', 84, TAN)}${P('M790,300 C760,262 700,254 680,278 C664,290 668,306 680,310 C660,320 664,344 684,346 C692,372 740,390 776,372 C806,350 810,324 790,300Z', ink(TAN, 7))}${line('M680,310 h26 M684,346 h24', 5)}`),
  ];
};
