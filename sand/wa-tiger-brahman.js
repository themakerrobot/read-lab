// 브라만과 호랑이(인도 옛이야기). ko·en: 단계마다 시작하는 본문 줄 번호
// 브라만 — 마르고 껑충한 어른, 짧은 흰 수염, 정수리의 작은 머리 묶음, 흰 도티와 어깨에 걸친 줄무늬 천, 옆구리에 야자잎 책    호랑이 — 굶어 홀쭉한 몸에 큰 머리, 왕 자 대신 갈매기 줄무늬, 볼 털
// 자칼 — 아주 큰 귀, 짙은 등과 밝은 배, 붉은 구슬 목걸이, 갸웃하는 고개    반얀나무 — 줄기에 주름진 얼굴, 땅까지 내린 뿌리    길 — 굽이굽이 누운 길에 졸린 얼굴과 발자국
import stage from './kit-stage.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, at, fist, feat } = k;
  const TAN = '#c8a05a', MID = '#7d5a30', st = stage(k);
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 3) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const dot = (x, y, r, c = L, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
  const oval = (x, y, rx, ry, c = L, sw = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(c, sw)}/>`;
  const earth = (y = 580, c = K) => P(`M-40,${y} C240,${y - 12} 440,${y + 8} 660,${y} C880,${y - 8} 1060,${y + 8} 1240,${y - 6} V715 H-40Z`, `fill="${c}"`);
  const glow = (x, y, r, o = 0.5) => dot(x, y, r, L, `opacity="${o}"`);
  const blob = (l, c, sw = 2.6) => l.map(([x, y, r]) => dot(x, y, r, c, `stroke="${K}" stroke-width="${sw * 2}"`)).join('') + l.map(([x, y, r]) => dot(x, y, r, c)).join('');
  const rays = (x, y, r, n = 7, a0 = -160, a1 = -20, l = 40, c = K, sw = 8) => A(Array.from({ length: n }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a); return line(`M${(x + r * C).toFixed(1)},${(y + r * S).toFixed(1)} L${(x + (r + l) * C).toFixed(1)},${(y + (r + l) * S).toFixed(1)}`, sw, c); }).join(''), { s: [1, 1.05], o: [x, y] });
  // 사람 하나: 발끝 원점. skirt 치마/바지, c·c2 위아래 짙기, w 너비, h 키, arm·arm2 손끝, hold·hold2 든 것, back·front·hat 머리 뒤·얼굴 위·쓰개, deco 몸 위, low 치마 위
  const doll = (o = {}) => {
    const { skirt = true, c = K, c2 = c, w = 1, h = 1, arm = [44, -92], arm2 = [-44, -92], hold = '', hold2 = '', hd = 0, lean = 0, walk = false, sit = false, kneel = false, big = 1.5, back = '', front = '', hat = '', deco = '', low = '', ruff = '', hose = L, ...f } = o;
    const ed = (q) => (q === K ? `fill="${K}" stroke="${L}" stroke-width="2" stroke-linejoin="round"` : ink(q, 3.2)), sm = (q) => (q === K ? L : K);
    const limbO = (s, e, hd2, it) => {
      const [dx, dy] = [e[0] - s[0], e[1] - s[1]], d = Math.hypot(dx, dy) || 1, b = Math.sqrt(Math.max(0, 74 * 74 - d * d)) * 0.6, q = (Math.abs(dx / d) < 0.35 ? s[0] * -dy > 0 : dx > 0) ? 1 : -1, m = [s[0] + dx / 2 - (dy / d) * b * q, s[1] + dy / 2 + (dx / d) * b * q];
      const r = `M${s} Q${m[0].toFixed(1)},${m[1].toFixed(1)} ${e}`;
      return `${it ? G(e[0], e[1], it) : ''}${line(r, 21, c === K ? L : K)}${line(r, c === K ? 17 : 15, c)}${fist(e[0], e[1], 9.5)}`;
    };
    const dn = sit || kneel ? 42 : 0, W = (x) => +(x * w).toFixed(1);
    const shoe = (x, y = 0) => P(`M${x - 9},${y - 12} H${x + 8} C${x + 18},${y - 10} ${x + 24},${y - 6} ${x + 22},${y} H${x - 10}Z`, ed(K));
    const leg = (x, r) => { const d = P(`M${x - 8},-48 H${x + 8} L${x + 7},-8 H${x - 7}Z`, ink(hose, 2.8)) + P(`M${x - 13},-76 H${x + 13} L${x + 11},-34 H${x - 11}Z`, ed(c2)) + shoe(x); return walk ? A(d, { o: [x * 0.3, -70], r }) : d; };
    const under = skirt
      ? (dn ? P(`M${W(-18)},-58 C${W(-54)},-50 ${W(-64)},-20 ${W(-62)},0 H${W(68)} C${W(72)},-26 ${W(56)},-54 ${W(20)},-58Z`, ed(c2)) + line(`M${W(-20)},-44 C${W(-32)},-30 ${W(-34)},-18 ${W(-34)},-8 M${W(16)},-46 C${W(34)},-34 ${W(38)},-20 ${W(38)},-8`, 2.6, sm(c2))
        : (walk ? A(shoe(-20), { o: [0, -60], r: [-10, 10] }) + A(shoe(16), { o: [0, -60], r: [10, -10] }) : shoe(-22) + shoe(14)) + P(`M${W(-19)},-100 C${W(-30)},-72 ${W(-36)},-34 ${W(-40)},-6 C${W(-20)},1 ${W(20)},1 ${W(41)},-6 C${W(38)},-34 ${W(33)},-72 ${W(21)},-100Z`, ed(c2)) + line(`M${W(-4)},-98 C${W(8)},-66 ${W(14)},-34 ${W(12)},-4`, 2.6, sm(c2)))
      : sit ? line('M-6,-46 H40 V-22', 27, sm(c2)) + line('M-6,-46 H40 V-22', 23, c2) + line('M40,-18 V-8', 15, K) + line('M40,-18 V-8', 10, hose) + shoe(40)
        : kneel ? line('M-6,-44 L-12,-10 L-46,-8', 25, sm(c2)) + line('M-6,-44 L-12,-10 L-46,-8', 21, c2) + line('M6,-46 L42,-44 V-10', 25, sm(c2)) + line('M6,-46 L42,-44 V-14', 21, c2) + shoe(40)
          : leg(-14, [-16, 14]) + leg(14, [14, -16]);
    const top = skirt ? P(`M${W(-20)},-150 C${W(-28)},-130 ${W(-22)},-110 ${W(-18)},-96 H${W(20)} C${W(24)},-110 ${W(30)},-130 ${W(22)},-150 C10,-157 -8,-157 ${W(-20)},-150Z`, ed(c))
      : P(`M${W(-22)},-150 C${W(-32)},-126 ${W(-34)},-96 ${W(-42)},${dn ? -78 : -52} H${W(44)} C${W(36)},-96 ${W(34)},-126 ${W(24)},-150 C10,-157 -8,-157 ${W(-22)},-150Z`, ed(c)) + line(`M2,-146 V${dn ? -82 : -56}`, 2.6, sm(c)) + [-134, -116, -98].map((y) => dot(9, y, 2.8, sm(c))).join('');
    return `<g transform="scale(1,${h})">${under}${low}<g transform="translate(0,${dn}) rotate(${lean},0,-98)">${limbO([W(-17), -140], arm2, 0, hold2)}${top}${deco}<g transform="translate(-2,-187) scale(${big},${+(big / h).toFixed(3)}) rotate(${hd - lean * 0.5})">${k.head({ view: 'front', hair: 'none', ...f }, { back, front, hat })}</g>${ruff}${limbO([W(18), -140], arm, 0, hold)}</g></g>`;
  };
  const tube = (d, sw, c) => line(d, sw + 6) + line(d, sw, c);
  const TYPES = {

  };
  const bhead = (t, { mood = 'smile', open = false, mouth, front = '', hat = '', ...o } = {}) => {
    const T = TYPES[t], mo = T.wide ? (mouth === 'flat' || mood === 'sad' ? line('M-14,18 Q7,10 28,18', 3) : open || mouth === 'open' || mouth === 'laugh' ? P('M-20,11 Q7,20 34,11 Q28,28 7,28 Q-14,28 -20,11Z', `fill="${K}"`) : line('M-20,12 Q7,24 34,12', 3)) : '';
    return `${T.back}${P(T.skull, ink(T.c, 3))}${T.face}${feat({ view: 'front', nose: 'M7,8', mood, my: T.my, ...(open ? { mouth: 'laugh' } : mouth ? { mouth } : {}), ...(T.eyes ? { eyes: T.eyes, brow: 'none', mouth: 'none' } : {}), ...o })}${mo}${T.top || ''}${front}${hat}`;
  };
  // 동물 하나: 발끝 원점, 키 약 200, 앞얼굴. arm·arm2 손끝, hold·hold2 든 것, walk·sit, open 입, deco 몸 위, front 얼굴 위
  const beast = (t, { arm = [56, -78], arm2 = [-56, -78], hold = '', hold2 = '', hd = 0, lean = 0, walk = false, sit = false, tail = true, big = 1.3, deco = '', ...o } = {}) => {
    const T = TYPES[t], W = T.W, q = 16, up = sit ? 26 : 0;
    const leg = (x, a) => A(sit ? P(`M${x > 0 ? 6 : -6},-26 Q${x * 2.6},-34 ${x * 2.6},-6 q0,8 -${x > 0 ? 12 : -12},8 H${x > 0 ? 6 : -6}Z`, ink(T.c, 3)) + oval(x * 2.5, -8, 13, 11, T.belly, 3) : tube(`M${x},-34 V-10`, 20, T.c) + P(`M${x - 14},-11 h28 q8,2 6,11 h-36Z`, ink(T.c, 3)), { r: walk ? [-a, a] : [0, 0], o: [x, -36] });
    const lim = ([x, y], s) => { const sx = s * W * 0.68, mx = sx + (x - sx) * 0.4 + s * 8, my = (-108 + y) / 2 + 12; return tube(`M${sx},-108 Q${mx.toFixed(1)},${my} ${x},${y}`, q, T.c) + dot(x, y, 11, T.c, `stroke="${K}" stroke-width="3"`); };
    return `${tail ? G(0, up * 0.6, A(T.tail, { r: [-4, 6], o: [-26, -40] })) : ''}${sit ? '' : leg(-W * 0.45, 14) + leg(W * 0.45, -14)}<g transform="translate(0,${up}) rotate(${lean},0,-40)">${G(arm2[0], arm2[1], hold2)}${lim(arm2, -1)}${P(`M0,-128 C${W * 0.9},-128 ${W * 1.08},-70 ${W},-44 C${W * 0.8},-22 ${-W * 0.8},-22 ${-W},-44 C${-W * 1.08},-70 ${-W * 0.9},-128 0,-128Z`, ink(T.c, 3.4))}${P(`M0,-104 C${W * 0.6},-104 ${W * 0.68},-66 ${W * 0.62},-48 C${W * 0.5},-32 ${-W * 0.5},-32 ${-W * 0.62},-48 C${-W * 0.68},-66 ${-W * 0.6},-104 0,-104Z`, `fill="${T.belly}"`)}${sit ? leg(-W * 0.45, 0) + leg(W * 0.45, 0) : ''}${deco}<g transform="translate(${(-7 * big).toFixed(1)},-150) rotate(${hd}) scale(${big})">${bhead(t, o)}</g>${G(arm[0], arm[1], hold)}${lim(arm, 1)}</g>`;
  };
  // ── 브라만 ──
  const book = `${P('M-34,-14 H34 V12 H-34Z', ink(TAN, 3))}${line('M-34,-5 H34 M-34,4 H34', 2)}${line('M-14,-16 V14 M14,-16 V14', 3.4, RED)}`;
  const beard = P('M0,23 C-4,32 0,42 9,52 C17,42 21,32 17,23 Q8,29 0,23Z', ink(L, 2.2)) + line('M8,34 V44', 1.8) + P('M8,12 C2,10 -4,13 -6,18 C0,18 5,17 8,15 C11,17 16,18 22,18 C20,13 14,10 8,12Z', ink(L, 1.6));
  const brah = ({ mouth = 'smile', ...o } = {}) => doll({ w: 1.04, h: 1.16, c: L, c2: L, hose: L, face: 'egg', brow: 'soft', hair: 'none', back: P('M0,-26 C-10,-46 20,-50 12,-28Z', ink(K, 1.6)) + line('M8,-40 q14,-6 16,8', 5), front: beard + ({ smile: line('M4,20 q4,3 8,0', 2.2), open: P('M2,18 H15 Q14,26 8,26 Q3,26 2,18Z', `fill="${K}"`), oh: oval(8, 20, 4, 5, K, 1), sad: line('M4,21 q4,-4 8,0', 2.2) }[mouth] || ''), deco: line('M-18,-148 C-6,-130 14,-116 22,-100', 2.6, MID) + P('M10,-154 L30,-148 C36,-120 38,-92 34,-66 L12,-66 C16,-96 14,-126 10,-154Z', ink(TAN, 2.6)) + line('M13,-80 H35 M13,-92 H35', 4, RED), low: o.sit || o.kneel ? '' : line('M0,-94 C-6,-60 -22,-30 -34,-14 M2,-94 C2,-60 -4,-30 -8,-6 M8,-94 C14,-64 26,-40 34,-22', 2.6, MID), ...o, mouth: 'none' });
  // ── 호랑이·자칼 ──
  const st3 = (l) => P(l, `fill="${K}"`);
  Object.assign(TYPES, {
    tiger: { c: TAN, W: 44, back: dot(-22, -28, 13, TAN, `stroke="${K}" stroke-width="3"`) + dot(36, -28, 13, TAN, `stroke="${K}" stroke-width="3"`) + dot(-22, -27, 6, K) + dot(36, -27, 6, K), skull: 'M-28,-2 C-28,-24 -10,-33 7,-33 C24,-33 42,-24 42,-2 L56,6 L43,10 L50,20 L36,20 C28,31 18,34 7,34 C-4,34 -14,31 -22,20 L-36,20 L-29,10 L-42,6Z', face: st3('M3,-33 H11 L7,-16Z M-10,-30 L-3,-32 L-1,-18Z M24,-30 L17,-32 L15,-18Z M-28,-4 L-14,0 L-28,5Z M42,-4 L28,0 L42,5Z M-30,9 L-17,9 L-26,16Z M44,9 L31,9 L40,16Z') + P('M7,4 C-4,4 -14,12 -11,21 C-8,31 2,31 7,28 C12,31 22,31 25,21 C28,12 18,4 7,4Z', `fill="${L}"`) + P('M0,6 H14 Q13,14 7,15 Q1,14 0,6Z', `fill="${K}"`) + line('M-6,20 l-24,0 M-5,24 l-20,7 M20,20 l24,0 M19,24 l20,7', 1.8), my: 22, tail: tube('M-34,-40 C-80,-20 -110,-60 -84,-110 C-76,-124 -62,-118 -66,-104', 12, TAN) + line('M-70,-40 l-4,16 M-92,-60 l-14,8 M-92,-90 l-14,-4', 6), belly: L },
    jackal: { c: TAN, W: 34, back: P('M-22,-8 C-40,-40 -38,-70 -30,-84 C-14,-74 0,-52 2,-26Z M36,-8 C54,-40 52,-70 44,-84 C28,-74 14,-52 12,-26Z', ink(MID, 3)) + P('M-20,-24 C-30,-46 -30,-60 -27,-68 C-16,-58 -8,-44 -7,-28Z M34,-24 C44,-46 44,-60 41,-68 C30,-58 22,-44 21,-28Z', `fill="${L}"`), skull: 'M-28,-2 C-26,-22 -10,-29 7,-29 C24,-29 40,-22 42,-2 C32,8 22,34 7,36 C-8,34 -18,8 -28,-2Z', face: P('M7,-28 L-2,-12 L7,4 L16,-12Z', `fill="${MID}"`) + P('M-27,0 C-16,-2 -6,6 1,10 H13 C20,6 30,-2 41,0 C30,10 21,33 7,35 C-7,33 -16,10 -27,0Z', `fill="${L}"`) + P('M0,11 H14 Q13,19 7,19 Q1,19 0,11Z', `fill="${K}"`), my: 26, tail: P('M-22,-40 C-50,-30 -84,-50 -86,-92 C-70,-88 -50,-86 -42,-70 C-36,-58 -28,-54 -20,-56Z', ink(MID, 3)) + P('M-85,-90 C-74,-87 -66,-86 -58,-82 C-64,-70 -76,-68 -82,-72Z', `fill="${K}"`), belly: L },
  });
  const ribs = st3('M-42,-84 L-22,-80 L-40,-72Z M-43,-64 L-24,-60 L-42,-52Z M42,-84 L22,-80 L40,-72Z M43,-64 L24,-60 L42,-52Z');
  const roar = P('M-8,19 C0,23 14,23 22,19 C25,34 17,42 7,42 C-3,42 -11,34 -8,19Z', `fill="${K}"`) + P('M-3,21 l4,8 l4,-7Z M17,21 l-4,8 l-4,-7Z', `fill="${L}"`) + P('M0,37 q7,-8 14,0 q-7,5 -14,0Z', `fill="${RED}"`);
  const brows = P('M-16,-13 L1,-7 V-13 L-14,-20Z M30,-13 L13,-7 V-13 L28,-20Z', `fill="${K}"`);
  const look = ({ mad, gape, front = '', ...o }) => ({ ...o, ...(gape ? { mouth: 'none' } : {}), front: (mad ? brows : '') + (gape ? roar : '') + front });
  const tiger = (o = {}) => beast('tiger', { big: 1.5, deco: ribs, ...look(o) });
  const tface = (o = {}) => bhead('tiger', look(o));
  const beads = [[-24, -114], [-13, -103], [0, -99], [13, -102], [24, -113]].map(([x, y], i) => dot(x, y, 6.5, i % 2 ? L : RED, `stroke="${K}" stroke-width="2.2"`)).join('');
  const jackal = (o = {}) => beast('jackal', { big: 1.4, deco: beads, ...o });
  // ── 우리 ── 바닥 가운데 원점, 폭 380, 높이 330. door: 1 닫힘, 0 활짝 열림. inner 는 창살 뒤
  const cage = (inner = '', door = 1) => {
    const bars = (a, b, n) => Array.from({ length: n }, (_, i) => { const x = a + ((b - a) * i) / (n - 1); return line(`M${x},-300 V-20`, 15) + line(`M${x},-296 V-24`, 7, TAN); }).join('');
    const latch = P('M-26,-76 H26 V-54 H-26Z', ink(RED, 4)) + dot(0, -65, 5, K);
    return `${line('M-150,-290 V-30 M-90,-290 V-30 M90,-290 V-30 M150,-290 V-30', 6, MID, 'opacity=".5"')}${P('M-200,0 V-26 H200 V0Z', ink(MID, 5))}${inner}${bars(-184, -92, 2)}${door ? bars(0, 184, 3) + line('M-92,-270 H190 M-92,-36 H190', 9) : line('M184,-300 V-20', 18) + `<g transform="translate(184,0) skewY(14) scale(.55,1)">${bars(10, 174, 3)}${line('M4,-270 H180 M4,-36 H180', 10)}</g>`}${P('M-206,-324 H206 V-294 H-206Z', ink(MID, 5))}${door ? latch : ''}`;
  };
  // ── 나무·길 ──
  const crown = (l) => blob(l, MID, 3.4) + l.map(([x, y, r]) => line(`M${x - r * 0.5},${y} q10,-20 24,-22 M${x},${y + r * 0.4} q10,-20 24,-22 M${x + r * 0.2},${y - r * 0.3} q10,-20 24,-22`, 4, L, 'opacity=".7"')).join('');
  const banyan = (face = '') => `${line('M-250,-300 V0 M-190,-310 C-196,-200 -184,-100 -192,0 M190,-310 C196,-200 184,-100 194,0 M256,-300 V0 M-140,-300 C-146,-240 -138,-200 -142,-160 M136,-300 C142,-230 134,-190 140,-140', 13)}${P('M-110,8 C-80,-60 -90,-200 -120,-320 H120 C90,-200 80,-60 112,8 C70,-6 40,8 0,0 C-40,8 -76,-6 -110,8Z', ink(TAN, 6))}${line('M-70,-290 C-60,-250 -66,-230 -62,-210 M70,-290 C60,-250 66,-230 62,-210 M-60,-60 q6,20 -4,40 M58,-60 q-4,20 6,40', 5, MID)}${face}${crown([[-250, -360, 76], [-140, -400, 90], [0, -430, 100], [140, -400, 90], [250, -360, 76], [-70, -340, 60], [80, -340, 60]])}`;
  const oldFace = (s = 1, o = {}) => `<g transform="translate(${-7 * s},0) scale(${s})">${feat({ view: 'front', my: 16, old: true, nose: 'M7,-2 C0,6 0,10 7,10', brow: 'sad', mood: 'sad', ...o })}</g>`;
  const foot = (x, y, r, s = 1, c = K) => G(x, y, `<ellipse cx="0" cy="0" rx="13" ry="22" fill="${c}"/><ellipse cx="0" cy="28" rx="9" ry="11" fill="${c}"/>${[-11, -4, 3, 9].map((a, i) => dot(a, -29 + i * 2, 4.4, c)).join('')}`, s, 1, r);
  const hut = (x, y, s, o = 1) => G(x, y, `<g opacity="${o}">${P('M-90,0 V-80 H90 V0Z', ink(L, 4))}${P('M-120,-70 C-80,-130 -30,-160 0,-166 C30,-160 80,-130 120,-70Z', ink(MID, 4))}${line('M-60,-88 L-40,-126 M0,-84 V-150 M60,-88 L40,-126', 3, L)}${P('M-22,0 V-56 H22 V0Z', ink(K, 2))}</g>`, s);
  const kid = (o = {}) => doll({ sit: true, w: 0.92, h: 0.72, c: MID, c2: L, face: 'kid', hair: 'kid', blush: true, mood: 'happy', ...o });
  return [
    // 착한 브라만, 가르치는 학자
    { ko: [0, 1], en: [0, 1], sky: 'day', light: [0.5, 0.4], draw: () => at.step === 0 ? `${st.mtRidge({ op: 0.25, y: 470 })}${G(150, 470, st.treePalm({ op: 0.5 }), 0.7)}${G(1080, 480, st.treePalm({ op: 0.5 }), 0.8)}${P('M-40,470 H1240 V715 H-40Z', ink(TAN, 5))}${hut(260, 500, 1)}${hut(520, 480, 0.7)}${hut(960, 505, 1.1)}${G(680, 640, brah({ walk: true, mood: 'happy', arm: [40, -100], hold: G(0, -8, book) }), 1.25)}`
      : `${G(980, 610, banyan(), 1.05)}${earth(610)}${G(620, 660, brah({ sit: true, mouth: 'open', arm: [64, -150], arm2: [-50, -110], hold2: G(-6, -10, book, 0.9) }), 1.65)}${[[150, 1.35, {}], [330, 1.35, { c: TAN, hair: 'plain', c2: MID }], [890, 1.3, { c: L, c2: MID, hair: 'messy' }]].map(([x, s, o], i) => G(x, 670, kid(o), s, x > 600 ? -1 : 1)).join('')}` },
    // 우리에 갇힌 호랑이의 애원
    { ko: [2, 3, 4, 5], en: [2, 3, 4, 5], sky: 'day', light: [0.5, 0.4], draw: () => { const s = at.step; return s === 0 ? `${G(1090, 480, st.treePalm({ op: 0.45 }), 0.9)}${st.mtRidge({ op: 0.25, y: 470 })}${P('M-40,480 H1240 V715 H-40Z', ink(TAN, 5))}${G(820, 600, cage(G(46, -26, tiger({ sit: true, mood: 'sad' }), 1.1)), 1)}${G(240, 620, brah({ walk: true, mood: 'surprise', mouth: 'oh', arm: [40, -100], hold: G(0, -8, book) }), 1.15)}`
      : s === 1 ? `${G(580, 350, tface({ mood: 'cry', eyes: 'big', brow: 'sad', mouth: 'smile' }), 5.4)}${[130, 340, 860, 1070].map((x) => line(`M${x},-20 V715`, 46) + line(`M${x},-20 V715`, 26, TAN)).join('')}${[340, 860].map((x) => oval(x, 560, 74, 50, TAN, 7) + line(`M${x - 26},556 v34 M${x},552 v42 M${x + 26},556 v34`, 6)).join('')}${N('호랑이', 610, 70)}`
        : s === 2 ? `${glow(560, 330, 280)}${G(520, 800, brah({ mood: 'smile', brow: 'sad', mouth: 'open', arm: [18, -132], arm2: [-30, -100], hold2: G(0, 0, book) }), 2.55)}${line('M860,-20 V715 M990,-20 V715 M1120,-20 V715', 34)}${line('M860,-20 V715 M990,-20 V715 M1120,-20 V715', 18, TAN)}${N('브라만', 515, 120)}`
          : `${earth(640)}${G(600, 660, cage(G(46, -26, tiger({ mood: 'happy', open: true, arm: [14, -120], arm2: [-14, -120] }), 1.3)), 1.55)}${N('호랑이', 600, 210)}`; } },
    // 빗장을 열자 뛰쳐나옴
    { ko: [6, 7], en: [6, 7], sky: 'day', light: [0.5, 0.4], draw: () => at.step === 0 ? `${P('M-40,520 H1240 V715 H-40Z', ink(TAN, 5))}${G(300, 620, cage('', 0), 1.25)}${G(720, 560, tiger({ mad: true, gape: true, arm: [96, -160], arm2: [-90, -170], lean: 22 }), 1.6)}${G(1090, 650, brah({ mood: 'surprise', mouth: 'oh', lean: -12, arm: [70, -160], arm2: [-60, -160] }), 1.05, -1)}${line('M500,330 l-50,-20 M490,400 h-60 M510,470 l-50,20', 8)}`
      : `${rays(610, 330, 300, 14, -200, 20, 54, K, 10)}${G(580, 340, tface({ mad: true, gape: true, mood: 'angry' }), 5.6)}${N('호랑이', 610, 60)}` },
    // 셋에게 물어보자
    { ko: [8, 9], en: [8, 8], sky: 'day', light: [0.5, 0.4], draw: () => at.step === 0 ? `${earth(620)}${G(400, 720, brah({ mood: 'smile', brow: 'angry', mouth: 'open', arm: [88, -150] }), 2.1)}${line('M574,342 L556,290 M586,338 V280 M598,342 L618,292', 17)}${line('M574,344 L556,290 M586,342 V280 M598,344 L618,292', 9, L)}${G(920, 680, tiger({ mood: 'smile', brow: 'up', mouth: 'flat' }), 1.6, -1)}${N('브라만', 390, 110)}`
      : `${earth(630)}${G(760, 760, tiger({ mood: 'smile', brow: 'up', mouth: 'grin', arm: [20, -118], arm2: [-60, -70], hd: -6 }), 2.4)}${G(260, 660, brah({ mood: 'sad', mouth: 'sad' }), 1.3)}${N('호랑이', 760, 110)}${N('브라만', 260, 290)}` },
    // 반얀나무
    { ko: [10, 11], en: [9, 9], sky: 'day', light: [0.5, 0.45], draw: () => at.step === 0 ? `${st.mtRidge({ op: 0.2, y: 520 })}${G(700, 590, banyan(G(0, -190, oldFace(2.3, { mouth: 'flat' }))), 1.08)}${earth(590)}${G(270, 640, brah({ mood: 'smile', mouth: 'open', hd: -10, arm: [70, -170] }), 0.95)}${G(120, 640, tiger({ mad: true, mouth: 'flat' }), 0.85)}`
      : `${P('M130,715 C210,520 200,200 110,-20 H890 C800,200 800,520 880,715Z', ink(TAN, 8))}${line('M220,80 C240,180 230,280 236,360 M790,80 C770,180 780,280 770,360 M330,-20 C340,40 336,80 340,110 M660,-20 C656,40 660,70 654,110 M300,560 q20,60 0,130 M700,560 q-20,60 4,130', 8, MID)}${G(500, 300, oldFace(6.2, { mouth: 'oh' }))}${line('M836,226 L1010,150', 34)}${P('M1000,122 L1034,160 L1010,176 L996,150 L982,168Z', ink(L, 4))}${line('M820,400 L1010,470', 30)}${P('M1000,440 L1030,470 L1006,496 L1000,470 L984,484Z', ink(L, 4))}${G(1110, 640, P('M0,0 L-60,-20 L-110,-10 M-60,-20 L-90,-50', `fill="none" stroke="${K}" stroke-width="14"`) + G(-100, -14, P('M0,0 C-10,-30 -40,-40 -60,-30 C-50,-8 -20,4 0,0Z', ink(MID, 3))))}${N('나무', 500, 70)}` },
    // 길
    { ko: [12, 13], en: [10, 10], sky: 'day', light: [0.5, 0.5], draw: () => at.step === 0 ? `${P('M-40,300 C200,270 500,300 700,280 C900,262 1100,290 1240,276 V715 H-40Z', ink(MID, 5))}${P('M560,292 C480,340 760,370 720,430 C680,500 380,510 420,715 H900 C860,560 960,500 930,420 C900,350 640,330 640,290Z', ink(L, 6))}${[[600, 330, -30], [690, 380, 30], [760, 450, 10], [640, 510, -20], [560, 590, -10], [700, 620, 8]].map(([x, y, r]) => foot(x, y, r, 0.6, TAN)).join('')}${G(240, 600, brah({ mood: 'smile', mouth: 'open', hd: 8, arm: [76, -120] }), 1.05)}${G(1060, 610, tiger({ mad: true, mouth: 'flat' }), 0.95, -1)}`
      : `${P('M-40,250 C260,230 500,280 760,240 C960,214 1100,240 1240,230 V715 H-40Z', ink(MID, 6))}${P('M420,250 C300,340 180,480 120,715 H1080 C1010,480 890,340 780,244Z', ink(L, 7))}${foot(330, 610, -10, 2, TAN)}${foot(870, 600, 12, 2, TAN)}${foot(480, 330, -6, 1.1, TAN)}${foot(730, 330, 8, 1.1, TAN)}${G(600, 460, oldFace(5, { eyes: 'dot', mouth: 'sad' }))}${line('M560,-20 L556,150 M660,-20 L650,150', 34)}${P('M516,150 H574 V178 H510Z M632,150 H692 L698,178 H632Z', ink(K, 2))}${N('길', 610, 290)}` },
    // 각오해라, 한 번만 더
    { ko: [14, 15], en: [11, 11], sky: 'dusk', light: [0.5, 0.4], draw: () => at.step === 0 ? `${earth(630)}${G(720, 770, tiger({ mad: true, gape: true, mood: 'angry', arm: [92, -160], arm2: [-92, -160], lean: 6 }), 2.4, -1)}${G(230, 670, brah({ mood: 'surprise', mouth: 'oh', lean: -10, arm: [60, -150], arm2: [-40, -150] }), 1.1)}${N('호랑이', 700, 100)}`
      : `${earth(630)}${G(420, 760, brah({ mood: 'sad', eyes: 'shut', mouth: 'open', sweat: true, arm: [88, -150], hd: 6 }), 2.2)}${line('M614,360 V304', 17)}${line('M614,364 V304', 9, L)}${G(920, 670, tiger({ mad: true, mouth: 'flat', arm: [40, -110], arm2: [-40, -110] }), 1.5, -1)}${N('브라만', 400, 110)}${N('호랑이', 920, 300)}` },
    // 꾀 많은 자칼
    { ko: [16, 17, 18], en: [12, 13, 13], sky: 'day', light: [0.4, 0.4], draw: () => { const s = at.step; return s === 0 ? `${G(1090, 500, st.treePalm({ op: 0.4 }), 1)}${st.mtRidge({ op: 0.25, y: 500 })}${P('M-40,500 H1240 V715 H-40Z', ink(TAN, 5))}<path d="M90,600 Q200,420 310,590 Q420,420 520,560" fill="none" stroke="${K}" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round"/>${G(600, 520, jackal({ mood: 'happy', arm: [70, -140], arm2: [-60, -140], walk: true, lean: 8 }), 1.35)}${G(880, 610, brah({ mood: 'sad' }), 0.9, -1)}${G(1060, 610, tiger({ mad: true, mouth: 'flat' }), 0.9, -1)}`
      : s === 1 ? `${G(580, 780, jackal({ mood: 'smile', eyes: 'big', brow: 'up', mouth: 'open', hd: 14, arm: [22, -128], arm2: [-50, -74] }), 2.9)}${line('M880,190 q0,-44 40,-44 q42,0 42,42 q0,28 -36,46 v26', 15)}${dot(926, 300, 11, K)}${N('자칼', 560, 90)}`
        : `${earth(620)}${G(300, 670, brah({ mood: 'smile', brow: 'sad', mouth: 'open', arm: [76, -140], arm2: [-60, -120] }), 1.5)}${G(700, 670, jackal({ mood: 'smile', brow: 'up', mouth: 'flat', hd: -18, arm: [20, -126] }), 1.55, -1)}${G(1010, 660, tiger({ mood: 'smile', brow: 'angry', eyes: 'up', mouth: 'flat' }), 1.2, -1)}${N('자칼', 690, 250)}` ; } },
    // 누가 우리 안에 있었나?
    { ko: [19, 20], en: [14, 15], sky: 'day', light: [0.5, 0.35], draw: () => at.step === 0 ? `${st.thought(G(270, 350, cage(G(46, -26, brah({ mood: 'sad' }), 0.95)), 0.72), { x: 270, y: 230, r: 170, from: [500, 380] })}${st.thought(G(930, 350, cage(G(46, -26, tiger({ sit: true, mood: 'sad' }), 1.1)), 0.72), { x: 930, y: 230, r: 170, from: [700, 380] })}${G(600, 740, jackal({ mood: 'smile', brow: 'up', mouth: 'open', hd: 10, arm: [70, -150], arm2: [-70, -150] }), 1.9)}${N('자칼', 600, 300)}`
      : `${G(1010, 640, cage('', 0), 1)}${earth(636)}${G(470, 760, tiger({ mad: true, gape: true, mood: 'angry', arm: [94, -140], arm2: [-60, -180] }), 2.3)}${N('호랑이', 480, 100)}` },
    // 호랑이가 제 발로 들어감
    { ko: [21, 22], en: [16, 17], sky: 'day', light: [0.5, 0.4], draw: () => at.step === 0 ? `${earth(620)}${G(560, 640, cage(G(30, -26, tiger({ mad: true, walk: true, mouth: 'open', arm: [-10, -100], arm2: [-80, -150] }), 1.2, -1), 0), 1.45)}${G(1050, 660, jackal({ mood: 'smile', arm: [20, -126], hd: 8 }), 1.1, -1)}`
      : `${earth(620)}${G(330, 640, cage(G(-60, -26, tiger({ mood: 'smile', brow: 'up', mouth: 'flat' }), 1.15), 0), 1.2)}${G(860, 720, jackal({ mood: 'smile', brow: 'up', mouth: 'open', hd: -8, arm: [94, -140], arm2: [-40, -76] }), 2, -1)}${N('자칼', 850, 200)}` },
    // 철커덕
    { ko: [23, 24, 25], en: [18, 19, 20], sky: 'day', light: [0.5, 0.4], draw: () => { const s = at.step; return s === 0 ? `${G(420, 660, cage(G(-50, -26, tiger({ mood: 'surprise', mouth: 'oh' }), 1.2)), 1.6)}${earth(650)}${G(650, 730, brah({ mood: 'smile', mouth: 'open', arm: [104, -94], arm2: [-40, -90] }), 1.75, -1)}${rays(436, 556, 56, 5, 60, 240, 26, RED, 8)}${N('브라만', 650, 200)}`
      : s === 1 ? `${G(1060, 640, cage(G(46, -26, tiger({ mood: 'surprise' }), 1.15)), 0.85)}${earth(640)}${G(470, 770, jackal({ mood: 'laugh', hd: -8, arm: [70, -150], arm2: [-30, -76] }), 2.6)}${N('자칼', 460, 90)}`
        : `${G(580, 350, tface({ mad: true, gape: true, mood: 'surprise', brow: 'none' }), 5.2)}${[110, 330, 870, 1090].map((x) => line(`M${x},-20 V715`, 46) + line(`M${x},-20 V715`, 26, TAN)).join('')}${[330, 870].map((x) => oval(x, 560, 74, 50, TAN, 7) + line(`M${x - 26},556 v34 M${x},552 v42 M${x + 26},556 v34`, 6)).join('')}${N('호랑이', 610, 70)}`; } },
    // 옛이야기로 전해 옴
    { ko: [26, 27], en: [21, 22], sky: 'dusk', light: [0.5, 0.45], draw: () => at.step === 0 ? `${hut(960, 560, 1.7, 0.5)}${earth(620)}${glow(560, 560, 200, 0.5)}${G(560, 640, P('M-34,0 C-46,-20 46,-20 34,0Z', ink(MID, 4)) + A(P('M0,-14 C-16,-30 -4,-46 2,-62 C16,-44 16,-28 0,-14Z', ink(RED, 3)), { s: [1, 0.86] }), 1.2)}${G(330, 670, doll({ sit: true, w: 1.2, c: MID, c2: MID, face: 'round', old: true, hair: 'plain', mood: 'happy', mouth: 'open', arm: [66, -150], arm2: [-40, -96], deco: P('M-24,-154 C-30,-120 -10,-104 30,-98 L28,-116 C8,-122 0,-140 4,-156Z', ink(L, 2.4)) }), 1.6)}${G(790, 670, kid({}), 1.4, -1)}${G(970, 670, kid({ c: TAN, hair: 'messy' }), 1.35, -1)}`
      : `${st.sunset(600, 430, 110)}${st.farRoad({ x: 600, y: 430, w: 300, bend: 60, posts: '' })}${G(520, 640, brah({ walk: true, mood: 'happy', arm: [40, -100], hold: G(0, -8, book) }), 1.2)}${G(730, 640, jackal({ walk: true, mood: 'happy' }), 1.15, -1)}` },
  ];
};
