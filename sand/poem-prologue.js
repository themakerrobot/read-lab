// 서시(시, 1941). ko·en: 시작하는 본문 줄 번호
// 하늘이 거의 전부인 여섯 폭: 별, 잎새 하나, 손, 길, 바람. 시인은 학생모와 학생복의 작은 뒷모습(윤동주 여섯 편 같은 코드). 붉은 모래는 손안의 마른 잎 하나에만
import teen from './kit-teen.js';
export default (k) => {
  const { K, L, RED, A, G, P, TAN, MID, line, dot, list, SC, palm, uidT, sil, doll, aura, shade } = teen(k);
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
  const spark = (x, y, r = 14, g = 5) => `${aura(x, y, r * g, 0.7)}${P(`M${x},${y - r * 1.7} Q${x + r * 0.16},${y - r * 0.16} ${x + r * 1.7},${y} Q${x + r * 0.16},${y + r * 0.16} ${x},${y + r * 1.7} Q${x - r * 0.16},${y + r * 0.16} ${x - r * 1.7},${y} Q${x - r * 0.16},${y - r * 0.16} ${x},${y - r * 1.7}Z`, `fill="${L}"`)}${dot(x, y, r * 0.5, L)}`;
  const wind = (x, y, w, o = 0.6, c = L, h = 26) => A(P(`M${x},${y} C${x + w * 0.25},${y - h * 2} ${x + w * 0.45},${y + h * 1.4} ${x + w * 0.7},${y - h * 0.4} S${x + w * 0.95},${y - h * 0.8} ${x + w},${y - h * 0.2} C${x + w * 0.9},${y - h * 0.3} ${x + w * 0.8},${y + h * 0.2} ${x + w * 0.7},${y} C${x + w * 0.45},${y + h * 2} ${x + w * 0.25},${y - h * 1.2} ${x},${y}Z`, `fill="${c}" opacity="${o}"`), { t: [[0, 0], [26, 0]] });
  const rim = (g, r = 3, c = L) => { const id = `rm${uidT()}`; return `<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="${r}" result="a"/><feFlood flood-color="${c}"/><feComposite in2="a" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter><g filter="url(#${id})">${g}</g>`; };
  const soft = (g, r = 8) => { const id = `sf${uidT()}`; return `<filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${r}"/></filter><g filter="url(#${id})">${g}</g>`; };
  const circ = (x, y, r, ry = r) => `M${x - r},${y} a${r},${ry} 0 1 1 ${2 * r},0 a${r},${ry} 0 1 1 ${-2 * r},0Z`;
  const YV = { w: 20.5, ch: 26, jaw: 0.35, leg: 70, tor: 94, bw: 22.5, hair: 'crop', hc: K };
  const yc = doll('', { ...YV, top: 'uni', bottom: 'slim', c: MID, c2: K, foot: K, hat: 'cap' });
  return [
    // 하늘을 우러르는 작은 뒷모습
    S(0, 0, 'night', [0.5, 0.95], () => `${dk(0.92, 0.35)}${st(70, { y1: 480, s: 2, r: 3 })}${spark(610, 110, 15)}${rid(560, 30, 2, 0.9, 120)}${soft(fl('M-40,560 H1240 V610 H-40Z', L, 0.3), 24)}${land(600, K, 10, 3)}${rim(yc(610, 606, 0.44, { view: 'back', hd: -4 }), 2)}`),
    // 한 점 부끄럼 없기를: 숲 사이로 곧장 올려다본 맑은 하늘
    S(1, 4, 'night', [0.5, 0.5], () => `${dk(0.5, 0.5)}${aura(600, 320, 360, 0.95)}${soft(fl(circ(600, 320, 230, 180), L, 0.8), 40)}${list(22, (i) => { const a = (i / 22) * 6.283 + rn(i, 3) * 0.2, c = Math.cos(a), s = Math.sin(a), r1 = 230 + rn(i, 4) * 90, X = 600 + c * 800, Y = 320 + s * 620, x = 600 + c * r1 * 1.25, y = 320 + s * r1 * 0.8, w = 24 + rn(i, 5) * 20; let d = `M${f1(X - s * w * 2)},${f1(Y + c * w * 2)} L${f1(x)},${f1(y)} L${f1(X + s * w * 2)},${f1(Y - c * w * 2)}Z`; d = fl(d, K); return d + list(6, (j) => { const q = 0.08 + j * 0.13, px = x + (X - x) * q, py = y + (Y - y) * q, l = 20 + j * 14; return fl(`M${f1(px)},${f1(py)} L${f1(px - s * l + c * l)},${f1(py + c * l + s * l)} L${f1(px + c * l * 0.9)},${f1(py + s * l * 0.9)} L${f1(px + s * l + c * l)},${f1(py - c * l + s * l)}Z`, K); }); })}`),
    // 잎새에 이는 바람
    S(2, 6, 'late', [0.35, 0.4], () => `${dk(0.12, 0.3)}${aura(430, 280, 420, 0.8)}${wind(-60, 190, 760, 0.85, L, 40)}${wind(120, 430, 900, 0.7, L, 46)}${line('M1240,120 C1060,130 920,170 800,240', 13)}${line('M800,240 C770,256 750,268 728,290', 6)}${A(G(728, 288, `${fl('M0,0 C-70,-60 -190,-60 -290,60 C-180,110 -50,90 0,0Z', K)}${line('M-4,2 C-90,10 -180,30 -270,58 M-70,6 L-100,-24 M-130,18 L-160,-10 M-80,10 L-90,52 M-140,26 L-150,66 M-200,38 L-222,18', 4, L)}`), { o: [728, 288], r: [-9, 10] })}`),
    // 죽어가는 것을 감싼 손, 그 위의 별
    S(4, 8, 'night', [0.5, 0.45], () => `${dk(0.86, 0.7)}${st(22, { y1: 200, s: 41, r: 3 })}${spark(600, 120, 20)}${aura(600, 400, 330, 0.95)}${fl('M590,120 H610 L700,420 H500Z', L, 0.22)}${palm(398, 490, 1.5, MID, 1, 12)}${palm(806, 490, 1.5, MID, -1, -12)}${G(604, 440, `${fl('M-70,16 C-50,-34 10,-52 76,-30 C56,10 0,40 -70,16Z', RED)}${line('M-84,22 C-40,6 20,-12 70,-28 M-22,2 L-12,-28 M14,-10 L26,-36 M-10,0 L10,18', 4)}`)}`),
    // 나한테 주어진 길
    S(6, 10, 'late', [0.62, 0.3], () => `${dk(0.72, 0.1)}${st(40, { y1: 290, s: 51, r: 2.8 })}${spark(792, 150, 11)}${rid(400, 60, 3, 0.7, 160)}${land(430, MID, 26, 2)}${land(530, K, 22, 5, 0.9)}${fl('M786,400 C800,424 700,430 640,456 C560,490 860,500 820,560 C790,610 470,620 430,720 H700 C730,640 930,610 930,550 C930,490 700,484 720,462 C750,440 820,426 796,400Z', L)}${sil(K, yc(804, 566, 0.3, { view: 'back', pose: 'walk' }))}`),
    // 바람에 스치우는 별
    S(9, 13, 'night', [0.5, 0.4], () => `${dk(0.95, 0.75)}${list(7, (i) => { const y = 70 + i * 74; return A(line(`M-40,${y + 60} C${240 + i * 30},${y - 70} ${470 + i * 20},${y + 100} ${760 - i * 16},${y + 14} S${1100},${y - 60} 1240,${y - 10}`, 3 + (i % 3) * 5, i % 2 ? TAN : MID), { t: [[0, 0], [36, 0]] }); })}${[[170, 150, 13], [360, 290, 18], [560, 120, 11], [700, 330, 24], [905, 180, 15], [1050, 380, 12], [250, 450, 10], [860, 480, 11]].map(([x, y, r]) => `${fl(`M${x},${y - r * 0.7} C${x - 60},${y - r} ${x - 120},${y + 20} ${x - 190},${y + 10} C${x - 120},${y + 34} ${x - 60},${y + r} ${x},${y + r * 0.7}Z`, L, 0.45)}${spark(x, y, r)}`).join('')}${land(630, K, 14, 2)}${line(edge(630, 14, 2), 3, TAN)}`),
  ];
};
