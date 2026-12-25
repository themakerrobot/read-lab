// 베니스의 상인 3화. ko·en: 단계마다 시작하는 본문 줄 번호. 높은 창의 법정, 끝은 달밤의 벨몬트와 돌아온 배. 인물 코드는 1·2화와 같음
// 공작 — 뒤가 솟은 관, 흰 긴 수염, 흰 털 깃 / 법학 박사 차림의 포샤(pd) — 검은 긴 옷과 납작모자, 단정한 옅은 머리. 샤일록은 끝까지 품위 있게
import shake from './kit-shake.js';
export default (k) => {
  const S = shake(k), { K, L, RED, A, G, N, P, SC, TAN, MID, PALE, HT, line, box, cap, rect, dot, oval, list, dim, bust, cam, aura, shade, gloom, sil, alt, man, lady, jester, plain, archR, archV, blocksS, balustr, candel, palazzo, waterV, gondola, moor, rialto, domeV, skyV, campan, casa, cyp, stairsS, ship, bond, scroll, letter, scales, casket, ring, skull, purse, sword, dagger, vign, moonT, drizzle } = S;
  const one = (n, sky, light, f) => SC([n], [n], sky, light, f);
  // ── 인물(1~3화 모두 같은 코드) ──
  const an = man('안토니오', { fit: 'robe', c: MID, fur: TAN, collar: 'flat', beard: 'full', hair: 'crop', jaw: 0.6, w: 22, ch: 28, bw: 27, leg: 72, hat: HT.tall(MID), brow: 'sad' });
  const ba = man('바사니오', { c: TAN, puff: L, cloak: MID, c2: L, hair: 'part', hc: MID, beard: 'goat', bc: MID, collar: 'ruff', w: 21, ch: 27, belt: K, foot: MID, hat: HT.beret(PALE, L) });
  const sh = man('샤일록', { fit: 'robe', c: K, lap: MID, belt: PALE, collar: 'high', hair: 'crop', hc: TAN, beard: 'long', bc: PALE, old: 1, w: 21, ch: 28, bw: 25, leg: 70, hat: HT.cap0(MID) });
  const po = lady('포샤', { c: MID, c2: MID, st: PALE, puff: TAN, split: 1, collar: 'none', hair: 'wave', hc: TAN, leg: 66, w: 20, ch: 25, hat: HT.pearl() });
  const pd = man('포샤', { fit: 'robe', c: K, lap: L, collar: 'flat', hair: 'bob', hc: TAN, w: 20, ch: 25, jaw: 0.25, bw: 22, leg: 64, tor: 90, hat: HT.beret(K, 0) }); // 법학 박사 차림
  const ne = lady('네리사', { c: TAN, c2: TAN, st: L, hair: 'jjok', w: 23, ch: 23, leg: 58, tor: 84, hat: HT.net(L) });
  const mr = man('모로코', { fit: 'robe', c: L, belt: RED, collar: 'none', cloak: TAN, skin: '#b8874c', hair: 'crop', beard: 'full', w: 22, bw: 28, leg: 74, hat: `${box('M-28,-8 C-38,-44 38,-48 30,-12 Q2,-24 -28,-8Z', L, 3.8)}${line('M-26,-18 Q0,-40 28,-24 M-20,-32 Q4,-44 24,-34', 2.2, MID)}${dot(6, -26, 5, RED, 2.4)}` });
  const du = man('공작', { fit: 'robe', c: PALE, fur: L, collar: 'chain', beard: 'long', bc: L, hair: 'crop', hc: L, old: 1, w: 23, bw: 28, hat: `${box('M-25,-12 C-30,-40 -34,-62 -22,-66 C-6,-60 16,-46 26,-14 Q2,-26 -25,-12Z', PALE, 3.6)}${line('M-25,-15 Q2,-29 26,-17', 5, TAN)}` });
  // ── 물의 도시 ──
  const desk = (x, y, w = 420, g = '') => `${rect(x - w / 2, y, w, 22, PALE, 6)}${rect(x - w / 2 + 18, y + 22, w - 36, 160, TAN, 6)}${line(`M${x - w / 2 + 40},${y + 40} H${x + w / 2 - 40} V${y + 150} H${x - w / 2 + 40}Z`, 3, MID)}${g}`;
  const quill = `${box('M0,0 L10,-24 C34,-48 40,-84 34,-108 C14,-92 -2,-52 4,-24Z', L, 3)}${line('M2,-6 C10,-40 22,-72 32,-98', 2)}`;
  const quay = (y = 560, c = PALE) => `${box(`M-40,${y} H1240 V900 H-40Z`, c, 6)}${line(`M-40,${y + 36} H1240 ${list(9, (i) => `M${i * 150 + 20},${y} v36 M${i * 150 + 90},${y + 36} v70 `)}`, 3, MID)}`;
  const oar = (x, y, s = 1, f = 1) => G(x, y, line('M0,0 L-120,260', 9) + line('M0,0 L-120,260', 4, TAN), s, f);
  const row = man('', { c: L, c2: MID, hair: 'crop', belt: RED, collar: 'none', hat: HT.beret(MID, 0), more: line('M-24,-70 H26 M-25,-50 H27 M-27,-30 H28', 5, MID) }); // 뱃사공
  const belm = (x, y, s = 1) => G(x, y, `${box('M-330,40 C-240,-30 -160,-70 0,-76 C150,-70 240,-30 330,40Z', TAN, 5)}${rect(-90, -180, 180, 110, L, 5)}${box('M-60,-180 C-60,-250 60,-250 60,-180Z', PALE, 5)}${dot(0, -240, 7, TAN, 3)}${list(4, (i) => archR(-66 + i * 44, -72, 26, 70, MID, 3.4)).replace(/undefined/g, '')}${[[-190, -44, 0.42], [-150, -58, 0.5], [150, -58, 0.5], [196, -42, 0.4]].map(([a, b, q]) => cyp(a, b, q)).join('')}${stairsS(0, 6, 3, 130, 14)}`, s);
  const room = (c = TAN, y = 570) => `${plain(`M-40,-20 H1240 V${y} H-40Z`, c)}${cap(`M-40,${y} H1240 V740 H-40Z`, MID)}${line(`M-40,${y} H1240`, 6)}`;
  const steps = (x, y) => `${rect(x - 170, y, 340, 26, PALE, 5)}${rect(x - 210, y + 26, 420, 26, PALE, 5)}${rect(x - 250, y + 52, 500, 26, PALE, 5)}`;
  const court = (y = 570, c = TAN) => `${plain(`M-40,-20 H1240 V${y} H-40Z`, c)}${[90, 345, 600, 855, 1110].map((x) => archV(x, 360, 120, 320, L, 6) + line(`M${x},50 V360 M${x - 58},200 H${x + 58}`, 3.4)).join('')}${rect(-40, 376, 1280, 18, PALE, 5)}${line(list(16, (i) => `M${i * 80 + 10},394 V${y} `), 3, MID)}${cap(`M-40,${y} H1240 V740 H-40Z`, MID)}${line(`M-40,${y} H1240`, 6)}`;
  const crowd = (y = 570) => dim(sil(MID, list(12, (i) => (i > 3 && i < 8 ? '' : man('', { fit: i % 2 ? 'robe' : 'doublet', hat: [HT.beret(), HT.cap0(), '', HT.tall()][i % 4], hair: 'crop' })(40 + i * 102, y, 0.95 + (i % 3) * 0.06, { view: 'front' })))), 0.6);
  return [
    // 1 달려오는 곤돌라
    one(0, 'dawn', [0.35, 0.35], () => `${aura(330, 230, 330, 0.8)}${skyV(350, 0.45)}${waterV(350, { n: 50 })}${gondola(620, 540, 1.35, `${row(-160, -12, 0.85, { lean: 14, arm: [50, 34], hold: G(0, 0, line('M22,-60 L-92,250', 9) + line('M22,-60 L-92,250', 4, TAN)), arm2: [60, 8] })}${ba(40, 2, 0.92, { mood: 'worry', lean: 10, arm: [60, -20], cloakL: 120 })}`)}${line('M150,580 q80,-14 160,0 M90,620 q110,-16 220,2 M200,650 q90,-10 170,0', 5, L)}${moor(1090, 620, 280)}${moor(1140, 650, 240)}`),
    // 2 법정: 높은 자리의 공작, 칼과 저울
    one(1, 'dusk', [0.5, 0.3], () => `${court()}${crowd()}${box('M440,-20 H760 V580 H440Z', MID, 6)}${line('M480,-20 V570 M530,-20 V570 M670,-20 V570 M720,-20 V570', 3, TAN)}${steps(600, 500)}${S.throne(600, 502, 1.05, K)}${du(600, 500, 1.1, { n: 1, view: 'front', mood: 'worry', mouth: 'open', arm: [40, 60], arm2: [-40, 60] })}${scales(800, 616, 0.8, 0)}${sh(1010, 660, 1.6, { mood: 'calm', arm: [38, 40], hold: G(0, 0, S.daggerG, 0.85, 1, 10), arm2: [30, 74] }, -1)}${an(260, 660, 1.6, { mood: 'sad', eyes: 'low', hat: '', arm: [26, 60], arm2: [34, 64] })}${rect(120, 600, 280, 16, PALE, 5)}${line('M140,616 V740 M200,616 V740 M260,616 V740 M320,616 V740 M380,616 V740', 9, TAN)}`),
    // 3 두 배의 돈도 마다함
    one(3, 'dusk', [0.5, 0.35], () => `${plain('M-40,-20 H1240 V740 H-40Z', TAN)}${archV(600, 430, 230, 440, L, 7)}${line('M600,0 V430 M486,220 H714', 4)}${bust(ba, 260, 420, 2.7, { n: 1, view: 'side', mood: 'worry', mouth: 'open', arm: [78, 34], eb: -1, hold: G(6, 30, purse(0, 0, 0.8)) })}${bust(sh, 930, 420, 2.7, { n: 1, view: 'side', mood: 'calm', brow: 'mad', mouth: 'open', arm: [56, 8], arm2: [16, 60], hold: '' }, -1)}`),
    // 4 들어선 젊은 법학 박사
    one(6, 'dusk', [0.2, 0.35], () => `${court(570)}${archR(210, 570, 230, 420, L, 9)}${aura(210, 350, 250, 0.7)}${pd(340, 650, 1.65, { n: 1, mood: 'calm', mouth: 'open', arm: [30, 34], arm2: [36, 40], hold2: S.book(6, -4, 0.7, TAN, 6) })}${sh(780, 655, 1.65, { n: 1, view: 'side', mood: 'calm', brow: 'mad', mouth: 'open', arm: [40, 20], arm2: [16, 60] }, -1)}${ba(1020, 640, 1.4, { mood: 'wow', eyes: 'dot', arm: [20, 50] }, -1)}`),
    // 5 비처럼 내리는 자비
    one(9, 'dusk', [0.62, 0.35], () => `${plain('M-40,-20 H1240 V740 H-40Z', TAN)}${rect(430, 30, 740, 430, L, 8)}${dim(skyV(460, 0.6), 0.6).replace(/translate\((300|20|470),/g, 'translate(500,')}${plain('M432,400 H1168 V460 H432Z', TAN, 0.6)}${line(list(44, (i) => `M${450 + ((i * 167) % 700)},${40 + ((i * 97 + alt(0, 30)) % 350)} l-5,26 `), 4.4, MID)}${line('M676,30 V460 M922,30 V460', 8)}${rect(410, 460, 780, 24, PALE, 6)}${bust(pd, 250, 430, 3, { n: 1, view: 'q', mood: 'faint', mouth: 'open', look: [1, -0.6], arm: [74, 0] })}`),
    // 6 법을 바라는 샤일록
    one(11, 'dusk', [0.5, 0.35], () => `${court()}${sh(790, 660, 1.7, { n: 1, mood: 'smile', brow: 'up', mouth: 'open', arm: [70, -34], hold: bond(4, -20, 0.42, 6), arm2: [30, 40] }, -1)}${pd(400, 660, 1.65, { n: 1, view: 'side', mood: 'calm', mouth: 'open', arm: [52, 20], arm2: [44, 34], hold2: S.book(8, -6, 0.7, TAN, 6) })}${rect(170, 540, 130, 16, PALE, 5)}${line('M186,556 V660 M284,556 V660', 10)}${S.pile ? '' : S.book(236, 520, 0.7, MID, 90)}`),
    // 7 각오한 안토니오와 벗
    one(14, 'late', [0.4, 0.4], () => `${plain('M-40,-20 H1240 V740 H-40Z', MID)}${aura(560, 320, 420, 0.8)}${bust(an, 420, 420, 2.8, { n: 1, view: 'q', mood: 'faint', mouth: 'open', hat: '', arm: [84, 40], eb: -1 })}${bust(ba, 830, 430, 2.7, { n: 1, view: 'q', mood: 'sad', brow: 'sad', mouth: 'open', tear: 1, hat: '', arm: [62, 44] }, -1)}`),
    // 8 숨죽인 법정, 칼 그림자
    one(16, 'late', [0.25, 0.35], () => `${blocksS(PALE, 590, TAN)}${archV(130, 380, 150, 330, L, 6)}${S.beam(90, 120, 90, 470, 200, 0.5)}${dim(sil(K, sh(560, 620, 1.95, { view: 'side', arm: [66, -10], hold: G(0, 0, S.daggerG, 1.5, 1, 50), arm2: [10, 60] })), 0.55)}${dim(sil(K, scales(950, 600, 1.4, 0)), 0.5)}${cap('M-40,590 H1240 V740 H-40Z', MID)}${line('M-40,590 H1240', 6)}`),
    // 9 잠깐, 한 방울의 피도
    one(17, 'dusk', [0.35, 0.35], () => `${court()}${bond(270, 340, 1.5, -3)}${pd(620, 660, 1.75, { n: 1, view: 'q', mood: 'calm', brow: 'mad', mouth: 'open', arm2: [70, -30], arm: [-70, -10], eb: 1 })}${sh(930, 660, 1.65, { mood: 'wow', eyes: 'dot', brow: 'up', arm: [20, 50], hold: G(0, 0, S.daggerG, 0.9, 1, 150), arm2: [34, 56] }, -1)}`),
    // 10 내려놓은 저울
    one(20, 'late', [0.4, 0.4], () => `${plain('M-40,-20 H1240 V580 H-40Z', TAN)}${archV(180, 430, 170, 360, L, 6)}${archV(1020, 430, 170, 360, L, 6)}${cap('M-40,580 H1240 V740 H-40Z', MID)}${line('M-40,580 H1240', 6)}${sh(400, 650, 1.7, { n: 1, mood: 'worry', mouth: 'open', arm: [50, 30], arm2: [40, 50] })}${pd(840, 650, 1.7, { n: 1, view: 'side', mood: 'calm', mouth: 'open', arm: [30, 40], arm2: [36, 46] }, -1)}${scales(610, 652, 0.8, 16)}${dagger(720, 640, 1.2, 100)}`),
    // 11 홀로 법정을 나서는 샤일록
    one(22, 'late', [0.6, 0.4], () => `${blocksS(MID, 600, K, 0.6)}${archR(720, 600, 330, 540, L, 11)}${aura(720, 330, 330, 0.65)}${cap('M-40,600 H1240 V740 H-40Z', K)}${plain('M556,604 H884 L1000,740 H440Z', PALE)}${plain('M690,650 L600,740 H760 L750,650Z', K, 0.5)}${sh(720, 655, 1.35, { n: 1, view: 'back', hd: 0, lean: 0 })}${G(300, 640, HT.beret(K, 0), 0.01)}`),
    // 12 내어 준 반지
    one(25, 'day', [0.5, 0.35], () => `${skyV(340, 0.45)}${waterV(340, { n: 30 })}${box('M-40,560 H1240 V900 H-40Z', PALE, 5)}${line('M-40,600 H1240', 3, TAN)}${balustr(-40, 1240, 560, 1.4, L)}${ba(400, 660, 1.7, { n: 1, view: 'side', mood: 'sad', mouth: 'open', arm: [82, 4], hold: ring(20, -10, 0.62), arm2: [20, 60] })}${pd(800, 660, 1.65, { view: 'side', mood: 'smile', arm: [60, 6], arm2: [30, 60] }, -1)}${an(180, 655, 1.55, { mood: 'faint', arm: [20, 60] })}`),
    // 13 달밤의 벨몬트
    one(27, 'night', [0.6, 0.3], () => `${S.stars(24, 260)}${moonT(330, 120, 44)}${waterV(350, { c: MID, n: 26 })}${balustr(-40, 1240, 520, 1.6, L)}${rect(-40, 504, 1280, 26, L, 5)}${box('M-40,528 H1240 V900 H-40Z', TAN, 5)}${cyp(90, 530, 1.4, K)}${cyp(1130, 530, 1.4, K)}${box('M200,456 C240,440 330,440 360,456 L350,560 Q280,584 214,556Z', K, 5)}${line('M250,462 L246,556 M310,460 L314,560', 3, TAN)}${G(284, 470, HT.beret(MID, 0), 1.4)}${po(520, 660, 1.65, { mood: 'laugh', arm: [70, -20], hold: ring(16, -14, 0.62), arm2: [24, 40] })}${ba(800, 665, 1.65, { mood: 'wow', eyes: 'dot', brow: 'up', arm: [30, -6], arm2: [40, 0] }, -1)}`),
    // 14 돌아온 배 세 척
    one(28, 'dawn', [0.5, 0.35], () => `${aura(600, 260, 420, 0.95)}${skyV(390, 0.4)}${waterV(390, { n: 46 })}${ship(250, 440, 0.62)}${ship(600, 500, 0.85)}${ship(960, 450, 0.66)}${box('M-40,590 H1240 V900 H-40Z', PALE, 5)}${an(140, 660, 1.35, { view: 'back' })}${letter(900, 624, 1.1, -8, 0)}${moor(1090, 640, 210)}`),
  ];
};
