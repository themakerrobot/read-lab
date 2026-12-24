// 시작이 반이다(속담 이야기, 오늘날 유나의 방). ko·en: 단계마다 시작하는 본문 줄 번호
// 유나 — 정수리 양옆에 똬리처럼 말아 올린 머리 둘, 처진 앞머리 몇 가닥, 물방울무늬 원피스, 맨발    종이 — 귀퉁이가 접힌 하얀 얼굴, 가는 팔다리, 재채기 잘하는 수다쟁이. 글이 늘수록 배에 줄이 참
// 연필 — 뾰족한 심 모자에 콧수염, 허리가 뻐근한 멋쟁이, 지우개 신    고양이 — 밝은 줄무늬 털, 물음표처럼 휜 꼬리    글은 읽히지 않는 물결 줄로만 그림
export default (k) => {
  const { K, L, RED, A, N, G, P, at } = k;
  const TAN = '#c8a05a', MID = '#7d5a30', PALE = '#ead6a8';
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 5) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const box = (d, c = L, sw = 5) => P(d, ink(c, sw));
  const dot = (x, y, r, c = K, sw = 0) => `<circle cx="${x}" cy="${y}" r="${r}" ${sw ? ink(c, sw) : `fill="${c}"`}/>`;
  const oval = (x, y, rx, ry, c = L, sw = 5) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(c, sw)}/>`;
  const list = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const glow = (x, y, r, o = 0.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${L}" opacity="${o}"/>`;
  const dim = (g, o = 0.4) => `<g opacity="${o}">${g}</g>`;
  const floor = (y = 590, c = K) => P(`M-40,${y} H1240 V715 H-40Z`, `fill="${c}"`);
  const rays = (x, y, r, n = 7, a0 = -160, a1 = -20, l = 34, c = K, sw = 7) => list(n, (i) => { const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a); return line(`M${(x + r * C).toFixed(1)},${(y + r * S).toFixed(1)} L${(x + (r + l) * C).toFixed(1)},${(y + (r + l) * S).toFixed(1)}`, sw, c); });
  const SC = (ko, en, sky, light, ...f) => ({ ko, en, sky, light, draw: () => f[at.step]() }); // 장면 하나: 단계마다 그림 하나
  // 생각 풍선(속그림은 가운데가 원점)
  const think = (x, y, r, g, [a, b]) => `${[[0.12, 9], [0.3, 14]].map(([t, q]) => dot(a + (x - a) * t, b + (y - b) * t, q, L, 5)).join('')}<circle cx="${x}" cy="${y}" r="${r}" fill="${L}" stroke="${K}" stroke-width="6" stroke-dasharray="3 14" stroke-linecap="round"/>${G(x, y, g)}`;
  // 이목구비(가운데가 원점, 얼굴 반지름 40쯤)
  const MOOD = { smile: ['dot', 'soft', 'smile'], laugh: ['happy', 'up', 'laugh'], talk: ['dot', 'soft', 'open'], sad: ['dot', 'sad', 'sad'], cry: ['tight', 'sad', 'wail'], mad: ['dot', 'mad', 'sad'], shout: ['dot', 'mad', 'yell'], wow: ['wide', 'up', 'oh'], flat: ['dot', 'soft', 'flat'], sleep: ['shut', 'none', 'smile'], worry: ['dot', 'sad', 'open'], kind: ['happy', 'soft', 'smile'], tight: ['tight', 'mad', 'flat'] };
  const mug = ({ mood = 'smile', e = 14, ey = 2, my = 19, look = [0, 0], er = 5, bw = 4, brow, eyes, mouth, ms = 1, bc = K } = {}) => {
    const m = MOOD[mood], E = eyes || m[0], B = brow || m[1], M = mouth || m[2], [lx, ly] = [look[0] * 4, look[1] * 3];
    const eye = (q) => { const x = q * e; return { dot: dot(x + lx, ey + ly, er), wide: dot(x, ey, er + 3.4) + dot(x + 2.6, ey - 3, 2.8, L), happy: line(`M${x - 7},${ey + 3} q7,-10 14,0`, 4.6), shut: line(`M${x - 7},${ey} q7,7 14,0`, 4.4), tight: line(`M${x + q * 6},${ey - 6} L${x - q * 5},${ey} L${x + q * 6},${ey + 6}`, 4.4), half: dot(x + lx, ey + 1, er) + line(`M${x - 8},${ey - 4} h16`, 4.4) }[E]; };
    const br = (q) => { const x = q * e, y = ey - 14; return { none: '', soft: line(`M${x - 6},${y} q6,-4 12,0`, bw, bc), up: line(`M${x - 7},${y - 3} q7,-7 14,0`, bw, bc), sad: line(`M${x + q * 7},${y + 3} L${x - q * 5},${y - 4}`, bw, bc), mad: line(`M${x + q * 8},${y - 5} L${x - q * 5},${y + 4}`, bw + 0.8, bc) }[B]; };
    const mo = { none: '', smile: line('M-9,-1 q9,10 18,0', 4.6), open: P('M-9,-4 Q0,-1 9,-4 Q9,11 0,11 Q-9,11 -9,-4Z', `fill="${K}"`), laugh: P('M-15,-5 Q0,0 15,-5 C15,16 -15,16 -15,-5Z', `fill="${K}"`), sad: line('M-9,6 q9,-10 18,0', 4.6), yell: `<ellipse cy="3" rx="11" ry="9.5" fill="${K}"/>`, oh: `<ellipse cy="4" rx="7" ry="9" fill="${K}"/>`, wail: P('M-13,10 C-13,-9 13,-9 13,10 Q0,5 -13,10Z', `fill="${K}"`), flat: line('M-8,2 h16', 4.6), pout: line('M-6,5 q6,-8 12,0', 4.8), tongue: line('M-9,-1 q9,8 18,0', 4.6) + P('M-1,4 v5 q5,8 10,0 v-7Z', ink(RED, 3)) }[M];
    return `${br(-1)}${br(1)}${eye(-1)}${eye(1)}${G(0, my, mo, ms)}`;
  };
  // 몸 하나(사람·동물 두루, 앞모습). 발끝이 원점, 손 자리는 두 어깨 가운데에서 잰 [x, y]
  const fig = (o = {}) => {
    const { w = 25, hw = w + 4, leg = 44, tor = 58, c = MID, c2 = K, cl = L, hand = L, foot = K, sleeve = 48, pants = 100, lw = 17, aw = 16, skirt = 0, egg = false, belly = '', arm = [w + 15, tor * 0.9], arm2 = [-w - 15, tor * 0.9], hold = '', hold2 = '', sit = false, legs = true, walk = false, lean = 0, over = '', under = '', top = '', tail = '', head = '', hy = -34, hs = 1, hd = 0, bare = [] } = o;
    const dn = sit === 'floor' ? leg - 12 : sit ? leg * 0.44 : 0, sy = -leg - tor, hem = -leg + 6, lx = hw * 0.5;
    const tube = (d, sw, a, b, n) => `${line(d, sw + 9, K)}${line(d, sw, a)}${n ? P(d, `pathLength="100" stroke-linecap="butt" stroke-dasharray="${n} 200" fill="none" stroke="${b}" stroke-width="${sw}" stroke-linejoin="round"`) : ''}${n && n < 100 ? P(d, `pathLength="100" stroke-linecap="butt" stroke-dasharray="1.6 200" stroke-dashoffset="${-n}" fill="none" stroke="${K}" stroke-width="${sw}"`) : ''}`;
    const shoe = (x, y, q) => bare.includes(q) ? P(`M${x - q * 8},${y} v-9 q${q * 4},-7 ${q * 14},-5 q${q * 12},3 ${q * 12},14Z`, ink(cl, 4)) : P(`M${x - q * 9},${y} v-11 q${q * 4},-7 ${q * 14},-5 q${q * 15},3 ${q * 14},16Z`, ink(foot, 4));
    const shin = (q) => { const x = q * lx, s = sit === 'floor' ? `${tube(`M${x},${-leg + 2 + dn} Q${q * hw * 2.5},${-leg - 4 + dn} ${q * hw * 1.5},-9 L${-q * 4},-8`, lw, cl, c2, pants)}${dot(-q * 8, -9, lw * 0.6, foot === K ? K : foot, 4)}` : sit ? `${tube(`M${x},${-leg * 0.56 - 2} L${x + q * 5},-12`, lw, cl, c2, pants)}${shoe(x + q * 5, 0, q)}${oval(x + q * 3, -leg * 0.56, lw * 0.82, lw * 0.75, pants > 20 ? c2 : cl, 4)}` : `${tube(`M${x},${-leg - 4} V-10`, lw, cl, c2, pants)}${shoe(x, 0, q)}`; return walk ? A(s, { o: [x, -leg], r: [-15 * q, 15 * q] }) : s; };
    const lim = ([a, b], q) => { const ax = q * (w - 5), up = b < -6, y0 = sy + 12, d = `M${ax},${y0} Q${((ax + q * (up ? 18 : 26) + a) / 2).toFixed(1)},${((y0 + sy + b) / 2 + (up ? 4 : 18)).toFixed(1)} ${a},${sy + b}`; return `${G(a, sy + b, q > 0 ? hold : hold2)}${tube(d, aw, hand, c, sleeve)}${dot(a, sy + b, aw * 0.72, hand, 4.4)}`; };
    const hi = ([a, b]) => b < 0 && Math.abs(a) < 52;
    const body = egg ? P(`M0,${sy - 8} C${w * 1.1},${sy - 8} ${hw * 1.25},${hem - 34} ${hw},${hem - 4} C${hw * 0.8},${hem + 12} ${-hw * 0.8},${hem + 12} ${-hw},${hem - 4} C${-hw * 1.25},${hem - 34} ${-w * 1.1},${sy - 8} 0,${sy - 8}Z`, ink(c)) : P(`M${-w},${sy + 16} Q${-w},${sy - 3} ${-w + 16},${sy - 4} H${w - 16} Q${w},${sy - 3} ${w},${sy + 16} L${hw},${hem} Q0,${hem + 7} ${-hw},${hem}Z`, ink(c));
    const sk = skirt ? P(`M${-hw + 5},${hem - 14} H${hw - 5} L${hw + 14},${hem + skirt} Q0,${hem + skirt + 9} ${-hw - 14},${hem + skirt}Z`, ink(c2)) : '';
    return `${tail ? G(0, -leg + dn, tail) : ''}${legs ? shin(-1) + shin(1) : ''}<g transform="translate(0,${dn.toFixed(1)}) rotate(${lean},0,${-leg})">${under}${sk}${body}${belly}${over}${hi(arm2) ? '' : lim(arm2, -1)}${hi(arm) ? '' : lim(arm, 1)}<g transform="translate(0,${sy + hy * hs}) rotate(${hd},0,30) scale(${hs})">${head}</g>${top}${hi(arm2) ? lim(arm2, -1) : ''}${hi(arm) ? lim(arm, 1) : ''}</g>`;
  };
  // 사람 얼굴: fw 반폭, ft 이마 높이, fc 턱, sq 네모진 정도
  const skull = (fw = 40, ft = 38, fc = 38, sq = 0.55, c = L) => P(`M${-fw},-2 C${-fw},${-ft * 1.33} ${fw},${-ft * 1.33} ${fw},-2 C${fw},${fc * (0.35 + sq * 0.6)} ${fw * sq},${fc} 0,${fc} C${-fw * sq},${fc} ${-fw},${fc * (0.35 + sq * 0.6)} ${-fw},-2Z`, ink(c, 5));
  const ears = (x = 41, y = 4, r = 9) => dot(-x, y, r, L, 4.6) + dot(x, y, r, L, 4.6);
  // 놓기: 이름표는 정수리 위. tall 은 크기 1일 때 키
  const put = (make, name, tall) => (x, y, s = 1, o = {}, f = 1) => `${G(x, y, make(o), s, f)}${o.n ? N(name, x, Math.max(56, Math.round(y - s * (tall - (o.sit === 'floor' ? 34 : o.sit ? 20 : 0))) - 12)) : ''}`;
  const cap = (d, c = K) => P(d, `fill="${c}"`);
  const wall = (c = TAN, o = 0.4) => P('M-40,-20 H1240 V715 H-40Z', `fill="${c}" opacity="${o}"`);
  const drop = (x, y, s = 1) => G(x, y, box('M0,-16 C10,0 10,14 0,14 C-10,14 -10,0 0,-16Z', L, 4), s);
  const fluff = (pts, c) => pts.map(([x, y, r]) => dot(x, y, r, c, 5)).join('') + pts.map(([x, y, r]) => dot(x, y, r - 3, c)).join(''); // 뭉게뭉게 한 덩어리
  // ── 인물 ──
  const yunaHead = (o) => `${[-1, 1].map((q) => `${dot(q * 36, -46, 21)}${line(`M${q * 36 - 10},-46 q10,-14 20,0 q-6,12 -12,4`, 3.4, L)}`).join('')}${skull(42, 36, 36, 0.7)}${cap('M-44,8 C-52,-60 52,-60 44,8 C40,-10 32,-18 22,-24 L14,-12 L6,-26 L-4,-10 L-12,-26 L-22,-14 C-34,-16 -40,-6 -44,8Z')}${line('M0,-48 V-28', 3, L)}${dot(-28, 17, 7, RED)}${dot(28, 17, 7, RED)}${mug({ e: 16, my: 18, ey: 4, er: 6, ...o })}`;
  const yuna = put((o) => fig({ c: TAN, c2: TAN, cl: L, sleeve: 34, pants: 10, foot: L, w: 24, hw: 30, skirt: 26, leg: 46, tor: 52, aw: 14, lw: 15, hy: -33, bare: [-1, 1], over: `${[[-12, -82], [10, -88], [0, -66], [-16, -54], [16, -58]].map(([x, y]) => dot(x, y, 4.4, L)).join('')}${box('M-16,-100 Q0,-86 16,-100 L20,-88 Q0,-74 -20,-88Z', L, 3.6)}`, ...o, head: yunaHead(o) }), '유나', 200);
  const wavy = (x, y, w, sw = 5, c = K) => line(`M${x},${y} ${'q5,-9 10,0 t10,0 '.repeat(Math.round(w / 20))}`, sw, c);
  const limbT = (d) => line(d, 7);
  // 종이: 발끝이 원점. fill 은 배에 찬 줄 수
  const paperBody = (o) => `${o.legs === false ? '' : `${A(limbT('M-26,-40 L-32,-4 h-14'), { r: [-6, 6], o: [-26, -40] })}${A(limbT('M26,-40 L32,-4 h14'), { r: [6, -6], o: [26, -40] })}`}${limbT(`M-70,-120 Q-96,-110 ${-70 + (o.a2 || [-40, 30])[0]},${-120 + (o.a2 || [-40, 30])[1]}`)}${dot(-70 + (o.a2 || [-40, 30])[0], -120 + (o.a2 || [-40, 30])[1], 9, L, 4)}<g transform="rotate(${o.r || 0},0,-40)">${box('M-76,-40 L-80,-236 H46 L80,-202 L76,-40Z', L, 6)}${box('M46,-236 V-202 H80Z', PALE, 5)}${dot(-46, -128, 8, RED)}${dot(46, -128, 8, RED)}${G(0, -156, mug({ e: 27, er: 7.5, my: 26, ms: 1.35, bw: 5, ...o }), 1.05)}${list(o.fill || 0, (i) => wavy(-56, -98 + i * 15, [110, 100, 110, 70][i % 4], 4))}</g>${limbT(`M74,-120 Q98,-110 ${70 + (o.a1 || [40, 30])[0]},${-120 + (o.a1 || [40, 30])[1]}`)}${dot(70 + (o.a1 || [40, 30])[0], -120 + (o.a1 || [40, 30])[1], 9, L, 4)}`;
  const paper = put(paperBody, '종이', 240);
  const pencilBody = (o) => `${o.legs === false ? '' : `${A(limbT('M-12,-30 L-18,-4 h-14'), { r: [-8, 8], o: [-12, -30] })}${A(limbT('M12,-30 L18,-4 h14'), { r: [8, -8], o: [12, -30] })}`}<g transform="rotate(${o.r || 0},0,-60)">${limbT(`M-34,-124 Q-64,-116 ${-34 + (o.a2 || [-36, 34])[0]},${-124 + (o.a2 || [-36, 34])[1]}`)}${dot(-34 + (o.a2 || [-36, 34])[0], -124 + (o.a2 || [-36, 34])[1], 9, L, 4)}${box('M-36,-30 V-62 H36 V-30 Q0,-18 -36,-30Z', RED, 5)}${box('M-37,-60 H37 V-78 H-37Z', MID, 5)}${line('M-20,-76 v14 M0,-76 v14 M20,-76 v14', 4)}${box('M-36,-78 V-226 H36 V-78Z', TAN, 6)}${line('M-20,-82 V-222 M20,-82 V-222', 4, MID)}${oval(0, -166, 31, 35, L, 0.1)}${box('M-36,-226 Q-24,-216 -12,-226 Q0,-216 12,-226 Q24,-216 36,-226 L0,-300Z', PALE, 5)}${cap('M-14,-272 L0,-306 L14,-272 Q0,-264 -14,-272Z')}${G(0, -172, mug({ e: 14, er: 5.6, my: 26, ...o }))}${line('M0,-160 C-10,-168 -22,-160 -28,-168 M0,-160 C10,-168 22,-160 28,-168', 6)}${limbT(`M34,-124 Q64,-116 ${34 + (o.a1 || [36, 34])[0]},${-124 + (o.a1 || [36, 34])[1]}`)}${dot(34 + (o.a1 || [36, 34])[0], -124 + (o.a1 || [36, 34])[1], 9, L, 4)}</g>`;
  const pencil = put(pencilBody, '연필', 306);
  // 고양이: 앉은 옆앞모습, 물음표 꼬리
  const catHead = (o) => `${box('M-36,-14 L-40,-58 L-14,-36 H14 L40,-58 L36,-14 C46,14 34,36 0,36 C-34,36 -46,14 -36,-14Z', L, 5)}${line('M-10,-34 V-20 M0,-36 V-18 M10,-34 V-20', 5, TAN)}${cap('M-6,6 H6 L0,13Z')}${mug({ e: 18, my: 20, ey: -2, brow: 'none', ...o })}${line('M-28,12 L-56,6 M-28,18 L-56,22 M28,12 L56,6 M28,18 L56,22', 4)}`;
  const qTail = `${line('M0,0 C40,-6 64,-40 40,-66 C20,-92 60,-150 20,-160 C-14,-164 -20,-132 0,-126', 24)}${line('M0,0 C40,-6 64,-40 40,-66 C20,-92 60,-150 20,-160 C-14,-164 -20,-132 0,-126', 14, L)}`;
  const cat = (x, y, s = 1, o = {}, f = 1) => G(x, y, `${A(G(34, -12, qTail), { r: [-4, 5], o: [34, -12] })}${box('M-40,0 C-50,-70 -26,-104 0,-104 C26,-104 50,-70 40,0Z', L, 5)}${line('M-38,-50 h16 M-42,-30 h18 M38,-50 h-16 M42,-30 h-18', 5, TAN)}${line('M-10,0 V-34 M10,0 V-34', 5)}${G(0, -124, catHead(o))}`, s, f);
  // ── 방 ──
  const room = (y = 560) => `${wall(PALE, 0.35)}${floor(y, TAN)}${line(`M-40,${y} H1240`, 6)}${line(`M200,${y} L130,720 M600,${y} V720 M1000,${y} L1070,720`, 3, MID)}`;
  const top = (y = 560) => `${box(`M-40,${y} H1240 V${y + 34} H-40Z`, MID, 6)}${P(`M-40,${y + 34} H1240 V715 H-40Z`, `fill="${K}"`)}`; // 책상 윗면을 앞에서
  const win = (x, y, w, h, g = '', bg = L) => `${box(`M${x},${y} h${w} v${h} h${-w}Z`, bg, 9)}${g}${line(`M${x + w / 2},${y} v${h}`, 7)}${box(`M${x - 18},${y + h} h${w + 36} v20 h${-w - 36}Z`, MID, 5)}`;
  const sheet = (x, y, w, h, g = '', r = 0) => G(x, y, `${box(`M${-w / 2},${-h / 2} H${w / 2 - 40} L${w / 2},${-h / 2 + 40} V${h / 2} H${-w / 2}Z`, L, 7)}${box(`M${w / 2 - 40},${-h / 2} v40 h40Z`, PALE, 5)}${g}`, 1, 1, r);
  const plainPen = (x, y, s, r) => G(x, y, `${box('M-16,-30 V130 H16 V-30Z', TAN, 5)}${box('M-16,130 H16 V160 H-16Z', RED, 5)}${box('M-16,-30 L0,-72 L16,-30 Q0,-20 -16,-30Z', L, 5)}${cap('M-6,-56 L0,-74 L6,-56Z')}${line('M-4,-26 V126', 3.4, MID)}`, s, 1, r);
  // 손: 연필 심 끝이 원점
  const hand = (x, y, s = 1) => G(x, y, `${line('M120,-50 C200,20 300,150 500,390', 96)}${line('M120,-50 C200,20 310,160 510,400', 82, L)}${plainPen(80, -96, 1.7, 220)}${box('M52,-116 C40,-140 60,-150 80,-140 L140,-122 C190,-96 184,-30 140,-16 C104,-8 78,-20 66,-40 C52,-40 46,-56 56,-64 C44,-70 42,-88 54,-92 C44,-100 44,-112 52,-116Z', L, 7)}${line('M56,-64 q24,0 34,10 M54,-92 q26,-2 40,10 M52,-116 q30,2 48,14', 5)}`, s);
  const qm = (x, y, s = 1, c = K) => G(x, y, line('M-18,-28 C-16,-52 22,-52 20,-24 C18,-6 0,-6 0,14', 11, c) + dot(0, 34, 7, c), s);
  const fish = (x, y, s = 1) => G(x, y, `${box('M-34,0 Q0,-26 30,0 L52,-16 V16 L30,0 Q0,26 -34,0Z', PALE, 4)}${dot(-18, -3, 4)}`, s);
  const same = (o) => ({ mood: 'smile', ...o });
  return [
    // 내일 할래! → 어제도 그제도 → 하루밖에 → 종이가 왜 이렇게 넓어?(이 이야기의 그림)
    SC([0, 1, 2, 3], [0, 2, 3, 4], 'day', [0.5, 0.35],
      () => `${room()}${box('M740,470 H1150 V500 H740Z', TAN, 6)}${line('M770,500 V640 M1120,500 V640', 16)}${sheet(930, 440, 120, 50)}${line('M1040,462 h80', 12)}${line('M1042,462 h76', 5, TAN)}${yuna(360, 760, 2.2, { n: 1, mood: 'laugh', eyes: 'tight', arm: [54, -40], arm2: [-54, -40] })}`,
      () => `${[[L, 0], [PALE, 1], [L, 2]].map(([c, i]) => `${P(`M${i * 400},-20 h400 V715 h-400Z`, `fill="${c}" opacity=".6"`)}${P(`M${i * 400},570 h400 V715 h-400Z`, `fill="${TAN}"`)}${G(i * 400 + 330, 100, `${dot(0, 0, 34, L, 5)}${rays(0, 0, 44, 8, 0, 315, 16, K, 5)}`)}`).join('')}${yuna(170, 640, 1.5, { sit: 'floor', skirt: 0, mood: 'laugh', arm: [70, 10] })}${[[290, 640], [290, 596], [290, 552]].map(([x, y], i) => box(`M${x - 24},${y} h48 v-42 h-48Z`, [MID, TAN, PALE][i], 5)).join('')}${yuna(590, 650, 1.5, { mood: 'laugh', arm: [46, -60], arm2: [-46, -10], walk: true })}${line('M660,440 C700,380 710,330 720,300', 4)}${box('M720,220 L760,270 L720,320 L680,270Z', TAN, 5)}${line('M720,220 V320 M680,270 H760', 4)}${G(990, 570, `<g transform="rotate(-86)">${yuna(0, 80, 1.3, { mood: 'sleep', mouth: 'laugh', arm: [26, 40], arm2: [-26, 40] })}</g>`)}${line('M400,-20 V715 M800,-20 V715', 9)}`,
      // 닷새는 지나가고 하루만 남음
      () => `${room(620)}${list(6, (i) => { const x = 90 + i * 176; return `${box(`M${x},130 h140 v150 h-140Z`, i === 5 ? L : PALE, i === 5 ? 9 : 6)}${line(`M${x + 34},116 v26 M${x + 106},116 v26`, 8)}${i < 5 ? line(`M${x + 34},172 l72,76 M${x + 106},172 l-72,76`, 9, MID) : `${dot(x + 70, 210, 30, L, 5)}${rays(x + 70, 210, 38, 8, 0, 315, 12, RED, 5)}`}`; })}${yuna(600, 850, 2.2, { n: 1, mood: 'worry', look: [1, -1], arm: [44, -54], arm2: [-44, -54] })}`,
      () => `${floor(640, TAN)}${P('M190,640 L300,30 H1020 L1130,640Z', `fill="${L}" stroke="${K}" stroke-width="10"`)}${P('M940,30 L960,120 L1036,120Z', `fill="${PALE}" stroke="${K}" stroke-width="7"`)}${yuna(620, 610, 1.05, { n: 1, mood: 'sad', look: [0, -1] })}${P('M560,618 h150 l40,14 h-170Z', `fill="${TAN}" opacity=".7"`)}${line('M930,560 L1010,470', 16)}${line('M932,558 L1006,474', 6, TAN)}`),
    // 에취! → 으악 → 허리가 뻐근해
    SC([4, 5, 6], [5, 6, 7], 'day', [0.5, 0.35],
      () => `${top(590)}${paper(500, 600, 2, { n: 1, mood: 'cry', brow: 'sad', mouth: 'yell', r: 8, a1: [44, -30], a2: [-44, -30] })}${line('M740,230 l70,-24 M750,290 h86 M744,350 l70,26', 9, RED)}${[[860, 210], [890, 290], [850, 380]].map(([x, y]) => drop(x, y, 1)).join('')}`,
      () => `${top(610)}${yuna(420, 820, 2.3, { n: 1, mood: 'wow', mouth: 'yell', arm: [58, -50], arm2: [-58, -50], lean: -8, legs: false })}${top(610)}${paper(900, 620, 1.5, { mood: 'smile', look: [-1, 0], a2: [-46, -40] })}${line('M300,150 l-26,-34 M420,130 v-44 M540,160 l28,-32', 9, RED)}`,
      () => `${top(610)}${paper(270, 620, 1.35, { mood: 'smile', look: [1, 0] })}${pencil(760, 620, 1.7, { n: 1, mood: 'worry', eyes: 'tight', r: 14, a1: [10, 40], a2: [-40, -40] })}${line('M900,400 l34,-14 M906,446 h40', 8, RED)}`),
    // 하나도 모르겠단 말이야 → 그렇게 쓰면 되잖아! → 응? → 딱 한 글자!
    SC([7, 8, 9, 10], [8, 9, 10, 10], 'day', [0.5, 0.35],
      () => `${glow(600, 330, 320)}${yuna(600, 850, 2.6, { n: 1, mood: 'worry', arm: [46, -58], arm2: [-46, -58], hd: 6 })}${qm(260, 220, 1.4)}${qm(930, 170, 1.7)}${qm(1010, 390, 1.1)}${qm(200, 440, 1)}`,
      () => `${glow(600, 330, 320)}${top(620)}${paper(600, 630, 2.15, { n: 1, mood: 'laugh', a1: [50, -56], a2: [-50, 20] })}${rays(600, 330, 300, 4, -60, -10, 36, RED, 9)}`,
      () => `${top(620)}${yuna(420, 830, 2.4, { n: 1, mood: 'wow', mouth: 'oh', look: [1, 0], arm: [30, 6], hd: -7, legs: false })}${top(620)}${paper(900, 630, 1.5, { mood: 'laugh', look: [-1, 0] })}`,
      () => `${glow(640, 330, 320)}${top(620)}${pencil(640, 630, 1.9, { n: 1, mood: 'talk', a1: [50, -60], a2: [-40, 20] })}${dot(330, 330, 62, L, 6)}${dot(330, 330, 13)}${line('M420,330 H494', 7, RED, 'stroke-dasharray="3 16"')}`),
    // 사각사각 첫 줄 → 창밖에는 고양이 → 무슨 색인데? → 꼬리가 물음표처럼 → 그것도 쓰자!
    SC([11, 12, 13, 14, 15], [11, 12, 13, 14, 15], 'day', [0.5, 0.35],
      () => `${P('M-40,-20 H1240 V715 H-40Z', `fill="${MID}" opacity=".8"`)}${sheet(560, 360, 860, 640, `${line('M-360,-130 H360 M-360,-40 H360 M-360,50 H360 M-360,140 H360 M-360,230 H360', 3, TAN)}${wavy(-340, -148, 440, 9)}`)}${hand(656, 214, 1.35)}`,
      () => `${wall(PALE, 0.4)}${win(660, 80, 440, 340, `${P('M664,330 H1096 V416 H664Z', `fill="${TAN}"`)}${cat(960, 400, 0.9, { mood: 'flat', mouth: 'smile' })}`)}${top(600)}${yuna(330, 790, 2.2, { n: 1, mood: 'smile', look: [1, 0], arm: [50, 20], legs: false })}${top(600)}${P('M420,596 L460,560 H650 L630,596Z', `fill="${L}" stroke="${K}" stroke-width="6"`)}`,
      () => `${glow(540, 330, 320)}${top(620)}${paper(540, 630, 2.1, { n: 1, mood: 'wow', mouth: 'open', look: [1, 0], fill: 1, r: 6, a1: [40, -20], a2: [-40, 30] })}${think(980, 210, 116, `${G(0, 14, box('M-36,-14 L-40,-58 L-14,-36 H14 L40,-58 L36,-14 C46,14 34,36 0,36 C-34,36 -46,14 -36,-14Z', PALE, 5), 1.2)}${qm(0, 14, 0.7)}`, [760, 280])}`,
      () => `${wall(PALE, 0.3)}${cat(830, 610, 2.7, { mood: 'smile', eyes: 'dot', er: 7 })}${floor(612, TAN)}${yuna(240, 760, 1.8, { n: 1, mood: 'laugh', look: [1, 0], arm: [74, -20] })}${line('M1040,130 l28,-20 M1056,190 h36 M1040,250 l28,18', 9, RED)}`,
      () => `${top(620)}${sheet(330, 560, 300, 110, `${wavy(-120, -20, 220, 5)}${wavy(-120, 16, 160, 5)}`)}${A(pencil(700, 620, 1.75, { n: 1, mood: 'laugh', eyes: 'happy', r: -10, a1: [50, -56], a2: [-50, -50] }), { t: [[0, 0], [0, -24]] })}${line('M480,300 q-14,-30 12,-46 M900,260 q30,-10 30,-40 M930,380 q30,6 44,-18', 8, RED)}`),
    // 꼬리, 수염, 하품 → 두 줄이 열 줄 → 달나라 생선 가게 → 간지러워!
    SC([16, 17, 18, 19], [16, 16, 17, 17], 'day', [0.5, 0.35],
      () => `${sheet(600, 330, 1080, 560, `${G(-330, 130, qTail, 1.7)}${line('M-170,-250 V250 M190,-250 V250', 4, TAN)}${dot(6, 0, 20, K)}${line('M-30,-14 L-140,-46 M-34,8 H-146 M-30,28 L-136,62 M42,-14 L150,-46 M46,8 H158 M42,28 L148,62', 8)}${line('M6,16 V40 M6,40 q-22,20 -40,4 M6,40 q22,20 40,4', 7)}${G(360, 40, catHead({ eyes: 'happy', mouth: 'none' }) + `<ellipse cx="0" cy="24" rx="15" ry="14" fill="${K}"/>`, 2.2)}`)}`,
      () => `${top(630)}${[[180, 1], [480, 2], [860, 10]].map(([x, n], i) => { const w = [220, 260, 400][i], h = [260, 330, 520][i]; return sheet(x, 610 - h / 2, w, h, list(n, (j) => wavy(-w / 2 + 28, -h / 2 + 60 + j * 44, w - (j % 3 === 2 ? 130 : 80), 6))); }).join('')}${line('M306,480 H330 M622,420 H646', 12, RED)}`,
      () => `${P('M-40,-20 H1240 V715 H-40Z', `fill="${K}" opacity=".45"`)}${dot(840, 640, 420, L, 0)}${[[640, 360, 30], [1040, 440, 40], [560, 540, 22]].map(([x, y, r]) => dot(x, y, r, PALE)).join('')}${[[90, 90], [300, 60], [480, 170], [160, 270], [1130, 90], [640, 80]].map(([x, y]) => dot(x, y, 7, L)).join('')}${G(960, 300, `${box('M-110,0 V-90 H110 V0Z', TAN, 6)}${box('M-130,-90 L-110,-150 H110 L130,-90 Q108,-66 87,-90 Q65,-66 43,-90 Q22,-66 0,-90 Q-22,-66 -43,-90 Q-65,-66 -87,-90 Q-108,-66 -130,-90Z', PALE, 5)}${fish(-52, -34, 0.9)}${fish(48, -34, 0.9)}`)}${cat(740, 290, 0.8, { mood: 'laugh' })}${yuna(230, 800, 2, { n: 1, mood: 'laugh', look: [1, -1], arm: [44, -44] })}${sheet(440, 560, 170, 210, list(3, (j) => wavy(-60, -40 + j * 40, 110, 5)))}`,
      () => `${glow(600, 330, 320)}${top(620)}${A(paper(600, 630, 2.2, { n: 1, mood: 'laugh', fill: 4, a1: [30, 40], a2: [-30, 40] }), { r: [-3, 3], o: [600, 630] })}${line('M350,240 q-26,20 0,40 q26,20 0,40 M850,240 q26,20 0,40 q-26,20 0,40', 8, RED)}`),
    // 노을, 마지막 점을 콕 → 다 썼다! → 첫 글자를 쓰는 나였다고!
    SC([20, 21, 22], [18, 18, 19], 'dusk', [0.55, 0.35],
      () => `${wall(TAN, 0.35)}${win(720, 60, 400, 300, `${dot(920, 300, 90, RED)}${P('M724,300 H1116 V356 H724Z', `fill="${MID}"`)}`, PALE)}${top(650)}${sheet(430, 430, 560, 400, list(8, (j) => wavy(-240, -140 + j * 38, j === 7 ? 280 : 460, 6)))}${dot(476, 574, 10)}${hand(480, 568, 1)}`,
      () => `${wall(TAN, 0.2)}${top(640)}${yuna(600, 830, 2.4, { n: 1, mood: 'laugh', arm: [48, -78], arm2: [-48, -78], legs: false })}${top(640)}${sheet(600, 130, 300, 190, list(4, (j) => wavy(-120, -50 + j * 36, 230, 5)))}`,
      () => `${wall(TAN, 0.2)}${glow(600, 330, 300)}${top(620)}${pencil(600, 630, 1.9, { n: 1, mood: 'talk', eyes: 'happy', a1: [66, 26], a2: [-46, -40] })}${drop(470, 150, 1.4)}${G(790, 520, `${box('M-66,60 H66 L46,-60 H-46Z', K, 5)}${line('M-24,-60 Q0,-100 24,-60', 11)}${dot(0, 10, 13, L)}`, 1.1)}`),
    // 종이와 연필은 조용 → 방긋방긋 웃는 글씨
    SC([23, 24], [19, 20], 'dusk', [0.5, 0.4],
      () => `${wall(TAN, 0.25)}${top(600)}${yuna(360, 790, 2.2, { mood: 'flat', eyes: 'half', arm: [22, -22], arm2: [-30, 30], legs: false })}${top(600)}${P('M640,596 L700,540 H1010 L960,596Z', `fill="${L}" stroke="${K}" stroke-width="6"`)}${plainPen(1110, 582, 0.75, 90)}`,
      () => `${sheet(600, 330, 900, 560, list(5, (j) => list(7, (i) => { const x = -350 + i * 116, y = -180 + j * 96; return (i + j) % 3 === 0 ? `${line(`M${x - 24},${y - 16} v8 M${x + 24},${y - 16} v8 M${x - 30},${y + 8} q30,28 60,0`, 7, j === 2 && i === 4 ? RED : K)}` : wavy(x - 40, y, 80, 6); })))}`),
    // 일단 시작하면 → 지금 딱 첫 글자만
    SC([25, 26], [20, 21], 'day', [0.5, 0.35],
      () => `${P('M-40,600 H1240 V715 H-40Z', `fill="${K}"`)}${box('M80,600 V330 H640 V600Z', RED, 7)}${[[640, 270], [760, 210], [880, 150], [1000, 90]].map(([x, h]) => box(`M${x},600 V${600 - 270 - (270 - h) * 0.3} h120 V600Z`, x % 240 ? PALE : TAN, 6)).join('')}${line('M1060,276 V110', 10)}${box('M1060,112 L1160,146 L1060,180Z', L, 6)}${yuna(420, 326, 1.35, { mood: 'laugh', walk: true, arm: [46, -50], arm2: [-46, 10] })}`,
      () => `${glow(560, 330, 340)}${sheet(560, 380, 760, 460, `${line('M-310,-90 H310 M-310,10 H310 M-310,110 H310', 3, TAN)}${line('M-280,-98 q14,-40 34,-18 q10,18 -20,22', 11)}`)}${hand(322, 290, 1.45)}`),
  ];
};
