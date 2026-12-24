// 하늘의 공놀이(이누이트 옛이야기, 오로라). ko·en: 단계마다 시작하는 본문 줄 번호
// 아기크 — 얼굴보다 훨씬 큰 털모자, 소매가 긴 털옷에 붉은 끈으로 이은 벙어리장갑, 발그레한 볼    할머니 — 두 갈래 흰 땋은 머리, 자락에 물결무늬를 두른 긴 털옷, 웃는 눈주름
// 하늘의 조상님들 — 빛으로 된 둥근 사람들, 할아버지는 긴 콧수염과 뾰족한 모자    개 — 두툼한 목털의 썰매개
import stage from './kit-stage.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, cut, at, fist, feat } = k;
  const SKIN = '#b8874c'; // 이 나라 사람의 살빛
  const TAN = '#c8a05a', MID = '#7d5a30', st = stage(k);
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 3) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const dot = (x, y, r, c = L, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
  const oval = (x, y, rx, ry, c = L, sw = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ink(c, sw)}/>`;
  const earth = (y = 580, c = K) => P(`M-40,${y} C240,${y - 12} 440,${y + 8} 660,${y} C880,${y - 8} 1060,${y + 8} 1240,${y - 6} V715 H-40Z`, `fill="${c}"`);
  const glow = (x, y, r, o = 0.5) => dot(x, y, r, L, `opacity="${o}"`);
  const blob = (l, c, sw = 2.6) => l.map(([x, y, r]) => dot(x, y, r, c, `stroke="${K}" stroke-width="${sw * 2}"`)).join('') + l.map(([x, y, r]) => dot(x, y, r, c)).join('');
  const rays = (x, y, r, n = 7, a0 = -160, a1 = -20, l = 40, c = K, sw = 8) => A(Array.from({ length: n }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a); return line(`M${(x + r * C).toFixed(1)},${(y + r * S).toFixed(1)} L${(x + (r + l) * C).toFixed(1)},${(y + (r + l) * S).toFixed(1)}`, sw, c); }).join(''), { s: [1, 1.05], o: [x, y] });
  const tube = (d, sw, c) => line(d, sw + 6) + line(d, sw, c);
  const who = (name, x, y, s, svg, flip = 1, hh = 250, dx = 0) => G(x, y, svg, s, flip) + N(name, Math.round(x + dx * s * flip), Math.max(34, Math.round(y - hh * s)));
  const S = (ko, en, sky, light, ...f) => ({ ko, en, sky, light, draw: () => f[at.step]() });
  const drop = (x, y, s = 1, c = L) => G(x, y, P('M0,-16 C10,-2 10,12 0,12 C-10,12 -10,-2 0,-16Z', ink(c, 3)), s);
  const drops = (l) => A(l.map((a) => drop(...a)).join(''), { t: [[0, 0], [0, 12]] });
  // 사람 하나: 발끝 원점. skirt 치마/바지, c 윗옷·c2 아래옷 짙기, w 너비, h 몸 길이, sit·kneel·walk, arm·arm2 손끝, hold·hold2 든 것, back·front·hat 머리 뒤·얼굴 위·쓰개, deco 몸 위 장식
  // 얼굴 살빛만 갈색으로(흰머리는 그대로 둠)
  const face = (f) => { const h = (x) => k.head({ view: 'front', ...f, ...x }, { back: '<!--b-->', front: '<!--f-->', hat: '<!--h-->' }); let n = h({ hair: 'none' }).split(L).length - 1; return h({ hair: f.hair || 'none' }).replaceAll(L, () => (n-- > 0 ? SKIN : L)); };
  const doll = (o = {}) => {
    const { skirt = true, c = K, c2 = c, w = 1, h = 1, arm = [44, -92], arm2 = [-44, -92], hold = '', hold2 = '', hd = 0, lean = 0, walk = false, sit = false, kneel = false, big = 1.5, back = '', front = '', hat = '', deco = '', low = '', ruff = '', hose = TAN, ...f } = o;
    const ed = (q) => (q === K ? `fill="${K}" stroke="${L}" stroke-width="2" stroke-linejoin="round"` : ink(q, 3.2)), sm = (q) => (q === K ? L : K);
    const limbO = (s, e, hd2, it) => {
      const [dx, dy] = [e[0] - s[0], e[1] - s[1]], d = Math.hypot(dx, dy) || 1, b = Math.sqrt(Math.max(0, 74 * 74 - d * d)) * 0.6, q = (Math.abs(dx / d) < 0.35 ? s[0] * -dy > 0 : dx > 0) ? 1 : -1, m = [s[0] + dx / 2 - (dy / d) * b * q, s[1] + dy / 2 + (dx / d) * b * q];
      const r = `M${s} Q${m[0].toFixed(1)},${m[1].toFixed(1)} ${e}`;
      return `${it ? G(e[0], e[1], it) : ''}${line(r, 21, c === K ? L : K)}${line(r, c === K ? 17 : 15, c)}${fist(e[0], e[1], 9.5).replaceAll(L, SKIN)}`;
    };
    const dn = sit || kneel ? 42 : 0, W = (x) => +(x * w).toFixed(1);
    const shoe = (x, y = 0) => P(`M${x - 9},${y - 12} H${x + 8} C${x + 18},${y - 10} ${x + 24},${y - 6} ${x + 22},${y} H${x - 10}Z`, ed(K));
    const leg = (x, r) => { const d = P(`M${x - 8},-48 H${x + 8} L${x + 7},-8 H${x - 7}Z`, ink(hose, 2.8)) + P(`M${x - 13},-76 H${x + 13} L${x + 11},-34 H${x - 11}Z`, ed(c2)) + shoe(x); return walk ? A(d, { o: [x * 0.3, -70], r }) : d; };
    const under = skirt
      ? (dn ? P(`M${W(-18)},-58 C${W(-54)},-50 ${W(-64)},-20 ${W(-62)},0 H${W(68)} C${W(72)},-26 ${W(56)},-54 ${W(20)},-58Z`, ed(c2)) + line(`M${W(-20)},-44 C${W(-32)},-30 ${W(-34)},-18 ${W(-34)},-8 M${W(16)},-46 C${W(34)},-34 ${W(38)},-20 ${W(38)},-8`, 2.6, sm(c2))
        : (walk ? A(shoe(-20), { o: [0, -60], r: [-10, 10] }) + A(shoe(16), { o: [0, -60], r: [10, -10] }) : shoe(-22) + shoe(14)) + P(`M${W(-17)},-100 C${W(-42)},-84 ${W(-60)},-34 ${W(-62)},-7 C${W(-30)},1 ${W(30)},1 ${W(62)},-7 C${W(60)},-34 ${W(44)},-84 ${W(19)},-100Z`, ed(c2)) + line(`M${W(-9)},-90 C${W(-24)},-62 ${W(-32)},-34 ${W(-32)},-10 M${W(10)},-90 C${W(24)},-62 ${W(34)},-34 ${W(34)},-10`, 2.6, sm(c2)))
      : sit ? line('M-6,-46 H40 V-22', 27, sm(c2)) + line('M-6,-46 H40 V-22', 23, c2) + line('M40,-18 V-8', 15, K) + line('M40,-18 V-8', 10, hose) + shoe(40)
        : kneel ? line('M-6,-44 L-12,-10 L-46,-8', 25, sm(c2)) + line('M-6,-44 L-12,-10 L-46,-8', 21, c2) + line('M6,-46 L42,-44 V-10', 25, sm(c2)) + line('M6,-46 L42,-44 V-14', 21, c2) + shoe(40)
          : leg(-14, [-16, 14]) + leg(14, [14, -16]);
    const top = skirt ? P(`M${W(-20)},-150 C${W(-28)},-130 ${W(-22)},-110 ${W(-18)},-96 H${W(20)} C${W(24)},-110 ${W(30)},-130 ${W(22)},-150 C10,-157 -8,-157 ${W(-20)},-150Z`, ed(c))
      : P(`M${W(-22)},-150 C${W(-32)},-126 ${W(-34)},-96 ${W(-42)},${dn ? -78 : -52} H${W(44)} C${W(36)},-96 ${W(34)},-126 ${W(24)},-150 C10,-157 -8,-157 ${W(-22)},-150Z`, ed(c)) + line(`M2,-146 V${dn ? -82 : -56}`, 2.6, sm(c)) + [-134, -116, -98].map((y) => dot(9, y, 2.8, sm(c))).join('');
    return `<g transform="scale(1,${h})">${under}${low}<g transform="translate(0,${dn}) rotate(${lean},0,-98)">${limbO([W(-17), -140], arm2, 0, hold2)}${top}${deco}<g transform="translate(-2,-187) scale(${big},${+(big / h).toFixed(3)}) rotate(${hd - lean * 0.5})">${face(f).replace('<!--b-->', () => back).replace('<!--f-->', () => front).replace('<!--h-->', () => hat)}</g>${ruff}${limbO([W(18), -140], arm, 0, hold)}</g></g>`;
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
  const TYPES = {
    wolf: { c: MID, W: 44, back: P('M-24,-10 L-28,-56 L4,-30Z M38,-10 L42,-56 L10,-30Z', ink(MID, 3)), skull: 'M-30,-4 C-28,-24 -12,-32 7,-32 C26,-32 42,-24 44,-4 L56,4 L42,8 L50,18 L34,18 C26,30 18,36 7,36 C-4,36 -12,30 -20,18 L-36,18 L-28,8 L-42,4Z', face: P('M-16,-10 C-6,-14 0,-6 0,6 H14 C14,-6 20,-14 30,-10 C36,2 28,20 20,30 C14,35 0,35 -6,30 C-14,20 -22,2 -16,-10Z', `fill="${L}"`) + P('M-1,8 H15 Q14,18 7,18 Q0,18 -1,8Z', `fill="${K}"`), my: 24, tail: P('M-30,-46 C-64,-50 -84,-20 -92,4 C-66,4 -40,-6 -26,-26Z', ink(MID, 3)), belly: L },
  };
  // 복슬복슬한 털 테두리: 얼굴 둘레를 둥글게
  const puffs = (r, n, pr, a0 = 145, a1 = 395) => Array.from({ length: n }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / (n - 1)) * Math.PI) / 180; return [+(r * Math.cos(a)).toFixed(1), +(r * Math.sin(a)).toFixed(1), pr]; });
  const ruffH = (big = 1, c = TAN) => G(3, 0, blob(puffs(34, 15, 9), c, 2.2), big);
  const zig = (y, x0, x1, c = RED) => line(`M${x0},${y} ${Array.from({ length: Math.floor((x1 - x0) / 9) }, (_, i) => `l9,${i % 2 ? -9 : 9}`).join(' ')}`, 4, c);
  // ── 아기크: 키 약 200 ──
  const boy = (o = {}) => doll({ skirt: false, c: L, c2: MID, w: 1.12, h: 0.84, hair: 'kid', face: 'kid', big: 1.75, blush: true, hat: ruffH(1.04), deco: line('M-30,-140 C-20,-104 26,-104 34,-140', 5, RED) + zig(-66, -36, 38, K), hose: MID, ...o });
  const plait = P('M-22,-160 C-36,-140 -34,-112 -24,-92 L-18,-78 L-12,-92 C-10,-112 -10,-140 -10,-160Z M14,-160 C14,-140 14,-112 16,-92 L22,-78 L28,-92 C36,-112 38,-140 26,-160Z', ink(L, 3)) + line('M-31,-140 l18,8 M-31,-122 l18,8 M-28,-104 l14,6 M33,-140 l-18,8 M33,-122 l-17,8 M30,-104 l-13,6', 2.6) + line('M-24,-93 h12 M16,-93 h12', 5, RED);
  const gran = (o = {}) => doll({ c: MID, c2: MID, w: 1.12, hair: 'plain', hairC: 'white', old: true, face: 'round', mood: 'happy', blush: true, hat: ruffH(1), ruff: plait, low: zig(-30, -56, 58, L) + line('M-60,-14 C-30,-4 30,-4 60,-14', 7, L), ...o });
  // 뒷모습: 털모자와 옷자락
  const backP = (c, s, up = '') => `${up}${P(`M-46,0 C-52,-60 -34,-118 0,-118 C34,-118 52,-60 46,0Z`, ink(c, 4))}${zig(-26, -40, 40, c === MID ? L : RED)}${P('M-40,-150 C-44,-196 44,-196 40,-150 C42,-116 26,-104 0,-104 C-26,-104 -42,-116 -40,-150Z', ink(TAN, 4))}${G(0, -148, blob(puffs(44, 15, 10, 150, 390), TAN, 2.2))}`;
  const husky = (o = {}) => beast('wolf', { ...o });
  // ── 하늘 ──
  const stars = Array.from({ length: 26 }, (_, i) => dot((i * 233 + 40) % 1190, 20 + ((i * 83) % 330), 3.5 + (i % 3), L)).join('');
  // 오로라 커튼: x0 에서 물결치며 내려온 빛줄기
  const curtain = (x0, y0, n, amp, h, op = 0.5, c = L, ph = 0) => { const p = Array.from({ length: n }, (_, i) => [x0 + i * 26, y0 + Math.sin(i * 0.55 + ph) * amp]); return A(`<g opacity="${op}">${P(`M${p.map(([x, y]) => `${x},${y.toFixed(0)}`).join(' L')} L${p.slice().reverse().map(([x, y], i) => `${x},${(y - h * (0.72 + 0.28 * Math.sin(i * 1.3 + ph))).toFixed(0)}`).join(' L')}Z`, `fill="${c}" opacity=".5"`)}${p.map(([x, y], i) => line(`M${x},${y.toFixed(0)} L${x + 8},${(y - h * (0.7 + 0.3 * Math.sin(i * 2.1 + ph))).toFixed(0)}`, i % 3 ? 7 : 12, c)).join('')}${line(`M${p.map(([x, y]) => `${x},${y.toFixed(0)}`).join(' L')}`, 10, c)}</g>`, { t: [[-10, 0], [12, -6]] }); };
  const aurora = (op = 1) => curtain(-30, 330, 48, 46, 230, 0.55 * op) + curtain(120, 220, 34, 38, 170, 0.5 * op, RED, 2);
  // 빛으로 된 사람: 가운데 원점, 키 약 200. 팔다리 끝점
  const spirit = ({ a = [70, -30], b = [-70, -30], p = [34, 100], q = [-34, 100], face = true, gp = false, op = 0.92 } = {}) => `<g opacity="${op}">${[[14, -44, a, 20], [-14, -44, b, -20], [14, 30, p, 8], [-14, 30, q, -8]].map(([x, y, e, k2]) => line(`M${x},${y} Q${(x + e[0]) / 2 + k2},${(y + e[1]) / 2} ${e}`, 25, K) + line(`M${x},${y} Q${(x + e[0]) / 2 + k2},${(y + e[1]) / 2} ${e}`, 19, L)).join('')}${P('M0,-66 C30,-66 40,20 36,46 C20,58 -20,58 -36,46 C-40,20 -30,-66 0,-66Z', ink(L, 3))}${zig(34, -30, 30, TAN)}${dot(0, -92, 40, L, `stroke="${K}" stroke-width="3"`)}${G(0, -92, blob(puffs(40, 15, 10, 130, 410), L, 1.6) + dot(0, 0, 34))}${face ? line('M-18,-94 q7,-9 14,0 M6,-94 q7,-9 14,0', 3.4) + (gp ? P('M1,-80 C-8,-86 -24,-80 -34,-66 C-20,-66 -6,-66 1,-74 C8,-66 22,-66 36,-66 C26,-80 10,-86 1,-80Z', ink(L, 2.8)) + line('M-6,-66 q7,7 14,0', 3) : P('M-10,-80 H12 Q10,-66 1,-66 Q-8,-66 -10,-80Z', `fill="${K}"`)) : ''}</g>`;
  const ball = (x, y, s = 1) => G(x, y, dot(0, 0, 26, L, `stroke="${K}" stroke-width="4"`) + line('M-26,0 C-10,10 10,10 26,0 M0,-26 C-10,-10 -10,10 0,26', 4, RED), s);
  const swoosh = (d) => line(d, 26, L, 'opacity=".45"') + line(d, 9, L);
  // ── 땅 ──
  const snow = (y = 560) => P(`M-40,${y} C200,${y - 26} 420,${y + 14} 660,${y - 4} C880,${y - 20} 1060,${y + 12} 1240,${y - 10} V715 H-40Z`, ink(L, 5));
  const igloo = (x, y, s, lit = true) => G(x, y, P('M-150,0 C-150,-190 150,-190 150,0Z', ink(L, 5)) + line('M-144,-46 H144 M-118,-92 H118 M-90,-46 V0 M-20,-46 V0 M30,-92 V-46 M-60,-92 V-46 M0,-140 V-92 M100,-46 V-92', 4, MID) + P('M36,0 V-46 C40,-100 140,-100 146,-46 V0Z', ink(L, 5)) + P('M58,0 V-38 C62,-74 120,-74 124,-38 V0Z', ink(lit ? TAN : K, 4)) + (lit ? P('M76,0 C70,-20 88,-26 90,-46 C104,-30 108,-14 102,0Z', ink(RED, 2)) : ''), s);
  const flames = (n = 7, w = 200) => A(Array.from({ length: n }, (_, i) => { const x = -w / 2 + 14 + (i * (w - 28)) / (n - 1), h = 30 + (i % 3) * 8; return P(`M${x - 11},0 C${x - 14},-16 ${x - 3},-20 ${x},${-h} C${x + 5},-20 ${x + 14},-16 ${x + 11},0Z`, ink(i % 2 ? L : RED, 3)); }).join(''), { s: [1, 1.14], o: [0, 0] });
  const lampOn = (x, y, s = 1) => G(x, y, line('M-54,0 L-66,34 M54,0 L66,34', 10) + G(0, -30, flames()) + P('M-116,-34 H116 C104,-6 60,4 0,4 C-60,4 -104,-6 -116,-34Z', ink(MID, 5)), s);
  const inside = (extra = '') => `${P('M-40,-20 H1240 V715 H-40Z', `fill="${MID}"`)}${P('M30,620 C30,200 260,30 600,30 C940,30 1170,200 1170,620Z', ink(L, 6))}${line('M60,470 C80,480 1110,480 1140,470 M120,320 C200,334 1000,334 1080,320 M260,180 C340,190 860,190 940,180 M220,474 V620 M420,478 V620 M790,478 V620 M980,474 V620 M320,332 V476 M560,334 V478 M890,330 V476 M430,188 V332 M780,188 V332', 3.4, TAN)}${extra}${P('M-40,612 C300,600 900,600 1240,612 V715 H-40Z', ink(TAN, 5))}`;
  const sky = (op = 1) => stars + aurora(op);
  const twinkle = (x, y, s = 1) => A(G(x, y, P('M0,-40 L8,-8 L40,0 L8,8 L0,40 L-8,8 L-40,0 L-8,-8Z', `fill="${L}"`), s), { s: [0.8, 1.2], o: [x, y] });
  return [
    // 얼음집, 긴 밤
    S([0, 1, 2, 3], [0, 1, 2, 3], 'late', [0.5, 0.5],
      () => `${snow(500)}${igloo(760, 590, 1.55)}${G(300, 650, boy({ mood: 'happy', arm: [70, -170] }), 1.25)}${G(480, 655, husky({ mood: 'happy', open: true }), 0.7, -1)}`,
      () => `${stars}${P('M-40,520 C200,500 500,530 760,512 C960,500 1100,522 1240,510 V715 H-40Z', ink(L, 5))}${P('M520,514 C560,488 640,488 684,514Z', `fill="${RED}"`)}${igloo(330, 600, 0.45)}${line('M380,610 q60,24 60,60 q0,30 60,50', 4, MID)}`,
      () => `${P('M-40,-20 H1240 V715 H-40Z', ink(L, 4))}${line('M-40,160 H1240 M-40,340 H1240 M-40,520 H1240 M150,-20 V160 M420,-20 V160 M800,-20 V160 M1050,-20 V160 M90,160 V340 M1110,160 V340 M150,340 V520 M1060,340 V520 M90,520 V715 M1120,520 V715', 5, TAN)}${P('M260,715 V330 C270,40 930,40 940,330 V715Z', ink(K, 9))}${G(600, 770, boy({ mood: 'sad', brow: 'sad', mouth: 'talk', eyes: 'big', arm: [26, -146], arm2: [-30, -146], hd: -6 }), 2.4)}${N('아기크', 595, 160)}`,
      () => `${inside()}${G(420, 700, gran({ mood: 'smile', mouth: 'open', arm: [74, -212], arm2: [-44, -90] }), 1.85)}${G(840, 690, boy({ eyes: 'big', hd: -10 }), 1.35, -1)}${lampOn(1040, 630, 0.6)}${N('할머니', 415, 210)}`),
    // 밖으로, 뽀드득
    S([4, 5], [4, 4], 'night', [0.5, 0.5],
      () => `${inside()}${G(740, 760, gran({ arm: [92, -96], arm2: [66, -140], hd: 6 }), 2.1, -1)}${G(440, 700, boy({ eyes: 'happy', mouth: 'pout', onHead: P('M-22,16 C-10,28 18,28 28,16 L32,30 C16,42 -12,42 -26,30Z', ink(RED, 3)) }), 1.75)}`,
      () => `${stars}${snow(400)}${[[180, 640], [330, 560], [470, 650], [600, 565]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="56" ry="20" ${ink(TAN, 5)}/>`).join('')}${[[780, 660, L, 3.4], [960, 560, L, 2.6]].map(([x, y, c, s]) => A(G(x, y, P('M-16,-150 H16 L17,-12 C32,-10 38,-4 37,4 H-18Z', ink(TAN, 2.4)) + P('M-22,-300 H22 V-80 H-20Z', ink(MID, 2.4)) + line('M-14,-50 l7,7 l7,-7 l7,7 l7,-7', 3, RED), s), { r: [-3, 4], o: [x, y] })).join('')}${line('M690,690 l-30,-14 M700,710 l-40,4 M930,690 l34,-14 M930,710 l40,4', 8)}`),
    // 하늘의 커튼
    S([6, 7], [5, 6], 'night', [0.5, 0.35],
      () => `${sky()}${snow(560)}${igloo(170, 600, 0.55)}${G(620, 650, backP(MID), 0.85)}${G(730, 655, backP(L), 0.6)}`,
      () => `${sky(0.8)}${G(600, 820, boy({ mood: 'laugh', eyes: 'big', arm: [88, -196], arm2: [-88, -196], hd: -8 }), 2.5)}${N('아기크', 600, 100)}`),
    // 조상님들의 공놀이
    S([8, 9, 10, 11], [7, 8, 9, 10], 'night', [0.5, 0.35],
      () => `${stars}${curtain(-30, 260, 48, 40, 190, 0.4)}${A(G(770, 180, spirit({ a: [70, -110], op: 0.7 }), 0.62) + G(980, 210, spirit({ b: [-70, -110], op: 0.7 }), 0.62) + ball(880, 90, 0.7), { t: [[0, 0], [8, -10]] })}${snow(600)}${G(420, 740, gran({ mouth: 'open', arm: [84, -206], arm2: [-60, -90] }), 1.9)}${N('할머니', 415, 230)}`,
      () => `${stars}${curtain(-30, 200, 48, 40, 160, 0.35)}${G(520, 810, boy({ eyes: 'big', mood: 'surprise', brow: 'up', mouth: 'oh', arm: [30, -140], arm2: [-60, -90], hd: 6 }), 2.4)}${st.thought(G(920, 260, dot(0, 0, 62, L, `stroke="${K}" stroke-width="7"`) + line('M-62,0 C-24,24 24,24 62,0 M0,-62 C-24,-24 -24,24 0,62', 8, RED)), { x: 920, y: 260, r: 130, from: [660, 330] })}${N('아기크', 510, 110)}`,
      () => `${stars}${curtain(-30, 440, 48, 40, 380, 0.3)}${[[180, 250, { a: [66, -120], b: [-66, -20], p: [60, 90] }, 1], [420, 190, { a: [70, -100], b: [-70, -110], q: [-60, 84] }, 0.9], [830, 200, { a: [60, -20], b: [-74, -100], p: [70, 70] }, 0.95], [1060, 270, { a: [70, -110], b: [-70, -90] }, 1]].map(([x, y, o, s], i) => A(G(x, y, spirit(o), s), { t: i % 2 ? [[0, 0], [0, -20]] : [[0, -20], [0, 0]] })).join('')}${ball(630, 130, 1.3)}${snow(600)}${G(560, 690, gran({ mouth: 'open', arm: [60, -200] }), 0.95)}${G(690, 690, boy({ mood: 'happy', hd: -8 }), 0.85)}${N('할머니', 556, 450)}`,
      () => `${stars}${swoosh('M430,430 C620,470 820,380 960,170')}${swoosh('M60,140 C180,240 220,300 260,330')}${A(G(330, 330, spirit({ a: [80, -90], b: [-90, -70], p: [110, 62], q: [-30, 120] }), 1.45), { r: [-4, 4], o: [330, 330] })}${ball(980, 140, 2)}${line('M1040,90 l36,-26 M1050,150 h46 M1010,70 l12,-40', 9, L)}${snow(620)}${G(820, 700, gran({ mouth: 'open', arm: [66, -196] }), 0.95)}${N('할머니', 816, 455)}`),
    // 할아버지도 저기 계실까
    S([12, 13], [11, 12], 'night', [0.5, 0.4],
      () => `${sky(0.55)}${snow(610)}${A(G(480, 650, boy({ mood: 'laugh', arm: [70, -190], arm2: [-70, -190], walk: true }), 1.9), { t: [[0, 0], [0, -34]] })}${G(860, 690, gran({}), 1.45, -1)}${N('아기크', 480, 180)}`,
      () => `${stars}${curtain(400, 360, 32, 40, 300, 0.35)}${G(860, 250, spirit({ gp: true, a: [90, -100], b: [-80, -40], p: [96, 70], q: [-30, 116] }), 1.4)}${ball(1060, 300, 1.5)}${G(330, 850, gran({ mood: 'happy', hd: -5, arm: [22, -122], arm2: [-40, -80] }), 2.4)}${N('할머니', 325, 170)}`),
    // 할아버지, 안녕하세요
    S([14, 15, 16, 17], [13, 13, 14, 15], 'night', [0.5, 0.35],
      () => `${sky(0.9)}${P('M-40,715 C200,640 380,520 600,500 C820,520 1000,640 1240,715Z', ink(L, 5))}${G(600, 512, backP(L, 1, A(tube('M28,-96 Q60,-130 70,-190', 20, L) + dot(72, -200, 15, RED, `stroke="${K}" stroke-width="3"`), { r: [-10, 12], o: [28, -96] })), 0.85)}`,
      () => `${stars}${curtain(-30, 180, 48, 30, 140, 0.45)}${G(600, 830, boy({ mood: 'happy', mouth: 'laugh', arm: [36, -150], arm2: [-34, -150], hd: -6 }), 2.6)}${line('M930,200 l50,-34 M950,270 h60 M270,200 l-50,-34 M250,270 h-60', 10, L)}${N('아기크', 600, 60)}`,
      () => `${stars}${rays(600, 270, 210, 18, 0, 340, 70, L, 12)}${curtain(-30, 480, 48, 46, 340, 0.4)}${A(G(600, 290, spirit({ gp: true, a: [96, -130], b: [-70, -10], op: 1 }), 1.6), { r: [-4, 4], o: [600, 290] })}${[[170, 140, 1.1], [330, 260, 0.8], [900, 130, 1], [1050, 270, 1.2], [230, 400, 0.7], [960, 420, 0.8]].map((a) => twinkle(...a)).join('')}${snow(600)}${G(560, 680, backP(MID), 0.55)}${G(640, 682, backP(L), 0.42)}`,
      () => `${sky(0.55)}${snow(610)}${G(520, 760, gran({ mood: 'happy', hd: 8, arm: [84, -90], arm2: [-44, -84] }), 2.1)}${G(760, 740, boy({ mood: 'happy', hd: -10, arm: [60, -120] }), 1.6)}${N('할머니', 520, 190)}`),
    // 이제 밤이 무섭지 않아요
    S([18, 19, 20], [16, 16, 17], 'night', [0.5, 0.45],
      () => `${P('M-40,-20 H1240 V715 H-40Z', `fill="${SKIN}"`)}${P('M-40,-20 H1240 V150 C1100,70 960,130 860,80 C760,140 640,70 540,120 C420,70 260,140 -40,110Z', `fill="${K}"`)}${oval(360, 330, 106, 114, L, 9)}${dot(360, 330, 92, K)}${line('M292,300 q18,-26 36,0 q18,26 36,0 q18,-26 36,0 q14,18 28,4', 15, L)}${line('M312,262 q16,-22 32,0 q16,22 32,0 q16,-22 32,0', 11, RED)}${dot(390, 385, 16)}${dot(326, 372, 9)}${oval(840, 330, 106, 114, L, 9)}${dot(840, 330, 92, K)}${line('M772,300 q18,-26 36,0 q18,26 36,0 q18,-26 36,0 q14,18 28,4', 15, L)}${line('M792,262 q16,-22 32,0 q16,22 32,0 q16,-22 32,0', 11, RED)}${dot(870, 385, 16)}${dot(806, 372, 9)}${line('M250,166 q100,-40 210,0 M740,166 q100,-40 210,0', 13)}${line('M586,470 q22,18 44,0', 9)}${line('M500,580 q100,56 200,0', 11)}${dot(210, 545, 60, RED, 'opacity=".45"')}${dot(990, 545, 60, RED, 'opacity=".45"')}`,
      () => `${sky(0.7)}${snow(600)}${G(600, 760, boy({ mood: 'smile', mouth: 'grin', brow: 'up', arm: [30, -92], arm2: [-30, -92] }), 2.3)}${N('아기크', 600, 160)}`,
      () => `${stars}${[[200, 180, 0.8, 0], [430, 130, 0.75, 0], [700, 140, 0.9, 1], [960, 190, 0.8, 0]].map(([x, y, s, g]) => G(x, y + 40, spirit({ gp: !!g, op: 0.75, a: [40, 10], b: [-40, 10] }), s)).join('')}${snow(560)}${G(520, 700, gran({ mouth: 'open', eyes: 'happy', arm: [70, -200], arm2: [-50, -90] }), 1.45)}${G(740, 700, boy({ mood: 'happy' }), 1.2)}${N('할머니', 515, 320)}`),
    // 집으로, 오로라
    S([21, 22], [17, 18], 'night', [0.6, 0.45],
      () => `${sky(0.6)}${snow(480)}${igloo(780, 590, 1.6)}${line('M348,570 Q400,600 440,572', 18, K)}${line('M348,570 Q400,600 440,572', 12, MID)}${G(310, 670, backP(MID), 1.05)}${G(470, 675, backP(L), 0.8)}${[[180, 690], [120, 670], [60, 695]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="16" ry="7" fill="${MID}"/>`).join('')}`,
      () => `${stars}${curtain(-30, 300, 48, 60, 260, 0.75)}${curtain(40, 190, 44, 44, 160, 0.6, RED, 2)}${curtain(300, 380, 30, 30, 150, 0.6, L, 4)}${P('M-40,470 C200,456 460,480 700,466 C900,456 1100,478 1240,466 V715 H-40Z', ink(MID, 5))}${P('M-40,470 L60,380 L150,430 L230,350 L340,472Z M900,468 L980,390 L1060,430 L1150,340 L1240,466Z', ink(L, 5))}${line('M400,520 h140 M640,560 h180 M320,600 h200 M700,640 h160 M880,530 h120', 9, L, 'opacity=".7"')}${P('M120,640 C160,600 340,600 380,640 C340,664 160,664 120,640Z M860,620 C900,590 1040,590 1080,620 C1040,644 900,644 860,620Z', ink(L, 5))}`),
    // 이누이트 사람들, 늘 곁에
    S([23, 24], [19, 20], 'night', [0.5, 0.5],
      () => `${inside()}${G(430, 690, doll({ skirt: false, c: TAN, c2: MID, w: 1.25, face: 'wide', hair: 'plain', stache: 'short', mood: 'happy', hat: ruffH(1, MID), deco: zig(-66, -38, 40, K), arm: [88, -150], arm2: [-74, -110] }), 1.6)}${G(610, 440, oval(0, 0, 84, 92, L, 8) + line('M-52,76 L-96,140', 14) + line('M-50,-30 q50,-30 100,0', 4, TAN))}${line('M312,514 L250,440', 9)}${G(200, 680, gran({ sit: true, arm: [40, -170], arm2: [-20, -170] }), 1.15)}${G(850, 690, doll({ c: RED, c2: MID, w: 1.05, hair: 'plain', face: 'round', mood: 'laugh', blush: true, hat: ruffH(1), arm: [70, -170], arm2: [-70, -170] }), 1.35)}${G(1040, 690, boy({ mood: 'laugh', arm: [66, -186], arm2: [-66, -186] }), 1.05)}`,
      () => `${stars}${curtain(-30, 300, 48, 40, 240, 0.35)}${snow(470)}${G(500, 215, spirit({ gp: true, a: [70, -90], b: [-84, -50], p: [104, 60], q: [-30, 116] }), 1.2)}${ball(700, 270, 1.2)}${G(480, 690, boy({ mood: 'laugh', arm: [70, -160], arm2: [-80, -130], lean: -8, walk: true }), 1.15)}${ball(690, 620, 1.2)}<path d="M730,300 Q800,450 728,590" fill="none" stroke="${L}" stroke-width="7" stroke-dasharray="3 18" stroke-linecap="round"/>`),
  ];
};
