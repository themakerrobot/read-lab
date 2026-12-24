// 수박 겉 핥기(속담 이야기, 한여름 숲가의 밭). ko·en: 단계마다 시작하는 본문 줄 번호
// 여우 — 껑충하고 홀쭉한 아는 체 박사, 길쭉한 주둥이, 붉은 나비넥타이, 나뭇잎 부채, 반쯤 감은 눈    곰 — 두루뭉술한 배, 이마에 곱슬 털 뭉치, 입에 문 풀줄기, 어수룩한 웃음
// 고슴도치 — 주먹만 한 꼬마, 부채처럼 선 가시에 꽂힌 들꽃, 반짝이는 큰 눈    수박 — 화면에서 가장 둥글고 큼. 겉은 구불구불한 줄무늬, 속은 이 편에서 가장 붉은 것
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
  // 놓기: 이름표는 정수리 위. tall 은 크기 1일 때 키
  const put = (make, name, tall) => (x, y, s = 1, o = {}, f = 1) => `${G(x, y, make(o), s, f)}${o.n ? N(name, x, Math.max(56, Math.round(y - s * (tall - (o.sit === 'floor' ? 34 : o.sit ? 20 : 0))) - 12)) : ''}`;
  const cap = (d, c = K) => P(d, `fill="${c}"`);
  const far = (y = 480, o = 0.35) => dim(P(`M-40,${y} C100,${y - 120} 240,${y - 60} 360,${y - 110} C520,${y - 190} 660,${y - 60} 800,${y - 90} C940,${y - 160} 1100,${y - 80} 1240,${y - 120} V715 H-40Z`, `fill="${MID}"`), o);
  // ── 인물 ──
  const BR = '#8d6636', FX = '#b98a4c';
  const foHead = (o) => `${[-1, 1].map((q) => `${box(`M${q * 40},-10 L${q * 48},-74 L${q * 2},-36Z`, FX)}${cap(`M${q * 44},-52 L${q * 48},-74 L${q * 30},-60Z`, K)}${cap(`M${q * 36},-28 L${q * 40},-50 L${q * 18},-38Z`, L)}`).join('')}${box('M-38,-20 C-28,-46 28,-46 38,-20 L56,6 L44,8 L48,20 L34,18 C24,30 16,48 0,50 C-16,48 -24,30 -34,18 L-48,20 L-44,8 L-56,6Z', FX)}${cap('M-50,6 C-30,0 -14,6 -7,20 L0,24 L7,20 C14,6 30,0 50,6 L41,7 L43,17 L32,15 C22,28 14,45 0,47 C-14,45 -22,28 -32,15 L-43,17 L-41,7Z', L)}${o.hot ? dot(-24, 10, 8, RED) + dot(24, 10, 8, RED) : ''}${mug({ e: 18, ey: -8, my: 33, ms: 0.8, ...o })}${oval(0, 21, 8, 6, K, 0.1)}${o.red ? oval(-19, 26, 7, 6, RED, 0.1) + oval(19, 26, 7, 6, RED, 0.1) + dot(0, 47, 5, RED) : ''}${o.lick ? box(`M-7,40 C-9,${54 + o.lick} 9,${54 + o.lick} 7,40Z`, RED, 3.4) : ''}`;
  const foTail = A(`${line('M0,6 C50,24 92,-6 90,-56', 40)}${line('M0,6 C50,24 92,-6 90,-56', 30, FX)}${line('M89,-60 C90,-74 84,-84 76,-92', 30)}${line('M89,-62 C90,-74 84,-82 78,-88', 20, L)}`, { r: [-4, 6], o: [0, 0] });
  const bow = box('M0,0 L-22,-12 V12Z M0,0 L22,-12 V12Z', RED, 3.6) + dot(0, 0, 5, RED, 3);
  const fox = put((o) => fig({ w: 20, hw: 23, leg: 58, tor: 68, c: FX, cl: FX, hand: K, c2: K, sleeve: 56, pants: 0, foot: K, aw: 12, lw: 12, hy: -44, belly: oval(0, -84, 11, 26, L, 0.1), top: G(0, -122, bow), tail: foTail, ...o, head: foHead(o) }), '여우', 256);
  const beHead = (o) => `${dot(-38, -34, 18, BR, 5)}${dot(38, -34, 18, BR, 5)}${dot(-38, -33, 8, PALE)}${dot(38, -33, 8, PALE)}${skull(50, 38, 42, 0.8, BR)}${box('M-24,-42 C-34,-56 -24,-64 -16,-60 C-18,-76 0,-78 4,-68 C14,-76 26,-66 20,-56 C30,-54 28,-44 22,-40 Q0,-50 -24,-42Z', BR, 5)}${oval(0, 18, 27, 20, L, 3.6)}${o.red ? oval(0, 26, 24, 13, RED, 0.1) : ''}${mug({ e: 22, ey: -6, my: 27, ms: 0.86, ...o })}${oval(0, 7, 11, 8, K, 0.1)}${o.stem === false ? '' : line('M12,28 L44,38 M40,37 l10,-10 M42,38 l12,4', 4.6)}`;
  const bear = put((o) => fig({ egg: true, w: 38, hw: 54, leg: 34, tor: 86, c: BR, cl: BR, hand: BR, sleeve: 0, pants: 0, foot: BR, aw: 23, lw: 26, hy: -32, belly: oval(0, -62, 34, 36, PALE, 0.1), ...o, head: beHead(o) }), '곰', 208);
  const flw = (x, y, s = 1, c = L) => G(x, y, [0, 72, 144, 216, 288].map((a) => G(0, 0, oval(0, -9, 6, 8, c, 2.8), 1, 1, a)).join('') + dot(0, 0, 5, RED), s);
  const quill = (n, r1, r2, a0, a1) => { let d = ''; for (let i = 0; i <= n * 2; i++) { const a = ((a0 + ((a1 - a0) * i) / (n * 2)) * Math.PI) / 180, r = i % 2 ? r2 : r1; d += `${i ? 'L' : 'M'}${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)} `; } return box(d + 'Z', K, 3); };
  const hoHead = (o) => `${G(0, -4, quill(12, 46, 66, -205, 25))}${line('M-34,-34 l-10,-10 M-14,-44 l-4,-13 M10,-45 l3,-13 M32,-36 l9,-10', 4, L)}${skull(38, 32, 36, 0.62, PALE)}${dot(-30, -22, 9, PALE, 4)}${dot(30, -22, 9, PALE, 4)}${o.red ? oval(0, 24, 22, 11, RED, 0.1) : ''}${mug({ e: 16, er: 7.4, ey: -1, my: 23, bw: 3.6, ...o })}${dot(0, 11, 6.4)}${flw(40, -48, 1.05)}`;
  const hog = put((o) => fig({ egg: true, w: 21, hw: 26, leg: 16, tor: 36, c: PALE, cl: PALE, hand: PALE, sleeve: 0, pants: 0, foot: PALE, aw: 11, lw: 12, hy: -28, belly: oval(0, -32, 13, 16, L, 0.1), under: G(0, -36, quill(8, 34, 50, -200, 20)), ...o, head: hoHead(o) }), '고슴도치', 146);
  // ── 물건·곳 ──
  // 수박 겉: 줄무늬가 구불구불
  const melon = (x, y, r, { vine = true, rot = 0 } = {}) => G(x, y, `${dot(0, 0, 100, TAN, 6)}${[-0.74, -0.38, 0, 0.38, 0.74].map((a) => { const p = list(9, (i) => { const t = -0.95 + i * 0.2375; return `${(a * 100 * Math.sqrt(1 - t * t) + (i % 2 ? 7 : -7) * (1 - t * t)).toFixed(1)},${(t * 98).toFixed(1)};`; }).split(';').filter(Boolean).map((v) => v.split(',').map(Number)); return line(`M${p[0]} ${p.slice(1).map((v, i) => `Q${p[i]} ${((v[0] + p[i][0]) / 2).toFixed(1)},${((v[1] + p[i][1]) / 2).toFixed(1)}`).join(' ')} L${p[8]}`, 13); }).join('')}${line('M-60,-52 Q-44,-70 -26,-76', 6, L)}${vine ? line('M0,-98 q-4,-22 16,-28 q22,-2 16,14 q-8,10 -16,0', 7) : ''}`, r / 100, 1, rot);
  const seeds = (l) => l.map(([x, y, a]) => G(x, y, P('M0,-9 C8,0 7,9 0,9 C-7,9 -8,0 0,-9Z', `fill="${K}"`), 1, 1, a)).join('');
  // 반 가른 수박: 자른 면
  const half = (x, y, r, rot = 0) => G(x, y, `${dot(0, 0, 100, TAN, 6)}${dot(0, 0, 88, L, 0)}${dot(0, 0, 78, RED, 0)}${seeds(list(12, (i) => `${i},`).split(',').filter(Boolean).map((i) => { const a = i * 30 * Math.PI / 180, q = i % 2 ? 58 : 36; return [q * Math.cos(a), q * Math.sin(a), i * 30 + 90]; }))}${line('M-50,-52 Q-36,-64 -18,-70', 5, L)}`, r / 100, 1, rot);
  const slice = (x, y, s = 1, rot = 0, bite = false) => G(x, y, `${box('M-70,-8 C-60,66 60,66 70,-8Z', TAN, 5)}${cap('M-60,-6 C-50,52 50,52 60,-6Z', L)}${bite ? cap('M-52,-8 L-24,-8 Q-20,10 -4,4 Q4,18 18,8 Q30,8 28,-8 L52,-8 C44,42 -44,42 -52,-8Z', RED) : cap('M-52,-9 C-44,42 44,42 52,-9Z', RED)}${seeds([[-26, 10, 20], [0, 22, 0], [26, 10, -20]])}`, s, 1, rot);
  const leafM = (x, y, s = 1, r = 0) => G(x, y, box('M0,20 C-10,10 -34,14 -40,-2 C-30,-6 -34,-18 -26,-26 C-14,-22 -8,-34 0,-44 C8,-34 14,-22 26,-26 C34,-18 30,-6 40,-2 C34,14 10,10 0,20Z', MID, 4.4) + line('M0,16 V-30 M0,2 L-22,-8 M0,2 L22,-8', 3, L), s, 1, r);
  const field = (y = 590, c = TAN) => cap(`M-40,${y} H1240 V715 H-40Z`, c) + line(`M-40,${y} H1240`, 6);
  const tree = (x, y, s = 1, c = MID) => G(x, y, `${line('M0,0 V-150', 22)}${box('M-80,-130 C-120,-170 -86,-220 -48,-212 C-36,-256 36,-256 50,-212 C90,-218 118,-168 80,-130 C50,-108 -50,-108 -80,-130Z', c, 6)}`, s);
  const sun = (x, y, r) => dot(x, y, r, L, 7) + A(rays(x, y, r + 18, 12, 0, 330, 30, K, 8), { r: [0, 14], o: [x, y] });
  const fan = G(0, -4, leafM(0, -26, 1));
  const lines3 = (x, y, q = 1) => line(`M${x},${y - 30} q${q * 18},30 0,60 M${x + q * 30},${y - 50} q${q * 28},50 0,100`, 9, MID);
  return [
    // 밭 한가운데 동글동글한 것 → 구불구불 까만 줄무늬 → 공인가, 돌멩이인가?
    SC([0, 1, 2], [0, 1, 2], 'day', [0.5, 0.35],
      () => `${sun(170, 130, 52)}${far(350, 0.45)}${tree(1010, 370, 0.7)}${tree(1120, 380, 0.9)}${tree(60, 380, 0.7)}${field(370)}${line('M600,374 L100,715 M600,374 L420,715 M600,374 L780,715 M600,374 L1100,715', 5, MID)}${[[250, 470], [420, 440], [820, 450], [980, 500], [330, 600], [900, 620], [160, 620], [1060, 610]].map(([x, y], i) => leafM(x, y, 0.7 + (y - 440) * 0.002, i * 25)).join('')}${line('M610,470 C700,480 760,440 820,450', 6)}${melon(600, 500, 58)}`,
      () => `${field(610)}${leafM(150, 590, 2.2, -20)}${leafM(1060, 580, 2.4, 24)}${line('M760,180 C900,120 1000,300 1050,520', 11)}${melon(600, 360, 290, { rot: 8 })}`,
      () => `${field(630)}${bear(360, 740, 2.1, { n: 1, mood: 'wow', mouth: 'open', stem: false, look: [1, 0], arm: [30, -20] })}${think(850, 260, 200, `${dot(-84, 10, 66, L, 6)}${line('M-150,10 Q-84,-36 -18,10 M-84,-56 Q-50,10 -84,76', 5, RED)}${G(92, 20, box('M-68,46 C-80,-10 -40,-50 6,-48 C56,-46 84,10 66,46Z', MID, 6) + line('M-30,0 l26,16 M20,-20 l20,20', 5))}`, [510, 330])}${melon(1040, 600, 70)}`),
    // 나는 뭐든지 잘 알아 → 무슨 맛인데? → 이름만 들었지 먹어 본 적은
    SC([3, 4, 5], [3, 4, 5], 'day', [0.5, 0.35],
      () => `${field(640)}${fox(520, 860, 2.5, { n: 1, mood: 'talk', eyes: 'half', brow: 'up', arm: [58, 10], hold: fan, arm2: [-24, 40], hd: -5 })}${melon(960, 560, 110)}`,
      () => `${field(640)}${bear(560, 760, 2.5, { n: 1, mood: 'laugh', eyes: 'wide', stem: false, arm: [28, -10], arm2: [-28, -10] })}${line('M690,390 q8,14 0,22 q-10,-8 0,-22', 5)}${melon(980, 570, 100)}`,
      () => `${glow(600, 340, 330)}${fox(440, 860, 2.45, { mood: 'flat', look: [1, 0.4], brow: 'sad', arm: [24, -50], arm2: [-24, 40] })}${line('M560,190 C552,204 552,220 562,222 C572,220 570,204 560,190Z', 5)}${think(890, 270, 190, `${G(0, 6, `<g opacity=".8">${line('M-90,0 a90,90 0 1 1 180,0 a90,90 0 1 1 -180,0', 6, MID, 'stroke-dasharray="4 16"')}</g>`)}${line('M-24,-28 C-24,-74 48,-68 38,-20 C30,8 4,6 4,34', 15)}${dot(4, 64, 11)}`, [540, 380])}`),
    // 내가 맛을 보고 → 겉을 할짝(이 이야기의 그림) → 할짝할짝, 갸웃 → 싱겁고 딱딱한 거야
    SC([6, 7, 8, 9], [6, 7, 7, 8], 'day', [0.5, 0.35],
      () => `${field(640)}${melon(880, 520, 150)}${fox(420, 830, 2.25, { n: 1, mood: 'laugh', eyes: 'half', arm: [100, 30], arm2: [-26, 40], look: [1, 0], lean: 5 })}`,
      () => `${wall(PALE, 0.4)}${melon(960, 390, 430, { vine: false, rot: 10 })}${G(300, 330, foHead({ mood: 'kind', mouth: 'none' }), 3.6, 1, -14)}${A(box('M330,480 C370,540 450,560 560,470 C580,452 566,424 540,434 C470,470 420,470 390,440Z', RED, 7) + line('M390,480 Q450,500 530,456', 5), { r: [0, -9], o: [360, 460] })}${line('M590,400 q-20,-30 -4,-60 M560,560 q16,26 40,24', 9, MID)}`,
      () => `${field(640)}${melon(850, 500, 170)}${[[760, 470], [780, 530]].map(([x, y]) => G(x, y, box('M0,-14 C10,0 10,14 0,14 C-10,14 -10,0 0,-14Z', L, 4))).join('')}${fox(440, 840, 2.3, { mood: 'flat', eyes: 'dot', brow: 'sad', lick: 14, hd: 16, look: [1, 0.4], arm: [70, 34], arm2: [-24, 40] })}${line('M300,190 q-26,14 -20,42 M590,170 q26,14 20,42', 8, MID)}`,
      () => `${field(640)}${fox(540, 860, 2.55, { n: 1, mood: 'mad', mouth: 'open', eyes: 'shut', arm: [56, 0], arm2: [-56, 0], hold: '' })}${melon(980, 570, 105)}${bear(190, 730, 1.35, { mood: 'flat', look: [1, 0] })}`),
    // 먹을 필요도 없겠네 → 온 숲을 돌며 → 맛이 하나도 없어! → 수박을 찾는 동물이 없음
    SC([10, 11, 12, 13], [9, 9, 10, 10], 'day', [0.5, 0.35],
      () => `${field(640)}${bear(560, 760, 2.5, { n: 1, mood: 'sad', eyes: 'half', mouth: 'open', arm: [50, 40], arm2: [-50, 40], look: [0, 1] })}${melon(1010, 580, 90)}`,
      () => `${far(300, 0.4)}${cap('M-40,300 H1240 V715 H-40Z', TAN)}${[[120, 330, 0.8], [400, 310, 0.7], [700, 310, 0.75], [1010, 330, 0.85], [250, 520, 1], [560, 470, 0.9], [900, 520, 1.05], [1130, 600, 1.1], [60, 690, 1.2]].map(([x, y, s]) => tree(x, y, s)).join('')}${line('M100,640 C260,560 340,660 440,560 C520,440 660,600 760,480 C860,360 940,470 1060,420', 9, RED, 'stroke-dasharray="4 20"')}${fox(680, 660, 0.85, { walk: true, mood: 'shout', lean: 8, arm: [30, -34], arm2: [-30, -34] })}`,
      () => `${tree(1070, 620, 1.7)}${tree(70, 620, 1.4)}${field(630)}${fox(560, 860, 2.55, { n: 1, mood: 'shout', brow: 'up', arm: [30, -20], arm2: [-30, -20] })}${lines3(740, 330)}${lines3(380, 330, -1)}${[[930, 1], [250, 1], [1010, 0]].map(([x, r]) => G(x, 632, `${r ? line('M-9,-70 L-16,-116 M9,-70 L16,-116', 13) : dot(-18, -78, 10) + dot(18, -78, 10)}${dot(0, -58, 26)}${oval(0, -14, 26, 28, K)}${dot(-9, -60, 4.6, L)}${dot(9, -60, 4.6, L)}`, 1.1)).join('')}`,
      () => `${far(330, 0.4)}${field(400)}${tree(150, 420, 0.8)}${tree(1080, 420, 0.9)}${melon(600, 480, 80)}${leafM(490, 540, 1, -30)}${leafM(720, 540, 1, 30)}${fox(260, 560, 0.8, { n: 1, mood: 'talk', eyes: 'shut', arm: [40, -10] })}${bear(1000, 580, 0.9, { mood: 'flat', walk: true, look: [1, 0] })}${line('M900,470 h-46 M906,510 h-60 M900,550 h-46', 7, MID)}`),
    // 속은 어떻게 생겼는데? → 속? 그건 안 봤는데 → 같이 속을 들여다보자
    SC([14, 15, 16], [11, 12, 13], 'day', [0.5, 0.35],
      () => `${field(640)}${fox(880, 850, 2.2, { mood: 'flat', eyes: 'half', brow: 'up', look: [-1, 1], arm: [44, 0], hold: fan })}${hog(400, 700, 2.5, { n: 1, mood: 'talk', eyes: 'wide', look: [1, -1], arm: [40, -14] })}`,
      () => `${glow(600, 330, 330)}${field(650)}${fox(600, 870, 2.6, { n: 1, mood: 'wow', mouth: 'open', brow: 'sad', hot: true, arm: [22, -44], arm2: [-40, 30], look: [-1, 0] })}`,
      () => `${field(620)}${melon(770, 440, 190)}${hog(370, 690, 2.4, { n: 1, mood: 'laugh', eyes: 'dot', look: [1, 0], arm: [72, -14] })}${bear(1110, 690, 1.5, { mood: 'smile', look: [-1, 0] })}${line('M770,330 V540', 8, RED, 'stroke-dasharray="4 18"')}`),
    // 앞발로 콩, 쩍! → 새빨간 속살에 까만 씨
    SC([17, 18], [14, 15], 'day', [0.5, 0.4],
      () => `${field(620)}${G(600, 470, `${melon(0, 0, 170, { vine: false })}${box('M-6,-172 L16,-110 L-12,-60 L20,0 L-10,60 L14,120 L-4,172 L30,168 L46,110 L24,56 L52,0 L22,-60 L46,-112 L30,-170Z', RED, 6)}`)}${line('M840,-20 C860,120 760,220 668,262', 82)}${line('M840,-20 C860,120 760,220 668,262', 66, BR)}${dot(660, 262, 48, BR, 8)}${line('M630,290 l-10,16 M656,300 l-6,18 M684,294 l0,18', 6)}${rays(600, 440, 230, 5, 150, 210, 60, RED, 12)}${rays(600, 440, 230, 5, -20, 30, 60, RED, 12)}${rays(560, 300, 50, 3, -150, -100, 40, K, 10)}`,
      () => `${glow(600, 330, 380)}${half(330, 370, 250, -8)}${half(870, 370, 250, 14)}${rays(600, 330, 40, 0)}${[[90, 110], [600, 90], [1110, 110], [600, 600]].map(([x, y]) => line(`M${x},${y - 26} V${y + 26} M${x - 26},${y} H${x + 26}`, 8, RED)).join('')}`),
    // 아삭! 달다! → 이렇게 맛있는 거였어?
    SC([19, 20], [16, 17], 'day', [0.5, 0.35],
      () => `${field(640)}${bear(600, 780, 2.7, { n: 1, mood: 'laugh', red: true, stem: false, arm: [44, 0], hold: slice(10, -16, 0.75, -10, true), arm2: [-60, -10] })}${[[490, 520], [700, 530], [510, 580]].map(([x, y]) => G(x, y, box('M0,-20 C14,0 16,18 0,20 C-16,18 -14,0 0,-20Z', RED, 4))).join('')}`,
      () => `${field(640)}${fox(560, 860, 2.55, { n: 1, mood: 'wow', mouth: 'laugh', red: true, arm: [52, 0], hold: slice(8, -18, 0.75, -10, true), arm2: [-52, -30] })}${rays(560, 280, 230, 6, -165, -15, 34, RED, 9)}`),
    // 겉만 핥고 다 안다고 → 괜찮아, 한 쪽 더 → 얼굴이 빨개지도록
    SC([21, 22, 23], [18, 18, 18], 'dusk', [0.5, 0.35],
      () => `${field(640)}${fox(460, 870, 2.5, { n: 1, mood: 'sad', mouth: 'open', hot: true, hd: 12, look: [0, 1], arm: [10, 30], arm2: [-10, 30] })}${think(900, 270, 180, `${melon(50, 20, 84, { vine: false })}${G(-90, 10, foHead({ mood: 'smile', lick: 16, look: [1, 0] }), 1, 1, -16)}`, [590, 330])}`,
      () => `${field(640)}${hog(400, 710, 2.6, { n: 1, mood: 'laugh', red: true, arm: [76, 0], hold: slice(16, -20, 0.62, 0) })}${fox(860, 840, 2.1, { mood: 'kind', hot: true, look: [-1, 1], arm2: [-50, 20] })}`,
      () => `${sun(1050, 120, 44)}${field(560)}${fox(330, 700, 1.75, { sit: 'floor', mood: 'laugh', red: true, arm: [18, 10], hold: slice(-8, -8, 0.55, 0, true) })}${bear(610, 700, 1.9, { sit: 'floor', mood: 'laugh', red: true, stem: false, arm: [24, 14], hold: slice(-10, -8, 0.6, 0, true) })}${hog(890, 690, 1.9, { n: 1, sit: 'floor', mood: 'laugh', red: true, arm: [16, 6], hold: slice(-8, -8, 0.42, 0, true) })}${slice(1070, 640, 0.9)}${slice(120, 640, 0.9)}`),
    // 겉만 대충 보고 속은 모름 → 책도 속까지 읽어야 달콤
    SC([24, 25], [19, 21], 'dusk', [0.5, 0.4],
      () => `${line('M600,40 V640', 8, MID, 'stroke-dasharray="4 20"')}${melon(320, 400, 180, { vine: false })}${G(320, 170, line('M-60,0 Q0,-50 60,0 Q0,50 -60,0Z', 8) + dot(0, 0, 17))}${dim(half(880, 400, 180), 1)}${G(880, 170, line('M-60,0 Q0,-50 60,0', 8) + line('M-50,16 L-60,34 M-18,26 L-22,46 M18,26 L22,46 M50,16 L60,34 M-60,0 Q0,40 60,0', 7))}`,
      () => `${glow(600, 330, 360)}<g transform="translate(60,-70) scale(.9)">${box('M600,520 C480,440 240,440 130,490 V180 C240,130 480,130 600,210 C720,130 960,130 1070,180 V490 C960,440 720,440 600,520Z', L, 9)}${line('M600,210 V520', 7)}${half(360, 310, 110, -6)}${slice(850, 280, 1.5, 6)}</g>${fox(260, 690, 0.95, { mood: 'laugh', arm: [40, -50], arm2: [-30, 30], leg: 40 })}${hog(600, 670, 1.15, { mood: 'laugh', arm: [30, -20], arm2: [-30, -20] })}${bear(930, 690, 0.95, { mood: 'laugh', arm2: [-60, -50] })}`),
  ];
};
