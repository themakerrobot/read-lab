// 프레게의 새 언어(논리 이야기). ko·en: 단계마다 시작하는 본문 줄 번호. 거꾸로 선 A = 모든, 뒤집힌 E = 있다, 가지 그림 = 개념 표기법(가로획·세로획·오목한 자리). 벽돌집 = 논리 위에 세운 산수, 금 = 러셀의 역설(본문 20번 줄부터)
// 프레게 — 모난 이마, 짧은 머리, 넓고 덥수룩한 수염, 짙은 웃옷(1902년에는 희끗함) / 제자 — 곱슬한 검은 머리, 둥근 안경, 누런 웃옷에 붉은 목 띠 / 러셀 — 마른 긴 얼굴, 높은 깃, 짧은 콧수염(늙어서 흰머리)
import joseon from './kit-joseon.js';
export default (k) => {
  const { S, TAN, L, P, PALE, line, G, box, K, RED, dot, bust, uidT, doll, MID, list, beard, rect, dim, pinch, split, tree, tash, candle } = joseon(k);
  const rr = (x, y, w, h, c = L, sw = 6, q = 18) => box(`M${x + q},${y} H${x + w - q} Q${x + w},${y} ${x + w},${y + q} V${y + h - q} Q${x + w},${y + h} ${x + w - q},${y + h} H${x + q} Q${x},${y + h} ${x},${y + h - q} V${y + q} Q${x},${y} ${x + q},${y}Z`, c, sw);
  const pl = (d, c = L, o = 1) => P(d, `fill="${c}" opacity="${o}"`);
  const f0 = (v) => +v.toFixed(1);
  const full = (c = TAN, o = 1) => pl('M-40,-20 H1240 V900 H-40Z', c, o);
  const fl = (y = 560, c = TAN) => rect(-40, y, 1280, 400, c, 5);
  const DG = ['M2,8 Q2,0 10,0 Q18,0 18,8 V26 Q18,34 10,34 Q2,34 2,26Z', 'M4,7 L11,0 V34', 'M2,8 Q3,0 10,0 Q18,0 18,9 Q18,15 2,34 H18', 'M2,5 Q6,0 10,0 Q18,0 17,9 Q16,16 8,16 Q19,16 18,25 Q17,34 10,34 Q4,34 1,28', 'M14,34 V0 L1,24 H19', 'M17,0 H4 L3,15 Q18,9 18,23 Q17,34 9,34 Q4,34 1,29', 'M15,0 Q2,12 2,24 Q3,34 10,34 Q18,34 18,24 Q17,15 10,15 Q4,16 2,24', 'M1,0 H18 L7,34', 'M10,16 Q2,14 3,8 Q4,0 10,0 Q17,0 17,8 Q17,14 10,16 Q1,18 1,26 Q2,34 10,34 Q19,34 19,26 Q18,18 10,16Z', 'M18,10 Q17,0 10,0 Q2,1 2,10 Q3,18 10,18 Q17,17 18,10 Q18,24 6,34'];
  const num = (n, x, y, s = 1, c = K, sw = 5) => { const t = [...String(n)], w = t.map((d) => (d === '.' ? 13 : 26)), W = w.reduce((a, b) => a + b, 0); let q = -W / 2 + 3; return G(x, y, t.map((d, i) => { const g = d === '.' ? dot(q + 4, 16, sw * 0.8, c) : G(q, -17, line(DG[+d], sw, c)); q += w[i]; return g; }).join(''), s); };
  const arw = (x0, y0, x1, y1, c = RED, w = 10, b = 0) => { const mx = (x0 + x1) / 2 + (y1 - y0) * b, my = (y0 + y1) / 2 - (x1 - x0) * b, a = Math.atan2(y1 - my, x1 - mx), h = w * 2.4, q = (t) => `${f0(x1 - Math.cos(a + t) * h)},${f0(y1 - Math.sin(a + t) * h)}`; return line(`M${x0},${y0} Q${f0(mx)},${f0(my)} ${x1},${y1} M${q(0.6)} L${x1},${y1} L${q(-0.6)}`, w, c); };
  const clipR = (x, y, w, h, g) => { const i = `cr${uidT()}`; return `<clipPath id="${i}"><path d="M${x},${y} h${w} v${h} h${-w}Z"/></clipPath><g clip-path="url(#${i})">${g}</g>`; };
  const vg = (x, y, r, g, c = L, ry = r, sw = 7) => { const i = `vg${uidT()}`; return `<clipPath id="${i}"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}"/></clipPath><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="${c}"/><g clip-path="url(#${i})">${G(x, y, g)}</g><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="none" stroke="${K}" stroke-width="${sw}"/>`; };
  const pan = (x, y, w, h, g, c = L, sw = 6) => `${rect(x, y, w, h, c, sw)}${clipR(x, y, w, h, g)}${rect(x, y, w, h, 'none', sw)}`;
  const inset = (w, x, y, o = {}, f = 1, r = 74, c = PALE) => { const g = bust(w, x - f * r * 0.06, y + r * 0.56, r / 42, { n: 1, view: 'q', mood: 'talk', arm: [2, 92], arm2: [2, 92], ...o }, f), i = `in${uidT()}`; return `${dot(x, y, r + 7, K, 1)}<clipPath id="${i}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${i})">${dot(x, y, r, c, 1)}${g}</g>`; };
  const W = (d) => (x, y, s, o = {}, f = 1) => d(x, y, s, { n: 1, view: 'q', mood: 'talk', arm: [56, 0], arm2: [16, 78], ...(o.view === 'back' ? { over: '' } : {}), ...o }, f);
  const okM = (x, y, s = 1, c = RED, w = 12) => G(x, y, line('M-26,0 L-6,22 L30,-24', w, c), s);
  const xM = (x, y, s = 1, c = K, w = 12) => G(x, y, line('M-22,-22 L22,22 M22,-22 L-22,22', w, c), s);
  const ask = (x, y, s = 1, c = RED, w = 11) => G(x, y, `${line('M-22,-26 C-22,-60 26,-60 24,-28 C22,-6 0,-8 0,16', w, c)}${dot(0, 38, w * 0.62, c)}`, s);
  const suitO = (c = MID, tie = K, b = 2) => { const q = c === K || c === MID ? L : K; return `${box('M-18,-102 H19 L17,8 H-17Z', c, 0.1)}${box('M-10,-102 L18,-102 L6,-46Z', L, 3)}${tie ? box('M3,-94 h8 l3,34 l-7,9 l-7,-9Z', tie, 2.4) : ''}${line('M6,-46 V6', 3, q)}${list(b, (i) => dot(1, -32 + i * 18, 3, q, 1))}`; };
  const winG = (x, y, w, h, nt = 0, g = '') => `${pan(x, y, w, h, g, nt ? K : L, 7)}${line(`M${x + w / 2},${y} v${h} M${x},${y + h / 2} h${w}`, 5, nt ? TAN : K)}${rect(x - 12, y + h, w + 24, 14, PALE, 5)}`;
  const hill = (y, c = TAN, d = 0) => box(`M-40,${y + 30} C200,${y - 20 - d} 420,${y + 34} 640,${y + 6} C860,${y - 26 + d} 1040,${y + 20} 1240,${y - 4} V900 H-40Z`, c, 5);
  const quill = (x, y, s = 1, r = 0) => G(x, y, `${box('M0,0 C2,-30 -16,-60 -6,-120 C22,-96 24,-50 4,-22Z', L, 3.4)}${line('M0,4 C4,-30 2,-70 -4,-110', 2.4)}`, s, 1, r);
  const pawn = (x, y, s = 1, c = MID, hc = K, g = '') => G(x, y, `${box('M-30,56 C-32,14 -20,0 0,0 C20,0 32,14 30,56Z', c, 5)}${dot(0, -20, 20, L, 5)}${hc ? box('M-21,-20 C-22,-48 22,-48 21,-20 C12,-32 -10,-32 -21,-20Z', hc, 3) : ''}${g}`, s);
  const mini = (w, x, y, r = 50, o = {}, f = 1, c = PALE) => inset(w, x, y, { n: 0, mood: 'calm', ...o }, f, r, c);
  const slab = (x, y, w, h, g = '', c = L, r = 0, sw = 6) => G(x + w / 2, y + h / 2, `${box(`M${-w / 2 + 8},${-h / 2 + 8} H${w / 2 + 8} V${h / 2 + 8} H${-w / 2 + 8}Z`, K, 0.1).replace('fill=', 'opacity=".28" fill=')}${rect(-w / 2, -h / 2, w, h, c, sw)}${g}`, 1, 1, r);
  const ln3 = (x, y, w, n = 3, d = 22, c = MID, sw = 5) => line(list(n, (i) => `M${x},${y + i * d} H${f0(x + w * (i === n - 1 ? 0.6 : 1 - (i % 2) * 0.08))} `), sw, c);
  const fgV = { top: 'suit', bottom: 'slim', c: K, c2: K, hair: 'crop', w: 24, ch: 28, jaw: 0.6, beard: 'full', bw: 27, foot: K, brow2: 1 };
  const FYD = doll('프레게', { ...fgV, hc: K, bc: MID });
  const FOD = doll('프레게', { ...fgV, hc: MID, bc: TAN, old: 1 });
  const PUD = doll('제자', { top: 'suit', bottom: 'slim', c: TAN, c2: MID, hair: 'shag', hc: K, w: 21, ch: 25, bw: 22, foot: K, specs: 1, over: suitO(TAN, RED) });
  const RSD = doll('', { top: 'suit', bottom: 'slim', c: MID, c2: K, hair: 'part', hc: K, w: 19.5, ch: 31, thin: 1, beard: 'tash', bw: 22, foot: K, over: `${suitO(MID, K)}${rect(-10, -108, 26, 14, L, 3)}` });
  const RSO = doll('', { top: 'suit', bottom: 'slim', c: MID, c2: K, hair: 'shag', hc: L, w: 19.5, ch: 31, thin: 1, old: 1, bw: 22, foot: K, over: `${suitO(MID, K)}${rect(-10, -108, 26, 14, L, 3)}` });
  const FY = W(FYD);
  const FO = W(FOD);
  const PU = W(PUD);
  const qA = (x, y, s = 1, c = K, w = 9) => G(x, y, line('M-22,-28 L0,28 L22,-28 M-14,-8 H14', w, c), s);
  const qE = (x, y, s = 1, c = K, w = 9) => G(x, y, line('M-18,-28 H16 V28 H-18 M-12,0 H16', w, c), s);
  const bgs = (x, y, s = 1, c = K, w = 8, hot = 0) => G(x, y, `${line('M-150,-70 V-30 M-150,-50 H-90 C-90,-26 -50,-26 -50,-50 H140 M20,-50 V60 M20,60 H60 C60,84 100,84 100,60 H140 M70,-50 V6 M70,6 H140', w, c)}${hot ? line('M-70,-92 H140 M-70,-104 v24 M140,-104 v24', 9, RED) + line('M80,108 H140 M80,96 v24 M140,96 v24', 9, RED) : ''}${dot(162, -50, 11, c)}${dot(162, 6, 11, TAN, 4)}${dot(162, 60, 11, L, 4)}`, s);
  const bk = (x, y, c = MID, s = 1, r = 0) => G(x, y, `${rect(-30, -42, 60, 84, c, 5)}${line('M-18,-42 V42', 4, c === K ? L : K)}${line('M-4,-20 H18 M-4,-6 H18', 4, c === K || c === MID ? L : K)}`, s, 1, r);
  const five = (y, s = 1, x0 = 200, d = 200) => list(5, (i) => pawn(x0 + i * d, y, s, [TAN, MID, K, PALE, TAN][i], [K, TAN, MID, K, MID][i]));
  const BC5 = [MID, L, K, RED, TAN];
  const homeB = (x, y, s = 1, crk = 0, half = 0) => G(x, y, `${half ? '' : box('M-250,-240 L0,-370 L250,-240Z', MID, 8)}${list(half ? 2 : 4, (r) => list(4, (i) => { const X = -220 + i * 110 + (r % 2 ? 0 : 0), Y = -58 - r * 60; return `${rect(X, Y, 106, 56, [L, PALE][(i + r) % 2], 5)}${num((r * 4 + i + 1) % 10, X + 53, Y + 28, 1.1, K, 6)}`; }))}${rect(-270, 0, 540, 86, TAN, 9)}${bgs(-120, 46, 0.42, K, 13)}${bgs(120, 46, 0.42, K, 13)}${crk ? line('M14,0 L-10,26 L18,46 L-6,86 M18,46 L44,60 M-4,0 L10,-30 L-2,-58', 10, RED) : ''}`, s);
  const micro = `${rect(-110, -20, 220, 26, K, 5)}${line('M60,-20 C130,-90 120,-220 30,-260', 30)}${G(0, -190, `${rect(-26, -120, 52, 170, TAN, 6)}${rect(-34, -150, 68, 36, K, 4)}${rect(-16, 50, 32, 40, L, 5)}`, 1, 1, -14)}${rect(-90, -84, 150, 18, L, 5)}${line('M-30,-66 V-20', 14)}`;
  const envl = (x, y, s = 1, r = 0) => G(x, y, `${rect(-150, -95, 300, 190, L, 7)}${line('M-150,-95 L0,24 L150,-95', 7)}${dot(0, 24, 24, RED, 5)}`, s, 1, r);
  return [
    // 1 나뭇가지 같은 그림이 가득한 책
    S(0, 0, 'day', [0.5, 0.4], () => `${full(PALE)}${line('M-40,560 H1240', 5)}${G(600, 330, `${box('M0,-210 C-90,-250 -240,-250 -340,-214 V214 C-240,180 -90,180 0,220 C90,180 240,180 340,214 V-214 C240,-250 90,-250 0,-210Z', L, 9)}${line('M0,-206 V216', 6)}${bgs(-170, -100, 0.76)}${bgs(-170, 90, 0.6)}${bgs(170, -110, 0.6)}${bgs(170, 70, 0.76)}`)}${inset(PUD, 140, 190, { mood: 'wow', mouth: 'open' }, 1, 100)}${mini(FYD, 1064, 440, 96, {}, -1)}`),
    // 2 모든 학생이 어떤 책을 읽었다?
    S(2, 2, 'day', [0.5, 0.45], () => `${full(PALE)}${rr(290, 40, 620, 320, L, 8)}${five(130, 0.95, 390, 105)}${line('M390,212 Q390,240 420,240 H570 L600,264 L630,240 H780 Q810,240 810,212', 9, MID)}${G(560, 310, bk(0, 0, TAN, 0.8))}${ask(640, 304, 0.72, RED, 14)}${fl(590, TAN)}${FY(180, 668, 1.6, { arm: [60, -10] })}${PU(1010, 668, 1.6, { mood: 'talk', brow: 'up', arm: [40, 20] }, -1)}`),
    // 3 첫째 뜻: 저마다 읽은 책이 있다
    S(6, 6, 'day', [0.5, 0.45], () => `${full(PALE)}${five(150, 1.35, 260, 190)}${list(5, (i) => `${arw(260 + i * 190, 240, 260 + i * 190, 360, K, 12)}${bk(260 + i * 190, 430, BC5[i], 1.25)}`)}${qA(80, 140, 1.6)}${qE(80, 430, 1.6)}${line('M80,210 V350', 8, RED, 'stroke-dasharray="2 18"')}${inset(FYD, 1130, 570, {}, -1, 66)}`),
    // 4 둘째 뜻: 모두가 읽은 한 권이 있다
    S(8, 7, 'dusk', [0.5, 0.45], () => `${full(TAN)}${qE(80, 140, 1.6)}${qA(80, 460, 1.6)}${line('M80,210 V390', 8, RED, 'stroke-dasharray="2 18"')}${bk(640, 130, RED, 1.9)}${five(470, 1.35, 260, 190)}${list(5, (i) => arw(260 + i * 190, 400, 640 + (i - 2) * 40, 226, K, 12))}${inset(PUD, 1080, 150, { mood: 'wow', mouth: 'open' }, -1, 88)}${inset(FYD, 230, 150, {}, 1, 80)}`),
    // 5 한쪽으로만 가는 길
    S(10, 9, 'day', [0.5, 0.45], () => { const m = (x, one) => `${rr(x - 210, 90, 420, 360, L, 8)}${list(4, (i) => pawn(x - 135 + i * 90, one ? 372 : 176, 0.82, [TAN, MID, K, PALE][i]))}${one ? `${bk(x, 180, RED, 1.05)}${list(4, (i) => arw(x - 135 + i * 90, 330, x + (i - 1.5) * 20, 236, K, 8))}` : list(4, (i) => `${arw(x - 135 + i * 90, 230, x - 135 + i * 90, 296, K, 8)}${bk(x - 135 + i * 90, 360, [MID, L, K, TAN][i], 0.95)}`)}`; return `${full(PALE)}${m(280, 1)}${m(920, 0)}${arw(508, 200, 692, 200, K, 18)}${dim(arw(692, 350, 508, 350, MID, 18), 0.8)}${line('M568,398 L632,302', 17, RED)}${okM(600, 130, 0.9, K, 13)}`; }),
    // 6 겹겹이 든 모든과 있다
    S(12, 11, 'day', [0.5, 0.45], () => `${full(TAN)}${rr(90, 130, 260, 260, L, 9)}${qA(220, 260, 2.2, K, 8)}${okM(220, 440, 1.2, K, 15)}${[[470, 40, 640, 430, PALE], [560, 90, 520, 340, L], [660, 140, 380, 250, PALE], [760, 190, 240, 160, L]].map(([x, y, w, h, c], i) => `${rr(x, y, w, h, c, 8)}${(i % 2 ? qE : qA)(x + 48, y + h / 2, 0.95, i === 3 ? RED : K, 10)}`).join('')}${bk(920, 270, MID, 0.95)}${inset(PUD, 420, 560, { brow: 'up' }, 1, 88)}${inset(FYD, 700, 560, {}, -1, 88)}`),
    // 7 힘이 미치는 곳까지 보이는 기호
    S(14, [], 'day', [0.5, 0.45], () => `${full(PALE)}${bgs(520, 300, 2.7, K, 5.5, 1)}${pinch(960, 480, 0.95, K, 10)}${G(944, 478, `${line('M0,0 L-36,-96', 16, K)}${line('M-1,-4 L-34,-92', 7, TAN)}`, 1, 1, -6)}`),
    // 8 눈과 현미경
    S(15, 13, 'dawn', [0.5, 0.4], () => split(`${full(PALE)}${G(300, 200, `${box('M-210,0 C-130,-120 130,-120 210,0 C130,120 -130,120 -210,0Z', L, 9)}${vg(0, 0, 92, `${hill(-10, TAN)}${tree(0, 50, 0.4)}`, PALE, 92, 9)}${dot(0, 0, 30, K)}${dot(12, -12, 8, L, 1)}`)}${hill(500, TAN)}${tree(430, 560, 0.9)}${inset(PUD, 130, 470, { brow: 'up' }, 1, 86)}`, `${full(MID)}${G(760, 560, micro)}${vg(1010, 210, 150, `${bgs(-10, 0, 0.74, K, 9)}`, L)}${line('M790,330 L880,270', 9, L, 'stroke-dasharray="2 18"')}${inset(FYD, 1060, 480, { mood: 'laugh', mouth: 'open' }, -1, 96)}`)),
    // 9 알아주는 이 적은 책, 논리 위에 쌓는 산수
    S(18, 16, 'late', [0.55, 0.4], () => `${full(MID)}${rect(-40, 560, 1280, 300, K, 5)}${homeB(700, 474, 0.96, 0, 0)}${dim(list(6, (i) => rect(60 + (i % 2) * 6, 520 - i * 30, 200, 28, [TAN, PALE][i % 2], 4)), 0.95)}${line('M60,372 q-24,20 -20,60 M260,372 q10,-20 30,-24', 3, L)}${FO(330, 668, 1.35, { view: 'back', over: '', n: 0, arm: [66, -30], arm2: undefined })}`),
    // 10 인쇄기 옆으로 온 편지
    S(19, 17, 'dusk', [0.5, 0.45], () => `${full(TAN)}${[0, 1, 2, 3].map((i) => slab(60 + i * 20, 60 + i * 26, 430, 440, i === 3 ? `${bgs(-20, -110, 0.85)}${bgs(-20, 80, 0.85)}` : '', i % 2 ? PALE : L, -4 + i * 2)).join('')}${slab(600, 70, 440, 420, `${rr(-150, -170, 300, 250, PALE, 7)}${rr(-100, -124, 200, 160, L, 7)}${rr(-52, -82, 104, 78, PALE, 6)}${arw(60, -44, 128, -44, RED, 9, -0.9)}${okM(-60, 146, 0.8, RED, 13)}${line('M0,120 V172', 6)}${xM(60, 146, 0.8, RED, 13)}`, L, 5)}${mini(RSD, 1080, 500, 92, {}, -1)}`),
    // 11 흔들리는 주춧돌
    S(21, [], 'late', [0.45, 0.4], () => `${full(MID)}${rect(-40, 600, 1280, 300, K, 5)}${G(560, 510, homeB(0, 0, 1.12, 1), 1, 1, -2)}${inset(PUD, 130, 200, { mood: 'worry', mouth: 'open' }, 1, 92)}${inset(FOD, 1050, 240, { mood: 'sad', brow: 'sad', mouth: 'open' }, -1, 112)}`),
    // 12 못 본 척할 서랍
    S(23, 19, 'late', [0.45, 0.4], () => `${full(TAN)}${winG(1010, 50, 160, 250, 1)}${rect(200, 370, 640, 34, MID, 7)}${rect(230, 404, 580, 260, MID, 7)}${rect(260, 560, 240, 80, TAN, 6)}${dot(380, 600, 10)}${box('M250,440 H520 L560,536 H210Z', K, 6)}${box('M210,536 H560 V600 H210Z', TAN, 7)}${dot(385, 568, 11)}${envl(392, 476, 0.56, -4)}${rect(560, 430, 220, 90, TAN, 6)}${dot(670, 475, 10)}${candle(700, 366, 1.2)}${PU(120, 668, 1.5, { mood: 'talk', arm: [62, 20] })}${FO(940, 668, 1.65, { mood: 'calm', mouth: 'open', arm: [14, 40], arm2: [20, 30] }, -1)}`),
    // 13 엿새 만의 답장과 부록
    S(25, 21, 'dusk', [0.5, 0.45], () => `${full(MID)}${slab(80, 60, 460, 500, `${list(7, (i) => (i === 3 ? `${ln3(-190, -170 + i * 52, 380, 1)}` : ln3(-190, -170 + i * 52, 380, 1)))}${line('M60,196 q30,-44 50,-6 t50,-10', 6)}`, L, -3)}${quill(470, 440, 1.5, 30)}${list(6, (i) => `${rect(90 + i * 74, 590, 60, 60, PALE, 5)}${line(`M${102 + i * 74},638 L${138 + i * 74},602`, 8, RED)}`)}${G(860, 300, `${rect(-210, -240, 420, 480, K, 9)}${rect(-180, -220, 370, 450, PALE, 5)}${rect(-190, -232, 370, 450, L, 6)}${bgs(-10, -120, 0.8)}${bgs(-10, 60, 0.8)}${line('M60,-232 L20,-160 L64,-90 L10,-10 L50,80 L4,150 L30,218', 11, RED)}${box('M100,190 H260 V330 H100Z', L, 7)}${ln3(120, 224, 120, 4, 24)}`)}`),
    // 14 남은 문법: 모든과 있다
    S(27, 23, 'dawn', [0.5, 0.4], () => `${full(PALE)}${dim(G(250, 470, `${homeB(0, 0, 0.72, 1, 1)}${line('M-160,-86 V-240 L0,-330 L160,-240 V-86', 7, K, 'stroke-dasharray="3 18"')}`), 0.75)}${arw(480, 330, 600, 330, K, 14)}${rect(650, 480, 480, 90, TAN, 9)}${qA(800, 525, 1.0, K, 10)}${qE(980, 525, 1.0, K, 10)}${rr(700, 170, 380, 240, MID, 9)}${rr(722, 192, 336, 196, L, 6)}${line('M890,410 V470 M800,476 H980', 20)}${bgs(890, 292, 0.74, K, 9)}${fl(570, TAN)}`),
    // 15 러셀의 뒷날 이야기
    S(28, 24, 'dusk', [0.6, 0.4], () => `${full(TAN)}${fl(590, MID)}${rect(640, 60, 300, 380, MID, 12)}${pan(662, 82, 256, 336, '', PALE, 5)}${clipR(662, 82, 256, 336, bust(FOD, 790, 376, 3.0, { view: 'front', mood: 'calm', arm: [2, 92], arm2: [2, 92] }))}${RSO(330, 668, 1.75, { view: 'q', mood: 'faint', arm: [10, 84], arm2: [24, 70], look: [0.8, -0.5] })}`),
  ];
};
