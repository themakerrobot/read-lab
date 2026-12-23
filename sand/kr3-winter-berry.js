// 겨울 산딸기. ko·en: 단계마다 시작하는 본문 줄 번호
import animals from './kit-animals.js';
import korea from './kit-korea.js';
export default (k) => {
  const { K, L, RED, A, when, N, G, P, limb, cut, pine, house, jar, grass, hills, ground, moon, cloud, snow, room, wall } = k;
  const an = animals(k), ko = korea(k), step = () => k.at.step;
  const dad = (o = {}) => ko.folk({ hat: 'knot', beard: 'short', ...o });
  const boy = (o = {}) => ko.boy({ hat: 'braid', body: 'pants', ...o });
  const sato = (o = {}) => ko.sato(o);
  const berry = (x, y, s = 1) => G(x, y, `${P('M-17,-8 C-14,-18 14,-18 17,-8 C22,8 8,24 0,24 C-8,24 -22,8 -17,-8Z', `fill="${RED}"`)}${cut('M-9,-2 v1 M9,-2 v1 M0,6 v1 M-8,12 v1 M8,12 v1', 4.5)}${P('M-18,-12 L0,-22 L18,-12 L6,-12 L0,-4 L-6,-12Z', `fill="${K}"`)}`, s);
  const basket = (full = true) => `<g fill="${K}">${full ? berry(-30, -44, 1.2) + berry(0, -50, 1.3) + berry(30, -44, 1.2) : ''}${P('M-58,-34 H58 L44,0 H-44Z')}${cut('M-52,-24 H52 M-48,-12 H48 M-30,-34 V0 M0,-34 V0 M30,-34 V0', 2.6)}${P('M-52,-34 C-50,-116 50,-116 52,-34', `fill="none" stroke="${K}" stroke-width="7"`)}</g>`;
  // 말풍선 생각: (dx,dy) 쪽으로 작은 방울이 이어짐
  const think = (x, y, s, inner, dx = -1) => G(x, y, `<g fill="${L}" stroke="${K}" stroke-width="6">${P('M-130,60 C-190,50 -184,-30 -124,-34 C-114,-100 -36,-116 0,-78 C46,-120 124,-90 124,-34 C182,-24 182,50 130,60 C96,98 -90,98 -130,60Z')}<circle cx="${dx * 130}" cy="110" r="14"/><circle cx="${dx * 160}" cy="146" r="9"/></g>${inner}`, s);
  const snowGround = 'M-40,572 C160,556 320,576 520,566 C760,556 900,576 1240,560 V636 H-40Z';
  const snowed = () => `${ground()}${P(snowGround, `fill="${L}"`)}`;
  const flake = (x, y, s) => G(x, y, `<g stroke="${K}" stroke-width="7" stroke-linecap="round">${[0, 60, 120].map((r) => `<path transform="rotate(${r})" d="M0,-40 V40 M-10,-32 L0,-22 L10,-32 M-10,32 L0,22 L10,32" fill="none"/>`).join('')}</g>`, s);
  const wind = (x, y) => P(`M${x},${y} q30,-20 60,0 t60,0`, `fill="none" stroke="${K}" stroke-width="6" opacity=".5"`);
  // 관아: 큰 동헌 대청에 앉은 사또 / 멀리 흐린 동헌
  const court = (x, who) => `${G(x, 604, ko.office(), 1.9)}${G(x, 484, who, 0.86)}`;
  const far = (x, s = 1.4) => `<g opacity=".4">${G(x, 576, ko.office(), s)}</g>`;
  return [
    { ko: [0], en: [0], sky: 'day', light: [0.5, 0.3], draw: () => `${ground('M-40,596 H1240 V715 H-40Z')}${court(600, sato({ sit: true, mood: 'angry', arm: [[12, -176], [50, -184], [84, -190]] }))}${N('원님', 600, 316)}
${G(230, 606, ko.halo(ko.folk({ hat: 'knot', walk: true, lean: 14, mood: 'sad', arm: [[12, -176], [40, -200], [30, -232]], arm2: [[-14, -176], [-40, -200], [-30, -232]] }), 5), 0.95)}${G(262, 392, ko.halo(ko.rock(), 4), 0.62)}
${G(920, 606, ko.halo(ko.folk({ hat: 'towel', mood: 'sad', walk: true, lean: 14, arm: [[12, -176], [50, -170], [84, -160]] }), 5), 0.95)}${G(1080, 606, A(ko.halo(an.goose({ open: true, walk: true }), 4), { t: [[0, 0], [14, -8]] }), 0.95)}` },
    { ko: [2, 3], en: [1, 2], sky: 'winter', light: [0.4, 0.3], draw: () => `${hills(0.14, 0.28)}${snowed()}${G(230, 574, ko.gate({ wall: false, open: true }), 1.45)}
${G(490, 578, sato({ mood: 'angry', arm: step() ? [[12, -176], [46, -186], [80, -190]] : [[12, -176], [40, -160], [62, -160]] }), 1.28)}${N('원님', 490, 176)}${G(830, 584, dad({ kneel: true, mood: 'sad', hd: -8, arm: [[12, -176], [36, -160], [56, -166]] }), 1.2, -1)}${N('아버지', 846, 330)}
${when(1, think(750, 140, 0.85, G(0, 56, basket(), 1.05)))}${snow(52)}` },
    { ko: [6], en: [5], sky: 'night', light: [0.5, 0.55], draw: () => `${room(90, 1110, 150)}${G(210, 576, ko.oilLamp(), 1.05)}${G(480, 576, dad({ sit: true, mood: 'sad', hd: 22, lean: 14, arm: [[12, -176], [40, -160], [34, -200]] }), 1.5)}${N('아버지', 500, 276)}
${G(770, 576, boy({ arm: [[12, -176], [40, -166], [58, -196]] }), 1.45, -1)}${N('꼬마', 764, 292)}${G(1000, 576, jar(1.2))}<g fill="none" stroke="${K}" stroke-width="6" opacity=".5">${P('M590,396 q24,-14 44,2 q18,14 36,0')}</g>${ground('M-40,576 H1240 V715 H-40Z')}` },
    { ko: [9], en: [7], sky: 'winter', light: [0.6, 0.3], draw: () => `${ko.peaks(0.2, 560)}${P('M-40,560 C240,520 420,470 640,450 C860,430 1040,430 1240,420 V715 H-40Z', `fill="${K}"`)}${P('M-40,560 C240,520 420,470 640,450 C860,430 1040,430 1240,420 V600 C1000,560 700,600 500,626 H-40Z', `fill="${L}"`)}
${G(960, 446, ko.gate({}), 0.95)}${pine(90, 556, 1.8, 0.7)}${G(420, 524, boy({ walk: true, lean: 8, arm: [[12, -176], [36, -150], [40, -122]] }), 1)}${N('꼬마', 430, 322)}
<g fill="${K}" opacity=".7">${[[360, 546], [316, 560], [268, 566], [220, 580], [172, 582], [124, 596]].map((p) => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="13" ry="6"/>`).join('')}</g>${snow(56)}` },
    { ko: [10, 13], en: [8, 9], sky: 'winter', light: [0.55, 0.3], draw: () => `${hills(0.12, 0.26)}${snowed()}${far(760, 1.55)}${G(790, 586, sato({ mood: 'angry', arm: [[12, -176], [50, -178], [84, -180]] }), 1.3, -1)}${N('원님', 790, 180)}${G(1040, 586, ko.guard(), 1.1, -1)}
${G(260, 588, boy({ mood: 'talk', arm: step() ? [[12, -176], [46, -190], [70, -214]] : [[12, -176], [36, -150], [48, -136]], hd: -8 }), 1.2)}${N('꼬마', 250, 344)}
${when(1, think(210, 180, 0.95, `${G(-20, 60, dad({ lie: true, mood: 'cry' }), 0.72)}${G(66, 58, an.snake({ coil: true }), 0.62, -1)}`, 1))}${snow(40)}` },
    { ko: [14, 15], en: [10, 11], sky: 'winter', light: [0.5, 0.4], draw: () => `${snowed()}${G(860, 700, A(sato({ mood: step() ? 'talk' : 'happy', lean: step() ? 0 : -9, arm: step() ? [[12, -176], [40, -160], [62, -160]] : [[12, -176], [40, -150], [30, -122]] }), { o: [0, 0], r: step() ? [0, 0] : [-2, 2] }), 2, -1)}${N('원님', 850, 88)}
${G(330, 690, boy({ mood: 'talk', hd: -10, arm: step() ? [[12, -176], [50, -180], [84, -204]] : [[12, -176], [36, -150], [48, -136]] }), 2)}${N('꼬마', 330, 292)}
${when(0, `<g fill="none" stroke="${K}" stroke-width="9">${P('M640,150 l-44,-22 M630,210 l-52,-4 M640,266 l-46,18')}</g>`, 1)}${when(1, think(200, 150, 0.9, `${berry(-54, 0, 2.2)}${flake(60, 0, 1.15)}`, 1))}${snow(40)}` },
    { ko: [16], en: [12], sky: 'winter', light: [0.5, 0.5], draw: () => `${G(600, 1330, sato({ mood: k.at.line % 2 ? 'sad' : 'sleep', beard: 'short', arm: [[12, -176], [40, -160], [62, -160]] }), 4)}${N('원님', 640, 70)}${A(`<path d="M360,350 C390,400 396,430 360,446 C322,430 330,400 360,350Z" fill="${L}" stroke="${K}" stroke-width="7"/>`, { t: [[0, 0], [-6, 36]] })}
<g fill="${K}"><circle cx="860" cy="470" r="12"/><circle cx="910" cy="470" r="12"/><circle cx="960" cy="470" r="12"/></g>${N('꼬마', 200, 500)}` },
    { ko: [18], en: [13], sky: 'winter', light: [0.5, 0.35], draw: () => `${hills(0.12, 0.26)}${snowed()}${far(600, 1.6)}${G(620, 586, sato({ mood: 'sad', hd: 14 }), 1.25, -1)}${N('원님', 620, 196)}${G(420, 590, boy({ mood: 'happy' }), 1.1)}
${[[90, 'towel', 1], [230, 'knot', 1], [960, 'gat', -1], [1110, 'band', -1]].map(([x, h, f], i) => G(x, 594, A(h === 'towel' ? ko.wife({ hat: h, mood: 'happy', arm: [[12, -178], [48, -180], [34, -210]] }) : ko.folk({ hat: h, body: h === 'gat' ? 'coat' : 'pants', beard: i === 2 ? 'long' : null, mood: 'happy', arm: [[12, -176], [48, -180], [34, -210]] }), { r: i % 2 ? [-4, 3] : [3, -4] }), 1.12, f)).join('')}` },
    { ko: [19], en: [14], sky: 'day', light: [0.5, 0.3], draw: () => `${hills(0.12, 0.24)}${snowed()}${G(960, 574, ko.gate({ wall: false, open: true }), 1.35)}${G(690, 580, sato({ mood: 'happy', lean: 16, hd: 6, arm: [[12, -176], [50, -160], [92, -150]] }), 1.4, -1)}${N('원님', 640, 200)}
${G(420, 588, boy({ mood: 'happy', hd: -8, arm: [[12, -176], [38, -156], [50, -160]] }), 1.35)}${N('꼬마', 400, 312)}${pine(110, 560, 1.9, 0.5)}` },
    { ko: [22], en: [17], sky: 'day', light: [0.3, 0.3], draw: () => `<circle cx="330" cy="140" r="58" fill="#fff"/>${ko.peaks(0.14, 560)}${hills(0.1, 0.22)}${snowed()}${G(960, 576, house(), 1.3)}
${G(700, 584, dad({ mood: 'happy', arm: [[12, -176], [50, -190], [84, -206]], arm2: [[-14, -176], [-44, -196], [-62, -226]] }), 1.15, -1)}${N('아버지', 700, 266)}${A(G(330, 566, boy({ walk: true, mood: 'happy', lean: 10, arm: [[12, -176], [50, -200], [68, -240]], arm2: [[-14, -176], [-44, -190], [-60, -220]] }), 1.2), { t: [[0, 0], [26, -26]] })}${N('꼬마', 340, 300)}
<g fill="none" stroke="${K}" stroke-width="7" opacity=".6">${P('M90,440 h110 M60,490 h120')}</g>` },
    { ko: [24], en: [], sky: 'day', light: [0.5, 0.3], draw: () => `${cloud(200, 120, 0.8, 0.2)}${hills(0.12, 0.24)}${ground()}${far(420, 1.5)}${G(960, 580, ko.plum(), 1.2)}${G(420, 584, sato({ mood: 'happy', arm: [[12, -176], [50, -170], [84, -170]] }), 1.25)}${G(548, 372, ko.riceCakes(), 0.7)}${G(690, 584, ko.wife({ hat: 'towel', mood: 'happy', arm: [[12, -178], [40, -176], [64, -184]] }), 1.1, -1)}${G(840, 584, ko.folk({ hat: 'knot', mood: 'happy' }), 1.1, -1)}${G(180, 584, boy({ mood: 'happy', arm: [[12, -176], [40, -190], [56, -226]] }), 1.1)}` },
    { ko: [25], en: [19], sky: 'day', light: [0.5, 0.25], draw: () => `<circle cx="620" cy="130" r="58" fill="#fff"/>${ko.peaks(0.14, 560)}${hills(0.1, 0.22)}${ground()}
${G(260, 580, dad({ mood: 'happy', lean: 12, arm: [[12, -176], [50, -160], [90, -140]] }), 1.15)}${N('아버지', 280, 270)}${G(900, 582, boy({ mood: 'happy', arm: [[12, -176], [50, -190], [84, -196]] }), 1.35, -1)}${N('꼬마', 900, 316)}
<g fill="none" stroke="${K}" stroke-width="8">${P('M560,584 C540,480 480,430 400,420 M570,584 C566,460 600,380 680,350 M580,584 C600,500 680,440 780,430 M560,520 C520,500 470,510 440,530 M590,500 C650,490 700,520 730,540')}</g>
${[[430, 440], [500, 430], [520, 490], [620, 400], [700, 370], [660, 470], [740, 460], [690, 520], [460, 530], [580, 460]].map((p, i) => G(p[0], p[1], P('M0,0 C-10,-24 10,-40 28,-40 C34,-22 22,-2 0,0Z M0,0 C-24,-2 -40,-18 -36,-34 C-16,-36 0,-22 0,0Z', `fill="${K}"`), 0.8, i % 2 ? 1 : -1)).join('')}${[[404, 424], [684, 354], [784, 434], [438, 536], [734, 546], [560, 420], [610, 520]].map((p) => berry(p[0], p[1], 1.25)).join('')}${G(400, 584, basket(), 0.95)}` },
  ];
};
