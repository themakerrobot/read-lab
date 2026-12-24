// 운수 좋은 날 1화. ko·en: 단계마다 시작하는 본문 줄 번호. 1920년대 경성, 눈이 올 듯하다 비가 내리는 겨울날
// 김 첨지 — 바짝 마른 얼굴에 턱 밑만 성긴 솔잎 수염, 머리에 낡은 수건, 기운 옅은 저고리와 밤색 바지. 우장 없이 비를 맞음
// 아내 — 풀어진 긴 머리, 홀쭉한 볼, 크고 움푹한 눈 / 개똥이 — 세 살배기
// 치삼이 — 뚱뚱한 몸, 턱과 뺨을 덮은 검은 구레나룻, 조끼 / 학생 — 검은 학생복과 모자 / 여자 — 망토, 단발, 뒤축 높은 구두
import teen from './kit-teen.js';
export default (k) => {
  const T = teen(k), { K, L, RED, A, G, SC, TAN, MID, PALE, line, box, cap, rect, dot, oval, list, dim, doll, bust, cam, choga, aura, shade, gloom, drizzle, splashT, pool, mist, tram, rails, wires, pole, rick, brick, street, station, tavern, wallT, gateT, coin, bill, ttuk, hanji, matT, hojong, steamT, sil, alt, lamp, palm, beam } = T;
  const kim = doll('김 첨지', { c: PALE, c2: MID, patch: 1, hat: 'towel', thin: 1, beard: 'pine', w: 20, ch: 30, bw: 23, old: 1 });
  const wife = doll('아내', { fem: 1, hair: 'long', c: L, c2: TAN, thin: 1, w: 19, ch: 27 });
  const chi = doll('치삼이', { top: 'vest', c: L, cv: TAN, c2: PALE, fat: 1, beard: 'full', hair: 'crop', w: 26, ch: 27, bw: 28, leg: 58 });
  const stu = doll('학생', { top: 'uni', bottom: 'slim', c: K, c2: K, hat: 'cap', foot: K, w: 21, ch: 25, leg: 62, tor: 90, bw: 23 });
  const lady = doll('여자', { fem: 1, top: 'cape', c: MID, c2: K, bottom: 'skirt', hair: 'bob', foot: K });
  const gent = doll('교원', { top: 'suit', bottom: 'slim', c: MID, c2: MID, hat: 'fedora', beard: 'tash', foot: K });
  const seat = (w, s = 0.7) => w(24, 60, s, { pose: 'stool', arm: [36, 60], arm2: [40, 54] }); // 인력거에 앉은 사람
  // 비 오는 하늘과 진 길
  const wet = (y = 560, c = MID) => `${box(`M-40,${y} C300,${y - 8} 800,${y + 10} 1240,${y - 4} V900 H-40Z`, c, 5)}`;
  const rain = (n = 50, o = {}) => drizzle(n, { c: L, ...o });
  const town = (y = 560, o = 0.55, lit = 1) => street(y, { lit, o });
  // 인력거를 끄는 김 첨지: (x, y) 는 바퀴 자리
  const pull = (x, y, s = 1, who = '', o = {}, f = 1) => `${rick(x, y, s, { who, r: -3, front: 0 }, f)}${kim(x + f * 172 * s, y, s * 0.92, { pose: 'push', grab: [-6, -108], grab2: [14, -104], ...o }, f)}`;
  const bed = (x, y, s = 1, g = '') => G(x, y, `${box('M-186,0 V-16 H-120 V0Z M-190,-14 h64 q12,-16 0,-32 h-64 q-12,16 0,32Z', PALE, 4)}${g}${box('M-120,2 V-36 C-60,-60 40,-54 150,-44 Q186,-36 190,2Z', TAN, 5)}${line('M-60,-48 q14,26 6,48 M20,-52 q14,28 6,52 M96,-48 q12,24 6,48', 3, MID)}${rect(-40, -34, 26, 22, PALE, 2.6)}`, s);
  return [
    // 1 추적추적 겨울비
    SC([0], [0], 'late', [0.5, 0.3], () => `${gloom(0.12)}${town(540)}${pole(560, 560, 0.95)}${wires(150, 2)}${wet(550)}${pool(300, 640, 130)}${pool(900, 660, 170)}${pull(520, 630, 1.15)}${rain(60)}${splashT(600, 14)}`),
    // 2 정류장에서 손님을 기다림
    SC([3], [2], 'late', [0.4, 0.3], () => `${gloom(0.1)}${dim(brick(700, 540, 200, 260, { lit: 1 }) + brick(930, 540, 240, 330, { lit: 1, top: 'dome', c: TAN }), 0.6)}${wet(540)}${tram(330, 560, 1.15, { lit: 1, full: 1 })}${rails(566)}${doll('마나님', { fem: 1, hair: 'jjok', c: L, c2: TAN, old: 1 })(560, 600, 0.95, { view: 'back' })}${rick(1010, 640, 1.05, { r: 9 }, -1)}${kim(760, 646, 1.15, { mood: 'worry', pose: 'stoop', lean: 16, arm: [36, 50], arm2: [42, 44] }, -1)}${rain(50)}`),
    // 3 손바닥에 떨어지는 백통화
    SC([5], [4], 'late', [0.45, 0.45], () => `${gloom(0.2)}${aura(560, 330, 420, 0.85)}${palm(520, 460, 2.1, PALE, 1)}${[[520, 352], [610, 366], [450, 372], [560, 410]].map(([x, y]) => coin(x, y, 32)).join('')}${coin(590, alt(170, 230), 32)}${coin(500, alt(80, 130), 32)}${line('M560,120 v26 M640,180 v26 M448,60 v26', 5, L)}${rain(24, { o: 0.6 })}`),
    // 4 설렁탕 한 그릇 생각
    SC([7], [5], 'late', [0.6, 0.4], () => `${gloom(0.2)}${wet(600)}${kim(260, 960, 2.3, { mood: 'faint', look: [1, -0.4], arm: [26, 20] })}${T.think(800, 270, 190, `${aura(0, 0, 200, 0.6)}${ttuk(0, 90, 1.7, { steam: 0 })}${steamT(0, -30, 1.1, 3, MID)}`, [400, 330], 280)}${rain(30, { o: 0.6 })}`),
    // 5 달포 넘게 앓는 아내
    SC([10], [7], 'night', [0.3, 0.5], () => cam(1.15, 600, 430, `${gloom(0.35)}${aura(250, 420, 420, 0.8)}${hanji(820, 130, 180, 280, { c: TAN })}${matT(530, MID)}${T.deung(220, 610, 1.15)}${bed(620, 640, 1.9, G(-150, -38, T.headT({ ...wife.v, hair: 'braid', mood: 'weary' }, 'q'), 1, 1, -62))}`)),
    // 6 조밥 냄비 앞의 아내
    SC([16], [8], 'night', [0.5, 0.6], () => cam(1.15, 600, 430, `${gloom(0.4)}${aura(680, 540, 380, 0.85)}${cap('M-40,600 H1240 V900 H-40Z', MID)}${box('M560,600 V500 H840 V600Z', MID, 5)}${box('M650,600 V556 q50,-40 100,0 V600Z', K, 4)}${T.flame(700, 600, 1.2)}${box('M604,506 C610,560 790,560 796,506Z', K, 5)}${line('M590,504 H810', 9)}${steamT(700, 490, 1.2, 3, L)}${T.sheet ? '' : ''}${wife(460, 640, 1.45, { pose: 'squat', view: 'side', mood: 'calm', arm: [80, 20], arm2: [30, -34] })}${line('M930,600 l80,-26 M930,612 l96,-10 M940,622 l80,4', 12, TAN)}`)),
    // 7 화를 내고도 뜨거워진 눈시울
    SC([18], [9], 'night', [0.4, 0.45], () => `${gloom(0.45)}${aura(420, 330, 420, 0.75)}${matT(590, K)}${bed(880, 640, 1.35, G(-150, -38, T.headT({ ...wife.v, hair: 'braid', mood: 'shut', tear: 1 }, 'q'), 1, 1, -62))}${kim(360, 960, 2.45, { mood: 'angry', eyes: 'dot', tear: 1, hat: '', look: [-0.6, 0.6], arm: [30, 60], hd: 8 }, -1)}`),
    // 8 설렁탕 국물이 마시고 싶다
    SC([24], [], 'night', [0.5, 0.5], () => cam(1.12, 600, 420, `${gloom(0.4)}${aura(560, 440, 440, 0.8)}${hanji(150, 120, 170, 270, { c: TAN })}${matT(540, MID)}${bed(720, 640, 1.7, G(-150, -38, T.headT({ ...wife.v, hair: 'braid', mood: 'worry', mouth: 'open', look: [-1, -0.6] }, 'q'), 1, 1, -50))}${kim(260, 645, 1.5, { pose: 'sit', view: 'back', arm: [36, 66], arm2: [-36, 66], hd: 8, hat: '' })}`)),
    // 9 팔십 전을 쥔 마음
    SC([29], [], 'late', [0.45, 0.35], () => `${gloom(0.15)}${town(580, 0.4)}${wet(590)}${aura(520, 380, 320, 0.8)}${kim(520, 1000, 2.6, { mood: 'faint', look: [0.2, 1], arm: [26, 26], arm2: [34, 30], af: 1 })}${rain(36, { o: 0.7 })}`),
    // 10 인력거! 부르는 소리
    SC([33], [10], 'late', [0.6, 0.35], () => `${gloom(0.12)}${dim(brick(640, 540, 480, 280, { lit: 1, n: 6, c: TAN }), 0.75)}${rect(560, 300, 40, 260, MID, 5)}${rect(1130, 300, 40, 260, MID, 5)}${wet(550)}${rick(210, 636, 1.15, { r: 8 })}${kim(440, 640, 1.25, { mood: 'calm', arm: [6, 88], look: [1, 0], feet: [[-14, 0], [16, 0]] })}${stu(850, 632, 1.15, { mood: 'shout', arm: [44, -44], arm2: [30, 60] }, -1)}${rain(54)}${splashT(610, 10)}`),
    // 11 구두를 끌고 뛰어나온 학생
    SC([38], [], 'late', [0.5, 0.35], () => cam(1.12, 600, 420, `${gloom(0.12)}${dim(brick(60, 540, 420, 300, { lit: 1, n: 5, c: TAN }), 0.6)}${wet(550)}${pool(700, 660, 120)}${stu(560, 645, 1.45, { pose: 'run', lean: 8, mood: 'worry', arm: [48, 20], arm2: [16, 84], hold2: G(0, 14, rect(-34, -8, 68, 50, TAN, 4) + line('M-12,-8 q12,-14 24,0', 5)) })}${line('M396,650 l-34,8 M404,662 l-40,14', 5, L)}${rain(50)}${splashT(640, 8)}`)),
    // 12 이 우중에 그 먼 곳을
    SC([42], [], 'late', [0.6, 0.3], () => `${gloom(0.15)}${wet(620, MID)}${box('M480,620 C560,540 660,500 640,420 C630,370 680,350 700,330 L716,330 C700,360 670,380 690,420 C720,500 780,540 900,620Z', PALE, 4)}${station(708, 336, 0.22, { lit: 1 })}${kim(300, 700, 1.75, { view: 'back', arm: [30, 86], hd: 4 })}${rick(1010, 660, 1.1, { r: 9 }, -1)}${rain(66)}`),
    // 13 꼬리를 문 행운, 아내의 부탁
    SC([46], [11], 'night', [0.5, 0.45], () => `${gloom(0.35)}${aura(560, 330, 420, 0.75)}${bust(wife, 560, 480, 4.2, { mood: 'worry', eyes: 'wide', view: 'front', arm: [14, 76], arm2: [-14, 78] })}`),
    // 14 붙잡을 듯 내젓는 팔
    SC([50], [13], 'night', [0.7, 0.4], () => cam(1.08, 600, 400, `${gloom(0.4)}${rect(760, 120, 260, 450, L, 8)}${aura(890, 340, 340, 0.6)}${matT(560, MID)}${sil(K, kim(890, 572, 1.35, { view: 'back', pose: 'walk' }))}${wife(330, 650, 1.55, { hip: [-10, -24], feet: [[70, 0], [84, 0]], lean: 16, mood: 'worry', arm: [80, -14], arm2: [40, 60] })}${box('M250,650 V600 C330,560 480,580 520,650Z', TAN, 5)}`)),
    // 15 눈앞에 어른거리는 얼굴
    SC([52], [], 'late', [0.5, 0.35], () => `${gloom(0.2)}${wet(600)}${dim(bust(wife, 760, 330, 2.6, { mood: 'worry', eyes: 'wide', view: 'front', arm: [14, 76], arm2: [-14, 78] }), 0.42)}${kim(300, 950, 2.3, { mood: 'worry', look: [1, -0.6], arm: [24, 60] })}${stu(1040, 640, 1.1, { mood: 'talk', arm: [40, 20] }, -1)}${rain(50, { o: 0.75 })}`),
    // 16 일 원 오십 전만
    SC([55], [14], 'late', [0.45, 0.35], () => `${gloom(0.15)}${wet(600)}${bust(kim, 420, 470, 4, { mood: 'wow', arm: [44, 10] })}${[[790, 220], [900, 180], [1010, 230], [850, 330], [960, 340]].map(([x, y]) => coin(x, y, 40)).join('')}${bill(920, 470, 2, -6)}${rain(36, { o: 0.6 })}`),
    // 17 염려를 사르는 돈 벌 용기
    SC([58], [], 'late', [0.6, 0.35], () => `${gloom(0.2)}${wet(600)}${dim(bust(wife, 260, 330, 2.2, { mood: 'worry', view: 'front', arm: [14, 76], arm2: [-14, 78] }), 0.2)}${aura(900, 300, 360, 0.8)}${kim(560, 960, 2.4, { mood: 'faint', look: [1, -0.4], lean: 10, arm: [80, -30], arm2: [30, 60] })}${rick(1010, 640, 1.5, { r: 4 }, -1)}${rain(50, { o: 0.7 })}`),
    // 18 흥정
    SC([62], [], 'late', [0.5, 0.35], () => cam(1.15, 600, 420, `${gloom(0.12)}${town(540, 0.5)}${wet(560)}${kim(400, 645, 1.45, { mood: 'laugh', lean: 14, arm: [52, 14], arm2: [48, 28] })}${stu(760, 645, 1.35, { mood: 'calm', brow: 'up', hd: 12, arm: [20, -14], look: [-0.4, 0] }, -1)}${rain(48)}`)),
    // 19 나는 듯한 달음질
    SC([68], [15], 'late', [0.6, 0.35], () => `${gloom(0.1)}${town(500, 0.4)}${wet(520)}${pool(200, 640, 120)}${line('M-20,560 H240 M-20,596 H180 M-20,520 H160 M60,470 H250', 6, L)}${rick(480, 610, 1.4, { who: seat(stu), r: -8 })}${kim(730, 610, 1.3, { pose: 'run', mood: 'laugh', arm: [-14, 66], arm2: [10, 70], grab: [-10, -118], grab2: [8, -112] })}${rain(56, { sl: -34 })}${splashT(620, 8)}${line('M430,640 q-50,-30 -90,-20 M410,656 q-60,-8 -90,10', 6, L)}`),
    // 20 무거워진 다리, 집 가까이
    SC([73], [16], 'late', [0.2, 0.4], () => `${gloom(0.25)}${wallT(-40, 330, 540, 170)}${gateT(440, 540, 1.05)}${wallT(560, 1240, 540, 170)}${wet(545)}${pool(640, 650, 150)}${rick(700, 636, 1.2, { who: seat(stu), r: 2 })}${kim(915, 640, 1.15, { lean: 8, hd: 14, look: [-1, 0], mood: 'worry', grab: [-14, -92], grab2: [6, -92], feet: [[-20, 0], [16, 0]] })}${rain(56)}`),
    // 21 빗속의 움푹한 눈
    SC([76], [17], 'night', [0.5, 0.35], () => `${gloom(0.3)}${dim(`${oval(410, 250, 96, 60, L, 6)}${oval(790, 250, 96, 60, L, 6)}${dot(420, 262, 40)}${dot(780, 262, 40)}${dot(434, 246, 11, L)}${dot(794, 246, 11, L)}${line('M300,196 Q400,170 490,120 M710,120 Q800,170 900,196', 10)}`, 0.5)}${wet(590, K)}${kim(600, 660, 1.0, { view: 'back', mood: 'worry', arm: [22, -30], arm2: [-22, -30], hd: 8 })}${rain(70, { o: 0.9 })}`),
    // 22 길 한복판에 멈춤
    SC([80], [18], 'late', [0.5, 0.3], () => `${gloom(0.18)}${town(430, 0.45)}${box('M380,430 H820 L1300,900 H-100Z', MID, 5)}${pool(330, 600, 120)}${pool(900, 640, 150)}${G(600, 610, `${rick(-70, 0, 1.1, { who: stu(4, 74, 0.66, { pose: 'stool', mood: 'shout', lean: 14, arm: [54, 10], arm2: [40, 50] }), r: 5 })}${kim(140, 4, 1.05, { lean: 14, hd: 18, mood: 'wow', grab: [-24, -92], grab2: [-4, -92], feet: [[-24, 0], [18, 0]] })}`)}${rain(60)}`),
    // 23 집이 멀어질수록
    SC([83], [19], 'late', [0.75, 0.35], () => cam(1.25, 560, 420, `${gloom(0.2)}${dim(choga(170, 470, 0.4, { lit: 1 }), 0.9)}${aura(170, 450, 120, 0.7)}${wet(480)}${line('M150,476 C400,520 500,600 700,640 M190,472 C460,500 620,560 840,600', 4, PALE)}${G(860, 590, pull(-90, 0, 0.95, seat(stu), { pose: 'run', mood: 'tight', eyes: 'shut' }))}${rain(64, { sl: -26 })}${mist(470, 2, 0.18)}`)),
  ];
};
