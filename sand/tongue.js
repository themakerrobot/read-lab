// 좋은 말 나쁜 말(탈무드). ko·en: 단계마다 시작하는 본문 줄 번호
// 임금님 — 궁금한 게 많아 늘 한쪽 눈썹이 올라간 젊은 임금, 달걀 얼굴에 곱슬 옆머리와 동그란 턱수염, 살짝 비뚤어진 세 봉우리 관, 짧은 망토    요리사 — 땅딸막하고 볼이 통통, 물방울무늬 두건을 뒤로 묶음, 콧등 넓고 턱에 점, 앞치마와 나무 국자
// 신하 — 정수리가 벗어진 작은 할아버지, 옆머리 두 뭉치와 처진 콧수염, 두루마리    혀 요리 — 붉은 혀 한 장에 잎을 곁들인 큰 접시    곳 — 돌기둥 궁전과 흙 화덕 부엌
import stage from './kit-stage.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, at, fist } = k;
  const TAN = '#c8a05a', MID = '#7d5a30', st = stage(k);
  const line = (d, sw = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const ink = (c, sw = 3) => `fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"`;
  const dot = (x, y, r, c = L, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
  const floor = (y = 590, c = K) => P(`M-40,${y} H1240 V715 H-40Z`, `fill="${c}"`);
  const blob = (l, c, sw = 2.6) => l.map(([x, y, r]) => dot(x, y, r, c, `stroke="${K}" stroke-width="${sw * 2}"`)).join('') + l.map(([x, y, r]) => dot(x, y, r, c)).join('');
  const rays = (x, y, r, n = 7, a0 = -160, a1 = -20, l = 40, c = K, sw = 8) => A(Array.from({ length: n }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a); return line(`M${(x + r * C).toFixed(1)},${(y + r * S).toFixed(1)} L${(x + (r + l) * C).toFixed(1)},${(y + (r + l) * S).toFixed(1)}`, sw, c); }).join(''), { s: [1, 1.05], o: [x, y] });
  const sleeve = (c) => P('M-30,-12 L10,-10 L8,40 C-6,44 -20,42 -28,36Z', ink(c, 3));
  // 사람 하나: 발끝 원점. flare 치마폭 0~1, slv 넓은 소매 빛깔, bare 맨발, btn 단추, ab 앞팔을 몸 뒤로. skirt 치마/바지, c 윗옷·c2 아래옷 짙기, w 너비, h 몸 길이, sit·kneel·walk, arm·arm2 손끝, hold·hold2 든 것, back·front·hat 머리 뒤·얼굴 위·쓰개, deco 몸 위 장식
  const doll = (o = {}) => {
    const { skirt = true, c = K, c2 = c, w = 1, h = 1, arm = [44, -92], arm2 = [-44, -92], hold = '', hold2 = '', hd = 0, lean = 0, walk = false, sit = false, kneel = false, big = 1.5, back = '', front = '', hat = '', deco = '', low = '', ruff = '', hose = L, flare = 1, btn = true, slv, bare = false, ab = false, sk = L, ...f } = o;
    const ed = (q) => (q === K ? `fill="${K}" stroke="${L}" stroke-width="2" stroke-linejoin="round"` : ink(q, 3.2)), sm = (q) => (q === K ? L : K);
    const limbO = (s, e, hd2, it) => {
      const [dx, dy] = [e[0] - s[0], e[1] - s[1]], d = Math.hypot(dx, dy) || 1, b = Math.sqrt(Math.max(0, 74 * 74 - d * d)) * 0.6, q = (Math.abs(dx / d) < 0.35 ? s[0] * -dy > 0 : dx > 0) ? 1 : -1, m = [s[0] + dx / 2 - (dy / d) * b * q, s[1] + dy / 2 + (dx / d) * b * q];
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
  const soil = (y = 580, c = TAN) => P(`M-40,${y} C260,${y - 12} 520,${y + 8} 760,${y - 2} C940,${y - 8} 1100,${y + 6} 1240,${y - 4} V715 H-40Z`, ink(c, 5));
  const slope = (y, c = L, d = 60) => P(`M-40,${y} C200,${y - d} 420,${y - d} 640,${y} C840,${y + d * 0.4} 1040,${y - d * 0.8} 1240,${y - d * 0.3} V715 H-40Z`, ink(c, 4));
  const olive = (x, y, s = 1) => G(x, y, `${P('M-20,0 C-6,-30 -26,-54 -14,-86 L-44,-128 L-32,-134 L-2,-100 L22,-140 L34,-132 L14,-86 C6,-54 20,-28 26,0Z', ink(MID, 4))}${line('M-4,-10 C6,-34 -8,-54 0,-80', 3)}${blob([[-70, -140, 40], [-34, -178, 46], [22, -188, 48], [68, -150, 42], [0, -146, 40]], TAN, 3)}${[[-80, -146], [-50, -176], [-20, -156], [10, -196], [44, -166], [74, -146], [20, -148]].map(([a, b], i) => line(`M${a},${b} q9,-9 18,0 q-9,8 -18,0`, 2.6) + (i % 2 ? dot(a + 4, b + 16, 5, K) : '')).join('')}`, s);
  const q = (x, y, s = 1, c = '?') => G(x, y, c === '!' ? line('M0,-60 V10', 13) + dot(0, 40, 8, K) : line('M-20,-24 q0,-34 28,-34 q30,0 30,30 q0,20 -26,34 v18', 12) + dot(12, 46, 8.5, K), s);
  const heart = (x, y, s = 1) => G(x, y, P('M0,30 C-46,-2 -34,-36 -14,-36 C-4,-36 0,-28 0,-22 C0,-28 4,-36 14,-36 C34,-36 46,-2 0,30Z', ink(RED, 4)), s);
  const drop = (l) => l.map(([x, y, s = 1]) => G(x, y, P('M0,0 q10,18 0,26 q-12,-8 0,-26Z', ink(L, 3.6)), s)).join('');
  const curl = blob([[-24, -4, 9], [-26, 8, 9], [-22, 18, 8], [31, -4, 9], [33, 8, 9], [29, 18, 8]], K, 0);
  const king = (o = {}) => G(0, o.sit ? 42 : 0, P('M-24,-166 C-66,-150 -72,-70 -78,-16 C-40,-4 40,-4 78,-16 C72,-70 66,-150 28,-166Z', ink(MID, 3))) + doll({ w: 1.02, h: 1.1, flare: 0.45, c: L, c2: L, face: 'egg', nose: 'snub', brow: 'M-7,-14 q5,-6 10,-2 M12,-9 q5,-2 8,1', my: 14, back: curl, front: P('M-14,16 C-16,34 -4,44 6,44 C18,44 26,32 21,16 C18,24 14,25 7,25 C0,25 -10,24 -14,16Z', `fill="${K}"`), stache: 'M7,10 C2,7 -4,8 -7,11 M8,10 C13,7 18,8 21,11', hat: G(3, -4, P('M-24,-14 L-28,-38 L-14,-30 L-12,-52 L2,-36 L6,-60 L12,-36 L26,-52 L26,-30 L38,-38 L32,-14Z', ink(TAN, 2.8)) + line('M-23,-18 H31', 4, MID) + dot(4, -26, 5, RED, `stroke="${K}" stroke-width="2"`), 1, 1, 7), low: o.sit ? '' : [-46, -28, -10, 8, 26, 44].map((x) => dot(x, -18, 5, MID)).join(''), deco: P('M-18,-106 H20 V-94 H-18Z', ink(MID, 2.6)) + line('M-14,-148 C-6,-134 10,-134 18,-148', 5, MID), ab: true, ...o });
  const ladle = `${line('M0,34 V-56', 9)}${line('M0,34 V-56', 4, TAN)}${P('M-20,-66 H20 C20,-44 -20,-44 -20,-66Z', ink(TAN, 3))}`;
  const cook = (o = {}) => doll({ w: 1.42, h: 0.86, big: 1.6, flare: 0.05, c: TAN, c2: TAN, face: 'wide', nose: 'big', blush: true, mole: true, brow: 'thick', back: P('M-24,-14 C-44,-22 -56,-14 -54,-4 C-46,-6 -40,-4 -36,2 C-40,8 -44,16 -40,22 C-30,18 -24,8 -20,-4Z', ink(MID, 2.8)), hat: P('M-25,-6 C-32,-34 -10,-42 4,-42 C24,-42 40,-30 32,-6 C22,-18 -14,-18 -25,-6Z', ink(MID, 2.8)) + [[-14, -24], [0, -33], [14, -26], [26, -20], [2, -21]].map(([x, y]) => dot(x, y, 3.2, L)).join(''), deco: P('M-22,-138 H24 L30,-60 H-28Z', ink(L, 3)) + line('M-20,-138 L-12,-150 M22,-138 L16,-150', 4), low: o.sit || o.kneel ? '' : P('M-28,-96 H30 L38,-26 H-36Z', ink(L, 3)) + P('M-14,-76 H16 V-50 H-14Z', ink(L, 2.4)), ab: true, ...o });
  const mini = (o = {}) => doll({ w: 1, h: 0.82, flare: 0.25, c: MID, c2: MID, face: 'round', nose: 'snub', brow: 'thick', stache: 'droop', my: 18, back: blob([[-26, -2, 9], [-28, 9, 8], [32, -2, 9], [34, 9, 8]], L, 2.4), hat: line('M-2,-24 q4,-8 10,-6', 2.6), deco: line('M-18,-150 L18,-100', 9, L), ab: true, ...o });
  const paper = P('M-26,-9 H26 V9 H-26Z', ink(L, 3)) + dot(-26, 0, 9, L, `stroke="${K}" stroke-width="3"`) + dot(26, 0, 9, L, `stroke="${K}" stroke-width="3"`);
  // 큰 접시: 바닥 가운데 원점. lid 뚜껑 '' 없음·'on' 덮임·'up' 들림
  // 접시 위 혀: 왼쪽이 넓은 뿌리, 오른쪽이 살짝 말린 둥근 끝, 가운데 짧은 골
  const tongue = (s = 1, sy = s) => `<g transform="scale(${s},${sy})">${P('M-84,-58 C-50,-72 -10,-62 24,-50 C62,-38 98,-34 100,0 C98,36 62,40 24,50 C-10,62 -50,74 -84,58 C-98,30 -98,-30 -84,-58Z', ink(RED, 5))}${line('M-56,0 C-26,-6 10,5 52,0', 5.4, K)}${line('M62,30 C76,26 84,18 87,6', 5, L)}</g>`;
  const dish = (lid = '', s = 1) => `<g transform="scale(${s})">${P('M-150,-22 H150 C130,4 70,8 0,8 C-70,8 -130,4 -150,-22Z', ink(L, 5))}${lid === 'on' ? '' : `${[-1, 1].map((d) => P(`M${d * 70},-24 C${d * 80},-56 ${d * 120},-56 ${d * 128},-24Z`, ink(TAN, 3)) + line(`M${d * 84},-28 L${d * 108},-46`, 2.4)).join('')}${P('M-150,-22 C-140,-62 140,-62 150,-22 C140,10 -140,10 -150,-22Z', ink(L, 5)) + G(-4, -34, tongue(1.05, 0.5))}`}${lid ? G(lid === 'up' ? 60 : 0, lid === 'up' ? -170 : -24, P('M-124,0 C-124,-130 124,-130 124,0Z', ink(MID, 5)) + dot(0, -106, 14, TAN, `stroke="${K}" stroke-width="4"`) + line('M-86,-30 C-80,-66 -56,-78 -36,-84', 5, L), 1, 1, lid === 'up' ? 16 : 0) : ''}</g>`;
  const steam = (x, y, s = 1) => G(x, y, A(line('M-40,0 q-18,-20 0,-40 q18,-20 0,-40 M0,-8 q-18,-20 0,-40 q18,-20 0,-40 M40,0 q-18,-20 0,-40 q18,-20 0,-40', 7), { t: [[0, 0], [0, -10]] }), s);
  const table = (x0, x1, y) => P(`M${x0},${y} H${x1} V${y + 24} H${x0}Z M${x0 + 30},${y + 24} H${x0 + 60} V640 H${x0 + 30}Z M${x1 - 60},${y + 24} H${x1 - 30} V640 H${x1 - 60}Z`, ink(TAN, 5));
  const pillar = (x, y = 600, h = 640) => P(`M${x - 34},${y} V${y - h} H${x + 34} V${y}Z M${x - 50},${y} H${x + 50} V${y - 26} H${x - 50}Z`, ink(L, 5)) + line(`M${x - 12},${y - 34} V${y - h} M${x + 12},${y - 34} V${y - h}`, 3, MID);
  const palace = (o = 0.5) => `<g opacity="${o}">${pillar(80)}${pillar(1120)}</g>${floor(600, TAN)}`;
  const throne = (x, y, s = 1) => G(x, y, `${P('M-86,0 V-300 C-86,-350 86,-350 86,-300 V0Z', ink(MID, 6))}${line('M-60,-40 V-290 C-60,-320 60,-320 60,-290 V-40', 4, L)}${dot(0, -336, 13, TAN, `stroke="${K}" stroke-width="4"`)}`, s);
  // 말풍선: kind 둥근 좋은 말, spike 뾰족한 나쁜 말
  const kind = (x, y, inner, s = 1, f = 1) => G(x, y, `<g transform="scale(${f},1)">${P('M-70,0 C-70,-62 70,-62 70,0 C70,44 20,50 -14,46 L-54,72 L-44,36 C-62,28 -70,16 -70,0Z', ink(L, 5))}</g>${inner}`, s);
  const spike = (x, y, inner, s = 1) => G(x, y, P('M-96,4 L-66,-18 L-84,-50 L-46,-44 L-30,-80 L-4,-50 L28,-84 L40,-46 L82,-54 L68,-16 L100,2 L68,22 L80,56 L42,44 L22,78 L-4,48 L-36,72 L-46,40 L-82,46 L-66,20Z', ink(K, 4)) + inner, s);
  const smileF = line('M-16,-12 v8 M16,-12 v8 M-20,8 q20,22 40,0', 6), flower = [0, 72, 144, 216, 288].map((a) => dot(18 * Math.cos(a / 57.3), 18 * Math.sin(a / 57.3), 12, L, `stroke="${K}" stroke-width="4"`)).join('') + dot(0, 0, 9, TAN, `stroke="${K}" stroke-width="3"`);
  const star = P('M0,-32 L9,-10 L33,-8 L15,8 L21,31 L0,18 L-21,31 L-15,8 L-33,-8 L-9,-10Z', ink(TAN, 4));
  const thorn = (x, y, s, r) => G(x, y, P('M-10,-70 L0,20 L10,-70 C6,-78 -6,-78 -10,-70Z', ink(K, 3)), s, 1, r);
  const kidA = (o = {}) => doll({ skirt: false, btn: false, h: 0.74, c: L, c2: MID, face: 'kid', hair: 'messy', freckle: true, ab: true, ...o });
  const kidB = (o = {}) => doll({ h: 0.74, w: 0.9, flare: 0.5, c: TAN, c2: TAN, face: 'round', hair: 'plain', blush: true, back: blob([[-26, 10, 11], [34, 10, 11]], K, 0), ab: true, ...o });
  // 크게 벌린 입과 혀
  const bigMouth = `${P('M250,120 C360,60 480,120 600,110 C720,120 840,60 950,120 C1010,260 900,560 600,560 C300,560 190,260 250,120Z', ink(K, 10))}${P('M330,150 H870 L850,212 H350Z', ink(L, 5))}${line('M430,152 V210 M515,152 V210 M600,152 V210 M685,152 V210 M770,152 V210', 4)}${A(P('M400,520 C360,380 470,320 600,360 C730,320 840,380 800,520 C730,566 470,566 400,520Z', ink(RED, 6)) + line('M600,380 V520', 7), { t: [[0, 0], [0, -14]] })}`;
  const maw = (x, y, m) => G(x, y, `<g transform="translate(-600,-315)">${bigMouth}</g>`, m);
  return [
    // 궁금한 게 많은 임금님과 요리사
    S([0, 1], [0, 0], 'day', [0.5, 0.4],
      () => `${P('M-40,-20 H1240 V715 H-40Z', ink(TAN, 0))}${P('M640,520 V210 C640,60 1040,60 1040,210 V520Z', ink(L, 9))}${dot(920, 190, 34, L, `stroke="${K}" stroke-width="5"`)}${P('M650,440 C740,400 860,400 1030,450 V516 H650Z', ink(TAN, 3))}${G(760, 250, line('M-30,0 q15,-16 30,0 q15,-16 30,0', 5))}${floor(600, MID)}${G(390, 750, king({ mood: 'surprise', eyes: 'big', mouth: 'smile', arm: [70, -190], arm2: [-60, -100] }), 1.95)}${q(210, 170, 0.8)}${q(560, 130, 0.6)}`,
      () => `${palace()}${P('M880,600 V420 C880,300 1140,300 1140,420 V600Z', ink(TAN, 6))}${P('M940,600 V500 C940,430 1080,430 1080,500 V600Z', ink(K, 5))}${P('M975,600 C960,560 990,550 1000,510 C1030,540 1060,560 1045,600Z', `fill="${RED}"`)}${G(400, 680, king({ mood: 'smile', eyes: 'big', arm: [60, -110], arm2: [-60, -110] }), 1.6)}${G(690, 680, cook({ mood: 'smile', eyes: 'happy', arm: [66, -140], hold: ladle }), 1.65)}`),
    // 세상에서 가장 좋은 음식을
    S([2, 3, 4], [1, 1, 2], 'day', [0.5, 0.4],
      () => `${palace()}${throne(330, 640, 1.2)}${G(330, 670, king({ sit: true, mood: 'talk', arm: [80, -180], hold: G(4, -4, P('M-16,18 C-18,-10 -8,-22 0,-22 C8,-22 18,-10 16,18Z', ink(TAN, 3)) + dot(0, 22, 5, K)) }), 1.55)}${line('M520,250 q22,20 0,44 M550,232 q36,36 0,80', 7)}${G(930, 660, cook({ walk: true, mood: 'smile', lean: 8, arm: [60, -120], arm2: [-60, -120] }), 1.4, -1)}`,
      () => `${G(430, 790, king({ mood: 'happy', eyes: 'big', mouth: 'open', arm: [86, -190], arm2: [-60, -110] }), 2.25)}${rays(880, 300, 150, 12, 0, 330, 34, K, 9)}${G(880, 370, dish('on', 0.8))}${N('임금님', 420, 60)}`,
      () => `${palace()}${G(420, 700, cook({ mood: 'smile', eyes: 'shut', lean: 24, mouth: 'open', arm: [26, -110], arm2: [-60, -100] }), 1.9)}${throne(960, 640, 1.05)}${G(960, 664, king({ sit: true, mood: 'smile', eyes: 'dot', arm: [50, -110] }), 1.35, -1)}${N('요리사', 510, 230)}`),
    // 커다란 접시
    S([5, 6], [3, 4], 'day', [0.5, 0.45],
      () => `${[110, 330, 870, 1090].map((x, i) => pillar(x, 600, 640)).join('')}${floor(600, TAN)}${P('M430,715 L530,600 H670 L770,715Z', ink(RED, 5))}${G(600, 690, cook({ walk: true, mood: 'happy', arm: [70, -96], arm2: [-70, -96] }), 1.7)}${G(600, 584, dish('on', 0.85))}`,
      () => `${P('M-40,-20 H1240 V715 H-40Z', ink(TAN, 0))}${table(60, 1140, 560)}${G(600, 548, dish('up', 1.75))}${steam(420, 400, 0.9)}${st.thought(maw(210, 170, 0.22), { x: 210, y: 170, r: 118, from: [390, 330] })}`),
    // 왜 이것이 가장 좋은 음식이냐
    S([7], [5], 'day', [0.5, 0.4], () => `${G(560, 660, king({ mood: 'surprise', eyes: 'wide', mouth: 'oh', arm: [76, -140], arm2: [-76, -140] }), 2)}${table(180, 1020, 520)}${G(600, 512, dish('', 0.95))}${q(860, 190, 1)}${N('임금님', 550, 90)}`),
    // 혀는 좋은 말을 하는 곳
    S([8, 9, 10], [6, 7, 8], 'day', [0.5, 0.4],
      () => `${bigMouth}${G(120, 700, cook({ mood: 'talk', arm: [84, -180] }), 1.2)}${N('요리사', 120, 350)}`,
      () => `${G(330, 760, cook({ mood: 'happy', mouth: 'open', arm: [84, -170], arm2: [-60, -110] }), 2.2)}${kind(670, 160, heart(0, 0, 0.9), 1.15)}${kind(960, 170, smileF, 1.15)}${kind(720, 390, star, 1.15)}${kind(1010, 400, flower, 1.15)}${N('요리사', 330, 150)}`,
      () => `${G(180, 700, cook({ mood: 'smile', eyes: 'happy', mouth: 'open', arm: [80, -150] }), 1.35)}${st.thought(`${G(600, 270, kidA({ mood: 'cry' }), 0.85)}${G(790, 270, kidA({ mood: 'laugh', arm: [50, -200], arm2: [-50, -200] }), 0.85)}${line('M660,190 h70 l-20,-16 M730,190 l-20,16', 8)}`, { x: 690, y: 180, r: 185, ry: 145 })}${st.thought(`${G(850, 610, kidA({ mood: 'happy', arm: [76, -110] }), 0.95)}${G(990, 610, kidB({ mood: 'happy', arm: [76, -110] }), 0.95, -1)}${heart(920, 410, 0.7)}`, { x: 920, y: 480, r: 195, ry: 145 })}${N('요리사', 180, 320)}`),
    // 허허, 좋은 대답이다
    S([11, 12], [9, 9], 'day', [0.5, 0.4],
      () => `${rays(600, 330, 350, 11, -200, 20, 44, K, 10)}${G(590, 800, king({ mood: 'laugh', mouth: 'laugh', arm: [84, -180], arm2: [-84, -180] }), 2.4)}${N('임금님', 580, 30)}`,
      () => `${palace()}${throne(560, 640, 1.35)}${G(560, 680, king({ sit: true, mood: 'happy', eyes: 'dot', mouth: 'open', arm: [70, -178] }), 1.75)}${A(`${dot(790, 170, 8, K)}${dot(840, 140, 13, K)}${G(960, 130, line('M-40,30 C-60,-30 60,-40 50,20 M-20,-50 v-24 M30,-46 l16,-20', 8))}${G(960, 190, dish('on', 0.55))}`, { t: [[0, 0], [0, -8]] })}${N('임금님', 560, 180)}`),
    // 세상에서 가장 나쁜 음식을
    S([13], [10], 'dusk', [0.5, 0.4], () => `${G(760, 800, king({ mood: 'smile', eyes: 'big', mouth: 'open', arm: [84, -180], arm2: [-60, -110] }), 2.4, -1)}${G(290, 440, dish('on', 0.85))}${line('M170,240 l24,30 M290,210 v40 M410,240 l-24,30 M200,300 q20,-14 40,0 M340,300 q20,-14 40,0', 8)}${line('M250,376 l22,8 M330,376 l-22,8 M258,412 q32,-22 64,0', 6, L)}${N('임금님', 760, 50)}`),
    S([14], [], 'late', [0.5, 0.4], () => `${P('M-40,-20 H1240 V715 H-40Z', `fill="${TAN}" opacity=".4"`)}${line('M640,120 H1160', 12)}${[700, 820, 940, 1070].map((x, i) => line(`M${x},120 V160`, 5) + (i % 2 ? P(`M${x - 34},160 H${x + 34} C${x + 30},220 ${x - 30},220 ${x - 34},160Z`, ink(MID, 4)) : G(x, 170, line('M0,0 V60', 7) + P('M-20,60 H20 C20,90 -20,90 -20,60Z', ink(TAN, 3))))).join('')}${P('M800,620 V400 C800,280 1120,280 1120,400 V620Z', ink(L, 6))}${P('M870,620 V500 C870,420 1050,420 1050,500 V620Z', ink(K, 5))}${P('M910,620 C895,570 930,560 945,510 C985,550 1020,570 1000,620Z', `fill="${RED}"`)}${floor(610, MID)}${G(420, 740, cook({ mood: 'smile', eyes: 'shut', brow: 'up', mouth: 'open', arm: [74, -150], hold: ladle }), 2)}${N('요리사', 420, 180)}`),
    // 또 혀 요리
    S([15, 16], [11, 12], 'day', [0.5, 0.45],
      () => `${P('M-40,715 V640 H200 V580 H400 V520 H600 V460 H1240 V715Z', ink(TAN, 6))}${pillar(1080, 460, 500)}${G(470, 516, cook({ walk: true, mood: 'smile', arm: [76, -140], arm2: [30, -130] }), 1.35)}${G(600, 340, dish('on', 0.62))}${G(860, 460, king({ mood: 'smile', eyes: 'big', arm2: [-60, -160] }), 1.1, -1)}`,
      () => `${P('M-40,-20 H1240 V715 H-40Z', ink(MID, 0))}${P('M600,560 C120,600 120,200 600,170 C1080,200 1080,600 600,560Z', ink(L, 9))}${P('M600,500 C260,524 260,236 600,220 C940,236 940,524 600,500Z', `fill="none" stroke="${MID}" stroke-width="5"`)}${[[340, 370, -60], [860, 370, 60], [480, 460, -140], [730, 460, 140]].map(([x, y, r]) => G(x, y, P('M0,30 C-40,10 -30,-40 0,-60 C30,-40 40,10 0,30Z', ink(TAN, 4)) + line('M0,24 V-40', 3), 1, 1, r)).join('')}${G(590, 360, tongue(1.9, 1.4))}${st.thought(maw(1050, 130, 0.2), { x: 1050, y: 130, r: 106, from: [860, 290] })}`),
    // 어제는 가장 좋은 음식이라 하지 않았느냐
    S([17], [13], 'day', [0.5, 0.4], () => `${G(600, 700, king({ mood: 'surprise', eyes: 'wide', mouth: 'open', brow: 'up', arm: [90, -170], arm2: [-90, -170] }), 1.9)}${table(100, 1100, 540)}${G(320, 532, dish('', 0.9))}${G(880, 532, dish('', 0.9))}${heart(320, 330, 0.8)}${G(880, 330, line('M-26,-26 L26,26 M26,-26 L-26,26', 13))}${N('임금님', 590, 130)}`),
    // 혀는 나쁜 말을 하는 곳이기도
    S([18, 19, 20], [14, 15, 15], 'dusk', [0.5, 0.4],
      () => `${G(430, 850, cook({ mood: 'sad', brow: 'sad', mouth: 'oh', arm: [70, -170], arm2: [-60, -110] }), 2.7)}${spike(920, 300, maw(0, 0, 0.19), 1.5)}${N('요리사', 430, 130)}`,
      () => `${G(210, 700, cook({ mood: 'sad', mouth: 'oh', arm: [84, -160] }), 1.5)}${soil(610)}${G(520, 680, kidA({ mood: 'angry', mouth: 'oh', arm: [84, -160] }), 1.5)}${spike(740, 190, line('M-24,-20 L-8,-10 M24,-20 L8,-10 M-20,26 q20,-22 40,0', 7, L), 1)}${spike(870, 330, line('M-26,0 h48 l-18,-16 M22,0 l-18,16', 7, L), 0.8)}${G(1040, 690, kidB({ mood: 'cry', arm2: [-40, -90], arm: [40, -90] }), 1.5, -1)}${N('요리사', 210, 270)}`,
      () => `${G(190, 700, cook({ mood: 'sad', brow: 'sad', mouth: 'oh', arm: [70, -120] }), 1.5)}${heart(740, 330, 5.6)}${thorn(640, 210, 1.5, -34)}${thorn(850, 230, 1.7, 30)}${thorn(740, 340, 1.3, 4)}${drop([[560, 420, 1.4], [910, 440, 1.4]])}${N('요리사', 190, 270)}`),
    // 임금님의 깊은 생각
    S([21, 22, 23], [16, 17, 18], 'late', [0.5, 0.4],
      () => `${pillar(180)}${pillar(1020)}${floor(600, MID)}${P('M600,715 C640,660 820,620 1180,610 L1200,650 C900,660 760,690 720,715Z', `fill="${K}" opacity=".4"`)}${throne(580, 650, 1.1)}${G(580, 670, king({ sit: true, mood: 'sad', eyes: 'shut', brow: 'sad', mouth: 'flat', hd: 10, arm: [30, -100], arm2: [-20, -100] }), 1.45)}`,
      () => `${G(330, 780, king({ mood: 'sad', brow: 'sad', eyes: 'dot', mouth: 'oh', hd: 6, ab: false, arm: [14, -124], arm2: [-50, -100] }), 2.2)}${st.thought(`${G(760, 440, king({ mood: 'angry', brow: 'angry', mouth: 'laugh', arm: [80, -170] }), 1.05)}${spike(890, 190, '', 0.5)}${G(1000, 440, mini({ mood: 'sad', brow: 'sad', eyes: 'shut', hd: 10, hold: G(0, 6, paper, 0.7) }), 1.1, -1)}`, { x: 880, y: 290, r: 260, ry: 215, from: [470, 220] })}${N('임금님', 330, 60)}`,
      () => `${G(230, 740, king({ mood: 'smile', brow: 'sad', mouth: 'open', arm: [80, -170] }), 1.75)}${line('M800,190 V540 M700,560 H900', 13)}${line('M590,240 H1010', 11)}${maw(800, 112, 0.3)}${line('M590,240 L520,380 M590,240 L660,380 M1010,240 L940,380 M1010,240 L1080,380', 5)}${P('M500,380 H680 C660,430 520,430 500,380Z M920,380 H1100 C1080,430 940,430 920,380Z', ink(TAN, 5))}${G(590, 350, flower, 1.5)}${thorn(985, 350, 0.9, -14)}${thorn(1035, 350, 0.9, 12)}${N('임금님', 220, 210)}`),
    // 미안하네
    S([24, 25], [19, 20], 'day', [0.5, 0.4],
      () => `${P('M-40,-20 H1240 V715 H-40Z', ink(TAN, 0))}${P('M720,620 V230 C720,80 1060,80 1060,230 V620Z', ink(L, 9))}${P('M720,620 V230 C720,190 730,160 750,140 L640,190 V680Z M1060,620 V230 C1060,190 1050,160 1030,140 L1140,190 V680Z', ink(MID, 6))}${floor(618, MID)}${G(890, 660, mini({ mood: 'sad', brow: 'sad', eyes: 'dot', hold: G(0, 6, paper, 0.7), arm: [20, -110], arm2: [-20, -110] }), 1.45, -1)}${G(360, 690, king({ mood: 'smile', brow: 'sad', arm: [84, -190], arm2: [-50, -100] }), 1.6)}`,
      () => `${G(420, 760, king({ mood: 'sad', brow: 'sad', eyes: 'dot', mouth: 'oh', lean: 14, arm: [86, -110], arm2: [50, -104] }), 2.05)}${G(840, 740, mini({ mood: 'surprise', eyes: 'big', mouth: 'smile', arm: [84, -130], arm2: [40, -116] }), 2.05, -1)}${N('임금님', 480, 80)}`),
    // 따뜻한 말이 가득
    S([26, 27], [21, 22], 'day', [0.5, 0.4],
      () => `${palace()}${G(600, 670, mini({ mood: 'laugh', eyes: 'happy', arm: [70, -180], arm2: [-70, -180] }), 1.6)}${G(330, 670, king({ mood: 'happy', eyes: 'happy', mouth: 'open', arm: [70, -120] }), 1.4)}${G(880, 670, cook({ mood: 'laugh', arm: [66, -140], hold: ladle }), 1.45, -1)}${kind(170, 190, flower, 0.95)}${kind(480, 150, heart(0, 0, 0.8), 0.95)}${kind(760, 150, smileF, 0.95, -1)}${kind(1050, 190, star, 0.95, -1)}`,
      () => `${slope(450, L, 60)}${olive(130, 590, 1.2)}${soil(590)}${G(440, 680, kidA({ mood: 'happy', mouth: 'open', arm: [78, -150] }), 1.8)}${G(810, 680, kidB({ mood: 'laugh', arm: [70, -110], arm2: [-50, -110] }), 1.8, -1)}${kind(640, 190, heart(0, 0, 0.9), 1.2)}`),
  ];
};
