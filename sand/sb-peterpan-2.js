// 피터 팬 2화. ko·en: 단계마다 시작하는 본문 줄 번호. 인물과 곳은 kit-peterpan.js
// 존의 높은 모자는 굴뚝이 된 뒤로 존 머리에 없음
import pan from './kit-peterpan.js';
export default (k) => {
  const { K, L, RED, A, N, G, P, TAN, MID, PALE, line, box, cap, rect, dot, oval, list, fluff, SC, rays, think, wall, glow, dim, cloud, star, stars, tree, leaf, pet, acorn, wen, john, mike, tink, spark, dust, bell, toot, lost, hook, croc, clock, fly, night, sea, isle, ship, palm, trunk, fern, forest, shroom, den, lantern, hut, mermaid, tick } = pan(k);
  // 장난감 활과 화살(끝이 둥근 고무)
  const bow = (r = 0, s = 1, arrow = 1) => G(0, 0, `${line('M0,-70 Q56,0 0,70', 10)}${line('M0,-70 Q56,0 0,70', 4, TAN)}${line(`M0,-70 L${arrow ? -26 : 0},0 L0,70`, 3)}${arrow ? dart(-26, 0) : ''}`, s, 1, r);
  const dart = (x, y, s = 1, r = 0) => G(x, y, `${line('M0,0 H92', 6)}${box('M92,-10 C108,-10 108,10 92,10Z', L, 4)}${box('M0,0 L-16,-12 H4 L16,0 L4,12 H-16Z', PALE, 3)}`, s, 1, r);
  const grass = (y, n = 16) => list(n, (i) => fern(30 + (i * 1140) / (n - 1), y + ((i * 37) % 30), 0.8 + (i % 3) * 0.2));
  const lying = (x, y, s, o = {}) => G(x, y, wen(0, 0, 1, { btn: 1, mood: 'sleep', arm: [40, 44], arm2: [-40, 44], ...o }), s, 1, 82);
  const kids = (x, y, s) => `${fly(pet, 218, x + 330 * s, y - 70 * s, s, 50, { mood: 'laugh' })}${fly(wen, 214, x + 110 * s, y + 10 * s, s, 44, { mood: 'laugh', btn: 1 })}${fly(john, 230, x - 110 * s, y - 30 * s, s, 42, { hatOn: 1, mood: 'laugh' })}${fly(mike, 180, x - 300 * s, y + 50 * s, s, 46, { mood: 'laugh' })}${spark(x + 460 * s, y - 130 * s, 13)}`;
  const dayWood = (o) => forest(560, { d: 0.18, ...o });
  // 옆에서 자른 섬: 위는 나무와 호수, 아래는 숨은 방
  const cutIsle = `${sea(470, MID, 10)}${box('M120,470 C160,400 280,400 330,350 C420,280 760,280 840,350 C900,400 1040,400 1090,470 C1100,600 980,690 620,690 C240,690 110,600 120,470Z', TAN, 7)}${oval(262, 428, 132, 28, L, 5)}${line('M236,444 q14,-8 28,0', 4)}${mermaid(196, 430, 1.35)}${mermaid(352, 440, 1.25, -1)}${ship(1010, 440, 0.52)}${[[480, 316, 0.8], [600, 300, 0.95], [730, 312, 0.85]].map(([x, y, s]) => tree(x, y, s)).join('')}${box('M400,630 C370,480 460,400 620,400 C780,400 870,480 840,630Z', L, 7)}${line('M480,318 C500,370 500,390 510,420 M600,302 V402 M730,314 C716,370 720,390 716,420', 24)}${line('M480,318 C500,370 500,390 510,420 M600,302 V402 M730,314 C716,370 720,390 716,420', 13, MID)}${lantern(640, 440, 0.6)}${shroom(460, 628, 0.7)}${shroom(790, 628, 0.7)}${toot(540, 628, 0.62, { mood: 'laugh' })}${lost(0, 620, 628, 0.62, {})}${lost(1, 700, 628, 0.62, { mood: 'laugh' })}`;
  return [
    SC([0, 1], [0, 1], 'dawn', [0.6, 0.35],
      () => `${rays(860, 380, 130, 9, -170, -10, 70, TAN, 9)}${sea(440, MID, 12)}${isle(850, 460, 0.95)}${kids(350, 280, 0.95)}${cloud(1010, 120, 1, L)}`,
      () => cutIsle),
    SC([2, 3], [2, 3], 'day', [0.5, 0.35],
      () => `${cloud(160, 190, 1.3)}${cloud(1060, 130, 1.1)}${G(990, 610, `${ship(0, 0, 0.42)}`)}${sea(600, MID, 6)}${fly(pet, 218, 700, 330, 2.1, -18, { mood: 'talk', arm: [70, -46], arm2: [-66, 0], look: [-1, 0] }, 1, '피터')}${fly(wen, 214, 230, 330, 1, 24, { btn: 1, mood: 'smile' })}${fly(john, 230, 330, 500, 0.9, 24, { hatOn: 1 })}${fly(mike, 180, 130, 520, 0.9, 24, { mood: 'laugh' })}`,
      // 숲 위를 앞지르는 빛과 나무 구멍에서 내다보는 아이들
      () => `${dayWood({ xs: [150, 1080] })}${trunk(640, 610, 230, MID)}${box('M480,616 V400 Q640,220 800,400 V616 Q640,630 480,616Z', K, 6)}${lost(2, 640, 560, 1.15, { mood: 'laugh' })}${toot(560, 622, 1.1, { look: [-1, -1] })}${lost(0, 722, 620, 1.1, { mood: 'wow', look: [-1, -1] })}${line('M300,210 Q200,150 60,170 M310,240 Q200,210 90,240', 7)}${tink(370, 220, 0.75, { rot: 22, mood: 'mad', mouth: 'smile' })}`),
    SC([4, 5], [4, 5], 'day', [0.5, 0.35],
      () => `${dayWood({ xs: [80, 1130] })}${tink(620, 240, 1.35, { n: 1, mood: 'shout', arm: [40, -30], arm2: [-34, 30] })}${toot(220, 700, 1.45, { mood: 'wow', look: [1, -1] })}${lost(0, 420, 700, 1.4, { mood: 'wow', look: [1, -1] })}${lost(1, 840, 700, 1.4, { mood: 'wow', look: [-1, -1] })}${lost(2, 1010, 700, 1.4, { mood: 'wow', look: [-1, -1] })}`,
      () => `${dayWood({ xs: [70, 1140] })}${toot(520, 800, 2.2, { n: 1, mood: 'worry', look: [1, -1], arm: [92, -20], hold: G(0, 0, bow(-30, 1, 0)), arm2: [-60, 30], hold2: dart(-30, 0, 1, -30) })}${tink(1010, 200, 0.85, { mood: 'mad', mouth: 'smile', look: [-1, 0] })}`),
    SC([6, 7], [6, 6], 'day', [0.5, 0.3],
      // 아래에서 올려다본 하늘: 작은 웬디와 화살
      () => `${cloud(180, 160, 1.5)}${cloud(980, 420, 1.6)}${fly(wen, 214, 720, 200, 1.2, 10, { btn: 1, mood: 'smile', eyes: 'dot' })}${dart(560, 330, 1.2, -38)}${line('M500,384 L330,520 M530,410 L420,498 M470,366 L380,436', 6)}${fluff([[-10, 640, 120], [150, 700, 110], [1050, 700, 120], [1200, 630, 120]], MID)}${toot(330, 740, 1.1, { back: 1, arm: [66, -48], hold: bow(-40, 0.9, 0) })}`,
      () => `${dayWood({ xs: [70, 1130] })}${lying(180, 580, 1.55)}${grass(640, 13)}${toot(720, 640, 1.2, { walk: true, mood: 'wow', look: [-1, 0], arm2: [-66, 0] })}${lost(0, 860, 620, 1.15, { walk: true, mood: 'wow', look: [-1, 0] })}${lost(1, 985, 640, 1.15, { walk: true, mood: 'wow', look: [-1, 0] })}${lost(2, 1090, 620, 1.1, { walk: true, mood: 'wow', look: [-1, 0] })}`),
    SC([8], [7], 'day', [0.5, 0.35],
      () => `${dayWood({ xs: [70, 1130] })}${toot(600, 900, 3, { n: 1, mood: 'cry', eyes: 'wide', arm: [62, -40], arm2: [-62, -40] })}${lost(1, 180, 720, 1.4, { mood: 'sad', look: [1, 0] })}${lost(2, 1040, 720, 1.4, { mood: 'sad', look: [-1, 0] })}`),
    SC([9, 10], [8, 8], 'day', [0.5, 0.35],
      () => `${dayWood({ xs: [70, 1130] })}${line('M540,60 V170 M610,40 V150 M680,60 V170', 6)}${fly(pet, 218, 610, 330, 1.4, 0, { mood: 'wow', look: [0, 1], arm: [66, -30], arm2: [-66, -30] })}${lying(470, 610, 1.4)}${grass(670, 13)}${toot(190, 660, 1.1, { mood: 'sad', look: [1, 0] })}${lost(0, 1010, 660, 1.1, { mood: 'sad', look: [-1, 0] })}`,
      () => `${dayWood({ xs: [60, 1140] })}${pet(780, 850, 2.5, { n: 1, mood: 'cry', eyes: 'dot', look: [-1, 1], arm2: [-60, 30], arm: [40, 40] })}${lying(120, 600, 1.7)}${grass(680, 9)}`),
    SC([11, 12, 13], [9, 10, 11], 'day', [0.5, 0.35],
      // 단추에 걸려 멈춘 화살: 가까이
      () => `${box('M-20,250 C200,170 1000,170 1220,250 V720 H-20Z', L, 8)}${list(7, (i) => dot(120 + i * 160, 214 - 26 * Math.sin((i / 6) * 3.14), 60, L, 7))}${line('M330,190 L600,390 L870,190', 7)}${acorn(600, 400, 7.5)}${dart(170, 560, 3.4, -21)}${rays(600, 420, 170, 8, -80, 60, 50, K, 9)}`,
      () => `${dayWood({ xs: [70, 1130] })}${wen(600, 740, 2, { n: 1, btn: 1, sit: 'floor', mood: 'worry', mouth: 'open', eyes: 'dot', brow: 'sad', look: [1, 0], arm: [62, -30], arm2: [-60, 50] })}${grass(700, 13)}${toot(240, 660, 1.2, { mood: 'wow', look: [1, 0] })}${lost(1, 960, 660, 1.2, { mood: 'wow', look: [-1, 0] })}`,
      () => `${dayWood({ xs: [70, 1130] })}${pet(420, 850, 2.4, { n: 1, mood: 'laugh', arm: [90, 0], look: [1, 0], hold: G(6, -26, acorn(0, 0, 1.5)) })}${wen(800, 850, 2.3, { btn: 1, mood: 'laugh', look: [-1, 0] })}`),
    SC([14, 15, 16], [12, 13, 14], 'day', [0.5, 0.35],
      () => `${dayWood({ xs: [70, 1130] })}${toot(420, 700, 1.9, { n: 1, mood: 'sad', eyes: 'shut', mouth: 'open', lean: 16, arm: [18, 40], arm2: [-14, 44], hold: '' })}${wen(840, 700, 1.8, { btn: 1, mood: 'kind', look: [-1, 0], arm2: [-66, 0] })}${bow(80, 1, 0).replace('translate(0,0)', 'translate(230,660)')}`,
      () => `${dayWood({ xs: [70, 1130] })}${pet(360, 850, 2.4, { n: 1, mood: 'mad', mouth: 'open', look: [1, -1], arm: [94, -40] })}${tink(900, 270, 1.15, { mood: 'worry', look: [-1, 0], arm: [20, 20], arm2: [-20, 20] })}`,
      // 잎 뒤에 숨어 고개 숙인 팅커 벨
      () => `${wall(MID, 0.4)}${tink(600, 330, 2, { n: 1, r: 98, mood: 'cry', eyes: 'dot', mouth: 'sad', hd: 8, arm: [8, 34], arm2: [-8, 34] })}${[[330, 640, -50, 7], [860, 660, 50, 7], [180, 560, -80, 6], [1010, 560, 80, 6]].map(([x, y, r, s]) => leaf(x, y, r + 180, s, TAN)).join('')}`),
    SC([17, 18, 19, 20], [15, 16, 17, 18], 'day', [0.5, 0.35],
      () => `${dayWood({ xs: [50, 1150] })}${hut(600, 580, 1.7, 1, wen(0, -6, 0.62, { btn: 1, sit: 'floor', mood: 'smile' }))}${pet(250, 660, 1.2, { mood: 'laugh', arm: [70, -30], hold: line('M-40,30 L50,-60', 12) + line('M-40,30 L50,-60', 5, TAN) })}${john(930, 660, 1.15, { hatOn: 1, arm2: [-70, -20], hold2: G(0, 0, line('M0,14 V-34', 8, MID) + rect(-20, -50, 40, 18, K, 2)) })}${toot(1060, 670, 1.1, { arm: [50, 10], arm2: [-50, 10], hold: leaf(0, -30, 0, 1.4, MID) })}${lost(0, 120, 670, 1.1, { mood: 'laugh', hold: leaf(0, -30, 0, 1.4, TAN) })}${line('M860,440 l24,-20 M876,476 h32 M360,420 l-20,-20', 7)}`,
      () => `${dayWood({ xs: [50, 1150] })}${hut(860, 570, 1.45, 2, rect(-36, -104, 72, 104, K, 5))}${mike(420, 860, 2.7, { n: 1, mood: 'laugh', look: [1, -1], arm: [86, -40] })}`,
      () => `${dayWood({ xs: [50, 1150] })}${john(560, 870, 2.4, { n: 1, hatOn: 1, mood: 'flat', brow: 'up', mouth: 'open', arm: [62, -72], arm2: [-40, 40] })}${mike(930, 700, 1.5, { mood: 'laugh', arm2: [-60, -34], look: [-1, 0] })}`,
      () => `${dayWood({ xs: [50, 1150] })}${hut(600, 620, 2, 3, `${rect(-46, -122, 92, 122, L, 6)}`)}${wen(600, 640, 1.15, { n: 1, btn: 1, mood: 'laugh', arm: [66, -40], arm2: [-66, -40] })}${john(180, 670, 1.15, { mood: 'laugh', look: [1, 0] })}${mike(80, 680, 1.1, { mood: 'laugh' })}${toot(1020, 670, 1.15, { mood: 'laugh', look: [-1, 0] })}${lost(2, 1130, 680, 1.1, { mood: 'laugh' })}`),
    SC([21, 22, 23], [19, 19, 19], 'night', [0.5, 0.3],
      // 땅속 집에서 단추를 달아 주는 웬디
      () => `${den()}${lantern(600, 130)}${wen(520, 690, 1.6, { btn: 1, sit: 'floor', mood: 'smile', look: [1, 0], arm: [84, 14], hold: line('M0,0 L20,-34', 5) })}${lost(1, 740, 680, 1.35, { mood: 'laugh', look: [-1, 0] })}${pet(1010, 690, 1.25, { mood: 'smile', arm2: [-54, 20] })}${lost(0, 240, 690, 1.25, { mood: 'smile' })}${dot(728, 612, 7, L, 4)}`,
      // 등불 아래 동그랗게 모여 앉은 뒷모습들
      () => `${den(600, { sh: [] })}${lantern(600, 90, 1.3)}${shroom(600, 610, 1.4)}${wen(600, 560, 1.35, { btn: 1, sit: true, mood: 'talk', arm: [64, -20], arm2: [-64, -20] })}${[[170, 0], [330, 3], [870, 1], [1030, 2]].map(([x, i]) => lost(i, x, 720, 1.4, { back: 1 })).join('')}${john(480, 750, 1.4, { back: 1 })}${mike(720, 740, 1.4, { back: 1 })}`,
      () => `${den()}${toot(470, 860, 2.5, { n: 1, mood: 'laugh', eyes: 'dot', look: [1, 0], arm: [24, 20], arm2: [-24, 20] })}${wen(860, 850, 2.3, { btn: 1, mood: 'kind', look: [-1, 0] })}${lantern(660, 110)}`),
    SC([24, 25, 26], [20, 21, 22], 'night', [0.45, 0.35],
      // 나무 사이로 보이는 악어 그림자와 째깍 소리
      () => `${night(10, 200)}${forest(540, { d: 0.35, xs: [300, 760, 1100], c: MID })}${dim(croc(560, 590, 1.35, { clock: 0 }), 0.85)}${[300, 760].map((x, i) => trunk(x, 640, 50 + i * 8, K)).join('')}${tick(540, 300, 1.4)}${tick(930, 360, 0.9)}${tick(150, 380, 0.8)}`,
      () => `${night(12, 180)}${box('M-20,318 Q600,296 1220,318 V720 H-20Z', TAN, 6)}${[60, 200, 1130].map((x) => fern(x, 330, 1)).join('')}${croc(730, 330, 1.7, { open: 8 })}${rays(710, 242, 66, 8, 0, 315, 20, K, 6)}${pet(260, 850, 2.1, { n: 1, mood: 'talk', look: [1, -1], arm: [84, -46] })}`,
      // 피터의 말 속 후크
      () => `${den()}${think(800, 270, 220, `${hook(-40, 210, 1.15, { mood: 'cry', eyes: 'wide', brow: 'sad', arm: [30, 0], arm2: [-54, 6] })}${tick(170, 0, 1)}${line('M-160,-60 q-16,20 0,40 M-184,-70 q-20,30 0,60', 6)}`, [470, 420], 300)}${pet(320, 860, 2.4, { n: 1, mood: 'laugh', eyes: 'dot', look: [1, 0], arm: [74, 10] })}`),
    SC([27], [23], 'dusk', [0.5, 0.35],
      () => `${dayWood({ xs: [50, 1150] })}${G(600, 540, `<circle cy="-90" r="250" fill="${L}" opacity=".45"/>`)}${hut(600, 540, 1.15, 3, rect(-46, -122, 92, 122, L, 6))}${toot(480, 690, 1.35, { mood: 'laugh', arm: [70, 10] })}${wen(660, 690, 1.35, { btn: 1, mood: 'kind', arm2: [-60, 4] })}${pet(840, 690, 1.3, { mood: 'laugh' })}${john(320, 690, 1.25, { mood: 'laugh' })}${mike(180, 690, 1.25, { mood: 'laugh' })}${lost(1, 1010, 690, 1.25, { mood: 'laugh' })}${tink(960, 200, 0.75, { mood: 'laugh' })}`),
  ];
};
