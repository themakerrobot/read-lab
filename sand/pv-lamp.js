// 등잔 밑이 어둡다(속담 이야기, 오늘날 할아버지 댁). ko·en: 단계마다 시작하는 본문 줄 번호
// 정우 — 곱슬곱슬 부푼 머리, 갸름한 얼굴에 큰 눈, 줄무늬 소매에 멜빵바지, 양말 바람    할아버지 — 구름처럼 부푼 흰머리(안경이 그 속에 반쯤 묻혀 있음), 네모난 얼굴, 말아 올린 흰 콧수염, 주머니 많은 털조끼, 붉은 나비넥타이
// 등잔 — 나무 받침 위 접시 등불. 빛은 넓게, 바로 밑은 짙은 그림자    안경 — 굵은 둥근 테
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
  const wall = (c = TAN, o = 0.4) => P('M-40,-20 H1240 V715 H-40Z', `fill="${c}" opacity="${o}"`);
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
    // 팔다리: [시작, 굽는 자리, 끝], n 은 옷이 덮는 정도(%)
    const tube = ([p, m, e], sw, a, b, n) => { const d = `M${p} Q${m} ${e}`, t = n / 100, mix = (u, v) => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t], q = mix(p, m), z = mix(q, mix(m, e)), l = Math.hypot(z[0] - q[0], z[1] - q[1]) || 1, nx = (-(z[1] - q[1]) / l) * (sw / 2 + 2), ny = ((z[0] - q[0]) / l) * (sw / 2 + 2), f = (v) => v.map((x) => +x.toFixed(1)); return `${line(d, sw + 9, K)}${line(d, sw, a)}${n >= 100 ? line(d, sw, b) : n ? `${P(`M${p} Q${f(q)} ${f(z)}`, `fill="none" stroke="${b}" stroke-width="${sw}"`)}${line(`M${f([z[0] + nx, z[1] + ny])} L${f([z[0] - nx, z[1] - ny])}`, 4)}` : ''}`; };
    const shoe = (x, y, q) => bare.includes(q) ? P(`M${x - q * 8},${y} v-9 q${q * 4},-7 ${q * 14},-5 q${q * 12},3 ${q * 12},14Z`, ink(cl, 4)) : P(`M${x - q * 9},${y} v-11 q${q * 4},-7 ${q * 14},-5 q${q * 15},3 ${q * 14},16Z`, ink(foot, 4));
    const shin = (q) => { const x = q * lx, s = sit === 'floor' ? `${tube([[x, -leg + 2 + dn], [q * hw * 3.4, -14], [-q * 4, -9]], lw, cl, c2, pants)}${dot(-q * 8, -9, lw * 0.6, foot === K ? K : foot, 4)}` : sit ? `${tube([[x, -leg * 0.56 - 2], [x + q * 2, -leg * 0.3], [x + q * 5, -12]], lw, cl, c2, pants)}${shoe(x + q * 5, 0, q)}${oval(x + q * 3, -leg * 0.56, lw * 0.82, lw * 0.75, pants > 20 ? c2 : cl, 4)}` : `${tube([[x, -leg - 4], [x, -leg / 2 - 7], [x, -10]], lw, cl, c2, pants)}${shoe(x, 0, q)}`; return walk ? A(s, { o: [x, -leg], r: [-15 * q, 15 * q] }) : s; };
    const lim = ([a, b], q) => { const ax = q * (w - 5), up = b < -6, y0 = sy + 12, d = [[ax, y0], [(ax + q * (up ? 18 : 26) + a) / 2, (y0 + sy + b) / 2 + (up ? 4 : 18)], [a, sy + b]]; return `${G(a, sy + b, q > 0 ? hold : hold2)}${tube(d, aw, hand, c, sleeve)}${dot(a, sy + b, aw * 0.72, hand, 4.4)}`; };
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
  // ── 인물 ──
  const glasses = (y = 0, s = 1, c = 'none') => G(0, y, `${dot(-17, 0, 15, c, 6)}${dot(17, 0, 15, c, 6)}${line('M-3,-2 q3,-4 6,0', 5)}${line('M-32,-2 L-44,-8 M32,-2 L44,-8', 5)}`, s);
  const curls = [[-40, -2, 15], [-46, -24, 17], [-34, -46, 18], [-12, -57, 19], [14, -57, 19], [36, -45, 18], [47, -23, 17], [41, -1, 15]];
  const jo = put((o) => fig({ w: 23, hw: 26, leg: 44, tor: 58, c: L, c2: MID, cl: L, sleeve: 82, foot: L, over: `${P('M-14,-86 H14 V-64 H26 L28,-38 H-28 L-26,-64 H-14Z', ink(MID, 4))}${line('M-13,-86 L-17,-102 M13,-86 L17,-102', 7, K)}${dot(-9, -80, 3.4, L)}${dot(9, -80, 3.4, L)}${line('M-8,-72 h16 v12 h-16Z', 3, L)}`, hy: -35, ...o, head: `${curls.map(([x, y, r]) => dot(x, y, r)).join('')}${ears(37, 8, 8)}${skull(36, 38, 40, 0.46)}${mug({ my: 22, er: 5.8, e: 14, ...o })}${line('M-2,11 q3,3 6,0', 3.4)}${[[-24, -26, 13], [-6, -33, 14], [13, -32, 14], [29, -23, 12]].map(([x, y, r]) => dot(x, y, r)).join('')}${line('M-34,-44 q6,-8 14,-4 M8,-58 q8,-6 15,0 M36,-38 q6,-2 8,6 M-14,-38 q6,-6 12,-2', 3.4, L)}` }), '정우', 216);
  // spec: 'hair' 머리 속에 묻힘(기본)·'show' 머리 위에 또렷이·'eye' 씀·'' 없음
  const back = [[-44, -10, 18], [-50, -34, 20], [-32, -56, 22], [0, -66, 25], [32, -56, 22], [50, -34, 20], [44, -10, 18]];
  const gHead = (o) => { const sp = o.spec ?? 'hair'; return `${back.map(([x, y, r]) => dot(x, y, r, L, 5)).join('')}${back.map(([x, y, r]) => dot(x, y, r - 2, L)).join('')}${ears(43, 8, 10)}${skull(41, 40, 42, 0.8)}${sp === 'hair' ? glasses(-45, 0.86) : ''}${[[-28, -34, 13], [-10, -40, 14], [10, -40, 14], [28, -34, 13]].map(([x, y, r]) => dot(x, y, r, L, 4)).join('')}${sp === 'hair' ? [[-20, -60, 14], [2, -62, 13], [22, -60, 14]].map(([x, y, r]) => dot(x, y, r, L, 4)).join('') : ''}${mug({ my: 32, ms: 0.8, bw: 6, e: 17, ...o })}${dot(0, 12, 7, L, 4)}${P('M0,22 C-10,14 -24,18 -30,26 C-38,30 -44,24 -42,18 C-50,30 -36,40 -22,34 C-12,32 -4,28 0,24 C4,28 12,32 22,34 C36,40 50,30 42,18 C44,24 38,30 30,26 C24,18 10,14 0,22Z', ink(L, 3.6))}${sp === 'show' ? glasses(-46, 1.05, PALE) : sp === 'eye' ? glasses(2, 1.06) : ''}`; };
  const gp = put((o) => fig({ w: 34, hw: 34, leg: 66, tor: 78, c: PALE, c2: K, cl: L, sleeve: 82, lw: 18, aw: 17, foot: TAN, over: `${P('M-33,-124 Q-34,-144 -18,-145 L-6,-64 L-37,-58Z M33,-124 Q34,-144 18,-145 L6,-64 L37,-58Z', ink(MID, 4))}${box('M-29,-92 h16 v18 h-16Z M13,-92 h16 v18 h-16Z', TAN, 3.4)}${P('M-20,-150 L-2,-142 L-20,-132Z M20,-150 L2,-142 L20,-132Z', ink(RED, 3.4))}`, hy: -36, ...o, head: gHead(o) }), '할아버지', 292);
  // ── 물건·곳 ──
  const book = (s = 1, r = 0) => `<g transform="rotate(${r}) scale(${s})">${box('M-46,-34 H46 V34 H-46Z', TAN, 5)}${line('M-34,-34 V34', 4)}${G(8, 2, P('M-16,14 C-24,-10 -4,-18 0,-4 C6,-20 28,-12 18,12Z', ink(L, 3.4)) + dot(-4, 2, 2.4) + dot(8, 2, 2.4))}</g>`;
  const open = (s = 1) => `<g transform="scale(${s})">${box('M0,10 C-18,-8 -52,-10 -70,0 V-56 C-52,-66 -18,-64 0,-46 C18,-64 52,-66 70,-56 V0 C52,-10 18,-8 0,10Z', TAN, 5)}${line('M0,-46 V10', 4)}${line('M-58,-40 V-14 M58,-40 V-14', 3)}</g>`;
  const room = (o = 0.3, y = 600) => `${wall(TAN, o)}${floor(y, MID)}${line(`M-40,${y} H1240`, 7)}`;
  const frame = (x, y, s = 1) => G(x, y, `${box('M-54,-44 H54 V44 H-54Z', PALE, 7)}${P('M-46,36 L-14,-10 L8,14 L24,-4 L46,36Z', `fill="${MID}"`)}${dot(26, -22, 8, TAN)}`, s);
  const sofa = (x, y, s = 1) => G(x, y, `${box('M-190,-24 V-150 C-190,-186 190,-186 190,-150 V-24Z', TAN, 7)}${line('M0,-172 V-80', 5)}${box('M-190,-86 H190 V-30 H-190Z', PALE, 6)}${box('M-224,-24 V-100 C-224,-126 -172,-126 -172,-100 V-24Z M224,-24 V-100 C224,-126 172,-126 172,-100 V-24Z', TAN, 6)}${line('M-196,-22 V0 M196,-22 V0', 14)}`, s);
  const table = (x, y, w = 200, inner = '') => G(x, y, `${line(`M${-w + 30},-110 V0 M${w - 30},-110 V0`, 18)}${inner}${box(`M${-w},-130 H${w} V-104 H${-w}Z`, PALE, 6)}`);
  const cup = (x, y, s = 1) => G(x, y, `${line('M22,-30 q22,2 0,22', 6)}${box('M-24,-40 H24 L18,0 H-18Z', L, 5)}`, s);
  const eraser = (x, y, s = 1, r = 0) => G(x, y, `${box('M-24,-13 H24 V13 H-24Z', L, 4)}${box('M-24,-13 H4 V13 H-24Z', RED, 4)}`, s, 1, r);
  const vase = (x, y, s = 1) => G(x, y, `${line('M0,-40 C-4,-80 -20,-90 -26,-104 M0,-40 V-112 M0,-40 C6,-76 20,-86 28,-100', 5)}${[[-28, -110], [0, -120], [30, -106]].map(([a, b]) => dot(a, b, 13, PALE, 4)).join('')}${box('M-16,0 C-34,-16 -24,-40 -12,-46 H12 C24,-40 34,-16 16,0Z', MID, 5)}`, s);
  // 등잔: 받침 바닥이 원점, 불꽃은 y -250쯤
  const lamp = (s = 1) => `<g transform="scale(${s})">${box('M-70,0 C-60,-26 60,-26 70,0Z', MID, 6)}${line('M0,-18 V-176', 17)}${line('M0,-18 V-176', 7, TAN)}${box('M-56,-176 H56 V-162 H-56Z', MID, 5)}${box('M-44,-204 C-40,-170 40,-170 44,-204 L62,-212 L44,-214 H-44Z', PALE, 5)}${A(P('M44,-214 C22,-244 48,-264 50,-292 C72,-262 74,-236 58,-214Z', ink(RED, 4)), { s: [1, 1.08], o: [52, -214] })}</g>`;
  // 등잔 켠 옛 방: 빛은 둥글게 퍼지고 받침 밑은 그림자
  const lampRoom = (inner = '') => `${P('M-40,-20 H1240 V715 H-40Z', `fill="${MID}"`)}${dim(dot(650, 230, 420, TAN), 0.6)}${dim(dot(650, 230, 300, PALE), 0.75)}${dim(dot(650, 230, 180, L), 0.9)}${P('M-40,560 H1240 V715 H-40Z', `fill="${TAN}"`)}${line('M-40,560 H1240', 6)}<ellipse cx="600" cy="588" rx="230" ry="52" fill="${K}"/>${inner}${G(600, 584, lamp(1.2))}`;
  const wander = (d) => line(d, 8, RED, 'stroke-dasharray="4 20"');
  return [
    // 할아버지 댁에 놀러 옴 → 동화책 읽어 줄까?
    SC([0, 1], [0, 1], 'day', [0.45, 0.3],
      () => `${glow(600, 250, 260)}${box('M620,590 V300 H1130 V590Z', PALE, 8)}${box('M570,310 L730,170 H1020 L1180,310Z', MID, 8)}${box('M930,360 H1070 V480 H930Z', L, 7)}${line('M1000,360 V480 M930,420 H1070', 4)}${box('M700,590 V390 H820 V590Z', K, 6)}${floor(590)}${[[540, 1], [1160, 0.9]].map(([x, s]) => G(x, 590, box('M-50,0 C-70,-60 -30,-90 0,-86 C40,-90 70,-60 50,0Z', TAN, 5), s)).join('')}${gp(760, 596, 0.86, { mood: 'laugh', arm: [54, -30], arm2: [-54, 40] })}${jo(330, 630, 1.45, { walk: true, mood: 'laugh', arm: [50, -40], over2: 1, foot: K })}${G(306, 548, line('M-14,-22 L-30,-10', 1))}`,
      () => `${room()}${frame(150, 200, 1.3)}${sofa(600, 640, 1.5)}${gp(740, 716, 1.75, { n: 1, sit: true, mood: 'talk', arm2: [-68, 30], look: [-1, 0.5] })}${jo(430, 690, 1.75, { sit: true, mood: 'smile', look: [1, -1] })}`),
    // 이 책 읽어 주세요! → 내 안경이 어디 갔지?
    SC([2, 3], [2, 3], 'day', [0.5, 0.35],
      () => `${glow(600, 330, 330)}${floor(640, MID)}${jo(600, 740, 2.75, { n: 1, mood: 'laugh', arm: [34, 14], arm2: [-34, 14] })}${G(600, 500, book(1.8))}${dot(516, 510, 25, L, 7)}${dot(684, 510, 25, L, 7)}`,
      () => `${glow(600, 340, 340)}${gp(600, 860, 2.7, { n: 1, mood: 'worry', arm: [46, -16], arm2: [-46, -16] })}`),
    // 주머니를 뒤적뒤적 → 탁자 위에도 없구나
    SC([4, 5], [4, 4], 'day', [0.5, 0.35],
      () => `${room(0.35)}${gp(600, 780, 2.4, { mood: 'flat', brow: 'sad', arm: [22, 66], arm2: [-22, 66], look: [0, 1], hold: G(8, 14, P('M-16,-8 H16 C22,20 10,34 0,34 C-12,34 -22,20 -16,-8Z', ink(L, 4))), hold2: G(-8, 14, P('M-16,-8 H16 C22,20 10,34 0,34 C-12,34 -22,20 -16,-8Z', ink(L, 4))) })}${[[400, 520, -20], [830, 560, 30]].map(([x, y, r]) => G(x, y, box('M-14,-10 L14,10 M-14,10 L14,-10', L, 1) + dot(0, 0, 14, TAN, 5) + line('M-14,0 L-28,-10 V10Z M14,0 L28,-10 V10Z', 5), 1, 1, r)).join('')}`,
      () => `${room()}${frame(980, 200, 1.4)}${gp(380, 700, 2, { n: 1, mood: 'worry', arm: [74, 34], arm2: [-54, 20], look: [1, 1] })}${table(820, 670, 270, cup(-150, -130, 1.3) + G(20, -138, book(0.9), 1) + vase(180, -130, 1.1))}`),
    // 제가 같이 찾아 드릴게요! → 소파 밑, 부엌 식탁 위
    SC([6, 7], [5, 6], 'day', [0.5, 0.35],
      () => `${glow(600, 330, 330)}${jo(560, 740, 2.75, { n: 1, mood: 'talk', brow: 'mad', arm: [44, -28], arm2: [-54, 34] })}${gp(1030, 770, 1.8, { mood: 'smile', look: [-1, 0] })}`,
      () => `${wall(TAN, 0.3)}${floor(600, MID)}${line('M600,-10 V700', 8)}${G(300, 590, `${line('M-190,-22 V0 M190,-22 V0', 14)}`, 1)}${sofa(300, 600, 1.05)}${G(330, 640, `${line('M0,0 C60,-60 120,-70 170,-10', 56)}${line('M0,0 C60,-60 120,-70 170,-10', 44, MID)}${line('M170,-10 L210,4', 28)}${line('M170,-10 L210,4', 17, L)}`, 1)}${G(290, 622, `${curls.map(([x, y, r]) => dot(x, y, r)).join('')}${skull(36, 38, 40, 0.46)}${mug({ my: 22, er: 5.8, mood: 'flat', look: [-1, 0] })}${[[-24, -26, 13], [-6, -33, 14], [13, -32, 14], [29, -23, 12]].map(([x, y, r]) => dot(x, y, r)).join('')}`, 0.95, 1, -64)}${G(900, 0, box('M-250,90 H230 V200 H-250Z', PALE, 6) + line('M-90,90 V200 M70,90 V200', 5) + dot(-106, 150, 5) + dot(54, 150, 5))}${jo(800, 640, 1.65, { mood: 'flat', look: [1, 0.6], arm: [54, 20] })}${table(1000, 640, 160, cup(-60, -130, 1.1) + G(60, -130, box('M-50,0 C-46,-34 46,-34 50,0Z', TAN, 5)))}`),
    // 화장실에도 신발장에도 없어요 → 안경에 발이 달렸나
    SC([8, 9], [7, 8], 'day', [0.5, 0.35],
      () => `${room(0.35)}${box('M100,640 V110 H520 V640Z', L, 9)}${G(210, 260, box('M-70,-90 H70 V90 H-70Z', PALE, 6) + line('M-40,-40 L-10,-70 M-40,0 L20,-60', 4))}${box('M150,470 H280 C276,530 240,540 236,540 V640 H194 V540 C186,540 154,530 150,470Z', L, 6)}${line('M215,470 V430 h26', 9)}${jo(430, 700, 1.95, { n: 1, mood: 'worry', arm: [56, -4] })}${G(900, 640, `${box('M-160,0 V-210 H160 V0Z', TAN, 7)}${line('M-160,-105 H160 M0,-210 V0', 6)}${[[-80, -112], [80, -112], [-80, -8], [80, -8]].map(([x, y]) => G(x, y, P('M-52,0 V-34 C-38,-40 -26,-38 -18,-26 C4,-18 46,-20 52,0Z', ink(MID, 4)))).join('')}`, 1.15)}`,
      () => `${floor(620, MID)}${gp(310, 750, 2.15, { n: 1, mood: 'laugh', brow: 'sad', eyes: 'dot', look: [1, 0], arm: [58, 10], arm2: [-58, 10] })}${think(850, 280, 215, `${line('M-180,110 H180', 8)}${A(G(20, 0, `${glasses(0, 2.3, PALE)}${line('M-40,34 L-62,70 L-40,104 M40,34 L70,60 L56,100', 11)}${line('M-40,104 h26 M56,100 h26', 14)}`, 1, 1, 8), { t: [[0, 0], [6, -8]] })}${line('M-150,-30 h44 M-164,10 h50 M-150,50 h40', 7, MID)}`, [500, 300])}`),
    // 집 안을 빙빙(위에서 본 집) → 할아버지 얼굴을 올려다봄
    SC([10, 11], [9, 9], 'day', [0.5, 0.4],
      () => `${box('M150,50 H1050 V590 H150Z', PALE, 13)}${line('M560,50 V210 M560,320 V590 M560,320 H760 M880,320 H1050 M150,300 H300 M420,300 H560', 11)}${box('M200,420 H420 V500 H200Z M200,500 H420 V540 H200Z', TAN, 5)}${dot(330, 170, 56, TAN, 5)}${dot(330, 170, 12, L, 4)}${box('M900,90 H1010 V250 H900Z', L, 5)}${box('M640,480 H820 V550 H640Z', MID, 5)}${wander('M490,540 C470,380 360,380 360,270 C440,240 480,120 600,250 C700,120 860,120 820,300 C900,420 940,520 800,430 C700,380 620,420 610,520')}${G(480, 556, back.map(([x, y, r]) => dot(x * 0.8, y * 0.8 + 30, r * 0.8, L, 5)).join('') + dot(0, 4, 30, L) + line('M-62,20 q-14,16 -4,30 M62,20 q14,16 4,30', 13, MID), 0.85)}${G(620, 460, curls.map(([x, y, r]) => dot(x * 0.8, y * 0.8 + 22, r)).join('') + dot(0, 0, 36) + line('M-20,-20 q10,-10 20,0 M4,6 q10,-10 20,0', 4, L), 0.75)}`,
      () => `${glow(660, 280, 330)}${gp(680, 930, 2.9, { spec: 'show', mood: 'flat', brow: 'sad', look: [-0.6, 1] })}${jo(230, 770, 1.7, { mood: 'wow', look: [1, -1], arm: [44, 0] })}`),
    // 안경이 머리 위에 있어요! → 아이고, 정말이네!
    SC([12, 13], [10, 11], 'day', [0.5, 0.35],
      () => `${room()}${jo(400, 730, 2.4, { n: 1, mood: 'laugh', arm: [82, -56], arm2: [-54, 6] })}${gp(850, 760, 2.05, { spec: 'show', mood: 'wow', look: [-1, 0] })}${line('M590,330 C640,250 690,220 740,206', 9, RED, 'stroke-dasharray="4 20"')}`,
      () => `${glow(600, 330, 340)}${gp(600, 860, 2.7, { n: 1, spec: 'show', mood: 'wow', mouth: 'yell', arm: [58, -96], arm2: [-58, -96], look: [0, -1] })}${rays(600, 300, 330, 4, -30, 10, 34, RED, 9)}${rays(600, 300, 330, 4, 170, 210, 34, RED, 9)}`),
    // 등잔 밑이 어둡다더니 → 등잔이 뭐예요?
    SC([14, 15], [12, 13], 'day', [0.5, 0.35],
      () => `${floor(630, MID)}${gp(600, 790, 2.45, { n: 1, spec: '', mood: 'laugh', brow: 'sad', arm: [54, 6], hold: G(10, -20, glasses(0, 1.25, L)), arm2: [-40, -30] })}`,
      () => `${glow(560, 330, 330)}${jo(560, 740, 2.8, { n: 1, mood: 'talk', arm: [22, 6], arm2: [-54, 40], hd: 8, look: [1, -1] })}`),
    // 옛날에 불을 켜던 작은 등불 → 바로 밑은 그림자 때문에 어둡지(이 이야기의 그림)
    SC([16, 17], [14, 15], 'late', [0.55, 0.35],
      () => `${wall(MID, 0.75)}${dim(dot(790, 250, 300, L), 0.5)}${dim(dot(790, 250, 190, L), 0.9)}${G(740, 600, lamp(1.75))}${floor(598)}${gp(270, 740, 1.95, { n: 1, spec: 'eye', mood: 'talk', arm: [76, -10], look: [1, 0] })}`,
      () => `${lampRoom(`${G(150, 600, box('M-60,0 V-190 H80 V0Z', TAN, 6) + line('M-60,-95 H80 M10,-190 V0', 5))}${box('M870,440 H1040 V560 H870Z', TAN, 6)}${line('M870,480 H1040', 4)}${dot(955, 520, 8)}${G(560, 606, glasses(0, 0.9, 'none').replaceAll(K, MID))}`)}${gp(1030, 690, 1.45, { n: 1, spec: 'eye', mood: 'talk', arm2: [-80, 44], look: [-1, 0.6] })}${jo(280, 690, 1.45, { mood: 'wow', look: [1, 1] })}`),
    // 아하! → 안경을 쓰고 동화책을
    SC([18, 19], [16, 16], 'dusk', [0.5, 0.35],
      () => `${glow(600, 330, 340)}${jo(600, 740, 2.85, { n: 1, mood: 'laugh', eyes: 'wide', arm: [34, 20], arm2: [-34, 20] })}${rays(600, 270, 290, 7, -160, -20, 40, RED, 10)}`,
      () => `${room()}${frame(170, 190, 1.2)}${sofa(600, 640, 1.6)}${gp(690, 720, 1.85, { sit: true, spec: 'eye', mood: 'talk', arm: [10, 58], arm2: [-60, 58], look: [-1, 1] })}${jo(480, 690, 1.8, { sit: true, mood: 'laugh', look: [1, 1], hd: 8 })}${G(606, 580, open(1.15))}${dot(536, 566, 16, L, 5)}${dot(684, 566, 16, L, 5)}`),
    // 정우가 두리번 → 내 지우개가 어디 갔지?
    SC([20, 21], [17, 17], 'dusk', [0.5, 0.35],
      () => `${room()}${sofa(850, 610, 1.2)}${table(270, 640, 190, G(-60, -138, open(0.7)) + G(80, -134, line('M-44,0 L30,-16', 9, MID) + line('M30,-16 L42,-19', 7)))}${jo(590, 700, 2.1, { mood: 'flat', brow: 'sad', look: [-1, 1], arm: [48, 54], arm2: [-50, 20] })}${line('M470,260 q-20,-20 -40,-4 M462,300 q-24,-6 -38,14 M710,260 q20,-20 40,-4 M718,300 q24,-6 38,14', 8, MID)}`,
      () => `${glow(600, 330, 330)}${jo(560, 740, 2.75, { n: 1, mood: 'worry', arm: [58, 36], hold: eraser(4, -16, 0.6, 70), arm2: [-40, -20], look: [-1, 0] })}${dim(eraser(960, 280, 2.2, -14).replaceAll(RED, L), 0.4)}`),
    // 손에 꼭 쥐고 있는 게 뭐니? → 내 지우개예요!
    SC([22, 23], [18, 19], 'dusk', [0.5, 0.35],
      () => `${room()}${gp(790, 760, 2.1, { n: 1, spec: 'eye', mood: 'laugh', arm2: [-92, 60], look: [-1, 1] })}${jo(370, 710, 2.05, { mood: 'wow', look: [1, -0.6], arm: [54, 44], hold: eraser(4, -16, 0.6, 70) })}`,
      () => `${glow(600, 330, 340)}${jo(600, 760, 3, { n: 1, mood: 'laugh', arm: [64, -20], hold: eraser(6, -20, 0.85, 80), arm2: [-20, -8] })}${rays(800, 330, 90, 6, -150, 30, 28, RED, 8)}`),
    // 마주 보고 깔깔
    SC([24], [20], 'dusk', [0.5, 0.4],
      () => `${room(0.2)}${glow(600, 330, 330)}${gp(780, 780, 2.2, { spec: 'eye', mood: 'laugh', hd: -8, arm: [30, 50], arm2: [-70, 20] })}${jo(410, 730, 2.3, { mood: 'laugh', hd: 8, arm: [30, 40], arm2: [-30, 40] })}`),
    // 등잔 밑이 어둡다 → 가까운 것을 모름 → 내 주변부터, 곁에 있는 사람도
    SC([25, 26, 27], [21, 21, 22], 'late', [0.5, 0.4],
      () => lampRoom(),
      () => `${wall(MID, 0.8)}${floor(600)}${dim(P('M700,150 L1240,600 H60Z', `fill="${L}"`), 0.35)}${G(420, 610, jo(0, 0, 1.75, { mood: 'flat', arm: [40, -30], arm2: [-44, 40], look: [-1, -1], hold: line('M0,0 L0,-6', 1) }))}${line('M200,220 C260,160 330,150 390,190', 8, L, 'stroke-dasharray="4 20"')}${G(620, 640, glasses(0, 1.4, L))}${line('M560,590 l-18,-18 M620,580 v-24 M680,590 l18,-18', 7, RED)}`,
      () => `${wall(TAN, 0.3)}${glow(600, 330, 330)}${gp(640, 800, 2.35, { spec: 'eye', mood: 'kind', arm: [50, 70], arm2: [-50, 60], look: [-1, 1] })}${jo(470, 760, 2, { mood: 'laugh', eyes: 'shut', hd: 14, arm: [60, 30], arm2: [-20, 40] })}${P('M960,250 C930,200 870,230 890,280 C910,320 950,340 960,350 C970,340 1010,320 1030,280 C1050,230 990,200 960,250Z', ink(RED, 5))}`),
  ];
};
