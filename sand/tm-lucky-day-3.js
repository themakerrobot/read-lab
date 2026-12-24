// 운수 좋은 날 3화. ko·en: 단계마다 시작하는 본문 줄 번호. 1920년대 경성, 눈이 올 듯하다 비가 내리는 겨울날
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
  const inn = (g = '', o = 0.3) => `${gloom(o)}${aura(620, 330, 560, 0.85)}${line('M-40,60 H1240 M200,60 V560 M1010,60 V560', 16, MID)}${cap('M-40,570 H1240 V900 H-40Z', MID)}${g}`;
  const cup = (x, y, s = 1) => G(x, y, `${oval(0, -22, 28, 8, L, 4)}${box('M-28,-22 C-26,-4 -14,0 0,0 C14,0 26,-4 28,-22 Q0,-12 -28,-22Z', L, 4)}`, s);
  const bar = (y = 520, g = '') => `${rect(-20, y, 1260, 26, TAN, 6)}${cap(`M-20,${y + 26} H1240 V900 H-20Z`, MID)}${line(`M160,${y + 26} V900 M600,${y + 26} V900 M1040,${y + 26} V900`, 4)}${g}`;
  const folks = (y, back = 0) => [[150, chi.with({ beard: '', fat: 0, top: 'jeo', c: TAN })], [300, doll('', { hat: 'flat', c: L })], [900, doll('', { hair: 'part', top: 'vest' })], [1060, doll('', { hat: 'fedora', top: 'turu', c: PALE })]].map(([x, d], i) => d(x, y, 1.3, { mood: ['laugh', 'smile', 'laugh', 'smile'][i], ...(back ? { mood: 'worry' } : {}), arm: [20, 60] }, x > 600 ? -1 : 1)).join('');
  const soup = (x, y, s = 1, st = 1) => ttuk(x, y, s, { steam: st });
  const hangB = G(6, 24, `${line('M-22,0 L0,-24 L22,0', 4)}${ttuk(0, 36, 0.52, { steam: 0 })}`); // 끈에 매어 든 뚝배기
  const babe = doll('개똥이', { kid: 1, hair: 'crop', c: L, c2: PALE, leg: 18, tor: 40, bw: 16, al: 19, w: 25, ch: 25, hs: 1.12 });
  // 어두운 행랑방. 이불에 덮인 아내는 머리카락과 손만
  const room = (g = '', o = 0.5) => `${gloom(o)}${hanji(120, 110, 170, 270, { c: MID })}${matT(540, MID)}${g}`;
  const still = (x, y, s = 1) => bed(x, y, s, `${box('M-172,-30 C-186,-62 -150,-74 -126,-62 C-112,-54 -112,-34 -122,-24 C-140,-18 -160,-18 -172,-30Z', K, 3)}${line('M-170,-34 C-196,-26 -200,-10 -216,-6 M-172,-26 C-190,-14 -190,-4 -204,4', 7)}`);
  return [
    // 1 돈을 주워 주는 치삼이
    SC([0], [0], 'dusk', [0.5, 0.45], () => inn(`${bar(300).slice(0, 0)}${chi(720, 640, 1.5, { pose: 'squat', mood: 'worry', arm: [58, 60], arm2: [50, 50] }, -1)}${kim(380, 640, 1.55, { mood: 'shout', flush: 1, arm: [48, -30], arm2: [-40, 40], feet: [[-28, 0], [26, 0]] })}${coin(560, 640, 17)}${coin(620, 654, 17)}${coin(500, 660, 17)}${coin(900, 650, 17)}`, 0.2)),
    // 2 양푼에 떨어져 우는 돈
    SC([2], [1], 'dusk', [0.5, 0.5], () => `${gloom(0.25)}${aura(600, 420, 420, 0.9)}${box('M300,430 H900 C880,590 780,640 600,640 C420,640 320,590 300,430Z', TAN, 7)}${oval(600, 430, 300, 62, K, 7)}${oval(600, 434, 262, 46, L, 4)}${coin(600, alt(330, 380), 40)}${line('M600,250 V120 C600,60 700,60 760,30', 5, L)}${line('M480,400 l-34,-40 M720,400 l34,-40 M540,372 l-16,-46 M660,372 l16,-46', 8, L)}${line('M430,500 q170,50 340,0', 4, MID)}`),
    // 3 또 부어, 또 부어
    SC([4], [], 'dusk', [0.5, 0.4], () => inn(`${bust(kim, 540, 470, 3.7, { mood: 'drunk', flush: 1, arm: [40, -4], hold: G(6, 6, cup(0, 8, 0.8)) })}${bar(600, list(5, (i) => cup(760 + i * 70, 598, 1.3)))}`, 0.2)),
    // 4 껄껄 웃는 소리에 모두 돌아봄
    SC([7], [2], 'dusk', [0.5, 0.35], () => inn(`${dim(folks(600), 0.75)}${chi(730, 645, 1.5, { mood: 'calm', brow: 'up', arm: [20, 70] }, -1)}${kim(520, 645, 1.6, { mood: 'laugh', flush: 1, hd: -14, arm: [78, 16], arm2: [-30, 60] })}`, 0.2)),
    // 5 꾀꼬리 소리 흉내
    SC([13], [], 'dusk', [0.5, 0.35], () => inn(`${dim(folks(600), 0.75)}${kim(600, 650, 1.65, { view: 'q', mood: 'drunk', eyes: 'arc', mouth: 'oh', flush: 1, lean: -8, arm: [24, -24], arm2: [54, 40] })}${T.think(860, 160, 95, sil(K, lady(0, 84, 0.56, { arm: [40, 0] })), [690, 230], 120)}${T.note(420, 170, 1.1)}`, 0.2)),
    // 6 웃음 끝의 울음
    SC([20], [3], 'dusk', [0.45, 0.4], () => `${gloom(0.35)}${aura(540, 350, 380, 0.85)}${dim(folks(640, 1), 0.4)}${kim(540, 980, 2.5, { mood: 'cry', tear: 1, flush: 0.6, hd: 16, arm: [30, 40], arm2: [36, 50] })}${bar(620, cup(780, 618, 1.4))}`),
    // 7 우리 마누라가 죽었다네
    SC([25], [4], 'dusk', [0.5, 0.4], () => `${gloom(0.4)}${aura(600, 380, 420, 0.8)}${kim(430, 650, 1.6, { pose: 'stool', hd: 22, lean: 16, mood: 'shut', arm: [50, 56], arm2: [56, 50] })}${rect(370, 550, 110, 100, MID, 5)}${chi(790, 650, 1.5, { mood: 'wow', lean: -8, arm: [30, 10], arm2: [40, 40] }, -1)}${cap('M-40,650 H1240 V900 H-40Z', K)}`),
    // 8 내가 술을 먹다니
    SC([33], [], 'dusk', [0.5, 0.5], () => `${gloom(0.4)}${aura(560, 420, 420, 0.85)}${bar(520, `${cup(400, 518, 1.5)}${G(780, 512, cup(0, 0, 1.5), 1, 1, 96)}${oval(860, 512, 60, 9, L, 3)}`)}${kim(560, 860, 2.1, { lean: 34, hd: 30, mood: 'cry', arm: [40, 40], arm2: [70, 44], af: 1 })}${chi(960, 880, 2.1, { mood: 'worry', arm: [84, 20], arm2: [40, 60] }, -1)}`),
    // 9 죽기는 누가 죽어
    SC([37], [5], 'dusk', [0.5, 0.35], () => inn(`${kim(470, 645, 1.6, { mood: 'laugh', tear: 1, flush: 1, lean: -6, arm: alt([54, -10], [44, -6]), arm2: alt([30, -16], [42, -10]), af: 1, feet: [[-26, 0], [24, 0]] })}${line('M600,300 l24,-24 M610,330 h34 M586,276 l8,-34', 6, L)}${chi(830, 645, 1.5, { mood: 'worry', arm: [16, 60] }, -1)}`, 0.25)),
    // 10 안 죽었대도
    SC([43], [6], 'dusk', [0.5, 0.4], () => `${gloom(0.35)}${aura(500, 330, 400, 0.85)}${bust(kim, 500, 470, 4.2, { mood: 'shout', brow: 'sad', tear: 1, flush: 0.6, arm: [40, 30] })}${chi(990, 900, 2, { mood: 'worry', arm: [60, 30] }, -1)}`),
    // 11 의연히 내리는 비
    SC([48], [], 'night', [0.25, 0.45], () => `${gloom(0.35)}${aura(270, 440, 330, 0.7)}${tavern(250, 540, 1.25, { lit: 1 })}${wallT(640, 1240, 530, 130)}${wet(540, K)}${pool(420, 620, 130)}${pool(860, 650, 170)}${kim(800, 630, 1.2, { view: 'back', pose: 'reel', hd: 10, arm: [30, 80], arm2: [-30, 80] })}${rain(84)}${splashT(590, 14)}`),
    // 12 설렁탕을 들고 다다른 집
    SC([51], [7], 'night', [0.5, 0.45], () => `${gloom(0.3)}${wallT(-40, 520, 560, 220)}${gateT(640, 560, 1.75, { open: 1 })}${wallT(770, 1240, 560, 220)}${wet(560, K)}${aura(330, 560, 200, 0.5)}${kim(330, 650, 1.35, { mood: 'weary', lean: 8, arm: [30, 60], hold: hangB })}${rain(70)}${pool(900, 660, 150)}`),
    // 13 무덤 같은 정적
    SC([55], [9], 'night', [0.5, 0.45], () => `${gloom(0.4)}${choga(610, 520, 2.0, { door: 1, c: MID, roofC: K })}${box('M380,540 H840 V562 H380Z', TAN, 5)}${cap('M-40,562 H1240 V900 H-40Z', K)}${G(560, 575, box('M-22,0 q0,-12 18,-10 h10 q10,2 8,10Z M18,4 q0,-12 18,-10 h10 q10,2 8,10Z', L, 3))}${pool(270, 640, 130, MID)}${rain(40, { o: 0.55 })}`),
    // 14 두려움을 쫓는 고함
    SC([60], [12], 'night', [0.5, 0.4], () => `${gloom(0.45)}${aura(560, 340, 300, 0.7)}${bust(kim, 560, 500, 3.8, { mood: 'shout', brow: 'sad', arm: [50, 10] })}${line('M760,300 q40,-20 70,0 M770,344 q50,-10 90,14 M750,262 q30,-34 64,-30', 7, L)}${rain(60, { o: 0.7 })}`),
    // 15 왈칵 연 방문
    SC([64], [13], 'night', [0.55, 0.4], () => T.fr(`${gloom(0.45)}${dim(box('M380,60 H860 L980,620 H260Z', L, 0.1), 0.35)}${matT(500, MID)}${still(660, 560, 1.2)}`, 300, 50, 640, 580).replace(/$/, sil(K, kim(420, 690, 2.1, { view: 'back', arm: [64, 10], arm2: [-30, 80], hold: '' })).replace(/#1a100a/g, '#3a2614'))),
    // 16 한구석의 설렁탕, 일어나지 않는 사람
    SC([67], [14], 'night', [0.3, 0.55], () => room(`${aura(260, 540, 280, 0.75)}${soup(250, 640, 1.25)}${still(800, 620, 1.6)}${dim(sil(K, G(640, 560, kim(0, 0, 1.75, { view: 'back', arm: [40, 80], arm2: [-40, 80] }))), 0.45)}`, 0.45)),
    // 17 울 기운조차 없는 개똥이
    SC([71], [15], 'night', [0.5, 0.45], () => room(`${aura(520, 470, 340, 0.75)}${still(790, 630, 1.6)}${babe(500, 645, 1.75, { pose: 'sit', mood: 'sad', eyes: 'shut', tear: 1, arm: [30, 34], arm2: [36, 30], view: 'q' })}`, 0.5)),
    // 18 왜 말이 없어
    SC([77], [16], 'night', [0.4, 0.45], () => room(`${aura(420, 430, 360, 0.7)}${still(690, 640, 1.8)}${kim(330, 645, 1.65, { pose: 'kneel', lean: 34, mood: 'worry', arm: [70, 60], arm2: [60, 64], hat: '' })}`, 0.5)),
    // 19 또 대답이 없네
    SC([84], [], 'night', [0.6, 0.3], () => `${gloom(0.55)}${hanji(760, 100, 260, 380, { c: TAN })}${dim(line('M800,120 l-12,40 M880,180 l-12,40 M960,140 l-12,40 M840,300 l-12,40 M930,340 l-12,40', 6, MID), 0.8)}${matT(560, K)}${sil(K, kim(430, 700, 1.9, { pose: 'kneel', lean: 20, hd: 24, view: 'side', arm: [30, 70] }))}`),
    // 20 뚝뚝 떨어지는 눈물
    SC([90], [17], 'night', [0.5, 0.5], () => `${gloom(0.5)}${aura(600, 420, 330, 0.75)}${box('M-40,470 C300,400 800,430 1240,480 V900 H-40Z', TAN, 6)}${line('M200,450 q40,120 0,240 M960,460 q-30,110 20,230', 4, MID)}${G(560, 470, box('M-190,30 C-120,-10 -60,-24 0,-20 C40,-20 90,-10 96,10 C100,30 60,42 0,42 C-70,46 -130,60 -190,70Z', L, 6) + line('M10,-8 L90,8 M4,10 L92,22', 4))}${[[520, alt(150, 230)], [640, alt(250, 330)], [580, alt(330, 180)]].map(([x, y]) => box(`M${x},${y} q30,48 0,66 q-30,-18 0,-66Z`, L, 5)).join('')}`),
    // 21 식어 가는 설렁탕과 빈 방
    SC([92], [18], 'night', [0.35, 0.5], () => `${gloom(0.45)}${hanji(760, 90, 220, 330, { c: TAN })}${dim(line('M800,120 l-10,34 M860,200 l-10,34 M930,140 l-10,34 M820,300 l-10,34 M940,320 l-10,34', 6, MID), 0.8)}${matT(530, MID)}${aura(400, 540, 330, 0.85)}${soup(400, 640, 2, 0)}${line('M400,470 q-14,-26 0,-52 q14,-26 0,-50', 8, L)}${line('M560,640 l130,-18', 9)}${line('M560,640 l130,-18', 4, TAN)}${dim(sil(K, kim(1010, 640, 1.3, { pose: 'kneel', view: 'back', lean: 0, hd: 14, feet: [[-20, -4], [20, -4]] })), 0.6)}`),
  ];
};
