// 이춘풍전. 단계마다 시작하는 본문 줄 번호. 네 막짜리 무대극처럼: 막이 오르고 내리는 무대, 발치의 조명등. 숙종 때 서울과 평양
// 춘풍 — 통통한 볼, 위로 뻗친 콧수염, 삐뚜름한 갓, 흰 도포에 붉은 술띠(평양 부엌에서는 이마 수건에 숯검정, 기운 옷)
// 김씨 — 곧은 눈썹, 쪽머리, 황토 저고리에 검은 치마(비장일 때 반듯한 갓, 밤색 전복에 붉은 띠) / 추월 — 큰머리에 떨잠, 가는 눈, 붉은 치마 / 감사 — 사모에 흰 염소수염
import joseon from './kit-joseon.js';
export default (k) => {
  const J = joseon(k), { K, L, RED, G, S, TAN, MID, PALE, line, box, cap, rect, dot, oval, list, dim, mk, bust, cam, alt, sil, aura, shade, gloom, ridge, dopo, dopoB, gwan, gwanB } = J;
  // ── 인물 ──
  const tiltG = G(2, -1, J.gatG, 1, 1, 12);
  const cv = { top: 'gown', c: L, c2: L, flare: 18, w: 25, ch: 25, jaw: 0.35, beard: 'jebi', bw: 27, fat: 0.45 };
  const chun = mk('춘풍', { ...cv, hat: tiltG }, { sl: L, ov: dopo(L, RED, '', 98, 25), ovB: dopoB(L, RED, '', 98, 25) });
  const chunI = chun.with({ hat: J.topknot });
  const soot = `${box('M-26,-11 Q0,-24 26,-13 L26,-3 Q0,-14 -26,-1Z', PALE, 3.4)}${cap('M-17,13 q6,-5 10,1 q-2,7 -8,5Z')}${cap('M17,7 q5,-3 5,3 q-3,5 -6,2Z')}`;
  const chunS = mk('춘풍', { ...cv, top: 'jeo', c: MID, c2: TAN, hat: soot, patch: 1, roll: 1, fat: 0.25 });
  const kim = mk('김씨', { fem: 1, hair: 'jjok', c: TAN, c2: K, w: 20.5, ch: 27, jaw: 0.5, brow2: 1, tie2: RED });
  const bi = mk('김씨', { fem: 1, top: 'gown', hair: 'crop', hat: 'gat', c: L, c2: MID, flare: 13, w: 20.5, ch: 27, jaw: 0.5, brow2: 1, foot: K, bw: 22, leg: 62, tor: 94 }, { sl: L, ov: J.jeonbok(MID, RED, 21), ovB: J.jeonbokB(MID, RED, 21) });
  const chu = mk('추월', { fem: 1, hair: 'jjok', hat: J.bigHair, c: PALE, c2: RED, w: 20, ch: 28, jaw: 0.1, flare: 30, tie2: K }, { hatB: J.bigHairB });
  const gam = mk('', { top: 'turu', c: TAN, c2: L, hat: J.samo, beard: 'tash goat', bc: L, old: 1, w: 22 }, { sl: TAN, ov: gwan(TAN, K), ovB: gwanB });
  // ── 무대: open 막이 열린 만큼(0 닫힘 ~ 1) ──
  const stage = (g, open = 1) => { const w = 560 * (1 - open) + 110, one = (x0, x1, f) => `${box(`M${x0},-30 H${x1} C${x1 - f * 14},200 ${x1 + f * 6},420 ${x1 - f * 30},600 Q${(x0 + x1) / 2},616 ${x0},600Z`, MID, 6)}${line(list(Math.max(2, Math.round(Math.abs(x1 - x0) / 44)), (i) => { const X = x0 + ((x1 - x0) * (i + 0.6)) / Math.max(2, Math.round(Math.abs(x1 - x0) / 44)); return `M${X.toFixed(0)},30 Q${(X - f * 12).toFixed(0)},320 ${(X - f * 6).toFixed(0)},596 `; }), 4, K)}`;
    return `${g}${one(-30, w, 1)}${one(1230, 1200 - w, -1)}${box(`M-30,-30 H1230 V62 ${list(8, (i) => `Q${1230 - 79 - i * 157.5},${118} ${1230 - (i + 1) * 157.5},62 `)}Z`, RED, 6)}${box('M-40,598 H1240 V900 H-40Z', K, 4)}${list(8, (i) => aura(110 + i * 140, 590, 70, 0.75) + box(`M${88 + i * 140},612 q22,-34 44,0Z`, TAN, 3))}`; };
  const boards = (y = 470) => `${box(`M-40,${y} H1240 V900 H-40Z`, TAN, 5)}${line(list(13, (i) => `M${-60 + i * 110},${y} L${-300 + i * 150},715 `), 3, MID)}`;
  const home = (y = 470, o = {}) => `${J.giwa(620, y + 14, 1.35, { w: 260, n: 4, ...o })}`;
  const jar = (x, y, s = 1) => G(x, y, `${box('M-30,-52 C-60,-46 -96,-40 -104,-22 C-108,0 -60,8 -30,2Z', MID, 5)}${oval(-28, -25, 13, 28, K, 4)}`, s);
  const loom = (x, y, s = 1) => G(x, y, `${line('M-110,0 V-170 M110,0 V-120 M-110,-60 H110 M-110,-160 L110,-110', 13)}${line('M-110,0 V-170 M110,0 V-120 M-110,-60 H110 M-110,-160 L110,-110', 5, TAN)}${box('M-100,-150 L96,-106 V-96 L-100,-100Z', L, 3)}${line(list(9, (i) => `M${-88 + i * 21},${-146 + i * 4.7} v${46 - i * 4} `), 2.4, MID)}${line('M-16,-196 V-70', 7)}${line('M-50,-190 H18', 7)}`, s);
  const silk = (x, y, s = 1, c = RED) => G(x, y, `${box('M-60,0 C-70,-60 -20,-70 -10,-120 L40,-120 C50,-70 90,-60 80,0 Q10,16 -60,0Z', c, 4)}${line('M-20,-10 Q-10,-60 8,-110 M30,-6 Q36,-60 26,-112', 3, L)}`, s);
  const kitchen = (g) => `${rect(-30, -30, 1270, 640, MID, 0.1)}${line(list(5, (i) => `M-30,${70 + i * 90} H1240 `), 3, K)}${box('M-40,560 H1240 V900 H-40Z', TAN, 5)}${g}`;
  const river = (y) => `${box(`M-40,${y} H1240 V900 H-40Z`, PALE, 4)}${line(list(11, (i) => `M${((i * 233) % 1150)},${y + 16 + ((i * 37) % 70)} h${50 + (i % 3) * 20} `), 3.4, MID)}`;
  return [
    // 1 제1막: 빈 쌀독과 막 돌아온 주인
    S(0, 0, 'dusk', [0.5, 0.45], () => stage(`${home(450, { open: 1, lit: 1 })}${boards(480)}${jar(860, 560, 1.05)}${G(770, 560, line('M0,0 h6 M20,6 h6 M-24,8 h6 M40,-4 h5', 6, L))}${chun(390, 578, 1.35, { n: 1, pose: 'reel', mood: 'smile', eyes: 'arc', arm: [58, -16], arm2: [-40, 40] })}${kim(660, 578, 1.32, { n: 1, view: 'q', mood: 'glare', arm: [22, 66], arm2: [30, 60] }, -1)}`, 0.86)),
    // 2 내 맹세하고 글로도 쓰겠소
    S(3, 3, 'night', [0.45, 0.45], () => `${J.room('', { night: 1, y: 470 })}${aura(520, 330, 460, 0.85)}${G(330, 600, box('M-210,30 L-150,-120 H220 L300,30Z', L, 6) + line(list(4, (i) => `M${150 - i * 74},-96 q8,12 2,24 q-8,12 4,24 q8,12 ${i === 3 ? '0,8' : '2,34'} `), 8))}${bust(chunI, 760, 420, 3.1, { n: 1, mood: 'sad', look: [0.8, 1], hd: 14, arm: [88, 36], arm2: [30, 76], hold: J.brushT(4, 26, 0.55, -8) }, -1)}${J.candle(120, 480, 1.5)}`),
    // 3 바느질과 길쌈으로 모은 오백 냥
    S(4, 4, 'night', [0.6, 0.45], () => `${gloom(0.3)}${J.giwa(600, 640, 2.7, { w: 260, n: 3, c: TAN, h: 150 })}${rect(300, 220, 600, 340, L, 9)}${sil(MID, `${loom(720, 552, 1.35)}${kim(560, 556, 1.05, { view: 'side', pose: 'stool', arm: alt([56, 10], [66, 26]), arm2: [50, 30] })}`)}${line('M500,220 V560 M700,220 V560 M300,330 H900 M300,445 H900', 4, MID)}${list(5, (i) => J.strung(130 + (i % 2) * 14, 612 - i * 26, 8 - (i % 2), 1.35))}`),
    // 4 열 배로 불려 오리다
    S(5, 5, 'dawn', [0.7, 0.35], () => `${ridge(250, MID, 0.35)}${J.wallK(480, 1240, 480, 130)}${J.gateK(890, 494, 1.25, { open: 1, c: MID })}${J.ground(490)}${G(1090, 610, J.horse(MID, { saddle: 1, walk: 0 }), 0.95)}${J.chest(530, 640, 1.1)}${chun(690, 640, 1.5, { n: 1, mood: 'smile', brow: 'up', arm: [74, -14], arm2: [-20, 60] })}${kim(330, 640, 1.48, { n: 1, mood: 'angry', arm: [62, 2], arm2: [30, 60], holdF: 1, hold: J.paper(-8, -46, 52, 78, { n: 2, r: 6 }) })}`),
    // 5 제2막: 평양의 추월
    S(8, 8, 'day', [0.5, 0.35], () => stage(`${ridge(250, MID, 0.35)}${river(330)}${dim(J.pav(850, 440, 1.05, '', { w: 200, hi: 70 }).replace(/<rect[^>]*x="-46"[^>]*>/, ''), 0.5)}${J.willow(250, 440, 1)}${boards(440)}${chu(500, 578, 1.32, { n: 1, mood: 'faint', arm: [58, 20], arm2: [40, 40] })}${silk(610, 580, 0.9, TAN)}${silk(690, 584, 0.75, PALE)}${chun(820, 580, 1.34, { n: 1, mood: 'smile', eyes: 'arc', arm: [66, -8], arm2: [22, 76], hold: J.strung(0, 6, 7, 0.9, 70) }, -1)}${list(7, (i) => J.nyang(660 + i * 21, 330 + ((i * 47) % 150), 9))}`, 0.96)),
    // 6 샘은 금세 말랐다
    S(11, 11, 'dusk', [0.35, 0.4], () => `${J.room(J.screen(300, 470, 1.35, 5), { y: 500 })}${bust(chu, 800, 440, 3.5, { n: 1, view: 'side', mood: 'glare', eyes: 'low', brow: 'soft', hd: -8 })}${G(300, 600, `${box('M-90,10 C-130,-30 -90,-84 -30,-70 L10,-88 L16,-60 L46,-50 C40,-10 -20,30 -90,10Z', TAN, 5)}${line('M-10,-84 Q-16,-60 14,-52', 6, RED)}`, 1.3)}${J.nyang(420, 610, 16)}`),
    // 7 아궁이 앞의 서울 한량
    S(13, 13, 'night', [0.35, 0.6], () => kitchen(`${aura(400, 520, 420, 0.95)}${box('M60,560 V360 H620 V560Z', TAN, 6)}${oval(200, 358, 110, 20, K, 5)}${oval(470, 358, 110, 20, K, 5)}${line('M200,340 q10,-30 0,-50 M470,340 q-10,-30 4,-54', 6, PALE)}${box('M390,560 V490 Q450,430 510,490 V560Z', K, 5)}${J.fire(450, 560, 0.7)}${chunS(740, 640, 1.65, { n: 1, view: 'side', pose: 'squat', mood: 'weary', arm: [66, 50], arm2: [30, 40], hold: line('M-20,6 L60,20', 9, MID) }, -1)}${J.tub(960, 640, 1.2, 1)}${G(1100, 640, list(5, (i) => line(`M-60,${-8 - i * 18} H60`, 15) + line(`M-60,${-8 - i * 18} H60`, 7, TAN)))}`)),
    // 8 제3막: 저를 비장으로 데려가 주십시오
    S(14, 14, 'day', [0.5, 0.4], () => stage(`${J.room(J.screen(780, 440, 1.3, 6), { y: 460 })}${boards(460)}${J.dang(790, 540, 1.05)}${gam(790, 516, 1.35, { pose: 'sit', mood: 'wow', arm: [36, 56], arm2: [24, 20] }, -1)}${kim(420, 580, 1.45, { n: 1, view: 'side', pose: 'kneel', mood: 'talk', arm: [56, 26], arm2: [40, 60], hd: -6 })}${G(560, 580, list(5, (i) => line(`M${i * 14},0 l8,-30`, 7) + line(`M${i * 14},0 l8,-30`, 3, L)))}`, 1)),
    // 9 갓을 쓰는 김씨
    S(16, 16, 'dawn', [0.35, 0.4], () => cam(1.06, 600, 370, `${J.room(J.pane(120, 70, 230, 330, { lit: 1 }), { y: 540 })}${J.beam(120, 400, 230, 170, 160, 0.5)}${J.mirrorT(860, 330, 2.4)}${G(855, 440, sil(MID, bi.at({ view: 'q' }, -1).g.replace(/^/, '<g transform="translate(0,210) scale(-1.15,1.15)">') + '</g>')).replace(/^/, '<clipPath id="chm"><circle cx="860" cy="330" r="100"/></clipPath><g clip-path="url(#chm)">')}</g>${bi(500, 720, 1.95, { view: 'front', mood: 'calm', arm: [52, -56], arm2: [-52, -56], hat: G(0, -7, J.gatG) })}${J.books(1080, 610, 3, 1.1)}`)),
    // 10 네가 나랏돈인 줄 알고도
    S(17, 17, 'day', [0.55, 0.3], () => `${ridge(230, MID, 0.3)}${J.hallE(690, 440, 1.25)}${bi(690, 366, 1.12, { n: 1, mood: 'angry', arm: [66, 6], arm2: [30, 50], hold: J.openBook(10, 4, 0.5) }, -1)}${J.ground(460)}${J.yeok(0)(1080, 590, 1.1, { hold: J.clubT(110, 80), arm: [34, 30] }, -1)}${J.yeok(3)(930, 600, 1.1, { hold: J.clubT(110, 80), arm: [34, 30] }, -1)}${chu(300, 640, 1.35, { view: 'side', pose: 'kneel', mood: 'worry', hd: 16, arm: [40, 44] })}${chunS(560, 644, 1.35, { n: 1, view: 'side', pose: 'kneel', mood: 'cry', hd: 18, arm: [48, 36], arm2: [46, 44] })}`),
    // 11 이 목소리가 어디서 들은 듯도 한데
    S(19, 19, 'day', [0.5, 0.4], () => `${J.ground(330)}${sil(MID, bi(980, 640, 1.9, { view: 'side', arm: [60, 0], arm2: [24, 74] }, -1))}${J.matT(470, TAN)}${chunS(520, 640, 2, { n: 1, hip: [-70, -50], lean: 74, feet: [[-150, -4, 60], [-140, -4, 60]], kn: 1, mood: 'cry', eyes: 'dot', look: [1, -1], hd: -34, arm: [70, 52], arm2: [50, -20], tear: 1 })}${J.hit(330, 470, 1.4, -10, RED)}${line('M90,430 L250,540', 26)}${line('M90,430 L250,540', 15, TAN)}`),
    // 12 제4막: 거들먹거리며 들어선 춘풍
    S(20, 20, 'dusk', [0.5, 0.45], () => stage(`${home(450, { lit: 1 })}${boards(480)}${J.chest(980, 560, 0.85)}${G(640, 580, J.soban(0, 0, 0.95, J.bowl(-40, -56, 0.8, J.rice) + J.bowl(34, -56, 0.7, J.greens)))}${chun(760, 580, 1.36, { n: 1, pose: 'sit', mood: 'glare', brow: 'up', mouth: 'open', hd: -8, arm: [60, 30], arm2: [24, 50] }, -1)}${kim(430, 580, 1.34, { n: 1, mood: 'calm', eyes: 'low', arm: [22, 66], arm2: [30, 60] })}`, 0.94)),
    // 13 비장의 옷을 입고 나온 김씨
    S(22, 22, 'night', [0.4, 0.4], () => `${J.room('', { night: 1, y: 530 })}${rect(330, 40, 330, 500, L, 9)}${aura(495, 300, 400, 0.8)}${bi(490, 640, 1.85, { n: 1, mood: 'faint', arm: [26, 60], arm2: [60, 16], hold2: G(10, 0, J.fanK, 0.55, 1, 20) })}${chun(920, 640, 1.6, { n: 1, hip: [30, -26], lean: -26, feet: [[60, 0], [84, -6]], mood: 'wow', arm: [48, -36], arm2: [-40, 70], hat: G(-10, -20, J.gatG, 1, 1, -24) }, -1)}${G(1090, 630, J.bowl(0, 0, 0.9) + line('M-60,0 l-30,-8 M50,4 l26,-14', 5))}`),
    // 14 힘을 모아 다시 일으킨 살림
    S(25, 25, 'dawn', [0.5, 0.35], () => `${ridge(230, MID, 0.3)}${J.giwa(840, 470, 1.15, { w: 220, open: 1 })}${J.ground(480)}${J.jars(1010, 540, 0.75)}${loom(240, 560, 1.1)}${J.deskK(520, 640, 1.1, `${J.openBook(-10, -54, 1.1)}${list(5, (i) => line(`M${46 + i * 8},-58 l4,-20`, 5))}`)}${kim(410, 640, 1.4, { pose: 'sit', mood: 'smile', arm: [56, 34], arm2: [40, 50], hold: J.brushT(2, 10, 0.4, 10) })}${G(770, 640, J.sack(0, 0, 1.1))}${chunI.with({ top: 'jeo', c: PALE, c2: L, roll: 1 }, {})(880, 640, 1.42, { pose: 'walk', mood: 'faint', arm: [46, 34], arm2: [54, 30], holdF: 1, hold: J.sack(6, 22, 0.72) }, -1)}`),
    // 15 막이 내리고, 무대에 남은 갓
    S(27, [], 'night', [0.5, 0.6], () => stage(`${gloom(0.45)}${boards(440)}${dim(cap('M480,-20 H720 L860,590 H340Z', L), 0.5)}${kim(470, 566, 1.12, { view: 'back' })}${G(700, 560, `${oval(0, 0, 110, 20, K, 3)}${box('M-36,-8 L-30,-92 H30 L36,-8Z', K, 3)}${line('M-34,-20 H34', 5, TAN)}${line('M-60,6 C-110,26 -90,40 -130,38 M60,6 C100,24 90,36 126,36', 4, MID)}`)}`, 0.62)),
  ];
};
