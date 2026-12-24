// 사공이 많으면(속담 이야기, 옛날 봄 강가). ko·en: 단계마다 시작하는 본문 줄 번호
// 곰 — 배에서 가장 큼, 가슴에 반달, 힘자랑하는 굵은 팔, 흰 머리띠    원숭이 — 비쩍 마르고 팔이 긺, 왕방울 눈, 정수리 상투 털
// 염소 — 길게 휜 뿔과 늘어진 수염, 네모 눈썹, 무늬 조끼를 입은 어르신    꼬마 오리 — 손바닥만 함, 머리에 솜털 세 가닥, 넓적한 부리, 붉은 목수건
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
  // 놓기: 이름표는 정수리 위. tall 은 크기 1일 때 키
  const put = (make, name, tall) => (x, y, s = 1, o = {}, f = 1) => `${G(x, y, make(o), s, f)}${o.n ? N(name, x, Math.max(56, Math.round(y - s * (tall - (o.sit === 'floor' ? 34 : o.sit ? 20 : 0))) - 12)) : ''}`;
  const cap = (d, c = K) => P(d, `fill="${c}"`);
  const cloud = (x, y, s = 1, o = 0.35) => dim(G(x, y, cap('M-90,20 C-110,-6 -76,-24 -56,-14 C-46,-44 4,-44 14,-18 C34,-36 74,-24 68,0 C96,0 98,20 76,22Z', MID), s), o);
  const far = (y = 480, o = 0.35) => dim(P(`M-40,${y} C100,${y - 120} 240,${y - 60} 360,${y - 110} C520,${y - 190} 660,${y - 60} 800,${y - 90} C940,${y - 160} 1100,${y - 80} 1240,${y - 120} V715 H-40Z`, `fill="${MID}"`), o);
  const drop = (x, y, s = 1) => G(x, y, box('M0,-16 C10,0 10,14 0,14 C-10,14 -10,0 0,-16Z', L, 4), s);
const BR = '#8c6a40', MK = '#a98148';
  // ── 인물 ──
  const beHead = (o) => `${dot(-36, -32, 17, BR, 5)}${dot(36, -32, 17, BR, 5)}${dot(-36, -31, 8, TAN)}${dot(36, -31, 8, TAN)}${skull(48, 42, 40, 0.8, BR)}${oval(0, 18, 25, 19, PALE, 3.4)}${mug({ e: 21, ey: -4, my: 24, er: 5.6, ...o })}${P('M-10,4 H10 Q8,15 0,15 Q-8,15 -10,4Z', `fill="${K}"`)}${box('M-49,-14 Q0,-34 49,-14 V-26 Q0,-46 -49,-26Z', L, 4)}${box('M46,-22 l24,-14 l-4,16 l10,10 l-28,4Z', L, 4)}`;
  const bear = put((o) => fig({ egg: true, w: 42, hw: 50, leg: 38, tor: 86, c: BR, cl: BR, hand: BR, sleeve: 0, pants: 0, foot: BR, aw: 27, lw: 27, hy: -30, belly: box('M-30,-104 C-20,-78 20,-78 30,-104 C24,-90 -24,-90 -30,-104Z', L, 5), ...o, head: beHead(o) }), '곰', 210);
  const moHead = (o) => `${oval(-38, 4, 15, 17, PALE)}${oval(38, 4, 15, 17, PALE)}${cap('M-10,-34 C-22,-52 -10,-62 -4,-76 C2,-64 4,-66 14,-74 C12,-60 20,-50 10,-34Z')}${skull(38, 38, 38, 0.6, MK)}${P('M0,-22 C-10,-32 -34,-24 -32,-4 C-40,8 -34,34 0,35 C34,34 40,8 32,-4 C34,-24 10,-32 0,-22Z', `fill="${L}"`)}${mug({ e: 14, er: 6.6, ey: -2, my: 21, ...o })}${dot(-3, 9, 2)}${dot(4, 9, 2)}`;
  const moTail = `${line('M0,0 C50,14 80,-30 60,-70 C46,-96 24,-80 36,-64', 17)}${line('M0,0 C50,14 80,-30 60,-70 C46,-96 24,-80 36,-64', 8, MK)}`;
  const monkey = put((o) => fig({ egg: true, w: 21, hw: 23, leg: 46, tor: 66, c: MK, cl: MK, hand: PALE, sleeve: 88, pants: 0, foot: PALE, aw: 12, lw: 13, hy: -30, belly: oval(0, -78, 12, 24, PALE, 0.1), tail: moTail, ...o, head: moHead(o) }), '원숭이', 220);
  const goHead = (o) => `${[-1, 1].map((q) => `${box(`M${q * 10},-32 C${q * 14},-76 ${q * 44},-90 ${q * 70},-70 C${q * 48},-70 ${q * 34},-54 ${q * 30},-26Z`, TAN)}${line(`M${q * 18},-52 l${q * 14},6 M${q * 30},-68 l${q * 10},10`, 3)}${box(`M${q * 34},-10 C${q * 58},-20 ${q * 72},-4 ${q * 76},10 C${q * 58},14 ${q * 44},10 ${q * 32},4Z`, L, 4)}`).join('')}${box('M-14,32 C-20,60 -8,78 4,96 C16,76 20,54 14,32Z', L, 4)}${line('M-4,48 q0,18 6,32 M6,48 q0,12 -2,20', 3, MID)}${box('M-36,-14 C-34,-46 34,-46 36,-14 C38,10 24,44 0,44 C-24,44 -38,10 -36,-14Z', L)}${mug({ e: 16, ey: -6, my: 27, bw: 6.5, bc: MID, ...o })}${line('M-7,12 l5,6 h4 l5,-6', 4)}`;
  const goat = put((o) => fig({ w: 27, hw: 31, leg: 48, tor: 72, c: L, cl: L, hand: K, sleeve: 86, pants: 0, foot: K, aw: 14, lw: 14, hy: -34, over: `${box('M-28,-118 L-8,-122 V-40 L-34,-42Z M28,-118 L8,-122 V-40 L34,-42Z', MID, 4)}${[[-20, -100], [-22, -74], [20, -100], [22, -74]].map(([x, y]) => dot(x, y, 4.6, L)).join('')}`, ...o, head: goHead(o) }), '염소', 244);
  const duHead = (o) => `${line('M0,-34 C-4,-50 -16,-54 -22,-50 M0,-34 V-58 M0,-34 C4,-50 14,-56 22,-52', 6)}${skull(38, 38, 36, 0.8, L)}${mug({ e: 19, er: 6, ey: -5, my: 60, mouth: 'none', ...o, ...(o.mouth ? { mouth: 'none' } : {}), ...{ mouth: 'none' } })}${o.dizzy ? [-19, 19].map((x) => `${dot(x, -5, 13, L)}${line(`M${x},-5 q5,-6 7,1 q0,9 -9,8 q-10,-3 -7,-13 q5,-9 15,-4`, 3.6)}`).join('') : ''}${o.shut2 ? box('M-26,12 C-14,2 14,2 26,12 C16,24 -16,24 -26,12Z', TAN, 4.4) + line('M-22,13 q22,7 44,0', 3) : `${box('M-22,16 C-14,36 14,36 22,16Z', RED, 4)}${box('M-28,14 C-14,-2 14,-2 28,14 C16,22 -16,22 -28,14Z', TAN, 4.4)}`}`;
  const duck = put((o) => fig({ egg: true, w: 25, hw: 31, leg: 16, tor: 46, c: L, cl: TAN, hand: L, sleeve: 0, pants: 0, foot: TAN, aw: 15, lw: 9, hy: -30, tail: box('M20,6 L52,-14 L48,14 L26,26Z', L, 4), over: `${box('M-24,-62 Q0,-48 24,-62 V-50 Q0,-36 -24,-50Z', RED, 3.4)}${box('M8,-46 l14,22 l-18,-2Z', RED, 3.4)}`, ...o, head: duHead(o) }), '오리', 138);
  // ── 배·물 ──
  const oarG = (r, l = 210) => `<g transform="rotate(${r})">${line(`M0,-60 V${l - 60}`, 17)}${line(`M0,-60 V${l - 60}`, 8, TAN)}${box(`M-15,${l - 74} C-24,${l - 40} -20,${l + 10} 0,${l + 18} C20,${l + 10} 24,${l - 40} 15,${l - 74}Z`, TAN, 5)}</g>`;
  const hull = (w = 340) => `${box(`M${-w - 50},-96 C${-w + 20},-84 ${w - 20},-84 ${w + 50},-96 L${w - 40},0 Q0,18 ${-w + 40},0Z`, MID, 7)}${line(`M${-w - 16},-60 Q0,-46 ${w + 16},-60 M${-w + 10},-28 Q0,-14 ${w - 10},-28`, 5, L)}`;
  // 배 한 척: 사람은 뱃전 뒤에 앉음
  const boat = (x, y, s, on, r = 0, oars = '') => G(x, y, `${on}${hull()}${oars}`, s, 1, r);
  const crew = (m = 'smile', o = {}) => `${bear(-210, -30, 1.25, { mood: m, ...(o.b || {}) })}${monkey(-30, -26, 1.12, { mood: m, ...(o.m || {}) })}${goat(140, -26, 1.05, { mood: m, ...(o.g || {}) })}${duck(282, -46, 1.05, { mood: m, ...(o.d || {}) })}`;
  const water = (y, o = 0.6) => `${P(`M-40,${y} H1240 V715 H-40Z`, `fill="${TAN}" opacity="${o}"`)}${[0, 1, 2, 3].map((i) => line(`M${60 + ((i * 310) % 500)},${y + 24 + i * 40} q26,-14 52,0 t52,0 M${640 + ((i * 190) % 380)},${y + 34 + i * 40} q26,-14 52,0 t52,0`, 5, L)).join('')}${line(`M-40,${y} H1240`, 5)}`;
  const willow = (x, y, s = 1) => G(x, y, `${line('M0,0 C-10,-80 14,-150 0,-220', 28)}${dot(-50, -230, 46, MID)}${dot(0, -262, 58, MID)}${dot(54, -232, 46, MID)}${list(9, (i) => A(line(`M${-90 + i * 22},-230 C${-104 + i * 24},-170 ${-90 + i * 23},-120 ${-100 + i * 25},${-70 - (i % 3) * 22}`, 7, MID), { r: [-3, 3], o: [-90 + i * 22, -230] }))}`, s);
  const mount = (x, y, s = 1, c = MID) => G(x, y, `${box('M-420,0 C-330,-130 -270,-190 -190,-300 C-150,-360 -110,-420 -40,-440 C50,-440 90,-330 150,-270 C240,-190 330,-110 420,0Z', c, 7)}${line('M-90,-380 l40,60 l34,-40 l40,56 M-240,-170 l40,50 M180,-180 l-30,54', 6, L)}`, s);
  const pine = (x, y, s = 1) => G(x, y, cap('M-8,0 V-30 H-50 L-20,-74 H-40 L0,-150 L40,-74 H20 L50,-30 H8 V0Z'), s);
  // 잔치 마을: 초가, 차일, 등
  const choga = (x, y, s = 1) => G(x, y, `${box('M-90,0 V-70 H90 V0Z', PALE, 5)}${box('M-124,-60 C-100,-130 100,-130 124,-60 C60,-76 -60,-76 -124,-60Z', TAN, 5)}${box('M-24,0 V-54 H24 V0Z', L, 4)}`, s);
  const party = (x, y, s = 1) => G(x, y, `${choga(-250, 0, 1)}${choga(250, -6, 0.9)}${line('M-150,0 V-150 M150,0 V-150', 9)}${box('M-170,-140 Q0,-210 170,-140 Q120,-116 80,-142 Q40,-116 0,-142 Q-40,-116 -80,-142 Q-120,-116 -170,-140Z', L, 5)}${[-110, -36, 36, 110].map((q) => line(`M${q},-128 v14`, 4) + oval(q, -100, 13, 16, RED, 4)).join('')}${box('M-90,-40 H90 V-28 H-90Z', MID, 4)}${line('M-70,-28 V0 M70,-28 V0', 8)}${[-56, 0, 56].map((q) => box(`M${q - 22},-40 q22,-34 44,0Z`, L, 4)).join('')}`, s);
  const arrow = (x, y, r, s = 1, c = RED) => G(x, y, box('M-80,-14 H20 V-38 L84,0 L20,38 V14 H-80Z', c, 5), s, 1, r);
  const splash = (x, y, s = 1) => G(x, y, `${box('M-70,0 C-84,-40 -70,-74 -56,-84 C-54,-50 -36,-44 -28,-28 C-28,-80 -10,-112 4,-120 C4,-80 24,-54 30,-28 C40,-50 58,-52 62,-84 C80,-62 84,-28 70,0Z', L, 5)}${drop(-92, -84, 1)}${drop(88, -100, 1.1)}${drop(28, -138, 0.9)}`, s);
  const topBoat = (r, s = 1) => `<g transform="rotate(${r}) scale(${s})">${[[-70, -46, -60, -130], [10, 46, 10, 140], [80, -44, 110, -124]].map(([a, b, c, d]) => line(`M${a},${b} L${c},${d}`, 15) + line(`M${a},${b} L${c},${d}`, 7, TAN) + oval(c, d, 13, 24, TAN, 4)).join('')}${box('M-190,0 C-140,-66 120,-70 190,0 C120,70 -140,66 -190,0Z', MID, 7)}${box('M-150,0 C-110,-44 100,-46 150,0 C100,46 -110,44 -150,0Z', TAN, 4)}${dot(-84, 0, 34, BR, 5)}${dot(-110, -22, 10, BR, 4)}${dot(-110, 22, 10, BR, 4)}${dot(-10, 0, 24, MK, 5)}${dot(-10, -26, 8, PALE, 4)}${dot(-10, 26, 8, PALE, 4)}${dot(54, 0, 25, L, 5)}${line('M60,-20 q14,-14 4,-30 M60,20 q14,14 4,30', 7)}${dot(108, 0, 17, L, 5)}${box('M122,-8 h16 v16 h-16Z', TAN, 3)}</g>`;
  return [
    // 강 건너 마을 잔칫날 → 넷이 나룻배에
    SC([0, 1], [0, 1], 'day', [0.55, 0.3],
      () => `${far(250, 0.35)}${P('M-40,290 C300,262 900,270 1240,290 V330 H-40Z', `fill="${K}"`)}${party(760, 296, 0.95)}${water(320)}${P('M-40,560 C160,540 380,560 520,620 C560,650 560,700 540,715 H-40Z', `fill="${K}"`)}${willow(90, 570, 1.1)}${bear(200, 604, 0.62)}${monkey(300, 612, 0.6, { arm: [44, -50], mood: 'laugh' })}${goat(385, 622, 0.58)}${duck(460, 640, 0.6, { mood: 'laugh', arm: [40, -30] })}${G(720, 610, hull(), 0.42)}`,
      () => `${water(440)}${boat(600, 600, 1.35, crew('kind', { m: { arm: [40, -40] }, d: { mood: 'laugh', arm: [44, -20], arm2: [-44, -20] } }))}${line('M60,640 q30,-14 60,0 M1080,650 q30,-14 60,0', 6, L)}`),
    // 내가 사공! 앞으로 → 왼쪽으로! → 오른쪽으로!
    SC([2, 3, 4], [2, 3, 4], 'day', [0.5, 0.35],
      () => `${water(560)}${bear(480, 770, 2.5, { n: 1, mood: 'laugh', arm: [70, -44], arm2: [-66, 30], hold: oarG(8, 230) })}${G(970, 330, box('M-52,120 L-24,-30 H-60 L0,-120 L60,-30 H24 L52,120Z', RED, 7))}`,
      () => `${water(560)}${monkey(640, 780, 2.5, { n: 1, mood: 'talk', brow: 'up', eyes: 'wide', look: [-1, 0], arm: [62, -14], arm2: [-92, -34], hold: oarG(8, 230) })}${arrow(230, 330, 180, 1.9)}`,
      () => `${water(560)}${goat(500, 790, 2.5, { n: 1, mood: 'mad', mouth: 'open', arm: [88, -30], arm2: [-56, 0], hold2: oarG(-8, 230) })}${arrow(950, 330, 0, 1.9)}`),
    // 저마다 노를 힘껏 → 철썩, 첨벙 → 뱅글뱅글(이 이야기의 그림)
    SC([5, 6, 7], [5, 5, 6], 'day', [0.5, 0.35],
      () => `${water(430)}${boat(600, 590, 1.3, crew('tight', { b: { arm: [60, 20], hold: oarG(-34, 220), mood: 'tight' }, m: { arm: [50, -20], hold: oarG(26, 230), arm2: [-40, 10] }, g: { arm: [50, 10], hold: oarG(-40, 220), arm2: [-30, 20] }, d: { mood: 'wow' } }))}${splash(270, 640, 0.8)}${splash(780, 650, 0.8)}${splash(1000, 620, 0.7)}`,
      () => `${water(330)}${boat(600, 560, 1.15, crew('tight', { b: { lean: -14, arm: [60, -30], arm2: [-60, -10] }, m: { lean: 12, arm: [56, 0], arm2: [-50, -30] }, g: { lean: -10, arm: [56, -30], arm2: [-40, 0] }, d: { mood: 'wow', arm: [40, -40], arm2: [-40, -40] } }), -7)}${splash(160, 600, 1.7)}${splash(620, 680, 1.6)}${splash(1050, 600, 1.9)}`,
      () => `${P('M-40,-20 H1240 V715 H-40Z', `fill="${TAN}" opacity=".5"`)}${line('M600,330 m-300,0 a300,230 0 1 1 90,166 M600,330 m-420,20 a430,320 0 0 1 760,-190 M600,330 m420,-20 a430,320 0 0 1 -700,240', 12, L)}${A(G(600, 330, topBoat(-24, 1.25)), { r: [0, 60], o: [600, 330] })}${cap('M930,150 l24,46 l-52,-8Z M330,560 l-34,-40 l54,-2Z', RED)}${G(1090, 110, dot(0, 0, 62, MID, 5) + dot(-34, 40, 34, MID, 5) + dot(38, 36, 36, MID, 5) + dot(0, 10, 50, MID))}`),
    // 어지러워, 버드나무가 또 → 너희 탓이잖아 → 네가 거꾸로 저어서 그렇지
    SC([8, 9, 10], [7, 8, 9], 'day', [0.5, 0.35],
      () => `${water(560)}${willow(1000, 580, 1.55)}${duck(430, 740, 3, { n: 1, mood: 'worry', dizzy: true, hd: -10, arm: [48, -10], arm2: [-48, 10] })}${line('M320,170 q110,-60 220,0 q-20,40 -110,40 q-70,-2 -80,-24', 7, RED)}`,
      () => `${water(600)}${monkey(420, 790, 2.5, { n: 1, mood: 'shout', arm: [96, -14], arm2: [-50, 40], lean: 6 })}${goat(930, 760, 1.8, { mood: 'mad', look: [-1, 0], arm: [44, 30] })}${line('M640,190 l40,-22 M660,240 h46', 10, RED)}`,
      () => `${water(600)}${goat(760, 800, 2.5, { n: 1, mood: 'mad', mouth: 'open', arm2: [-92, -10], lean: -8 })}${monkey(290, 760, 1.9, { mood: 'wow', arm: [60, -10], hold: `<g transform="rotate(180)">${oarG(10, 190)}</g>` })}`),
    // 물살을 타고 둥둥 → 쿵! 산기슭에 → 웬 산이지? → 배가 산으로 왔어요!
    SC([11, 12, 13, 14], [10, 10, 11, 12], 'dusk', [0.5, 0.35],
      () => `${far(260, 0.5)}${P('M-40,330 C240,300 400,360 520,440 C700,560 1000,560 1240,520 V640 C1000,690 620,690 420,600 C280,540 180,450 -40,440Z', `fill="${TAN}" stroke="${K}" stroke-width="5"`)}${line('M60,390 q60,-10 110,24 M330,490 q60,50 130,76 M760,610 q90,20 180,8 M1020,600 q70,-6 130,-16', 7, L)}${G(640, 580, boat(0, 0, 0.42, crew('mad'), 9))}${pine(180, 280, 0.8)}${pine(980, 480, 1.1)}${pine(1100, 480, 0.9)}`,
      () => `${mount(900, 640, 1.35)}${water(600, 0.7)}${P('M520,715 C600,600 700,560 1240,540 V715Z', `fill="${K}"`)}${boat(520, 580, 1.05, crew('wow', { b: { lean: 10 }, m: { lean: 14, arm: [50, -50], arm2: [-50, -50] }, g: { lean: 12 }, d: { lean: 16, arm: [44, -40], arm2: [-44, -40] } }), -15)}${rays(900, 480, 60, 6, -120, 20, 60, RED, 12)}`,
      () => `${mount(820, 640, 1.5)}${floor(620)}${bear(330, 800, 2.4, { n: 1, mood: 'wow', mouth: 'open', brow: 'up', look: [1, -1], arm: [44, -66], arm2: [-66, 50] })}`,
      () => `${mount(330, 640, 1.1)}${floor(620)}${G(330, 600, hull(), 0.6, 1, -14)}${duck(850, 740, 3, { n: 1, mood: 'laugh', arm: [-20, 24], arm2: [-66, -20], hd: -8 })}${line('M990,250 l40,-24 M1010,310 h48', 10, RED)}`),
    // 풋 하고 웃음 → 잔치 떡은 구경도 못 하겠구나
    SC([15, 16], [13, 14], 'dusk', [0.5, 0.35],
      () => `${floor(620)}${bear(260, 790, 2.1, { mood: 'laugh', look: [1, 0], hd: 7 })}${monkey(610, 790, 2.1, { mood: 'laugh', hd: -6, arm: [20, -10] })}${goat(940, 800, 2, { mood: 'laugh', eyes: 'happy', hd: -7 })}`,
      () => `${floor(620)}${goat(360, 800, 2.4, { n: 1, mood: 'sad', mouth: 'open', arm: [16, 20], arm2: [-50, 40] })}${think(860, 290, 210, `${box('M-150,60 H150 L120,96 H-120Z', MID, 6)}${[[-90, 60], [-30, 60], [30, 60], [90, 60], [-60, 14], [0, 14], [60, 14], [-30, -32], [30, -32]].map(([x, y], i) => box(`M${x - 34},${y} C${x - 34},${y - 50} ${x + 34},${y - 50} ${x + 34},${y}Z`, i % 2 ? PALE : L, 5) + dot(x, y - 20, 6, RED)).join('')}${line('M-60,-120 q-14,-16 0,-32 M0,-110 q-14,-16 0,-32 M60,-120 q-14,-16 0,-32', 6, MID)}`, [520, 330])}`),
    // 한 분이 길을 정하고 → 물길을 제일 잘 아는 건? → 모두 꼬마 오리를 → 하나 둘, 하나 둘!
    SC([17, 18, 19, 20], [14, 15, 16, 17], 'day', [0.5, 0.35],
      () => `${floor(620)}${duck(600, 700, 3, { n: 1, mood: 'smile', brow: 'up', arm: [56, -46], arm2: [-40, 16] })}${G(230, 330, arrow(0, 0, 0, 0.9))}${[900, 990, 1080].map((x) => G(x, 230, oarG(12, 200), 1)).join('')}`,
      () => `${floor(620)}${bear(560, 800, 2.6, { n: 1, mood: 'talk', arm: [22, -4], arm2: [-60, 50], look: [1, -1] })}${line('M820,220 q40,-18 80,0 t80,0 t80,0 M820,280 q40,-18 80,0 t80,0 t80,0 M820,340 q40,-18 80,0 t80,0 t80,0', 9, MID)}`,
      () => `${floor(600)}${glow(600, 520, 180)}${duck(600, 650, 1.5, { mood: 'wow', look: [0, -1] })}${bear(190, 760, 2.1, { mood: 'smile', look: [1, 1], lean: 8 })}${monkey(400, 700, 1.6, { mood: 'smile', look: [1, 1], lean: 6, arm: [54, 20] })}${goat(970, 790, 2.1, { mood: 'smile', look: [-1, 1], lean: -8, arm2: [-70, 0] })}`,
      () => `${water(600)}${duck(560, 720, 3, { n: 1, mood: 'laugh', arm: [62, -40], arm2: [-62, -10] })}${dot(890, 300, 40, L, 7)}${dot(1010, 260, 40, L, 7)}${dot(1090, 360, 40, L, 7)}${line('M860,410 l60,0 M980,370 h60 M1060,470 h60', 9, RED)}`),
    // 세 노가 같은 때에 → 화살처럼 곧게 → 잔치 마을에 닿음
    SC([21, 22, 23], [18, 19, 20], 'day', [0.5, 0.35],
      () => `${water(420)}${A(boat(600, 580, 1.3, crew('smile', { b: { arm: [60, 10], arm2: [30, 24], hold: oarG(24, 230), lean: 6 }, m: { arm: [58, 0], arm2: [20, 14], hold: oarG(24, 230), lean: 6 }, g: { arm: [56, 0], arm2: [20, 14], hold: oarG(24, 230), lean: 6 }, d: { mood: 'laugh', arm: [50, -40] } })), { t: [[0, 0], [24, 0]] })}`,
      () => `${water(430)}${line('M-20,330 H250 M-20,390 H190 M-20,270 H170', 9, MID)}${boat(640, 640, 1.25, `${monkey(-20, -40, 1.75, { n: 0, mood: 'laugh', arm: [70, -30], arm2: [-60, -20] })}${bear(-230, -30, 1.25, { mood: 'laugh' })}${goat(160, -26, 1.05, { mood: 'laugh' })}${duck(290, -46, 1.05, { mood: 'laugh', arm: [48, -20] })}`, -2)}${N('원숭이', 615, 100)}${box('M1090,500 L1190,540 L1090,580Z', L, 5)}${line('M240,640 H40 M230,600 H90', 8, L)}`,
      () => `${far(230, 0.35)}${party(700, 450, 1.9)}${P('M330,470 C500,440 900,440 1240,450 V620 C900,600 500,600 330,560Z', `fill="${K}"`)}${water(585)}${G(170, 640, hull(), 0.5)}${bear(410, 590, 0.95, { mood: 'laugh', arm: [54, -40] })}${monkey(560, 592, 0.95, { mood: 'laugh', walk: true, arm: [50, -50], arm2: [-50, -50] })}${goat(840, 592, 0.92, { mood: 'laugh' })}${duck(970, 592, 1.2, { mood: 'laugh', arm: [50, -30], arm2: [-50, -30] })}`),
    // 배가 산으로 간다 → 저마다 제 뜻대로 → 마음과 방향을 맞추어
    SC([24, 25, 26], [20, 21, 21], 'day', [0.5, 0.4],
      () => `${mount(600, 650, 1.05)}${floor(630)}${cloud(200, 170, 1.2)}${cloud(1020, 230, 1.1)}${boat(590, 214, 0.5, crew('mad', { d: { mood: 'worry' } }), -6)}`,
      () => `${dot(600, 380, 16, K)}${line('M600,380 L250,200 M600,380 L950,200 M600,380 V600', 15, TAN)}${bear(600, 660, 0.9, { mood: 'tight' })}${monkey(200, 360, 1.05, { mood: 'tight', lean: -14, arm: [54, 0], arm2: [30, 6] })}${goat(1000, 360, 1, { mood: 'tight', lean: 14, arm2: [-54, 0], arm: [-20, 6] })}${dot(600, 380, 34, MID, 6)}${line('M584,368 l34,24 M616,366 l-32,28', 6, L)}`,
      () => `${water(560)}${arrow(600, 130, 0, 2.6)}${boat(600, 620, 1.1, crew('laugh', { b: { arm: [50, 16] }, m: { arm: [46, 10] }, g: { arm: [46, 10] }, d: { arm: [48, -30] } }))}`),
  ];
};
