// 로미오와 줄리엣 2화. ko·en: 단계마다 시작하는 본문 줄 번호. 한낮의 뜨거운 광장과 짧은 밤. 인물 코드는 1화와 같음
// 로런스 — 깎은 정수리의 흰 머리, 흰 긴 수염, 옅은 수도복 / 머큐쇼 — 깃털 모자, 더벅머리, 주름 깃, 껑충한 다리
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
  const well = (x, y, s = 1) => G(x, y, `${line('M-66,-60 V-210 M66,-60 V-210', 9)}${box('M-92,-200 L0,-262 L92,-200Z', MID, 5)}${line('M0,-204 V-120', 3)}${rect(-14, -124, 28, 24, TAN, 3.4)}${S.well(0, 0, 1.1)}`, s);
  const lc = ju.with({ c: K, c2: K, st: PALE, sash: '', hat: HT.veil(PALE), leg: 63, tor: 88, bw: 22, hair: 'jjok' });
  const herbs = (x, y, n = 5) => list(n, (i) => G(x + i * 44, y, line('M0,0 V26', 3) + box('M-5,24 C-8,44 -20,66 -17,82 Q0,94 17,82 C20,66 8,44 5,24Z', i % 2 ? PALE : TAN, 3.4) + line('M-2,34 L-7,76 M2,34 L7,76', 2, K)));
  const cell = (c = TAN) => `${blocksS(c, 580)}${cap('M-40,580 H1240 V740 H-40Z', MID)}${line('M-40,580 H1240', 6)}`;
  return [
    // 1 장미가 남은 새벽 발코니
    one(0, 'dawn', [0.3, 0.35], () => `${dim(townI(520, { bell: 330 }), 0.4)}${rect(560, -20, 680, 780, PALE, 6)}${archR(900, 480, 260, 420, TAN, 8)}${line('M900,60 V480', 5)}${balustr(620, 1240, 500, 1.6, L)}${rect(560, 484, 700, 28, L, 5)}${rect(560, 512, 700, 260, TAN, 5)}${vine(620, 740, 220, 34)}${rose(760, 408, 1.1, 78)}${box('M-40,560 C200,540 400,580 560,566 V900 H-40Z', TAN, 5)}${ro(250, 640, 1.15, { view: 'back', pose: 'walk' })}`),
    // 2 약초밭의 신부와 로미오
    one(1, 'dawn', [0.7, 0.35], () => `${aura(960, 200, 330, 0.9)}${dim(S.ridge(330, TAN, 0.7), 0.8)}${casa(60, 420, 190, 160, PALE, MID)}${campan(300, 420, 280, PALE)}${box('M-40,420 H1240 V900 H-40Z', PALE, 5)}${list(4, (r) => list(14, (i) => (r > 1 && i > 5 && i < 11 ? '' : G(40 + i * 86 + r * 20, 470 + r * 54, line('M0,0 q-4,-16 -14,-24 M0,0 V-34 M0,0 q4,-16 14,-22', 4, r % 2 ? K : MID)))))}${la(480, 650, 1.6, { n: 1, mood: 'wow', eyes: 'dot', brow: 'up', mouth: 'open', arm: [40, 0], arm2: [36, 60], hold2: G(4, 20, S.greens + box('M-34,-26 H34 L26,12 H-26Z', TAN, 4) + line('M-30,-26 C-24,-70 24,-70 30,-26', 4.4)) })}${ro(790, 650, 1.55, { n: 1, mood: 'smile', mouth: 'open', arm: [50, 24], arm2: [24, 20] }, -1)}`),
    // 3 두 손을 맞잡은 혼례
    one(5, 'day', [0.5, 0.35], () => `${blocksS(PALE, 560, TAN)}${archR(600, 560, 330, 500, L, 9)}${aura(600, 260, 330, 0.98)}${rect(440, 420, 320, 26, L, 5)}${rect(460, 446, 280, 114, TAN, 5)}${[[220, 560], [980, 560]].map(([x, y]) => candel(x, y, 1.3)).join('')}${S.checker(560, PALE, TAN)}${la(600, 560, 1.35, { view: 'front', mood: 'faint', arm: [46, -6], arm2: [-46, -6] })}${ro(440, 660, 1.45, { view: 'side', mood: 'faint', arm: [82, 30], eb: -1 })}${ju(740, 660, 1.45, { view: 'side', mood: 'faint', arm: [92, 14], eb: -1 }, -1)}`),
    // 4 그늘에 기댄 머큐쇼
    one(6, 'day', [0.7, 0.3], () => `${townI(400, { o: 0.45, bell: 900 })}${piazza(410, L)}${rect(-40, -20, 420, 560, TAN, 6)}${archR(170, 540, 190, 320, MID, 7)}${plain('M-40,540 H380 L560,740 H-40Z', MID, 0.55)}${well(900, 540, 0.9)}${me(400, 650, 1.65, { mood: 'laugh', lean: -8, feet: [[34, 0], [58, 0]], arm: [56, -8], arm2: [-20, 60] })}${sil(MID, man('', { c: TAN, c2: PALE, hair: 'part' })(690, 630, 1.4, { mood: 'laugh', arm: [16, 40] }, -1))}`),
    // 5 무리를 이끌고 온 티볼트
    one(7, 'day', [0.5, 0.25], () => `${dim(townI(360, { bell: 0 }), 0.35)}${piazza(380, PALE)}${dim(sil(MID, [[250, 1.35], [420, 1.5], [800, 1.5], [970, 1.35]].map(([x, s], i) => man('', { fit: i % 2 ? 'tunic' : 'doublet', hat: i % 2 ? HT.cap0() : HT.beret() })(x, 600, s, { view: 'front', arm: [40, 60], arm2: [-40, 60] })).join('')), 0.85)}${plain('M520,690 L300,740 H420 L700,690Z', K, 0.45)}${ty(600, 690, 1.95, { n: 1, view: 'front', mood: 'glare', mouth: 'open', arm: [74, 20], hold: swordH(28), arm2: [-46, 52] })}`),
    // 6 칼을 뽑지 않는 로미오, 앞으로 나서는 머큐쇼
    one(9, 'day', [0.4, 0.35], () => `${townI(420, { o: 0.45, bell: 180 })}${piazza(440, L)}${ty(1010, 640, 1.45, { mood: 'glare', arm: [54, 30], hold: swordH(-14) }, -1)}${ro(700, 650, 1.55, { n: 1, mood: 'worry', mouth: 'open', arm: [58, 34], arm2: [44, 50] })}${me(390, 660, 1.6, { n: 1, view: 'side', pose: 'walk', mood: 'angry', mouth: 'open', arm: [62, -34], hold: swordH(22), arm2: [-20, 60] })}`),
    // 7 벽에 비친 세 그림자
    one(11, 'dusk', [0.5, 0.35], () => `${blocksS(PALE, 620, TAN)}${archR(100, 620, 170, 360, TAN, 6)}${archR(1100, 620, 170, 360, TAN, 6)}${dim(sil(K, `${me(350, 640, 1.75, { view: 'side', cloak: 0, arm: [48, -20], hold: swordH(16), arm2: [-24, 64] })}${ro(610, 640, 1.65, { view: 'front', cloak: 0, arm: [84, 0], arm2: [-84, 0], hat: '' })}${ty(900, 640, 1.75, { view: 'side', front: '', arm: [80, 56], hold: swordH(92, 1.1), arm2: [-30, 60], lean: 14, feet: [[-34, 0], [34, 0]] }, -1)}`), 0.72)}${cap('M-40,620 H1240 V740 H-40Z', MID)}${line('M-40,620 H1240', 6)}`),
    // 8 친구에게 기댄 머큐쇼
    one(13, 'dusk', [0.45, 0.4], () => `${dim(townI(400, { bell: 0 }), 0.35)}${piazza(430, PALE)}${well(1000, 560, 1)}${man('', { c: PALE, c2: TAN, hair: 'part', collar: 'flat' })(380, 640, 1.5, { mood: 'sad', lean: 10, arm: [50, 40] })}${me(520, 660, 1.6, { n: 1, pose: 'sit', lean: -12, mood: 'weary', brow: 'sad', eyes: 'dot', mouth: 'open', arm: [4, 40], arm2: [22, 34], hat: '' })}${G(700, 650, HT.beret(MID, L), 1.6, 1, 10)}${ro(800, 650, 1.5, { pose: 'kneel', mood: 'sad', eyes: 'low', arm: [54, 40], arm2: [56, 50] }, -1)}${sword(610, 684, 1, 86)}`),
    // 9 남겨진 깃털 모자
    one(15, 'dusk', [0.75, 0.3], () => `${aura(980, 220, 360, 0.95)}${dim(townI(350, { bell: 700 }), 0.5)}${piazza(370, TAN)}${plain('M560,650 L-40,560 V640 L520,690Z', K, 0.4)}${ro(640, 670, 1.85, { n: 1, view: 'q', pose: 'kneel', mood: 'cry', eyes: 'low', brow: 'mad', mouth: 'open', hd: 12, arm: [46, 58], arm2: [50, 62], hold2: G(14, 22, HT.beret(MID, L), 1.2, 1, 8) })}`),
    // 10 쓰러진 칼과 긴 그림자
    one(17, 'late', [0.7, 0.3], () => `${aura(900, 210, 330, 0.9)}${dim(townI(330, { bell: 210 }), 0.45)}${piazza(350, TAN)}${ro(880, 470, 0.95, { n: 1, view: 'front', mood: 'wow', eyes: 'dot', brow: 'sad', mouth: 'open', arm: [36, 76], arm2: [-36, 76] })}${sword(850, 500, 0.6, 60)}${plain('M850,472 L300,720 H520 L910,472Z', K, 0.42)}${sword(300, 610, 2.3, 74)}${G(700, 620, HT.beret(K, 0), 2.1, 1, 14)}`),
    // 11 두 집안 사이의 영주
    one(19, 'dusk', [0.5, 0.3], () => `${townI(400, { o: 0.4, bell: 0 })}${piazza(430, PALE)}${stairsS(600, 560, 3, 420, 26)}${pr(600, 482, 1.3, { n: 1, view: 'front', mood: 'calm', brow: 'sad', mouth: 'open', arm: [54, -34], arm2: [-34, 78] })}${ca(200, 660, 1.5, { mood: 'angry' })}${lc(340, 650, 1.45, { mood: 'cry', arm: [70, -10], arm2: [54, 10] })}${mo(1000, 660, 1.5, { mood: 'sad', arm: [34, 20], arm2: [36, 30] }, -1)}${lc.with({ c: TAN, c2: TAN, hat: HT.veil(L) })(860, 650, 1.4, { mood: 'sad', eyes: 'low', arm: [16, 14], arm2: [22, 20] }, -1)}${guard(80, 640, 1.35, { arm: [30, 30], hold: line('M0,-190 V160', 6) })}${guard(1130, 640, 1.35, { arm: [30, 30], hold: line('M0,-190 V160', 6) }, -1)}`),
    // 12 방바닥에 주저앉은 줄리엣
    one(22, 'late', [0.3, 0.3], () => `${plain('M-40,-20 H1240 V560 H-40Z', TAN)}${archR(270, 460, 230, 380, L, 8)}${line('M270,84 V460 M156,250 H384', 5)}${S.beam(180, 200, 180, 480, 260, 0.35)}${cap('M-40,560 H1240 V740 H-40Z', MID)}${line('M-40,560 H1240', 6)}${bedC(1000, 620, 0.95, { c: MID })}${ju(590, 660, 1.7, { n: 1, pose: 'kneel', mood: 'cry', eyes: 'shut', mouth: 'open', tear: 1, hd: 14, arm: [18, 10], arm2: [26, 60] }, -1)}`),
    // 13 신부의 방에 숨은 로미오
    one(24, 'night', [0.4, 0.4], () => `${cell(MID)}${gloom(0.12)}${archR(1040, 330, 120, 190, K, 6)}${list(4, (i) => dot(1006 + i * 24, 180 + ((i * 43) % 100), 4, L))}${line('M40,50 H350', 12)}${line('M40,50 H350', 5, TAN)}${herbs(84, 50, 6)}${aura(560, 370, 330, 0.95)}${rect(470, 520, 220, 18, TAN, 5)}${line('M490,538 V650 M670,538 V650', 11)}${candel(640, 520, 0.8)}${la(380, 650, 1.6, { n: 1, mood: 'worry', mouth: 'open', arm: [60, 0], arm2: [36, 40] })}${ro(830, 650, 1.55, { pose: 'hug', mood: 'sad', eyes: 'low', hd: 10 }, -1)}`),
    // 14 종달새 우는 새벽의 작별
    one(26, 'dawn', [0.6, 0.35], () => `${aura(620, 330, 420, 0.98)}${dim(townI(520, { bell: 420 }), 0.35)}${list(4, (i) => plain(`M-40,${440 + i * 24} Q600,${420 + i * 26} 1240,${444 + i * 22} V${456 + i * 24} Q600,${434 + i * 26} -40,${452 + i * 24}Z`, TAN, 0.4))}${S.bird(500, 130, 0.9)}${S.bird(590, 90, 0.6)}${P(`M-40,-20 H1240 V760 H-40Z M250,600 V330 A330,300 0 0 1 950,330 V600Z`, `fill="${K}" fill-rule="evenodd"`)}${sil(K, ju(700, 600, 1.35, { view: 'side', arm: [70, 30], hd: 8 }, -1) + ro(470, 600, 1.4, { view: 'side', arm: [82, 20], hd: 6 }))}`),
    // 15 아무것도 모르는 캐풀렛
    one(27, 'dusk', [0.35, 0.35], () => `${hallR({ n: 4, c: TAN, out: PALE })}${ca(330, 650, 1.6, { mood: 'smile', arm: [60, -40], arm2: [30, 40] })}${pa(520, 650, 1.5, { mood: 'faint', arm: [20, 40], hat: HT.beret(PALE, L) }, -1)}${rect(720, -20, 80, 780, PALE, 6)}${line('M746,-20 V740 M772,-20 V740', 3, MID)}${plain('M800,-20 H1240 V740 H800Z', K, 0.4)}${ju(980, 650, 1.5, { mood: 'sad', eyes: 'low', hd: 12, arm: [16, 6], arm2: [22, 14] }, -1)}`),
  ];
};
