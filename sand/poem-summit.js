// 절정(시, 1940). ko·en: 시작하는 본문 줄 번호
// 날 선 빗금과 세모뿐인 흑백의 겨울. 시인은 중절모에 흰 두루마기의 작은 뒷모습(광야·청포도와 같음). 붉은 모래는 강철 무지개 한 줄에만
import teen from './kit-teen.js';
export default (k) => {
  const { K, L, RED, A, P, TAN, MID, PALE, line, box, dot, list, SC, uidT, doll, aura, shade } = teen(k);
  const S = (ko, en, sky, light, f) => SC([ko], [en], sky, light, f);
  const fl = (d, c = K, o = 1) => P(d, `fill="${c}" opacity="${o}"`);
  const rn = (i, s = 1) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
  const f1 = (v) => +v.toFixed(1);
  const ALL = 'M-40,-20 H1240 V900 H-40Z';
  const dk = (a, b = a, c = K) => shade(ALL, a, b, c);
  const edge = (y, amp, s) => { let d = ''; for (let x = -40; x <= 1240; x += 40) d += `${d ? 'L' : 'M'}${x},${f1(y - amp * (0.55 * Math.sin(x * 0.0062 + s) + 0.3 * Math.sin(x * 0.0151 + s * 2.3) + 0.15 * Math.sin(x * 0.041 + s * 5)))}`; return d; };
  const rid = (y, amp, s, o = 0.4, h = 260) => shade(`${edge(y, amp, s)} V${y + h} H-40Z`, o, 0);
  const land = (y, c = K, amp = 6, s = 1, o = 1) => fl(`${edge(y, amp, s)} V900 H-40Z`, c, o);
  const st = (n, { x0 = 0, x1 = 1200, y0 = 10, y1 = 420, s = 1, r = 3, o = 1 } = {}) => A(list(n, (i) => dot(f1(x0 + rn(i, s) * (x1 - x0)), f1(y0 + rn(i, s + 1) * (y1 - y0)), f1(r * (0.7 + rn(i, s + 2) * 0.9)), L)), { op: [o, o * 0.8] });
  const flake = (n, { s = 1, y1 = 680, r = 5, c = L, o = 0.95 } = {}) => A(list(n, (i) => dot(f1(rn(i, s) * 1200), f1(rn(i, s + 1) * y1), f1(r * (0.6 + rn(i, s + 2) * 0.8)), c)), { t: [[0, 0], [-12, 16]], op: [o, o] });
  const rim = (g, r = 3, c = L) => { const id = `rm${uidT()}`; return `<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="${r}" result="a"/><feFlood flood-color="${c}"/><feComposite in2="a" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter><g filter="url(#${id})">${g}</g>`; };
  const soft = (g, r = 8) => { const id = `sf${uidT()}`; return `<filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${r}"/></filter><g filter="url(#${id})">${g}</g>`; };
  const ys = doll('', { w: 22, ch: 29, jaw: 0.5, leg: 73, tor: 100, bw: 25, top: 'turu', c: L, c2: L, foot: K, hair: 'part', hc: K, hat: 'fedora', hatc: MID });
  const lash = (d, w = 9, c = K) => line(d, w, c) + line(d, w * 0.3, c === K ? TAN : K);
  return [
    // 매운 계절의 채찍
    S(0, 0, 'winter', [0.2, 0.7], () => `${dk(0.35, 0)}${A(`${fl('M1240,-40 C900,60 560,60 330,250 C290,290 300,330 340,344 C310,352 270,330 276,280 C300,180 620,10 900,-40Z', K)}${fl('M1240,120 C980,170 760,190 560,330 C530,356 540,380 566,390 C530,392 504,366 516,336 C600,220 960,90 1240,60Z', K, 0.85)}${fl('M1240,300 C1060,320 900,340 760,430 C738,446 744,466 764,472 C730,474 712,452 724,430 C800,350 1060,270 1240,250Z', K, 0.6)}`, { t: [[0, 0], [-26, 18]] })}${line(list(26, (i) => { const x = f1(rn(i, 2) * 1240), y = f1(rn(i, 3) * 560); return `M${x},${y} l-${f1(60 + rn(i, 4) * 60)},${f1(22 + rn(i, 5) * 20)} `; }), 4, L)}${land(560, L, 8, 1)}${line(edge(560, 8, 1), 4, TAN)}${ys(240, 610, 0.62, { view: 'side', pose: 'walk', lean: 16, hd: 14, arm: [30, 10], arm2: [34, 20] }, -1)}`),
    // 북방으로 휩쓸려 온 발자국
    S(1, 4, 'winter', [0.5, 0.1], () => `${dk(0.5, 0)}${rid(170, 60, 4, 0.7, 120)}${fl('M-40,190 C300,170 800,176 1240,196 V900 H-40Z', L, 0.92)}${line('M-40,190 C300,170 800,176 1240,196', 3, TAN)}${list(26, (i) => { const q = i / 26, y = 690 - 440 * Math.pow(q, 0.62), s = 1 - 0.88 * Math.pow(q, 0.62), x = 330 + 300 * q + Math.sin(q * 7) * 130 * s + (i % 2 ? 1 : -1) * 20 * s; return `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(13 * s)}" ry="${f1(9 * s)}" fill="${MID}"/>`; })}${ys(640, 262, 0.17, { view: 'back' })}${A(list(5, (i) => fl(`M${-80 + i * 210},${330 + (i % 3) * 110} q240,-70 460,-26 q-200,10 -460,26Z`, K, 0.2)), { t: [[0, 0], [50, -10]] })}${flake(50, { s: 5, r: 4, c: TAN })}`),
    // 하늘도 끝난 고원, 칼날 진 서릿발 위
    S(3, 6, 'night', [0.5, 0.2], () => `${dk(0.88, 0.3)}${soft(fl('M430,-20 H770 L640,300 H560Z', L, 0.35), 30)}${fl('M600,252 L668,400 L700,384 L790,720 H410 L492,420 L528,440Z', L)}${fl('M600,252 L668,400 L700,384 L790,720 H610 L624,520 L590,420Z', MID)}${line('M600,252 L590,420 L624,520 L610,720 M528,440 L540,560 L500,700 M700,384 L690,520 L730,640', 4)}${[[210, 470, 0.7], [370, 540, 0.8], [860, 520, 0.9], [1010, 440, 0.7], [60, 560, 0.7], [1150, 560, 0.8]].map(([x, y, q]) => `${fl(`M${x},${y} L${x + 60 * q},720 H${x - 70 * q}Z`, L)}${fl(`M${x},${y} L${x + 60 * q},720 H${x + 4}Z`, MID)}`).join('')}${rim(ys(600, 258, 0.42, { view: 'back' }), 2)}`),
    // 한 발 디딜 곳 없는 칼날 위의 발
    S(6, 9, 'winter', [0.5, 0.3], () => `${dk(0, 0.86)}${fl('M-40,470 L600,404 L1240,470 L620,520Z', L)}${line('M-40,470 L600,404 L1240,470', 5)}${fl('M-40,470 L620,520 L1240,470 L1240,500 L640,720 H560 L-40,500Z', K, 0.7)}${line(list(13, (i) => `M${90 + i * 86},${f1(480 + (i < 7 ? i : 13 - i) * 5)} l${f1((6 - i) * -5)},${50 + (i % 3) * 30} `), 4, L)}${box('M500,-20 C486,120 480,220 484,330 L590,336 L596,120 L604,120 L616,336 L722,330 C724,220 716,120 700,-20Z', L, 6)}${line('M540,-20 C532,120 530,220 534,320 M660,-20 C670,120 672,220 668,320', 3.4, TAN)}${box('M496,334 L488,394 C480,424 500,430 520,430 H580 C594,430 594,410 588,392 L584,338Z', K, 4)}${box('M622,338 L618,392 C612,410 612,430 626,430 H690 C710,430 726,424 716,394 L708,334Z', K, 4)}${line('M200,300 l0,-50 M160,330 l0,-30 M1010,300 l0,-50 M1050,330 l0,-30', 4, TAN)}`),
    // 눈 감으면 떠오르는 강철로 된 무지개
    S(9, 12, 'night', [0.5, 0.7], () => `${dk(0.95, 0.55)}${st(20, { y1: 260, s: 8, r: 2.6 })}${[[470, MID, 26], [440, TAN, 26], [411, PALE, 24], [386, RED, 13], [364, L, 24], [336, TAN, 24], [309, MID, 22]].map(([r, c, w]) => P(`M${600 - r},600 A${r},${r} 0 0 1 ${600 + r},600`, `fill="none" stroke="${c}" stroke-width="${w}"`)).join('')}${[-150, -125, -100, -75, -50, -28].map((a) => { const t = (a * Math.PI) / 180; return line(`M${f1(600 + 298 * Math.cos(t))},${f1(600 + 298 * Math.sin(t))} L${f1(600 + 484 * Math.cos(t))},${f1(600 + 484 * Math.sin(t))}`, 5) + list(2, (j) => dot(f1(600 + (330 + j * 120) * Math.cos(t + 0.05)), f1(600 + (330 + j * 120) * Math.sin(t + 0.05)), 6)); }).join('')}${aura(600, 610, 260, 0.9)}${land(596, L, 8, 2)}${line(edge(596, 8, 2), 4, TAN)}${ys(600, 632, 0.52, { view: 'front', mood: 'shut' })}`),
  ];
};
