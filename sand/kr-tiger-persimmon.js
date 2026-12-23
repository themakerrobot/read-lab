// 호랑이와 곶감
// 호랑이 — 덩치만 크고 어수룩한 겁쟁이: 옆으로 처진 귀, 동그란 눈, 팔자 눈썹. 소도둑 — 머리띠, 갸름한 얼굴에 말린 콧수염과 짧은 수염, 어깨에 멘 밧줄.
import korea from './kit-korea.js';
export default (k) => {
  const { K, L, RED, A, when, N, G, P, limb, cut, baby, cow, gotgam, pine, house, hills, ground, star, moon, drift, room, lamp } = k;
  const { folk, wife, halo, peaks } = korea(k, { view: 'front' });
  const at = () => k.at.step;
  // 겁쟁이 호랑이: 귀를 옆으로 눕히고 눈을 동그랗게(scared 면 더 크게)
  const EARS = 'M0,-190 C-6,-220 16,-228 26,-212 C32,-202 26,-192 20,-186Z M34,-188 C36,-216 58,-218 62,-200 C64,-188 54,-178 46,-174Z';
  const timid = (s, scared) => { const r = scared ? 14 : 10; return s.replaceAll(EARS, 'M8,-196 C-6,-232 -52,-228 -58,-194 C-60,-176 -42,-172 -24,-182Z M32,-194 C52,-228 98,-216 100,-180 C100,-160 78,-160 58,-174Z').replaceAll('<path d="M-16,-170 q-13,-7 -21,5 q13,7 21,-5Z" />', `<circle cx="-24" cy="-162" r="${r}"/><circle cx="${scared ? -24 : -28}" cy="-161" r="${scared ? 5 : 4.6}" fill="${K}"/>${P('M-46,-172 L-24,-186 L-20,-181 L-43,-167Z')}`); };
  const tigerWalk = ({ scared, ...o } = {}) => timid(k.tigerWalk(o), scared), tigerUp = ({ scared, ...o } = {}) => timid(k.tigerUp(o), scared);
  const thead = (open, scared) => `<g fill="${K}">${timid(k.thead(open, 0), scared)}</g>`;
  // 소도둑: 어깨에 멘 밧줄
  const thief = (o = {}) => folk({ hat: 'band', beard: 'short', stache: 'curl', face: 'slim', brow: o.mood === 'happy' ? 'thick' : undefined, extra: P('M-26,-186 C-6,-160 20,-134 34,-104', `fill="none" stroke="${L}" stroke-width="6" stroke-dasharray="9 5"`), ...o });
  const mom = (o = {}) => wife(o);
  // 펑펑 내리는 눈(문장마다 조금씩 움직임)
  const snow = (n = 50, y1 = 560, x0 = 0) => Array.from({ length: n }, (_, i) => { const j = i + (k.at.line % 2) * 3; return `<circle cx="${(x0 + ((j * 137.5) % (1200 - x0))).toFixed(0)}" cy="${(j * 211 + i * 17) % y1}" r="${4.5 + (i % 3) * 2}" fill="${L}"/>`; }).join('');
  const winter = (m = 860) => `${moon(m, 130, 52)}${hills(0.2, 0.36)}`;
  // 외양간: 기둥, 짚단, 뒤 울짱
  const straw = (x, y, s) => G(x, y, `<g fill="${K}">${P('M-70,0 C-64,-40 -30,-60 0,-58 C34,-60 66,-40 74,0Z')}${cut('M-50,-6 L-34,-40 M-22,-4 L-14,-52 M10,-4 L8,-50 M38,-6 L26,-46 M60,-6 L46,-34', 3)}</g>`, s);
  const barn = (x = 420, w = 680) => `<g fill="${K}">${P(`M${x - 40},230 L${x + w * 0.48},150 L${x + w + 40},230 L${x + w + 20},260 L${x - 20},260Z M${x},250 h26 v340 h-26Z M${x + w - 26},250 h26 v340 h-26Z`)}${cut(`M${x},228 L${x + w * 0.48},168 L${x + w},228`, 3)}${P(`M${x + 20},450 h${w - 40} v14 h-${w - 40}Z M${x + 20},520 h${w - 40} v14 h-${w - 40}Z`, 'opacity=".35"')}</g>`;
  // 새근새근 잠든 아기(이불 덮음)
  const asleep = `<g fill="${K}"><path d="M-150,0 C-160,-26 -80,-30 -70,0Z"/>${k.fist(-88, -44, 34, 3.6)}<circle cx="-110" cy="-32" r="6" fill="${RED}" opacity=".5"/><circle cx="-66" cy="-32" r="6" fill="${RED}" opacity=".5"/>${k.pen('M-90,-78 q12,-10 9,7', 4)}${k.pen('M-108,-44 q7,6 14,0 M-82,-44 q7,6 14,0 M-94,-28 q6,5 12,0', 3)}<path d="M-62,0 C-68,-48 -40,-78 20,-78 C110,-80 160,-40 164,0Z" stroke="${L}" stroke-width="4"/>${cut('M-40,-62 C-50,-40 -50,-20 -44,-2', 7)}${cut('M10,-52 l12,-10 l12,10 l-12,10Z M70,-46 l12,-10 l12,10 l-12,10Z M40,-22 l12,-9 l12,9 l-12,9Z M106,-20 l12,-9 l12,9 l-12,9Z', 2.8)}</g>`;
  const inside = (extra) => `${winter(1060)}${room(66, 640)}${G(110, 420, gotgam(3), 0.9)}${extra}${ground('M-40,574 H690 V588 H1240 V715 H-40Z')}${drift('M690,580 C860,556 1040,566 1240,548 V606 H690Z')}`;
  const zz = (x, y, s) => G(x, y, P('M0,0 H26 L0,30 H26', `fill="none" stroke="${K}" stroke-width="6"`), s);
  return [
    // 눈 덮인 산골 → 산비탈을 내려오는 호랑이
    { ko: [0, 1], en: [0, 0], sky: 'winter', light: [0.7, 0.25], draw: () => `${moon(930, 120, 52)}${peaks(0.3, 640)}${P('M-40,250 C140,270 300,340 460,440 C620,530 800,570 1240,574 V715 H-40Z', `fill="${K}"`)}${P('M-40,236 C140,256 300,326 464,428 C624,518 800,556 1240,560 V590 C800,588 620,556 452,462 C300,372 140,296 -40,276Z', `fill="${L}"`)}${pine(110, 280, 1.1, 0.85)}${pine(1130, 566, 1.6, 0.7)}${G(920, 572, house(), 0.95)}${when(1, `${G(400, 414, tigerWalk({}), 0.95, -1, 26)}${N('호랑이', 470, 200)}`)}${snow(70)}` },
    // 외양간 옆으로 살금살금
    { ko: [3], en: [2], sky: 'winter', light: [0.35, 0.4], draw: () => `${winter(1060)}${ground()}${drift()}${G(230, 574, house(), 1.25)}${barn(440, 330)}${G(610, 584, cow, 0.62)}${G(884, 588, `<g transform="scale(1,.92)">${tigerWalk({})}</g>`, 0.82)}${N('호랑이', 860, 370)}${snow()}` },
    { ko: [4], en: [3], sky: 'winter', light: [0.28, 0.5], draw: () => `${inside(`${G(560, 576, lamp, 1.1)}${G(240, 578, mom({ hd: 8, mood: 'talk', arm: [[12, -178], [44, -166], [74, -150]] }), 1.15)}${N('엄마', 252, 270)}
${G(420, 578, A(baby({ cry: true }), { r: [-4, 4] }), 1.35)}${N('아기', 420, 420)}<g fill="none" stroke="${K}" stroke-width="6">${P('M350,420 l-20,-16 M490,420 l20,-16 M500,462 l24,-2')}</g>`)}${G(850, 586, tigerWalk({ walk: false }), 0.95)}${N('호랑이', 830, 340)}${snow(34, 420, 700)}` },
    // 곶감 하나에 뚝(가까이)
    { ko: [10, 11], en: [7, 8], sky: 'late', light: [0.5, 0.5], draw: () => `<rect width="1200" height="675" fill="${L}" opacity=".7"/>${G(90, 300, gotgam(4), 1.3)}${ground('M-40,632 H1240 V715 H-40Z')}${G(330, 700, mom({ hd: 6, mood: at() ? 'smile' : 'talk', arm: [[12, -178], [70, -176], [128, -196]] }), 2)}${N('엄마', 350, 140)}${G(588, 292, gotgam(1), 2.6)}
${G(850, 640, A(baby({ cry: at() < 1 }), { r: at() ? [0, 0] : [-4, 4] }), 3)}${N('아기', 850, 270)}${when(0, `<g fill="none" stroke="${K}" stroke-width="9">${P('M730,320 l-34,-26 M970,320 l34,-26 M990,400 l44,-4')}</g>`, 1)}` },
    // 문밖에서 깜짝 놀란 얼굴(가까이)
    { ko: [12], en: [9], sky: 'winter', light: [0.3, 0.45], draw: () => `${moon(1080, 110, 46)}${P('M-40,-20 H330 V640 H-40Z', `fill="${K}"`)}${P('M20,130 H270 V520 H20Z', `fill="${L}"`)}${P('M145,130 V520 M20,230 H270 M20,330 H270 M20,430 H270', `stroke="${K}" stroke-width="8"`)}<g opacity=".4">${G(110, 520, mom({ arm: [[12, -178], [44, -166], [74, -160]] }), 0.95)}${G(222, 520, baby(), 0.9)}</g>
${G(800, 800, tigerUp({ a1: [-96, -150], a2: [80, -170], scared: true, open: true }), 2.5)}${N('호랑이', 740, 60)}<g fill="none" stroke="${K}" stroke-width="10">${P('M470,180 l-40,-26 M456,250 l-46,-4 M960,130 l34,-34')}</g>${snow(30, 640, 340)}` },
    // 외양간 짚 더미 뒤에 숨어 벌벌
    { ko: [14], en: [11], sky: 'winter', light: [0.5, 0.5], draw: () => `${winter(160)}${ground()}${drift('M-40,560 C100,540 260,556 380,560 V612 H-40Z')}${barn(380, 760)}${G(980, 584, cow, 0.95)}${G(560, 640, A(tigerUp({ a1: [-70, -190], a2: [40, -196], scared: true, hd: 4 }), { t: [[-4, 0], [4, 0]] }), 1.3)}${G(560, 588, halo(straw(0, 0, 1), 3), 2.1)}${N('호랑이', 540, 290)}
${P('M420,340 q-14,16 0,34 M404,330 q-20,26 0,56 M690,340 q14,16 0,34 M706,330 q20,26 0,56', `fill="none" stroke="${K}" stroke-width="6"`)}` },
    { ko: [15, 16], en: [12, 13], sky: 'night', light: [0.2, 0.3], draw: () => `${winter(160)}${ground()}${drift('M-40,560 C100,540 260,556 380,560 V612 H-40Z')}${barn(380, 760)}<g opacity=".55">${G(1010, 584, cow, 0.8)}</g>
${when(1, `${G(720, 580, thief({ mood: 'happy', hd: 6, lean: 6, arm: [[12, -176], [50, -160], [84, -136]], arm2: [[-14, -176], [-40, -160], [-62, -138]] }), 1.15)}`)}${G(590, 588, halo(tigerWalk({ walk: false, scared: true }), 3), 1.05)}${N('소도둑', at() ? 726 : 240, 270)}${when(0, `${G(220, 584, thief({ walk: true, lean: 14, mood: 'happy', arm: [[12, -176], [44, -160], [72, -166]], arm2: [[-14, -176], [30, -140], [62, -140]] }), 1.2)}`, 1)}` },
    { ko: [18], en: [15], sky: 'night', light: [0.6, 0.3], draw: () => `${winter(880)}${ground()}${drift()}${barn(-420, 460)}${G(480, 586, tigerWalk({ walk: false, scared: true }), 1.2, -1)}${N('호랑이', 510, 330)}
${G(330, 410, thief({ ride: true, mood: 'happy', arm: [[12, -176], [44, -200], [60, -236]] }), 1.1)}${N('소도둑', 330, 90)}${P('M190,470 q-40,-120 40,-230', `fill="none" stroke="${K}" stroke-width="7" stroke-dasharray="22 16"`)}${snow(40)}` },
    // 으악, 곶감이다!(가까이)
    { ko: [19], en: [16], sky: 'night', light: [0.6, 0.4], draw: () => `${star(1080, 80)}${hills(0.2, 0.36)}${G(250, 440, thief({ ride: true, mood: 'happy', arm: [[12, -176], [50, -160], [84, -136]] }), 1.3)}${P('M-40,330 C140,270 420,280 560,360 L640,715 H-40Z', `fill="${K}"`)}${cut('M60,320 q26,70 -4,150 M180,296 q30,80 0,170 M300,290 q30,80 4,170 M420,304 q26,70 4,150', 15)}
${G(680, 520, A(thead(true, true), { r: [-3, 4] }), 2.7, -1)}${ground('M-40,640 H1240 V715 H-40Z')}${N('호랑이', 880, 130)}${N('소도둑', 260, 90)}<g fill="none" stroke="${RED}" stroke-width="11">${P('M990,280 l50,-30 M1004,350 l56,-4 M960,210 l34,-44')}</g>${snow(36)}` },
    { ko: [20], en: [17], sky: 'late', light: [0.3, 0.3], draw: () => `${moon(260, 120, 50)}${peaks(0.3, 640)}${P('M-40,640 C200,620 480,560 760,480 C920,430 1080,400 1240,390 V715 H-40Z', `fill="${K}"`)}${P('M-40,628 C200,608 480,546 756,466 C916,418 1080,388 1240,378 V404 C1080,414 924,444 764,494 C484,574 200,632 -40,652Z', `fill="${L}"`)}${pine(1080, 410, 1.6, 0.9)}${pine(110, 620, 1.7, 0.6)}
${G(560, 540, `${tigerWalk({ open: true, scared: true })}`, 1, -1, -15)}${N('호랑이', 540, 290)}${G(396, 440, thief({ ride: true, lean: -14, mood: 'surprise', sweat: true, arm: [[12, -176], [30, -214], [58, -240]], arm2: [[-14, -176], [-40, -210], [-62, -236]] }), 0.95)}${N('소도둑', 360, 130)}
<g fill="none" stroke="${K}" stroke-width="7" opacity=".7">${P('M30,420 h130 M10,480 h120 M60,540 h90')}</g>${snow(40)}` },
    // 나뭇가지에 대롱대롱, 멀리 달아나는 호랑이
    { ko: [22], en: [19], sky: 'late', light: [0.6, 0.25], draw: () => `${moon(960, 130, 54)}${hills(0.18, 0.36)}${ground()}${drift()}
<g transform="translate(1200,0) scale(-1,1)" fill="${K}">${P('M1050,600 C1070,460 1040,340 1070,200 C1060,120 1090,60 1120,-20 L1190,-20 C1150,100 1150,200 1160,300 C1160,420 1170,500 1200,600Z M1080,190 C960,140 800,120 640,136 L640,116 C800,94 980,106 1090,150Z')}${limb([[820, 120], [800, 80], [760, 60]], 9)}${limb([[720, 126], [690, 100], [650, 90]], 8)}</g>
${A(G(400, 510, thief({ mood: 'sad', sweat: true, arm: [[14, -180], [44, -250], [34, -312]], arm2: [[-16, -180], [-46, -250], [-36, -312]] }), 1.2), { o: [400, 126], r: [-6, 6] })}${N('소도둑', 400, 195)}
${G(880, 586, tigerWalk({ scared: true }), 0.75, -1)}${N('호랑이', 900, 400)}<g fill="none" stroke="${K}" stroke-width="6">${P('M600,500 h-70 M590,540 h-90')}</g>${snow(40)}` },
    // 새근새근 잠든 아기(가까이)
    { ko: [26], en: [22], sky: 'late', light: [0.45, 0.55], draw: () => `<rect width="1200" height="675" fill="${L}" opacity=".65"/><rect x="810" y="90" width="270" height="230" fill="${K}" opacity=".5"/>${G(1010, 150, `<circle r="26" fill="${L}"/>`)}${P('M945,90 V320 M810,205 H1080 M806,86 H1084 V324 H806Z', `fill="none" stroke="${K}" stroke-width="10"`)}${G(90, 250, gotgam(3), 1.3)}${ground('M-40,600 H1240 V715 H-40Z')}
${G(300, 602, mom({ sit: true, hd: 14, mood: 'smile', arm: [[12, -178], [60, -150], [116, -120]] }), 1.9)}${G(740, 602, asleep, 1.75)}${G(1080, 600, lamp, 1.6)}${G(668, 548, `<path d="M-14,0 C-16,-14 16,-14 14,0 C12,6 6,2 2,8 C-4,16 -12,10 -14,0Z" fill="${RED}" stroke="${L}" stroke-width="3"/>`, 2)}${zz(640, 400, 0.8)}${zz(690, 340, 1.1)}${zz(750, 270, 1.4)}` },
  ];
};
