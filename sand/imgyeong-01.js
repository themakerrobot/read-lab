// 임경업전 1화. 단계마다 시작하는 본문 줄 번호(두 언어의 줄이 같음). 1630년대 달천과 의주, 압록강, 눈 덮인 남한산성. 싸움은 먼 그림자로, 되풀이되는 강물과 붉은 술 전립
import joseon from './kit-joseon.js';
export default (k) => {
  const J = joseon(k), { K, L, RED, A, N, G, S, TAN, MID, PALE, line, box, cap, rect, dot, oval, list, dim, doll, mk, bust, cam, alt, sil, aura, shade, gloom, ridge, robe } = J;
  // ── 인물(두 편 모두 같은 코드) ──
  // 임경업 — 큰 키에 벌어진 어깨, 모난 턱, 짙은 눈썹, 짧은 콧수염과 턱수염, 붉은 술 전립, 밤색 전복에 붉은 띠
  const im0 = { w: 23, ch: 29, jaw: 0.95, brow2: 1, beard: 'tash goat', bw: 28, leg: 68, tor: 100 };
  const im = mk('임경업', { ...im0, top: 'gown', c: PALE, c2: PALE, flare: 14, hat: J.jeon, foot: K }, { ov: J.jeonbok(MID, RED, 27), ovB: J.jeonbokB(MID, RED, 27) });
  //   어린 경업 imK / 승려 차림 imM 삿갓·옅은 장삼 / 붙잡힌 뒤 imP 상투에 흰옷
  const imK = doll('임경업', { kid: 1, w: 22, ch: 25, jaw: 0.7, brow2: 1, hair: 'braid', tie: RED, c: PALE, c2: L, leg: 46, tor: 70, bw: 21, al: 32 });
  const imM = mk('임경업', { ...im0, top: 'turu', c: PALE, c2: PALE, hat: 'satgat', foot: TAN }, { sl: PALE, ov: robe(PALE, L, MID, 100, 26) });
  const imP = mk('임경업', { ...im0, top: 'jeo', c: L, c2: L, hat: J.topknot, foot: L });
  // 호왕 — 넓은 얼굴, 가늘게 늘어진 긴 콧수염과 짧은 턱수염, 털 두른 둥근 관에 붉은 구슬, 털 깃 달린 누런 긴 옷
  const kingH = `${box('M-26,-14 C-26,-46 -10,-52 0,-54 C10,-52 26,-46 26,-14Z', RED, 4)}${line('M0,-54 v-12', 6)}${dot(0, -72, 8, L, 3.4)}${box('M-34,-4 Q-40,-26 -26,-26 Q-14,-34 0,-28 Q16,-34 28,-26 Q42,-24 35,-4 Q0,-18 -34,-4Z', K, 3)}${line('M-26,-18 l3,8 M-12,-22 l1,9 M4,-23 l0,9 M18,-22 l-2,9 M29,-17 l-3,8', 2.4, TAN)}`;
  const droop = line('M4,10 Q-10,8 -13,30 M8,10 Q20,8 23,30', 3.6);
  const furC = (f) => `<g transform="scale(${f},1)">${line('M4,-70 V20', 3)}${box('M-31,-86 Q-16,-108 0,-100 Q18,-110 32,-86 Q24,-66 14,-74 L4,-58 L-6,-74 Q-20,-64 -31,-86Z', K, 3)}${line('M-20,-88 l3,9 M-8,-92 l3,10 M10,-92 l-1,10 M22,-88 l-3,9', 2.4, TAN)}</g>${rect(-32, -30, 64, 12, MID, 3)}${dot(0, -24, 7, L, 3)}`;
  const ho = mk('호왕', { top: 'turu', c: TAN, c2: TAN, hat: kingH + droop, beard: 'goat', w: 26, ch: 28, jaw: 0.8, bw: 31, fat: 0.3, foot: K }, { sl: TAN, ov: Object.assign(furC, { robe: 1 }) });
  // 김자점 — 비쩍 마른 볼, 길게 뻗친 콧수염, 처진 눈썹, 사모와 검은 관복
  const kim = mk('김자점', { top: 'turu', c: K, c2: L, hat: J.samo, beard: 'jebi', thin: 1, old: 1, w: 20, ch: 30, jaw: 0.1, bw: 23 }, { sl: K, ov: J.gwan(K, PALE), ovB: J.gwanB });
  // 임금 — 익선관, 부드러운 얼굴에 콧수염과 턱수염, 붉은 용포
  const king = mk('임금', { top: 'turu', c: RED, c2: RED, hat: J.ikseon, beard: 'tash goat', w: 22, ch: 26, jaw: 0.3, bw: 26 }, { sl: RED, ov: J.gwan(RED, L), ovB: J.gwanB });
  // 용골대 — 모난 턱, 뻗친 콧수염, 털 두른 투구, 짐승 가죽 겉옷(박씨전과 같은 모습)
  const furH = `${box('M-24,-14 C-24,-44 -8,-52 0,-64 C8,-52 24,-44 24,-14Z', TAN, 4)}${line('M0,-64 v-16', 5)}${dot(0, -84, 8, RED, 3)}${box('M-31,-4 Q-34,-22 -22,-20 Q-16,-30 -6,-22 Q4,-30 12,-22 Q22,-30 27,-20 Q36,-20 31,-4 Q0,-16 -31,-4Z', MID, 4)}`;
  const pelt = (f) => `<g transform="scale(${f},1)">${box('M-28,-92 Q-14,-106 0,-100 Q14,-108 30,-92 Q36,-70 24,-66 Q14,-56 4,-66 Q-8,-54 -16,-66 Q-32,-66 -28,-92Z', MID, 4)}${line('M-18,-88 l4,10 M-4,-92 l3,12 M12,-92 l-2,11 M22,-86 l-5,9', 2.6, PALE)}</g>${list(4, (r) => line(list(5, (i) => `M${-22 + i * 9},${-48 + r * 13} h7 `), 3, TAN))}${rect(-28, -4, 56, 12, K, 2)}${dot(0, 2, 6, TAN, 2)}`;
  const yong = mk('용골대', { top: 'turu', c: K, c2: MID, hat: furH, beard: 'jebi', w: 25.5, ch: 28, jaw: 1, brow2: 1, bw: 31, foot: K }, { ov: pelt, ovB: `${box('M-28,-92 Q0,-110 28,-92 Q34,-60 0,-58 Q-34,-60 -28,-92Z', MID, 4)}` });
  const horde = (i) => mk('', { top: 'vest', cv: [K, MID][i % 2], c: MID, c2: K, hat: furH, beard: ['tash', ''][i % 2], w: 23 });
  const sol = (i) => J.yeok(i); // 우리 군사
  const prince = (i) => mk('', { top: 'turu', c: [PALE, TAN][i], c2: L, hat: J.ikseon, w: 21 - i, ch: 24, jaw: 0.2, leg: 62 - i * 6, tor: 92 - i * 8, bw: 23 }, { sl: [PALE, TAN][i], ov: J.gwan([PALE, TAN][i], MID), ovB: J.gwanB });
  // ── 땅과 물건 ──
  const flakes = (n = 40, y1 = 620) => list(n, (i) => dot((i * 191 + 40 + alt(0, 40)) % 1210, 10 + ((i * 127 + alt(0, 34)) % y1), 5 + (i % 3) * 1.6, L));
  const snow = (y = 450) => `${box(`M-40,${y} C260,${y - 20} 760,${y + 14} 1240,${y - 10} V900 H-40Z`, L, 5)}${line(`M80,${y + 80} q70,-12 150,0 M520,${y + 130} q90,-14 170,0 M930,${y + 70} q60,-10 130,0`, 3, TAN)}`;
  const spear = J.spearT(240, 130);
  const march = (x, y, n, s = 0.6, f = 1, dx = 62) => sil(K, list(n, (i) => horde(i)(x + i * dx, y + (i % 3) * 8, s, { view: 'side', pose: 'walk', arm: [34, 34], hold: spear }, f)));
  const yurt = (x, y, s = 1) => G(x, y, `${box('M-80,0 V-54 H80 V0Z', PALE, 4)}${box('M-90,-52 Q-50,-110 0,-114 Q50,-110 90,-52Z', TAN, 4)}${rect(-18, -48, 36, 48, K, 4)}${line('M-80,-28 H-20 M20,-28 H80 M0,-114 L-60,-54 M0,-114 L60,-54', 3, MID)}`, s);
  const bow = `${line('M-4,-70 C34,-50 34,50 -4,70', 11)}${line('M-4,-70 C34,-50 34,50 -4,70', 4, TAN)}${line('M-4,-70 V70', 3)}`;
  const arrow = (x, y, s = 1, r = 0, head = 1) => G(x, y, `${line('M-70,0 H50', 5)}${head ? cap('M46,-9 L70,0 L46,9Z') : dot(52, 0, 6, L, 3)}${line('M-70,0 l-14,-10 M-60,0 l-14,-10 M-70,0 l-14,10 M-60,0 l-14,10', 4, MID)}`, s, 1, r);
  // 성벽: 여장 있는 산성
  const fort = (x0, x1, y, h = 110) => `${rect(x0, y - h, x1 - x0, h, PALE, 5)}${line(list(Math.floor(h / 34), (r) => `M${x0},${y - 28 - r * 34} H${x1} ${list(Math.floor((x1 - x0) / 80), (i) => `M${x0 + (r % 2 ? 24 : 60) + i * 80},${y - 28 - r * 34} v28 `)}`), 3, TAN)}${list(Math.floor((x1 - x0) / 56), (i) => rect(x0 + 6 + i * 56, y - h - 26, 40, 28, PALE, 4))}`;
  const reader = mk('', { top: 'gown', c: L, c2: L, flare: 13, hat: 'gat', beard: 'goat', w: 22 }, { sl: L, ov: J.dopo(L, MID, '', 98, 21), ovB: J.dopoB(L, MID, '', 98, 21) });
  const doc = (n = 4) => J.paper(4, -58, 88, 76, { n, seal: 1, r: 6 });
  return [
    // 1 등잔 아래 읽히는 이야기책
    S(0, 0, 'night', [0.5, 0.45], () => `${J.room('', { night: 1, y: 430, c: TAN })}${J.hojong(610, 560, 1.4)}${reader(420, 645, 1.55, { pose: 'sit', view: 'q', mood: 'talk', arm: [48, 26], arm2: [54, 32], hold: J.openBook(8, -4, 0.8) })}${[1, 0, 3].map((q, i) => (q % 2 ? J.folkF(q) : J.folkM(q))(760 + i * 140, 650, 1.35, { pose: q % 2 ? 'kneel' : 'sit', view: 'q', mood: i === 1 ? 'smile' : 'calm', brow: 'up' }, -1)).join('')}${box('M640,330 C600,300 620,200 700,190 C740,90 900,70 980,130 C1080,120 1130,220 1080,280 C1060,350 900,350 840,320 C780,350 690,360 640,330Z', PALE, 5)}${sil(K, J.rides(850, 306, 0.6, im, { view: 'side', arm: [48, 30] }, { c: 'K' }))}`),
    // 2 달천 강가의 어린 경업
    S(3, 3, 'day', [0.55, 0.3], () => `${ridge(230, MID, 0.35)}${ridge(290, TAN, 0.6, 90)}${J.seaT(350, PALE)}${box('M-40,500 C300,440 760,540 1240,470 V900 H-40Z', TAN, 5)}${J.pine(1090, 500, 1.2)}${G(930, 560, `${line('M-30,40 L-10,-60 M30,40 L10,-60', 9)}${dot(0, -80, 50, L, 5)}${dot(0, -80, 30, TAN, 4)}${dot(0, -80, 10, K)}`)}${arrow(960, 470, 0.7, 8)}${imK(360, 640, 1.7, { view: 'side', mood: 'calm', brow: 'mad', arm: [64, -4], arm2: [10, -2], hold: G(0, 0, `${bow}${arrow(4, 0, 0.8)}`) })}`),
    // 3 나라의 변방을 지키는 장수
    S(4, 4, 'dawn', [0.65, 0.3], () => `${ridge(260, MID, 0.4)}${ridge(330, TAN, 0.6, 60)}${J.haze(380, 0.6, 4)}${fort(-20, 1240, 640, 120)}${im(420, 520, 1.45, { view: 'back', hd: 0 })}${J.flagT(760, 520, 1.2, TAN)}${sol(0)(960, 520, 0.95, { view: 'back', arm: [34, 40], hold: spear })}${sol(1)(1100, 520, 0.95, { view: 'back', arm: [34, 40], hold: spear })}`),
    // 4 명나라로 가는 사신 행렬
    S(5, 5, 'day', [0.7, 0.3], () => `${ridge(250, MID, 0.35)}${J.houseC(1050, 400, 0.8, { w: 160 })}${fort(860, 1240, 440, 90)}${box('M-40,450 C300,430 800,470 1240,440 V900 H-40Z', TAN, 5)}${J.rides(860, 610, 1.1, mk('', { top: 'turu', c: TAN, hat: J.samo, beard: 'long', bc: PALE, old: 1 }, { sl: TAN, ov: J.gwan(TAN, MID) }), { view: 'q', mood: 'calm' }, { c: PALE })}${J.rides(540, 625, 1.2, im, { view: 'q', mood: 'calm' }, {})}${J.folkM(4)(290, 630, 1.15, { pose: 'walk', view: 'side', back: J.jigeB(J.cbox(0, -40, 1)) })}${sol(1)(130, 632, 1.15, { pose: 'walk', view: 'side', arm: [34, 30], hold: J.flagT(0, 110, 0.9, MID) })}`),
    // 5 가달의 침략을 받은 호국
    S(6, 6, 'dusk', [0.5, 0.3], () => `${ridge(250, MID, 0.4)}${box('M-40,400 C300,370 800,430 1240,390 V900 H-40Z', TAN, 5)}${yurt(820, 470, 1)}${yurt(1040, 500, 1.15)}${dim(cap('M820,370 C780,300 860,260 810,170 C900,230 880,300 850,370Z M1040,380 C1000,310 1090,260 1050,160 C1130,240 1110,310 1070,380Z'), 0.5)}${sil(K, [[180, 470, 0.7], [360, 520, 0.85], [540, 490, 0.75]].map(([x, y, s]) => J.rides(x, y, s, horde(1), { view: 'side', arm: [50, -30], hold: spear }, { c: 'K', run: 1 })).join(''))}${horde(0)(930, 650, 1.2, { view: 'side', pose: 'run', mood: 'worry', arm: [52, 10], hold: J.paper(0, -30, 40, 34, { n: 2 }) })}`),
    // 6 명나라 황제 앞에서
    S(8, 8, 'day', [0.5, 0.35], () => `${J.roomC(`${J.lat(250, 90, 170, 260)}${J.lat(780, 90, 170, 260)}`, {})}${[0, 1, 2].map((i) => rect(400 - i * 40, 420 + i * 34, 400 + i * 80, 36, [PALE, TAN, PALE][i], 5)).join('')}${rect(500, 170, 200, 250, RED, 6)}${mk('', { top: 'turu', c: TAN, beard: 'long', w: 22, hat: `${rect(-46, -44, 94, 12, K, 3)}${line('M-40,-34 v26 M-28,-34 v26 M30,-34 v26 M42,-34 v26', 3)}${rect(-20, -34, 40, 24, K, 2)}` }, { sl: TAN, ov: J.han(TAN, K, -98, MID) })(600, 424, 1.02, { pose: 'stool', view: 'front', mood: 'calm', arm: [22, 76], arm2: [-22, 76] })}${im(290, 660, 1.6, { n: 1, pose: 'kneel', view: 'side', mood: 'calm', brow: 'up', arm: [50, 10], arm2: [54, 16] })}`),
    // 7 가달의 군사를 크게 무찌름
    S(10, 10, 'day', [0.45, 0.35], () => `${ridge(240, MID, 0.35)}${J.ground(480)}${sil(MID, [0, 1, 2, 3].map((i) => horde(i)(860 + i * 100, 500 + (i % 2) * 50, 0.8, { view: 'side', pose: 'run', arm: [50, -30], arm2: [-40, -20] })).join(''))}${J.rides(440, 640, 1.25, im, { view: 'side', mood: 'glare', arm: [46, -56], hold: G(0, 0, J.sword, 1, 1, 24) }, { run: 1, c: MID })}${J.dustT(230, 640)}${J.dustT(320, 660)}${G(870, 610, J.flagT(0, 0, 0.6, TAN), 1, 1, 70)}`),
    // 8 고마우면서도 두렵구나
    S(11, 11, 'dusk', [0.45, 0.35], () => `${box('M-40,-20 H1240 V120 Q600,40 -40,200Z', TAN, 5)}${line('M150,-20 V170 M600,-20 V90 M1050,-20 V104', 4, MID)}${bust(ho, 390, 410, 2.8, { n: 1, view: 'q', mood: 'talk', brow: 'sad', look: [1, 0], arm: [44, 40], arm2: [6, 92] })}${im(930, 650, 1.55, { view: 'q', mood: 'calm', arm: [36, 30], arm2: [42, 36] }, -1)}`),
    // 9 의주 부윤, 압록강 국경
    S(12, 12, 'dusk', [0.6, 0.3], () => `${ridge(200, MID, 0.45)}${[[300, 290], [430, 300], [560, 288], [690, 300], [820, 290], [950, 302]].map(([x, y]) => yurt(x, y, 0.42)).join('')}${J.seaT(310, PALE)}${fort(-20, 1240, 660, 130)}${im(840, 540, 1.55, { view: 'side', mood: 'calm', brow: 'mad', arm: [36, 46], arm2: [40, 50] }, -1)}${J.fire(330, 536, 0.8)}${J.flagT(1090, 530, 1.1, MID)}`),
    // 10 의주를 돌아 한양으로
    S(14, 14, 'day', [0.5, 0.4], () => `${rect(-40, -20, 1290, 760, MID, 0)}${box('M170,40 L1030,30 L1050,560 L160,570Z', L, 6)}${line('M220,190 C380,240 480,130 640,190 S900,240 1010,150', 14, TAN)}${line('M220,190 C380,240 480,130 640,190 S900,240 1010,150', 3)}${[[300, 330], [350, 360], [820, 300], [880, 340], [760, 350]].map(([x, y]) => line(`M${x - 30},${y + 20} L${x},${y - 18} L${x + 30},${y + 20}`, 5, MID)).join('')}${G(420, 250, `${rect(-34, -24, 68, 30, PALE, 4)}${rect(-34, -36, 14, 14, PALE, 4)}${rect(-7, -36, 14, 14, PALE, 4)}${rect(20, -36, 14, 14, PALE, 4)}`)}${J.giwa(620, 520, 0.36, { w: 160, n: 3, roofC: K })}${line('M560,90 C720,110 760,230 700,330 C680,380 650,410 634,440', 12, RED)}${cap('M610,430 L664,432 L630,474Z', RED)}${sil(K, im(420, 218, 0.34, {}))}${line('M500,80 C460,110 450,150 446,180', 5, MID)}${line('M430,166 l32,28 M462,166 l-32,28', 7)}`),
    // 11 보고를 가로막는 김자점
    S(15, 15, 'day', [0.45, 0.35], () => `${J.room(`${J.pane(80, 70, 220, 280, { lit: 1 })}`, { y: 520 })}${rect(900, 40, 300, 480, RED, 8)}${line('M1050,40 V520', 6)}${kim(640, 650, 1.75, { n: 1, view: 'q', mood: 'talk', brow: 'sad', arm: [20, 64], arm2: [64, 0], hold: G(4, -10, `${rect(-30, -20, 60, 30, L, 4)}${line('M-20,-10 h40 M-20,0 h40', 3, MID)}`) }, -1)}${sol(0)(270, 652, 1.5, { pose: 'kneel', view: 'q', mood: 'worry', arm: [56, 10], arm2: [50, 24], hold: J.paper(0, -36, 60, 44, { n: 3, seal: 1 }) })}`),
    // 12 1636년 겨울, 한양으로 밀려드는 대군
    S(17, 17, 'winter', [0.5, 0.3], () => `${ridge(230, MID, 0.45)}${fort(780, 1240, 400, 80)}${J.gateK(980, 410, 0.7, { c: MID })}${snow(400)}${march(60, 470, 11, 0.5, 1, 62)}${march(20, 550, 11, 0.7, 1, 84)}${march(-20, 660, 8, 0.95, 1, 116)}${flakes(46)}`),
    // 13 남한산성에서 내려오는 임금
    S(18, 18, 'winter', [0.6, 0.35], () => `${box('M-40,560 C200,520 360,250 620,210 C860,240 1000,500 1240,560 V900 H-40Z', L, 5)}${fort(400, 850, 260, 60)}${J.gateK(630, 268, 0.6, { open: 1, c: MID })}${J.pine(260, 470, 0.7)}${J.pine(960, 460, 0.75)}${line('M630,270 C560,340 760,400 640,480 C560,540 520,600 480,700', 26, TAN)}${king(620, 520, 0.7, { view: 'q', mood: 'sad', hd: 16 }, -1)}${kim(690, 440, 0.5, { view: 'q', hd: 16 }, -1)}${sil(K, march(40, 640, 6, 0.8, 1, 70) + march(860, 640, 6, 0.8, -1, 66))}${flakes(34, 480)}`),
    // 14 볼모로 끌려가는 세자와 대군
    S(19, 19, 'winter', [0.7, 0.3], () => `${ridge(260, MID, 0.4)}${snow(430)}${J.rides(520, 610, 1.15, prince(0), { view: 'q', mood: 'sad', eyes: 'low', hd: 10 }, { c: MID })}${J.rides(260, 620, 1.1, prince(1), { view: 'q', mood: 'sad', eyes: 'low', hd: 12 }, { c: TAN })}${sil(K, [760, 880, 1000].map((x, i) => horde(i)(x, 610 - i * 14, 1.05, { view: 'side', pose: 'walk', arm: [34, 34], hold: spear })).join(''))}${sil(MID, [0, 1].map((i) => J.folkF(i + 1)(60 + i * 70, 640, 1, { view: 'q', hd: 16, arm: [16, -20] })).join(''))}${flakes(30, 420)}`),
    // 15 압록강 갈대 사이에서 기다림
    S(20, 20, 'dawn', [0.65, 0.35], () => `${ridge(240, MID, 0.4)}${J.seaT(320, PALE)}${march(560, 372, 9, 0.36, -1, 56)}${box('M-40,500 C300,470 800,520 1240,480 V900 H-40Z', TAN, 5)}${im(330, 660, 1.6, { pose: 'squat', view: 'side', mood: 'glare', arm: [50, 40], hold: G(0, 0, J.sword, 1, 1, 60) })}${sol(0)(140, 660, 1.25, { pose: 'squat', view: 'side', mood: 'glare' })}${J.reed(420, 1200, 700, 22)}${J.reed(0, 260, 716, 6)}`),
    // 16 용골대의 군사를 들이침
    S(21, 21, 'dawn', [0.4, 0.35], () => `${ridge(250, MID, 0.4)}${J.ground(500)}${sil(K, [780, 900, 1010, 1110].map((x, i) => horde(i)(x, 560 + (i % 2) * 40, 0.95, { view: 'side', pose: 'reel', arm: [40, -30], arm2: [-40, -10] }, i % 2 ? 1 : -1)).join(''))}${cam(1, 600, 337, J.rides(360, 640, 1.6, im, { view: 'side', mood: 'shout', arm: [60, -26], hold: G(0, 0, J.sword, 1.15, 1, 58) }, { run: 1, c: PALE }))}${line('M620,250 h120 M650,300 h90 M640,470 h100', 6, MID)}${J.dustT(180, 660)}`),
    // 17 항복 문서를 꺼내 보이는 용골대
    S(22, 22, 'dawn', [0.5, 0.35], () => `${ridge(260, MID, 0.35)}${J.ground(560)}${bust(yong, 330, 400, 2.7, { n: 1, view: 'q', mood: 'shout', arm: [70, -14], arm2: [8, 92], hold: doc(3) })}${bust(im, 940, 410, 2.5, { view: 'q', mood: 'wow', brow: 'sad', arm: [8, 90], arm2: [4, 92] }, -1)}`),
    // 18 칼을 거두고 하늘을 우러러
    S(24, 24, 'dusk', [0.5, 0.3], () => `${ridge(280, MID, 0.4)}${J.seaT(380, TAN)}${box('M-40,540 C300,510 900,520 1240,540 V900 H-40Z', PALE, 5)}${im(600, 650, 1.85, { n: 1, view: 'q', mood: 'cry', eyes: 'shut', mouth: 'open', tear: 1, hd: -20, lean: -5, arm: [34, 70], arm2: [-26, 74] })}${G(840, 640, J.sword, 1.2, 1, 82)}`),
    // 19 열어 준 길, 오늘의 치욕을 잊지 않겠다
    S(26, 26, 'dusk', [0.35, 0.35], () => `${ridge(270, MID, 0.45)}${J.seaT(340, TAN)}${march(560, 400, 6, 0.4, 1, 62)}${dim(sil(K, J.rides(1000, 410, 0.45, prince(0), {}, { c: 'K' })), 1)}${bust(im, 360, 440, 3, { n: 1, view: 'q', mood: 'glare', tear: 1, look: [1, 0], arm: [40, 34], arm2: [4, 92] })}`),
  ];
};
