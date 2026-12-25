// 광야(시, 1945). ko·en: 시작하는 본문 줄 번호
// 하늘이 화면의 거의 전부인 넓고 빈 벌판. 시인은 중절모에 흰 두루마기의 작은 뒷모습. 붉은 모래는 매화에만
import teen from './kit-teen.js';
export default (k) => {
  const { K, L, RED, A, G, P, TAN, MID, line, box, dot, list, SC, uidT, doll, aura, shade } = teen(k);
  const S = (ko, en, sky, light, f) => SC([ko], [en], sky, light, f);
  const fl = (d, c = K, o = 1) => P(d, `fill="${c}" opacity="${o}"`);
  const rn = (i, s = 1) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
  const f1 = (v) => +v.toFixed(1);
  const ALL = 'M-40,-20 H1240 V900 H-40Z';
  const dk = (a, b = a, c = K) => shade(ALL, a, b, c);
  const edge = (y, amp, s) => { let d = ''; for (let x = -40; x <= 1240; x += 40) d += `${d ? 'L' : 'M'}${x},${f1(y - amp * (0.55 * Math.sin(x * 0.0062 + s) + 0.3 * Math.sin(x * 0.0151 + s * 2.3) + 0.15 * Math.sin(x * 0.041 + s * 5)))}`; return d; };
  const rid = (y, amp, s, o = 0.4, h = 260) => shade(`${edge(y, amp, s)} V${y + h} H-40Z`, o, 0);
  const land = (y, c = K, amp = 6, s = 1, o = 1) => fl(`${edge(y, amp, s)} V900 H-40Z`, c, o);
  const flake = (n, { s = 1, y1 = 680, r = 5, c = L, o = 0.95 } = {}) => A(list(n, (i) => dot(f1(rn(i, s) * 1200), f1(rn(i, s + 1) * y1), f1(r * (0.6 + rn(i, s + 2) * 0.8)), c)), { t: [[0, 0], [-12, 16]], op: [o, o] });
  const rim = (g, r = 3, c = L) => { const id = `rm${uidT()}`; return `<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="${r}" result="a"/><feFlood flood-color="${c}"/><feComposite in2="a" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter><g filter="url(#${id})">${g}</g>`; };
  const soft = (g, r = 8) => { const id = `sf${uidT()}`; return `<filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${r}"/></filter><g filter="url(#${id})">${g}</g>`; };
  const clip = (d, g) => { const id = `cp${uidT()}`; return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${g}</g>`; };
  const circ = (x, y, r, ry = r) => `M${x - r},${y} a${r},${ry} 0 1 1 ${2 * r},0 a${r},${ry} 0 1 1 ${-2 * r},0Z`;
  const bare = (x, y, len, a, w, n, s, tip, c = K) => { let d = ''; const go = (x0, y0, l, r, v, q, i) => { const xx = x0 + l * Math.cos(r), yy = y0 + l * Math.sin(r), b = (rn(i, s) - 0.5) * l * 0.3; d += line(`M${f1(x0)},${f1(y0)} Q${f1((x0 + xx) / 2 + b)},${f1((y0 + yy) / 2 + b * 0.4)} ${f1(xx)},${f1(yy)}`, f1(v), c); if (tip && q < 3) d += tip(f1(xx), f1(yy), i, q); if (q) { go(xx, yy, l * (0.68 + rn(i, s + 2) * 0.16), r - 0.28 - rn(i, s + 3) * 0.42, v * 0.66, q - 1, i * 2 + 1); go(xx, yy, l * (0.62 + rn(i, s + 4) * 0.2), r + 0.24 + rn(i, s + 5) * 0.46, v * 0.62, q - 1, i * 2 + 2); } }; go(x, y, len, a, w, n, 1); return d; };
  const reeds = (n, x0, x1, y, h, c = K, s = 1, w = 4) => A(list(n, (i) => { const x = f1(x0 + ((i + rn(i, s)) / n) * (x1 - x0)), q = h * (0.5 + rn(i, s + 1) * 0.6), l = (rn(i, s + 2) - 0.3) * h * 0.5; return P(`M${x - w},${y} Q${x},${f1(y - q * 0.6)} ${f1(x + l)},${f1(y - q)} Q${f1(x + w)},${f1(y - q * 0.5)} ${x + w},${y}Z`, `fill="${c}"`); }), { o: [600, y], r: [0, 0.6] });
  const ys = doll('', { w: 22, ch: 29, jaw: 0.5, leg: 73, tor: 100, bw: 25, top: 'turu', c: L, c2: L, foot: K, hair: 'part', hc: K, hat: 'fedora', hatc: MID });
  const mark = (y0) => line(`M-40,${y0} H1240`, 4);
  return [
    // 끝없는 벌판 끝을 바라보는 작은 뒷모습
    S(0, 0, 'late', [0.5, 0.62], () => `${dk(0.6, 0)}${aura(600, 520, 520, 0.9)}${land(530, MID, 3, 1)}${land(590, K, 4, 3)}${rim(ys(600, 602, 0.42, { view: 'back' }), 2)}`),
    // 처음 열리는 하늘
    S(1, 4, 'night', [0.5, 0.5], () => `${dk(0.94, 0.94)}${soft(fl('M-40,330 C300,306 420,280 640,284 S1000,300 1240,326 C1000,350 840,372 600,370 S200,350 -40,330Z', L), 16)}${fl('M60,328 C340,314 460,304 640,304 S960,314 1140,326 C940,338 800,348 600,348 S260,340 60,328Z', L)}${list(7, (i) => fl(`M${520 + i * 26},330 L${120 + i * 140},-20 H${180 + i * 150}Z`, L, 0.13))}${soft(fl('M200,336 H1000 L1240,560 H-40Z', L, 0.16), 14)}`),
    // 바다로 휘달리는 산맥, 비켜 간 빈 들
    S(4, 8, 'day', [0.7, 0.4], () => `${aura(980, 300, 420, 1)}${fl('M640,330 H1240 V480 H600Z', MID, 0.75)}${line('M860,356 h110 M1010,384 h130 M900,412 h90 M1090,340 h90 M1060,430 h110', 5, L)}${[0, 1, 2, 3].map((i) => { const y = 250 + i * 62, x1 = 860 - i * 90; let d = `M-60,${y + 120}`; for (let j = 0; j < 9; j++) { const x = -60 + ((x1 + 60) * j) / 9, q = 1 - j / 11; d += ` L${f1(x)},${f1(y - (j % 2 ? 40 + rn(j, i + 3) * 130 : -30 + rn(j, i + 8) * 30) * q)}`; } return A(fl(`${d} C${x1 - 20},${y + 20} ${x1 + 40},${y + 40} ${x1 + 110},${y + 66} L${x1},${y + 130}Z`, i > 2 ? K : MID, [0.35, 0.5, 0.75, 0.9][i]), { t: [[0, 0], [16 + i * 6, 0]] }); }).join('')}${fl('M-40,590 C300,500 800,470 1240,480 V900 H-40Z', L)}${line('M-40,590 C300,500 800,470 1240,480', 4)}`),
    // 피고 지는 계절 사이로 길을 여는 큰 강
    S(8, 12, 'dawn', [0.5, 0.2], () => `${aura(640, 180, 460, 1)}${rid(250, 46, 4, 0.4, 140)}${land(280, TAN, 6, 2)}${clip('M-40,284 H1240 V900 H-40Z', soft(`${fl('M-80,250 H420 L-80,720Z', L, 0.8)}${fl('M900,250 H1300 V900 H1000Z', K, 0.5)}`, 40))}${fl('M650,284 C780,320 560,340 520,380 C470,440 900,440 880,520 C860,600 420,600 300,900 H900 C940,640 1120,600 1080,500 C1040,420 700,430 700,384 C700,350 800,320 676,284Z', L)}${line('M650,284 C780,320 560,340 520,380 C470,440 900,440 880,520 C860,600 420,600 300,900 M676,284 C800,320 700,350 700,384 C700,430 1040,420 1080,500 C1120,600 940,640 900,900', 4)}${line('M600,400 C700,450 900,430 960,500 M930,560 C860,620 640,640 560,700', 4, TAN)}${list(20, (i) => { const x = 20 + rn(i, 2) * 300, y = 330 + rn(i, 3) * 250; return line(`M${f1(x)},${f1(y)} v26`, 3) + dot(f1(x), f1(y), 7, L, 3); })}${list(16, (i) => { const x = 1130 - rn(i, 5) * 20 + rn(i, 6) * 90, y = 350 + rn(i, 7) * 290; return fl(`M${f1(x)},${f1(y)} q14,-14 28,0 q-14,12 -28,0Z`, i % 2 ? TAN : L); })}`),
    // 눈 내리는 벌판에 씨를 뿌리는 이, 홀로 핀 매화
    S(12, 16, 'winter', [0.45, 0.4], () => `${dk(0.3, 0)}${rid(400, 30, 2, 0.3, 160)}${land(470, L, 10, 3)}${line(`${edge(470, 10, 3)}`, 3, TAN)}${list(12, (i) => fl(circ(60 + i * 38, 560 + (i % 2) * 9, 7, 4), MID, 0.7))}${ys(560, 604, 0.72, { view: 'side', pose: 'walk', arm: [66, 34], arm2: [20, 50] })}${list(12, (i) => dot(f1(625 + rn(i, 2) * 130), f1(505 + rn(i, 3) * 90), 4, K))}${flake(60, { s: 11 })}${bare(1230, 260, 180, 3.4, 17, 4, 12, (x, y, i) => (rn(i, 3) > 0.25 ? list(5, (j) => dot(f1(x + 9 * Math.cos(j * 1.257)), f1(y + 9 * Math.sin(j * 1.257)), 7, RED)) + dot(x, y, 4, L) : ''))}`),
    // 천고의 뒤, 흰말을 타고 오는 사람
    S(16, 20, 'dawn', [0.5, 0.5], () => `${dk(0.34, 0)}${aura(600, 400, 620, 1)}${land(520, MID, 5, 2)}${A(G(600, 530, `${box('M-86,-88 C-96,-120 -70,-134 -30,-128 H40 C58,-150 74,-176 96,-186 L104,-200 L112,-184 C132,-172 146,-156 150,-144 C146,-132 134,-130 122,-140 C108,-124 96,-104 84,-86 L96,-50 L84,-44 L88,0 H72 L64,-46 L48,-70 C10,-62 -30,-66 -48,-70 L-60,-40 L-50,0 H-66 L-78,-38 L-72,-66 C-82,-70 -86,-80 -86,-88Z', L, 5)}${line('M94,-184 C74,-172 60,-150 50,-126', 9, TAN)}${box('M-88,-112 C-120,-108 -132,-70 -124,-40 C-112,-60 -104,-84 -80,-92Z', L, 4)}${fl('M-26,-222 C-70,-214 -104,-170 -150,-176 C-120,-150 -70,-120 -24,-116 H30 C38,-150 38,-196 24,-222Z', K)}${line('M12,-196 L52,-160 L70,-158', 15)}${line('M4,-126 L34,-92 L20,-44', 20)}${line('M16,-44 h22', 11)}${dot(6, -246, 19)}${dot(2, -270, 9)}${line('M-10,-250 C-40,-262 -56,-246 -84,-252', 6)}`, 1.05), { t: [[0, 0], [6, -6]] })}${land(596, K, 5, 5)}${reeds(46, -20, 1220, 612, 60, K, 4)}`),
  ];
};
