// 두꺼비 신랑. ko·en: 단계마다 시작하는 본문 줄 번호
import animals from './kit-animals.js';
import korea from './kit-korea.js';
export default (k) => {
  const { K, L, RED, A, when, N, G, P, limb, cut, pine, house, jar, grass, hills, ground, moon, star, cloud, room } = k;
  const an = animals(k), ko = korea(k), step = () => k.at.step;
  const dots = (pts, c = L) => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
  // 두꺼비: 개구리 몸에 울퉁불퉁한 혹. samo 사모
  const toad = (o = {}) => o.up
    ? `<g>${dots([[-20, -40, 6], [-20, -56, 6], [-15, -72, 5], [-12, -92, 5]], K)}${an.frog(o)}${dots([[-10, -34, 3.4], [6, -26, 3], [-4, -52, 3.2], [9, -44, 3.4], [-8, -94, 2.6]])}${o.samo ? `<g transform="translate(6,-104)" fill="${K}">${P('M-24,4 C-26,-14 -22,-40 -6,-40 C6,-40 8,-28 10,-18 C20,-18 26,-8 24,4Z', `stroke="${L}" stroke-width="2.5"`)}${cut('M-22,-2 H22', 2.5)}${limb([[-20, -10], [-38, -16]], 4)}${limb([[20, -10], [38, -16]], 4)}<ellipse cx="-46" cy="-18" rx="13" ry="7"/><ellipse cx="46" cy="-18" rx="13" ry="7"/></g>` : ''}</g>`
    : `<g>${o.jump ? dots([[-32, -54, 6], [-18, -62, 6], [-2, -72, 6]], K) : dots([[-38, -28, 7], [-26, -39, 7], [-10, -48, 7]], K)}${an.frog(o)}${o.jump ? dots([[-20, -44, 3.4], [-4, -56, 3.6], [8, -48, 3]]) : dots([[-22, -22, 3.6], [-14, -42, 3], [2, -44, 3.4], [6, -30, 3]])}</g>`;
  const gma = (o = {}) => ko.wife({ old: true, ...o });
  const gpa = (o = {}) => ko.grandpa(o);
  const lord = (o = {}) => ko.rich({ beard: 'long', ...o });
  const sis = (o = {}) => ko.maiden({ tie: K, wide: 30, ...o }); // 언니: 넓은 소매, 검은 댕기
  const third = (o = {}) => ko.maiden(o); // 셋째 딸: 붉은 댕기
  const scholar = (o = {}) => ko.seonbi({ hold: null, beard: null, ...o });
  const heart = (x, y, s = 1) => G(x, y, P('M0,24 C-40,-4 -24,-36 0,-16 C24,-36 40,-4 0,24Z', `fill="${RED}"`), s);
  const hop = (d) => P(d, `fill="none" stroke="${K}" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round" opacity=".7"`);
  const mansion = (x, y, s, o = 1) => `<g opacity="${o}">${G(x, y, ko.giwa(), s)}</g>`;
  return [
    { ko: [0], en: [0], sky: 'dusk', light: [0.55, 0.3], draw: () => `${moon(760, 130, 50)}${ko.peaks(0.18, 560)}${hills(0.12, 0.26)}${pine(1120, 556, 1.9, 0.5)}${ground()}${G(270, 574, house(), 1.4)}${G(90, 584, jar(0.8))}
${G(620, 582, gma({ mood: 'sad', arm: [[12, -178], [36, -156], [28, -130]] }), 1.15)}${N('할머니', 620, 260)}${G(850, 582, gpa({ mood: 'sad' }), 1.12, -1)}${grass(1010, 578, 1)}` },
    { ko: [2], en: [1], sky: 'day', light: [0.55, 0.3], draw: () => `<circle cx="640" cy="120" r="54" fill="#fff"/>${hills(0.12, 0.26)}${G(1090, 500, ko.willow(), 1.25)}${ground('M-40,560 C160,540 380,550 520,560 C560,580 580,640 600,715 H-40Z')}${ground('M860,715 C870,600 900,560 960,550 C1060,540 1160,550 1240,540 V715Z')}${ko.water(596, 120, 0.4)}
${G(300, 560, gma({ kneel: true, lean: 16, mood: 'talk', arm: [[12, -176], [56, -176], [88, -164]], hold: `<g fill="${K}">${limb([[0, 14], [0, -20]], 9)}${P('M-9,-20 h18 l5,-62 q-14,-10 -28,0Z')}</g>`, hr: 60 }), 1.25)}${N('할머니', 326, 266)}${G(500, 568, ko.rock(), 0.42)}${G(500, 506, ko.cloth(), 0.55)}
${G(150, 560, ko.tray({}), 0.9)}${G(730, 622, ko.rock({ w: 1.7 }), 0.36)}${G(734, 566, A(toad({ open: true }), { t: [[0, 0], [0, -10]] }), 1.6, -1)}${N('두꺼비', 710, 420)}${hop('M1010,530 Q960,380 890,510 Q870,430 826,480')}` },
    { ko: [5, 6], en: [4, 5], sky: 'day', light: [0.5, 0.3], draw: () => `${P('M640,520 C760,400 900,360 1240,350 V700 H640Z', `fill="${K}" opacity=".26"`)}${mansion(1010, 372, 0.6, 0.55)}${ground()}${G(230, 574, house(), 1.3)}
${G(520, 584, toad({ up: true, open: step() === 1, arm: step() ? [44, -96] : [40, -60] }), 1.9)}${N('두꺼비', 530, 340)}${when(0, A(G(604, 484, ko.broom(), 1.05, 1, 12), { o: [604, 484], r: [-8, 10] }) + P('M640,576 q20,-26 40,-6 q20,-20 34,4Z', `fill="${K}"`), 1)}
${G(860, 582, gma({ mood: step() ? 'sad' : 'happy' }), 1.18, -1)}${N('할머니', 860, 254)}${when(1, heart(676, 330, 1.2) + `<circle cx="640" cy="380" r="7" fill="${RED}"/>`)}${G(1070, 580, ko.logs(), 0.9)}` },
    { ko: [9], en: [6], sky: 'day', light: [0.5, 0.35], draw: () => `${hills(0.1, 0.2)}${pine(1140, 556, 1.9, 0.45)}<g opacity=".45">${G(760, 578, ko.giwa(), 1.75)}</g>${ground()}${G(760, 580, lord({ arm: [[16, -176], [56, -170], [92, -176]] }), 1.35, -1)}${N('정승', 750, 184)}
${G(330, 584, step() ? toad({ up: true }) : A(toad({ hd: 16 }), { o: [30, 0], r: [2, 9] }), 1.5)}${N('두꺼비', 340, 430)}${hop('M60,560 Q110,440 170,556 Q210,470 256,548')}` },
    { ko: [13], en: [9], sky: 'day', light: [0.5, 0.4], draw: () => `${ko.giwaRoom(90, 1110, 130)}${G(330, 578, sis({ mood: 'angry', arm: [[12, -176], [48, -186], [80, -204]], arm2: [[-14, -176], [-40, -160], [-50, -130]], hd: -12 }), 1.4, -1)}${N('언니', 320, 196)}${G(560, 578, sis({ mood: 'angry', hd: -10, braid: 110 }), 1.35, -1)}
${G(940, 578, third({ arm: [[12, -176], [34, -156], [26, -134]] }), 1.3, -1)}${N('셋째딸', 940, 218)}${G(730, 580, toad({ hd: 14 }), 1.4, -1)}${N('두꺼비', 710, 440)}<g stroke="${K}" stroke-width="7" fill="none">${P('M170,300 l-34,-12 M168,340 l-38,4')}</g>${ground('M-40,576 H1240 V715 H-40Z')}` },
    { ko: [15], en: [10], sky: 'dawn', light: [0.5, 0.4], draw: () => `${hills(0.08, 0.16)}${ground('M-40,600 C300,590 700,596 1240,588 V715 H-40Z')}${G(350, 600, third({ kneel: true, lean: 14, mood: 'happy', arm: [[12, -176], [60, -150], [106, -128]] }), 2)}${N('셋째딸', 390, 130)}${G(760, 600, toad({ up: true, arm: [50, -76] }), 2.6, -1)}${heart(620, 170, 1.4)}${G(1060, 590, ko.plum(), 1.25)}` },
    { ko: [16], en: [11], sky: 'day', light: [0.5, 0.35], draw: () => `${mansion(600, 576, 1.7, 0.28)}${ground()}${G(600, 582, ko.meal({ big: true }), 1.3)}${G(400, 582, ko.halo(ko.bride(), 3), 1.3)}${G(800, 582, toad({ up: true, samo: true, arm: [40, -72] }), 2, -1)}${N('셋째딸', 400, 180)}${N('두꺼비', 790, 286)}
${G(150, 584, gma({ mood: 'happy' }), 1)}${G(1000, 584, gpa({ mood: 'happy' }), 1, -1)}${G(1130, 584, lord({ mood: 'happy' }), 1, -1)}${G(300, 110, ko.lantern(), 0.9)}${G(900, 110, ko.lantern(), 0.9)}${P('M0,96 Q300,130 600,104 T1200,96', `fill="none" stroke="${K}" stroke-width="5"`)}` },
    { ko: [17, 19], en: [12, 13], sky: 'night', light: [0.5, 0.5], draw: () => `${room(60, 1140, 120)}${G(180, 576, ko.oilLamp(), 1.3)}${G(1010, 576, ko.chest(), 1.2)}
${G(760, 578, toad({ up: true, arm: [40, -56], shut: step() === 1 }), 2.7)}${N('두꺼비', 780, 222)}${G(430, 578, third({ sit: true, hair: 'jjok', braid: 0, mood: 'smile', arm: step() ? [[12, -176], [40, -190], [74, -200]] : [[12, -176], [50, -160], [92, -150]] }), 1.6)}${N('셋째딸', 430, 248)}
${when(1, P('M690,300 C640,280 600,280 552,364 C590,350 640,380 690,440Z', `fill="${K}" stroke="${L}" stroke-width="4"`) + dots([[640, 320, 8], [670, 350, 9], [625, 350, 6], [676, 390, 7]]) + `<g stroke="${K}" stroke-width="7">${P('M560,320 l-24,-24 M590,280 l-10,-32 M640,256 l4,-32')}</g>`)}${ground('M-40,576 H1240 V715 H-40Z')}` },
    { ko: [20], en: [14], sky: 'night', light: [0.62, 0.42], draw: () => `${room(60, 1140, 120)}<g fill="${RED}">${[40, 65, 90, 115, 140, 220, 245, 270, 295, 320].map((r) => P('M-11,-190 L0,-256 L11,-190Z', `transform="translate(740,400) rotate(${r})"`)).join('')}</g>
${G(740, 578, A(scholar({ mood: 'happy', arm: [[12, -176], [40, -160], [58, -150]] }), { t: [[0, 0], [0, -6]] }), 1.38, -1)}${N('두꺼비', 740, 150)}${G(340, 578, third({ hair: 'jjok', braid: 0, mood: 'talk', arm: [[12, -176], [40, -190], [30, -216]], arm2: [[-14, -176], [-40, -190], [-54, -214]] }), 1.4)}${N('셋째딸', 340, 196)}
${G(960, 582, `<g>${P('M-70,0 C-90,-20 -60,-34 -40,-24 C-30,-44 0,-40 8,-26 C30,-44 60,-30 56,-14 C80,-14 84,0 70,2Z', `fill="${K}"`)}${dots([[-44, -12, 5], [-14, -22, 5], [14, -12, 4], [40, -16, 5]])}</g>`, 1.3)}${ground('M-40,576 H1240 V715 H-40Z')}` },
    { ko: [23], en: [17], sky: 'day', light: [0.75, 0.3], draw: () => `${hills(0.1, 0.22)}${P('M560,560 C700,440 900,410 1240,400 V715 H560Z', `fill="${K}" opacity=".3"`)}${G(930, 420, scholar({ walk: true, mood: 'happy' }), 0.7)}${G(1040, 416, third({ hair: 'jjok', braid: 0, walk: true, mood: 'happy' }), 0.7)}${heart(990, 190, 0.9)}${ground()}
${G(230, 582, A(sis({ mood: 'sad', arm: [[12, -176], [44, -160], [48, -190]] }), { t: [[0, 0], [0, -14]] }), 1.5)}${N('언니', 236, 176)}${G(480, 582, A(sis({ mood: 'cry', braid: 110 }), { t: [[0, -14], [0, 0]] }), 1.42)}
<g stroke="${K}" stroke-width="7" fill="none">${P('M96,560 l-34,-10 M100,530 l-30,-22 M604,556 l34,-10 M600,526 l28,-22')}</g>` },
    { ko: [25], en: [18], sky: 'dawn', light: [0.4, 0.3], draw: () => `<circle cx="820" cy="140" r="60" fill="#fff"/>${ko.peaks(0.14, 560)}${ground()}${mansion(330, 576, 1.15)}${G(690, 584, gma({ mood: 'happy' }), 1.02)}${N('할머니', 690, 290)}${G(820, 584, gpa({ mood: 'happy' }), 1.02, -1)}${G(960, 584, third({ hair: 'jjok', braid: 0, mood: 'happy' }), 1.02, -1)}${N('셋째딸', 960, 296)}${G(1100, 584, scholar({ mood: 'happy' }), 1.02, -1)}${N('두꺼비', 1100, 250)}` },
    { ko: [26], en: [19], sky: 'dawn', light: [0.5, 0.3], draw: () => `<circle cx="600" cy="130" r="64" fill="#fff"/>${hills(0.1, 0.22)}${G(150, 400, ko.plum(), 1.05)}${P('M-40,400 C200,388 900,392 1240,396 V430 H-40Z', `fill="${K}"`)}${ko.water(424, 260, 0.22)}
${G(500, 398, third({ hair: 'jjok', braid: 0, mood: 'happy' }), 0.98)}${G(700, 398, scholar({ mood: 'happy' }), 0.98, -1)}<g opacity=".8"><g transform="translate(500,440) scale(.8,-.72)">${third({ hair: 'jjok', braid: 0, mood: 'happy' })}</g><g transform="translate(700,440) scale(-1.7,-1.5)">${toad({ up: true, arm: [40, -72] })}</g></g>${heart(600, 200, 1)}
${G(1000, 470, ko.lotus(), 0.9)}` },
  ];
};
