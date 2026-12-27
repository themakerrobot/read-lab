// 카멜레온. ko·en: 단계마다 시작하는 본문 줄 번호. 1880년대 러시아 소도시의 장터 광장, 여름 한낮
// 서장 오추멜로프 — 짙은 새 외투에 놋단추, 둥근 배, 위로 뻗친 콧수염, 챙 모자. 외투를 벗으면 흰 여름 제복 / 순경 — 껑충 큰 키, 옅은 머리와 콧수염, 옅은 제복, 산딸기 담긴 체
// 흐류킨 — 풀어 헤친 조끼, 뻗친 밤색 머리, 큰 코, 염소수염, 치켜든 손가락 / 프로호르 — 둥근 배, 흰 앞치마와 요리사 모자 / 구경꾼 — 턱 밑에 묶은 짙은 머릿수건과 어깨 숄을 두른 아낙
// 강아지 — 하얗고 주둥이가 뾰족하며 등에 누런 얼룩
import teen from './kit-teen.js';
export default (k) => {
  const T = teen(k), { K, L, RED, N, G, SC, TAN, MID, PALE, line, box, cap, rect, dot, oval, list, dim, doll, bust, cam, aura, shade, sil, ridge, alt, scrib } = T;
  const V0 = { bottom: 'slim', c2: MID, hat: 'cap', beard: 'jebi', fat: 0.45, w: 26, ch: 28, foot: K, hold: ' ', hold2: ' ', holdF: 1 };
  const chief = doll('서장', { ...V0, top: 'coat', c: K, over: `${line('M-20,-96 L-32,-92 M22,-96 L33,-92', 9, TAN)}${list(3, (i) => dot(-7, -50 + i * 20, 3, PALE) + dot(13, -50 + i * 20, 3, PALE))}` });
  const chiefW = doll('서장', { ...V0, top: 'uni', c: L, over: line('M-20,-96 L-32,-92 M22,-96 L33,-92', 9, TAN) + line('M-24,-18 H28', 5) });
  const cop = doll('순경', { top: 'uni', c: PALE, c2: MID, bottom: 'slim', hat: 'cap', hc: TAN, beard: 'tash', bc: TAN, thin: 1, leg: 76, foot: K, over: line('M-24,-16 H26 M-22,-92 L20,-18', 5) });
  const hr = doll('흐류킨', { top: 'vest', c: L, cv: TAN, c2: MID, bottom: 'slim', hair: 'shag', hc: MID, beard: 'goat', bc: MID, nose: 'big', foot: K });
  const CHEF = `${box('M-22,-16 L-24,-36 C-46,-44 -34,-72 -12,-62 C-4,-78 20,-74 20,-60 C42,-66 46,-40 26,-34 L24,-16Z', L, 4)}${line('M-22,-26 Q0,-34 24,-26', 3)}`;
  const pro = doll('프로호르', { top: 'none', c: PALE, c2: TAN, bottom: 'slim', fat: 0.8, w: 26, hair: 'crop', hat: CHEF, foot: K, over: box('M-20,-70 H28 L44,40 Q8,52 -28,40Z', L, 4) + line('M-18,-70 L-10,-98 M26,-70 L14,-98 M-28,-22 H40', 3.6) });
  const KER = `${box('M-27,10 C-36,-46 32,-46 25,-10 Q8,-26 -8,-20 C-15,-8 -15,12 -8,26 L-14,34 C-22,28 -26,20 -27,10Z', MID, 4)}${line('M-24,-10 Q-8,-34 20,-22', 2.4, PALE)}${box('M-8,26 L-20,44 L-8,42 L0,30Z', MID, 3)}`;
  const by = doll('구경꾼', { fem: 1, top: 'gown', c: TAN, c2: TAN, hair: 'part', hc: MID, hat: KER, foot: K, over: `${box('M-22,-92 Q0,-78 24,-92 L30,-62 L6,-34 L-4,-34 L-28,-62Z', PALE, 3.4)}${line('M-22,-70 L2,-46 L24,-70', 2.4, MID)}` });
  const w1 = doll('', { fem: 1, top: 'blouse', bottom: 'chima', c: L, c2: MID, hair: 'part', hat: 'scarf', apron: 1, foot: K });
  const w2 = doll('', { fem: 1, top: 'gown', c: MID, c2: MID, hair: 'part', hat: 'scarf', w: 25, foot: K });
  const m1 = doll('', { top: 'vest', c: PALE, cv: K, bottom: 'slim', c2: MID, hair: 'part', beard: 'tash', foot: K });
  const boy = doll('', { kid: 1, top: 'none', c: L, bottom: 'slim', c2: TAN, hair: 'crop', hc: MID, foot: K });
  // 강아지: 발이 원점, 오른쪽을 봄. sit 앉아 떪, hap 꼬리 흔듦
  const pup = (x, y, s = 1, { sit = 1, hap = 0, hd = 0, tremble = 1 } = {}, f = 1) => G(x, y, `${sit ? `${line(hap ? alt('M-42,-14 q-26,-6 -24,-34', 'M-42,-14 q-34,4 -38,-20') : 'M-40,-8 q-20,6 -28,-2', 11)}${line(hap ? alt('M-42,-14 q-26,-6 -24,-34', 'M-42,-14 q-34,4 -38,-20') : 'M-40,-8 q-20,6 -28,-2', 4, L)}${box('M-50,0 C-58,-40 -26,-60 -4,-76 C20,-82 30,-60 26,-34 L26,0 H8 L4,-22 L-10,0Z', L, 4.6)}${box('M-46,-26 C-40,-48 -24,-58 -12,-54 C-8,-40 -26,-24 -46,-26Z', TAN, 3)}` : `${line('M-46,-44 q-24,-8 -26,-30', 11)}${line('M-46,-44 q-24,-8 -26,-30', 4, L)}${line(alt('M-34,-24 L-40,0 M-22,-24 L-14,0 M22,-24 L16,0 M32,-24 L42,0', 'M-34,-24 L-26,0 M-22,-24 L-32,0 M22,-24 L32,0 M32,-24 L24,0'), 12)}${line(alt('M-34,-24 L-40,0 M-22,-24 L-14,0 M22,-24 L16,0 M32,-24 L42,0', 'M-34,-24 L-26,0 M-22,-24 L-32,0 M22,-24 L32,0 M32,-24 L24,0'), 4, L)}${box('M-50,-44 C-46,-64 0,-62 22,-70 C40,-60 42,-30 34,-20 H-40 C-50,-24 -52,-34 -50,-44Z', L, 4.6)}${box('M-30,-58 C-16,-62 4,-60 8,-58 C4,-42 -22,-42 -30,-58Z', TAN, 3)}`}<g transform="rotate(${hd},16,-78)">${box('M-6,-78 C-8,-104 20,-112 34,-98 C44,-92 60,-86 70,-80 C72,-72 60,-68 46,-68 C34,-58 0,-58 -6,-78Z', L, 4.6)}${dot(69, -80, 5)}${hap ? line('M26,-90 q5,-6 10,0', 3.4) + line('M50,-70 q8,8 12,0', 3) : `${dot(32, -88, 4)}${line('M24,-100 L36,-98', 3)}`}${box(hap ? 'M4,-100 C-14,-112 -24,-96 -20,-78 C-10,-76 4,-84 10,-94Z' : 'M4,-98 C-14,-100 -24,-84 -22,-62 C-10,-64 4,-78 10,-92Z', TAN, 4)}</g>${tremble && !hap ? line('M-70,-40 q-8,8 0,16 M44,-44 q10,8 2,18 M-62,-66 q-8,6 -2,14', 4, MID) : ''}`, s, f);
  const sieve = (g = 1) => G(0, 0, `${g ? list(9, (i) => dot(-40 + i * 10, -20 - (i % 3) * 7, 7, i % 3 ? RED : MID, 2.4)) : ''}${box('M-56,-16 H56 L50,14 H-50Z', TAN, 4.4)}${line('M-54,-2 H54', 3)}`);
  const finger = (r = 0) => G(0, 0, line('M0,0 L0,-24', 11) + line('M0,0 L0,-23', 5, L) + line('M-12,-34 l-5,-9 M0,-38 v-11 M12,-34 l5,-9', 3.4, MID), 1, 1, r);
  // 장터: 통나무 창고, 양파 지붕 성당, 닫힌 가게
  const onion = (x, y, s = 1) => G(x, y, `${rect(-70, -130, 140, 130, L, 5)}${rect(-24, -190, 48, 62, PALE, 5)}${box('M-34,-188 C-60,-226 -14,-244 0,-286 C14,-244 60,-226 34,-188Z', MID, 5)}${line('M0,-286 V-318 M-11,-306 H11 M-7,-294 L7,-290', 4.4)}${[-48, 48].map((q) => rect(q - 14, -160, 28, 32, PALE, 4) + box(`M${q - 20},-158 C${q - 34},-182 ${q - 8},-192 ${q},-214 C${q + 8},-192 ${q + 34},-182 ${q + 20},-158Z`, MID, 4)).join('')}${box('M-18,0 V-50 Q0,-76 18,-50 V0Z', K, 4)}${[-46, 46].map((q) => box(`M${q - 9},-60 v-26 q9,-12 18,0 v26Z`, K, 3)).join('')}`, s);
  const izba = (x, y, s = 1, c = TAN) => G(x, y, `${rect(-110, -100, 220, 100, c, 5)}${line('M-108,-80 H108 M-108,-60 H108 M-108,-40 H108 M-108,-20 H108', 3)}${rect(-34, -78, 68, 50, L, 5)}${line('M0,-78 V-28 M-34,-54 H34', 3.6)}${box('M-54,-80 h18 v54 h-18Z M36,-80 h18 v54 h-18Z', PALE, 4)}${box('M-134,-94 L0,-186 L134,-94Z', MID, 5)}${rect(-14, -150, 28, 28, L, 4)}`, s);
  const wood = (x, y, s = 1) => G(x, y, `${rect(-170, -190, 340, 190, TAN, 6)}${line(list(10, (i) => `M${-150 + i * 34},-190 V0 `), 3.4)}${rect(-60, -140, 120, 140, K, 5)}${list(3, (j) => list(4 - j, (i) => dot(-42 + i * 28 + j * 14, -14 - j * 25, 13, PALE, 4) + dot(-42 + i * 28 + j * 14, -14 - j * 25, 4, MID)))}${box('M-196,-184 L-150,-262 H150 L196,-184Z', MID, 6)}`, s);
  const ground = (y = 560, c = PALE) => `${box(`M-40,${y} C300,${y - 14} 800,${y + 12} 1240,${y - 6} V900 H-40Z`, c, 5)}${line(list(9, (i) => `M${40 + ((i * 263) % 1100)},${y + 30 + ((i * 41) % 90)} h${30 + (i % 3) * 20} `), 3, TAN)}`;
  const town = (y = 520, o = 1) => dim(`${izba(120, y, 0.9)}${onion(420, y, 0.95)}${izba(700, y, 0.8, PALE)}${izba(980, y, 0.95)}${izba(1180, y, 0.8, PALE)}`, o);
  const mob = (x0, y, s, ids, f = 1, md = 0) => ids.map((d, i) => d(x0 + i * 74 * s, y + (i % 2) * 8, s, { mood: md || ['calm', 'wow', 'smile', 'calm'][i % 4] }, f)).join('');
  const sweat = line('M0,0 q6,10 0,14 q-6,-4 0,-14', 4);
  const coatA = `${box('M-46,-60 C-40,-76 40,-76 46,-60 L64,70 L44,74 L40,120 H-40 L-44,74 L-64,70Z', K, 4)}${line('M-12,-66 L-14,-44 L0,-20 L14,-44 L12,-66 M0,-20 V118', 3, L)}${list(3, (i) => dot(9, 0 + i * 26, 3.4, PALE))}`; // 벗은 외투
  const windL = (y) => line(`M40,${y} C160,${y - 30} 260,${y + 20} 380,${y - 10} M700,${y - 60} C820,${y - 90} 940,${y - 40} 1100,${y - 70}`, 6, L);
  const face = (o, x = 420, s = 4.4, who = chief) => bust(who, x, 500, s, { n: 1, ...o });
  return [
    // 1 텅 빈 광장을 가로지름
    SC([0], [0], 'day', [0.6, 0.25], () => `${town(400, 1)}${ground(400)}${chief(760, 620, 1.35, { pose: 'walk', mood: 'calm', hd: -4 })}${cop(480, 626, 1.3, { pose: 'walk', arm: [40, 40], arm2: [48, 36], hold: G(16, -8, sieve(), 0.85) })}`),
    // 2 비명과 몰려든 사람들
    SC([2], [3], 'day', [0.45, 0.35], () => `${ridge(330, MID, 0.25)}${wood(330, 560, 1.35)}${ground(556)}${mob(110, 612, 1.2, [w2, m1])}${by(860, 616, 1.3, { mood: 'wow' }, -1)}${w1(980, 626, 1.25, { mood: 'calm' }, -1)}${boy(760, 630, 1.25, { mood: 'wow' }, -1)}${hr(500, 640, 1.55, { mood: 'shout', arm: [50, -52], hold: finger(-20), holdF: 0, arm2: [44, 60] })}${pup(660, 648, 1, {}, -1)}`),
    // 3 떨고 있는 강아지, 무슨 일이냐
    SC([4], [5], 'day', [0.5, 0.45], () => `${dim(izba(560, 400, 0.8), 0.6)}${ground(410)}${w2(530, 500, 1)}${by(630, 506, 1.05, { mood: 'wow' })}${w1(730, 500, 1, { mood: 'calm' }, -1)}${pup(640, 648, 1.4, { hd: 8 })}${chief(300, 1160, 2.8, { n: 1, mood: 'angry', mouth: 'open', brow: 'mad', arm: [66, 26], look: [1, 0.4] })}${bust(hr, 980, 470, 2.7, { n: 1, mood: 'worry', mouth: 'open', arm: [34, -30], hold: finger(-8), arm2: [40, 60] }, -1)}`),
    // 4 누구 개냐, 장군님 댁 개
    SC([6], [7], 'day', [0.5, 0.35], () => `${town(470, 0.6)}${ground(490)}${chief(470, 640, 1.6, { n: 1, mood: 'shout', arm: [58, 20], hold: line('M-4,0 L22,-4', 8), arm2: [-10, 60] })}${pup(660, 650, 1, {}, -1)}${by(860, 640, 1.55, { n: 1, mood: 'talk', arm: [54, 22] }, -1)}${hr(1040, 646, 1.5, { mood: 'worry', arm: [30, -24], hold: finger(0) }, -1)}${w1(180, 640, 1.4)}`),
    // 5 외투를 벗김, 더움
    SC([8], [9], 'day', [0.75, 0.2], () => `${aura(960, 110, 260, 0.95)}${dot(960, 110, 54, L, 5)}${T.rays(960, 110, 70, 12, 0, 330, 30, MID, 6)}${dim(izba(180, 480, 1.1), 0.6)}${ground(500)}${cop(330, 650, 1.6, { arm: [60, 4], arm2: [66, -4], hold: G(20, 60, coatA, 0.8), holdF: 0 })}${chiefW(660, 650, 1.65, { n: 1, mood: 'worry', brow: 'up', arm: [36, -14], arm2: [44, 60], hold: G(4, -12, box('M-14,-10 L12,-16 L16,10 L-10,14Z', L, 3)) })}${G(760, 270, sweat)}${G(730, 340, sweat, 0.9)}${hr(970, 650, 1.5, { mood: 'wow', arm: [24, -20], hold: finger(0) }, -1)}`),
    // 6 작은 개가 손가락까지? 담배로 코를
    SC([9], [10], 'day', [0.45, 0.45], () => `${ground(560)}${chiefW(170, 1060, 2.6, { n: 1, mood: 'glare', arm: [60, 40], look: [1, 0.3] })}${hr(560, 640, 1.75, { mood: 'tight', eyes: 'dot', arm: [50, -52], hold: finger(0), arm2: [56, 40] })}${pup(730, 640, 0.9, {}, -1)}${line('M800,600 V300 M786,300 H814 M786,600 H814', 5, MID)}${bust(by, 1020, 440, 2.6, { n: 1, mood: 'smile', mouth: 'open', arm: [58, 30], hold: G(0, 0, line('M0,0 L-26,-6', 9) + line('M-2,0 L-24,-5', 4, L) + dot(-28, -7, 4.6, RED)) }, -1)}`),
    // 7 거짓말이에요, 장군님 개가 아닙니다
    SC([11], [12], 'day', [0.5, 0.3], () => cam(1.08, 620, 360, `${wood(1000, 540, 1.3)}${ground(540)}${hr(330, 640, 1.6, { n: 1, mood: 'shout', arm: [52, -54], hold: finger(0), arm2: [-40, 40] })}${cop(730, 645, 1.55, { n: 1, mood: 'calm', mouth: 'open', arm: [60, 20], hold: G(4, 38, coatA, 0.62), holdF: 0 }, -1)}${pup(540, 650, 1)}${boy(960, 640, 1.3, {}, -1)}`)),
    // 8 볼품없는 똥개
    SC([13], [14], 'day', [0.35, 0.3], () => `${shade('M-40,-20 H1240 V900 H-40Z', 0.1, 0.4, MID)}${ground(610, TAN)}${bust(chiefW, 420, 440, 4, { n: 1, mood: 'angry', mouth: 'yell', look: [1, 0.6], arm: [80, 34], arm2: [30, 60], hold: line('M-4,0 L22,6', 11) + line('M-3,0 L21,5', 5, L) })}${pup(960, 625, 1.35, { hd: 10 }, -1)}`),
    // 9 다시 보니, 바람이 참
    SC([14], [15], 'winter', [0.4, 0.3], () => `${dim(onion(960, 480, 1.2), 0.6)}${ground(500)}${windL(200)}${windL(420)}${cop(370, 650, 1.65, { n: 1, mood: 'worry', mouth: 'open', arm: [66, -10], arm2: [70, -24] })}${chief(590, 650, 1.65, { n: 1, mood: 'tight', eyes: 'dot', brow: 'sad', arm: [26, 6], arm2: [30, 0], hd: 6 })}${pup(790, 650, 1.05, { hd: -6 }, -1)}${hr(1000, 650, 1.55, { mood: 'wow', arm: [40, 20], hold: finger(20) }, -1)}`),
    // 10 요리사 프로호르를 불러 세움
    SC([17], [18], 'day', [0.6, 0.3], () => `${town(430, 0.8)}${ground(440)}${chief(240, 645, 1.5, { n: 1, mood: 'talk', arm: [60, -20] })}${pup(430, 655, 1)}${by(560, 640, 1.4, { view: 'back', hat: 'scarf', over: '' })}${w2(680, 645, 1.4, { view: 'back' })}${N('프로호르', 950, 84)}${pro(960, 640, 1.6, { mood: 'calm', brow: 'up', arm: [46, 50], arm2: [-20, 70], hold: G(0, 22, box('M-34,-14 H34 L28,24 H-28Z', TAN, 4) + line('M-28,-14 Q0,-54 28,-14', 5) + line('M-14,-16 l-10,-26 M0,-16 v-30 M12,-16 l12,-24', 6, MID)) }, -1)}`),
    // 11 떠돌이 개다, 아우님의 개
    SC([20], [21], 'day', [0.55, 0.4], () => `${ground(540)}${pup(600, 640, 1.8, { hd: -10 })}${bust(chief, 230, 420, 3, { n: 1, mood: 'angry', mouth: 'open', arm: [66, 26], look: [1, 0.5] })}${N('프로호르', 935, 100)}${bust(pro, 960, 430, 2.9, { mood: 'smile', mouth: 'open', brow: 'up', arm: [60, 36], arm2: [66, 24] }, -1)}`),
    // 12 참 똘똘하게도 생겼다
    SC([22], [23], 'day', [0.5, 0.4], () => `${dim(izba(1010, 470, 1.2), 0.6)}${ground(490)}${chief(430, 645, 1.85, { n: 1, pose: 'squat', mood: 'laugh', arm: [70, 26], arm2: [74, 40], hd: 8 })}${pup(660, 648, 1.35, { sit: 1, hap: 1 }, -1)}${pro(980, 650, 1.6, { mood: 'smile' }, -1)}${hr(170, 650, 1.5, { mood: 'weary', arm: [20, 40], hold: finger(30) })}`),
    // 13 개는 가고, 웃음거리가 됨
    SC([24], [25], 'day', [0.5, 0.35], () => `${town(400, 0.7)}${ground(410)}${pro(1010, 520, 1.05, { pose: 'walk', arm: [40, 70] })}${pup(910, 526, 0.7, { sit: 0, hap: 1 })}${hr(600, 645, 1.6, { mood: 'sad', flush: 1, hd: 12, arm: [16, 60], arm2: [24, 56], look: [0, 1] })}${mob(90, 640, 1.45, [w2, by], 1, 'laugh').replace(/<!--n[^>]*-->/g, '')}${m1(330, 650, 1.45, { mood: 'laugh', arm: [54, 10] })}${boy(420, 655, 1.4, { mood: 'laugh', arm: [40, 0] })}${w1(780, 650, 1.45, { mood: 'laugh', arm: [16, -26] }, -1)}`),
    // 14 두고 보자
    SC([25], [26], 'day', [0.5, 0.35], () => `${ground(560)}${face({ mood: 'glare', arm: [60, -10], hold: line('M-4,0 L10,-24', 11) + line('M-3,-1 L9,-22', 5, L), arm2: [30, 60], look: [1, 0.2] }, 430, 3.9)}${hr(960, 640, 1.6, { mood: 'worry', arm: [22, 40], hold: finger(20) }, -1)}`),
    // 15 외투를 여미고 다시 광장으로
    SC([26], [27], 'dusk', [0.35, 0.3], () => `${town(360, 0.8)}${ground(366, TAN)}${line('M560,715 C600,600 520,520 600,380', 60, PALE)}${chief(620, 560, 1.15, { view: 'back', pose: 'walk', arm: [20, 14], arm2: [-20, 14] })}${cop(470, 566, 1.1, { view: 'back', pose: 'walk', arm: [30, 30], arm2: [-30, 86] })}`),
  ];
};
