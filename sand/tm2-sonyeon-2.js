// 소년의 비애 2화. ko·en: 단계마다 시작하는 본문 줄 번호. 1910년대 시골 양반 마을. 인물은 1화와 같은 코드, 열다섯 살 때는 mun15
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
  return [
    // 1 이런 것을 쓰면 사람을 버린다
    SC([0], [0], 'day', [0.5, 0.35], () => `${inn(470)}${T.shelf(80, 110, 260, 3, 100, 1)}${abu(420, 650, 1.6, { pose: 'sit', view: 'q', mood: 'glare', arm: [50, 8], hold: bk(16, -10, 0.62, PALE, 8), holdF: 1 })}${mun15(840, 650, 1.5, { pose: 'kneel', view: 'q', mood: 'sad', eyes: 'low', hd: 16 }, -1)}`),
    // 2 과거가 있었더라면 하는 아쉬움
    SC([3], [2], 'day', [0.55, 0.35], () => `${sil(MID, abu(170, 660, 1.4, { view: 'back' }))}${T.think(690, 290, 240, `${giwa(0, 60, 1.05)}${[[-120, 0], [120, 1]].map(([a, i]) => G(a, 200, (i ? hae : munI).with({ top: 'turu', c: K, hat: `${box('M-26,-20 C-28,-50 -14,-56 0,-56 C14,-56 28,-50 26,-20Z', K, 3)}${line('M10,-56 C40,-110 10,-130 -30,-120', 5)}${[[14, -70], [24, -92], [12, -114], [-12, -122]].map(([p, q]) => dot(p, q, 6.5, L, 3)).join('')}` }).at({ view: 'front', mood: 'smile' }).g, 0.98)).join('')}`, [240, 340], 430)}`),
    // 3 무릎을 치며 시를 좋아하는 난수
    SC([5], [3], 'day', [0.5, 0.35], () => `${yard(520)}${T.ginger(1090, 580, 1.4, -1)}${dim(giwa(150, 470, 0.9), 0.7)}${munI(370, 650, 1.55, { pose: 'sit', view: 'q', mood: 'talk', arm: [46, 14], hold: openB(0.62), hd: 6 })}${nan(760, 650, 1.55, { pose: 'sit', view: 'q', mood: 'laugh', arm: [34, 62], arm2: [40, 24] }, -1)}`),
    // 4 새 노래와 시를 지어 돌아오는 길
    SC([7], [5], 'dusk', [0.35, 0.35], () => `${aura(420, 280, 400, 0.75)}${ridge(370, MID, 0.4)}${box('M-40,460 C300,420 800,500 1240,430 V900 H-40Z', PALE, 5)}${willow(130, 570, 1.2)}${mun(500, 620, 1.4, { view: 'q', pose: 'walk', mood: 'smile', arm: [46, 10], hold: rect(-10, -44, 56, 72, L, 4) + T.scrib(-2, -28, 40, 3, 16, K, 3) })}${daemun(1010, 520, 0.85)}${nan(900, 600, 1, { view: 'q', mood: 'smile', arm: [30, 40] }, -1)}`),
    // 5 눈물 고인 지수
    SC([9], [6], 'day', [0.55, 0.35], () => `${inn(520)}${bust(ji, 720, 450, 3.9, { view: 'q', mood: 'sad', eyes: 'low', tear: 1, flush: 1, hd: 8, look: [-1, 0], arm: [16, 70] }, -1)}${munI(230, 700, 1.6, { view: 'q', mood: 'calm', brow: 'up', look: [1, 0], arm: [36, 30] })}`),
    // 6 머리를 쓸어 줌
    SC([19], [], 'day', [0.5, 0.35], () => `${yard(500)}${giwa(860, 480, 1.05)}${munI(470, 650, 1.6, { view: 'q', mood: 'faint', brow: 'sad', lean: 8, arm: [66, -14], look: [1, 0.5] })}${ji(650, 655, 1.4, { view: 'q', mood: 'sad', eyes: 'low', hd: 12, arm: [18, 50] }, -1)}`),
    // 7 말 적은 지수와 문해
    SC([24], [7], 'day', [0.6, 0.35], () => `${inn(480)}${T.shelf(70, 90, 300, 3, 110, 3)}${T.desk(430, 560, 420, 100, TAN)}${openB2(560, 556, 0.8)}${openB2(740, 556, 0.6)}${hae(400, 650, 1.5, { pose: 'sit', mood: 'calm', eyes: 'low', hd: 12, arm: [46, 34] })}${ji(890, 650, 1.45, { pose: 'sit', mood: 'faint', eyes: 'low', hd: 12, arm: [46, 34] }, -1)}`),
    // 8 시인 둘, 도덕가 둘
    SC([27], [8], 'day', [0.5, 0.35], () => `${ridge(300, MID, 0.3)}${yard(460)}${munI(240, 640, 1.5, { view: 'q', mood: 'laugh', arm: [54, -20] })}${nan(410, 645, 1.45, { view: 'q', mood: 'smile' })}${ji(780, 645, 1.4, { view: 'q', mood: 'calm', brow: 'up' }, -1)}${hae(950, 640, 1.5, { view: 'q', mood: 'faint', arm: [14, 40], arm2: [22, 44] }, -1)}${T.ginger(1140, 540, 0.9, -1)}`),
    // 9 도덕가가 되자는 말에 모두 웃음
    SC([32], [9], 'day', [0.5, 0.35], () => `${yard(560)}${dim(giwa(180, 520, 1), 0.5)}${bust(ji, 470, 530, 3.3, { view: 'q', mood: 'smile', eyes: 'arc', arm: [16, 70] })}${bust(hae, 850, 400, 3.4, { view: 'q', mood: 'smile', arm: [84, -16], look: [-1, 0.5] }, -1)}`),
    // 10 혜수와 책 읽는 처녀들
    SC([39], [], 'day', [0.5, 0.35], () => `${giwa(600, 480, 1.7, { open: 1 })}${yard(500)}${big(1)(470, 480, 1.15, { pose: 'sit', view: 'q', mood: 'calm', eyes: 'low', arm: [44, 24], hold: openB(0.5) })}${nan(330, 640, 1.2, { pose: 'sit', mood: 'smile' })}${ji(760, 640, 1.2, { pose: 'sit', mood: 'smile' }, -1)}${small(1)(890, 645, 1.15, { pose: 'sit', mood: 'smile' }, -1)}`),
    // 11 소설을 싸 들고 온 고모
    SC([42], [10], 'day', [0.45, 0.35], () => `${T.ginger(130, 600, 1.4)}${wall(330, 1240, 440, 130)}${daemun(820, 450, 1.15)}${yard(450)}${gomo(470, 640, 1.55, { view: 'q', pose: 'walk', mood: 'smile', arm: [44, 44], arm2: [48, 48], hold: `${rect(-46, -28, 96, 18, PALE, 4)}${rect(-42, -46, 88, 18, L, 4)}${rect(-46, -10, 96, 18, TAN, 4)}${line('M0,-46 V8 M-46,-18 H50', 4, RED)}` })}${small(0)(760, 620, 1.2, { pose: 'run', mood: 'laugh' }, -1)}${big(0)(930, 600, 1.2, { view: 'q', mood: 'smile' }, -1)}`),
    // 12 국문을 가르침
    SC([44], [11], 'day', [0.5, 0.45], () => `${T.matT(-30, TAN)}${G(560, 350, `${rect(-330, -220, 660, 440, L, 7)}${G(-190, -60, line('M-14,-12 H4 V14', 9), 3.4)}${G(0, -60, line('M-12,-14 V10 H12', 9), 3.4)}${G(190, -60, line('M-10,-10 H10 V10 H-10Z', 9), 3.4)}${G(-190, 110, line('M0,-14 V14 M0,0 H12', 9), 2.8)}${G(0, 110, line('M-14,8 H14 M0,-8 V8', 9), 2.8)}${G(190, 110, line('M0,-14 V14', 9), 2.8)}`, 1, 1, -3)}${T.point(830, 480, 1.3, TAN, -1, -20)}${T.point(300, 560, 0.85, L, 1, -34)}`),
    // 13 밤마다 소설에 빠진 부인네들
    SC([45], [12], 'night', [0.5, 0.45], () => `${inn(480, 0.35)}${T.deung(600, 600, 1.35)}${hal(330, 640, 1.45, { pose: 'sit', mood: 'smile', arm: [44, 36] })}${suk(860, 640, 1.45, { pose: 'sit', mood: 'smile', eyes: 'low', hd: 8, arm: [44, 22], hold: openB(0.55) }, -1)}${eom(1040, 645, 1.4, { pose: 'sit', mood: 'wow', look: [-1, 0] }, -1)}${big(0)(180, 645, 1.35, { pose: 'sit', mood: 'smile' })}`),
    // 14 일찍 떠난 고모, 남은 두 별
    SC([48], [], 'late', [0.3, 0.95], () => `${gloom(0.45)}${T.stars(16, 200)}${[[640, 170], [760, 150]].map(([a, b]) => aura(a, b, 110, 0.8) + T.star(a, b, 17)).join('')}${giwa(280, 520, 1.1)}${box('M-40,510 H1240 V900 H-40Z', MID, 5)}${G(280, 596, `${rect(-110, -24, 220, 24, TAN, 5)}${bk(-20, -36, 0.7, PALE, 90)}`)}${nan(690, 640, 1.35, { view: 'back', hd: -6 })}${ji(840, 640, 1.35, { view: 'back', hd: -6 })}`),
    // 15 계집애가 공부는 해서 무엇하게
    SC([51], [13], 'day', [0.5, 0.35], () => `${inn(480)}${gye(850, 650, 1.65, { pose: 'sit', view: 'side', mood: 'angry', arm: [40, 34], hold: line('M0,0 L60,-26', 9) + box('M56,-40 H76 V-22 H58Z', K, 3) })}${munI(420, 650, 1.6, { pose: 'kneel', view: 'q', mood: 'worry', mouth: 'open', arm: [54, 20], arm2: [50, 34] })}${rect(80, 90, 130, 390, PALE, 6)}${sil(MID, nan(150, 480, 1.05, { view: 'q', hd: 10 }))}`),
    // 16 내년 봄에는 서울로
    SC([56], [15], 'day', [0.6, 0.35], () => `${sil(K, munI(190, 660, 1.5, { view: 'back', hd: -8 }))}${T.think(720, 300, 240, `${T.station(120, 60, 0.56)}${G(-10, 130, `${line('M-420,10 H420 M-420,24 H420', 5)}${rect(-380, -110, 190, 96, MID, 5)}${rect(-364, -92, 46, 40, L, 4)}${rect(-306, -92, 46, 40, L, 4)}${rect(-248, -92, 46, 40, L, 4)}${[-340, -230].map((a) => dot(a, -4, 15, K)).join('')}`)}${G(60, 200, mun.at({ view: 'q', mood: 'smile' }).g, 0.62)}${G(130, 200, ji.at({ view: 'q', mood: 'smile' }).g, 0.6)}${G(-10, 200, nan.at({ view: 'q', mood: 'smile' }).g, 0.6)}`, [260, 360], 440)}`),
    // 17 그해 가을의 약혼
    SC([64], [16], 'day', [0.5, 0.4], () => `${persim(1010, 590, 1.35)}${yard(500, TAN)}${giwa(330, 480, 1.15)}${G(640, 610, `${rect(-150, -70, 300, 76, MID, 6)}${box('M-164,-74 L-130,-116 H130 L164,-74Z', K, 5)}${box('M-60,-120 H60 L52,-40 L0,-16 L-52,-40Z', RED, 5)}${dot(0, -66, 11, L, 4)}${line('M0,-54 v34', 5, L)}`, 1.15)}${[[180, 640, 30], [390, 670, -50], [860, 660, 70], [1100, 640, 10], [780, 380, 40], [930, 230, -30]].map(([a, b, r]) => leaf(a, b, r)).join('')}`),
    // 18 백방으로 간하는 문호
    SC([65], [17], 'dusk', [0.5, 0.35], () => `${inn(400)}${abu(420, 520, 1.3, { pose: 'sit', view: 'q', mood: 'shut' })}${gye(790, 520, 1.3, { pose: 'sit', view: 'q', mood: 'glare', look: [-1, 0.5] }, -1)}${G(600, 880, munI.at({ view: 'back', hd: 10 }).g, 2)}`),
    // 19 시집가기 싫다고 그래라
    SC([66], [18], 'dusk', [0.5, 0.35], () => `${persim(130, 620, 1.2)}${wall(260, 1240, 470, 140)}${yard(480, TAN)}${mun(480, 645, 1.6, { view: 'q', mood: 'talk', brow: 'sad', lean: 8, arm: [60, 10], arm2: [56, 24], hat: '' })}${nan(780, 650, 1.55, { view: 'q', mood: 'calm', eyes: 'low', hd: 14, arm: [18, 50], arm2: [24, 54] }, -1)}${leaf(620, 300, 30)}${leaf(960, 640, -60)}`),
    // 20 내가 어떻게 그러겠소
    SC([71], [19], 'dusk', [0.5, 0.35], () => `${dim(wall(-40, 1240, 640, 260), 0.45)}${bust(nan, 620, 440, 4.1, { view: 'q', mood: 'sad', eyes: 'low', mouth: 'flat', hd: 14, look: [-0.4, 1], arm: [14, 26], arm2: [22, 34] }, -1)}`),
    // 21 아직 만나지 않은 사람을 그림
    SC([75], [20], 'night', [0.62, 0.3], () => `${gloom(0.2)}${T.moonT(800, 190, 88)}<clipPath id="mo"><circle cx="800" cy="190" r="86"/></clipPath><g clip-path="url(#mo)">${dim(sil(MID, bust(doll('', { hat: 'gat', top: 'turu' }), 800, 226, 1, { view: 'side' }, -1)), 0.4)}</g>${giwa(210, 520, 1.25, { lit: 1 })}${box('M-40,510 H1240 V900 H-40Z', MID, 5)}${nan(560, 650, 1.6, { view: 'side', mood: 'faint', hd: -14, arm: [22, 10], arm2: [26, 18] })}`),
    // 22 남은 문호
    SC([78], [], 'dusk', [0.4, 0.35], () => `${aura(420, 300, 380, 0.7)}${ridge(400, MID, 0.4)}${box('M-40,500 C300,470 800,540 1240,480 V900 H-40Z', TAN, 5)}${persim(930, 600, 1.35)}${mun(430, 630, 1.45, { view: 'back', hd: 10 })}${leaf(620, 420, 60)}${leaf(700, 640, -40)}${leaf(250, 660, 20)}`),
  ];
};
