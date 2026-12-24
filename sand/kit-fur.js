// 모래그림 부품: 앞얼굴 동물 인형(오즈·정글북이 같이 씀). kit-city.js 의 사람 인형과 나란히 서게 같은 굵기의 선으로 그림
//   const fur = furs(C);  const lion = fur('사자', { 모습 });  lion(x, y, 크기, { pose, mood, n: 1 이름표, … }, -1 이면 왼쪽)
// ■ pose sit 앞보고 앉음(키 205) · walk 네 발 걷기(오른쪽) · lie 엎드림 · up 두 발로 섬(kit-city fig 옵션 arm·arm2·hold 그대로)
//   mood smile laugh talk roar sad cry mad sleep wow sly sleepy tight kind flat · look [x, y] · open 입 크기 · rot 기울임 · still 다리 멈춤 · limp 앞다리 하나를 듦 · paw [x, y] 앉아서 든 앞발
// ■ 모습 c 털 · c2 배 · mz 주둥이 · ol 윤곽(짙은 털은 L) · ec 눈썹·감은 눈 색 · ear round·point·big·mouse·flop · fw ft fc 얼굴 · hs 머리 배율 · back 얼굴 뒤 · mark 얼굴 무늬 · on·side·lay 앉은·걷는·엎드린 몸 무늬 · tip 꼬리 끝 · fat 몸 너비 · whisk 수염 · sn 주둥이 배율
export default (C) => {
  const { K, L, A, N, G, P, dot, list, fig, TAN, MID, PALE } = C;
  const ln = (d, sw = 5, c = K) => P(d, `fill="none" stroke="${c}" stroke-width="${sw}"`);
  return (name, v = {}) => {
    const { c = TAN, c2 = PALE, mz = PALE, ol = K, ec = ol === K ? K : L, ear = 'round', fw = 44, ft = 38, fc = 40, hs = 1, back = '', mark = '', on = '', side = '', lay = '', tip = '', fat = 1, tail = 11, whisk = 0, ly = -46, e = 18, top = '', far = c, lw = 21, sn = 1 } = v;
    const bx = (d, f = c, w = 5) => P(d, `fill="${f}" stroke="${ol}" stroke-width="${w}"`);
    const ov = (x, y, rx, ry, f = c, w = 5) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${ol}" stroke-width="${w}"/>`;
    const tube = (d, w, f = c) => ln(d, w + 9, ol) + ln(d, w, f);
    const M = { smile: ['dot', 'none', 'smile'], laugh: ['happy', 'none', 'open'], talk: ['dot', 'up', 'open'], roar: ['dot', 'mad', 'roar'], sad: ['dot', 'sad', 'sad'], cry: ['tight', 'sad', 'wail'], mad: ['dot', 'mad', 'flat'], sleep: ['shut', 'none', 'smile'], wow: ['wide', 'up', 'oh'], sly: ['half', 'mad', 'smirk'], sleepy: ['half', 'up', 'smile'], tight: ['tight', 'mad', 'flat'], kind: ['happy', 'none', 'smile'], flat: ['dot', 'none', 'flat'] };
    const EAR = {
      round: [-1, 1].map((q) => ov(q * (fw - 9), -ft + 5, 16, 16) + dot(q * (fw - 9), -ft + 5, 8, c2)).join(''),
      point: [-1, 1].map((q) => bx(`M${q * (fw + 1)},-8 L${q * (fw + 4)},${-ft - 32} L${q * 8},${-ft + 4}Z`) + P(`M${q * (fw - 6)},-20 L${q * (fw - 2)},${-ft - 14} L${q * 20},${-ft + 6}Z`, `fill="${c2}"`)).join(''),
      big: [-1, 1].map((q) => ov(q * (fw + 5), 0, 17, 18) + dot(q * (fw + 5), 0, 9, c2)).join(''),
      mouse: [-1, 1].map((q) => ov(q * (fw + 4), -ft - 4, 25, 26) + dot(q * (fw + 4), -ft - 3, 14, c2)).join(''),
      flop: '',
    }[ear];
    const flop = ear === 'flop' ? [-1, 1].map((q) => bx(`M${q * 18},${-ft - 2} C${q * 40},${-ft - 18} ${q * (fw + 16)},-20 ${q * (fw + 8)},12 C${q * (fw - 4)},16 ${q * (fw - 8)},-10 ${q * 18},${-ft - 2}Z`)).join('') : '';
    const head = (o = {}) => {
      const m = M[o.mood || 'smile'], E = o.eyes || m[0], B = o.brow || m[1], T = o.mouth || m[2], [lx, ly] = o.look || [0, 0], ey = -5;
      const eye = (q) => { const x = q * e; return { dot: `<ellipse cx="${x}" cy="${ey}" rx="9.5" ry="10.5" fill="${L}" stroke="${K}" stroke-width="4"/>${dot(x + lx * 4, ey + ly * 4, 5.4)}`, wide: `<ellipse cx="${x}" cy="${ey}" rx="12.5" ry="14" fill="${L}" stroke="${K}" stroke-width="4"/>${dot(x + lx * 5, ey + ly * 4, 4.6)}`, half: `<ellipse cx="${x}" cy="${ey}" rx="9.5" ry="10" fill="${L}" stroke="${K}" stroke-width="4"/>${dot(x + lx * 4, ey + 3, 4.8)}${P(`M${x - 12},${ey} a12,12 0 0 1 24,0Z`, `fill="${c}"`)}${ln(`M${x - 11},${ey} h22`, 4.6, ec)}`, happy: ln(`M${x - 9},${ey + 4} q9,-14 18,0`, 5, ec), shut: ln(`M${x - 9},${ey} q9,9 18,0`, 5, ec), tight: ln(`M${x + q * 8},${ey - 7} L${x - q * 6},${ey} L${x + q * 8},${ey + 7}`, 5, ec) }[E]; };
      const br = (q) => { const x = q * e, y = ey - 18; return { none: '', up: ln(`M${x - 8},${y - 1} q8,-6 16,0`, 4.6, ec), sad: ln(`M${x + q * 9},${y + 4} L${x - q * 6},${y - 5}`, 4.6, ec), mad: ln(`M${x + q * 10},${y - 5} L${x - q * 7},${y + 6}`, 5.4, ec) }[B]; };
      const big = ['open', 'roar', 'wail', 'oh'].includes(T), k2 = K;
      const mo = { smile: ln('M-13,22 Q-7,31 0,24 Q7,31 13,22 M0,24 V16', 4, k2), smirk: ln('M-8,28 Q6,32 16,20 M0,26 V16', 4.4, k2), flat: ln('M-11,27 Q0,22 11,27 M0,24 V16', 4, k2), sad: ln('M-11,31 Q0,20 11,31 M0,24 V16', 4, k2), open: P('M-13,24 Q0,28 13,24 Q12,42 0,42 Q-12,42 -13,24Z', `fill="${k2}"`), oh: `<ellipse cy="32" rx="8" ry="10" fill="${k2}"/>`, wail: P('M-14,40 C-14,20 14,20 14,40 Q0,34 -14,40Z', `fill="${k2}"`), roar: P('M-20,22 Q0,28 20,22 C20,54 -20,54 -20,22Z', `fill="${k2}"`) + P('M-15,25 l4,11 l5,-9Z M15,25 l-4,11 l-5,-9Z', `fill="${L}"`) }[T];
      return `${back}${EAR}${C.skull(fw, ft, fc, 0.72, c).replace(`stroke="${K}"`, `stroke="${ol}"`)}${mark}<g transform="translate(0,${((sn - 1) * -8).toFixed(1)}) scale(${sn})">${big ? ov(0, T === 'roar' ? 34 : 31, T === 'roar' ? 27 : 20, T === 'roar' ? 19 : 15, mz, 4) : ''}${ov(0, 19, 25, 16, mz, 4)}${mo}${P('M-11,7 Q0,2 11,7 Q8,17 0,18 Q-8,17 -11,7Z', `fill="${K}"`)}</g>${eye(-1)}${eye(1)}${br(-1)}${br(1)}${whisk ? ln('M-24,18 L-52,12 M-24,24 L-50,27 M24,18 L52,12 M24,24 L50,27', 3, ec) : ''}${flop}${o.mood === 'cry' ? [-1, 1].map((q) => P(`M${q * 26},8 q8,12 0,17 q-8,-5 0,-17Z`, `fill="${L}" stroke="${K}" stroke-width="3"`)).join('') : ''}${top}${o.hat || ''}`;
    };
    const H = (x, y, o) => `<g transform="translate(${x},${y}) scale(${hs}) rotate(${o.hd || 0})">${head(o)}</g>`;
    const paw = (x, y, w = 16) => ov(x, y, w, 9.5) + ln(`M${x - 5},${y + 5} v-5 M${x + 5},${y + 5} v-5`, 3, ec);
    const POSE = {
      sit: (o) => { const w = fat, t = `M${38 * w},-14 C${100 * w},-4 ${108 * w},-52 ${84 * w},-80`; return `${tail ? tube(t, tail) + G(84 * w, -80, tip) : ''}${[-1, 1].map((q) => ov(q * 44 * w, -22, 22, 22)).join('')}${bx(`M${-44 * w},-8 C${-62 * w},-60 ${-42 * w},-124 0,-126 C${42 * w},-124 ${62 * w},-60 ${44 * w},-8 Q0,4 ${-44 * w},-8Z`)}<ellipse cx="0" cy="-70" rx="${24 * w}" ry="36" fill="${c2}"/>${on}${[-1, 1].map((q) => (q > 0 && o.paw ? '' : tube(`M${q * 18 * w},-62 V-12`, lw) + paw(q * 19 * w, -8))).join('')}${paw(-50 * w, -7, 18)}${paw(50 * w, -7, 18)}${H(0, -152, o)}${o.paw ? ((d) => tube(d, lw) + ov(o.paw[0], o.paw[1], lw * 0.8, lw * 0.8) + ln(d, lw - 1, c) + (o.hold ? G(o.paw[0], o.paw[1], o.hold) : ''))(`M${32 * w},-92 Q${((32 * w + o.paw[0]) / 2 + 14).toFixed(1)},${((-80 + o.paw[1]) / 2 + 12).toFixed(1)} ${o.paw[0]},${o.paw[1]}`) : ''}`; },
      walk: (o) => { const leg = (x, q, f) => { const g = tube(`M${x},-58 L${x + 2},-12`, lw, f) + ov(x + 7, -8, 17, 9, f); return o.still ? g : A(g, { o: [x, -58], r: [-13 * q, 13 * q] }); }; const front = o.limp ? tube('M52,-60 L72,-38 L62,-20', lw) + ov(64, -18, 13, 9) : leg(52, -1, c); return `${leg(-46, -1, far)}${leg(30, 1, far)}${tail ? tube(o.low ? 'M-78,-84 C-104,-76 -96,-30 -124,-20' : 'M-78,-88 C-124,-84 -112,-130 -134,-146', tail) + G(...(o.low ? [-124, -20] : [-134, -146]), tip) : ''}${bx(`M-78,-98 C-56,-118 36,-120 62,-108 C88,-92 80,-48 54,-44 C10,${-40 + (fat - 1) * 30} -40,${-40 + (fat - 1) * 30} -64,-44 C-92,-52 -96,-82 -78,-98Z`)}${side}${leg(-66, 1, c)}${front}${H(74, o.dip ? -86 : -132, o)}`; },
      lie: (o) => `${tail ? tube('M-82,-14 C-130,-20 -136,-52 -112,-64', tail) + G(-112, -64, tip) : ''}${bx('M-92,-3 C-108,-62 -52,-84 -6,-78 C44,-76 74,-46 70,-3Z')}${lay}${ov(-58, -22, 30, 22)}${ov(-34, -7, 24, 9)}${H(66, ly, o)}${paw(44, -8, 20)}${paw(92, -8, 20)}`,
      up: (o) => `${tail && !o.notail ? tube('M20,-40 C80,-30 96,-60 80,-96', tail) + G(80, -96, tip) : ''}${fig({ w: 25 * fat, hw: 31 * fat, leg: 34, tor: 66, lw: 21, aw: 18, sleeve: 100, hy: -32, hs, ...o, c, c2: c, cl: c, foot: c, belly: `<ellipse cx="0" cy="-62" rx="${20 * fat}" ry="28" fill="${c2}"/>${o.belly || ''}`, head: '@@' }).replaceAll(ol === K ? '\0' : `stroke="${K}"`, `stroke="${ol}"`).replace('@@', () => head(o))}`,
    };
    const tall = { sit: 152 + 52 * hs, walk: 132 + 50 * hs, lie: 46 + 52 * hs, up: 134 + 48 * hs }, dx = { sit: 0, walk: 74, lie: 66, up: 0 };
    const f = (x, y, s = 1, o = {}, flip = 1) => { const p = o.pose || 'sit'; return `${G(x, y, POSE[p](o), s, flip, o.rot || 0)}${o.n ? N(name, Math.round(x + dx[p] * s * flip), Math.max(56, Math.round(y - s * tall[p]) - 12)) : ''}`; };
    f.head = (x, y, s = 1, o = {}, flip = 1) => `${G(x, y, head(o), s, flip, o.rot || 0)}${o.n ? N(name, x, Math.max(56, Math.round(y - s * (ft + 34)))) : ''}`; // 머리만
    return f;
  };
};
