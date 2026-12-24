// 길에 버린 돌멩이(탈무드). ko·en: 단계마다 시작하는 본문 줄 번호
// 아저씨 — 떡 벌어진 네모난 몸, 네모턱에 까슬까슬한 짧은 수염, 이마에 질끈 묶은 수건, 걷어붙인 소매, 앞치마 가득 돌(뒤에는 수염이 희끗)
// 할아버지 — 길고 구부정한 몸, 허리까지 내려온 고드름 같은 흰 수염, 두건 달린 겉옷, 구불구불한 지팡이, 웃는 눈    마을 사람 — 물동이 인 아낙, 바구니 든 총각, 뛰노는 아이들
// 곳 — 돌투성이 밭과 낮은 돌담, 그 옆으로 굽이도는 밝은 큰길
import stage from './kit-stage.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, at, fist, feat } = k;
  const TAN = '#c8a05a', MID = '#7d5a30', st = stage(k);
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 3) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const dot = (x, y, r, c = L, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
  const oval = (x, y, rx, ry, c = L, sw = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(c, sw)}/>`;
  const earth = (y = 580, c = K) => P(`M-40,${y} C240,${y - 12} 440,${y + 8} 660,${y} C880,${y - 8} 1060,${y + 8} 1240,${y - 6} V715 H-40Z`, `fill="${c}"`);
  const floor = (y = 590, c = K) => P(`M-40,${y} H1240 V715 H-40Z`, `fill="${c}"`);
  const glow = (x, y, r, o = 0.5) => dot(x, y, r, L, `opacity="${o}"`);
  const blob = (l, c, sw = 2.6) => l.map(([x, y, r]) => dot(x, y, r, c, `stroke="${K}" stroke-width="${sw * 2}"`)).join('') + l.map(([x, y, r]) => dot(x, y, r, c)).join('');
  const rays = (x, y, r, n = 7, a0 = -160, a1 = -20, l = 40, c = K, sw = 8) => A(Array.from({ length: n }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a); return line(`M${(x + r * C).toFixed(1)},${(y + r * S).toFixed(1)} L${(x + (r + l) * C).toFixed(1)},${(y + (r + l) * S).toFixed(1)}`, sw, c); }).join(''), { s: [1, 1.05], o: [x, y] });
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
  // 수염 있는 얼굴의 입: 수염 위에 덧그림. bd = 수염 그림, y 입 높이, c 입 빛깔(짙은 수염이면 L)
  const LIP = { smile: 'smile', happy: 'open', laugh: 'laugh', sad: 'sad', cry: 'sad', angry: 'sad', talk: 'open', surprise: 'oh', sleep: 'smile' };
  const lip = (m, y = 14, c = K) => ({ smile: line(`M2,${y} q6,5 12,0`, 2.6, c), open: P(`M1,${y - 2} H15 Q14,${y + 8} 8,${y + 8} Q2,${y + 8} 1,${y - 2}Z`, `fill="${c}"`), laugh: P(`M-2,${y - 3} H18 Q16,${y + 10} 8,${y + 10} Q0,${y + 10} -2,${y - 3}Z`, `fill="${c}"`), oh: `<ellipse cx="8" cy="${y + 2}" rx="4" ry="5" fill="${c}"/>`, sad: line(`M3,${y + 4} q5,-6 11,0`, 2.6, c), flat: line(`M3,${y + 1} h11`, 2.6, c) }[m] || '');
  const bearded = (o, bd, y, c) => ({ mouth: 'none', front: `${bd}${lip(o.mouth || LIP[o.mood || 'smile'], y, c)}${o.front || ''}` });
  // ── 옛 이스라엘의 마을 ──
  const wall = (x0, y0, x1, y1, c = L, sw = 5) => { let d = ''; for (let y = y0 + 44, i = 0; y < y1 - 8; y += 46, i++) for (let x = x0 + 26 + (i % 2) * 58; x < x1 - 50; x += 128) d += `M${x},${y} h42 `; return `${P(`M${x0},${y0} H${x1} V${y1} H${x0}Z`, ink(c, sw))}${line(d || 'M0,0', 3.4, MID)}`; };
  const arch = (x, y, w, h, c = K, sw = 5) => P(`M${x - w / 2},${y} V${y - h + w / 2} A${w / 2},${w / 2} 0 0 1 ${x + w / 2},${y - h + w / 2} V${y}Z`, ink(c, sw));
  // 납작 지붕 돌집: 바깥 계단, 아치문. 바닥 가운데 원점, 폭 약 300
  const home = (x, y, s = 1, { o = 1, c = L, stair = true, f = 1, up = true } = {}) => G(x, y, `<g opacity="${o}">${up ? wall(-20, -300, 120, -190, c, 4) + P('M-28,-300 H128 V-316 H-28Z', ink(TAN, 4)) + arch(50, -210, 34, 56, MID, 3.4) : ''}${wall(-150, -190, 150, 0, c, 4)}${P('M-160,-190 H160 V-208 H-160Z', ink(TAN, 4))}${arch(-60, 0, 74, 126, MID, 4)}${stair ? P('M40,0 V-30 H68 V-60 H96 V-90 H124 V-120 H150 V0Z', ink(TAN, 4)) : arch(72, -70, 44, 64, MID, 3.4)}</g>`, s, f);
  const town = (y, o = 0.45) => `<g opacity="${o}">${[[90, 0.62, 1], [300, 0.5, -1], [470, 0.7, 1], [690, 0.52, 1], [860, 0.66, -1], [1080, 0.58, 1]].map(([x, s, f], i) => home(x, y, s, { f, up: i % 2 === 0, stair: i % 3 !== 1 })).join('')}</g>`;
  const slope = (y, c, a = 0) => P(`M-40,${y} C120,${y - 60 + a} 260,${y - 50} 400,${y} C560,${y + 40} 700,${y - 70 - a} 860,${y - 50} C1000,${y - 30} 1100,${y + 20} 1240,${y - 20} V715 H-40Z`, ink(c, 5));
  // 올리브나무: 비틀린 굵은 줄기와 은빛 잎 뭉치
  const olive = (x, y, s = 1, { o = 1, c = TAN, f = 1 } = {}) => G(x, y, `<g opacity="${o}">${P('M-34,0 C-14,-30 -34,-70 -16,-104 C-30,-130 -56,-140 -70,-160 L-56,-170 C-36,-152 -14,-150 -2,-134 C10,-156 34,-160 50,-186 L66,-176 C54,-146 28,-130 22,-104 C30,-66 16,-34 42,0Z', ink(MID, 4))}${line('M-8,-10 C6,-44 -10,-70 4,-104 M14,-14 C10,-40 14,-60 10,-80', 3, L)}${blob([[-92, -186, 44], [-40, -222, 54], [24, -236, 56], [80, -204, 48], [-10, -186, 40]], c, 2.6)}${[[-100, -200], [-60, -236], [-20, -214], [10, -262], [44, -224], [84, -216], [66, -186], [-46, -192], [-88, -168]].map(([a, b], i) => line(`M${a},${b} q10,-14 24,-10 M${a + 8},${b + 14} q10,-10 22,-4`, 3.4, i % 3 ? L : K)).join('')}</g>`, s, f);
  const ground = (y = 600, c = TAN) => `${P(`M-40,${y} C260,${y - 12} 520,${y + 8} 760,${y - 2} C940,${y - 8} 1100,${y + 6} 1240,${y - 4} V715 H-40Z`, ink(c, 5))}${line(`M120,${y + 46} q30,-12 60,0 M480,${y + 76} q30,-12 60,0 M860,${y + 46} q30,-12 60,0 M1080,${y + 80} q30,-12 60,0`, 4, c === MID ? TAN : MID)}`;
  const plain = (c = L) => P('M-40,-20 H1240 V715 H-40Z', `fill="${c}"`);
  const run = (x, y, s = 1) => line([[0, 0], [-14, 34], [6, 68]].map(([a, b]) => `M${x + a * s},${y + b * s} h${-60 * s}`).join(' '), 8);
  const drops = (l, c = L) => l.map(([x, y]) => P(`M${x},${y} q10,18 0,26 q-12,-8 0,-26Z`, ink(c, 3.6))).join('');
  const q = (x, y, s = 1, c = '?') => G(x, y, c === '!' ? line('M0,-60 V10', 13) + dot(0, 40, 8, K) : line('M-20,-24 q0,-34 28,-34 q30,0 30,30 q0,20 -26,34 v18', 12) + dot(12, 46, 8.5, K), s);
  const shout = (x, y, s = 1, f = 1) => A(G(x, y, line('M0,-30 q22,30 0,60 M34,-52 q38,52 0,104 M70,-74 q54,74 0,148', 9), s, f), { s: [1, 1.08], o: [x, y] });
  // 여자 머릿수건(뒤로 늘어진 천), 남자 머릿수건(이마 끈과 목덜미 천)
  const veil = (c, len = 50) => ({ back: P(`M-24,-6 C-44,8 -42,${len - 10} -46,${len} L-12,${len - 6} L-10,0Z M30,-6 C50,8 48,${len - 10} 52,${len} L18,${len - 6} L16,0Z`, ink(c, 2.6)), hat: P('M-26,12 C-34,-28 -12,-38 4,-38 C22,-38 42,-28 34,12 C30,-10 20,-20 4,-20 C-10,-20 -20,-10 -26,12Z', ink(c, 2.6)) });
  const wrap = (c, band = K, len = 34) => ({ back: P(`M-20,-16 C-40,4 -36,${len - 8} -40,${len} L-14,${len - 6} L-10,0Z M28,-16 C46,4 42,${len - 8} 46,${len} L20,${len - 6} L16,0Z`, ink(c, 2.6)), hat: P('M-26,-4 C-28,-28 -14,-40 4,-40 C22,-40 38,-28 32,-4 C20,-16 -12,-16 -26,-4Z', ink(c, 2.8)) + line('M-26,-13 C-10,-24 18,-24 32,-13', 6, band) });
  // ── 사람들 ── old: 세월이 흐른 뒤 수염이 희끗
  const man = ({ old = false, ...o } = {}) => {
    const c = old ? TAN : MID, stub = P('M-22,-1 C-25,24 -13,36 5,36 C23,36 33,22 28,-1 C26,9 24,15 19,20 C13,26 1,26 -5,20 C-12,15 -18,9 -22,-1Z', ink(c, 2.4));
    return doll({ skirt: false, btn: false, w: 1.3, h: 1.02, c: L, c2: TAN, hose: L, face: 'wide', nose: 'big', brow: 'thick', hat: P('M-26,-6 C-30,-34 -10,-40 4,-40 C22,-40 38,-32 32,-6 C18,-18 -12,-18 -26,-6Z', ink(MID, 2.8)) + line('M-25,-12 C-10,-24 18,-24 31,-12', 6, L) + P('M30,-14 L48,-24 L44,-10 L50,0 L32,-6Z', ink(MID, 2.4)),
      deco: P('M-34,-104 H36 L40,-64 Q2,-44 -38,-64Z', ink(TAN, 2.6)) + line('M-32,-106 H34', 7, MID) + line('M-12,-148 L0,-118 L14,-148', 3), ...o, ...bearded(o, stub, 13) });
  };
  const gnarl = (len = 100) => line(`M0,${len} C-8,${len * 0.6} 10,${len * 0.3} 0,0 C-8,-30 6,-50 -4,-72 C-14,-92 -36,-86 -30,-70`, 15) + line(`M0,${len} C-8,${len * 0.6} 10,${len * 0.3} 0,0 C-8,-30 6,-50 -4,-72 C-14,-92 -36,-86 -30,-70`, 8, TAN);
  const gramp = (o = {}) => doll({ tuck: true, w: 0.92, h: 1.2, flare: 0.25, c: MID, c2: MID, face: 'long', old: true, eyes: 'happy', brow: 'thick', lean: 5, back: P('M-26,-8 C-44,10 -36,34 -34,46 H42 C44,34 50,10 32,-8Z', ink(MID, 2.8)), hat: P('M-26,16 C-40,-24 -14,-46 6,-44 C28,-44 48,-22 33,16 C31,-8 22,-21 4,-21 C-12,-21 -22,-8 -26,16Z', ink(MID, 2.8)), hold: gnarl(92), arm: [62, -112], arm2: [-42, -76], ...o,
    ...(o.away ? { mouth: 'none', front: '', hat: P('M-34,46 C-46,-10 -30,-46 4,-46 C38,-46 54,-10 42,46 Q4,58 -34,46Z', ink(MID, 2.8)) + line('M4,-44 C-2,-20 10,10 4,46 M-18,8 C-22,22 -22,32 -20,42 M27,8 C31,22 31,32 29,42', 2.4) } : bearded(o, P('M-14,10 C-20,34 -10,62 -4,82 L0,66 L6,92 L10,68 L18,80 C24,58 28,32 23,10 Q14,4 6,8 Q-4,4 -14,10Z', ink(L, 2.6)) + line('M-2,34 C-4,48 -2,58 0,66 M12,36 C14,48 12,58 10,68', 2.2), 17)) });
  const buyer = (o = {}) => doll({ w: 1.1, h: 1.1, flare: 0.4, c: MID, c2: MID, face: 'round', stache: 'curl', hat: wrap(L, RED).hat, back: wrap(L).back, deco: line('M-20,-102 H22', 7, L), mood: 'smile', ...o });
  const woman = (o = {}) => { const v = veil(L, 56); return doll({ w: 1.05, h: 0.98, flare: 0.5, c: TAN, c2: MID, face: 'egg', blush: true, back: v.back, hat: v.hat + P('M-16,-38 C-34,-56 -20,-84 -8,-88 V-98 H18 V-88 C32,-82 44,-56 24,-38Z', ink(TAN, 2.8)) + line('M-22,-62 q7,8 13,0 q7,8 13,0 q7,8 13,0 q6,6 10,0', 2.4), arm: [44, -210], ...o }); };
  const lad = (o = {}) => doll({ w: 0.8, h: 1.02, flare: 0.3, c: L, c2: TAN, face: 'slim', hair: 'messy', deco: line('M-18,-102 H20', 6, MID), ...o });
  const kidA = (o = {}) => doll({ skirt: false, btn: false, bare: true, w: 0.78, h: 0.66, c: TAN, c2: L, face: 'kid', hair: 'kid', mood: 'laugh', walk: true, arm: [70, -170], arm2: [-60, -130], ...o });
  const kidB = (o = {}) => doll({ bare: true, w: 0.78, h: 0.62, flare: 0.7, c: L, c2: L, face: 'round', hair: 'plain', back: P('M-24,0 C-44,6 -46,34 -36,42 C-28,34 -20,24 -16,10Z M28,0 C48,6 50,34 40,42 C32,34 26,24 22,10Z', ink(K, 1)), blush: true, mood: 'happy', walk: true, arm: [60, -120], arm2: [-66, -160], low: line('M-40,-20 H42', 5, MID), ...o });
  // ── 돌과 밭 ──
  const ST = ['M-30,0 C-38,-14 -28,-34 -8,-36 C14,-40 34,-26 32,-6 C28,4 -22,6 -30,0Z', 'M-26,0 L-32,-18 L-12,-32 L16,-30 L30,-12 L22,2Z', 'M-34,0 C-34,-18 -16,-26 6,-26 C26,-26 38,-12 34,0Z'];
  const stone = (x, y, s = 1, i = 0, r = 0, c = MID) => G(x, y, P(ST[i % 3], ink(c, 4)) + line('M-14,-22 q8,-6 18,-4', 3.4, L), s, 1, r);
  const stones = (l, c) => l.map(([x, y, s], i) => stone(x, y, s, i, (i * 37) % 24 - 12, c)).join('');
  const heart = (x, y, s) => G(x, y, P('M0,16 C-34,-8 -18,-36 0,-18 C18,-36 34,-8 0,16Z', ink(RED, 3)), s);
  // 낮은 돌담
  const fence = (x0, x1, y, h = 60, o = 1) => `<g opacity="${o}">${P(`M${x0},${y} V${y - h} H${x1} V${y}Z`, ink(L, 4))}${Array.from({ length: Math.ceil((x1 - x0) / 58) }, (_, i) => `${oval(x0 + 29 + i * 58, y - h * 0.24, 29, h * 0.24, TAN, 3.4)}${oval(x0 + 6 + i * 58, y - h * 0.68, 28, h * 0.24, i % 2 ? L : TAN, 3.4)}`).join('')}</g>`;
  const furrow = (y0, y1, c = MID) => `${P(`M-40,${y0} H1240 V${y1} H-40Z`, ink(c, 5))}${Array.from({ length: Math.floor((y1 - y0) / 32) }, (_, i) => line(`M-40,${y0 + 26 + i * 32} C300,${y0 + 14 + i * 32} 800,${y0 + 38 + i * 32} 1240,${y0 + 22 + i * 32}`, 4, TAN)).join('')}`;
  const road = (y, c = L) => `${P(`M-40,${y} H1240 V715 H-40Z`, ink(c, 5))}${line(`M60,${y + 36} h70 M340,${y + 70} h90 M700,${y + 34} h70 M980,${y + 74} h90`, 4, TAN)}`;
  const fly = (d) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="5" stroke-dasharray="4 16" stroke-linecap="round"/>`;
  // 위에서 본 굽은 길: 길가의 밭과 집
  const top = (path, extra = '') => `${plain(TAN)}${[[80, 60], [80, 90], [80, 120], [80, 150], [80, 180], [80, 210]].map(([x, y]) => line(`M${x},${y} h330`, 6, MID)).join('')}${line(path, 150)}${line(path, 136, L)}${extra}`;
  const roof = (x, y, s) => G(x, y, P('M-60,-50 H60 V50 H-60Z', ink(L, 5)) + P('M-46,-36 H46 V36 H-46Z', ink(TAN, 4)) + line('M10,-36 V36 M22,-24 h16 M22,-8 h16 M22,8 h16 M22,24 h16', 3), s);
  const PATH = 'M-60,520 C200,470 330,420 480,440 C680,470 700,250 900,220 C1040,200 1120,160 1260,100';
  const litter = [[540, 452, 0.9], [300, 470, 0.8], [720, 390, 0.85], [130, 510, 0.7], [860, 250, 0.7], [640, 470, 0.6], [1010, 220, 0.6], [420, 430, 0.7]];
  return [
    // 돌 많은 넓은 밭
    { ko: [0, 1, 2], en: [0, 0, 1], sky: 'day', light: [0.6, 0.3], draw: () => { const s = at.step; return s === 0 ? `${slope(270, L)}${furrow(300, 540)}${home(170, 330, 0.62)}${olive(1010, 330, 0.75)}${G(640, 470, man({ mood: 'smile', arm: [52, -76], arm2: [-52, -76] }), 0.85)}${fence(-40, 1240, 580, 56)}${road(580)}`
      : s === 1 ? `${furrow(180, 715)}${stones([[150, 300, 1.3], [380, 270, 1], [600, 320, 1.7], [860, 270, 1.2], [1080, 320, 1.5], [240, 440, 1.9], [500, 470, 1.4], [760, 460, 2.1], [1020, 480, 1.7], [110, 600, 1.8], [400, 620, 2.4], [660, 600, 1.7], [900, 630, 2.3], [1130, 620, 1.6]], TAN)}${G(1000, 176, man({ mood: 'surprise' }), 0.5)}`
        : `${furrow(520, 715)}${stones([[130, 600, 1.2], [260, 660, 1], [930, 600, 1.4], [1080, 660, 1.1], [820, 680, 0.9]], TAN)}${G(540, 790, man({ mood: 'angry', mouth: 'sad', arm: [80, -160], arm2: [-60, -110], hold: stone(6, 10, 0.85, 1, 10) }), 2.35)}${N('아저씨', 540, 100)}`; } },
    // 담장 너머로 휙휙
    { ko: [3, 4], en: [2, 3], sky: 'day', light: [0.65, 0.4], draw: () => at.step === 0 ? `${slope(400, L)}${furrow(470, 660)}${stones([[90, 560, 0.9], [420, 600, 0.8]], TAN)}${G(270, 650, man({ mood: 'smile', brow: 'angry', lean: 12, arm: [72, -190], arm2: [-60, -120] }), 1.7)}${P('M700,470 H1240 V715 H660Z', ink(L, 5))}${line('M800,600 h70 M960,660 h90 M1080,560 h70', 4, TAN)}${fence(600, 774, 680, 170)}${fly('M430,300 C560,120 720,130 900,330')}${A(stone(700, 172, 1.2, 1, 30) + stone(560, 210, 0.9, 0, -20), { t: [[-20, 10], [20, 0]] })}${stone(960, 420, 1.1, 2, 50)}${line('M910,350 l-20,-24 M940,340 l-14,-28', 6)}`
      : `${furrow(-20, 210)}${stones([[200, 120, 0.8], [900, 90, 0.9]], TAN)}${fence(-40, 1240, 280, 80)}${road(280)}${stone(300, 420, 1.7, 0, 20)}${stone(620, 560, 2.3, 1, -14)}${stone(930, 430, 1.8, 2, 8)}${A(line('M210,340 q-30,30 -10,66 M190,330 q-46,40 -20,90 M500,450 q-40,40 -14,90 M474,440 q-56,50 -24,120 M836,360 q-30,28 -12,60', 7), { t: [[0, 0], [-10, 0]] })}` },
    // 모두가 다니는 길, 할아버지가 보다
    { ko: [5, 6], en: [4, 5], sky: 'day', light: [0.5, 0.4], draw: () => at.step === 0 ? `${town(430, 0.6)}${road(480)}${G(230, 640, woman({ walk: true, mood: 'smile' }), 1.25)}${G(530, 600, lad({ walk: true, mood: 'happy', arm: [70, -160], arm2: [-54, -84] }), 1.15)}${G(770, 660, kidA({ arm: [60, -110] }), 1.3)}${G(1000, 620, kidB(), 1.2, -1)}`
      : `${furrow(300, 460)}${G(960, 470, man({ lean: 8, mood: 'smile', arm: [76, -180], arm2: [-52, -78] }), 1.05, -1)}${A(stone(740, 240, 0.9, 1, 20), { t: [[10, -10], [-20, 10]] })}${fence(-40, 1240, 500, 74)}${road(500)}${stone(560, 640, 0.9, 0)}${G(300, 690, gramp({ mood: 'smile', eyes: 'big', brow: 'up' }), 1.65)}` },
    // 네 것이 아닌 곳에서 네 것인 곳으로
    { ko: [7, 8, 9], en: [6, 7, 9], sky: 'day', light: [0.5, 0.4], draw: () => { const s = at.step; return s === 0 ? `${G(560, 880, gramp({ mood: 'smile', mouth: 'open', eyes: 'dot', arm: [66, -104], hold: gnarl(60) }), 2.65)}${N('할아버지', 570, 90)}`
      : s === 1 ? `${furrow(500, 715)}${G(420, 780, man({ mood: 'laugh', arm: [84, -120], arm2: [-60, -170] }), 2.3)}${G(1040, 640, gramp({ mood: 'smile', eyes: 'dot' }), 1.25, -1)}${fence(900, 1240, 715, 180)}${N('아저씨', 420, 130)}`
        : `${plain()}${G(560, 1060, gramp({ mood: 'smile', eyes: 'happy', arm: [34, -84], hold: '', arm2: [-42, -80] }), 3.4)}${N('할아버지', 570, 60)}`; } },
    // 빙그레 웃고 가 버린 할아버지
    { ko: [10, 11, 12], en: [10, 11, 11], sky: 'day', light: [0.6, 0.35], draw: () => { const s = at.step; return s === 0 ? `${slope(330, L)}${P('M-40,430 H1240 V715 H-40Z', ink(TAN, 5))}${P('M200,715 C420,600 700,560 760,480 C790,450 880,436 960,430 H1010 C960,450 960,480 930,520 C860,600 800,640 780,715Z', ink(L, 5))}${G(860, 520, gramp({ walk: true, away: true }), 0.95)}${olive(180, 480, 1)}${fence(-40, 420, 640, 90)}`
      : s === 1 ? `${furrow(560, 715)}${G(560, 800, man({ mood: 'smile', brow: 'up', mouth: 'open', eyes: 'big', arm: [44, -206], arm2: [-60, -100] }), 2.4)}${q(880, 230, 1.5)}${N('아저씨', 560, 120)}`
        : `${plain()}${P('M-40,-20 H1240 V300 H-40Z', ink(MID, 5))}${G(610, 330, man({ mood: 'angry', mouth: 'smile', lean: 6, arm: [84, -180], arm2: [-84, -180], hold: stone(6, 0, 0.7), hold2: stone(-6, 0, 0.7, 1) }), 1.2)}${fence(-40, 1240, 360, 90)}${road(360)}${stones([[150, 470, 1.1], [390, 580, 1.4], [820, 560, 1.3], [1060, 470, 1.1], [600, 520, 1], [980, 650, 1.2], [210, 650, 1.2]])}${A(stone(340, 230, 1, 2, 40, L) + stone(900, 220, 1, 1, -30, L), { t: [[0, -30], [0, 30]] })}`; } },
    // 세월이 흘러 밭을 팔다
    { ko: [13, 14], en: [12, 13], sky: 'dusk', light: [0.5, 0.4], draw: () => at.step === 0 ? `${slope(380, L)}${olive(600, 430, 1)}${furrow(420, 600)}${G(330, 690, man({ old: true, mood: 'sad', arm: [80, -130], arm2: [-52, -78] }), 1.6)}${G(860, 690, buyer({ arm: [84, -130], arm2: [-50, -80], hold: G(10, -6, P('M-10,-34 C-44,-20 -46,24 -26,30 H26 C46,24 44,-20 10,-34 L18,-50 H-18Z', ink(TAN, 3.4)) + line('M-14,-34 H14', 5), 0.8) }), 1.55, -1)}`
      : `${slope(330, L)}${furrow(400, 560)}${G(980, 480, buyer({ c2: L, mood: 'happy', arm: [60, -190] }), 0.75, -1)}${home(180, 420, 0.55)}${fence(-40, 1240, 600, 80)}${road(600)}${G(560, 740, man({ old: true, mood: 'sad', brow: 'sad', arm: [30, -92], arm2: [-50, -78] }), 2)}${N('아저씨', 560, 200)}` },
    // 턱! 돌에 걸려 넘어지다
    { ko: [15, 16, 17], en: [14, 14, 15], sky: 'dusk', light: [0.5, 0.4], draw: () => { const s = at.step; return s === 0 ? `${slope(400, L)}${fence(-40, 1240, 500, 60, 0.7)}${road(500)}${stones([[860, 650, 1.1], [1060, 580, 0.8]])}${G(420, 670, man({ old: true, walk: true, mood: 'sad', brow: 'sad', hd: 10, arm: [48, -76], arm2: [-48, -76] }), 1.55)}`
      : s === 1 ? `${road(520)}${line('M330,-20 L420,420', 130)}${line('M330,-20 L420,420', 118, TAN)}${line('M420,380 L430,500', 84)}${line('M420,380 L430,506', 74, L)}${P('M376,470 H476 C520,480 610,500 640,540 C652,566 640,580 620,580 H380Z', ink(MID, 6))}${line('M400,540 H610', 5, L)}${stone(730, 590, 3.3, 1, 0)}${A(line('M650,430 l-10,-60 M710,430 l10,-66 M770,450 l44,-50 M600,460 l-40,-44', 11, RED), { s: [1, 1.08], o: [690, 480] })}`
        : `${road(520)}${G(500, 590, man({ old: true, mood: 'surprise', eyes: 'tight', mouth: 'laugh', arm: [70, -190], arm2: [-60, -180], walk: true }), 1.75, 1, 80)}${stone(420, 672, 1.4, 1)}${line('M430,560 l-30,-40 M480,520 l-10,-50 M390,610 l-44,-14', 9, RED)}${N('아저씨', 920, 330)}`; } },
    // 예전에 던진 그 돌
    { ko: [18, 19], en: [16, 16], sky: 'dusk', light: [0.5, 0.4], draw: () => at.step === 0 ? `${road(440)}${G(330, 720, man({ old: true, sit: true, mood: 'surprise', mouth: 'oh', lean: 14, arm: [70, -96], arm2: [-54, -84] }), 1.9)}${stone(700, 640, 2.6, 1)}${st.thought(`${plain(TAN)}${G(890, 420, man({ mood: 'smile', brow: 'angry', arm: [76, -180], arm2: [-52, -80] }), 0.95)}${stone(1010, 200, 0.9, 1, 20)}`, { x: 910, y: 270, r: 165, from: [470, 330] })}`
      : `${top(PATH, stones(litter))}${roof(980, 440, 1.2)}${roof(1110, 560, 1)}${roof(700, 90, 0.9)}${G(230, 560, man({ old: true, mood: 'sad' }), 0.55)}` },
    // 이제 알겠다: 밭은 남의 것, 길은 언제나 내가 다니는 길
    { ko: [20, 21], en: [17, 18], sky: 'dusk', light: [0.5, 0.4], draw: () => at.step === 0 ? `${rays(570, 330, 330, 7, -165, -15, 36)}${G(560, 850, man({ old: true, mood: 'surprise', mouth: 'open', eyes: 'big', arm: [44, -196], arm2: [-52, -80] }), 2.7)}${N('아저씨', 560, 70)}`
      : `${st.split(`${plain()}${slope(300, L)}${P('M-40,360 H700 V715 H-40Z', ink(MID, 5))}${line('M-40,400 H700 M-40,440 H700 M-40,480 H700 M-40,520 H700 M-40,560 H700 M-40,600 H700', 4, TAN)}${G(250, 560, buyer({ c2: L, mood: 'happy', arm: [60, -190], arm2: [-50, -80] }), 1.2)}`, `${plain(TAN)}${P('M480,715 C640,600 900,520 900,400 C900,330 960,290 1010,270 H1060 C1030,320 1080,370 1080,440 C1080,560 1000,640 960,715Z', ink(L, 5))}${stones([[760, 640, 0.8], [960, 480, 0.7]])}`, { x: 560 })}${G(880, 650, man({ old: true, mood: 'smile', mouth: 'open', arm: [60, -160], arm2: [-50, -80] }), 1.5, -1)}${heart(720, 200, 1.6)}${N('아저씨', 880, 270)}` },
    // 돌을 하나하나 줍다
    { ko: [22], en: [19], sky: 'dawn', light: [0.5, 0.4], draw: () => `${slope(400, L)}${fence(-40, 1240, 480, 60, 0.7)}${road(480)}${G(480, 650, man({ old: true, mood: 'smile', lean: 36, arm: [62, -72], arm2: [-10, -84] }), 1.75)}${stone(740, 620, 1.3, 1)}${P('M130,540 H330 L306,670 H154Z', ink(TAN, 5))}${line('M136,570 H324 M146,610 H314 M160,540 L176,668 M230,540 V668 M300,540 L286,668', 4, MID)}${stones([[180, 540, 1], [240, 528, 1.2], [296, 544, 0.9], [216, 500, 0.9]])}${stone(1000, 600, 0.9, 0)}` },
    // 넘어지지 않는 깨끗한 길
    { ko: [23, 24], en: [20, 21], sky: 'dawn', light: [0.5, 0.4], draw: () => at.step === 0 ? `${town(420, 0.6)}${road(470)}${G(260, 640, kidB({ arm: [66, -160] }), 1.7)}${G(560, 620, kidA(), 1.7)}${G(880, 650, kidA({ c: L, c2: MID, hair: 'messy', freckle: true, face: 'round', arm: [70, -110] }), 1.6)}${run(160, 520)}`
      : `${slope(330, L)}${P('M-40,430 H1240 V715 H-40Z', ink(TAN, 5))}${P('M60,715 C240,600 480,520 520,430 H680 C720,520 960,600 1140,715Z', ink(L, 5))}${olive(130, 520, 1.1)}${home(1050, 510, 0.85)}${G(420, 660, woman({ mood: 'happy' }), 1.15)}${G(600, 660, man({ old: true, mood: 'happy', arm: [56, -84], arm2: [-56, -84] }), 1.25)}${G(770, 665, kidA({ walk: false, mood: 'happy', arm: [50, -84], arm2: [-50, -120] }), 1.2)}${heart(600, 270, 1.5)}` },
  ];
};
