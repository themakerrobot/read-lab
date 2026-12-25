// 베니스의 상인 2화. ko·en: 단계마다 시작하는 본문 줄 번호. 볕 드는 벨몬트의 세 상자와 어둑한 베네치아. 인물 코드는 1화와 같음
// 포샤 — 높이 올린 옅은 머리에 진주 띠, 갈색 드레스에 흰 앞자락 / 네리사 — 자그마한 키, 흰 머리 그물, 누런 드레스 / 모로코 — 큰 키, 흰 터번과 흰 긴 옷, 갈색 살빛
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
  const terrace = (y = 330) => `${waterV(y, { n: 22 })}${balustr(-40, 1240, 500, 1.6, L)}${rect(-40, 484, 1280, 26, L, 5)}${box('M-40,508 H1240 V900 H-40Z', PALE, 5)}${line('M-40,560 H1240 M200,508 L80,740 M480,508 L440,740 M720,508 L760,740 M1000,508 L1120,740', 3, TAN)}`;
  const drape = (o = 1) => `${plain('M-40,-20 H1240 V560 H-40Z', PALE)}${[0, 1].map((i) => `<g transform="${i ? 'translate(1200,0) scale(-1,1)' : ''}">${box('M-40,-20 H330 C290,120 180,240 90,300 C70,400 80,500 60,580 H-40Z', TAN, 6)}${line('M40,-20 C60,160 40,300 20,560 M130,-20 C140,120 90,230 60,290 M230,-20 C220,100 160,200 100,270', 3, MID)}${line('M60,296 q30,10 40,-8', 9, RED)}</g>`).join('')}${o ? '' : ''}${cap('M-40,560 H1240 V740 H-40Z', MID)}${line('M-40,560 H1240', 6)}`;
  const C3 = (x, y, s, d, op = [0, 0, 0], g = ['', '', '']) => [TAN, L, K].map((c, i) => casket(x + (i - 1) * d, y, s, c, { lc: c === K ? MID : K, open: op[i], g: g[i] })).join('');
  const table = (y, x0 = 230, x1 = 970) => `${rect(x0, y, x1 - x0, 24, L, 5)}${box(`M${x0 + 20},${y + 24} H${x1 - 20} V${y + 110} ${list(10, (i) => `q${-(x1 - x0 - 40) / 40},${i % 2 ? 10 : -10} ${-(x1 - x0 - 40) / 10},0 `)}Z`, PALE, 5)}`;
  const pic = (x, y, s = 1) => `${rect(x - 74 * s, y - 96 * s, 148 * s, 192 * s, TAN, 6)}${rect(x - 60 * s, y - 82 * s, 120 * s, 164 * s, L, 4)}${bust(po, x, y + 42 * s, 1.25 * s, { view: 'q', mood: 'faint', arm: [4, 30], arm2: [10, 30] }).replace(/<!--n:[^>]*-->/g, '')}`;
  const clipPic = (x, y, s) => `<clipPath id="pc${x}"><path d="M${x - 78 * s},${y - 100 * s} h${156 * s} v${200 * s} h${-156 * s}Z"/></clipPath><g clip-path="url(#pc${x})">${pic(x, y, s)}</g>`;
  return [
    // 1 벨몬트로 가는 돛배
    one(0, 'dawn', [0.35, 0.3], () => `${aura(380, 260, 360, 0.95)}${waterV(400, { n: 44 })}${dim(belm(940, 400, 0.62), 0.6)}${ship(400, 520, 1.25)}${S.bird(720, 170, 0.8)}${S.bird(800, 130, 0.6)}`),
    // 2 아버지의 초상과 유언
    one(1, 'late', [0.5, 0.35], () => `${plain('M-40,-20 H1240 V600 H-40Z', TAN)}${rect(450, 40, 300, 330, MID, 8)}${rect(476, 66, 248, 278, PALE, 5)}<clipPath id="fa1"><path d="M476,66 h248 v278 h-248Z"/></clipPath><g clip-path="url(#fa1)">${bust(man('', { fit: 'robe', c: K, collar: 'ruff', hair: 'part', hc: L, beard: 'full', bc: L, old: 1, w: 23 }), 600, 250, 2.4, { view: 'front', mood: 'faint', arm: [20, 80], arm2: [-20, 80] })}</g>${candel(300, 470, 1.2)}${candel(900, 470, 1.2)}${table(470)}${C3(600, 468, 0.7, 170)}${scroll(600, 560, 1.05, -3, 250)}`),
    // 3 테라스의 포샤와 네리사
    one(2, 'day', [0.6, 0.3], () => `${terrace(340)}${cyp(90, 520, 1.3)}${cyp(1120, 520, 1.2)}${dim(ship(930, 350, 0.36), 0.7)}${po(460, 650, 1.6, { n: 1, mood: 'sad', mouth: 'open', arm: [10, 20], arm2: [30, 50] }, -1)}${ne(720, 650, 1.55, { n: 1, mood: 'faint', mouth: 'open', arm: [60, 20], arm2: [40, 40] }, -1)}`),
    // 4 금·은·납 세 상자
    one(4, 'day', [0.5, 0.35], () => `${drape()}${aura(600, 270, 380, 0.8)}${table(430, 130, 1070)}${C3(600, 428, 1.6, 300)}${[300, 600, 900].map((x) => scroll(x, 510, 0.62, 0, 190)).join('')}${line('M250,262 l-14,-22 M300,250 v-28 M350,262 l14,-22', 5)}`),
    // 5 상자 앞의 모로코 왕자
    one(5, 'day', [0.4, 0.35], () => `${drape()}${table(500, 480, 1080)}${C3(780, 498, 1.05, 185)}${mr(310, 650, 1.7, { n: 1, mood: 'smile', mouth: 'open', brow: 'up', arm: [82, 6], arm2: [20, 50] })}`),
    // 6 금 상자 속의 해골
    one(8, 'late', [0.35, 0.4], () => `${plain('M-40,-20 H1240 V740 H-40Z', MID)}${aura(420, 330, 360, 0.75)}${rect(-40, 560, 1280, 200, PALE, 6)}${casket(400, 560, 3, TAN, { open: 1, g: skull(-8, -70, 0.62) })}${scroll(690, 610, 0.9, 6, 170)}${bust(mr, 960, 390, 2.7, { n: 1, mood: 'sad', eyes: 'low', mouth: 'open', hd: 10, arm: [44, 60], arm2: [30, 70] }, -1)}`),
    // 7 쓸쓸히 떠나는 아라곤 왕자
    one(10, 'dusk', [0.65, 0.35], () => `${drape()}${archR(810, 560, 240, 420, L, 8)}${aura(810, 330, 240, 0.6)}${man('', { c: PALE, puff: MID, c2: MID, cloak: MID, hair: 'crop', collar: 'ruff', hat: HT.beret(K, L) })(810, 580, 1.05, { view: 'back', pose: 'walk', hd: 8 })}${table(530, 110, 560)}${casket(330, 528, 1.5, L, { open: 1, g: `${rect(-52, -232, 104, 158, L, 4)}${G(0, -146, `${oval(0, 2, 23, 25, L, 3)}${HT.jest(MID, PALE)}${dot(-7, 0, 2.6)}${dot(8, 0, 2.6)}${line('M-7,11 q7,6 15,0', 2.4)}`, 0.72)}` })}`),
    // 8 밤 물길로 달아나는 제시카
    one(11, 'night', [0.6, 0.35], () => `${palazzo(-30, 430, 260, 380, { c: TAN, lit: 1 })}${palazzo(250, 430, 200, 300, { c: MID, lit: 1 })}${palazzo(900, 430, 330, 390, { c: TAN })}${waterV(430, { c: MID, n: 40 })}${moonT(660, 110, 38)}${gondola(620, 580, 1.15, `${row(-160, -14, 0.8, { arm: [48, 34], hold: G(0, 0, line('M22,-60 L-92,250', 9) + line('M22,-60 L-92,250', 4, TAN)), arm2: [58, 8] })}${lady('', { c: TAN, c2: TAN, hair: 'long', hat: HT.hood(MID) })(10, 0, 0.82, { pose: 'stool', mood: 'worry', look: [-1, 0], arm: [30, 60], arm2: [34, 56] })}${man('', { c: PALE, puff: L, hair: 'part', cloak: K })(110, 0, 0.85, { pose: 'stool', arm: [50, 30] }, -1)}${rect(40, -46, 60, 40, TAN, 4)}${line('M40,-28 H100', 3)}`)}`),
    // 9 외치는 샤일록
    one(12, 'late', [0.45, 0.35], () => `${dim(palazzo(-30, 520, 280, 420) + palazzo(960, 520, 280, 440), 0.5)}${waterV(520, { n: 14 })}${box('M-40,560 H1240 V900 H-40Z', PALE, 5)}${dim(sil(MID, [[140, 1], [250, 0], [980, 0], [1090, 1]].map(([x, i]) => (i ? ba : row)(x, 620, 1.3, { arm: [60, -20] }, x < 600 ? 1 : -1)).join('')), 0.75)}${aura(600, 280, 330, 0.9)}${bust(sh, 600, 400, 3, { n: 1, view: 'front', mood: 'sad', brow: 'sad', eyes: 'dot', mouth: 'open', tear: 1, arm: [66, 18], arm2: [-66, 18] })}`),
    // 10 부서진 배의 소식
    one(14, 'winter', [0.6, 0.3], () => `${gloom(0.12)}${S.seaStorm(330, { c: MID, n: 1 })}${ship(620, 420, 1.05, { sail: 'torn', r: 15 })}${S.seaStorm(430, { c: TAN, n: 1 })}${S.seaStorm(540, { c: MID, n: 1 })}${drizzle(46, { o: 0.7, sl: -20 })}${G(520, 620, rect(-70, -8, 140, 16, TAN, 4), 1, 1, -10)}${G(780, 640, S.jar(0, 0, 0.01) + box('M-30,-34 H30 L36,0 L30,34 H-30 L-36,0Z', TAN, 5) + line('M-32,-14 H32 M-32,14 H32', 4), 1, 1, 24)}`),
    // 11 바사니오가 온 날
    one(15, 'day', [0.5, 0.3], () => `${terrace(320)}${dim(ship(930, 340, 0.5, { sail: 'furl' }), 0.8)}${cyp(80, 520, 1.3)}${S.vine(1160, 520, 300, 34)}${po(480, 650, 1.6, { n: 1, view: 'side', mood: 'smile', brow: 'sad', mouth: 'open', arm: [54, 10], arm2: [40, 30] })}${ba(780, 655, 1.6, { n: 1, view: 'side', mood: 'worry', mouth: 'open', arm: [14, 24], arm2: [40, 50] }, -1)}`),
    // 12 납 상자 앞에서
    one(18, 'late', [0.6, 0.4], () => `${drape()}${gloom(0.12)}${aura(860, 380, 300, 0.85)}${table(520, 380, 1090)}${C3(740, 518, 1.15, 205)}${bust(ba, 220, 460, 2.6, { n: 1, view: 'q', mood: 'calm', mouth: 'open', look: [1, 0.8], arm: [24, 38], arm2: [30, 84] })}`),
    // 13 초상화와 반지
    one(21, 'day', [0.5, 0.35], () => `${drape()}${aura(600, 280, 380, 0.7)}${table(540, 420, 780)}${casket(600, 538, 1.1, K, { lc: MID, open: 1 })}${clipPic(600, 330, 1.05)}${po(270, 660, 1.65, { n: 1, view: 'side', mood: 'smile', mouth: 'open', arm: [84, 6], hold: ring(18, -14, 0.6), arm2: [30, 60] })}${ba(930, 665, 1.65, { n: 1, view: 'side', mood: 'smile', mouth: 'open', arm: [70, 10], arm2: [16, 24] }, -1)}`),
    // 14 하얗게 질린 얼굴
    one(24, 'dusk', [0.4, 0.4], () => `${terrace(300)}${bust(ba, 420, 430, 2.9, { n: 1, view: 'q', mood: 'wow', eyes: 'dot', brow: 'sad', mouth: 'open', hat: '', arm: [44, 44], arm2: [50, 50], hold2: letter(12, -34, 0.6, 4, 1) })}${po(920, 690, 1.65, { n: 1, mood: 'worry', mouth: 'open', arm: [70, -14], arm2: [20, 50] }, -1)}`),
    // 15 포샤의 계획
    one(27, 'late', [0.4, 0.4], () => `${plain('M-40,-20 H1240 V570 H-40Z', TAN)}${archR(1000, 460, 200, 370, L, 7)}${dim(ship(1000, 330, 0.3, {}, -1), 0.8)}${cap('M-40,570 H1240 V740 H-40Z', MID)}${line('M-40,570 H1240', 6)}${aura(330, 330, 330, 0.85)}${ne(300, 650, 1.65, { mood: 'wow', eyes: 'dot', brow: 'up', arm: [10, 0], arm2: [30, 50] })}${po(480, 650, 1.65, { view: 'side', mood: 'smile', lean: 10, arm: [50, -14], arm2: [20, 60] }, -1)}${table(520, 700, 1080)}${[[790, 508, PALE], [796, 484, K], [786, 460, TAN]].map(([x, y, c]) => rect(x - 60, y - 12, 120, 24, c, 4.4)).join('')}${G(960, 512, `${box('M-90,6 C-70,-30 60,-34 92,6Z', K, 5)}${line('M-50,-8 q30,-14 60,-2', 3, TAN)}`)}${G(990, 512, HT.beret(PALE, 0).replace(new RegExp(PALE, 'g'), MID), 1.5, 1, -6)}`),
  ];
};
