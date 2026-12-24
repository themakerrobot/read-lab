// 소년의 비애 4화. ko·en: 단계마다 시작하는 본문 줄 번호. 1910년대 시골 양반 마을. 인물은 1~3화와 같은 코드, 이태 뒤의 문호는 munS(검은 양복), 문해는 haeS(콧수염)
import teen from './kit-teen.js';
export default (k) => {
  const T = teen(k), { K, L, RED, A, G, SC, TAN, MID, PALE, line, box, cap, rect, dot, oval, list, dim, doll, bust, cam, ridge, choga, aura, shade, gloom, sil, bowl, bill, coin } = T;
  // 문호 — 열여덟, 부드럽게 헝클어진 머리, 둥근 눈썹, 검은 두루마기에 학생모(집에서는 munI 흰 저고리에 검은 조끼)
  const mun = doll('문호', { top: 'turu', c: K, c2: L, hair: 'shag', hat: 'cap', w: 22, ch: 27, jaw: 0.35, foot: K });
  const munI = doll('문호', { top: 'vest', c: L, cv: K, c2: L, hair: 'shag', w: 22, ch: 27, jaw: 0.35, foot: K });
  // 문해 — 스무 날 아래 사촌, 단정한 가르마, 곧은 눈썹, 갸름한 얼굴, 흰 저고리에 옅은 조끼
  const hae = doll('문해', { top: 'vest', c: L, cv: TAN, c2: L, hair: 'part', w: 21, ch: 29, jaw: 0.55, foot: K });
  // 난수 — 댕기머리에 붉은 댕기, 흰 저고리에 붉은 고름, 밤색 치마 / 지수 — 둥근 얼굴, 옅은 저고리, 검은 치마, 짙은 댕기
  const nan = doll('난수', { fem: 1, c: L, c2: MID, tie2: RED, w: 21, ch: 25, leg: 55, tor: 84 });
  const ji = doll('지수', { fem: 1, c: PALE, c2: K, tie: MID, w: 23.5, ch: 23, leg: 55, tor: 84 });
  // 어린 누이들(0 연수)과 나이 든 누이들
  const small = (i) => doll('', { kid: 1, fem: 1, hair: ['braid', 'bob', 'braid'][i % 3], c: [TAN, L, PALE][i % 3], c2: [K, MID, TAN][i % 3], tie: [MID, K, K][i % 3], leg: 34 + (i % 2) * 5, w: 21 + (i % 2) * 2 });
  const big = (i) => doll('', { fem: 1, c: [PALE, L][i % 2], c2: [TAN, K][i % 2], tie: [K, MID][i % 2], w: 21 + (i % 2), leg: 60 });
  const eom = doll('어머니', { fem: 1, hair: 'jjok', c: L, c2: TAN, old: 1 });
  const suk = doll('숙모', { fem: 1, hair: 'jjok', c: PALE, c2: MID, w: 23 });
  const JG = box('M-25,-14 L-23,-42 L-8,-46 L-4,-62 H20 L25,-14 Q0,-26 -25,-14Z', K, 3) + line('M-20,-36 L18,-40', 2.6, TAN); // 탕건
  const abu = doll('아버지', { top: 'turu', c: L, c2: L, hair: 'crop', hat: JG, beard: 'tash goat', old: 1, w: 23 });
  const gye = doll('계부', { top: 'turu', c: TAN, c2: L, hair: 'crop', hat: 'gat', beard: 'goat', brow2: 1, w: 24, jaw: 0.8 });
  // 기와집
  const giwa = (x, y, s = 1, { w = 200, lit = 0, open = 0 } = {}) => G(x, y, `${rect(-w - 30, -22, 2 * w + 60, 24, PALE, 5)}${rect(-w, -128, 2 * w, 108, L, 5)}${list(4, (i) => { const a = -w + (i * w) / 2; return i === 1 && open ? rect(a + 8, -112, w / 2 - 16, 90, K, 4) : `${rect(a + 14, -106, w / 2 - 28, 78, lit ? L : PALE, 4)}${line(`M${a + w / 4},-106 v78 M${a + 14},-80 h${w / 2 - 28} M${a + 14},-54 h${w / 2 - 28}`, 2.6, MID)}`; })}${line(list(5, (i) => `M${-w + (i * w) / 2},-128 V-20 `), 9)}${T.roof(w + 60, -124, 74, w * 0.72, 20)}`, s);
  const yard = (y = 500, c = PALE) => box(`M-40,${y} H1240 V900 H-40Z`, c, 5);
  const daemun = (x, y, s = 1, g = '') => G(x, y, `${rect(-90, -200, 180, 200, L, 5)}${g}${box('M-90,-200 L-60,-186 V6 L-90,0Z M90,-200 L60,-186 V6 L90,0Z', MID, 5)}${line('M-98,4 V-206 M98,4 V-206', 16)}${T.roof(160, -204, 62, 100, 18)}`, s);
  const wall = (x0, x1, y, h = 120) => T.wallT(x0, x1, y, h);
  const inn = (y = 480, dk = 0, lit = 0) => `${dk ? gloom(dk) : shade('M-40,-20 H1240 V900 H-40Z', 0.16, 0, MID)}${T.hanji(900, 110, 200, y - 150, { c: lit ? L : PALE })}${T.matT(y, dk ? MID : TAN)}`;
  const bk = (x, y, s = 1, c = PALE, r = 0) => G(x, y, `${rect(-40, -56, 80, 112, c, 5)}${line('M-28,-56 V56 M-40,-38 h12 M-40,-14 h12 M-40,14 h12 M-40,38 h12', 3)}${rect(4, -44, 22, 66, L, 3)}`, s, 1, r);
  const openB = (s = 0.4) => G(6, -6, `${box('M0,0 C-20,-10 -44,-8 -62,-2 V-60 C-44,-68 -20,-66 0,-56 C20,-66 44,-68 62,-60 V-2 C44,-8 20,-10 0,0Z', L, 5)}${line('M0,-56 V0 M-46,-50 v36 M-32,-52 v36 M-18,-50 v36 M18,-50 v36 M32,-52 v36 M46,-50 v36', 3)}`, s);
  const willow = (x, y, s = 1, f = 1) => G(x, y, `${line('M0,0 C-18,-90 20,-150 -6,-260 M-2,-190 C40,-230 70,-250 96,-300 M0,-220 C-40,-260 -60,-280 -90,-300', 26)}${T.fluff([[-90, -320, 56], [-20, -360, 70], [70, -340, 64], [130, -300, 44]], MID)}${list(13, (i) => { const u = -146 + i * 26, y0 = -300 + Math.abs(i - 6) * 5, h = 150 + ((i * 37) % 60); return line(`M${u},${y0} q${i % 2 ? 12 : -10},${h / 2} 0,${h}`, 4.4, K) + line(list(8, (j) => `M${(u + (i % 2 ? 6 : -5) * Math.sin((j / 8) * 3.1)).toFixed(1)},${(y0 + 14 + (j * h) / 8.4).toFixed(1)} l${j % 2 ? -9 : 9},11 `), 5, MID); })}`, s, f);
  const mun15 = munI.with({ leg: 54, tor: 82, bw: 21, w: 21, ch: 24 }); // 열다섯 살의 문호
  const gomo = doll('고모', { fem: 1, c: TAN, c2: L, tie: K, w: 20, ch: 27, leg: 58 }); // 책을 좋아하던 고모
  const hal = doll('조모', { fem: 1, hair: 'jjok', hc: L, old: 1, c: L, c2: MID });
  const openB2 = (x, y, s) => G(x, y, `${box('M0,0 C-40,-16 -110,-14 -150,-2 L-120,-40 C-90,-50 -30,-48 0,-34 C30,-48 90,-50 120,-40 L150,-2 C110,-14 40,-16 0,0Z', L, 5)}${line('M0,-34 V0 M-100,-34 L-122,-10 M-74,-38 L-90,-13 M-46,-38 L-56,-13 M46,-38 L56,-13 M74,-38 L90,-13 M100,-34 L122,-10', 3)}`, s);
  const leaf = (x, y, r, c = TAN) => G(x, y, box('M0,0 C-12,-10 -12,-26 0,-38 C12,-26 12,-10 0,0Z', c, 3) + line('M0,8 V-28', 2.4), 1, 1, r);
  const persim = (x, y, s) => G(x, y, `${line('M0,0 C-10,-90 20,-150 0,-250 M4,-130 C50,-170 80,-180 110,-220 M-2,-170 C-40,-200 -70,-210 -100,-250', 20)}${line('M110,-220 l30,-30 M110,-220 l36,8 M-100,-250 l-30,-10 M-100,-250 l-6,-36 M0,-250 l20,-44 M0,-250 l-20,-34 M60,-176 l10,-40', 8)}${[[140, -240], [146, -200], [-130, -250], [-108, -276], [22, -284], [-22, -274], [70, -206]].map(([a, b]) => dot(a, b, 13, TAN, 4)).join('')}`, s);
  const hye = doll('혜수', { fem: 1, hair: 'jjok', c: L, c2: K, w: 22, leg: 60 }); // 시집간 누이 혜수
  const hs = doll('혜수의 신랑', { top: 'turu', c: PALE, c2: L, hair: 'part', w: 20, ch: 28, jaw: 0.3, foot: K }); // 곱상한 얼굴, 옅은 두루마기
  const SAMO = `${box('M-27,-10 C-30,-34 -20,-40 -16,-40 L-13,-60 H13 L16,-40 C20,-40 30,-34 27,-10 Q0,-20 -27,-10Z', K, 3)}${box('M-26,-22 Q-58,-34 -62,-20 Q-58,-8 -26,-14Z M26,-22 Q58,-34 62,-20 Q58,-8 26,-14Z', K, 3)}`;
  const gr = doll('신랑', { top: 'turu', c: MID, c2: L, hair: 'crop', hat: SAMO, w: 23, foot: K }); // 신랑은 사모관대 뒷모습으로만
  const tent = (y = 150) => `${line(`M60,${y + 30} V640 M1140,${y + 30} V640`, 12)}${box(`M-40,${y - 60} H1240 V${y + 10} Q1090,${y + 70} 940,${y + 20} Q770,${y + 76} 600,${y + 24} Q430,${y + 76} 260,${y + 20} Q110,${y + 70} -40,${y + 10}Z`, L, 5)}${line(`M260,${y - 58} V${y + 18} M600,${y - 58} V${y + 22} M940,${y - 58} V${y + 18}`, 3, MID)}`;
  const quilt = (x, y, s, g = '') => G(x, y, `${g}${box('M-190,0 C-200,-60 -150,-96 -80,-92 C0,-112 120,-84 190,-60 C214,-40 210,-8 200,0Z', PALE, 5)}${line('M-150,-20 C-90,-44 60,-50 170,-26 M-110,-60 C-60,-74 40,-76 110,-60', 3, MID)}`, s);
  const womenG = (n, x0, x1, y, s, o = {}) => list(n, (i) => [suk, big(0), hye, small(0), big(1), eom][i % 6].with({ fem: 1 })(x0 + ((x1 - x0) * i) / (n - 1), y + (i % 2) * 14, s, { pose: 'sit', mood: ['laugh', 'smile', 'talk'][i % 3], ...o }, i % 2 ? -1 : 1));
  const munS = doll('문호', { top: 'suit', c: K, c2: K, bottom: 'slim', hair: 'shag', w: 22, ch: 27, jaw: 0.35, foot: K }); // 이태 뒤: 검은 양복
  const haeS = hae.with({ beard: 'tash' }); // 이태 뒤: 코 아래 수염
  const nanB = nan.with({ hair: 'jjok', c: PALE, c2: RED, tie2: K }); // 혼례 이튿날: 비단옷에 쪽머리
  const baby = (c) => doll('', { kid: 1, top: 'vest', cv: c, hair: 'crop', c, c2: L, leg: 20, tor: 40, bw: 16, al: 20, hs: 0.95 });
  const oriole = (x, y, s, f = 1) => G(x, y, `${line('M-6,0 V14 M6,0 V14', 4)}${box('M-60,14 L-18,-22 L-12,-4Z', K, 3)}${box('M-30,-8 C-20,-36 10,-46 24,-34 C44,-38 52,-22 42,-12 C34,8 -10,14 -30,-8Z', PALE, 4)}${box('M-24,-10 C-14,-26 6,-24 14,-12 C2,-2 -14,0 -24,-10Z', K, 3)}${line('M18,-28 L46,-24', 6)}${dot(34, -26, 2.4, L)}${box('M46,-26 L62,-20 L46,-16Z', TAN, 3)}`, s, f);
  return [
    // 1 달래는 혜수, 속으로 대꾸하는 난수
    SC([0], [0], 'dusk', [0.55, 0.35], () => `${inn(500)}${bust(nan, 700, 460, 3.9, { view: 'q', mood: 'sad', eyes: 'low', mouth: 'flat', tear: 1, hd: 10, arm: [16, 70] })}${hye(290, 660, 1.6, { view: 'q', mood: 'calm', mouth: 'open', arm: [62, 10] })}`),
    // 2 두 신랑을 견주어 보는 사람들
    SC([6], [1], 'day', [0.5, 0.35], () => `${dim(giwa(600, 420, 1.7), 0.5)}${yard(430)}${tent(100)}${hs(470, 600, 1.4, { view: 'front', mood: 'smile' })}${gr(720, 610, 1.4, { view: 'back' })}${sil(MID, `${G(110, 760, big(0).at({ view: 'back', hd: 8 }).g, 1.5)}${G(270, 780, suk.at({ view: 'back', hd: 10 }).g, 1.5)}${G(950, 780, doll('', { hat: 'gat', top: 'turu' }).at({ view: 'back', hd: -8 }).g, 1.4)}${G(1090, 770, eom.at({ view: 'back', hd: -8 }).g, 1.5)}`)}`),
    // 3 이 밤차로 도망하자
    SC([9], [2], 'night', [0.4, 0.4], () => `${gloom(0.25)}${giwa(990, 480, 1.1, { lit: 1 })}${box('M-40,480 H1240 V900 H-40Z', MID, 5)}${T.moonT(180, 130, 38)}${munI(400, 650, 1.7, { view: 'q', mood: 'worry', mouth: 'open', lean: 6, arm: [66, 10], hold: bill(10, -6, 0.62, -8), holdF: 1 })}${nan(690, 655, 1.6, { view: 'q', mood: 'wow', arm: [18, 40], arm2: [24, 46] }, -1)}`),
    // 4 서울로 도망! 못할 일
    SC([16], [4], 'late', [0.6, 0.35], () => `${bust(nan, 290, 470, 3.6, { view: 'q', mood: 'worry', eyes: 'low', hd: -6, arm: [20, 10] })}${T.think(820, 250, 190, `<clipPath id="tr"><ellipse rx="332" ry="182"/></clipPath><g clip-path="url(#tr)">${rect(-340, -200, 680, 400, MID, 0)}${box('M-340,70 H340 V200 H-340Z', K, 0)}${line('M-340,96 H340 M-340,112 H340', 5, TAN)}${rect(-250, -30, 180, 96, K, 3)}${rect(-60, -30, 180, 96, K, 3)}${[-232, -188, -144, -42, 2, 46].map((a) => rect(a, -12, 32, 34, L, 2)).join('')}${box('M130,66 V-16 H168 V10 H262 V66Z', K, 3)}${box('M226,10 L220,-34 H250 L244,10Z', K, 3)}${[-220, -100, -30, 90, 160, 200, 240].map((a) => dot(a, 76, 14, K, 3) + dot(a, 76, 5, TAN)).join('')}${T.fluff([[200, -70, 26], [150, -96, 34], [80, -112, 40], [0, -124, 42]], PALE)}${aura(290, 40, 90, 0.9)}</g>`, [470, 330], 340)}`),
    // 5 팔을 끌어도
    SC([22], [5], 'night', [0.5, 0.4], () => `${gloom(0.25)}${dim(wall(-40, 1240, 480, 160), 0.8)}${box('M-40,490 H1240 V900 H-40Z', MID, 5)}${munI(760, 640, 1.65, { view: 'side', mood: 'angry', mouth: 'open', brow: 'sad', lean: 14, arm: [-74, 24], arm2: [40, 50] })}${nan(520, 650, 1.55, { view: 'q', mood: 'cry', lean: -8, hd: 10, arm: [72, 4], arm2: [8, 60] })}`),
    // 6 꾸짖고 돌아선 그림자
    SC([28], [6], 'late', [0.4, 0.5], () => `${gloom(0.3)}${P0('M700,70 h230 v420 h-230Z')}${line('M700,70 h230 v420 h-230Z', 8)}${dim(cap('M700,490 H930 L700,720 H200Z', L), 0.5)}${sil(K, munI(815, 488, 1.2, { view: 'back', hd: 12 }))}${line('M-40,490 H700 M930,490 H1240', 5)}${nan(400, 650, 1.55, { pose: 'sit', mood: 'cry', hd: 20, arm: [20, -28], arm2: [24, -18] })}`),
    // 7 외따른 방에 혼자 누움
    SC([33], [], 'late', [0.65, 0.45], () => `${gloom(0.3)}${T.matT(480, MID)}${P0('M760,60 h200 v422 h-200Z')}${line('M760,60 h200 v422 h-200Z', 8)}${hs(860, 480, 1.15, { view: 'q', mood: 'smile', arm: [44, 40] }, -1)}${rect(130, 556, 90, 40, PALE, 5)}${G(560, 610, `<g transform="rotate(-90)">${munI.at({ view: 'back' }).g}</g>`, 1.35)}`),
    // 8 신랑 이야기로 웃는 두 사람
    SC([41], [7], 'night', [0.5, 0.5], () => `${inn(480, 0.25)}${T.deung(610, 620, 1.25)}${hs(850, 650, 1.6, { pose: 'sit', view: 'q', mood: 'laugh', arm: [40, 60], arm2: [30, -20] }, -1)}${line('M800,628 q10,-10 22,0 M778,640 q8,-8 18,0', 5, MID)}${munI(370, 650, 1.6, { pose: 'sit', view: 'q', mood: 'laugh', brow: 'sad' })}${oval(610, 210, 215, 125, L, 5)}${dot(730, 356, 13, L, 5)}${dot(780, 392, 8, L, 5)}${G(600, 200, `<g transform="rotate(28)">${rect(-90, -8, 180, 14, MID, 4.6)}${line('M-66,6 V46 M66,6 V46', 9)}</g>${bowl(-110, 40, 0.9)}${G(120, 20, bowl(0, 0, 0.9), 1, 1, 70)}${line('M-60,-40 q-14,-20 -34,-20 M70,-40 q10,-22 34,-26', 5)}`, 0.95)}`),
    // 9 아직 맹자를 읽는 남편과 혜수
    SC([51], [], 'day', [0.5, 0.35], () => `${inn(480)}${T.desk(620, 570, 330, 90, TAN)}${openB2(780, 566, 0.8)}${hs(980, 650, 1.5, { pose: 'sit', view: 'q', mood: 'talk', eyes: 'low', hd: 10 }, -1)}${hye(330, 650, 1.75, { view: 'q', mood: 'faint', brow: 'up', look: [1, 0.2], arm: [22, 44], hold: openB(0.5) })}`),
    // 10 비단옷에 쪽찐 난수
    SC([56], [9], 'day', [0.5, 0.35], () => `${T.matT(470, TAN)}${rect(330, 60, 540, 412, L, 7)}${G(600, 470, `${rect(-140, -150, 280, 150, MID, 5)}${line('M0,-150 V0 M-140,-76 H140', 4)}${list(3, (i) => rect(-120, -176 - i * 26, 240, 26, [PALE, TAN, L][i], 4))}`)}${nanB(600, 650, 1.75, { pose: 'sit', view: 'front', arm: [16, 66], arm2: [-16, 66], mood: 'sad', eyes: 'low', mouth: 'flat', hd: 6 })}${sil(K, G(180, 780, munI.at({ view: 'back' }).g, 1.9))}`),
    // 11 형언할 수 없는 슬픔
    SC([60], [10], 'dusk', [0.6, 0.35], () => `${shade('M-40,-20 H1240 V900 H-40Z', 0.35, 0, MID)}${bust(munI, 420, 440, 4.1, { view: 'q', mood: 'sad', tear: 1, brow: 'mad', arm: [16, 74] })}${G(970, 420, `${line('M-150,0 H150', 24)}${line('M-146,0 H146', 13, L)}${dot(-158, 0, 22, PALE, 6)}`, 1, 1, -14)}${line('M830,540 C880,500 930,600 1000,550 S1090,520 1120,560', 34)}${line('M830,540 C880,500 930,600 1000,550 S1090,520 1120,560', 24, RED)}`),
    // 12 웃음이 그친 방
    SC([62], [], 'day', [0.5, 0.35], () => `${inn(470)}${nanB(900, 600, 1.35, { pose: 'sit', view: 'back', arm: [28, 66], arm2: [-28, 66] })}${[big(0), hye, suk].map((d, i) => d(660 + [0, 110, 400][i], 640 - [0, 60, 0][i], 1.35, { pose: 'sit', mood: 'worry', look: [-1, 0] }, -1)).join('')}${munI(290, 645, 1.65, { view: 'q', mood: 'glare', brow: 'sad' })}${ji(450, 650, 1.55, { view: 'q', mood: 'worry', mouth: 'open', arm: [58, 20], arm2: [54, 36] }, -1)}`),
    // 13 난수를 둘러싼 무리의 그림자
    SC([68], [11], 'late', [0.5, 0.5], () => `${gloom(0.35)}${aura(600, 470, 260, 0.75)}${nanB(600, 640, 1.3, { pose: 'sit', view: 'front', arm: [16, 66], arm2: [-16, 66], mood: 'shut', brow: 'sad', hd: 8 })}${[[110, 1.9, 1], [330, 1.6, 1], [880, 1.6, -1], [1100, 1.9, -1]].map(([x, s, f], i) => sil(K, G(x, 780, doll('', { top: 'turu', hat: i % 2 ? '' : 'gat', hair: i % 2 ? 'jjok' : 'crop', fem: i % 2 }).at({ view: 'side', lean: 10, arm: [66 + i * 3, 4], arm2: [4, 8] }).g, s, f))).join('')}`),
    // 14 지수의 눈
    SC([74], [13], 'day', [0.6, 0.35], () => `${inn(520)}${bust(ji, 760, 460, 4, { view: 'q', mood: 'faint', eyes: 'dot', brow: 'sad', look: [-1, -0.3], arm: [74, 30], arm2: [66, 48] }, -1)}${munI(250, 700, 1.8, { view: 'q', mood: 'faint', brow: 'sad', look: [1, 0.2] })}`),
    // 15 신랑방에서 고개를 돌린 문호
    SC([82], [14], 'day', [0.45, 0.35], () => `${inn(470)}${[[560, 0], [1090, 1]].map(([a, i]) => doll('', { top: 'vest', cv: i ? MID : TAN, hair: 'crop', leg: 56, tor: 86 })(a, 560, 1.15, { pose: 'sit', mood: 'smile' }, i ? -1 : 1)).join('')}${hs(960, 600, 1.4, { pose: 'sit', view: 'q', mood: 'talk', arm: [46, 30] }, -1)}${bust(munI, 270, 440, 3.3, { view: 'q', mood: 'shut', brow: 'mad', mouth: 'sad', hd: 8, arm: [16, 74] }, -1)}${G(760, 720, gr.at({ pose: 'sit', view: 'back', arm: [32, 68], arm2: [-32, 68] }).g, 1.75)}`),
    // 16 동경으로 가는 배
    SC([104], [15], 'dawn', [0.65, 0.35], () => `${aura(800, 330, 300, 0.7)}${box('M-40,400 H1240 V900 H-40Z', TAN, 5)}${line(list(16, (i) => `M${(i * 173) % 1150},${430 + ((i * 53) % 220)} q20,-9 40,0 t40,0 `), 4, L)}${G(790, 470, `${box('M-230,-50 H250 L210,20 H-200Z', K, 5)}${rect(-130, -100, 230, 50, L, 5)}${list(5, (i) => dot(-104 + i * 44, -76, 8, MID, 3))}${rect(-20, -170, 46, 70, MID, 5)}${rect(-20, -154, 46, 14, L, 3)}${line('M-160,-50 V-190 M170,-50 V-170', 7)}`)}${T.fluff([[820, 270, 26], [880, 240, 36], [960, 220, 44]], PALE)}${box('M-40,560 H420 V900 H-40Z', MID, 5)}${mun(260, 640, 1.5, { view: 'back', hold2: '' })}${G(350, 640, `${rect(-46, -62, 92, 60, TAN, 5)}${line('M-16,-62 v-14 h32 v14 M-46,-34 H46', 5)}`)}`),
    // 17 아무도 나와 있지 않은 앞고개
    SC([105], [16], 'day', [0.35, 0.35], () => `${ridge(280, MID, 0.35)}${box('M-40,400 C260,330 500,470 760,520 C940,550 1100,480 1240,470 V900 H-40Z', PALE, 5)}${box('M560,900 C640,700 900,640 880,560 C860,530 800,525 790,520 C860,510 960,540 950,590 C930,680 840,760 800,900Z', L, 4)}${willow(230, 470, 1)}${munS(720, 660, 1.25, { view: 'back' })}${giwa(1060, 480, 0.6)}${[0, 1].map((i) => big(i)(852 + i * 58, 580, 0.68, { view: 'q', mood: 'smile', arm: [58, 24] }, -1)).join('')}`),
    // 18 이전처럼 둘러앉았으나
    SC([108], [18], 'day', [0.5, 0.35], () => `${inn(450)}${eom(860, 540, 1.3, { pose: 'sit', mood: 'smile', arm: [48, 30] }, -1)}${munS(600, 560, 1.4, { pose: 'sit', view: 'front', arm: [16, 66], arm2: [-16, 66], mood: 'sad', eyes: 'low', mouth: 'flat' })}${haeS(360, 560, 1.35, { pose: 'sit', mood: 'calm' })}${big(0)(220, 660, 1.35, { pose: 'sit', mood: 'smile' })}${big(1)(980, 660, 1.35, { pose: 'sit', mood: 'smile' }, -1)}${ji(1100, 600, 1.3, { pose: 'sit', mood: 'calm' }, -1)}${T.soban(600, 680, 1.35, `${oval(-34, -60, 52, 12, L, 4)}${list(4, (i) => rect(-74 + i * 21, -78, 18, 14, i % 2 ? TAN : PALE, 3))}${oval(48, -60, 42, 11, L, 4)}${box('M18,-62 C12,-94 40,-104 62,-94 C82,-90 86,-72 78,-62Z', TAN, 4)}${line('M74,-82 l16,-12', 7)}`)}`),
    // 19 우리 턱에도 수염이 났구나
    SC([114], [20], 'day', [0.5, 0.35], () => `${shade('M-40,-20 H1240 V900 H-40Z', 0.14, 0, MID)}${bust(munS, 330, 450, 3.7, { view: 'q', mood: 'laugh', eyes: 'dot', arm: [30, -14], front: '' })}${line('M352,402 q-4,22 4,48', 5)}${bust(haeS, 870, 450, 3.7, { view: 'q', mood: 'smile', arm: [34, -26] }, -1)}`),
    // 20 벌써 세 살이 된 두 아이
    SC([124], [21], 'day', [0.5, 0.35], () => `${inn(480)}${eom(860, 650, 1.6, { pose: 'sit', mood: 'smile', arm: [50, 40], arm2: [44, 50] }, -1)}${baby(L)(715, 635, 1.5, { view: 'q', pose: 'kneel', lean: 16, mood: 'cry', arm: [62, 6] })}${baby(TAN)(540, 630, 1.5, { view: 'front', pose: 'sit', mood: 'cry', arm: [34, -14], arm2: [-34, -14] })}${oval(540, 648, 66, 25, PALE, 4)}${oval(700, 650, 60, 23, PALE, 4)}${munS(260, 650, 1.6, { pose: 'sit', mood: 'calm', brow: 'up', look: [1, 0.6] })}`),
    // 21 소년의 천국은 지나갔네
    SC([131], [23], 'dusk', [0.4, 0.35], () => `${T.matT(560, TAN)}${T.hanji(60, 90, 220, 380, { c: L })}${bust(munS, 560, 440, 4, { view: 'q', mood: 'smile', brow: 'sad', tear: 1, arm: [16, 74] })}${eom(1000, 660, 1.45, { pose: 'sit', mood: 'faint', brow: 'sad' }, -1)}`),
    // 22 버드나무의 꾀꼬리
    SC([138], [25], 'day', [0.45, 0.35], () => `${dim(giwa(960, 520, 1.1, { open: 1 }), 0.6)}${yard(530)}${willow(330, 640, 1.75)}${line('M345,400 C470,390 600,330 800,300 M640,322 C700,330 740,350 790,350', 15)}${oriole(715, 294, 1.7)}`),
  ];
  function P0(d) { return cap(d, L); }
};
