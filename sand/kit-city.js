// 모래그림 부품: 세계 도시 탐방(ct-*). 되풀이해 나오는 정우·안내인 박사님, 그 도시 사람 만들기, 지도, 거리·음식 부품.
//   import city from './kit-city.js';  export default (k) => { const C = city(k), { G, SC, jw, dr, person, line, box, dot } = C; … return [ SC([0, 1], [0, 1], 'day', [0.5, 0.35], () => `…`, () => `…`) ]; };
// ■ 사람(앞얼굴, 발끝이 원점): 이름(x, y, 크기, { n: 1 이름표, mood, look: [x, y], arm: [x, y] 오른쪽 손, arm2 왼쪽 손, hold·hold2 손에 든 것, sit: true|'floor', walk, lean, hd })
//   전신은 y 640~690 에 크기 1.2~1.6, 화면을 채우는 윗몸은 y 850 에 2~2.4. 손 자리는 두 어깨 가운데에서 잰 값(보통 [44, 40] 내림, [70, -10] 앞으로, [46, -44] 만세)
//   mood smile laugh talk sad cry mad shout wow flat sleep worry kind tight(eyes·brow·mouth 로 하나씩 바꿈)
//   jw 정우(키 200) · dr 안내인 박사님(키 290, { map: 1 } 지도 듦) · back(jwB·drB) 뒷모습
//   person('이름', { tall, 아래 모습 }) → 위와 같은 함수. 모습: fw·ft·fc·sq 얼굴 윤곽, skin 살빛, hair short·bob·tails·pony·bun·braid·curly·spiky·bald·none, hc 머리색, hat 그림(머리 가운데 원점), glasses, tache, tc 콧수염 색, beard, old, freckle, blush, mole, brow2 짙은 눈썹, nose
//     몸은 fig 옵션(w 어깨 반폭, hw 밑단 반폭, leg, tor, c 웃옷, c2 아래옷, sleeve·pants 0~100 옷 길이, skirt, foot, over 옷 무늬 그림)
// ■ 옛 옷 cross(여민 깃)·round(둥근 깃), 쓰개 HAT.knot·band·gat·ikseon·jeonrip·chon·eboshi → person 의 over·hat 에 넣음
// ■ 건물: hall 한국 전각 · gate 성문(arches 1|3) · roof·roofJ 기와지붕 · torii · blocks 새 건물들 · 나무 tree·cedar·pine · 산 ridge·hump · 음식 plate·table·steam·chops, 큰 손 mit
// ■ 지도: geo(가운데 경도, 위도, 1도 크기) → { at(lon, lat), land(점들, 색) }, KOREA·JEJU·HONSHU·HOKKAIDO·SHIKOKU·KYUSHU 해안선, pin(x, y) 붉은 자리표
export default (k) => {
  const { K, L, RED, A, N, G, P, at } = k;
  const TAN = '#c8a05a', MID = '#7d5a30', PALE = '#ead6a8';
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 5) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const box = (d, c = L, sw = 5) => P(d, ink(c, sw));
  const cap = (d, c = K) => P(d, `fill="${c}"`);
  const rect = (x, y, w, h, c = L, sw = 5) => box(`M${x},${y} h${w} v${h} h${-w}Z`, c, sw);
  const dot = (x, y, r, c = K, sw = 0) => `<circle cx="${x}" cy="${y}" r="${r}" ${sw ? ink(c, sw) : `fill="${c}"`}/>`;
  const oval = (x, y, rx, ry, c = L, sw = 5) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(c, sw)}/>`;
  const list = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const glow = (x, y, r, o = 0.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${L}" opacity="${o}"/>`;
  const dim = (g, o = 0.4) => `<g opacity="${o}">${g}</g>`;
  const floor = (y = 590, c = K) => P(`M-40,${y} H1240 V715 H-40Z`, `fill="${c}"`);
  const wall = (c = TAN, o = 0.4) => P('M-40,-20 H1240 V715 H-40Z', `fill="${c}" opacity="${o}"`);
  const rays = (x, y, r, n = 7, a0 = -160, a1 = -20, l = 34, c = K, sw = 7) => list(n, (i) => { const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a); return line(`M${(x + r * C).toFixed(1)},${(y + r * S).toFixed(1)} L${(x + (r + l) * C).toFixed(1)},${(y + (r + l) * S).toFixed(1)}`, sw, c); });
  const SC = (ko, en, sky, light, ...f) => ({ ko, en, sky, light, draw: () => f[at.step]() }); // 장면 하나: 단계마다 그림 하나
  const think = (x, y, r, g, [a, b], rx = r) => `${[[0.12, 9], [0.3, 14]].map(([t, q]) => dot(a + (x - a) * t, b + (y - b) * t, q, L, 5)).join('')}<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${r}" fill="${L}" stroke="${K}" stroke-width="6" stroke-dasharray="3 14" stroke-linecap="round"/>${G(x, y, g)}`;
  // ── 얼굴 ──
  const MOOD = { smile: ['dot', 'soft', 'smile'], laugh: ['happy', 'up', 'laugh'], talk: ['dot', 'soft', 'open'], sad: ['dot', 'sad', 'sad'], cry: ['tight', 'sad', 'wail'], mad: ['dot', 'mad', 'sad'], shout: ['dot', 'mad', 'yell'], wow: ['wide', 'up', 'oh'], flat: ['dot', 'soft', 'flat'], sleep: ['shut', 'none', 'smile'], worry: ['dot', 'sad', 'open'], kind: ['happy', 'soft', 'smile'], tight: ['tight', 'mad', 'flat'] };
  const mug = ({ mood = 'smile', e = 14, ey = 2, my = 19, look = [0, 0], er = 5, bw = 4, brow, eyes, mouth, ms = 1, bc = K } = {}) => {
    const m = MOOD[mood], E = eyes || m[0], B = brow || m[1], M = mouth || m[2], [lx, ly] = [look[0] * 4, look[1] * 3];
    const eye = (q) => { const x = q * e; return { dot: dot(x + lx, ey + ly, er), wide: dot(x, ey, er + 3.4) + dot(x + 2.6, ey - 3, 2.8, L), happy: line(`M${x - 7},${ey + 3} q7,-10 14,0`, 4.6), shut: line(`M${x - 7},${ey} q7,7 14,0`, 4.4), tight: line(`M${x + q * 6},${ey - 6} L${x - q * 5},${ey} L${x + q * 6},${ey + 6}`, 4.4), half: dot(x + lx, ey + 1, er) + line(`M${x - 8},${ey - 4} h16`, 4.4) }[E]; };
    const br = (q) => { const x = q * e, y = ey - 14; return { none: '', soft: line(`M${x - 6},${y} q6,-4 12,0`, bw, bc), up: line(`M${x - 7},${y - 3} q7,-7 14,0`, bw, bc), sad: line(`M${x + q * 7},${y + 3} L${x - q * 5},${y - 4}`, bw, bc), mad: line(`M${x + q * 8},${y - 5} L${x - q * 5},${y + 4}`, bw + 0.8, bc) }[B]; };
    const mo = { none: '', smile: line('M-9,-1 q9,10 18,0', 4.6), open: cap('M-9,-4 Q0,-1 9,-4 Q9,11 0,11 Q-9,11 -9,-4Z'), laugh: cap('M-15,-5 Q0,0 15,-5 C15,16 -15,16 -15,-5Z'), sad: line('M-9,6 q9,-10 18,0', 4.6), yell: `<ellipse cy="3" rx="11" ry="9.5" fill="${K}"/>`, oh: `<ellipse cy="4" rx="7" ry="9" fill="${K}"/>`, wail: cap('M-13,10 C-13,-9 13,-9 13,10 Q0,5 -13,10Z'), flat: line('M-8,2 h16', 4.6), pout: line('M-6,5 q6,-8 12,0', 4.8), chew: line('M-10,2 q5,-5 10,0 q5,5 10,0', 4.4) }[M];
    return `${br(-1)}${br(1)}${eye(-1)}${eye(1)}${G(0, my, mo, ms)}`;
  };
  // ── 몸(앞모습). 발끝이 원점 ──
  const fig = (o = {}) => {
    const { w = 25, hw = w + 4, leg = 44, tor = 58, c = MID, c2 = K, cl = L, hand = cl, foot = K, sleeve = 48, pants = 100, lw = 17, aw = 16, skirt = 0, belly = '', arm = [w + 15, tor * 0.9], arm2 = [-w - 15, tor * 0.9], hold = '', hold2 = '', sit = false, legs = true, walk = false, lean = 0, over = '', under = '', top = '', head = '', hy = -34, hs = 1, hd = 0 } = o;
    const dn = sit === 'floor' ? leg - 12 : sit ? leg * 0.44 : 0, sy = -leg - tor, hem = -leg + 6, lx = hw * 0.5;
    const tube = (d, sw, a, b, n) => `${line(d, sw + 9, K)}${line(d, sw, a)}${n ? P(d, `pathLength="100" stroke-linecap="butt" stroke-dasharray="${n} 200" fill="none" stroke="${b}" stroke-width="${sw}" stroke-linejoin="round"`) : ''}${n && n < 100 ? P(d, `pathLength="100" stroke-linecap="butt" stroke-dasharray="1.6 200" stroke-dashoffset="${-n}" fill="none" stroke="${K}" stroke-width="${sw}"`) : ''}`;
    const shoe = (x, y, q) => P(`M${x - q * 9},${y} v-11 q${q * 4},-7 ${q * 14},-5 q${q * 15},3 ${q * 14},16Z`, ink(foot, 4));
    const shin = (q) => { const x = q * lx, s = sit === 'floor' ? `${tube(`M${x},${-leg + 2 + dn} Q${q * hw * 2.5},${-leg - 4 + dn} ${q * hw * 1.5},-9 L${-q * 4},-8`, lw, cl, c2, pants)}${dot(-q * 8, -9, lw * 0.6, foot, 4)}` : sit ? `${tube(`M${x},${-leg * 0.56 - 2} L${x + q * 5},-12`, lw, cl, c2, pants)}${shoe(x + q * 5, 0, q)}${oval(x + q * 3, -leg * 0.56, lw * 0.82, lw * 0.75, pants > 20 ? c2 : cl, 4)}` : `${tube(`M${x},${-leg - 4} V-10`, lw, cl, c2, pants)}${shoe(x, 0, q)}`; return walk ? A(s, { o: [x, -leg], r: [-15 * q, 15 * q] }) : s; };
    const lim = ([a, b], q) => { const ax = q * (w - 5), up = b < -6, y0 = sy + 12, d = `M${ax},${y0} Q${((ax + q * (up ? 18 : 26) + a) / 2).toFixed(1)},${((y0 + sy + b) / 2 + (up ? 4 : 18)).toFixed(1)} ${a},${sy + b}`; return `${G(a, sy + b, q > 0 ? hold : hold2)}${tube(d, aw, cl, c, sleeve)}${dot(a, sy + b, aw * 0.72, hand, 4.4)}`; };
    const hi = ([a, b]) => b < 0 && Math.abs(a) < 52;
    const body = P(`M${-w},${sy + 16} Q${-w},${sy - 3} ${-w + 16},${sy - 4} H${w - 16} Q${w},${sy - 3} ${w},${sy + 16} L${hw},${hem} Q0,${hem + 7} ${-hw},${hem}Z`, ink(c));
    const sk = skirt ? P(`M${-hw + 5},${hem - 14} H${hw - 5} L${hw + 14},${hem + skirt} Q0,${hem + skirt + 9} ${-hw - 14},${hem + skirt}Z`, ink(c2)) : '';
    return `${legs ? shin(-1) + shin(1) : ''}<g transform="translate(0,${dn.toFixed(1)}) rotate(${lean},0,${-leg})">${under}${sk}${body}${belly}${over}${hi(arm2) ? '' : lim(arm2, -1)}${hi(arm) ? '' : lim(arm, 1)}<g transform="translate(0,${sy + hy * hs}) rotate(${hd},0,30) scale(${hs})">${head}</g>${top}${hi(arm2) ? lim(arm2, -1) : ''}${hi(arm) ? lim(arm, 1) : ''}</g>`;
  };
  const skull = (fw = 40, ft = 38, fc = 38, sq = 0.55, c = L) => P(`M${-fw},-2 C${-fw},${-ft * 1.33} ${fw},${-ft * 1.33} ${fw},-2 C${fw},${fc * (0.35 + sq * 0.6)} ${fw * sq},${fc} 0,${fc} C${-fw * sq},${fc} ${-fw},${fc * (0.35 + sq * 0.6)} ${-fw},-2Z`, ink(c, 5));
  const ears = (x = 41, y = 4, r = 9, c = L) => dot(-x, y, r, c, 4.6) + dot(x, y, r, c, 4.6);
  // 머리카락 [얼굴 뒤, 얼굴 위]. w 얼굴 반폭, c 색
  const HAIR = {
    none: () => ['', ''],
    bald: (w) => ['', line(`M${-w + 1},0 q-4,8 0,14 M${w - 1},0 q4,8 0,14`, 9)],
    short: (w, c) => ['', box(`M${-w - 1},4 C${-w - 8},-60 ${w + 8},-60 ${w + 1},4 C${w - 2},-12 ${w - 6},-20 ${w - 14},-24 C16,-22 -2,-24 -14,-31 C-22,-22 ${-w + 6},-18 ${-w - 1},4Z`, c, 3)],
    spiky: (w, c) => ['', box(`M${-w - 2},4 L${-w - 6},-22 L${-w + 4},-30 L${-w + 10},-50 L-12,-46 L-2,-60 L10,-47 L26,-54 L${w - 8},-36 L${w + 6},-26 L${w + 2},4 L${w - 8},-18 L14,-14 L2,-24 L-12,-13 L${-w + 10},-20Z`, c, 3)],
    bob: (w, c) => [box(`M${-w - 5},0 C${-w - 10},-66 ${w + 10},-66 ${w + 5},0 L${w + 8},38 Q${w - 4},46 ${w - 12},36 L${-w + 12},36 Q${-w + 4},46 ${-w - 8},38Z`, c, 3), box(`M${-w - 2},8 C${-w - 8},-58 ${w + 8},-58 ${w + 2},8 L${w - 7},-13 Q0,-22 ${-w + 7},-13Z`, c, 3)],
    curly: (w, c) => [[[-w, -14, 17], [w, -14, 17], [-w + 2, 10, 14], [w - 2, 10, 14]].map(([x, y, r]) => dot(x, y, r, c, 3)).join(''), [[-30, -28, 15], [-12, -38, 17], [10, -40, 17], [30, -28, 15], [0, -28, 13]].map(([x, y, r]) => dot(x, y, r, c, 3)).join('')],
    part: (w, c) => ['', box(`M${-w - 2},8 C${-w - 11},-58 ${w + 11},-58 ${w + 2},8 C${w - 3},-12 22,-22 0,-32 C-22,-22 ${-w + 3},-12 ${-w - 2},8Z`, c, 3) + line('M0,-34 V-46', 3, L)],
  };
  HAIR.tails = (w, c, t = RED) => [[-1, 1].map((q) => box(`M${q * (w - 2)},-14 C${q * (w + 32)},-26 ${q * (w + 32)},24 ${q * (w + 14)},34 C${q * (w + 4)},20 ${q * w},6 ${q * (w - 2)},-14Z`, c, 3) + dot(q * (w + 2), -14, 7, t, 3)).join(''), HAIR.part(w, c)[1]];
  HAIR.pony = (w, c, t = RED) => [box(`M10,-44 C60,-70 76,-10 56,26 C46,10 40,-14 10,-30Z`, c, 3) + dot(26, -44, 7, t, 3), box(`M${-w - 1},6 C${-w - 8},-60 ${w + 8},-60 ${w + 1},6 C${w - 6},-14 16,-20 -10,-32 C-16,-20 ${-w + 6},-14 ${-w - 1},6Z`, c, 3)];
  HAIR.bun = (w, c) => [dot(0, -50, 17, c, 3), HAIR.part(w, c)[1]];
  HAIR.braid = (w, c, t = RED) => [[-1, 1].map((q) => [20, 38, 56].map((y) => dot(q * (w + 1), y, 9, c, 3)).join('') + dot(q * (w + 1), 68, 6, t, 3)).join(''), HAIR.part(w, c)[1]];
  const headOf = (v) => (o) => { const { fw = 40, ft = 38, fc = 38, sq = 0.6, skin = L, hair = 'short', hc = K, tie, hat = '', glasses, tache, beard, old, freckle, blush, mole, nose, brow2, e = 15, my = 21, ey = 4 } = v, [b, f] = (HAIR[hair] || HAIR.short)(fw, hc, tie);
    return o.back ? `${b}${ears(fw + 1, 5, 9, skin)}${skull(fw, ft, fc * 0.92, sq, hair === 'bald' ? skin : hc)}${v.hatB ?? hat}`
      : `${b}${ears(fw + 1, 5, 9, skin)}${skull(fw, ft, fc, sq, skin)}${blush ? dot(-e - 10, my - 3, 7, RED) + dot(e + 10, my - 3, 7, RED) : ''}${freckle ? [[-23, 13], [-16, 17], [23, 13], [16, 17]].map(([x, y]) => dot(x, y, 2.4)).join('') : ''}${old ? line(`M${-e - 9},${my - 6} q4,6 1,12 M${e + 9},${my - 6} q-4,6 -1,12`, 3) : ''}${mole ? dot(e + 4, my + 4, 3) : ''}${beard || ''}${mug({ e, my: tache ? my + 5 : my, ey, bw: brow2 ? 7 : 4, bc: old ? MID : K, ...o })}${line(nose || 'M-2,8 q-4,5 3,6', 3)}${tache ? box(typeof tache !== 'string' ? `M0,${my - 6} C-8,${my - 11} -20,${my - 6} -25,${my + 3} C-14,${my + 2} -6,${my + 2} 0,${my - 2} C6,${my + 2} 14,${my + 2} 25,${my + 3} C20,${my - 6} 8,${my - 11} 0,${my - 6}Z` : tache, v.tc || (old ? L : K), 3) : ''}${f}${glasses ? `<g fill="none" stroke="${K}" stroke-width="4"><circle cx="${-e}" cy="${ey}" r="12.5"/><circle cx="${e}" cy="${ey}" r="12.5"/></g>${line(`M-3,${ey - 1} q3,-3 6,0`, 3.6)}` : ''}${hat}`; };
  // 사람 하나 만들기 → 놓는 함수
  const person = (name, { tall = 0, ...v } = {}) => { const head = headOf(v), H = tall || (v.leg ?? 44) + (v.tor ?? 58) + 82; return (x, y, s = 1, o = {}, f = 1) => `${G(x, y, fig({ cl: v.skin || L, ...v, ...(o.back && v.overB != null ? { over: v.overB } : {}), ...o, head: head(o) }), s, f)}${o.n ? N(name, x, Math.max(56, Math.round(y - s * (H - (o.sit === 'floor' ? 30 : o.sit ? 20 : 0))) - 12)) : ''}`; };
  // 정우 — 동글한 얼굴, 비스듬한 앞머리에 뻗친 한 가닥, 볼의 점, 줄무늬 웃옷에 반바지, 붉은 배낭 끈, 목에 건 사진기
  const camera = `${line('M-15,-94 L-8,-66 M15,-94 L8,-66', 3.4)}${rect(-15, -70, 30, 20, K, 2)}${dot(0, -60, 7, L, 3)}${rect(-10, -76, 10, 7, K, 2)}`;
  const jwHair = `${box('M-43,6 C-50,-60 50,-60 43,6 C41,-6 37,-11 31,-13 C8,-11 -12,-18 -21,-32 C-24,-18 -37,-12 -43,6Z', K, 3)}${line('M2,-46 C2,-62 14,-68 24,-62', 7)}`;
  const stripes = line('M-22,-84 H22 M-24,-68 H24 M-25,-52 H25', 6, TAN);
  const jw = person('정우', { tall: 204, fw: 42, ft: 38, fc: 34, sq: 0.8, hair: 'none', hat: jwHair, hatB: box('M-43,4 C-50,-60 50,-60 43,4 C42,30 24,34 0,34 C-24,34 -42,30 -43,4Z', K, 3) + line('M2,-46 C2,-62 14,-68 24,-62', 7), mole: 1, c: L, c2: MID, sleeve: 46, pants: 46, foot: MID, w: 24, hw: 27, leg: 44, tor: 56, aw: 15, lw: 17, hy: -31, over: `${stripes}${line('M-17,-99 C-20,-84 -21,-70 -22,-56 M17,-99 C20,-84 21,-70 22,-56', 7, RED)}${camera}`, overB: `${box('M-26,-96 Q0,-108 26,-96 V-44 Q0,-36 -26,-44Z', RED, 5)}${rect(-17, -70, 34, 20, PALE, 4)}${line('M-24,-80 H24', 4)}` });
  // 안내인 박사님 — 챙 넓은 여행 모자, 동그란 안경, 희끗한 콧수염, 주머니 많은 조끼와 나비넥타이
  const drHat = `${box('M-31,-26 C-34,-70 -18,-78 0,-68 C18,-78 34,-70 31,-26Z', TAN, 5)}${cap('M-32,-28 Q0,-38 32,-28 V-40 Q0,-50 -32,-40Z')}${box('M-66,-20 C-50,-36 50,-36 66,-20 C46,-12 -46,-12 -66,-20Z', TAN, 5)}`;
  const drOver = `${box('M-30,-134 L-12,-138 L-5,-56 H-37Z M30,-134 L12,-138 L5,-56 H37Z', TAN, 4)}${rect(-31, -88, 18, 20, PALE, 3.4)}${rect(13, -88, 18, 20, PALE, 3.4)}${box('M0,-132 L-13,-140 V-124Z M0,-132 L13,-140 V-124Z', K, 2)}`;
  const mapS = `${box('M-46,-34 L-16,-26 L16,-34 L46,-26 V30 L16,22 L-16,30 L-46,22Z', L, 4)}${line('M-16,-26 V30 M16,-34 V22', 3)}${line('M-36,8 C-20,-14 0,16 34,-10', 4, MID)}${dot(30, -8, 5, RED)}`;
  const dr0 = person('안내인', { tall: 288, fw: 36, ft: 38, fc: 44, sq: 0.55, hair: 'none', hat: drHat, hatB: `${line('M-34,8 q34,18 68,0', 9, MID)}${drHat}`, glasses: 1, old: 1, tache: 1, tc: MID, hc: MID, my: 25, c: L, c2: MID, sleeve: 88, pants: 94, foot: K, w: 31, hw: 36, leg: 58, tor: 84, aw: 18, lw: 21, hy: -40, over: drOver, overB: `${box('M-31,-134 Q0,-146 31,-134 L37,-56 Q0,-48 -37,-56Z', TAN, 4)}${line('M-34,-92 H34', 3)}` });
  const dr = (x, y, s = 1, o = {}, f = 1) => dr0(x, y, s, o.map ? { hold: G(20, 0, mapS), ...o } : o, f);
  // ── 옛사람 옷·쓰개(동아시아). cross 여민 깃과 띠: y 어깨 높이 -(leg+tor), h 밑단, w 밑단 반폭 / round 둥근 깃 관복에 가슴 무늬
  const cross = (y, h, w, c = MID, bt = K, b = y * 0.56) => `${box(`M-17,${y - 4} L10,${b} L20,${b} L-26,${y - 2}Z`, c, 3)}${box(`M17,${y - 4} L-12,${b} L-24,${b} L26,${y - 2}Z`, c, 3)}${h ? box(`M${-w},${h - 13} Q0,${h - 6} ${w},${h - 13} L${w + 1},${h} Q0,${h + 7} ${-w - 1},${h}Z`, c, 3) : ''}${line(`M${-w + 6},${b + 2} H${w - 6}`, 9, bt)}`;
  const round = (y, w, patch = 0, c = L) => `${line(`M-17,${y - 1} Q0,${y + 16} 17,${y - 1}`, 6, c)}${patch ? dot(0, y * 0.72, 15, patch, 4) + line(`M-8,${y * 0.72 + 2} q4,-10 8,-2 q5,8 8,-3`, 4, c) : ''}${line(`M${-w},${y * 0.5} H${w}`, 10, K)}${line(`M${-w + 4},${y * 0.5} H${w - 4}`, 4, PALE)}`;
  const HAT = {
    knot: `${cap('M-41,-4 C-44,-57 44,-57 41,-4 C32,-24 20,-28 0,-28 C-20,-28 -32,-24 -41,-4Z')}${box('M-41,-14 Q0,-37 41,-14 V-4 Q0,-27 -41,-4Z', MID, 3)}${box('M-11,-46 C-18,-64 -10,-78 0,-78 C10,-78 18,-64 11,-46Z', K, 3)}${line('M-12,-52 H12', 4, L)}`, // 상투와 망건
    band: `${cap('M-41,2 C-46,-57 46,-57 41,2 C32,-20 20,-26 0,-26 C-20,-26 -32,-20 -41,2Z')}${box('M-42,-14 Q0,-37 42,-14 V-2 Q0,-25 -42,-2Z', L, 3)}${line('M38,-10 l18,-10 M38,-8 l18,6', 6)}`, // 머리띠
    gat: `${cap('M-40,0 C-40,-24 40,-24 40,0 C30,-18 -30,-18 -40,0Z')}${box('M-26,-26 L-23,-78 H23 L26,-26Z', K, 3)}${cap('M-78,-18 C-60,-36 60,-36 78,-18 C50,-8 -50,-8 -78,-18Z')}${line('M-28,-32 H28', 3, L)}${line('M-34,-14 Q-30,30 0,44 M34,-14 Q30,30 0,44', 3)}`, // 갓
    ikseon: `${box('M-40,-10 C-42,-50 -30,-56 -24,-58 C-24,-84 24,-84 24,-58 C30,-56 42,-50 40,-10 Q0,-32 -40,-10Z', K, 3)}${box('M-24,-70 C-40,-104 -14,-104 -8,-74Z M24,-70 C40,-104 14,-104 8,-74Z', K, 3)}${line('M-37,-34 Q0,-52 37,-34', 3, L)}`, // 조선 임금 익선관
    jeonrip: `${line('M-36,-14 Q-30,30 0,46 M36,-14 Q30,30 0,46', 4, MID)}${box('M-32,-22 C-32,-76 32,-76 32,-22Z', K, 4)}${cap('M-68,-14 C-52,-34 52,-34 68,-14 C46,-4 -46,-4 -68,-14Z')}${line('M0,-68 C16,-96 42,-96 56,-78', 9, RED)}`, // 전립(군사)
    chon: `${cap('M-41,6 C-46,-34 -36,-40 -26,-42 L-22,-22 C-32,-16 -36,-8 -41,6Z M41,6 C46,-34 36,-40 26,-42 L22,-22 C32,-16 36,-8 41,6Z')}${box('M-9,-42 C-12,-62 12,-62 9,-42 Q0,-34 -9,-42Z', K, 3)}`, // 일본 옛 상투
    eboshi: `${cap('M-40,0 C-42,-40 42,-40 40,0 C32,-18 -32,-18 -40,0Z')}${box('M-26,-26 C-30,-66 -18,-100 4,-104 C26,-100 30,-60 26,-26 Q0,-38 -26,-26Z', K, 3)}${line('M-12,-50 C-12,-74 -4,-88 4,-94', 3, L)}`, // 일본 옛 귀족 모자
  };
  // ── 배경 ──
  const fluff = (pts, c) => pts.map(([x, y, r]) => dot(x, y, r, c, 5)).join('') + pts.map(([x, y, r]) => dot(x, y, r - 3, c)).join('');
  // 나무 t: full 짙은 여름, pale 밝은, cherry 벚꽃(붉은 점), fall 단풍, bare 겨울
  const tree = (x, y, s = 1, t = 'full') => G(x, y, `${line('M0,0 C-6,-50 6,-90 0,-130 M0,-80 L36,-120 M0,-96 L-34,-134', 17)}${t === 'bare' ? line('M36,-120 L62,-150 M36,-120 L30,-160 M-34,-134 L-60,-160 M-34,-134 L-26,-176 M0,-130 V-186', 9) : fluff([[-46, -160, 42], [4, -196, 48], [52, -156, 42], [6, -146, 38]], { full: MID, fall: TAN, tan: TAN }[t] || L)}${t === 'cherry' || t === 'fall' ? [[-60, -170], [-30, -140], [-6, -210], [24, -190], [58, -168], [40, -138], [-28, -182], [8, -160]].map(([a, b]) => dot(a, b, 6.5, RED)).join('') : ''}`, s);
  const cedar = (x, y, s = 1, c = MID) => G(x, y, `${line('M0,0 V-60', 16)}${box('M0,-330 C22,-270 50,-200 58,-120 C60,-60 40,-44 0,-44 C-40,-44 -60,-60 -58,-120 C-50,-200 -22,-270 0,-330Z', c, 5)}${line('M-30,-110 q14,-22 26,0 M8,-150 q12,-20 24,0 M-22,-190 q12,-20 22,0 M6,-230 q8,-14 16,0 M10,-84 q12,-18 24,0', 4, K)}`, s);
  const pine = (x, y, s = 1) => G(x, y, `${line('M0,0 C-20,-70 26,-120 -6,-210 M4,-110 C30,-130 50,-140 70,-142 M-2,-150 C-30,-160 -46,-166 -62,-168', 18)}${[[-6, -230, 80], [76, -156, 58], [-72, -184, 54]].map(([a, b, r]) => box(`M${a - r},${b + 14} C${a - r - 8},${b - 20} ${a - r * 0.4},${b - 40} ${a},${b - 34} C${a + r * 0.4},${b - 42} ${a + r + 8},${b - 16} ${a + r},${b + 14} Q${a},${b + 26} ${a - r},${b + 14}Z`, MID, 5)).join('')}`, s);
  const ridge = (y, c = MID, o = 0.4, d = 0) => dim(P(`M-40,${y + 60} C${120 + d},${y - 60} ${240 + d},${y + 20} ${360 + d},${y - 20} C${480 + d},${y - 80} ${560 + d},${y + 40} ${700 + d},${y - 10} C${820 + d},${y - 70} ${940 + d},${y + 30} 1240,${y - 40} V715 H-40Z`, `fill="${c}"`), o);
  const hump = (x, y, w, h, c = TAN, sw = 5) => box(`M${x - w},${y} C${x - w * 0.55},${y - h * 0.4} ${x - w * 0.35},${y - h} ${x},${y - h} C${x + w * 0.35},${y - h} ${x + w * 0.55},${y - h * 0.4} ${x + w},${y}Z`, c, sw);
  const wave = (x, y, w = 60, c = K, sw = 5) => line(`M${x},${y} q${w / 4},-12 ${w / 2},0 q${w / 4},12 ${w / 2},0`, sw, c);
  const cloud = (x, y, s = 1, c = L) => G(x, y, box('M-60,20 C-90,20 -88,-14 -58,-14 C-52,-44 -10,-48 2,-26 C20,-44 58,-30 54,-4 C84,-4 82,20 56,20Z', c, 5), s);
  const sun = (x, y, r = 50, c = L) => dot(x, y, r, c, 6) + rays(x, y, r + 16, 10, 0, 324, r * 0.42, K, 6);
  const star = (x, y, r = 9) => dot(x, y, r, L) + line(`M${x - r * 2},${y} h${r * 4} M${x},${y - r * 2} v${r * 4}`, 3, L);
  const stars = (n = 26, y1 = 380) => list(n, (i) => (i % 5 ? dot((i * 283 + 60) % 1200, 40 + ((i * 131) % y1), 5 + (i % 3) * 2, L) : star((i * 283 + 60) % 1200, 40 + ((i * 131) % y1), 8)));
  // 새 도시 건물들: [[x, 너비, 높이, 색]…]
  const blocks = (bs, y = 560, lit = 0) => bs.map(([x, w, h, c = PALE], i) => `${rect(x, y - h, w, h, c, 5)}${list(Math.floor((h - 24) / 34), (r) => list(Math.max(1, Math.floor((w - 14) / 30)), (q) => cap(`M${x + 12 + q * 30},${y - h + 16 + r * 34} h16 v18 h-16Z`, lit && (i + r + q) % 3 ? L : c === K || c === MID ? PALE : MID)))}`).join('');
  // 말풍선 속 손짓·물음표
  const ask = (x, y, s = 1) => G(x, y, line('M-26,-30 q26,-40 52,-6 q6,26 -22,34 v20', 10, RED) + dot(4, 42, 7, RED), s);
  const steam = (x, y, s = 1, n = 3) => G(x, y, list(n, (i) => line(`M${(i - (n - 1) / 2) * 34},0 q-12,-16 0,-32 q12,-16 0,-32`, 6, MID)), s);
  // 큰 손(손목이 아래). skin 살빛, c 소매
  const mit = (x, y, r, g = '', s = 1, c = PALE) => G(x, y, `${line('M0,0 V260', 78)}${line('M0,10 V260', 66, L)}${line('M0,120 V260', 100)}${line('M0,126 V260', 88, c)}${g}${box('M-44,-6 C-50,-50 -30,-62 0,-62 C34,-62 50,-46 44,-2 C40,34 -38,36 -44,-6Z', L, 7)}${line('M-24,-58 V-26 M0,-60 V-24 M24,-56 V-26', 4)}`, s, 1, r);
  const plate = (x, y, w = 150, c = L) => oval(x, y, w, w * 0.3, c, 7) + `<ellipse cx="${x}" cy="${y - 4}" rx="${w * 0.76}" ry="${w * 0.2}" fill="none" stroke="${K}" stroke-width="3"/>`;
  const table = (y = 520, c = MID) => `${rect(-20, y, 1240, 34, c, 6)}${cap(`M-20,${y + 34} H1240 V715 H-20Z`, TAN)}`;
  const chops = (x, y, s = 1, r = 0) => G(x, y, line('M0,0 L150,-120 M14,10 L170,-104', 9), s, 1, r);
  // ── 지도 ──
  const geo = (lon0, lat0, u, x0 = 600, y0 = 330) => { const m = Math.cos((lat0 * Math.PI) / 180), at2 = (a, b) => [+(x0 + (a - lon0) * u * m).toFixed(1), +(y0 - (b - lat0) * u).toFixed(1)]; return { at: at2, land: (pts, c = PALE, sw = 6) => { const ln = (q, w) => box('M' + q.map(([a, b]) => at2(a, b).join(',')).join(' L') + 'Z', c, w), kr = pts.length > 30 && pts[0][0] === 124.4 && pts[0][1] === 40, isl = (a, b, r, w) => oval(...at2(a, b), r, r * 0.8, c, w); return ln(pts, sw) + (kr ? ln(JEJU, Math.min(sw, 4)) + isl(130.87, 37.5, Math.max(4, u * 0.07), Math.min(sw, 3)) + isl(131.8, 37.24, Math.max(2.4, u * 0.03), Math.min(sw, 2)) + isl(131.95, 37.24, Math.max(2.4, u * 0.03), Math.min(sw, 2)) : ''); }, path: (pts, sw = 8, c = MID) => line('M' + pts.map(([a, b]) => at2(a, b).join(',')).join(' L'), sw, c) }; };
  const pin = (x, y, s = 1) => G(x, y, `${box('M0,0 C-10,-26 -28,-36 -28,-58 C-28,-96 28,-96 28,-58 C28,-36 10,-26 0,0Z', RED, 5)}${dot(0, -58, 10, L, 4)}`, s);
  const KOREA = [[124.4, 40], [126, 40.9], [126.9, 41.8], [128.1, 41.4], [128.1, 42], [129, 42.1], [129.7, 42.4], [130.6, 42.4], [129.7, 41.3], [129.7, 40.8], [128.3, 40], [127.5, 39.5], [127.5, 39.2], [128.4, 38.6], [129.1, 37.7], [129.4, 37], [129.5, 36], [129.3, 35.4], [128.9, 35.1], [128.4, 34.8], [127.6, 34.7], [126.5, 34.3], [126.3, 34.8], [126.5, 35.6], [126.5, 36.3], [126.2, 36.8], [126.8, 37.1], [126.6, 37.6], [125.6, 37.8], [124.8, 38], [125.2, 38.7], [125.3, 39.4]];
  const JEJU = [[126.2, 33.3], [126.4, 33.5], [126.9, 33.5], [126.8, 33.3], [126.4, 33.2]];
  const HONSHU = [[130.9, 34], [131.4, 34.5], [132.6, 35.3], [133.3, 35.55], [134.2, 35.6], [135.3, 35.7], [136, 35.7], [136.1, 36.2], [136.7, 36.8], [136.8, 37.4], [137.3, 37.5], [137, 37], [137.4, 36.8], [138.2, 37.1], [138.9, 37.8], [139.5, 38.4], [140, 39.4], [139.8, 40], [140, 40.7], [140.3, 41.2], [140.8, 40.9], [140.9, 41.5], [141.4, 41.4], [141.4, 40.7], [141.9, 39.9], [141.9, 39.2], [141.5, 38.5], [141, 38.2], [141, 37.2], [140.6, 36.4], [140.8, 35.7], [140.3, 35.1], [139.9, 34.9], [139.95, 35.5], [139.75, 35.65], [139.7, 35.2], [139.2, 35.2], [138.9, 34.7], [138.6, 35.1], [138.2, 34.6], [137.2, 34.6], [136.8, 34.9], [136.7, 34.6], [136.9, 34.3], [136.2, 33.9], [135.8, 33.5], [135.1, 33.9], [135.2, 34.4], [135.4, 34.7], [134.4, 34.7], [133.5, 34.4], [132.4, 34.3], [131.8, 33.95]];
  const HOKKAIDO = [[140.2, 41.5], [140, 42.3], [140.5, 43.3], [141.3, 43.3], [141.7, 44.2], [141.8, 45.4], [143, 44.5], [144.3, 44], [145.3, 44.3], [145.4, 43.2], [143.9, 42.9], [143.2, 42], [141.8, 42.5], [141, 42.3], [140.8, 42.5], [140.5, 42.1], [141.1, 41.8]];
  const SHIKOKU = [[132.1, 33.4], [132.8, 34], [134, 34.4], [134.6, 34.2], [134.3, 33.6], [133.5, 33.5], [133, 32.75], [132.5, 33]];
  const KYUSHU = [[130.9, 33.9], [131.6, 33.6], [132, 32.8], [131.4, 31.4], [130.8, 31.1], [130.2, 31.3], [130.2, 32.1], [129.7, 32.7], [129.7, 33.4], [130.4, 33.7]];
  // ── 동아시아 집: 지붕(처마 반폭 w, 처마 높이 y, 지붕 높이 h, 용마루 반폭 t, up 처마 끝 들림) ──
  const roof = (w, y, h, t = w * 0.6, up = 14, c = K, cc = PALE) => `${box(`M${-w},${y - up} C${-w * 0.86},${y - up * 0.6 - h * 0.12} ${-t - (w - t) * 0.3},${y - h * 0.5} ${-t},${y - h} H${t} C${t + (w - t) * 0.3},${y - h * 0.5} ${w * 0.86},${y - up * 0.6 - h * 0.12} ${w},${y - up} Q${w * 0.6},${y + 3} 0,${y + 3} Q${-w * 0.6},${y + 3} ${-w},${y - up}Z`, c, 4)}${line(list(9, (i) => { const q = (i - 4) / 4.6; return `M${(q * t).toFixed(1)},${(y - h + 7).toFixed(1)} Q${(q * (t + (w - t) * 0.25)).toFixed(1)},${(y - h * 0.4).toFixed(1)} ${(q * w * 0.92).toFixed(1)},${y - 6} `; }), 3, cc)}${rect(-t - 5, y - h - 8, 2 * t + 10, 9, c, 3)}`;
  // 한국 전각: tiers 1·2층, base 돌 받침 단 수, w 몸 반폭, bays 칸
  const hall = (x, y, s = 1, { w = 170, tiers = 2, base = 2, bays = 5, h = 74 } = {}) => { const b = base * 22, y1 = -b - h, bw = (q) => (2 * w) / bays * q; const face = (ww, a, hh) => `${rect(-ww, a - hh, 2 * ww, hh, L, 5)}${list(bays, (i) => { const x0 = -ww + ((2 * ww) / bays) * i, d = (2 * ww) / bays; return line(`M${x0 + d / 2},${a} V${a - hh + 12} M${x0 + 10},${a - hh * 0.45} H${x0 + d - 10}`, 2.6, MID); })}${line(list(bays + 1, (i) => `M${-ww + ((2 * ww) / bays) * i},${a} V${a - hh} `), 7, RED)}`; return G(x, y, `${list(base, (i) => rect(-w - 70 + i * 22, -(i + 1) * 22, 2 * (w + 70 - i * 22), 22, PALE, 4))}${base ? box(`M-34,0 L-26,${-b} H26 L34,0Z`, L, 4) + line(list(base * 2 - 1, (i) => `M-30,${-(i + 1) * 11} H30 `), 3) : ''}${face(w, -b, h)}${roof(w + 54, y1 + 4, 58, tiers > 1 ? w - 14 : w * 0.7, 18)}${tiers > 1 ? `${face(w - 24, y1 - 54, 32)}${roof(w + 26, y1 - 82, 62, w * 0.56, 18)}` : ''}`, s); };
  // 성문: 돌 축대에 무지개문 arches 개, 위에 문루 2층
  const gate = (x, y, s = 1, { arches = 1, w = 190, open = 1 } = {}) => G(x, y, `${box(`M${-w - 10},0 L${-w},-104 H${w} L${w + 10},0Z`, PALE, 5)}${line(`M${-w - 6},-34 H${w + 6} M${-w - 3},-70 H${w + 3} ${list(8, (i) => `M${-w + 24 + i * (w / 4)},${i % 2 ? -34 : -70} v-34 `)}`, 3, MID)}${(arches === 3 ? [[-98, 24, 60], [0, 32, 76], [98, 24, 60]] : [[0, 34, 72]]).map(([a, r, h]) => box(`M${a - r},0 V${-h + r} A${r},${r} 0 0 1 ${a + r},${-h + r} V0Z`, open ? K : MID, 5)).join('')}${line(`M${-w},-112 H${w}`, 10)}${G(0, -114, hall(0, 0, 1, { w: w * 0.72, base: 0, h: 38 }))}`, s);
  // 일본식 집: 흰 벽과 나무 기둥
  const roofJ = (w, y, h, t, c = K, cc = TAN) => roof(w, y, h, t, 7, c, cc);
  const torii = (x, y, s = 1, c = RED, w = 120, h = 210) => G(x, y, `${box(`M${-w + 8},0 L${-w + 16},${-h} h18 L${-w + 28},0Z M${w - 8},0 L${w - 16},${-h} h-18 L${w - 28},0Z`, c, 4)}${rect(-w - 14, -h + 40, 2 * w + 28, 15, c, 4)}${rect(-8, -h, 16, 42, c, 4)}${box(`M${-w - 44},${-h - 26} Q0,${-h - 8} ${w + 44},${-h - 26} L${w + 34},${-h + 2} Q0,${-h + 10} ${-w - 34},${-h + 2}Z`, c === RED ? K : c, 4)}`, s);
  return { K, L, RED, A, N, G, P, at, TAN, MID, PALE, line, ink, box, cap, rect, dot, oval, list, glow, dim, floor, wall, rays, SC, think, mug, fig, skull, ears, person, jw, dr, mapS, cross, round, HAT, fluff, tree, cedar, pine, ridge, hump, wave, cloud, sun, star, stars, blocks, ask, steam, mit, plate, table, chops, geo, pin, KOREA, JEJU, HONSHU, HOKKAIDO, SHIKOKU, KYUSHU, roof, roofJ, hall, gate, torii };
};
