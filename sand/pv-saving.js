// 티끌 모아 태산(속담 이야기, 오늘날). ko·en: 단계마다 시작하는 본문 줄 번호
// 정우 — 바가지 머리, 동그란 얼굴, 가로줄 무늬 웃옷에 짧은 바지    동생 — 정수리에 새싹처럼 솟은 머리, 통통한 볼과 앞니 하나, 멜빵바지, 늘 막대 사탕
// 엄마 — 한쪽으로 땋아 내린 머리, 갸름한 얼굴에 눈물점, 긴 치마와 웃옷    방패연 — 가운데 구멍, 붉은 태극 빛 띠(이 편의 붉은 물건)    저금통 — 둥근 돼지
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
  const joHair = `${P('M-44,14 C-52,-54 -20,-54 0,-54 C20,-54 52,-54 44,14 L36,12 C38,-2 36,-8 34,-14 H-34 C-36,-8 -38,-2 -36,12Z', `fill="${K}"`)}${line('M-20,-40 q6,-6 14,-7', 4, L)}`;
  const joBeard = P('M-34,14 C-40,60 -20,104 0,116 C20,104 40,60 34,14 C22,26 14,14 0,14 C-14,14 -22,26 -34,14Z', ink(L, 5));
  const jo = put((o) => fig({ w: 25, hw: 27, leg: 42, tor: 56, c: L, c2: MID, cl: L, sleeve: 46, pants: 55, over: list(3, (i) => line(`M${-23 - i},${-84 + i * 17} H${23 + i}`, 7, MID)), hy: -32, ...o, head: `${ears(40, 6)}${skull(40, 38, 36, 0.62)}${mug({ ...o })}${o.old ? joBeard : ''}${joHair}` }), '정우', 190);
  const brHair = `${P('M-39,-8 C-42,-48 42,-48 39,-8 C26,-26 8,-30 -4,-28 C-18,-28 -32,-20 -39,-8Z', `fill="${K}"`)}${line('M0,-38 C-2,-56 -14,-62 -22,-58 M0,-38 C2,-58 14,-64 22,-60', 8)}`;
  const br = put((o) => fig({ w: 23, hw: 27, leg: 28, tor: 46, foot: TAN, c: L, c2: TAN, cl: L, sleeve: 50, over: `${P('M-14,-62 H14 V-46 H28 L30,-18 H-30 L-28,-46 H-14Z', ink(TAN, 4))}${line('M-13,-62 L-16,-72 M13,-62 L16,-72', 6)}${dot(0, -52, 4)}`, hy: -28, hs: 0.94, ...o, head: `${ears(42, 8, 8)}${P('M-40,-2 C-42,-50 42,-50 40,-2 C50,12 40,36 0,36 C-40,36 -50,12 -40,-2Z', ink(L, 5))}${mug({ ey: 4, ...o })}${['laugh'].includes(o.mood) ? P('M-4,14 h8 v7 h-8Z', `fill="${L}"`) : ''}${brHair}` }), '동생', 158);
  const moHair = [`${P('M-44,8 C-52,-56 52,-56 44,8 L30,30 H-30Z', `fill="${K}"`)}${list(4, (i) => oval(-42 + i * 2, 26 + i * 19, 14 - i * 1.6, 12, K, 3))}${line('M-52,38 h22 M-50,57 h20 M-46,76 h16', 3, L)}${line('M-46,94 h16', 7, L)}`, P('M-40,4 C-46,-56 46,-56 40,4 C34,-14 22,-28 10,-32 C-4,-14 -24,-8 -40,4Z', `fill="${K}"`)];
  const mom = put((o) => fig({ w: 28, hw: 28, leg: 78, tor: 76, c: MID, c2: TAN, cl: L, sleeve: 78, pants: 1, skirt: 50, lw: 13, aw: 14, over: `${P('M-9,-154 L-13,-74 H13 L9,-154Z', ink(L, 4))}${dot(0, -138, 3)}${dot(0, -118, 3)}${dot(0, -98, 3)}`, hy: -34, ...o, head: `${moHair[0]}${skull(36, 38, 40, 0.42)}${mug({ my: 21, ...o })}${dot(20, 13, 2.6)}${line('M-24,-2 l-6,-4 M24,-2 l6,-4', 3)}${moHair[1]}` }), '엄마', 252);
  // ── 물건 ──
  const kite = (s = 1, r = 0) => `<g transform="rotate(${r}) scale(${s})">${box('M-70,-90 C-40,-98 40,-98 70,-90 V90 H-70Z', L, 7)}${P('M-66,-88 C-40,-95 40,-95 66,-88 V-52 H-66Z', `fill="${RED}"`)}${P('M-66,52 H0 V86 H-66Z', `fill="${MID}"`)}${P('M0,52 H66 V86 H0Z', `fill="${RED}"`)}${line('M-66,-86 L66,86 M66,-86 L-66,86 M0,-94 V88 M-66,0 H66', 4)}${dot(0, 0, 27, PALE, 6)}</g>`;
  const pig = (s = 1, full = 0) => `<g transform="scale(${s})">${line('M-34,-6 V-18 M34,-6 V-18 M-16,-4 V-18 M18,-4 V-18', 16)}${oval(0, -52, 68, 45, PALE, 6)}${full ? `<ellipse cx="0" cy="-52" rx="58" ry="36" fill="${TAN}"/>` : ''}${box('M30,-88 L40,-112 L56,-84Z', PALE, 5)}${oval(68, -50, 14, 17, L, 5)}${dot(64, -52, 3)}${dot(73, -52, 3)}${dot(42, -64, 5)}${line('M-68,-56 q-20,-4 -14,-20 q10,-6 8,8', 5)}${line('M-18,-93 H18', 9)}</g>`;
  const coin = (x, y, r = 22, c = TAN) => dot(x, y, r, c, 5) + `<circle cx="${x}" cy="${y}" r="${r * 0.62}" fill="none" stroke="${K}" stroke-width="3"/>` + line(`M${x},${y - r * 0.32} V${y + r * 0.32}`, 4);
  const flat = (x, y, w = 40) => box(`M${x - w},${y} v-13 h${w * 2} v13Z`, TAN, 4) + line(`M${x - w + 14},${y - 9} v5 M${x},${y - 9} v5 M${x + w - 14},${y - 9} v5`, 3);
  const lolly = `${line('M0,4 V-44', 6)}${dot(0, -54, 20, RED, 5)}${line('M-9,-56 q8,-12 16,-2 q-4,10 -10,6', 4, L)}`;
  const heap = (x, y, w, h, r = 19) => { let s = `${P(`M${x - w},${y} C${x - w * 0.5},${y - h * 0.5} ${x - w * 0.25},${y - h} ${x},${y - h} C${x + w * 0.25},${y - h} ${x + w * 0.5},${y - h * 0.5} ${x + w},${y}Z`, `fill="${MID}"`)}`; const n = Math.round(h / r); for (let j = 0; j < n; j++) { const t = j / n, hw = w * (1 - t) * (1 - 0.35 * t), m = Math.max(1, Math.round(hw / (r * 1.05))); for (let i = 0; i < m; i++) s += coin(x - hw + ((i + 0.5) * 2 * hw) / m + (j % 2 ? 5 : -4), y - r * 0.7 - j * r * 0.98, r, (i + j) % 3 ? TAN : L); } return s; };
  // 문방구: 줄무늬 차양, 연이 걸린 큰 창, 공책과 팽이
  const store = (inner = '') => `${box('M330,110 V600 H1130 V110Z', TAN, 8)}${box('M390,210 H850 V520 H390Z', L, 9)}${G(620, 350, kite(1.15))}${line('M620,214 V246', 5)}${G(450, 510, box('M-30,0 V-70 H20 V0Z M-14,0 V-84 H36 V0Z', MID, 4) + line('M-4,-66 h28 M-4,-50 h28', 3, L))}${G(790, 506, box('M-34,-44 H34 L4,0 H-4Z', MID, 5) + line('M0,-44 V-62', 7))}${box('M910,250 H1070 V600 H910Z', MID, 8)}${box('M936,280 H1044 V420 H936Z', L, 5)}${dot(1050, 450, 8, L, 3)}${list(11, (i) => box(`M${290 + i * 80},84 H${370 + i * 80} V170 q-40,38 -80,0Z`, i % 2 ? L : MID, 5))}${inner}`;
  const room = (win = true) => `${wall(TAN, 0.35)}${floor(600, MID)}${line('M-40,600 H1240', 7)}${win ? `${box('M880,110 H1100 V330 H880Z', L, 8)}${line('M990,110 V330 M880,220 H1100', 5)}` : ''}`;
  const cloud = (x, y, s = 1, o = 0.8) => dim(G(x, y, P('M-80,20 C-110,16 -104,-20 -70,-20 C-60,-56 -6,-60 8,-30 C34,-54 76,-36 70,-8 C100,-6 100,20 76,20Z', ink(L, 5)), s), o);
  const tree = (x, y, s, green) => G(x, y, `${line('M0,0 C-6,-60 6,-100 0,-150 M0,-90 L-46,-150 M0,-110 L48,-164', 20)}${green ? [[-60, -170, 54], [0, -220, 64], [62, -176, 54], [0, -160, 50]].map(([a, b, r]) => dot(a, b, r, MID, 5)).join('') + list(9, (i) => line(`M${-80 + (i % 5) * 38},${-150 - ((i * 47) % 90)} q8,-12 18,-6`, 5, L)) : [[-60, -170], [-20, -220], [30, -226], [66, -180], [10, -170], [-34, -160]].map(([a, b]) => dot(a, b, 30, L, 5)).join('')}`, s);
  const field = (y = 590) => P(`M-40,${y} C240,${y - 34} 520,${y + 10} 760,${y - 10} C960,${y - 26} 1100,${y} 1240,${y - 16} V715 H-40Z`, `fill="${K}"`);
  return [
    // 문방구 앞에서 멈춤 → 창문의 커다란 방패연
    SC([0, 1], [0, 0], 'day', [0.5, 0.3],
      () => `${store()}${floor(600)}${jo(200, 632, 1.45, { mood: 'wow', look: [1, -0.6], arm: [30, 44] })}`,
      () => `${wall(TAN, 0.8)}${box('M120,40 H1080 V560 H120Z', L, 14)}${line('M700,42 V130', 6)}${G(700, 300, kite(2.05))}${box('M80,560 H1120 V600 H80Z', MID, 8)}${jo(290, 690, 2.5, { mood: 'wow', look: [1, -1], arm: [54, 14], arm2: [-50, 14] })}`),
    // 저 연 갖고 싶어요 → 용돈을 조금씩 모아 보면?
    SC([2, 3], [1, 2], 'day', [0.5, 0.35],
      () => `${floor(620, MID)}${jo(330, 720, 2.55, { n: 1, mood: 'talk', look: [1, -1], arm: [56, -30], arm2: [-50, 20] })}${think(850, 270, 215, `${cloud(-90, 60, 0.7)}${cloud(100, -110, 0.6)}${G(20, -40, kite(0.85, 14))}${line('M34,40 C60,110 -10,130 -40,200', 4)}`, [470, 330])}`,
      () => `${floor(620, MID)}${mom(780, 720, 2.05, { n: 1, mood: 'talk', look: [-1, 0.5], arm: [44, 60], arm2: [-60, 30], hold2: coin(-6, -26, 17) })}${jo(330, 720, 2, { mood: 'flat', look: [1, -0.6] })}`),
    // 하루에 동전 하나뿐인걸요 → 작은 동전도 차곡차곡
    SC([4, 5], [3, 4], 'day', [0.5, 0.35],
      () => `${glow(600, 320, 320)}${jo(600, 800, 3.2, { n: 1, mood: 'worry', look: [1, 0.6], arm: [66, 0], hold: coin(4, -24, 13), arm2: [-46, 40] })}`,
      () => `${floor(620, MID)}${mom(280, 740, 2.1, { n: 1, mood: 'talk', arm: [66, 14], look: [1, 0] })}${think(840, 290, 235, [1, 2, 4, 6, 9].map((n, i) => list(n, (j) => flat(-150 + i * 76, 110 - j * 17, 30))).join('') + line('M-190,114 H200', 7), [440, 300])}`),
    // 빈 저금통을 줌 → 날마다 하나씩 → 짤랑! 짤랑!
    SC([6, 7, 8], [5, 6, 6], 'day', [0.5, 0.4],
      () => `${room()}${mom(420, 640, 1.75, { mood: 'kind', arm: [66, 58], arm2: [-40, 66], hold: G(26, 26, pig(0.62)) })}${jo(720, 640, 1.75, { mood: 'laugh', arm2: [-54, 14], arm: [52, 0] })}`,
      () => `${glow(600, 300, 330)}${floor(570, MID)}${G(600, 570, pig(3.1))}${coin(600, 160, 46)}${G(600, 160, `${line('M160,-190 L60,-60', 62)}${line('M160,-190 L60,-60', 50, L)}${line('M176,-210 L140,-164', 76, K)}${line('M176,-210 L144,-168', 62, L)}${line('M172,-220 L166,-190', 60, MID)}${dot(46, -28, 21, L, 6)}${dot(-50, -8, 19, L, 6)}${line('M-50,-8 C-70,-50 -20,-90 60,-96', 44)}${line('M-50,-8 C-70,-50 -20,-90 60,-96', 32, L)}${line('M62,-94 L120,-130', 46, L)}`)}`,
      () => `${line('M600,60 V520', 6, MID, 'stroke-dasharray="4 18"')}${floor(560, MID)}${[[300, 1], [900, 2]].map(([x, n]) => `${G(x, 562, pig(1.9))}${coin(x, 260, 30)}${rays(x, 370, 26, 5, -160, -20, 40, RED, 8)}${list(n, (i) => dot(x - (n - 1) * 26 + i * 52, 110, 17, L, 6) + rays(x - (n - 1) * 26 + i * 52, 110, 24, 8, 0, 315, 8, K, 4))}`).join('')}`),
    // 딸기 사탕 샀지롱 → 참을래 → 백 년은 걸리겠다!
    SC([9, 10, 11], [7, 8, 9], 'day', [0.5, 0.35],
      () => `${room(false)}${br(740, 740, 2.7, { n: 1, mood: 'laugh', arm: [54, -34], hold: lolly, arm2: [-50, 18] })}${jo(290, 720, 1.95, { mood: 'flat', look: [1, 0], arm: [10, 44], arm2: [-10, 46], hold: G(-10, 24, pig(0.5)) })}`,
      () => `${glow(600, 320, 320)}${jo(600, 800, 3, { n: 1, mood: 'tight', eyes: 'dot', mouth: 'open', brow: 'mad', arm: [24, 46], arm2: [-26, 48], hold: G(-24, 26, pig(0.72)) })}${G(1040, 350, dim(lolly, 0.35), 2)}`,
      () => `${floor(620, MID)}${br(310, 730, 2.6, { n: 1, mood: 'laugh', arm: [46, -10], arm2: [-50, 34], hold2: lolly })}${think(850, 280, 225, `${jo(0, 196, 1.75, { old: true, mood: 'sleep', brow: 'sad', arm: [16, 48], arm2: [-16, 48], hold: G(-16, 30, pig(0.5)) })}`, [450, 320])}`),
    // 입술을 꼭 깨묾 → 비 오는 날, 바람 부는 날 → 꽃이 지고 초록빛
    SC([12, 13, 14], [10, 10, 11], 'day', [0.5, 0.4],
      () => `${glow(600, 330, 340)}${jo(600, 900, 3.7, { mood: 'tight', eyes: 'dot', mouth: 'pout', arm: [40, 40], arm2: [-40, 40] })}`,
      () => `${wall(TAN, 0.4)}${floor(560, MID)}${[[80, 0], [640, 1]].map(([x, w]) => `${box(`M${x},70 H${x + 480} V390 H${x}Z`, L, 11)}${w ? `${line(`M${x + 20},150 C${x + 160},90 ${x + 260},210 ${x + 430},140 q30,-20 10,-40 q-24,-6 -20,16 M${x + 30},230 C${x + 180},180 ${x + 260},290 ${x + 380},220`, 8, MID)}${[[90, 290, 20], [230, 330, 70], [340, 300, -30], [410, 340, 40]].map(([a, b, r]) => G(x + a, b, P('M-20,0 Q0,-16 20,0 Q0,16 -20,0Z', `fill="${K}"`), 1.1, 1, r)).join('')}` : `${P(`M${x + 6},76 H${x + 474} V120 q-40,40 -80,10 q-50,44 -100,6 q-50,40 -100,2 q-50,44 -100,4 q-40,30 -88,-10Z`, `fill="${MID}"`)}${list(22, (i) => line(`M${x + 36 + (i % 11) * 41},${190 + Math.floor(i / 11) * 90 + (i % 3) * 14} l-12,40`, 7))}`}${line(`M${x + 240},70 V390`, 7)}${jo(x + 150, 640, 1.35, { mood: 'smile', look: [1, 0.6], arm: [54, -34], hold: coin(4, -14, 11) })}${G(x + 330, 600, pig(1.15))}`).join('')}`,
      () => `${glow(600, 300, 280)}${tree(320, 594, 1.35, false)}${tree(860, 594, 1.6, true)}${field(594)}${[[180, 470], [240, 540], [400, 500], [440, 560], [330, 610], [230, 620], [470, 620]].map(([x, y], i) => G(x, y, P('M-13,0 Q0,-12 13,0 Q0,12 -13,0Z', ink(L, 3)), 1, 1, i * 40)).join('')}${P('M560,330 h70 v-22 l44,36 l-44,36 v-22 h-70Z', `fill="${MID}"`)}`),
    // 저금통이 묵직해졌어요 → 함께 세어 볼까?
    SC([15, 16], [12, 12], 'day', [0.5, 0.35],
      () => `${room(false)}${jo(600, 700, 2.7, { n: 1, mood: 'wow', mouth: 'laugh', arm: [30, 58], arm2: [-30, 58], hold: G(-30, 22, pig(1.05, 1)) })}${line('M390,560 q-30,20 0,44 M810,560 q30,20 0,44', 9)}`,
      () => `${room()}${jo(400, 640, 1.8, { n: 1, mood: 'laugh', arm: [22, 50], arm2: [-22, 50], hold: G(-22, 20, pig(0.8, 1)), look: [1, -1] })}${mom(720, 640, 1.8, { n: 1, mood: 'talk', look: [-1, 0.4], arm2: [-66, 24], arm: [40, 60] })}`),
    // 와르르! 작은 산처럼 → 하나, 둘, 셋, 넷
    SC([17, 18], [13, 14], 'day', [0.5, 0.35],
      () => `${room(false)}${heap(600, 620, 400, 280, 24)}${G(600, 190, pig(1.7), 1, 1, 180)}${[[540, 250], [650, 262], [590, 300], [510, 320], [700, 316]].map(([x, y]) => coin(x, y, 22)).join('')}${rays(600, 330, 230, 6, -170, -10, 44, RED, 9)}`,
      () => `${room(false)}${jo(540, 700, 2.5, { n: 1, mood: 'laugh', look: [1, 0.6], arm: [66, 2], hold: coin(4, -24, 13), arm2: [-50, 10] })}${box('M-40,560 H1240 V715 H-40Z', PALE, 7)}${[1, 2, 3, 4].map((n, i) => list(n * 2, (j) => flat(760 + i * 104, 610 - j * 16, 40))).join('')}${heap(230, 620, 180, 130, 19)}`),
    // 방패연을 삼 → 하늘 높이 훨훨
    SC([19, 20], [15, 15], 'day', [0.5, 0.35],
      () => `${G(330, 40, store(), 0.92)}${P('M722,232 h420 v276 h-420Z', `fill="${L}"`)}${G(890, 470, box('M-34,-44 H34 L4,0 H-4Z', MID, 5) + line('M0,-44 V-62', 7), 0.95)}${floor(592)}${jo(400, 640, 2, { walk: true, mood: 'laugh', arm: [46, -62], arm2: [-46, -62], hold: G(-46, -76, kite(0.8, -4)) })}${line('M170,430 h90 M150,490 h110', 8, MID)}`,
      () => `${glow(820, 200, 220)}${cloud(240, 170, 1.2)}${cloud(1040, 330, 0.9)}${cloud(560, 330, 0.7, 0.5)}${G(820, 190, kite(1.15, 12))}${line('M842,290 C860,430 560,400 330,552', 4)}${dim(P('M-40,560 C160,470 360,520 560,540 C800,490 1000,520 1240,480 V715 H-40Z', `fill="${MID}"`), 0.5)}${field(610)}${jo(300, 628, 0.62, { mood: 'laugh', arm: [40, -50], arm2: [30, -30] })}`),
    // 형 최고! → 같이 날리자 → 나도 동전을 모을래!
    SC([21, 22, 23], [16, 17, 18], 'day', [0.5, 0.35],
      () => `${G(1010, 170, kite(0.8, 14))}${line('M1016,240 C1000,360 940,400 862,424', 4)}${cloud(640, 130, 0.8)}${field(610)}${br(420, 664, 2.3, { n: 1, mood: 'laugh', eyes: 'wide', arm: [52, -50], arm2: [-52, -50] })}${jo(780, 690, 2.05, { mood: 'laugh', foot: TAN, look: [-1, 0], arm: [44, -24], arm2: [-44, 40] })}`,
      () => `${glow(600, 330, 330)}${G(960, 130, kite(0.62, 14))}${line('M962,180 C940,300 800,360 664,420', 5)}${jo(480, 740, 2.6, { n: 1, mood: 'talk', look: [1, 0], arm: [58, 28] })}${br(800, 740, 2.35, { mood: 'laugh', look: [-1, -0.4], arm2: [-60, 6], arm: [10, -2] })}${G(646, 424, `${box('M-34,-20 H34 V20 H-34Z', TAN, 5)}${line('M-20,-20 V20 M-6,-20 V20 M8,-20 V20 M22,-20 V20', 3.4)}${line('M-54,0 H-34 M34,0 H54', 12)}`)}`,
      () => `${glow(600, 330, 330)}${br(600, 790, 3.2, { n: 1, mood: 'laugh', arm: [54, -40], hold: coin(4, -20, 14, L), arm2: [-50, 20] })}${G(240, 560, dim(lolly, 0.4), 1.8, 1, -70)}`),
    // 티끌 모아 태산이라더니 → 티끌과 태산 → 모이면 커짐 → 오늘의 작은 노력
    SC([24, 25, 26, 27], [19, 20, 20, 21], 'dusk', [0.5, 0.4],
      () => `${G(1000, 130, kite(0.62, 14))}${line('M1002,180 C1000,330 940,420 870,470', 4)}${field(610)}${mom(560, 650, 2, { n: 1, mood: 'laugh', arm: [58, 60], arm2: [-58, 60] })}${jo(780, 650, 1.7, { mood: 'laugh', arm: [44, -10] })}${br(350, 650, 1.75, { mood: 'laugh', arm2: [-46, -40] })}`,
      () => `${glow(800, 260, 300)}${P('M330,610 L560,330 L640,390 L800,130 L950,340 L1010,300 L1240,610Z', ink(MID, 7))}${P('M800,130 L856,208 L826,232 L798,206 L770,238 L742,226Z', ink(L, 5))}${field(610)}${dot(180, 560, 7)}${rays(180, 560, 24, 8, 0, 315, 14, RED, 5)}`,
      () => `${glow(620, 250, 300)}${list(12, (j) => list(24 - j * 2, (i) => dot(620 - (23 - j * 2) * 19 + i * 38 + (j % 2) * 6, 594 - j * 35, 11 + ((i * 7 + j * 3) % 5), (i + j) % 3 ? MID : K)))}${field(610)}${[[200, 130], [170, 230], [250, 200], [300, 320], [150, 340]].map(([x, y]) => dot(x, y, 9, MID)).join('')}${line('M330,240 C400,220 440,250 470,290', 6, MID, 'stroke-dasharray="3 16"')}`,
      () => `${glow(930, 170, 170)}${[1, 3, 5, 7, 9, 11].map((n, i) => list(n, (j) => box(`M${180 + i * 130},${612 - j * 32} v-30 h126 v30Z`, TAN, 5) + line(`M${204 + i * 130},${602 - j * 32} v-12 M${243 + i * 130},${602 - j * 32} v-12 M${282 + i * 130},${602 - j * 32} v-12`, 4))).join('')}${floor(612)}${jo(632, 392, 1.15, { walk: true, mood: 'laugh', arm: [48, -20], look: [1, -1] })}${G(910, 150, kite(0.55, 10))}`),
  ];
};
