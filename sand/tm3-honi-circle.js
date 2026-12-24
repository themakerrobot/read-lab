// 원을 그린 호니(탈무드). ko·en: 단계마다 시작하는 본문 줄 번호
// 호니 — 바람에 날린 듯 옆으로 휘어 끝이 도르르 말린 긴 희끗한 수염, 부스스한 머리에 끈 하나, 치솟은 짙은 눈썹, 가슴에 동그라미 무늬, 맨발, 키보다 큰 막대기
// 아이 — 머리꼭지에 하나로 묶은 야자수 머리, 통통한 볼, 늘 안고 다니는 빈 사발    농부 — 산처럼 넓은 어깨, 네모난 턱의 까칠한 수염, 목에 두른 수건, 걷어 올린 바지
// 아주머니 — 키가 껑충하고 목이 긺, 둥근 귀고리, 길게 늘어진 줄무늬 머릿수건    곳 — 갈라진 땅과 밀밭, 우물. 빨강은 해에만(비 온 뒤에는 순한 해)
import stage from './kit-stage.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, at, fist, feat } = k;
  const TAN = '#c8a05a', MID = '#7d5a30', st = stage(k);
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 3) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const dot = (x, y, r, c = L, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
  const oval = (x, y, rx, ry, c = L, sw = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(c, sw)}/>`;
  const blob = (l, c, sw = 2.6) => l.map(([x, y, r]) => dot(x, y, r, c, `stroke="${K}" stroke-width="${sw * 2}"`)).join('') + l.map(([x, y, r]) => dot(x, y, r, c)).join('');
  const sleeve = (c) => P('M-30,-12 L10,-10 L8,40 C-6,44 -20,42 -28,36Z', ink(c, 3));
  // 사람 하나: 발끝 원점. flare 치마폭 0~1, slv 넓은 소매 빛깔, bare 맨발, btn 단추. skirt 치마/바지, c 윗옷·c2 아래옷 짙기, w 너비, h 몸 길이, sit·kneel·walk, arm·arm2 손끝, hold·hold2 든 것, back·front·hat 머리 뒤·얼굴 위·쓰개, deco 몸 위 장식
  const doll = (o = {}) => {
    const { skirt = true, c = K, c2 = c, w = 1, h = 1, arm = [44, -92], arm2 = [-44, -92], hold = '', hold2 = '', hd = 0, lean = 0, walk = false, sit = false, kneel = false, big = 1.5, back = '', front = '', hat = '', deco = '', low = '', ruff = '', hose = L, flare = 1, btn = true, slv, tuck = false, bare = false, sk = L, ...f } = o;
    const ed = (q) => (q === K ? `fill="${K}" stroke="${L}" stroke-width="2" stroke-linejoin="round"` : ink(q, 3.2)), sm = (q) => (q === K ? L : K);
    const limbO = (s, e, hd2, it) => {
      const [dx, dy] = [e[0] - s[0], e[1] - s[1]], d = Math.hypot(dx, dy) || 1, b = Math.sqrt(Math.max(0, 74 * 74 - d * d)) * 0.6, q = (Math.abs(dx / d) < 0.62 ? s[0] * -dy > 0 : dx > 0) ? 1 : -1, m = [s[0] + dx / 2 - (dy / d) * b * q, s[1] + dy / 2 + (dx / d) * b * q];
      const r = `M${s} Q${m[0].toFixed(1)},${m[1].toFixed(1)} ${e}`;
      return `${it ? G(e[0], e[1], it) : ''}${line(r, 21, c === K ? L : K)}${line(r, c === K ? 17 : 15, c)}${fist(e[0], e[1], 9.5).replaceAll(L, sk)}`;
    };
    const dn = sit || kneel ? 42 : 0, W = (x) => +(x * w).toFixed(1);
    const shoe = (x, y = 0) => P(`M${x - 9},${y - 12} H${x + 8} C${x + 18},${y - 10} ${x + 24},${y - 6} ${x + 22},${y} H${x - 10}Z`, bare ? ink(sk, 2.8) : ed(K));
    const leg = (x, r) => { const d = P(`M${x - 8},-48 H${x + 8} L${x + 7},-8 H${x - 7}Z`, ink(hose === L ? sk : hose, 2.8)) + P(`M${x - 13},-76 H${x + 13} L${x + 11},-34 H${x - 11}Z`, ed(c2)) + shoe(x); return walk ? A(d, { o: [x * 0.3, -70], r }) : d; };
    const under = skirt
      ? (dn ? P(`M${W(-18)},-58 C${W(-54)},-50 ${W(-64)},-20 ${W(-62)},0 H${W(68)} C${W(72)},-26 ${W(56)},-54 ${W(20)},-58Z`, ed(c2)) + line(`M${W(-20)},-44 C${W(-32)},-30 ${W(-34)},-18 ${W(-34)},-8 M${W(16)},-46 C${W(34)},-34 ${W(38)},-20 ${W(38)},-8`, 2.6, sm(c2))
        : (walk ? A(shoe(-20), { o: [0, -60], r: [-10, 10] }) + A(shoe(16), { o: [0, -60], r: [10, -10] }) : shoe(-22) + shoe(14)) + P(`M${W(-18)},-100 C${W(-30 - 12 * flare)},${-72 - 12 * flare} ${W(-36 - 24 * flare)},-34 ${W(-40 - 22 * flare)},-7 C${W(-20 - 10 * flare)},1 ${W(20 + 10 * flare)},1 ${W(41 + 21 * flare)},-7 C${W(38 + 22 * flare)},-34 ${W(33 + 11 * flare)},${-72 - 12 * flare} ${W(20)},-100Z`, ed(c2)) + (flare > 0.5 ? line(`M${W(-9)},-90 C${W(-24)},-62 ${W(-32)},-34 ${W(-32)},-10 M${W(10)},-90 C${W(24)},-62 ${W(34)},-34 ${W(34)},-10`, 2.6, sm(c2)) : line(`M${W(-4)},-98 C${W(8)},-66 ${W(14)},-34 ${W(12)},-4`, 2.6, sm(c2))))
      : sit ? line('M-6,-46 H40 V-22', 27, sm(c2)) + line('M-6,-46 H40 V-22', 23, c2) + line('M40,-18 V-8', 15, K) + line('M40,-18 V-8', 10, hose) + shoe(40)
        : kneel ? line('M-6,-44 L-12,-10 L-46,-8', 25, sm(c2)) + line('M-6,-44 L-12,-10 L-46,-8', 21, c2) + line('M6,-46 L42,-44 V-10', 25, sm(c2)) + line('M6,-46 L42,-44 V-14', 21, c2) + shoe(40)
          : leg(-14, [-16, 14]) + leg(14, [14, -16]);
    const top = skirt ? P(`M${W(-20)},-150 C${W(-28)},-130 ${W(-22)},-110 ${W(-18)},-96 H${W(20)} C${W(24)},-110 ${W(30)},-130 ${W(22)},-150 C10,-157 -8,-157 ${W(-20)},-150Z`, ed(c))
      : P(`M${W(-22)},-150 C${W(-32)},-126 ${W(-34)},-96 ${W(-42)},${dn ? -78 : -52} H${W(44)} C${W(36)},-96 ${W(34)},-126 ${W(24)},-150 C10,-157 -8,-157 ${W(-22)},-150Z`, ed(c)) + line(`M2,-146 V${dn ? -82 : -56}`, 2.6, sm(c)) + (btn ? [-134, -116, -98].map((y) => dot(9, y, 2.8, sm(c))).join('') : '');
    // tuck: 긴 수염이 앞팔을 덮음(손이 얼굴에 닿는 자세는 빼고)
    const near = (t) => (t === (tuck && !(arm[1] < -155 && arm[0] < 62)) ? limbO([W(18), -140], arm, 0, (slv ? sleeve(slv) : '') + hold) : '');
    return `<g transform="scale(1,${h})">${under}${low}<g transform="translate(0,${dn}) rotate(${lean},0,-98)">${limbO([W(-17), -140], arm2, 0, (slv ? `<g transform="scale(-1,1)">${sleeve(slv)}</g>` : '') + hold2)}${top}${deco}${near(true)}<g transform="translate(-2,-187) scale(${big},${+(big / h).toFixed(3)}) rotate(${hd - lean * 0.5})">${k.head({ view: 'front', hair: 'none', ...f }, { back: '<!--b-->', front: '<!--f-->', hat: '<!--h-->' }).replaceAll(L, sk).replace('<!--b-->', () => back).replace('<!--f-->', () => front).replace('<!--h-->', () => hat)}</g>${ruff}${near(false)}</g></g>`;
  };
  const S = (ko, en, sky, light, ...f) => ({ ko, en, sky, light, draw: () => f[at.step]() });
  // 인물 하나와 이름표: hh 는 머리 꼭대기 높이
  const who = (name, x, y, s, svg, flip = 1, hh = 255, dx = 0) => G(x, y, svg, s, flip) + N(name, Math.round(x + dx * s * flip), Math.max(34, Math.round(y - hh * s)));
  // 수염 위에 얹는 입
  const lips = (m = 'smile', c = K, y = 20) => ({ smile: line(`M0,${y} q7,6 14,0`, 2.4, c), flat: line(`M2,${y + 2} h10`, 2.4, c), sad: line(`M1,${y + 4} q6,-6 12,0`, 2.4, c), open: P(`M-1,${y - 2} Q7,${y} 15,${y - 2} Q14,${y + 9} 7,${y + 9} Q0,${y + 9} -1,${y - 2}Z`, `fill="${c}"`), laugh: P(`M-4,${y - 3} Q7,${y + 1} 18,${y - 3} Q17,${y + 12} 7,${y + 12} Q-3,${y + 12} -4,${y - 3}Z`, `fill="${c}"`), oh: oval(7, y + 3, 4.6, 6, c, 0) })[m] || '';
  const heart = (x, y, s = 1) => A(G(x, y, P('M0,14 C-22,-4 -16,-20 0,-10 C16,-20 22,-4 0,14Z', ink(RED, 3)), s), { t: [[0, 0], [0, -12]] });
  const drop = (x, y, s = 1, c = L) => G(x, y, P('M0,-16 C10,-2 10,12 0,12 C-10,12 -10,-2 0,-16Z', ink(c, 3)), s);
  const land = (y = 580, c = TAN, m = MID) => P(`M-40,${y} C200,${y - 14} 420,${y + 10} 660,${y - 4} C880,${y - 12} 1060,${y + 8} 1240,${y - 6} V715 H-40Z`, ink(c, 5)) + line(`M90,${y + 40} h60 M520,${y + 52} h80 M930,${y + 38} h70`, 4, m);
  const olive = (x, y, s, op = 1) => G(x, y, st.treeOlive({ op }), s);
  const jud = (y = 470, o = 0.5) => `<g opacity="${o}">${P(`M-40,${y} C120,${y - 130} 260,${y - 120} 400,${y - 50} C520,${y - 150} 720,${y - 160} 860,${y - 60} C980,${y - 120} 1120,${y - 110} 1240,${y - 40} V${y + 60} H-40Z`, ink(TAN, 4))}</g>`;
  const plip = (x, y0, y1, s = 1) => A(drop(x, 0, s), { t: [[0, y0], [0, y1]] });
  const veil = (c, len = 50) => ({ back: P(`M-24,-6 C-44,8 -42,${len - 10} -46,${len} L-12,${len - 6} L-10,0Z M30,-6 C50,8 48,${len - 10} 52,${len} L18,${len - 6} L16,0Z`, ink(c, 2.6)), hat: P('M-26,12 C-34,-28 -12,-38 4,-38 C22,-38 42,-28 34,12 C30,-10 20,-20 4,-20 C-10,-20 -20,-10 -26,12Z', ink(c, 2.6)) });
  const wall = (x0, y0, x1, y1, c = L, sw = 5) => { let d = ''; for (let y = y0 + 44, i = 0; y < y1 - 8; y += 46, i++) for (let x = x0 + 26 + (i % 2) * 58; x < x1 - 50; x += 128) d += `M${x},${y} h42 `; return `${P(`M${x0},${y0} H${x1} V${y1} H${x0}Z`, ink(c, sw))}${line(d || 'M0,0', 3.4, MID)}`; };
  const arch = (x, y, w, h, c = K, sw = 5) => P(`M${x - w / 2},${y} V${y - h + w / 2} A${w / 2},${w / 2} 0 0 1 ${x + w / 2},${y - h + w / 2} V${y}Z`, ink(c, sw));
  const home = (x, y, s = 1, { o = 1, c = L, stair = true, f = 1, up = true } = {}) => G(x, y, `<g opacity="${o}">${up ? wall(-20, -300, 120, -190, c, 4) + P('M-28,-300 H128 V-316 H-28Z', ink(TAN, 4)) + arch(50, -210, 34, 56, MID, 3.4) : ''}${wall(-150, -190, 150, 0, c, 4)}${P('M-160,-190 H160 V-208 H-160Z', ink(TAN, 4))}${arch(-60, 0, 74, 126, MID, 4)}${stair ? P('M40,0 V-30 H68 V-60 H96 V-90 H124 V-120 H150 V0Z', ink(TAN, 4)) : arch(72, -70, 44, 64, MID, 3.4)}</g>`, s, f);
  const dark = (o = 0.4) => P('M-40,-20 H1240 V715 H-40Z', `fill="${K}" opacity="${o}"`);
  const bob = (s, d = 10) => A(s, { t: [[0, 0], [0, -d]] });
  // 머리만(누운 얼굴·아주 가까운 얼굴). 인물 옵션을 그대로 받음
  const face = ({ back = '', front = '', hat = '', ...o }) => k.head({ view: 'front', hair: 'none', ...o }, { back, front, hat });
  // ── 사람들 ──
  const GR = '#a08a66';
  const HW = '#eadcbc';
  const swirl = P('M-20,4 C-28,26 -20,50 2,57 C26,64 52,60 62,42 C68,26 54,14 44,24 C38,34 48,42 54,34 C52,48 36,46 32,30 C31,20 30,12 28,4 C22,13 14,11 7,10 C0,11 -12,13 -20,4Z', ink(HW, 2.8)) + line('M-12,24 C-10,38 2,48 18,50 M0,28 C4,38 14,44 28,48', 2.2, MID);
  const wild = blob([[-24, 6, 8], [-28, -4, 9], [-26, -16, 9], [-17, -26, 10], [-4, -32, 10], [10, -32, 10], [23, -26, 10], [32, -16, 9], [34, -4, 9], [30, 6, 7]], HW, 2.6);
  const honi = ({ m = 'smile', ...o } = {}) => doll({ bare: true, w: 1.05, h: 1.08, flare: 0.5, c: MID, c2: MID, face: 'egg', brow: 'M-9,-9 Q-4,-18 4,-11 M11,-12 Q18,-20 25,-11', back: wild, hat: P('M-17,-13 C-6,-22 14,-23 24,-15 L23,-22 C12,-29 -6,-29 -16,-20Z', ink(L, 2.4)), low: o.sit || o.kneel ? '' : line('M-46,-26 Q0,-12 48,-26', 6, L), deco: line('M-19,-103 Q0,-95 21,-103', 6, L) + dot(-6, -126, 9, L, `stroke="${K}" stroke-width="2.2"`) + dot(-6, -126, 4, TAN, `stroke="${K}" stroke-width="2"`), ...o, mouth: 'none', front: swirl + lips(m, K, 19) });
  const stick = line('M0,118 V-120', 9);
  const palmH = line('M4,-26 C0,-38 -14,-46 -24,-38 M4,-26 C4,-44 -6,-54 -14,-56 M4,-26 C6,-44 14,-54 22,-54 M4,-26 C10,-38 22,-44 32,-36', 7) + P('M-3,-31 h14 v8 h-14Z', ink(L, 2));
  const kid = (o = {}) => doll({ tuck: true, skirt: true, bare: true, w: 0.86, h: 0.64, flare: 0.6, c: L, c2: L, face: 'round', hair: 'kid', cheek: false, blush: false, hat: palmH, deco: line('M-18,-104 H20', 6, MID), low: line('M-40,-20 Q0,-10 40,-20', 5, MID), ...o });
  const bowl = (s = 1, fill = '') => `<g transform="scale(${s})">${P('M-30,-18 H30 C30,8 16,18 0,18 C-16,18 -30,8 -30,-18Z', ink(TAN, 3))}<ellipse cx="0" cy="-18" rx="30" ry="8" ${ink(fill || K, 2.6)}/></g>`;
  const stub = P('M-20,8 L-14,24 H20 L26,8 C20,14 14,13 8,12 C0,12 -12,14 -20,8Z', `fill="${MID}" opacity=".55"`) + line('M-14,16 v5 M-6,20 v5 M4,24 v4 M14,20 v5 M21,16 v5', 2);
  const farm = (o = {}) => doll({ skirt: false, btn: false, w: 1.5, h: 1, c: TAN, c2: MID, face: 'M-22,-12 C-22,-26 28,-26 28,-12 L28,12 C28,24 18,27 3,27 C-12,27 -22,24 -22,12Z', brow: 'thick', front: stub, hat: P('M-25,-9 C-30,-30 -12,-38 4,-38 C22,-38 38,-30 31,-9 C18,-19 -10,-19 -25,-9Z', ink(L, 2.8)) + P('M28,-16 C44,-18 50,-6 46,6 L36,0 L28,-8Z', ink(L, 2.4)), deco: P('M-26,-154 C-10,-140 12,-140 28,-154 L20,-128 L2,-118 L-16,-130Z', ink(L, 2.6)), ...o });
  const vl = veil(L, 76);
  const lady = (o = {}) => doll({ w: 0.84, h: 1.2, flare: 0.5, c: MID, c2: MID, face: 'slim', brow: 'soft', back: vl.back + line('M-44,52 l28,-4 M-45,62 l28,-4 M50,52 l-28,-4 M51,62 l-28,-4', 4, TAN), hat: vl.hat + dot(-17, 17, 5.5, TAN, `stroke="${K}" stroke-width="2.4"`) + dot(23, 17, 5.5, TAN, `stroke="${K}" stroke-width="2.4"`), low: line('M-12,-92 L-20,-8 M12,-92 L20,-8', 4, TAN), ...o });
  const NB = [{ w: 1.2, h: 0.9, c: L, c2: TAN, face: 'wide', brow: 'white', old: true, stache: 'curl', hat: P('M-22,-9 C-22,-34 28,-34 28,-9 Q4,-22 -22,-9Z', ink(MID, 2.6)) }, { w: 1, h: 0.96, flare: 1, c: TAN, c2: L, face: 'round', hair: 'plain', freckle: true }];
  const nb = (i, o = {}) => doll({ mood: 'surprise', mouth: 'flat', ...NB[i], ...o, ...(o.mood ? { mouth: undefined } : {}) });
  // ── 땅과 하늘 ──
  const sun = (x, y, r, n = 12, l = 34) => dot(x, y, r, RED, `stroke="${K}" stroke-width="6"`) + A(line(Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.283, C = Math.cos(a), S = Math.sin(a); return `M${(x + (r + 18) * C).toFixed(0)},${(y + (r + 18) * S).toFixed(0)} L${(x + (r + 18 + l) * C).toFixed(0)},${(y + (r + 18 + l) * S).toFixed(0)}`; }).join(' '), 8), { r: [0, 12], o: [x, y] });
  const cracks = (y = 540) => line(`M80,${y + 20} l60,40 l-20,50 M140,${y + 60} l90,-20 l50,40 M280,${y + 80} l80,-30 M330,${y + 10} l40,40 l90,10 l30,60 M460,${y + 60} l70,-40 M560,${y + 110} l40,-50 l90,-10 l40,-40 M690,${y + 50} l60,50 M820,${y + 20} l30,50 l100,10 l30,60 M950,${y + 80} l70,-50 l80,10 M1100,${y + 40} l50,50`, 6);
  const stalk = (x, y, s, dry = false, f = 1) => G(x, y, dry ? line('M0,0 C4,-50 0,-90 26,-110 C44,-122 56,-104 58,-86', 6, MID) + [[50, -96], [58, -80], [62, -64]].map(([a, b]) => oval(a, b, 6, 10, TAN, 2.4)).join('') + line('M2,-50 C-14,-56 -24,-44 -28,-30', 5, MID) : line('M0,0 V-130', 6, MID) + [0, 1, 2, 3].map((i) => oval(-9, -126 - i * 17, 7, 11, TAN, 2.4) + oval(9, -126 - i * 17, 7, 11, TAN, 2.4)).join('') + oval(0, -196, 7, 12, TAN, 2.4) + line('M0,-50 C-16,-66 -26,-70 -34,-70', 5, MID), s, f);
  const field = (y, n, dry, s = 1, x0 = 0, x1 = 1200) => Array.from({ length: n }, (_, i) => stalk(+(x0 + ((x1 - x0) * (i + 0.5)) / n).toFixed(0), y + (i % 3) * 14, s * (0.9 + (i % 4) * 0.07), dry, i % 2 ? 1 : -1)).join('');
  // 우물: 바닥 가운데 원점. lvl 물 높이(0 거의 없음, 1 찰랑찰랑)
  const well = (x, y, s, lvl = 0) => G(x, y, P('M-130,-120 V0 H130 V-120Z', ink(L, 6)) + line('M-128,-80 H128 M-128,-40 H128 M-70,-116 V-82 M10,-116 V-82 M84,-116 V-82 M-30,-78 V-42 M50,-78 V-42 M-80,-38 V-4 M10,-38 V-4 M90,-38 V-4', 4, MID) + `<ellipse cx="0" cy="-120" rx="130" ry="34" ${ink(TAN, 6)}/><ellipse cx="0" cy="-119" rx="104" ry="24" ${ink(lvl ? L : K, 5)}/>` + (lvl ? line('M-60,-122 q15,-9 30,0 t30,0 t30,0 t30,0 M-30,-108 q15,-9 30,0 t30,0', 4, MID) : ''), s);
  const cl = (x, y, s, c = L) => G(x, y, blob([[-90, 12, 40], [-44, -22, 52], [20, -30, 58], [74, -8, 46], [110, 18, 34], [-20, 22, 46], [44, 24, 46]], c, 5), s);
  const gray = (o = 1) => A([[90, 60, 1.2], [330, 30, 1.3], [590, 50, 1.4], [860, 30, 1.3], [1110, 60, 1.2]].map(([x, y, s], i) => cl(x, y, s, [MID, GR][i % 2])).join(''), { t: [[0, 0], [10, 0]] });
  const rn = (i, q) => { const v = Math.sin(i * 127.1 + q * 311.7) * 43758.5453; return v - Math.floor(v); };
  // 알맞은 비(둥근 방울), 거센 비(빗금)
  const hid = (x, y, l) => l.some(([a, b, q]) => Math.hypot(x - a, y - b) < q);
  const soft = (n = 60, y0 = 120, y1 = 560, ...f) => A(Array.from({ length: n }, (_, i) => { const x = +(rn(i, 3) * 1200).toFixed(0), y = +(y0 + rn(i, 4) * (y1 - y0)).toFixed(0); return hid(x, y + 12, f) ? '' : drop(x, y, 0.72 + rn(i, 5) * 0.3); }).join(''), { t: [[0, 0], [0, 26]] });
  const hard = (n = 70, y1 = 620, ...f) => A(line(Array.from({ length: n }, (_, i) => { const x = rn(i, 6) * 1300, y = 90 + rn(i, 7) * (y1 - 170), l = 50 + rn(i, 8) * 40; return hid(x - l * 0.2, y + l * 0.6, f) ? '' : `M${x.toFixed(0)},${y.toFixed(0)} l${(-l * 0.34).toFixed(0)},${l.toFixed(0)}`; }).join(' '), 6), { t: [[0, 0], [-14, 30]] });
  const bolt = (x, y, s) => G(x, y, P('M10,0 L-40,100 L-6,96 L-34,190 L52,70 L14,74 L46,0Z', ink(L, 6)), s);
  const puddle = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.2}" ${ink(L, 4)}/>` + line(`M${x - r * 0.4},${y} q${r * 0.2},-6 ${r * 0.4},0 t${r * 0.4},0`, 3.4, MID);
  // 땅에 그은 원
  const ring = (x, y, rx, w = 13) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * 0.3}" fill="none" stroke="${L}" stroke-width="${w + 12}"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * 0.3}" fill="none" stroke="${K}" stroke-width="${w}"/>`;
  const mush = (x, y, s, r = 0) => G(x, y, P('M-12,0 C-10,-16 -12,-26 -10,-36 H12 C12,-24 12,-14 16,0Z', ink(L, 3.4)) + P('M-40,-30 C-40,-74 42,-74 42,-30 C20,-22 -20,-22 -40,-30Z', ink(TAN, 4)) + dot(-14, -46, 6, L) + dot(12, -54, 6, L) + dot(24, -40, 4.5, L), s, 1, r);
  const basket = (x, y, s) => G(x, y, line('M-60,-50 C-60,-130 60,-130 60,-50', 9, MID) + [[-38, -46, -14], [0, -54, 0], [38, -46, 14], [-18, -66, -8], [20, -68, 8]].map(([a, b, r]) => mush(a, b + 26, 0.8, r)).join('') + P('M-72,-44 H72 L56,0 H-56Z', ink(TAN, 5)) + line('M-66,-28 H66 M-60,-14 H60', 4, MID), s);
  return [
    // 오래도록 비가 없는 땅
    S([0, 1, 2], [0, 1, 2], 'day', [0.5, 0.35],
      () => `${sun(600, 210, 105, 14, 50)}${jud(430, 0.45)}${home(170, 470, 0.5, { up: false })}${home(1030, 470, 0.5, { f: -1, up: false })}${P('M-40,470 H1240 V715 H-40Z', ink(TAN, 5))}${cracks(490)}`,
      () => `${sun(1040, 130, 60, 10, 26)}${P('M-40,560 H1240 V715 H-40Z', ink(TAN, 5))}${cracks(570)}${field(590, 11, true, 2.1)}`,
      () => `${land(600)}${cracks(610)}${well(820, 640, 1.5, 0)}${who('아이', 420, 700, 2.1, kid({ mood: 'sad', mouth: 'oh', brow: 'sad', arm: [62, -124], hold: bowl(0.85), arm2: [-40, -84] }), 1, 236)}${plip(560, 560, 590, 0.8)}`),
    S([3], [], 'day', [0.5, 0.35],
      () => `${sun(1080, 110, 50, 10, 24)}${land(600)}${field(640, 5, true, 1.7, 640, 1240)}${who('농부', 380, 820, 2.1, farm({ mood: 'sad', mouth: 'oh', brow: 'sad', sweat: true, arm: [92, -150], hold: G(0, 60, stalk(0, 0, 0.85, true)), arm2: [-60, -90] }), 1, 244)}`),
    // 지혜로운 호니를 찾아
    S([4], [], 'day', [0.5, 0.35],
      () => `${sun(330, 130, 52, 10, 24)}${P('M-40,560 C300,540 560,480 760,360 C900,290 1050,300 1240,340 V715 H-40Z', ink(TAN, 5))}${cracks(560)}${G(940, 326, honi({ m: 'smile', arm: [54, -120], hold: stick }), 0.85, -1)}${G(560, 540, farm({ walk: true, mood: 'sad', arm: [50, -90] }), 0.9)}${G(400, 590, lady({ walk: true, mood: 'sad', arm: [50, -90] }), 0.9)}${G(270, 616, kid({ walk: true, mood: 'sad', arm: [50, -110], hold: bowl(0.7) }), 0.95)}`),
    S([5], [3], 'day', [0.5, 0.35],
      () => `${land(620)}${who('아주머니', 380, 830, 1.95, lady({ mood: 'sad', mouth: 'oh', brow: 'sad', arm: [40, -146], arm2: [28, -140] }), 1, 275)}${G(860, 800, honi({ m: 'flat', arm: [54, -120], hold: stick }), 1.75, -1)}`),
    // 쓱, 동그란 원
    S([6, 7, 8], [4, 5, 6], 'day', [0.5, 0.4],
      () => `${P('M-40,300 H1240 V715 H-40Z', ink(TAN, 5))}${P('M860,430 C760,350 400,350 300,460 C210,580 420,650 640,646 C790,642 880,600 900,560', `fill="none" stroke="${L}" stroke-width="30" stroke-linecap="round"`)}${P('M860,430 C760,350 400,350 300,460 C210,580 420,650 640,646 C790,642 880,600 900,560', `fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round"`)}${G(760, 560, honi({ m: 'smile', lean: 14, arm: [76, -92], hold: G(0, 0, line('M-34,-150 L46,92', 9)) }), 1.35)}${line('M930,520 l26,-20 M940,560 h34', 7, MID)}`,
      () => `${jud(150, 0.35)}${P('M-40,170 H1240 V715 H-40Z', ink(TAN, 5))}${cracks(200)}${`<ellipse cx="600" cy="440" rx="400" ry="150" fill="${L}" opacity=".45"/>`}<ellipse cx="600" cy="440" rx="400" ry="150" fill="none" stroke="${L}" stroke-width="32"/><ellipse cx="600" cy="440" rx="400" ry="150" fill="none" stroke="${K}" stroke-width="18"/>${G(600, 470, honi({ m: 'flat', eyes: 'shut', arm: [54, -120], hold: stick }), 1.05)}${G(110, 420, farm({ mood: 'surprise' }), 0.75)}${G(1090, 420, lady({ mood: 'surprise', mouth: 'flat' }), 0.75, -1)}${G(190, 640, nb(0), 0.8)}${G(1030, 640, kid({ mood: 'surprise', mouth: 'flat' }), 0.95, -1)}`,
      () => `${land(560)}${ring(560, 640, 480, 16)}${who('호니', 560, 860, 2.35, honi({ m: 'open', hd: -8, arm: [84, -186], arm2: [-60, -110], hold2: stick }), 1, 258)}`),
    // 똑, 똑, 똑
    S([9, 10, 11], [7, 8, 9], 'day', [0.5, 0.35],
      () => `${cl(380, 90, 0.9, GR)}${cl(760, 80, 1, GR)}${land(520)}${cracks(540)}${ring(600, 600, 300)}${G(600, 620, honi({ m: 'oh', hd: -8, arm: [54, -120], hold: stick }), 1.1)}${plip(330, 200, 480, 1.7)}${plip(790, 190, 430, 1.7)}${plip(930, 210, 540, 1.7)}`,
      () => `${cl(850, 90, 1, GR)}${who('아이', 520, 780, 3.1, kid({ mood: 'happy', mouth: 'open', eyes: 'big', brow: 'up', hd: -8, arm: [84, -140], hold: bowl(0.9), arm2: [-70, -130] }), 1, 236)}${plip(790, 210, 270, 2)}`,
      () => `${who('호니', 360, 860, 2.35, honi({ m: 'open', eyes: 'dot', hd: -6, arm: [84, -188], arm2: [-60, -110], hold2: stick }), 1, 258)}${st.thought(`${P('M620,300 H1100 V460 H620Z', ink(TAN, 4))}${well(860, 420, 1.25, 1)}${[[720, 150], [790, 120], [860, 150], [930, 115], [1000, 150]].map(([x, y]) => drop(x, y, 1.5)).join('')}`, { x: 860, y: 270, r: 240, ry: 195, from: [520, 210] })}`),
    // 우르르 쾅쾅
    S([12, 13, 14], [10, 11, 12], 'dusk', [0.5, 0.45],
      () => `${dark(0.25)}${home(150, 560, 0.7)}${home(1060, 560, 0.7, { f: -1 })}${land(540)}${gray()}${bolt(420, 130, 1.7)}${bolt(860, 120, 1.4)}${G(600, 620, honi({ m: 'oh', brow: 'up', arm: [54, -120], hold: stick }), 0.95)}${hard(90, 620, [600, 430, 100])}${puddle(330, 610, 110)}${puddle(900, 620, 120)}`,
      () => `${dark(0.2)}${gray()}${P('M-40,500 C120,470 260,530 420,500 C600,470 760,540 920,500 C1040,474 1140,510 1240,490 V715 H-40Z', ink(L, 7))}${A(line('M60,560 q30,-20 60,0 t60,0 M860,560 q30,-20 60,0 t60,0 M960,620 q30,-20 60,0 t60,0 M150,630 q30,-20 60,0 t60,0', 6, MID), { t: [[0, 0], [30, 0]] })}${G(880, 530, stalk(0, 0, 1.2), 1, 1, 60)}${G(1040, 590, stalk(0, 0, 1.2), 1, 1, 74)}${G(190, 580, stalk(0, 0, 1.1), 1, 1, 66)}${who('농부', 520, 770, 1.95, farm({ mood: 'surprise', mouth: 'open', brow: 'sad', arm: [84, -186], arm2: [-84, -186] }), 1, 244)}${P('M380,620 C460,600 600,640 680,612 V720 H380Z', `fill="${L}"`)}${line('M380,620 C460,600 600,640 680,612', 6)}${hard(60, 480, [520, 400, 150])}`,
      () => `${dark(0.2)}${gray()}${st.thought(`${P('M640,380 H1100 V500 H640Z', ink(MID, 4))}${[740, 860, 980].map((x) => G(x, 384, line('M0,0 V-44', 9) + P('M0,-40 C-10,-74 -46,-78 -58,-68 C-48,-44 -22,-34 0,-40Z M0,-40 C10,-74 46,-78 58,-68 C48,-44 22,-34 0,-40Z', ink(TAN, 4)))).join('')}${[[760, 220], [860, 190], [960, 220], [800, 270], [920, 270]].map(([x, y]) => drop(x, y, 1.1)).join('')}`, { x: 860, y: 320, r: 220, ry: 165, from: [520, 260] })}${who('호니', 340, 870, 2.25, honi({ m: 'open', hd: -6, arm: [84, -188], arm2: [-60, -110], hold2: stick }), 1, 258)}${hard(46, 620, [360, 430, 190])}`),
    // 쏴아 쏴아, 알맞은 비
    S([15, 16], [13, 14], 'day', [0.5, 0.35],
      () => `${jud(330, 0.35)}${cl(200, 80, 1, L)}${cl(520, 60, 1.1, L)}${cl(860, 70, 1.1, L)}${cl(1120, 90, 0.9, L)}${land(470)}${field(560, 9, false, 0.9, 700, 1240)}${field(560, 5, false, 0.9, -20, 360)}${ring(530, 590, 200)}${G(530, 600, honi({ m: 'smile', mood: 'happy', arm: [66, -170], arm2: [-60, -110], hold2: stick }), 1.1)}${soft(64, 160, 640, [530, 400, 110])}`,
      () => `${cl(180, 60, 1, L)}${cl(1000, 70, 1.1, L)}${land(610, MID, TAN)}${who('아주머니', 600, 850, 2.1, lady({ mood: 'happy', arm: [92, -150], arm2: [-92, -150] }), 1, 275)}${soft(40, 130, 560, [600, 410, 150])}`),
    S([17], [], 'day', [0.5, 0.35],
      () => `${cl(250, 60, 1, L)}${cl(620, 50, 1.1, L)}${cl(980, 60, 1, L)}${land(530)}${puddle(420, 660, 120)}${puddle(840, 660, 100)}${bob(G(230, 640, farm({ mood: 'laugh', walk: true, arm: [70, -186], arm2: [-70, -186] }), 1.25), 18)}${G(480, 640, lady({ mood: 'laugh', walk: true, lean: -8, arm: [66, -190], arm2: [-66, -130] }), 1.2)}${bob(G(720, 645, kid({ mood: 'laugh', walk: true, arm: [66, -170], arm2: [-66, -170] }), 1.5), 26)}${G(960, 640, nb(1, { mood: 'laugh', walk: true, lean: 8, arm: [66, -186], arm2: [-66, -140] }), 1.25)}${soft(56, 130, 560, [230, 400, 85], [480, 370, 85], [720, 410, 85], [960, 400, 85])}`),
    // 며칠째 그치지 않는 비
    S([18, 19], [15, 16], 'dusk', [0.5, 0.4],
      () => `${dark(0.2)}${gray()}${home(330, 540, 1.1)}${home(860, 540, 1.1, { f: -1 })}${P('M-40,520 C200,500 420,540 640,516 C860,500 1040,540 1240,512 V715 H-40Z', ink(L, 6))}${A(line('M80,570 q30,-16 60,0 t60,0 M480,590 q30,-16 60,0 t60,0 M880,580 q30,-16 60,0 t60,0', 5, MID), { t: [[0, 0], [26, 0]] })}${soft(80, 150, 520)}`,
      () => `${dark(0.15)}${gray()}${land(540)}${G(900, 640, honi({ m: 'smile', arm: [54, -120], hold: stick }), 1.3, -1)}${who('농부', 440, 800, 1.95, farm({ mood: 'sad', mouth: 'oh', brow: 'sad', arm: [60, -120], arm2: [54, -112] }), 1, 244)}${P('M-40,620 C200,600 420,640 640,614 C860,600 1040,640 1240,612 V715 H-40Z', ink(L, 6))}${soft(64, 150, 600, [440, 440, 130], [900, 400, 110])}`),
    S([20], [17], 'dusk', [0.5, 0.4],
      () => `${who('호니', 600, 880, 2.45, honi({ m: 'laugh', mood: 'laugh', arm: [84, -140], arm2: [-60, -110], hold2: stick }), 1, 258)}${soft(40, 110, 480, [600, 400, 190])}`),
    S([21], [], 'dusk', [0.5, 0.4],
      () => `${who('호니', 600, 890, 1.75, honi({ m: 'open', mood: 'smile', arm: [92, -166], arm2: [-92, -166] }), 1, 258)}${G(200, 330, P('M-80,-70 H80 V-20 C80,60 40,84 0,84 C-40,84 -80,60 -80,-20Z', ink(TAN, 6)) + `<ellipse cx="0" cy="-70" rx="80" ry="18" ${ink(K, 5)}/>` + drop(0, -110, 1), 0.9)}${G(600, 200, P('M-80,-70 H80 V-20 C80,60 40,84 0,84 C-40,84 -80,60 -80,-20Z', ink(TAN, 6)) + `<ellipse cx="0" cy="-70" rx="80" ry="18" ${ink(L, 5)}/>` + line('M-40,-70 q14,-8 28,0 t28,0', 4, MID), 1)}${G(1000, 330, P('M-80,-70 H80 V-20 C80,60 40,84 0,84 C-40,84 -80,60 -80,-20Z', ink(TAN, 6)) + `<ellipse cx="0" cy="-74" rx="82" ry="20" ${ink(L, 5)}/>` + [-1, 1].map((q) => line(`M${q * 78},-72 C${q * 104},-60 ${q * 98},0 ${q * 102},50`, 24) + line(`M${q * 78},-72 C${q * 104},-60 ${q * 98},0 ${q * 102},50`, 14, L) + drop(q * 104, 86, 1) + drop(q * 88, 118, 0.8)).join(''), 0.9)}${heart(600, 80, 1)}`),
    // 구름이 걷히고
    S([22], [18], 'day', [0.5, 0.3],
      () => `${sun(600, 230, 100, 14, 46)}${line('M562,222 q14,-16 28,0 M612,222 q14,-16 28,0', 7)}${P('M568,252 Q600,264 634,252 Q628,290 600,290 Q574,290 568,252Z', `fill="${K}"`)}${A(cl(180, 150, 1.4, L), { t: [[40, 0], [-20, 0]] })}${A(cl(1030, 160, 1.4, L), { t: [[-40, 0], [20, 0]] })}${jud(470, 0.4)}${land(500)}${puddle(260, 600, 120)}${puddle(930, 610, 130)}${field(570, 6, false, 0.7, 420, 780)}`),
    S([23], [19], 'day', [0.5, 0.35],
      () => `${jud(300, 0.4)}${olive(1030, 460, 1.05, 0.9)}${land(480)}${[[80, 640, 1.1], [420, 660, 1.2], [560, 560, 0.8], [930, 660, 1.2], [1130, 640, 1.2], [860, 550, 0.8], [300, 550, 0.8]].map(([x, y, s]) => mush(x, y, s)).join('')}${G(220, 640, lady({ mood: 'happy', lean: 12, arm: [66, -100], hold: mush(0, 14, 0.7) }), 1.1)}${basket(690, 660, 1.35)}${G(820, 650, kid({ mood: 'laugh', arm: [70, -140], hold: mush(0, 10, 0.75) }), 1.45, -1)}${G(500, 640, farm({ mood: 'happy', kneel: true, arm: [70, -96] }), 1.15)}`),
    // 찰랑찰랑한 우물
    S([24, 25], [20, 21], 'day', [0.5, 0.35],
      () => `${land(600)}${well(800, 660, 1.75, 1)}${who('아이', 400, 720, 2.35, kid({ mood: 'laugh', arm: [70, -140], hold: bowl(0.9, L), arm2: [-60, -150] }), 1, 236)}${drop(720, 370, 1.4)}${drop(900, 360, 1.4)}${drop(810, 330, 1.7)}`,
      () => `${sun(1010, 150, 60, 12, 28)}${land(620)}${who('호니', 480, 850, 2.2, honi({ m: 'open', mood: 'happy', arm: [80, -192], arm2: [-60, -110], hold2: stick }), 1, 258)}${G(850, 760, kid({ mood: 'smile', eyes: 'big', hd: -8, arm: [52, -110], hold: bowl(0.9, L) }), 1.9, -1)}`),
    // 넉넉한 들판
    S([26], [], 'dusk', [0.5, 0.4],
      () => `${jud(300, 0.4)}${home(960, 400, 0.55, { f: -1 })}${land(400)}${field(470, 14, false, 0.75)}${G(330, 620, farm({ mood: 'laugh', arm: [70, -190], arm2: [-70, -150] }), 1.25)}${G(620, 620, lady({ mood: 'happy', arm: [40, -120], hold: G(0, 40, stalk(-14, 0, 0.5) + stalk(0, 0, 0.55) + stalk(14, 0, 0.5)) }), 1.2)}${field(690, 13, false, 0.95)}`),
    S([27], [22], 'day', [0.5, 0.4],
      () => `${P('M-40,-20 H1240 V715 H-40Z', `fill="${TAN}" opacity=".35"`)}<circle cx="600" cy="320" r="262" fill="${L}" stroke="${L}" stroke-width="40"/><circle cx="600" cy="320" r="262" fill="none" stroke="${K}" stroke-width="20"/>${sun(470, 190, 42, 10, 18)}${cl(710, 180, 0.62, L)}${[[660, 240], [710, 260], [760, 240], [690, 300], [740, 306]].map(([x, y]) => plip(x, y, y + 14, 0.8)).join('')}${P('M372,460 C480,430 720,430 828,460 C760,560 680,574 600,574 C520,574 440,560 372,460Z', ink(TAN, 5))}${stalk(600, 470, 1.05)}${stalk(540, 474, 0.85, false, -1)}${stalk(660, 474, 0.85)}`),
  ];
};
