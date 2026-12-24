// 소년의 비애 3화. ko·en: 단계마다 시작하는 본문 줄 번호. 1910년대 시골 양반 마을. 인물은 1·2화와 같은 코드, 신랑의 생김새는 놀림감이 되지 않게 뒷모습으로만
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
  const GATB = `${box('M-34,-6 L-30,-80 Q0,-90 30,-80 L34,-6Z', K, 3)}${box('M-120,4 Q0,-30 120,4 Q60,26 0,24 Q-60,26 -120,4Z', K, 3)}${line('M-33,-14 Q0,-6 33,-14', 4, TAN)}${line('M-50,16 C-46,60 -10,84 0,112 M50,16 C46,60 10,84 0,112', 3)}`; // 벽에 걸린 갓
  // 맞쥔 두 손: 왼쪽 문호(흰 소매), 오른쪽 난수(흰 소매에 붉은 끝동)
  const clasp = `${line('M-40,560 L470,400', 150)}${line('M-40,560 L470,400', 138, L)}${line('M1240,520 L740,390', 132)}${line('M1240,520 L740,390', 120, PALE)}${line('M770,398 L730,387', 120, RED).replace(/round/, 'butt')}${box('M720,330 C660,300 560,300 520,340 C500,380 510,430 550,450 C620,470 700,460 730,440Z', L, 7)}${box('M470,330 C510,290 590,280 640,300 C668,306 670,330 650,338 C680,340 684,366 662,374 C684,382 680,408 656,412 C668,426 652,442 630,440 C570,452 500,470 470,460Z', L, 7)}${line('M650,338 C620,336 590,340 570,346 M662,374 C630,372 600,376 580,382 M656,412 C630,410 606,414 590,418', 5)}`;
  return [
    // 1 못생긴 것, 하고 돌아선 문호
    SC([0], [0], 'dusk', [0.6, 0.35], () => `${dim(wall(-40, 1240, 560, 170), 0.6)}${yard(560, TAN)}${nan(270, 630, 1.15, { view: 'back', hd: 10 })}${bust(munI, 760, 440, 3.8, { view: 'q', mood: 'sad', eyes: 'low', look: [1, 0.6], hd: 10, arm: [16, 74] })}`),
    // 2 누이와 일생을 보낸 시인을 부러워함
    SC([3], [1], 'dusk', [0.55, 0.35], () => `${munI(190, 660, 1.45, { view: 'back', hd: -8 })}${T.think(720, 300, 235, `<clipPath id="lk"><ellipse rx="420" ry="227"/></clipPath><g clip-path="url(#lk)">${box('M-400,30 C-300,-60 -210,-110 -130,-40 C-60,-120 60,-130 150,-30 C220,-90 320,-60 400,30Z', MID, 4)}${rect(-405, 26, 810, 60, PALE, 4)}${line('M-300,46 h80 M-120,62 h110 M90,48 h90 M240,64 h70', 3, MID)}${box('M-430,90 C-200,70 200,76 430,90 V240 H-430Z', TAN, 4)}${sil(K, `${doll('', { top: 'coat', hat: 'topper' })(-30, 160, 0.62, { view: 'q', pose: 'walk' })}${doll('', { fem: 1, top: 'gown', hair: 'wave', hat: 'bonnet' })(50, 160, 0.6, { view: 'side', arm: [20, 40] })}`)}</g>`, [250, 360], 430)}`),
    // 3 신랑에 대한 소문
    SC([6], [3], 'day', [0.5, 0.35], () => `${inn(480)}${eom(230, 640, 1.4, { pose: 'sit', mood: 'worry' })}${suk(420, 650, 1.45, { pose: 'sit', mood: 'worry', mouth: 'open', arm: [24, 10] })}${hal(610, 640, 1.4, { pose: 'sit', mood: 'sad' }, -1)}${munI(900, 640, 1.6, { view: 'q', mood: 'wow', brow: 'sad', arm: [30, 40] }, -1)}`),
    // 4 오륙십 리 길을 가는 부친
    SC([9], [4], 'day', [0.6, 0.3], () => `${ridge(300, MID, 0.4)}${ridge(380, MID, 0.4)}${box('M-40,450 C300,400 760,470 1240,410 V900 H-40Z', PALE, 5)}${box('M980,424 C860,470 520,500 420,560 C340,620 260,700 220,900 H640 C620,740 640,640 760,560 C860,500 1000,470 1030,424Z', L, 4)}${choga(1070, 440, 0.45)}${willow(150, 560, 1)}${abu.with({ hat: 'gat' })(560, 610, 0.95, { view: 'side', pose: 'walk', arm: [40, 50], hold: line('M4,-40 L-6,86', 7) })}`),
    // 5 그래야 복이 있느니라
    SC([10], [5], 'day', [0.45, 0.35], () => `${inn(470)}${bust(abu, 430, 440, 3.4, { view: 'q', mood: 'calm', mouth: 'open', eyes: 'low', arm: [44, 30] })}${eom(880, 640, 1.4, { pose: 'sit', mood: 'worry', look: [-1, 0] }, -1)}${suk(1050, 645, 1.4, { pose: 'sit', mood: 'sad', eyes: 'low', hd: 14 }, -1)}`),
    // 6 날마다 눈물을 흘리는 세 사람
    SC([15], [6], 'dusk', [0.5, 0.4], () => `${inn(480, 0.15)}<g>${sil(MID, `${doll('', { fem: 1, hair: 'jjok' })(965, 400, 0.85, { view: 'side', arm: [20, -20] })}${doll('', { fem: 1, hair: 'jjok' })(1040, 400, 0.85, { view: 'side', hd: 10 }, -1)}`)}</g>${hal(270, 650, 1.55, { pose: 'sit', mood: 'cry', hd: 12, arm: [20, -28] })}${suk(480, 650, 1.55, { pose: 'sit', mood: 'cry', hd: 16, arm: [18, -30], arm2: [24, -20] })}${munI(730, 655, 1.55, { pose: 'hug', mood: 'sad', eyes: 'low', tear: 1, hd: 12 }, -1)}`),
    // 7 뒤란에서 돌을 던져 점을 쳐 보는 난수
    SC([16], [], 'dusk', [0.55, 0.35], () => `${wall(-40, 760, 460, 140)}${yard(470, TAN)}${T.jars(960, 500, 1.15)}${nan(420, 645, 1.6, { view: 'q', mood: 'worry', look: [1, 0.6], arm: [66, 6] })}${dot(610, 400, 9, PALE, 4)}${line('M556,430 q26,-34 44,-34 M622,412 q22,20 32,60', 3, MID)}${oval(720, 610, 78, 22, 'none', 4)}${[[700, 606], [742, 616], [828, 600], [640, 636]].map(([a, b]) => oval(a, b, 12, 8, PALE, 3.4)).join('')}`),
    // 8 울면서 계부께 간함
    SC([21], [8], 'day', [0.5, 0.35], () => `${inn(480)}${munI(330, 655, 1.7, { pose: 'kneel', view: 'q', mood: 'cry', mouth: 'open', eyes: 'dot', tear: 1, arm: [58, 26], arm2: [54, 40] })}${gye(810, 650, 1.7, { pose: 'sit', view: 'side', mood: 'glare', arm: [40, 34], hold: line('M0,0 L60,-26', 9) + box('M56,-40 H76 V-22 H58Z', K, 3) }, -1)}`),
    // 9 돌아앉아 듣지 않는 계부
    SC([28], [], 'day', [0.6, 0.35], () => `${T.matT(480, TAN)}${T.hanji(880, 100, 230, 330, { c: PALE })}${G(640, 1000, gye.at({ view: 'back' }).g, 2.7)}${munI(210, 640, 1.2, { pose: 'kneel', view: 'q', mood: 'sad', eyes: 'low', hd: 18 })}`),
    // 10 미운 양반의 체면
    SC([33], [11], 'dusk', [0.35, 0.4], () => `${inn0(520)}${dim(G(700, 330, sil(K, GATB), 2.7), 0.42)}${G(560, 270, GATB, 1.35)}${dot(560, 178, 7)}${munI(280, 655, 1.35, { pose: 'hug', mood: 'cry', hd: 20 })}`),
    // 11 손을 뿌리치고 나감
    SC([35], [12], 'dusk', [0.5, 0.35], () => `${wall(-40, 1240, 480, 130)}${yard(490, TAN)}${nan(400, 645, 1.6, { view: 'q', mood: 'cry', hd: 8, arm: [54, 20], arm2: [22, -26] })}${munI(830, 640, 1.6, { view: 'side', pose: 'run', mood: 'angry', tear: 1, arm: [-56, 34] })}`),
    // 12 울지 않는 문해, 집에 드리운 구름
    SC([41], [13], 'dusk', [0.35, 0.35], () => `${T.fluff([[640, 130, 70], [760, 90, 90], [900, 120, 84], [1030, 100, 80], [1130, 140, 60], [830, 170, 60], [980, 170, 60]], MID)}${giwa(860, 480, 1.25)}${yard(490, TAN)}${hae(320, 650, 1.75, { view: 'q', mood: 'calm', eyes: 'low', brow: 'sad', mouth: 'flat', arm: [20, 40], arm2: [30, 44] })}`),
    // 13 혼인날의 마당
    SC([46], [14], 'day', [0.5, 0.35], () => `${dim(giwa(600, 440, 1.7), 0.6)}${yard(450)}${tent(110)}${abu(300, 580, 1.15, { view: 'q', mood: 'smile', brow: 'sad', arm: [48, 40] })}${doll('', { top: 'turu', c: PALE, hat: 'gat', beard: 'goat' })(420, 585, 1.1, { view: 'q', mood: 'laugh', arm: [40, 40] }, -1)}${gye(920, 580, 1.15, { view: 'q', mood: 'smile', brow: 'sad', arm: [46, 44] }, -1)}${doll('', { top: 'turu', c: L, hat: 'gat', beard: 'tash' })(790, 585, 1.1, { view: 'q', mood: 'laugh', arm: [46, 30] })}${T.soban(600, 660, 1.3, `${list(5, (i) => rect(-80 + i * 20, -74, 18, 16, i % 2 ? TAN : L, 3))}${list(4, (i) => rect(-70 + i * 20, -90, 18, 16, i % 2 ? L : TAN, 3))}${bowl(56, -56, 0.9, T.rice)}`)}${big(0)(160, 650, 1.15, { view: 'q', pose: 'walk', mood: 'smile', arm: [44, 34], hold: oval(14, -4, 34, 8, L, 4) })}${doll('', { fem: 1, hair: 'jjok', c: L, c2: TAN })(1060, 650, 1.15, { view: 'q', pose: 'walk', mood: 'smile' }, -1)}`),
    // 14 웃음꽃 핀 안방, 한구석의 문호
    SC([51], [], 'day', [0.62, 0.35], () => `${inn(450)}${womenG(4, 500, 1080, 540, 1.1)}${womenG(3, 610, 980, 665, 1.2, { mood: 'laugh' })}${munI(140, 650, 1.45, { pose: 'hug', mood: 'glare', eyes: 'low', brow: 'sad', hd: 12 }, -1)}`),
    // 15 어머니가 찾아와도 주먹만 쥐고
    SC([59], [15], 'day', [0.75, 0.35], () => `${matB()}${rect(820, 60, 250, 440, L, 7)}${dim(sil(MID, `${doll('', { hat: 'gat', top: 'turu' })(1022, 495, 0.95, { view: 'side', arm: [20, 40] }, -1)}`), 0.55)}${eom(900, 540, 1.5, { view: 'q', mood: 'worry', mouth: 'open', arm: [44, 30] }, -1)}${bust(munI, 380, 430, 3.5, { view: 'q', mood: 'glare', brow: 'mad', eyes: 'low', arm: [58, 34], look: [-1, 0.6] }, -1)}`),
    // 16 문호 곁에 와 앉은 난수
    SC([65], [16], 'day', [0.45, 0.35], () => `${inn(500)}${sil(MID, dim(womenG(4, 850, 1140, 530, 0.85), 0.55))}${munI(330, 655, 1.7, { pose: 'hug', mood: 'sad', eyes: 'low' })}${nan(540, 655, 1.6, { pose: 'sit', mood: 'sad', eyes: 'low', hd: 22, hp: [6, 2] }, -1)}`),
    // 17 절망과 단념의 눈
    SC([69], [17], 'dusk', [0.55, 0.35], () => `${shade('M-40,-20 H1240 V900 H-40Z', 0.35, 0.1, MID)}${bust(nan, 610, 480, 4.7, { view: 'front', mood: 'sad', eyes: 'low', brow: 'sad', mouth: 'flat', look: [0, 0.6], hd: 3 })}`),
    // 18 차라리 달아났으면 하는 생각
    SC([73], [18], 'dusk', [0.6, 0.35], () => `${munI(210, 655, 1.55, { pose: 'hug', mood: 'sad', eyes: 'low', tear: 1, hd: -4 }, -1)}${nan(380, 660, 1.45, { pose: 'sit', mood: 'sad', eyes: 'low', hd: 12 }, -1)}${T.think(790, 270, 215, `${rect(-420, -230, 840, 460, MID, 0)}${dot(210, -110, 38, L)}${box('M-420,60 C-200,20 150,70 420,20 V240 H-420Z', K, 0)}${box('M-90,240 C-60,150 60,110 250,46 L280,50 C140,120 90,170 100,240Z', PALE, 0)}${nan(70, 150, 0.6, { view: 'back', pose: 'walk' })}${doll('', { top: 'turu', c: PALE, c2: L, hat: 'cap' })(130, 145, 0.62, { view: 'back', pose: 'walk' })}`.replace(/^/, '<g clip-path="url(#thk)">').concat('</g>'), [420, 360], 360)}<clipPath id="thk"><ellipse rx="352" ry="207"/></clipPath>`),
    // 19 힘껏 맞쥔 손
    SC([80], [19], 'dusk', [0.5, 0.45], () => `${shade('M-40,-20 H1240 V900 H-40Z', 0.3, 0, MID)}${aura(600, 360, 330, 0.8)}${clasp}`),
    // 20 신랑이 왔다
    SC([85], [20], 'day', [0.5, 0.35], () => `${dim(giwa(600, 420, 1.7), 0.5)}${yard(430)}${tent(100)}${abu(170, 610, 1.3, { view: 'q', mood: 'shut', brow: 'sad', hd: 10 }, -1)}${munI(330, 620, 1.3, { view: 'q', mood: 'wow', brow: 'sad' })}${suk(1040, 610, 1.3, { view: 'q', mood: 'sad', eyes: 'low', hd: 12 })}${big(0)(900, 620, 1.25, { view: 'q', mood: 'shut', brow: 'sad', hd: 8 })}${G(620, 760, gr.at({ view: 'back' }).g, 1.75)}`),
    // 21 이불을 쓰고 누운 숙모, 말을 잃은 누이들
    SC([89], [22], 'dusk', [0.5, 0.35], () => `${inn(450, 0.12)}${quilt(420, 640, 1.35)}${big(0)(790, 600, 1.3, { pose: 'sit', mood: 'sad', eyes: 'low', hd: 10 })}${ji(920, 640, 1.35, { pose: 'sit', mood: 'worry' }, -1)}${eom(1070, 610, 1.35, { pose: 'sit', mood: 'sad', eyes: 'low', hd: 12 }, -1)}`),
    // 22 등에 얼굴을 묻고 우는 난수, 달래는 혜수
    SC([91], [23], 'dusk', [0.5, 0.35], () => `${inn(500)}${nan(520, 650, 1.65, { view: 'q', mood: 'shut', brow: 'sad', tear: 1, lean: 12, hd: 14, arm: [46, 20], arm2: [48, 40] })}${munI(640, 645, 1.7, { view: 'q', mood: 'sad', eyes: 'low', tear: 1, hd: 14 })}${hye(330, 650, 1.65, { view: 'q', mood: 'calm', mouth: 'open', brow: 'sad', arm: [64, 24] })}`),
  ];
  function matB() { return `${shade('M-40,-20 H1240 V900 H-40Z', 0.16, 0, MID)}${T.matT(500, TAN)}`; }
  function inn0(y) { return `${shade('M-40,-20 H1240 V900 H-40Z', 0.2, 0.05, MID)}${T.matT(y, TAN)}`; }
};
