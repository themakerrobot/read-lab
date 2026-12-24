// 항아리 속 포도주(탈무드). ko·en: 단계마다 시작하는 본문 줄 번호
// 선생님 — 넓적하고 볼이 발그레한 얼굴, 턱에만 난 짧고 희끗한 수염, 귀 옆의 부스스한 잿빛 머리, 작은 둥근 모자, 기운 자리 많은 수수한 겉옷, 늘 빙그레 웃는 입
// 공주 — 구름처럼 높이 올린 곱슬머리에 붉은 보석 띠, 큰 귀걸이, 긴 속눈썹, 끌리는 옷자락    임금님 — 떡 벌어진 큰 몸, 뾰족뾰족한 금관, 포도송이처럼 곱슬곱슬한 까만 수염, 붉은 어깨 망토
// 항아리 — 배가 둥근 흙 항아리와 번쩍이는 금·은 항아리    곳 — 기둥과 휘장이 있는 옛 로마 때의 궁궐
import stage from './kit-stage.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, at, fist } = k;
  const TAN = '#c8a05a', MID = '#7d5a30', st = stage(k);
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 3) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const dot = (x, y, r, c = L, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
  const oval = (x, y, rx, ry, c = L, sw = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(c, sw)}/>`;
  const glow = (x, y, r, o = 0.5) => dot(x, y, r, L, `opacity="${o}"`);
  const blob = (l, c, sw = 2.6) => l.map(([x, y, r]) => dot(x, y, r, c, `stroke="${K}" stroke-width="${sw * 2}"`)).join('') + l.map(([x, y, r]) => dot(x, y, r, c)).join('');
  const rays = (x, y, r, n = 7, a0 = -160, a1 = -20, l = 40, c = K, sw = 8) => A(Array.from({ length: n }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a); return line(`M${(x + r * C).toFixed(1)},${(y + r * S).toFixed(1)} L${(x + (r + l) * C).toFixed(1)},${(y + (r + l) * S).toFixed(1)}`, sw, c); }).join(''), { s: [1, 1.05], o: [x, y] });
  // 사람 하나: 발끝 원점. flare 치마폭 0~1, slv 넓은 소매 빛깔, bare 맨발, btn 단추. skirt 치마/바지, c 윗옷·c2 아래옷 짙기, w 너비, h 몸 길이, sit·kneel·walk, arm·arm2 손끝, hold·hold2 든 것, back·front·hat 머리 뒤·얼굴 위·쓰개, deco 몸 위 장식
  const doll = (o = {}) => {
    const { skirt = true, c = K, c2 = c, w = 1, h = 1, arm = [44, -92], arm2 = [-44, -92], hold = '', hold2 = '', hd = 0, lean = 0, walk = false, sit = false, kneel = false, big = 1.5, back = '', front = '', hat = '', deco = '', low = '', ruff = '', hose = L, flare = 1, btn = true, slv, bare = false, sk = L, ab = arm[0] >= 26 || arm[1] < -108, ...f } = o;
    const ed = (q) => (q === K ? `fill="${K}" stroke="${L}" stroke-width="2" stroke-linejoin="round"` : ink(q, 3.2)), sm = (q) => (q === K ? L : K);
    const limbO = (s, e, hd2, it) => {
      const [dx, dy] = [e[0] - s[0], e[1] - s[1]], d = Math.hypot(dx, dy) || 1, b = Math.sqrt(Math.max(0, 74 * 74 - d * d)) * 0.6, q = (Math.abs(dx / d) < 0.72 ? s[0] * -dy > 0 : dx > 0) ? 1 : -1, m = [s[0] + dx / 2 - (dy / d) * b * q, s[1] + dy / 2 + (dx / d) * b * q];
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
    return `<g transform="scale(1,${h})">${under}${low}<g transform="translate(0,${dn}) rotate(${lean},0,-98)">${limbO([W(-17), -140], arm2, 0, (slv ? `<g transform="scale(-1,1)">${sleeve(slv)}</g>` : '') + hold2)}${ab ? limbO([W(18), -140], arm, 0, (slv ? sleeve(slv) : '') + hold) : ''}${top}${deco}<g transform="translate(-2,-187) scale(${big},${+(big / h).toFixed(3)}) rotate(${hd - lean * 0.5})">${k.head({ view: 'front', hair: 'none', ...f }, { back: '<!--b-->', front: '<!--f-->', hat: '<!--h-->' }).replaceAll(L, sk).replace('<!--b-->', () => back).replace('<!--f-->', () => front).replace('<!--h-->', () => hat)}</g>${ruff}${ab ? '' : limbO([W(18), -140], arm, 0, (slv ? sleeve(slv) : '') + hold)}</g></g>`;
  };
  const S = (ko, en, sky, light, ...f) => ({ ko, en, sky, light, draw: () => f[at.step]() });
  // 인물 하나와 이름표: hh 는 머리 꼭대기 높이
  const who = (name, x, y, s, svg, flip = 1, hh = 255, dx = 0) => G(x, y, svg, s, flip) + N(name, Math.round(x + dx * s * flip), Math.max(34, Math.round(y - hh * s)));
  // 수염 위에 얹는 입
  const lips = (m = 'smile', c = K, y = 20) => ({ smile: line(`M0,${y} q7,6 14,0`, 2.4, c), flat: line(`M2,${y + 2} h10`, 2.4, c), sad: line(`M1,${y + 4} q6,-6 12,0`, 2.4, c), open: P(`M-1,${y - 2} Q7,${y} 15,${y - 2} Q14,${y + 9} 7,${y + 9} Q0,${y + 9} -1,${y - 2}Z`, `fill="${c}"`), laugh: P(`M-4,${y - 3} Q7,${y + 1} 18,${y - 3} Q17,${y + 12} 7,${y + 12} Q-3,${y + 12} -4,${y - 3}Z`, `fill="${c}"`), oh: oval(7, y + 3, 4.6, 6, c, 0) })[m] || '';
  const quest = (x, y, s = 1, c = K) => G(x, y, line('M-20,-24 q0,-34 28,-34 q30,0 30,30 q0,20 -26,34 v18', 12, c) + dot(12, 46, 8.5, c), s);
  const heart = (x, y, s = 1) => A(G(x, y, P('M0,14 C-22,-4 -16,-20 0,-10 C16,-20 22,-4 0,14Z', ink(RED, 3)), s), { t: [[0, 0], [0, -12]] });
  const drop = (x, y, s = 1, c = L) => G(x, y, P('M0,-16 C10,-2 10,12 0,12 C-10,12 -10,-2 0,-16Z', ink(c, 3)), s);
  const cyp = (x, y, s, o = 1) => G(x, y, `<g opacity="${o}">${P('M-6,0 V-24 C-40,-50 -28,-190 0,-260 C28,-190 40,-50 6,-24 V0Z', `fill="${K}"`)}${line('M-10,-70 q8,-16 2,-34 M8,-110 q-8,-16 -2,-34 M-6,-160 q6,-12 2,-26', 3, L, 'opacity=".5"')}</g>`, s);
  // ── 사람들 ──
  const patch = (x, y, r, s = 1) => G(x, y, P('M-10,-9 H10 V9 H-10Z', ink(L, 2.4)) + line('M-14,-5 h7 M-14,5 h7 M7,-5 h7 M7,5 h7', 2), s, 1, r);
  const GREY = '#d6c09a';
  const fuzz = (m) => P('M-20,6 L-23,14 L-19,18 L-20,26 L-13,28 L-11,36 L-3,34 L3,41 L10,35 L18,36 L21,28 L29,26 L27,18 L31,13 L27,6 C25,17 18,17 7,13 C-3,17 -15,18 -20,6Z', ink(GREY, 2.6)) + lips(m, K, 21);
  const tuft = blob([[-23, -7, 7], [-25, 3, 7], [30, -7, 7], [31, 3, 7]], GREY, 2.2);
  const capT = P('M-21,-12 C-18,-36 26,-36 28,-12 C14,-20 -6,-20 -21,-12Z', ink(MID, 2.8)) + line('M-20,-13 C-6,-21 14,-21 27,-13', 3.4, L);
  const teach = ({ m = 'smile', ...o } = {}) => doll({ c: TAN, c2: TAN, w: 1.12, h: 0.94, flare: 0.4, face: 'wide', blush: true, brow: 'thick', nose: 'big', back: tuft, front: fuzz(m), hat: capT, low: o.sit || o.kneel ? '' : patch(-32, -44, 8) + patch(32, -28, -10, 1.1) + patch(4, -62, 4, 0.8), deco: line('M-20,-102 Q0,-94 22,-102', 6, MID) + patch(-12, -128, -6, 0.7), ...o, mouth: 'none' });
  const updo = blob([[-20, -14, 11], [-24, -28, 12], [-14, -42, 13], [4, -50, 14], [22, -43, 13], [31, -29, 12], [28, -14, 11], [4, -30, 18], [-8, -28, 12], [16, -28, 12], [6, -64, 10], [14, -72, 6]], K, 0) + line('M-16,-36 q6,-8 12,0 M8,-52 q6,-8 12,-2 M16,-34 q6,-8 11,0 M0,-40 q5,-7 10,0', 2.2, L) + P('M-22,-14 C-8,-25 16,-25 30,-14 L29,-8 C16,-18 -8,-18 -21,-8Z', ink(L, 2.6)) + P('M4,-26 l7,8 l-7,8 l-7,-8Z', ink(RED, 2.4));
  const lash = line('M-6,-4 l-6,-3 M-6,-1 l-6,1 M21,-4 l6,-3 M21,-1 l6,1', 2.2);
  const ears = [-21, 26].map((x) => line(`M${x},8 v6`, 2) + P(`M${x},13 l5,7 l-5,8 l-5,-8Z`, ink(RED, 2))).join('');
  const princess = (o = {}) => doll({ c: MID, c2: L, w: 0.92, h: 1.06, face: 'slim', blush: true, nose: 'snub', brow: 'soft', hat: updo, front: (['happy', 'shut', 'tight'].includes(o.eyes) || ['happy', 'laugh', 'cry'].includes(o.mood) ? '' : lash) + ears, low: o.sit || o.kneel ? '' : P('M-54,-14 C-90,-8 -110,0 -124,4 C-90,10 -40,8 -10,2Z', ink(L, 3)) + line('M-52,-22 C-20,-12 20,-12 54,-22', 6, RED), deco: P('M-20,-152 C-10,-138 14,-138 24,-152 L24,-146 C14,-130 -10,-130 -20,-146Z', ink(L, 2.4)) + line('M-18,-102 Q0,-94 20,-102', 7, L), ...o });
  const curlB = (m) => blob([[-20, 10, 9], [-19, 23, 9], [-12, 35, 9], [-1, 42, 9], [12, 42, 9], [23, 35, 9], [29, 23, 9], [29, 10, 9], [-6, 27, 10], [8, 30, 11], [18, 25, 10], [4, 18, 8]], K, 0) + line('M-22,20 q5,6 9,0 M-6,40 q5,6 9,0 M20,32 q5,6 9,0 M-14,32 q4,5 8,0', 1.8, L) + (m === 'yuck' ? P('M-3,20 q5,-5 10,0 q5,5 10,0 V27 q-5,5 -10,0 q-5,-5 -10,0Z', `fill="${L}"`) : lips(m, L, 20));
  const crown = P('M-24,-12 L-32,-48 L-16,-34 L-8,-56 L4,-36 L16,-56 L24,-34 L40,-48 L32,-12 C16,-21 -8,-21 -24,-12Z', ink(L, 3)) + dot(4, -27, 4.6, RED, `stroke="${K}" stroke-width="2"`) + dot(-14, -24, 3, MID) + dot(22, -24, 3, MID) + [[-32, -48], [-8, -56], [16, -56], [40, -48]].map(([x, y]) => dot(x, y, 4, L, `stroke="${K}" stroke-width="2.4"`)).join('');
  const king = ({ m = 'smile', ...o } = {}) => doll({ c: L, c2: L, w: 1.42, h: 1.1, flare: 0.3, face: 'round', brow: 'thick', front: curlB(m), hat: crown, low: o.sit ? '' : line('M-46,-20 C-20,-10 20,-10 48,-20', 7, MID), deco: P('M-30,-154 C-46,-130 -50,-110 -40,-86 L-8,-98 L36,-140 L28,-154Z', ink(RED, 3)) + line('M-36,-94 L-8,-106 L30,-144', 3, L), ...o, mouth: 'none' });
  const wine = '#b8322a';
  // ── 항아리: 바닥 가운데 원점. clay 흙 / gold 금 / silver 은. see 속을 보임(포도주와 얼굴) ──
  const jar = (x, y, s, kind = 'clay', { see = '', r = 0 } = {}) => { const c = kind === 'clay' ? '#a8743c' : kind === 'gold' ? '#e9b23a' : L, body = 'M-26,-150 C-24,-134 -66,-120 -70,-76 C-72,-36 -40,-8 -26,0 H26 C40,-8 72,-36 70,-76 C66,-120 24,-134 26,-150Z'; return G(x, y, `${line('M-28,-136 C-66,-146 -76,-116 -58,-104 M28,-136 C66,-146 76,-116 58,-104', 10)}${line('M-28,-136 C-66,-146 -76,-116 -58,-104 M28,-136 C66,-146 76,-116 58,-104', 4, c)}${P(body, ink(c, 5))}${see ? P('M-62,-84 C-64,-46 -40,-18 -24,-8 H24 C40,-18 64,-46 62,-84Z', ink(wine, 3)) + see : kind === 'clay' ? line('M-66,-92 C-30,-80 30,-80 66,-92 M-60,-46 q14,10 28,2 M10,-30 q12,8 26,-2', 3.4, MID) : P('M-69,-92 C-30,-78 30,-78 69,-92 V-70 C30,-56 -30,-56 -70,-70Z', ink(kind === 'gold' ? L : MID, 3)) + [-40, 0, 40].map((q) => P(`M${q},-${84 - Math.abs(q) * 0.1} l7,9 l-7,9 l-7,-9Z`, `fill="${kind === 'gold' ? RED : L}"`)).join('') + line('M-46,-112 q-10,8 -12,16 M-38,-34 q6,12 14,18', kind === 'gold' ? 10 : 5, kind === 'gold' ? L : MID)}${P('M-34,-166 H34 V-150 H-34Z', ink(kind === 'clay' ? MID : kind === 'gold' ? '#e9b23a' : MID, 4))}`, s, 1, r); };
  const spark = (l) => A(line(l.map(([x, y, r = 16]) => `M${x},${y - r} V${y + r} M${x - r},${y} H${x + r}`).join(' '), 6, RED), { s: [1, 1.12], o: [600, 330] });
  const cup = (x, y, s, r = 0) => G(x, y, P('M-26,-50 C-28,-18 -10,-10 -6,-6 V14 H-18 V22 H18 V14 H6 V-6 C10,-10 28,-18 26,-50Z', ink(L, 4)) + `<ellipse cx="0" cy="-50" rx="26" ry="8" ${ink(wine, 3)}/>`, s, 1, r);
  // ── 궁궐 ──
  const col = (x, y, h, w = 60) => P(`M${x - w / 2},${y} V${y - h} H${x + w / 2} V${y}Z`, ink(L, 5)) + line(`M${x - w * 0.2},${y - 24} V${y - h + 26} M${x + w * 0.06},${y - 24} V${y - h + 26} M${x + w * 0.3},${y - 24} V${y - h + 26}`, 3, MID) + P(`M${x - w * 0.72},${y} v-20 h${w * 1.44} v20Z M${x - w * 0.72},${y - h} v24 h${w * 1.44} v-24Z`, ink(TAN, 4));
  const tiles = (y = 580) => P(`M-40,${y} H1240 V715 H-40Z`, ink(L, 5)) + Array.from({ length: 13 }, (_, i) => P(`M${(i - 1) * 110},${y} h55 l${(i - 6) * 10},50 h-55Z M${(i - 1) * 110 + 55 + (i - 6) * 10},${y + 50} h55 l${(i - 6) * 14},80 h-60Z`, `fill="${TAN}"`)).join('');
  const drape = (x, y, w, h, f = 1) => G(x, y, P(`M0,0 H${w} C${w * 0.9},${h * 0.4} ${w * 0.4},${h * 0.5} ${w * 0.2},${h * 0.62} L${w * 0.3},${h} H0Z`, ink(MID, 5)) + line(`M${w * 0.3},0 C${w * 0.3},${h * 0.3} ${w * 0.1},${h * 0.5} ${w * 0.1},${h * 0.6} M${w * 0.62},0 C${w * 0.6},${h * 0.3} ${w * 0.3},${h * 0.44} ${w * 0.16},${h * 0.58}`, 4, L) + line(`M-4,${h * 0.61} h${w * 0.26}`, 12, RED), 1, f);
  const hall = (y = 580) => `${P('M-40,-20 H1240 V60 H-40Z', ink(TAN, 5))}${line('M-40,34 H1240', 4)}${[150, 1050].map((x) => col(x, y, y - 60)).join('')}${tiles(y)}`;
  const palace = (x, y, s) => G(x, y, P('M-330,0 V-26 H330 V0Z M-300,-26 V-50 H300 V-26Z', ink(L, 5)) + P('M-270,-50 V-250 H270 V-50Z', ink(TAN, 4)) + [-240, -144, -48, 48, 144, 240].map((q) => P(`M${q - 17},-50 V-250 h34 V-50Z`, ink(L, 4)) + line(`M${q - 5},-60 V-240 M${q + 6},-60 V-240`, 2.4, MID)).join('') + P('M-30,-50 V-180 H30 V-50Z', ink(K, 3)) + P('M-310,-250 H310 V-286 H-310Z', ink(L, 5)) + P('M-320,-286 L0,-390 L320,-286Z', ink(TAN, 6)) + dot(0, -320, 20, L, `stroke="${K}" stroke-width="4"`) + P('M-360,0 H-440 V-150 H-360Z M360,0 H440 V-150 H360Z', ink(L, 5)) + line('M-430,-150 v-14 M-400,-150 v-14 M-370,-150 v-14 M430,-150 v-14 M400,-150 v-14 M370,-150 v-14', 12), s);
  const throne = (x, y, s) => G(x, y, P('M-96,0 V-330 C-60,-380 60,-380 96,-330 V0Z', ink(MID, 6)) + P('M-70,-100 V-310 C-40,-344 40,-344 70,-310 V-100Z', ink(TAN, 4)) + dot(0, -346, 12, RED, `stroke="${K}" stroke-width="4"`) + P('M-124,0 V-120 H-84 V0Z M84,0 V-120 H124 V0Z', ink(MID, 5)), s);
  const MAID = [{ c: L, c2: L, face: 'long', hair: 'kid', brow: 'thick' }, { c: TAN, c2: TAN, h: 0.92, w: 1.15, face: 'round', hair: 'messy', stache: 'short' }];
  const maid = (i, o = {}) => doll({ skirt: false, btn: false, bare: true, ...MAID[i], ...o });
  // 포도주의 표정: sweet 달콤 / sour 시큼
  const face = (sweet) => sweet ? line('M-28,-62 q9,-12 18,0 M10,-62 q9,-12 18,0 M-16,-42 q16,18 32,0', 5, L) + dot(-38, -48, 5, L, 'opacity=".6"') + dot(38, -48, 5, L, 'opacity=".6"') : line('M-30,-68 l16,8 l-16,6 M30,-68 l-16,8 l16,6 M-20,-32 q6,-9 11,0 q6,8 11,0 q6,-9 11,0 q5,7 8,0', 5, L);
  return [
    // 궁궐에 초대받은 수수한 선생님
    S([0, 1], [0, 1], 'day', [0.5, 0.35],
      () => `${cyp(110, 470, 0.9)}${cyp(1090, 470, 0.9)}${palace(600, 470, 0.98)}${P('M-40,470 H1240 V715 H-40Z', ink(TAN, 5))}${P('M520,470 H680 L800,715 H400Z', ink(L, 5))}${line('M500,520 H700 M470,580 H730 M436,646 H764', 3.4, MID)}${G(590, 660, teach({ walk: true, m: 'smile', arm: [50, -96], arm2: [-52, -96] }), 0.78)}`,
      () => `${hall(590)}${drape(180, 60, 250, 480)}${G(600, 690, teach({ m: 'smile' }), 1.85)}`),
    // 고개를 갸웃한 공주
    S([2, 3, 4], [2, 2, 3], 'day', [0.5, 0.35],
      () => `${hall(580)}${drape(1020, 60, 240, 470, -1)}${G(380, 670, teach({ m: 'smile' }), 1.45)}${G(800, 670, princess({ mood: 'smile', mouth: 'pout', brow: 'up', hd: 16, eyes: 'big', arm: [18, -112], arm2: [-44, -90] }), 1.5, -1)}${N('공주', 790, 190)}${quest(610, 200, 0.9)}`,
      () => `${who('공주', 330, 830, 2.25, princess({ mouth: 'open', eyes: 'big', brow: 'up', hd: 10, arm: [70, -170], arm2: [-50, -90] }), 1, 285)}${st.thought(`${G(860, 440, teach({ m: 'smile' }), 1.15)}${rays(860, 250, 130, 12, 0, 330, 34, RED, 7)}${quest(720, 190, 0.7)}${quest(1010, 190, 0.7)}`, { x: 860, y: 270, r: 230, ry: 200, from: [470, 230] })}`,
      () => `${G(600, 890, teach({ m: 'smile', mood: 'happy' }), 2.8)}`),
    // 포도주는 어디에?
    S([5, 6, 7, 8, 9], [4, 5, 6, 6, 7], 'day', [0.5, 0.35],
      () => `${hall(590)}${who('선생님', 370, 710, 1.8, teach({ m: 'open', brow: 'up', arm: [84, -140] }), 1, 232)}${G(880, 690, princess({ eyes: 'big' }), 1.45, -1)}${st.thought(cup(620, 250, 2), { x: 620, y: 210, r: 110, ry: 100, from: [450, 270] })}`,
      () => `${P('M-40,-20 H1240 V715 H-40Z', `fill="${K}" opacity=".42"`)}${P('M-40,640 V260 C160,-80 1040,-80 1240,260 V640Z', ink(TAN, 7))}${line('M200,120 L230,170 M420,40 L436,96 M600,20 V76 M780,40 L764,96 M1000,120 L970,170', 5, MID)}${P('M-40,600 H1240 V715 H-40Z', ink(MID, 5))}${[470, 610, 750, 890, 1030, 1150].map((x) => jar(x, 480, 0.8)).join('')}${line('M400,484 H1230', 14)}${[540, 700, 860, 1020, 1170].map((x) => jar(x, 650, 1)).join('')}${who('공주', 230, 690, 1.45, princess({ mouth: 'open', arm: [86, -140] }), 1, 285)}`,
      () => `${palace(860, 430, 0.62)}${P('M560,430 H1240 V446 H560Z', ink(MID, 4))}${jar(860, 690, 1.25)}${line('M740,560 l-26,-14 M980,560 l26,-14', 8)}${who('선생님', 320, 800, 2.1, teach({ m: 'oh', brow: 'up', eyes: 'big', arm: [90, -176], arm2: [-90, -176] }), 1, 232)}`,
      () => `${who('선생님', 280, 780, 2, teach({ m: 'open', brow: 'up', arm: [70, -176] }), 1, 232)}${st.thought(`${jar(740, 390, 1.35, 'gold')}${jar(980, 390, 1.35, 'silver')}${spark([[650, 180], [860, 130], [1070, 190], [860, 330, 12]])}`, { x: 860, y: 270, r: 290, ry: 210, from: [390, 260] })}`,
      () => `${rays(600, 330, 340, 9, -190, 10, 44, RED)}${who('공주', 600, 880, 2.5, princess({ mood: 'laugh', arm: [24, -120], arm2: [-10, -118], ab: false }), 1, 285)}`),
    // 금 항아리, 은 항아리에
    S([10], [8], 'day', [0.5, 0.35],
      () => `${hall(600)}${jar(420, 660, 1.35, 'gold')}${jar(640, 660, 1.35, 'silver')}${jar(850, 660, 1.35, 'gold')}${spark([[340, 440], [540, 470, 12], [760, 450], [950, 500, 12]])}${A(P('M392,292 C420,292 430,330 430,440 H412 C412,360 408,320 392,316Z', ink(wine, 3)), { t: [[0, 0], [0, 6]] })}${G(330, 330, jar(0, 80, 0.95), 1, 1, 68)}${G(190, 660, maid(0, { mood: 'smile', arm: [80, -180], arm2: [20, -196] }), 1.45)}${G(1040, 670, princess({ mood: 'happy', arm: [88, -160], arm2: [-60, -100] }), 1.35, -1)}`),
    // 으악, 시큼해!
    S([11, 12], [9, 10], 'day', [0.5, 0.35],
      () => `${hall(600)}${throne(600, 640, 1.35)}${G(600, 640, king({ sit: true, m: 'none', eyes: 'happy', brow: 'soft', hd: -8, arm: [36, -150], ab: false, arm2: [-60, -70], hold: cup(-6, 10, 0.8, -30) }), 1.5)}${G(290, 650, maid(1, { mood: 'smile', arm: [44, -100], hold: G(4, 14, jar(0, 0, 0.42, 'gold'), 1) }), 1.15)}`,
      () => `${rays(600, 330, 330, 11, -200, 20, 44, RED, 10)}${G(600, 900, king({ m: 'yuck', eyes: 'tight', brow: 'angry', sweat: true, arm: [88, -160], arm2: [-70, -190], hold: cup(4, 14, 0.8, 40) }), 2.5)}${[[850, 470], [880, 510], [820, 520]].map(([x, y]) => drop(x, y, 1, wine)).join('')}${N('임금님', 600, 40)}`),
    // 누가 그렇게 하라고?
    S([13, 14, 15], [11, 11, 11], 'day', [0.5, 0.35],
      () => `${hall(590)}${jar(620, 640, 1.2, 'gold')}${jar(790, 650, 1.2, 'silver')}${who('공주', 390, 690, 1.65, princess({ mouth: 'open', brow: 'sad', arm: [84, -120], arm2: [-50, -90] }), 1, 285)}${G(1030, 700, king({ m: 'flat', brow: 'up' }), 1.4, -1)}`,
      () => `${who('임금님', 640, 900, 2.6, king({ m: 'open', brow: 'angry', arm: [92, -150], arm2: [-60, -100] }), -1, 262)}${G(170, 790, princess({ brow: 'sad', mouth: 'sad', eyes: 'dot' }), 1.7)}`,
      () => `${who('공주', 420, 830, 2.3, princess({ mood: 'sad', mouth: 'open', brow: 'sad', arm: [92, -150], arm2: [-40, -90] }), 1, 285)}${G(870, 640, P('M-160,40 V-420 H170 V40Z', ink(TAN, 7)) + G(0, 30, teach({ m: 'smile' }), 1.35))}`),
    // 임금님이 선생님을 부름
    S([16, 17], [12, 12], 'day', [0.5, 0.35],
      () => `${P('M-40,-20 H1240 V60 H-40Z', ink(TAN, 5))}${tiles(560)}${[90, 330, 1130].map((x) => col(x, 560, 500, 54)).join('')}${P('M400,715 L560,560 H860 L1000,715Z', ink(RED, 5))}${throne(720, 560, 0.8)}${G(720, 560, king({ sit: true, m: 'flat', arm: [70, -110] }), 0.9)}${N('임금님', 720, 330)}${G(250, 680, teach({ walk: true, m: 'smile' }), 1.1)}`,
      () => `${G(730, 790, king({ m: 'open', brow: 'angry', lean: -4, arm: [40, -96], arm2: [84, -120] }), 2.3, -1)}${N('임금님', 740, 170)}${G(230, 690, teach({ m: 'smile', hd: -10 }), 1.35)}${quest(1040, 180, 1.1)}`),
    // 꼭 보여 드리고 싶은 것
    S([18, 19], [13, 13], 'day', [0.5, 0.35],
      () => `${hall(590)}${G(980, 700, king({ m: 'flat', brow: 'up' }), 1.35, -1)}${G(740, 690, princess({ eyes: 'big', brow: 'up' }), 1.35, -1)}${who('선생님', 330, 720, 1.85, teach({ m: 'open', mood: 'happy', eyes: 'dot', arm: [40, -106], hold: '', arm2: [-60, -110] }), 1, 232)}`,
      () => `${jar(800, 680, 3.4, 'clay', { see: face(true) })}${heart(560, 200, 1.4)}${heart(1050, 220, 1.4)}${who('선생님', 280, 750, 1.8, teach({ m: 'open', mood: 'happy', arm: [84, -140] }), 1, 232)}`),
    // 겉과 속은 따로
    S([20, 21], [14, 15], 'day', [0.5, 0.35],
      () => `${jar(830, 680, 3.4, 'gold', { see: face(false) })}${spark([[600, 160, 22], [1070, 190, 22]])}${who('선생님', 280, 750, 1.8, teach({ m: 'open', brow: 'sad', arm: [84, -140] }), 1, 232)}`,
      () => `${who('선생님', 600, 890, 2.75, teach({ m: 'smile', mood: 'happy', arm: [16, -114], arm2: [-70, -110] }), 1, 232)}${heart(640, 640, 1.7)}${jar(180, 520, 1.3)}${jar(1030, 520, 1.3, 'gold')}`),
    // 얼굴이 빨개진 공주
    S([22, 23], [16, 16], 'day', [0.5, 0.35],
      () => `${G(600, 920, princess({ mood: 'sad', eyes: 'dot', brow: 'sad', mouth: 'pout', front: dot(-10, 9, 9, RED, 'opacity=".75"') + dot(18, 9, 9, RED, 'opacity=".75"') + ears, arm: [44, -178], arm2: [-40, -178] }), 2.7)}${line('M330,200 q-14,-18 0,-36 q14,-18 0,-36 M870,200 q-14,-18 0,-36 q14,-18 0,-36', 7, RED)}`,
      () => `${hall(590)}${G(840, 690, teach({ m: 'smile', mood: 'happy', arm: [70, -110] }), 1.7, -1)}${who('공주', 390, 690, 1.6, princess({ mood: 'sad', mouth: 'open', eyes: 'shut', lean: 26, arm: [14, -96], arm2: [-6, -94], ab: false }), 1, 262, 90)}`),
    // 귀한 공부
    S([24], [17], 'day', [0.5, 0.35],
      () => `${who('임금님', 620, 860, 2.4, king({ m: 'laugh', mood: 'happy', arm: [92, -140], arm2: [-92, -140] }), 1, 262)}${G(950, 760, princess({ mood: 'smile', eyes: 'shut' }), 1.75, -1)}${G(250, 760, teach({ mood: 'happy', m: 'smile' }), 1.7)}`),
    // 다시 흙 항아리로, 그리고 제자
    S([25, 26], [18, 18], 'dusk', [0.5, 0.4],
      () => `${hall(590)}${[640, 760, 880, 1000].map((x) => jar(x, 560, 0.62)).join('')}${line('M560,564 H1060', 13)}${G(340, 690, teach({ sit: true, m: 'open', mood: 'happy', arm: [76, -120], hold: G(34, -4, P('M-34,-20 H34 V20 H-34Z', ink(L, 4)) + line('M-20,-6 q7,-6 14,0 t14,0 t14,0 M-20,6 q7,-6 14,0 t14,0', 3, MID)) }), 1.7)}${G(790, 700, princess({ sit: true, mood: 'happy', arm: [40, -90] }), 1.55, -1)}`,
      () => `${glow(600, 380, 300, 0.6)}${P('M360,560 H840 V600 H360Z', ink(MID, 6))}${jar(600, 560, 2.4, 'clay')}${rays(600, 330, 220, 11, -190, 10, 50, RED, 10)}`),
  ];
};
