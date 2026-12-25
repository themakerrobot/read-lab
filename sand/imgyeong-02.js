// 임경업전 2화. 단계마다 시작하는 본문 줄 번호(두 언어의 줄이 같음). 병자호란 뒤 조선 조정, 바다, 호왕의 대궐, 옥. 죽음은 빈 옥에 든 달빛과 남은 전립으로만. 붉은 술 전립이 이어짐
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
  const flag = (x, y, s, c) => J.flagT(x, y, s, c);
  const thr = (x, y, s = 1) => G(x, y, `${rect(-90, -250, 180, 250, MID, 6)}${box('M-100,-250 Q0,-310 100,-250Z', TAN, 5)}${line('M-60,-230 V-20 M60,-230 V-20', 5, TAN)}${rect(-190, 0, 380, 30, PALE, 5)}${rect(-230, 30, 460, 30, TAN, 5)}`, s);
  const hatS = (x, y, s = 1) => G(x, y, J.jeon, s);
  return [
    // 1 군사를 내라는 호국의 요구
    S(0, 0, 'day', [0.5, 0.35], () => `${J.room(`${J.screen(900, 470, 1.25, 5)}`, { y: 480 })}${rect(740, 500, 310, 40, MID, 5)}${king(900, 520, 1.15, { pose: 'sit', view: 'q', mood: 'worry', hd: 10 }, -1)}${horde(1)(270, 645, 1.55, { view: 'q', mood: 'glare', arm: [66, 0], arm2: [30, 60], hold: J.paper(4, -50, 80, 66, { n: 4, seal: 1 }) })}${kim(630, 640, 1.3, { view: 'q', mood: 'worry', hd: 14, arm: [34, 40], arm2: [38, 46] }, 1)}${im(1125, 660, 1.4, { view: 'q', mood: 'sad', eyes: 'low', arm: [34, 40], arm2: [38, 46] }, -1)}`),
    // 2 어찌 그 나라에 활을 겨누겠는가
    S(2, 2, 'dusk', [0.55, 0.35], () => `${J.seaT(420, TAN)}${[[180, 420, 0.4], [330, 412, 0.32]].map(([x, y, s]) => J.boat(x, y, s, { sail: 1 })).join('')}${bust(im, 640, 420, 2.9, { n: 1, view: 'q', mood: 'sad', eyes: 'low', brow: 'sad', hd: 8, arm: [62, 34], arm2: [6, 92], hold: G(0, 0, bow, 0.9) })}`),
    // 3 싸우는 척, 몰래 전한 뜻
    S(3, 3, 'day', [0.5, 0.35], () => `${J.seaT(380, PALE)}${J.boat(250, 590, 1.25, { sail: 0, g: `${im(20, -46, 0.95, { view: 'side', mood: 'calm', arm: [62, -20], arm2: [16, -4], hold: bow })}${sol(1)(-84, -42, 0.85, { view: 'side', arm: [60, -30], hold: bow })}` })}${J.boat(1000, 470, 0.8, { sail: 1, c: MID }, -1)}${arrow(480, 330, 0.9, -8, 0)}${arrow(560, 440, 0.8, 30, 0)}${arrow(660, 500, 0.8, 56, 0)}${arrow(760, 260, 1, 8, 0)}${G(740, 266, `${rect(-22, -13, 44, 26, L, 4)}${line('M-4,-13 v26 M4,-13 v26', 4, RED)}`)}${[[620, 540], [710, 570]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="34" ry="8" fill="none" stroke="${MID}" stroke-width="4"/>`).join('')}`),
    // 4 크게 노한 호왕
    S(4, 4, 'day', [0.5, 0.35], () => `${J.roomC('', {})}${thr(600, 500, 1.35)}${ho(600, 502, 1.15, { view: 'q', mood: 'shout', arm: [70, -14], arm2: [28, 72] })}${sil(K, [0, 1, 2, 3].map((i) => horde(i)([150, 290, 920, 1060][i], 690, 1.35, { view: 'back', pose: 'kneel', hd: 20 })).join(''))}`),
    // 5 승려 차림으로 바다를 건넘
    S(5, 5, 'night', [0.65, 0.3], () => `${J.moonT(860, 120, 42)}${ridge(270, K, 0.4)}${J.seaT(330, MID)}${box('M790,336 H930 L1010,720 H710Z', TAN, 0).replace(/stroke="[^"]*" /g, '')}${J.boat(430, 590, 1.55, { sail: 1, g: imM(-80, -44, 0.98, { view: 'side', mood: 'calm', arm: [44, 0], hold: line('M0,-90 V90', 8) }) })}`),
    // 6 기울어 가는 명나라, 붙잡힌 장수
    S(6, 6, 'dusk', [0.5, 0.35], () => `${ridge(260, MID, 0.4)}${J.houseC(260, 440, 0.95, { w: 180, roofC: TAN })}${J.ground(460)}${G(110, 640, flag(0, 0, 1.1, RED), 1, 1, 78)}${imM(780, 645, 1.55, { view: 'q', mood: 'glare', arm: [8, 84], arm2: [-6, 84] })}${sil(K, `${horde(0)(560, 660, 1.35, { view: 'side', arm: [40, 30], hold: spear })}${horde(1)(1000, 660, 1.35, { view: 'side', arm: [40, 30], hold: spear }, -1)}${horde(2)(1120, 640, 1.2, { view: 'side', arm: [40, 20], hold: spear }, -1)}`)}`),
    // 7 무릎 꿇지 않는 임경업
    S(7, 7, 'day', [0.5, 0.35], () => `${J.roomC('', {})}${thr(860, 480, 1.2)}${ho(860, 540, 1.4, { n: 1, pose: 'stool', view: 'q', mood: 'glare', brow: 'mad', arm: [54, 10], arm2: [30, 60] }, -1)}${imP(330, 650, 1.75, { n: 1, view: 'q', mood: 'calm', brow: 'mad', look: [1, -0.3], hd: -6, arm: [16, 78], arm2: [4, 80] })}${sil(K, horde(0)(120, 650, 1.4, { view: 'side', arm: [40, 30], hold: spear }))}`),
    // 8 적이지만 참으로 충신이로다
    S(10, 10, 'day', [0.5, 0.35], () => `${J.roomC('', {})}${bust(ho, 870, 400, 2.7, { n: 1, view: 'q', mood: 'talk', brow: 'up', arm: [58, 26], arm2: [6, 92] }, -1)}${bust(imP, 350, 410, 2.6, { n: 1, view: 'q', mood: 'talk', brow: 'sad', arm: [54, 34], arm2: [48, 44] })}`),
    // 9 고국으로 돌아가는 세자와 대군
    S(13, 13, 'day', [0.7, 0.3], () => `${ridge(250, MID, 0.35)}${J.seaT(350, PALE)}${box('M-40,480 C300,450 800,500 1240,450 V900 H-40Z', TAN, 5)}${J.willow(150, 510, 1)}${J.rides(720, 610, 1.2, prince(0), { view: 'q', mood: 'smile', look: [1, 0] }, { c: PALE })}${J.rides(400, 625, 1.15, prince(1), { view: 'q', mood: 'smile', look: [1, 0] }, { c: TAN })}${[J.folkM(2), J.folkF(1)].map((d, i) => d(1050 + i * 95, 625, 1.1, { view: 'q', mood: 'cry', eyes: 'arc', mouth: 'smile', arm: [34, 40], arm2: [44, -34] }, -1)).join('')}${J.bird(600, 130, 1.3)}${J.bird(860, 170, 1)}`),
    // 10 돌아온 임경업, 문 뒤의 그림자
    S(15, 15, 'dusk', [0.3, 0.35], () => `${ridge(260, MID, 0.4)}${J.wallK(600, 1240, 520, 330)}${J.gateK(770, 530, 1.75, { open: 1, c: MID })}${dim(sil(K, kim(1080, 520, 0.98, { view: 'side' }, -1)), 0.6)}${J.ground(525)}${im(330, 645, 1.6, { view: 'q', pose: 'walk', mood: 'calm', look: [1, 0], arm: [20, 80] })}`),
    // 11 그를 없애야 한다
    S(16, 16, 'night', [0.35, 0.45], () => `${J.room('', { night: 1, y: 500, c: PALE })}${aura(420, 380, 300, 0.7)}${J.deskK(480, 640, 1.8, `${G(-50, -54, J.hojong(0, 0, 0.8))}${J.paper(-4, -62, 70, 10, { n: 2 })}`)}${bust(kim, 790, 380, 2.8, { n: 1, view: 'q', mood: 'glare', look: [-0.6, 0.6], hd: 6, arm: [54, 44], arm2: [46, 54], hold: J.brushT(2, 34, 0.5, 14) }, -1)}`),
    // 12 임금께 아뢴 거짓
    S(17, 17, 'day', [0.6, 0.35], () => `${J.room(`${J.screen(840, 480, 1.6, 6)}`, { y: 490 })}${rect(640, 520, 420, 50, MID, 5)}${king(850, 545, 1.5, { n: 1, pose: 'sit', view: 'q', mood: 'talk', brow: 'sad', arm: [54, 20], arm2: [34, 62] }, -1)}${kim(340, 655, 1.6, { pose: 'kneel', view: 'side', mood: 'calm', eyes: 'low', lean: 16, hd: 16, arm: [58, 34], arm2: [50, 44], hold: J.paper(2, -44, 74, 54, { n: 4 }) })}`),
    // 13 옥에 비친 달빛
    S(19, 19, 'night', [0.5, 0.4], () => `${J.cell(`${rect(520, 60, 160, 90, L, 7)}${line('M560,60 v90 M600,60 v90 M640,60 v90', 8)}${J.beam(520, 150, 160, 440, 40, 0.55)}${J.straw(610)}${hatS(650, 600, 2.3)}`, 0.4)}${dim(J.bars(-20, 1220, -20, 700, 9), 0.55)}`),
    // 14 나라의 기둥을 잃었구나
    S(20, 20, 'dusk', [0.45, 0.4], () => `${J.maru(`${ridge(260, MID, 0.4)}${J.pine(960, 470, 1.1)}`, { y: 540 })}${king(420, 660, 1.75, { n: 1, view: 'q', mood: 'sad', eyes: 'low', tear: 1, hd: 14, arm: [54, 30], arm2: [46, 40] })}${G(760, 650, `${rect(-90, -120, 180, 120, MID, 6)}${rect(-104, -134, 208, 18, TAN, 5)}`)}${hatS(760, 522, 2)}${G(660, 505, J.incense(0, 10, 0.7))}`),
    // 15 역사에 남은 기록
    S(22, 22, 'day', [0.5, 0.45], () => `${rect(-40, 470, 1290, 400, TAN, 6)}${J.books(200, 470, 9, 1.6)}${J.books(1010, 470, 7, 1.6)}${J.paper(420, 90, 330, 330, { n: 8, r: -2 })}${G(790, 470, J.brushT(0, 0, 1.6, 12))}${J.inkset(620, 560, 1.6)}`),
    // 16 충신과 간신, 맞세운 두 사람
    S(24, 24, 'dusk', [0.25, 0.4], () => `${rect(600, -20, 640, 760, MID, 0)}${bust(im, 330, 430, 3, { view: 'side', mood: 'calm', brow: 'up', arm: [8, 92], arm2: [4, 92] })}${bust(kim, 890, 430, 3, { view: 'side', mood: 'glare', arm: [8, 92], arm2: [4, 92] }, -1)}${line('M600,-20 V720', 8, PALE)}`),
    // 17 달천 강가의 사당과 이야기책
    S(25, 25, 'dawn', [0.55, 0.3], () => `${ridge(230, MID, 0.35)}${J.seaT(330, PALE)}${box('M-40,450 C300,410 800,470 1240,430 V900 H-40Z', TAN, 5)}${J.giwa(820, 480, 0.95, { w: 150, n: 3, roofC: MID })}${J.pine(1090, 490, 1.1)}${[1, 0, 3].map((q, i) => (q % 2 ? J.folkF(q) : J.folkM(q))(170 + i * 130, 640, 1.25, { view: 'q', mood: 'calm', hd: 8, arm: [36, 30], arm2: [40, 36], hold: i === 1 ? J.openBook(6, 0, 0.7) : J.fl5(6, -8, 13) })).join('')}`),
  ];
};
