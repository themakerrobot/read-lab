// 옥단춘전. 단계마다 시작하는 본문 줄 번호. 늙은 뱃사공의 눈으로 본 평양 대동강: 늘 물 위나 물가에서 올려다보고, 물에 불빛이 비침
// 사공 — 굽은 등에 짚 도롱이, 이마 수건, 짧은 흰 구레나룻, 맨발 / 이혈룡 — 찌그러진 갓과 기운 옅은 도포, 반듯한 눈썹, 짧은 염소수염(어사가 된 뒤 사모와 밤색 관복)
// 김진희 — 모난 큰 얼굴에 긴 검은 수염, 붉은 관복 / 옥단춘 — 큰머리에 떨잠, 동그스름한 얼굴, 누런 저고리에 옅은 치마와 검은 고름
import joseon from './kit-joseon.js';
export default (k) => {
  const J = joseon(k), { K, L, RED, N, G, S, TAN, MID, PALE, line, box, cap, rect, dot, oval, list, dim, doll, mk, bust, alt, sil, aura, shade, gloom, ridge, dopo, dopoB, gwan, gwanB } = J;
  // ── 인물 ──
  const straws = line('M-22,-88 l-8,18 M-10,-84 l-6,18 M4,-84 l2,18 M18,-88 l8,18 M-26,-60 l-8,18 M-10,-56 l-4,18 M8,-56 l4,18 M24,-60 l8,18 M-28,-28 l-6,18 M-8,-26 l-2,18 M12,-26 l4,18 M28,-28 l6,18', 3, MID);
  const sa = doll('사공', { top: 'cape', c: TAN, cb: PALE, c2: MID, bottom: 'bare', noshoe: 1, hat: 'towel', beard: 'full', bc: L, old: 1, w: 23, jaw: 0.7, bw: 27, leg: 58, tor: 88, roll: 1, over: '' });
  const rag = `${G(-9, -6, rect(-10, -9, 19, 17, TAN, 2.4), 1, 1, 8)}${G(11, -34, rect(-8, -7, 15, 14, L, 2.4), 1, 1, -10)}`;
  const iv = { w: 20.5, ch: 28, jaw: 0.4, beard: 'goat', brow2: 1, bw: 23 };
  const yi = mk('이혈룡', { ...iv, top: 'gown', c: PALE, c2: PALE, flare: 11, hat: J.badGat, foot: MID, thin: 1 }, { sl: PALE, ov: dopo(PALE, K, rag, 98, 21), ovB: dopoB(PALE, K, rag, 98, 21) });
  const yiN = yi.with({ c: L, c2: L, hat: J.topknot, thin: 0 }, { sl: L, ov: dopo(L, MID, '', 98, 21), ovB: dopoB(L, MID, '', 98, 21) });
  const yiE = mk('이혈룡', { ...iv, top: 'turu', c: MID, c2: L, hat: J.samo, foot: K }, { sl: MID, ov: gwan(MID), ovB: gwanB });
  const kim = mk('김진희', { top: 'turu', c: RED, c2: L, hat: J.samo, beard: 'long', w: 26, ch: 28, jaw: 1, fat: 0.6, bw: 30, brow2: 1, foot: K }, { sl: RED, ov: gwan(RED, L), ovB: gwanB });
  const ok = mk('옥단춘', { fem: 1, hair: 'jjok', hat: J.bigHair, c: TAN, c2: PALE, tie2: K, w: 22.5, ch: 23, flare: 29 }, { hatB: J.bigHairB });
  const guest = (i) => mk('', { top: 'gown', c: [TAN, MID, PALE][i % 3], c2: [TAN, MID, PALE][i % 3], flare: 13, hat: i % 2 ? 'gat' : J.samo, beard: ['tash', 'goat', 'pine'][i % 3], fat: 0.3 }, { sl: [TAN, MID, PALE][i % 3], ov: J.robe([TAN, MID, PALE][i % 3], L, K, 98, 24) });
  // ── 강과 누각 ──
  const river = (y, c = MID, y2 = 900) => `${box(`M-40,${y} H1240 V${y2} H-40Z`, c, 4)}${line(list(16, (i) => `M${((i * 233) % 1180) - 20},${y + 18 + ((i * 59) % Math.max(40, 660 - y))} h${44 + (i % 3) * 22} `), 3.6, c === PALE ? MID : TAN)}`;
  const shine = (x, y, n = 5, w = 70, c = L) => line(list(n, (i) => `M${x - w / 2 + ((i * 37) % 22) - 10},${y + i * 20} h${w - i * 8} `), 7, c);
  // 절벽 위 연광정: 처마 끝에 등
  const pavC = (x, y, s = 1, { lit = 1, g = '' } = {}) => G(x, y, `${box('M-330,130 C-320,40 -290,0 -250,-6 H250 C300,4 330,50 340,130Z', MID, 5)}${line('M-260,30 l20,40 M-140,20 l-10,60 M60,24 l16,50 M200,30 l-14,54', 4, K)}${lit ? aura(0, -150, 260, 0.75) : ''}${J.pav(0, 0, 1, g, { w: 220, hi: 46, roofC: K })}${lit ? list(5, (i) => J.lampB(-200 + i * 100, -168, 0.5)) : ''}`, s);
  const boat = (x, y, s, g = '', f = 1, c = K) => J.boat(x, y, s, { g, c }, f);
  const oar = `${line('M-9,-22 L46,112', 11)}${line('M-9,-22 L46,112', 5, TAN)}${box('M34,96 L60,160 L40,166 L24,104Z', TAN, 4)}`;
  const deckF = (y) => `${rect(-40, y, 1290, 22, MID, 5)}${line(list(14, (i) => `M${10 + i * 92},${y + 20} V${y + 90} `), 13)}${line(list(14, (i) => `M${10 + i * 92},${y + 20} V${y + 90} `), 6, RED)}${rect(-40, y + 86, 1290, 200, TAN, 5)}`;
  const inPav = (g = '', y = 470) => `${ridge(250, MID, 0.35)}${river(330, PALE)}${line(`M90,-20 V${y} M1110,-20 V${y}`, 38)}${line(`M90,-20 V${y} M1110,-20 V${y}`, 23, RED)}${rect(-30, -30, 1260, 66, MID, 6)}${box(`M-40,${y} H1240 V900 H-40Z`, TAN, 5)}${line(`M-40,${y + 40} H1240 M-40,${y + 96} H1240`, 3, MID)}${g}`;
  return [
    // 1 평생 노를 저은 늙은이
    S(0, 0, 'dusk', [0.6, 0.35], () => `${ridge(250, MID, 0.45)}${ridge(310, K, 0.3, 90)}${dim(pavC(1000, 300, 0.4, { lit: 0 }), 0.7)}${river(350, MID)}${shine(760, 380, 6, 120)}${boat(470, 560, 1.7, '')}${sa(520, 552, 1.5, { n: 1, view: 'q', mood: 'weary', lean: 8, arm: [50, 30], arm2: [58, 44], hold: oar })}${river(590, MID)}`),
    // 2 강을 덮은 풍악
    S(2, 2, 'night', [0.65, 0.35], () => `${ridge(300, K, 0.5)}${pavC(760, 350, 1.15, { g: sil(K, `${G(-120, -46, guest(0).at({ pose: 'sit' }).g, 0.36)}${G(0, -46, guest(1).at({ pose: 'sit' }).g, 0.4)}${G(110, -46, guest(3).at({ pose: 'sit' }).g, 0.36)}`) })}${river(480, K)}${list(5, (i) => shine(540 + i * 112, 500, 5, 60, i === 2 ? RED : TAN))}${boat(200, 620, 0.95, '', 1, MID)}${sa(210, 612, 0.85, { n: 1, view: 'q', hd: -16, mood: 'calm', arm: [44, 34], arm2: [50, 44], hold: oar })}`),
    // 3 한 스승 밑에서 언약하지 않았나
    S(3, 3, 'dusk', [0.5, 0.35], () => inPav(`${guest(1)(1010, 560, 1.15, { pose: 'sit', mood: 'smile' }, -1)}${guest(0)(620, 540, 1.05, { pose: 'sit', mood: 'wow' })}${J.dang(820, 560, 0.85)}${kim(820, 548, 1.45, { n: 1, pose: 'sit', mood: 'glare', arm: [50, 20], arm2: [30, 60], hold: J.cup(4, 8, 1) }, -1)}${J.feast(690, 640, 0.9)}${yi(300, 640, 1.5, { n: 1, view: 'q', mood: 'talk', brow: 'sad', arm: [58, 20], arm2: [26, 70] })}`)),
    // 4 쌀이라도 조금 꾸어 주게
    S(6, 7, 'dusk', [0.7, 0.35], () => `${ridge(260, MID, 0.35)}${line('M1080,-20 V600', 44)}${line('M1080,-20 V600', 28, RED)}${rect(540, 420, 700, 300, TAN, 6)}${line('M540,470 H1240 M540,530 H1240', 4, MID)}${kim(830, 780, 2.2, { n: 1, view: 'side', mood: 'shout', arm: [84, -12], arm2: [30, 70] }, -1)}${rect(540, 620, 700, 200, MID, 6)}${J.ground(630)}${yi(300, 648, 1.5, { n: 1, view: 'side', pose: 'kneel', mood: 'sad', hd: 6, arm: [56, 22], arm2: [58, 30], hold2: J.bowl(8, 14, 0.8) })}`),
    // 5 떨리는 손
    S(8, 8, 'dusk', [0.4, 0.4], () => `${river(330, MID)}${ridge(280, K, 0.3)}${shine(900, 350, 8, 160)}${bust(sa, 400, 430, 3.3, { n: 1, view: 'q', mood: 'worry', eyes: 'low', hd: 12, look: [0.6, 1], arm: [66, 40], arm2: [78, 34] })}${G(690, 503, `${line('M-300,150 L330,-110', 34)}${line('M-300,150 L330,-110', 21, TAN)}`)}${line('M596,500 l-20,-14 M600,630 l-22,12 M760,430 l16,-20', 6, RED)}`),
    // 6 던지는 척만 하고
    S(9, 9, 'dusk', [0.45, 0.4], () => `${river(300, MID)}${dim(ridge(260, K, 0.3), 1)}${pavC(1040, 400, 0.8)}${J.ground(500)}${boat(180, 520, 1)}${ok(780, 640, 1.5, { n: 1, view: 'side', mood: 'talk', arm: [64, 22], arm2: [30, 50], hold: J.pack(0, 34, 0.42, RED) }, -1)}${sa(520, 645, 1.45, { n: 1, view: 'q', mood: 'wow', brow: 'sad', lean: 10, arm: [50, 34], arm2: [52, 42] })}`),
    // 7 저런 사람이 강물 밑에 있어서야
    S(11, 11, 'night', [0.4, 0.4], () => `${J.moonT(330, 110, 42)}${ridge(290, K, 0.5)}${river(360, K)}${shine(330, 380, 9, 110)}${boat(420, 550, 1.45, G(-70, -40, yi.at({ pose: 'hug', mood: 'shut', hd: 20, hat: J.topknot }).g, 0.8), 1, MID)}${sa(520, 540, 1.2, { n: 1, view: 'q', mood: 'worry', arm: [44, 34], arm2: [52, 44], hold: oar })}${river(590, K)}${box('M820,900 V560 C900,500 1080,500 1240,520 V900Z', MID, 5)}${J.reed(840, 960, 600, 6)}${ok(1080, 640, 1.45, { n: 1, view: 'side', mood: 'calm', arm: [44, 0], arm2: [30, 60], hold: J.lampB(0, 0, 0.8) }, -1)}`),
    // 8 다시 하게 한 글공부, 남몰래 보낸 쌀
    S(13, 13, 'night', [0.4, 0.4], () => `${J.room('', { night: 1, y: 520 })}${aura(480, 380, 460, 0.85)}${J.books(120, 560, 8, 1.2)}${J.deung(560, 600, 1.2)}${yiN(330, 636, 1.5, { view: 'q', pose: 'sit', mood: 'calm', hd: 10, look: [0.6, 1], arm: [50, 40], arm2: [54, 34] })}${J.deskK(430, 646, 0.95, J.openBook(0, -54, 1.1))}${rect(800, 80, 300, 360, K, 8)}${cap('M806,340 Q950,300 1094,340 V436 H806Z', MID)}${J.choga(950, 380, 0.45, { lit: 1 })}${J.sack(880, 420, 0.5)}${J.sack(1010, 424, 0.5)}${ok(720, 640, 1.42, { view: 'side', mood: 'faint', pose: 'kneel', arm: [48, 50], arm2: [50, 44], hold: J.sack(14, 18, 0.45) })}`),
    // 9 이 은혜를 어찌 갚아야 하오
    S(15, 14, 'dawn', [0.55, 0.35], () => `${ridge(270, MID, 0.4)}${river(350, PALE)}${J.haze(380, 0.5, 4)}${J.ground(520)}${J.willow(1090, 560, 1.35, -1)}${yiN(430, 645, 1.62, { n: 1, view: 'side', mood: 'sad', hd: 12, arm: [46, 22], arm2: [48, 28], hat: 'gat' })}${ok(740, 645, 1.5, { n: 1, view: 'q', mood: 'faint', look: [0.6, 0], arm: [36, 40], arm2: [30, 50] }, -1)}`),
    // 10 그 거지 선비가 또
    S(17, 16, 'dusk', [0.55, 0.3], () => `${ridge(260, MID, 0.35)}${aura(600, 250, 460, 0.7)}${line('M330,-20 V424 M930,-20 V424', 34)}${line('M330,-20 V424 M930,-20 V424', 20, RED)}${rect(250, -30, 1000, 74, MID, 6)}${J.lampB(625, 44, 0.9)}${J.lampB(1060, 44, 0.9)}${yi(470, 500, 1.35, { n: 1, view: 'q', mood: 'calm', hd: -4, arm: [30, 50], arm2: [36, 44] })}${kim(780, 505, 1.42, { n: 1, view: 'q', mood: 'shout', lean: -6, arm: [76, 2], arm2: [30, 50] }, -1)}${rect(270, 330, 1000, 18, MID, 5)}${line(list(9, (i) => `M${300 + i * 112},346 V424 `), 12)}${line(list(9, (i) => `M${300 + i * 112},346 V424 `), 5, RED)}${rect(250, 420, 1000, 30, TAN, 5)}${box('M300,450 H1240 V640 H270 C250,560 270,500 300,450Z', MID, 5)}${line('M420,480 l-16,50 M640,470 l20,60 M860,490 l-14,44 M1060,470 l18,56', 4, K)}${river(570, MID)}${list(4, (i) => shine(480 + i * 170, 590, 4, 70, TAN))}${bust(sa, 150, 560, 2.5, { n: 1, view: 'q', mood: 'wow', hd: -14, arm: [30, 60], look: [1, -1] })}`),
    // 11 품에서 꺼내 든 무언가
    S(19, 18, 'dusk', [0.55, 0.4], () => `${gloom(0.15)}${aura(760, 330, 380, 0.9)}${bust(yi, 780, 390, 3.7, { view: 'q', mood: 'calm', arm: [-6, 40], arm2: [60, 78] }).replace(/<!--n:[^>]*-->/g, '')}${line('M728,556 q26,26 60,18', 8, RED)}${bust(sa, 210, 480, 2.5, { n: 1, view: 'q', mood: 'cry', eyes: 'tight', hd: 14, arm: [30, 60], arm2: [40, 64] })}${line('M110,570 Q210,610 320,560 M104,612 Q210,650 330,604', 11)}${line('M110,570 Q210,610 320,560 M104,612 Q210,650 330,604', 5, TAN)}`),
    // 12 암행어사 출또
    S(20, 19, 'day', [0.5, 0.4], () => inPav(`${aura(600, 270, 330, 0.95)}${sil(MID, `${guest(0)(180, 580, 1.2, { pose: 'run', arm: [50, -40], arm2: [-40, -30] }, -1)}${guest(1)(330, 560, 1.1, { pose: 'run' }, -1)}${guest(2)(900, 566, 1.15, { pose: 'run', arm: [50, -40] })}${guest(3)(1060, 590, 1.2, { pose: 'run' })}`)}${G(560, 640, J.soban(0, 0, 1), 1, 1, -150)}${J.bowl(420, 640, 0.9)}${G(760, 620, J.jug(0, 0, 1), 1, 1, 80)}${G(690, 520, J.bowl(0, 0, 0.8), 1, 1, 40)}${dot(500, 540, 11, RED, 3)}${dot(640, 560, 11, TAN, 3)}${dot(820, 650, 11, RED, 3)}${J.mapae(600, 290, 2.1, 0)}`)),
    // 13 나라의 법이 물을 것이네
    S(21, 20, 'day', [0.45, 0.35], () => `${ridge(230, MID, 0.35)}${river(320, PALE)}${J.ground(480)}${yiE(760, 645, 1.75, { n: 1, view: 'side', mood: 'sad', brow: 'soft', arm: [40, 50], arm2: [24, 78] }, -1)}${kim(400, 648, 1.42, { view: 'side', pose: 'kneel', mood: 'sad', hd: 30, hat: J.topknot, arm: [40, 60], arm2: [44, 56] })}${G(250, 640, J.samo, 1.3, 1, -20)}${J.yeok(0)(1040, 640, 1.45, { view: 'q', hold: J.spearT(230, 140), arm: [34, 30] }, -1)}${boat(180, 420, 0.6)}`),
    // 14 깨진 우정
    S(22, 21, 'dusk', [0.6, 0.35], () => `${ridge(260, MID, 0.4)}${river(330, MID)}${shine(820, 350, 7, 130)}${sil(K, `${yiE(760, 480, 0.62, { view: 'back' })}${ok(850, 480, 0.58, { view: 'back' })}`)}${box('M520,552 C590,480 800,462 1240,476 V560 H520Z', MID, 4)}${deckF(560)}${G(300, 552, `${box('M-90,0 C-100,-60 -40,-84 -8,-80 L6,-52 L-12,-30 L4,0Z', L, 6)}${line('M-70,-20 q20,-34 50,-36', 4, MID)}`)}${G(430, 556, `${box('M-24,0 L-34,-28 L-18,-50 L-28,-78 C20,-86 84,-56 76,0Z', L, 6)}${line('M10,-60 q30,8 40,36', 4, MID)}`, 1, 1, 7)}`),
    // 15 사람 보는 눈
    S(25, 23, 'dusk', [0.7, 0.4], () => `${ridge(260, K, 0.35)}${river(320, MID)}${aura(860, 330, 260, 0.9)}${shine(860, 340, 13, 190)}${boat(600, 470, 0.95, '')}${sa(620, 462, 0.9, { n: 1, view: 'back', arm: [50, 36], arm2: [30, 50] })}${G(676, 420, oar, 0.8)}${river(496, MID)}${shine(860, 510, 5, 90)}${J.reed(-10, 260, 680, 14)}${J.bird(420, 130)}${J.bird(500, 100, 0.8)}${J.bird(350, 170, 0.7)}`),
  ];
};
