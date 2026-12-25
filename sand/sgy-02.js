// 김알지. 단계마다 시작하는 본문 줄 번호. 신라 탈해왕 때, 월성 서쪽 시림 숲. 숲의 빛과 하늘에서 드리운 구름, 황금 궤짝, 흰 닭
// 호공 — 둥근 얼굴에 콧수염과 염소수염, 고깔 관, 허리에 매단 박(석탈해 편과 같음) / 탈해왕 — 긴 얼굴에 짙은 눈썹과 염소수염, 금관, 검은 긴 옷
// 신하 — 새 깃 꽂은 관, 흰 긴 수염 / 왕비 — 작은 금관에 흰 저고리, 검은 치마 / 알지 — 둥근 이마, 옅은 옷에 붉은 띠(어른이 되면 은은한 황토색 옷)
import samguk from './kit-samguk.js';
import animals from './kit-animals.js';
export default (k) => {
  const J = samguk(k), a = animals(k), { K, L, RED, A, N, G, S, TAN, MID, PALE, line, box, cap, rect, dot, oval, list, dim, bust, alt, aura, gloom, ridge, sil } = J;
  const face = { w: 21, ch: 33, jaw: 0.55, brow2: 1 };
  const wang = J.king('탈해왕', { ...face, beard: 'goat', c: K });
  const bak = `${line('M-16,-20 v12', 3, RED)}${box('M-20,-8 h8 c-2,10 10,12 8,24 c-2,14 -22,14 -24,0 c-2,-12 10,-14 8,-24Z', PALE, 3)}`;
  const ho = J.noble('호공', { c: MID, w: 25, ch: 25, jaw: 0.4, beard: 'tash goat', bw: 26 }, { hat: J.jeolpung, trim: PALE, g: bak });
  const sin = J.noble('신하', { c: PALE, w: 21, ch: 28, beard: 'long', bc: L, old: 1 }, { hat: J.jou, trim: K, sash: K });
  const bi = J.queen('왕비', { w: 21, ch: 24 });
  const alK = J.man('', { kid: 1, hat: '', hair: 'crop', w: 23, ch: 23 }, { trim: TAN, sash: RED });
  const alj = J.noble('', { c: TAN, w: 23, ch: 25, jaw: 0.2 }, { hat: J.jou, trim: K, sash: RED });
  const cock = (x, y, s = 1, o = {}, f = 1) => J.rooster(x, y, s, { c: L, ...o }, f);
  const PUR = '#7a5048'; // 자줏빛 구름
  const goldBox = (x, y, s = 1, o = {}) => J.gwe(x, y, s, { gold: 1, ...o });
  const wood = (y = 480, o = 0.55) => J.forest(y, 11, MID, o);
  return [
    // 1 가을밤 월성 서쪽 마을
    S(0, 0, 'night', [0.35, 0.55], () => `${gloom(0.2)}${dim(J.wolseong(330), 0.75)}${J.moonT(1040, 100, 34)}${J.ground(420, MID)}${J.umjip(200, 480, 0.8, { lit: 1 })}${J.umjip(900, 470, 0.7, { lit: 1 })}${J.umjip(1090, 520, 0.9)}${line('M520,720 C560,600 600,540 580,430', 60, TAN)}${aura(520, 560, 210, 0.9)}${ho(560, 645, 1.25, { view: 'back', pose: 'walk', arm: [60, 30], hold: J.lampB(0, 0, 0.8) })}`),
    // 2 숲 한가운데의 빛과 하늘에서 드리운 구름
    S(1, 1, 'night', [0.62, 0.5], () => `${gloom(0.3)}${J.stars ? J.stars(18, 200) : ''}${aura(740, 400, 380, 1)}${line('M740,400 L560,250 M740,400 L920,240 M740,400 L480,370 M740,400 L1010,380', 6, L)}${wood(500, 0.95)}${aura(740, 420, 190, 1)}${J.jajuk(740, 420, 1.2, { c: PUR, o: 0.92 })}${goldBox(740, 470, 0.36)}${J.ground(500, MID)}${sil(K, ho(210, 600, 0.95, { view: 'back', arm: [24, -20] }))}`),
    // 3 가지에 걸린 황금 궤짝과 흰 닭
    S(3, 3, 'late', [0.6, 0.4], () => `${dim(J.forest(500, 8, MID, 1), 0.4)}${aura(800, 330, 360, 1)}${J.jajuk(800, 230, 1.25, { c: PUR, o: 0.9 })}${J.ground(560)}${J.oldtree(1040, 620, 1.5, {}, -1)}${line('M1010,380 C940,300 860,262 720,250', 24)}${line('M760,256 L770,330 M850,268 L830,330', 7, RED)}${goldBox(800, 420, 0.92)}${cock(610, 640, 1.35, { hd: -18 })}${line('M700,452 q20,-16 16,-36 M716,470 q34,-14 36,-44', 5, L)}${ho(270, 645, 1.45, { n: 1, view: 'q', mood: 'wow', hd: -10, look: [1, -1], arm: [64, -26], arm2: [30, 66] })}`),
    // 4 임금에게 아룀
    S(5, 5, 'night', [0.5, 0.4], () => `${J.jeonG(J.throne(800, 530, 1.4), { y: 530 })}${aura(560, 330, 260, 0.7)}${J.deungS(560, 560, 1.3)}${wang(800, 500, 1.35, { n: 1, view: 'q', pose: 'stool', mood: 'talk', arm: [60, 20], arm2: [40, 58], lean: 6 }, -1)}${ho(330, 645, 1.4, { n: 1, view: 'side', pose: 'kneel', mood: 'talk', lean: 12, arm: [58, 30], arm2: [54, 40] })}`),
    // 5 숲으로 가는 임금의 행렬
    S(8, 7, 'dawn', [0.7, 0.4], () => `${aura(960, 330, 320, 1)}${J.jajuk(930, 200, 1, { c: PUR, o: 0.7 })}${J.forest(500, 9, MID, 0.5)}${J.ground(520)}${J.oldtree(1010, 560, 1.15, { leaf: TAN })}${line('M930,250 V330', 5, RED)}${goldBox(930, 390, 0.5)}${sil(K, [[640, 600, wang], [510, 604, sin], [390, 608, J.sinha(0, { hat: J.jeolpung })], [270, 612, J.sinha(1, { hat: J.jeolpung })]].map(([x, y, w]) => w(x, y, 1, { view: 'side', pose: 'walk' })).join('') + J.gitbal(150, 612, 1))}${ho(780, 606, 1, { view: 'q', arm: [70, -30], arm2: [24, 76] })}`),
    // 6 뚜껑을 연 궤짝 속 사내아이
    S(9, 8, 'late', [0.5, 0.5], () => `${gloom(0.25)}${line(list(16, (i) => { const t = (i / 16) * Math.PI * 2; return `M${(600 + Math.cos(t) * 330).toFixed(0)},${(330 + Math.sin(t) * 250).toFixed(0)} L${(600 + Math.cos(t) * 560).toFixed(0)},${(330 + Math.sin(t) * 420).toFixed(0)} `; }), 7, L)}${aura(600, 330, 500, 1)}${goldBox(600, 640, 2.7, { open: 1, g: G(0, -84, alK.at({ pose: 'sit', view: 'front', mood: 'faint', arm: [46, 34], arm2: [-46, 34] }).g, 0.74) })}${[[150, 610, RED], [230, 640, TAN], [990, 640, TAN], [1070, 610, RED]].map(([x, y, c]) => G(x, y, box('M0,0 C-20,-14 -22,-34 -4,-40 C8,-56 30,-44 26,-26 C36,-10 18,4 0,0Z', c, 3), 1.2)).join('')}`),
    // 7 하늘이 보낸 아이
    S(10, 9, 'dawn', [0.5, 0.35], () => `${J.forest(560, 9, MID, 0.35)}${aura(560, 330, 400, 0.9)}${bust(sin, 220, 420, 2.3, { n: 1, mood: 'talk', arm: [80, 50], arm2: [60, 80] })}${bust(wang, 800, 430, 2.5, { n: 1, mood: 'smile', eyes: 'low', look: [1, 1], hd: 8, arm: [76, 62], arm2: [60, 72] }, -1)}${J.baby(620, 610, 2.2, {}, 1)}`),
    // 8 아이를 안고 가는 길, 뒤따르는 새와 짐승
    S(12, 11, 'day', [0.45, 0.35], () => `${ridge(230, MID, 0.35)}${J.wolseong(400).replace(/^/, '<g transform="translate(640,60) scale(.55)">')}</g>${J.ground(500, PALE)}${line('M1240,470 C1000,520 700,560 -40,620', 40, L)}${wang(800, 600, 1.3, { view: 'side', pose: 'walk', mood: 'smile', arm: [50, 36], arm2: [46, 44], front: '' })}${J.baby(862, 420, 0.95)}${G(560, 620, a.deer({ walk: true }), 0.85)}${G(380, 640, a.deer({ horn: false, walk: true }), 0.6)}${G(250, 640, a.rabbit({ walk: true }), 0.7)}${G(120, 650, a.squirrel({ walk: true }), 0.7)}${[[620, 220, 1], [480, 160, 0.8], [350, 240, 0.9], [220, 180, 0.7]].map(([x, y, s]) => G(x, y, a.bird({ fly: true }), s)).join('')}`),
    // 9 이름을 짓는 밤
    S(13, 12, 'night', [0.5, 0.5], () => `${J.jeonG('', { y: 520 })}${aura(600, 420, 380, 0.95)}${goldBox(600, 640, 1.15, { open: 1, g: J.baby(-20, -92, 1.05, { shut: 1 }) })}${bi(270, 650, 1.45, { n: 1, view: 'q', pose: 'sit', mood: 'smile', arm: [58, 44], arm2: [50, 54], look: [1, 0.4] })}${wang(930, 650, 1.45, { n: 1, view: 'q', pose: 'sit', mood: 'talk', arm: [54, 20], arm2: [44, 58] }, -1)}${J.deungS(760, 540, 0.9)}`),
    // 10 흰 닭이 울던 숲, 계림
    S(17, 15, 'dawn', [0.6, 0.35], () => `${aura(760, 260, 420, 0.95)}${dim(J.forest(520, 10, MID, 1), 0.55)}${J.haze(470, 0.6, 4)}${J.ground(560)}${cock(560, 645, 2.7, { hd: -20, big: 1 })}${line('M760,240 q50,-10 60,-50 M780,280 q80,-14 100,-84 M790,320 q120,-10 150,-110', 8, L)}${J.weeds(620, 12)}`),
    // 11 총명하게 자란 태자
    S(19, 17, 'day', [0.45, 0.35], () => `${J.jeonG(`${rect(500, 120, 300, 300, L, 8)}${G(650 - 216 * 0.9, 420, J.wolseong(0), 0.32)}`, { y: 530 })}${J.table(620, 640, 1.25, `${box('M-96,-90 L-84,-104 H92 L100,-90Z', L, 4)}${line('M-70,-96 q30,-8 60,0 q30,6 70,-2', 3, MID)}${dot(-30, -100, 7, RED, 2)}${dot(30, -100, 7, K, 2)}`)}${alj(420, 645, 1.45, { view: 'q', mood: 'faint', arm: [74, 34], arm2: [24, 76], look: [1, 0.6] })}${sin(860, 645, 1.4, { n: 1, view: 'q', mood: 'talk', arm: [50, 30], arm2: [48, 24] }, -1)}`),
    // 12 왕관을 두고 물러남
    S(21, 19, 'dusk', [0.65, 0.45], () => `${J.jeonG(`${rect(700, 90, 340, 430, L, 8)}${ridge(330, MID, 0.0)}`, { y: 520, xs: [90, 1130] })}${J.beam(700, 520, 340, 200, -200, 0.5)}${G(870, 520, alj.at({ view: 'back', pose: 'walk' }).g, 1.05)}${aura(330, 420, 240, 0.85)}${J.table(330, 650, 1.5)}${rect(240, 500, 180, 26, RED, 5)}${G(330, 512, J.geum, 2.1)}`),
    // 13 땅에 뿌리를 내린 핏줄
    S(22, 20, 'day', [0.5, 0.3], () => `${aura(600, 200, 420, 0.7)}${J.oldtree(600, 400, 1.35)}${box('M-40,396 C300,380 900,410 1240,390 V900 H-40Z', MID, 5)}${line('M560,400 C540,470 420,470 340,560 C300,600 250,600 200,660 M580,404 C570,520 500,560 480,690 M620,404 C640,520 700,560 720,690 M650,400 C680,470 800,470 880,560 C920,600 980,600 1030,660 M440,500 C380,490 300,480 220,500 M780,500 C860,490 920,480 1000,500', 22)}${line('M560,400 C540,470 420,470 340,560 C300,600 250,600 200,660 M580,404 C570,520 500,560 480,690 M620,404 C640,520 700,560 720,690 M650,400 C680,470 800,470 880,560 C920,600 980,600 1030,660 M440,500 C380,490 300,480 220,500 M780,500 C860,490 920,480 1000,500', 11, TAN)}${alj(330, 398, 0.85, { view: 'q', mood: 'smile', arm: [48, 60] })}${alK(410, 400, 0.85, { mood: 'laugh', arm: [30, 10] })}${alK(850, 398, 0.9, { mood: 'laugh', pose: 'run' }, -1)}`),
    // 14 김씨 임금들의 행렬
    S(23, 21, 'late', [0.4, 0.45], () => `${J.jeonG(aura(400, 330, 360, 0.95), { y: 530 })}${sil(MID, [[1090, 0.95], [960, 1.05], [830, 1.15], [690, 1.25]].map(([x, s], i) => J.king('', { beard: ['long', 'goat', 'tash', 'full'][i] })(x, 560 + s * 40, s, { view: 'q' }, -1)).join(''))}${J.king('', { c: TAN, w: 24, ch: 26, beard: 'tash' }, { trim: K })(410, 645, 1.6, { view: 'q', mood: 'calm', arm: [30, 40], arm2: [36, 34] })}`),
    // 15 지금도 남은 계림
    S(25, 23, 'dusk', [0.5, 0.35], () => `${aura(600, 220, 380, 0.8)}${J.daereung(300, 470, 0.95, PALE)}${J.daereung(760, 460, 0.75, PALE)}${J.ground(470, TAN)}${J.oldtree(150, 640, 1.35, {})}${J.oldtree(1040, 650, 1.5, {}, -1)}${J.oldtree(720, 560, 0.8, { leaf: TAN })}${line('M560,720 C600,640 480,580 560,490', 34, L)}${petals()}`),
  ];
  function petals() { return J.petals(12, 200, 1000, 200, 600); }
};
