// 로미오와 줄리엣 3화. ko·en: 단계마다 시작하는 본문 줄 번호. 촛불과 납골당의 어둠, 끝은 새벽빛. 인물 코드는 1·2화와 같음
// 죽음은 촛불, 빈 약병, 떨어진 장미로만 나타냄
import shake from './kit-shake.js';
export default (k) => {
  const S = shake(k), { K, L, RED, A, G, N, P, SC, TAN, MID, PALE, HT, line, box, cap, rect, dot, oval, list, dim, bust, cam, aura, shade, gloom, sil, alt, man, lady, friar, nurse, plain, archR, blocksS, crenel, towerS, banner, balustr, torch, torchH, candel, chandel, hallR, piazza, townI, cyp, stairsS, crypt, tomb, bedC, vine, bud, rose, sword, swordH, dagger, daggerG, letter, vial, vialG, purse, lie, vign, heads, casa, campan, moonT } = S;
  const one = (n, sky, light, f) => SC([n], [n], sky, light, f);
  // ── 인물(1~3화 모두 같은 코드) ──
  const RH = line('M-19,-27 q-9,24 -4,46 M-9,-34 q-12,14 -10,28 M14,-34 q8,8 9,18', 2.2, PALE);
  const ro = man('로미오', { c: PALE, puff: L, cloak: TAN, c2: MID, hair: 'bob', hc: MID, collar: 'flat', bw: 23, w: 21, ch: 26, jaw: 0.3, belt: K, hat: RH });
  const ju = lady('줄리엣', { c: L, puff: PALE, sash: RED, hair: 'long', leg: 58, tor: 84, bw: 19, w: 21, ch: 24, hat: HT.pearl(), flare: 32 });
  const ty = man('티볼트', { c: K, puff: RED, c2: K, hair: 'part', beard: 'jebi goat', jaw: 0.7, w: 20, ch: 30, thin: 1, brow: 'mad', collar: 'high', belt: TAN, sword: 1, foot: MID, hat: HT.beret(K, 0) });
  const me = man('머큐쇼', { c: TAN, puff: MID, c2: PALE, hair: 'shag', nose: 'big', w: 21, ch: 28, collar: 'ruff', leg: 72, foot: MID, hat: HT.beret(MID, L) });
  const pr = man('영주', { fit: 'robe', c: MID, fur: L, collar: 'chain', beard: 'full', hair: 'crop', w: 23, jaw: 0.8, leg: 73, tor: 100, bw: 28, hat: HT.coronet() });
  const la = friar('로런스', { c: TAN, hc: L, beard: 'long', bc: L, old: 1, w: 23, ch: 25 });
  const nu = nurse('유모', { flush: 0.4 });
  const ca = man('캐풀렛', { fit: 'robe', c: K, fur: PALE, collar: 'flat', hair: 'bald', hc: L, beard: 'tash goat', bc: L, old: 1, fat: 0.8, w: 26, ch: 25, jaw: 0.9, bw: 29, leg: 62, hat: HT.beret(MID, 0) });
  const mo = man('', { fit: 'robe', c: PALE, lap: L, collar: 'high', hair: 'part', hc: L, beard: 'goat', bc: L, old: 1, thin: 1, w: 20, ch: 30, belt: MID });
  const pa = man('', { c: L, puff: PALE, c2: PALE, hair: 'part', hc: TAN, collar: 'ruff', cloak: MID, foot: TAN });
  const guard = man('', { fit: 'armor', c: TAN, c2: MID, hat: HT.helm('', PALE) });
  // 싸우는 하인: 한 색 그림자
  const fig = (c, x, y, s, o, f = 1) => sil(c, (c === K ? ty : me)(x, y, s, { cloak: 0, ...o }, f));
  const tree = (x, y, s = 1) => G(x, y, `${line('M0,0 C-10,-60 16,-110 -4,-190 M2,-96 L58,-160 M-2,-130 L-60,-186', 17)}${S.fluff([[-70, -206, 50], [-14, -256, 58], [54, -240, 54], [96, -190, 44], [10, -200, 44]], MID)}${[[-80, -200], [-40, -240], [0, -276], [30, -214], [70, -250], [100, -186], [-20, -196]].map(([a, b]) => dot(a, b, 8, L, 2.6)).join('')}`, s);
  const cell = (c = TAN) => `${blocksS(c, 580)}${cap('M-40,580 H1240 V740 H-40Z', MID)}${line('M-40,580 H1240', 6)}`;
  const vt = (s = 1) => G(6, 34, vialG, s);
  const jw = ju.with({ hat: HT.pearl() + HT.veil(L) });
  const lantern = G(0, 34, `${aura(0, 0, 90, 0.9)}${rect(-15, -22, 30, 44, L, 4)}${S.flameS(0, 14, 0.5)}${box('M-19,-22 L0,-40 L19,-22Z', K, 3)}`);
  const vault = () => `${crypt(MID)}${gloom(0.12)}`;
  const guards = (y, c) => dim(sil(c, [150, 300, 900, 1050].map((x) => guard(x, y, 1.2, { view: 'back' })).join('')), 0.7);
  return [
    // 1 아버지 앞에 무릎 꿇은 줄리엣
    one(0, 'dusk', [0.5, 0.35], () => `${hallR({ n: 4, c: TAN, out: PALE })}${torch(280, 230, 0.9)}${torch(920, 230, 0.9)}${ca(760, 650, 1.7, { n: 1, mood: 'shout', mouth: 'open', brow: 'mad', arm: [74, -34], arm2: [20, 60] }, -1)}${ju(420, 660, 1.6, { n: 1, pose: 'kneel', mood: 'sad', mouth: 'open', look: [1, -1], arm: [44, -2], arm2: [50, 6] })}`),
    // 2 등을 돌린 줄리엣과 유모
    one(3, 'late', [0.35, 0.35], () => `${plain('M-40,-20 H1240 V580 H-40Z', TAN)}${archR(160, 460, 200, 370, L, 7)}${line('M160,90 V460 M62,260 H258', 5)}${cap('M-40,580 H1240 V740 H-40Z', MID)}${line('M-40,580 H1240', 6)}${rect(930, 170, 210, 412, MID, 7)}${box('M930,170 L860,200 V640 L930,582Z', K, 6)}${bust(ju, 420, 400, 3, { view: 'q', mood: 'sad', eyes: 'dot', brow: 'mad', arm: [10, 80], arm2: [30, 80] }, -1)}${nu(740, 640, 1.5, { n: 1, mood: 'worry', mouth: 'open', arm: [44, 14], arm2: [50, 24] }, -1)}`),
    // 3 약병을 내미는 신부
    one(5, 'night', [0.5, 0.4], () => `${cell(MID)}${gloom(0.1)}${aura(610, 340, 360, 0.95)}${bust(la, 270, 430, 2.9, { n: 1, view: 'q', mood: 'worry', mouth: 'open', arm: [84, 2], eb: -1, hold: vt(1.1) })}${bust(ju, 940, 450, 2.8, { n: 1, view: 'side', mood: 'calm', brow: 'mad', mouth: 'open', arm: [64, 30], arm2: [60, 40] }, -1)}`),
    // 4 홀로 앉은 혼례 전날 밤
    one(8, 'night', [0.42, 0.45], () => `${plain('M-40,-20 H1240 V590 H-40Z', MID)}${aura(520, 400, 420, 0.95)}${dim(sil(K, G(960, 610, bust(ju, 0, -170, 3.4, { view: 'side', cloak: 0, puff: 0, arm: [40, 6], hold: vt(1) }))), 0.5)}${cap('M-40,590 H1240 V740 H-40Z', K)}${bedC(90, 660, 1.05, { c: TAN })}${ju(620, 660, 1.6, { view: 'side', pose: 'stool', mood: 'worry', brow: 'sad', look: [0.6, 0.4], arm: [48, -4], hold: vt(0.8), arm2: [40, 50] })}${rect(440, 540, 100, 14, TAN, 5)}${line('M456,554 V660 M526,554 V660', 9)}${S.candle(490, 540, 1)}`),
    // 5 장례 노래로 바뀐 아침
    one(9, 'dawn', [0.5, 0.35], () => `${plain('M-40,-20 H1240 V580 H-40Z', PALE)}${bedC(600, 580, 1.15, { c: PALE, who: G(0, 0, lie(jw, 150, -112, 0.94)) })}${cap('M-40,580 H1240 V740 H-40Z', TAN)}${line('M-40,580 H1240', 6)}${list(8, (i) => G(150 + i * 130, 612 + ((i * 37) % 40), box('M0,0 q-14,-10 -8,-18 q16,-2 20,10Z', i % 3 ? L : RED, 2.6)))}${nu(330, 670, 1.45, { mood: 'cry', tear: 1, arm: [14, -10], arm2: [40, 40] })}${ca(890, 675, 1.5, { mood: 'sad', eyes: 'shut', hd: 14, hat: '', hold2: '', arm: [30, 60], arm2: [34, 66] }, -1)}${man('', { c: MID, c2: PALE, hair: 'part', collar: 'flat' })(1070, 675, 1.4, { mood: 'sad', eyes: 'low', hd: 12, arm: [30, 70], hold: S.lute(6, 60, 0.7, 160) }, -1)}`),
    // 6 갇힌 수도사와 가지 못한 편지
    one(10, 'dusk', [0.5, 0.45], () => `${plain('M-40,-20 H1240 V740 H-40Z', TAN)}${line(list(9, (j) => `M-40,${30 + j * 76} H1240 `), 2.6, MID)}${rect(360, 60, 480, 420, L, 8)}${friar('', { c: MID, hc: K, w: 21, ch: 27 })(560, 860, 2.1, { mood: 'worry', arm: [70, 26], arm2: [40, 60], hold: letter(30, -6, 0.95, -4) })}${line('M440,60 V480 M520,60 V480 M600,60 V480 M680,60 V480 M760,60 V480', 13)}${line('M360,200 H840 M360,340 H840', 10)}${plain('M350,484 H850 V740 H350Z', TAN)}${line('M350,562 H850 M350,638 H850', 2.6, MID)}${rect(340, 480, 520, 26, PALE, 6)}${box('M200,560 L1000,520 V560 L200,602Z', MID, 6)}${line('M240,576 l18,-2 M940,538 l18,-2', 9, L)}`),
    // 7 별에 맞서는 로미오
    one(11, 'night', [0.5, 0.3], () => `${S.stars(30, 330)}${dim(townI(560, { bell: 220 }), 0.4)}${box('M-40,560 C300,540 800,570 1240,550 V900 H-40Z', K, 5)}${aura(560, 330, 260, 0.35)}${ro(560, 650, 1.9, { n: 1, view: 'q', mood: 'angry', mouth: 'open', tear: 1, look: [0.6, -1], hd: -12, arm: [48, -58], arm2: [20, 74] })}${man('', { c: TAN, c2: MID, hair: 'crop', collar: 'flat', cloak: MID })(860, 650, 1.35, { mood: 'sad', eyes: 'low', hd: 14, arm: [20, 50], hold: '', arm2: [24, 56] }, -1)}`),
    // 8 가난한 약제사의 가게
    one(13, 'late', [0.5, 0.45], () => `${plain('M-40,-20 H1240 V740 H-40Z', MID)}${list(2, (j) => rect(120, 170 + j * 130, 960, 16, TAN, 5) + list(9, (i) => ((i + j * 2) % 4 === 3 ? '' : i % 2 ? S.jar(190 + i * 106, 170 + j * 130, 0.95, TAN) : S.flask(190 + i * 106, 170 + j * 130, 0.9, PALE))))}${aura(620, 480, 260, 0.9)}${box('M-40,560 H1240 V740 H-40Z', PALE, 6)}${S.palm(700, 500, 1.15, TAN, -1)}${vial(690, 466, 1.5)}${S.palm(400, 510, 1.15, PALE)}${[[384, 480], [420, 484], [402, 462], [436, 466]].map(([a, b]) => S.coin(a, b, 17)).join('')}`),
    // 9 납골당 앞의 밤
    one(14, 'night', [0.5, 0.35], () => `${S.stars(12, 150)}${cyp(120, 600, 1.4, K)}${cyp(1090, 600, 1.4, K)}${rect(330, 190, 540, 420, TAN, 7)}${box('M290,194 L600,60 L910,194Z', PALE, 7)}${archR(600, 610, 220, 340, K, 9)}${dot(600, 140, 20, MID, 5)}${stairsS(600, 640, 1, 420, 30)}${box('M-40,596 H1240 V900 H-40Z', MID, 5)}${aura(664, 350, 170, 0.7)}${ro(600, 612, 1.15, { view: 'back', arm: [50, -26], hold: torchH })}${sword(180, 652, 1.3, 80)}${[[920, 634, 60], [970, 650, 84], [890, 656, 100]].map(([a, b, r]) => rose(a, b, 0.8, r)).join('')}${G(400, 650, HT.beret(PALE, L), 1.2, 1, 8)}`),
    // 10 잠든 듯 누운 줄리엣
    one(15, 'night', [0.4, 0.4], () => `${vault()}${aura(330, 330, 400, 0.95)}${tomb(740, 640, 1.35, lie(jw, 160, -106, 1.02))}${ro(260, 660, 1.65, { n: 1, mood: 'sad', mouth: 'open', eyes: 'low', arm: [62, 4], hold: G(0, 4, S.candle(0, 2, 0.8)), arm2: [30, 60] })}`),
    // 11 곁에 앉은 로미오와 뛰어오는 등불
    one(17, 'night', [0.35, 0.4], () => `${vault()}${stairsS(1080, 640, 6, 420, 44, TAN)}${archR(1080, 376, 170, 250, PALE, 7)}${la(1080, 376, 0.72, { pose: 'run', mood: 'worry', arm: [50, 10], hold: lantern }, -1)}${aura(300, 380, 330, 0.9)}${tomb(480, 640, 1.3, lie(jw, 160, -106, 1.02))}${S.candle(236, 498, 0.9)}${ro(815, 655, 1.45, { n: 1, pose: 'hug', view: 'q', mood: 'shut', hd: 16, mouth: 'open', arm: [40, 50], arm2: [50, 40] }, -1)}${vial(640, 664, 1, 84, 0)}`),
    // 12 눈을 뜬 줄리엣과 재촉하는 신부
    one(19, 'night', [0.5, 0.4], () => `${vault()}${aura(640, 330, 380, 0.9)}${tomb(400, 650, 1.3, '')}${ju(330, 512, 1.4, { n: 0, pose: 'hug', hip: [0, -16], feet: [[70, 0], [80, 0]], mood: 'wow', eyes: 'dot', look: [1, 0], arm: [40, 60], arm2: [46, 60] })}${la(830, 655, 1.65, { n: 1, mood: 'wow', eyes: 'dot', brow: 'sad', mouth: 'open', lean: 8, arm: [76, -14], arm2: [10, 50], hold2: lantern }, -1)}${archR(1110, 580, 190, 380, PALE, 7)}${sil(MID, guard(1080, 578, 0.95, { hat: HT.helm(), arm: [30, 30], hold: line('M0,-160 V130', 6) }, -1) + guard(1150, 578, 0.9, {}, -1))}`),
    // 13 홀로 남은 줄리엣과 빈 약병
    one(21, 'night', [0.5, 0.42], () => `${vault()}${gloom(0.12)}${aura(610, 440, 330, 0.95)}${ju(520, 670, 1.8, { n: 1, view: 'q', pose: 'kneel', mood: 'sad', eyes: 'low', mouth: 'open', hd: 16, arm: [40, 36], arm2: [46, 40], hold2: G(4, 30, vialG.replace(/<path[^>]*C22,-6[^>]*\/>/, ''), 0.9) })}${S.candle(780, 650, 1.3)}${dagger(890, 632, 1.3, 82)}${rose(360, 640, 1, -84)}${plain('M960,740 C940,690 1000,660 1100,664 L1240,650 V740Z', TAN)}`),
    // 14 날이 밝은 납골당
    one(23, 'dawn', [0.5, 0.35], () => `${blocksS(PALE, 560, TAN)}${archR(600, 560, 420, 500, L, 9)}${aura(600, 300, 380, 0.98)}${dim(sil(MID, [[330, 0], [400, 1], [800, 0], [870, 1]].map(([x, i]) => (i ? nu : pa)(x, 562, 0.95, { cloak: 0, hd: 12 }, x < 600 ? 1 : -1)).join('')), 0.8)}${S.beam(470, 70, 240, 480, 40, 0.5)}${tomb(600, 610, 1.1, `${box('M-190,-108 C-170,-150 -140,-150 -120,-140 C-40,-170 60,-150 120,-138 C160,-134 190,-124 200,-108Z', L, 5)}${line('M-120,-138 C-100,-124 -110,-114 -106,-110 M0,-154 C20,-134 4,-120 14,-110 M110,-138 q14,14 8,28', 2.6, MID)}${rose(-10, -146, 0.7, 80)}`)}${pr(980, 650, 1.6, { n: 1, mood: 'sad', mouth: 'open', arm: [62, 20], arm2: [20, 60] }, -1)}${la(200, 650, 1.5, { mood: 'sad', eyes: 'shut', hd: 12, arm: [34, 10], arm2: [38, 14] })}${S.candle(330, 620, 0.9, 0)}`),
    // 15 손을 맞잡은 두 아버지
    one(26, 'dawn', [0.5, 0.35], () => `${dim(townI(520, { bell: 600 }), 0.35)}${aura(600, 300, 400, 0.9)}${bust(ca, 260, 420, 2.7, { n: 1, mood: 'sad', eyes: 'low', mouth: 'open', tear: 1, hat: '', arm: [120, 28], eb: -1 })}${bust(mo, 930, 420, 2.7, { mood: 'sad', eyes: 'low', arm: [120, 28], eb: -1 }, -1)}`),
    // 16 슬픈 평화
    one(27, 'dawn', [0.5, 0.3], () => `${dim(townI(440, { bell: 210 }), 0.55)}${piazza(460, L)}${aura(600, 230, 330, 0.9)}${rect(440, 420, 320, 130, PALE, 6)}${rect(410, 540, 380, 30, PALE, 6)}${sil(TAN, '')}${(() => { const g = (s) => s.replace(new RegExp(L, 'g'), PALE).replace(new RegExp(RED, 'g'), PALE).replace(new RegExp(MID, 'g'), TAN); return g(ro(550, 420, 1.05, { view: 'side', eyes: 'shut', arm: [50, 30] })) + g(ju(655, 420, 1.05, { view: 'side', eyes: 'shut', arm: [52, 24] }, -1)); })()}${vine(430, 560, 130, 22)}${rose(520, 580, 0.8, 80)}${rose(640, 584, 0.8, 96)}${pr(960, 640, 1.4, { n: 1, mood: 'sad', eyes: 'low', mouth: 'open', arm: [30, 30], arm2: [34, 36] }, -1)}${ca(180, 650, 1.3, { view: 'back', hat: '' })}${mo(290, 650, 1.35, { view: 'back' })}`),
  ];
};
