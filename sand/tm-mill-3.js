// 물레방아 3화. ko·en: 단계마다 시작하는 본문 줄 번호. 1920년대 농촌. 정사와 폭력, 죽음은 물레방아 바퀴와 초롱, 떨어진 신, 달빛으로만
import teen from './kit-teen.js';
export default (k) => {
  const T = teen(k), { K, L, RED, A, G, SC, TAN, MID, PALE, line, box, cap, rect, dot, oval, list, dim, doll, bust, cam, ridge, choga, aura, shade, gloom, sil, bowl, bill, coin } = T;
  // 방원 — 떡 벌어진 어깨, 각진 턱, 짙은 눈썹, 이마에 흰 수건, 기운 흰 저고리에 밤색 바지
  const bang = doll('방원', { c: L, c2: MID, hair: 'shag', hat: 'towel', w: 23, ch: 27, jaw: 0.85, brow2: 1, bw: 28, patch: 1, foot: TAN });
  const bangP = bang.with({ hat: '', beard: 'pine', thin: 1 }); // 석 달 뒤: 수건 없이 텁수룩한 턱
  // 아내 — 후리후리한 키, 갸름한 얼굴, 긴 눈썹, 쪽머리, 옅은 저고리에 붉은 고름, 검은 치마(신치규 집에서는 wifS 누런 비단 저고리)
  const wif = doll('아내', { fem: 1, hair: 'jjok', c: PALE, c2: K, tie2: RED, w: 20, ch: 28, jaw: 0.2, leg: 65, tor: 92, bw: 20 });
  const wifS = wif.with({ c: TAN });
  // 신치규 — 쉰 넘은 부자, 탕건, 희끗한 콧수염과 염소수염, 살찐 몸, 누런 두루마기
  const JG = box('M-25,-14 L-23,-42 L-8,-46 L-4,-62 H20 L25,-14 Q0,-26 -25,-14Z', K, 3) + line('M-20,-36 L18,-40', 2.6, TAN);
  const sin = doll('신치규', { top: 'turu', c: TAN, c2: L, hair: 'crop', hat: JG, beard: 'tash goat', bc: MID, old: 1, w: 24.5, ch: 26, jaw: 0.75, fat: 0.6, leg: 60, foot: K });
  const yard = (y = 500, c = PALE) => box(`M-40,${y} H1240 V900 H-40Z`, c, 5);
  const giwa = (x, y, s = 1, { w = 200, lit = 0, open = 0 } = {}) => G(x, y, `${rect(-w - 30, -22, 2 * w + 60, 24, PALE, 5)}${rect(-w, -128, 2 * w, 108, L, 5)}${list(4, (i) => { const a = -w + (i * w) / 2; return i === 1 && open ? rect(a + 8, -112, w / 2 - 16, 90, K, 4) : `${rect(a + 14, -106, w / 2 - 28, 78, lit ? L : PALE, 4)}${line(`M${a + w / 4},-106 v78 M${a + 14},-80 h${w / 2 - 28} M${a + 14},-54 h${w / 2 - 28}`, 2.6, MID)}`; })}${line(list(5, (i) => `M${-w + (i * w) / 2},-128 V-20 `), 9)}${T.roof(w + 60, -124, 74, w * 0.72, 20)}`, s);
  // 물레방아 바퀴(가운데 원점). turn 0 이면 멈춤
  const wheel = (x, y, r = 120, { turn = 1, c = TAN, ice = 0 } = {}) => { const a0 = turn ? T.alt(0, 11) : 4, R = (q, a) => { const t = ((a + a0) * Math.PI) / 180; return `${(q * Math.cos(t)).toFixed(1)},${(q * Math.sin(t)).toFixed(1)}`; };
    return G(x, y, `${list(16, (i) => { const a = i * 22.5; return line(`M${R(r * 0.8, a)} L${R(r * 1.07, a + 5)}`, r * 0.11) + line(`M${R(r * 0.8, a)} L${R(r * 1.07, a + 5)}`, r * 0.05, c); })}${[r, r * 0.8].map((q) => `<circle r="${q}" fill="none" stroke="${K}" stroke-width="${r * 0.1}"/><circle r="${q}" fill="none" stroke="${c}" stroke-width="${r * 0.045}"/>`).join('')}${list(4, (i) => line(`M${R(r * 0.8, i * 45)} L${R(r * 0.8, i * 45 + 180)}`, r * 0.1) + line(`M${R(r * 0.8, i * 45)} L${R(r * 0.8, i * 45 + 180)}`, r * 0.045, c))}${dot(0, 0, r * 0.15, MID, 5)}${ice ? list(7, (i) => box(`M${-r * 0.8 + i * r * 0.27 - 7},${Math.sqrt(Math.max(0, r * r - (-r * 0.8 + i * r * 0.27) ** 2)) - 6} h14 l-7,${36 + (i % 3) * 16}Z`, L, 3)) : ''}`); };
  const flume = (x, y, r, wet = 1) => `${line(`M${x - r * 2.4},${y - r * 1.32} L${x - r * 0.5},${y - r * 1.16}`, r * 0.2)}${line(`M${x - r * 2.4},${y - r * 1.32} L${x - r * 0.5},${y - r * 1.16}`, r * 0.11, TAN)}${line(`M${x - r * 1.9},${y - r * 1.2} V${y + r * 1.05}`, r * 0.1)}${wet ? list(4, (i) => line(`M${x - r * 0.46 + i * 5},${y - r * 1.16 + i * 3} C${x - r * (0.1 + i * 0.04)},${y - r * 1.2} ${x + r * (0.02 + i * 0.05)},${y - r * 0.9} ${x + r * (0.04 + i * 0.05)},${y - r * T.alt(0.5, 0.42)}`, 4, L)) : ''}`;
  // 방앗간: 바퀴 달린 초가. (x, y) 는 방앗간 바닥 가운데
  const mill = (x, y, s = 1, o = {}) => G(x, y, `${rect(-120, -170, 270, 170, o.w || PALE, 5)}${line('M-120,-86 H150 M-54,-170 V0 M84,-170 V0', 5, MID)}${rect(-26, -124, 84, 124, o.lit ? L : K, 5)}${box('M-176,-152 C-150,-216 -80,-262 14,-262 C110,-262 180,-216 206,-152 Q110,-172 14,-166 Q-80,-172 -176,-152Z', TAN, 5)}${line('M-90,-236 L-124,-158 M-30,-256 L-44,-164 M50,-258 L62,-164 M120,-238 L152,-160 M-148,-196 Q14,-228 178,-196', 2.8, MID)}${flume(-200, -92, 100, o.wet ?? 1)}${wheel(-200, -92, 100, o)}`, s);
  const stream = (d, n = 10, x0 = 0, x1 = 1200, y0 = 520, y1 = 690, c = PALE) => `${box(d, c, 5)}${line(list(n, (i) => `M${x0 + ((i * 211) % (x1 - x0))},${y0 + ((i * 53) % (y1 - y0))} q18,-8 36,0 t36,0 `), 4, c === PALE ? MID : L)}`;
  const moon = (x, y, r = 46) => T.moonT(x, y, r);
  const night = (g, y = 480) => `${gloom(g)}${box(`M-40,${y} H1240 V900 H-40Z`, MID, 5)}`;
  const lamp = (x, y, s = 1, lit = 1) => G(x, y, `${lit ? aura(0, -46, 190, 0.85) : ''}${line('M0,-92 V-130', 5)}${box('M-26,-88 H26 L32,-12 H-32Z', L, 5)}${line('M-30,-34 H30 M-28,-64 H28 M0,-88 V-12', 3, MID)}${rect(-30, -96, 60, 12, K, 2)}${rect(-34, -14, 68, 12, K, 2)}`, s); // 초롱
  const room = (y = 480, c = TAN, g = 0) => `${g ? gloom(g) : shade('M-40,-20 H1240 V900 H-40Z', 0.18, 0, MID)}${T.matT(y, c)}`;
  const snowF = (n = 46) => dim(list(n, (i) => dot((i * 197 + T.alt(0, 24)) % 1220, (i * 131 + T.alt(0, 30)) % 640, 4 + (i % 3) * 1.6, L)), 0.95);
  const shoe = (x, y, s = 1, c = L, r = 0) => G(x, y, box('M-26,0 C-30,-16 -16,-20 -8,-14 H10 C20,-16 34,-10 34,0Z', c, 4) + line('M-10,-12 q10,8 20,0', 3, c === K ? L : K), s, 1, r);
  const hand = (x, y, s, c, f = 1, r = 0) => T.palm(x, y, s, c, f, r);
  const police = doll('', { top: 'uni', c: K, c2: K, bottom: 'slim', hat: 'cap', w: 23, jaw: 0.8, foot: K });
  const nb = doll('', { top: 'vest', cv: TAN, hair: 'crop', beard: 'tash' }), nw = doll('', { fem: 1, hair: 'jjok', c: TAN, c2: MID, w: 23 });
  return [
    // 1 술이 얼근하여 돌아오는 방원
    SC([0], [0], 'dusk', [0.35, 0.3], () => `${aura(330, 250, 320, 0.7)}${ridge(340, MID, 0.45)}${box('M-40,440 C300,400 800,470 1240,420 V900 H-40Z', TAN, 5)}${box('M700,440 C680,520 420,560 300,900 H640 C680,660 860,560 760,440Z', PALE, 4)}${choga(1010, 460, 0.6, { lit: 1 })}${bang(590, 620, 1.45, { pose: 'reel', view: 'q', mood: 'faint', eyes: 'half' })}`),
    // 2 나가라면 나가지 무서운가
    SC([6], [1], 'dusk', [0.55, 0.35], () => `${dim(giwa(960, 330, 0.8), 0.6)}${box('M-40,400 C300,370 800,420 1240,340 V900 H-40Z', TAN, 5)}${bust(bang, 430, 460, 3.7, { view: 'q', mood: 'shout', eyes: 'half', arm: [66, -20], look: [1, -0.4] })}`),
    // 3 개천을 건너뜀
    SC([8], [3], 'dusk', [0.5, 0.3], () => `${ridge(320, MID, 0.4)}${box('M-40,480 H400 C420,540 380,640 420,900 H-40Z', TAN, 5)}${box('M1240,480 H800 C780,540 830,640 790,900 H1240Z', TAN, 5)}${box('M400,540 H800 V900 H400Z', PALE, 4)}${line('M440,580 q20,-8 40,0 t40,0 M600,610 q20,-8 40,0 t40,0 M480,660 q20,-8 40,0 t40,0', 4, MID)}${bang(600, 470, 1.35, { view: 'side', pose: 'run', mood: 'calm', feet: [[-86, -40, 50], [84, -30, -20]] })}`),
    // 4 돈이 사람을 죽이는구나
    SC([14], [4], 'night', [0.5, 0.25], () => `${gloom(0.15)}${aura(620, 200, 300, 0.7)}${coin(620, 200, 120, TAN)}${ridge(430, K, 0.5)}${box('M-40,520 C300,480 800,540 1240,500 V900 H-40Z', MID, 5)}${bang(620, 640, 0.95, { view: 'back', hd: -8 })}`),
    // 5 징검다리 위에서 쳐다본 하늘
    SC([20], [5], 'night', [0.7, 0.25], () => `${gloom(0.1)}${T.stars(16, 230)}${moon(860, 140, 46)}${box('M-40,430 H1240 V900 H-40Z', MID, 5)}${line(list(10, (i) => `M${(i * 211) % 1100},${470 + ((i * 53) % 190)} q20,-8 40,0 t40,0 `), 4, L)}${list(6, (i) => oval(120 + i * 200, 620, 74, 22, PALE, 5))}${bang(520, 612, 1.5, { view: 'q', mood: 'calm', brow: 'sad', hd: -18, look: [0.6, -1], arm: [20, 60] })}`),
    // 6 캄캄한 집
    SC([33], [6], 'late', [0.35, 0.35], () => `${gloom(0.35)}${choga(720, 520, 2.1, { roofC: MID, c: MID }).replaceAll(L, '#5c4020')}${box('M-40,520 H1240 V900 H-40Z', K, 5)}${bang(520, 620, 1.55, { view: 'q', mood: 'talk', arm: [66, 0] })}`),
    // 7 밥 먹는 옆집 내외
    SC([41], [7], 'night', [0.6, 0.45], () => `${gloom(0.3)}${rect(430, 60, 700, 430, PALE, 7)}${aura(780, 300, 330, 0.9)}${T.matT(490, TAN)}${nb(560, 600, 1.4, { pose: 'sit', view: 'q', mood: 'talk', look: [-1, 0] })}${nw(1000, 600, 1.4, { pose: 'sit', view: 'q', mood: 'talk', arm: [54, 0] }, -1)}${T.soban(780, 630, 1.35, `${bowl(-52, -56, 1, T.rice)}${bowl(0, -56, 0.9, T.greens)}${bowl(52, -56, 1, T.rice)}`)}${T.hojong(780, 440, 0.8)}${rect(-60, -40, 320, 800, MID, 6)}${bang(200, 660, 1.6, { view: 'q', mood: 'worry', arm: [40, 30] })}`),
    // 8 방아를 향해 가는 길
    SC([53], [], 'late', [0.72, 0.25], () => `${gloom(0.25)}${moon(930, 130, 50)}${ridge(360, K, 0.45)}${box('M-40,440 C300,410 900,410 1240,440 V900 H-40Z', MID, 5)}${mill(760, 460, 0.9)}${box('M770,460 C740,540 420,580 260,900 H500 C600,680 860,580 820,460Z', TAN, 4)}${sil(K, bang(330, 660, 1.4, { view: 'back', pose: 'walk' }))}`),
    // 9 방앗간에서 나오는 두 사람
    SC([57], [8], 'late', [0.6, 0.35], () => `${gloom(0.25)}${rect(520, -30, 560, 530, PALE, 6)}${line('M520,140 H1080', 8, MID)}${rect(640, 140, 320, 360, K, 7)}${box('M-40,500 H1240 V900 H-40Z', MID, 5)}${sin(730, 540, 1.25, { view: 'q', mood: 'calm' }, -1)}${wif(870, 540, 1.25, { view: 'q', mood: 'calm', eyes: 'low' }, -1)}${lamp(640, 560, 0.7)}${sil(K, G(230, 860, bang.at({ view: 'back' }).g, 2.2))}`),
    // 10 사지를 떠는 방원
    SC([61], [9], 'late', [0.5, 0.35], () => `${gloom(0.2)}${dim(wheel(960, 330, 230), 0.4)}${bust(bang, 520 + T.alt(0, 8), 450, 4.2, { view: 'front', mood: 'wow', brow: 'mad', mouth: 'wail' })}`),
    // 11 태연히 버티고 선 두 사람
    SC([70], [], 'late', [0.5, 0.35], () => `${gloom(0.15)}${mill(1060, 450, 0.85, { turn: 1 })}${box('M-40,450 H1240 V900 H-40Z', MID, 5)}${wif(300, 645, 1.7, { view: 'q', mood: 'calm', brow: 'up', hd: -6, arm: [18, 44], arm2: [24, 50] }, -1)}${sin(510, 645, 1.65, { view: 'q', mood: 'calm', hd: -6 }, -1)}`),
    // 12 팔목을 잡음
    SC([73], [10], 'late', [0.5, 0.35], () => `${gloom(0.15)}${box('M-40,540 H1240 V900 H-40Z', MID, 5)}${bust(wif, 860, 480, 3.2, { view: 'q', mood: 'glare', arm: [64, 40], look: [-1, 0] }, -1)}${bust(bang, 380, 460, 3.3, { view: 'q', mood: 'sad', brow: 'mad', tear: 1, arm: [88, 38] })}`),
    // 13 뿌리치고 돌아선 아내
    SC([83], [11], 'late', [0.55, 0.35], () => `${gloom(0.2)}${moon(980, 120, 40)}${box('M-40,480 H1240 V900 H-40Z', MID, 5)}${bang(340, 645, 1.6, { view: 'q', mood: 'sad', mouth: 'open', arm: [66, 10] })}${wif(760, 645, 1.7, { view: 'q', mood: 'glare', hd: -4, arm: [16, 46], arm2: [22, 50] })}`),
    // 14 나서서 꾸짖는 신치규
    SC([99], [12], 'late', [0.6, 0.35], () => `${gloom(0.15)}${dim(wheel(160, 380, 230), 0.4)}${box('M-40,540 H1240 V900 H-40Z', MID, 5)}${bust(sin, 720, 460, 3.5, { view: 'q', mood: 'angry', mouth: 'open', arm: [66, -10], look: [-1, 0] }, -1)}`),
    // 15 상전이라는 생각에 얽힌 입과 팔
    SC([106], [13], 'late', [0.3, 0.4], () => `${gloom(0.25)}${rect(-60, -40, 1340, 560, PALE, 0)}${box('M-40,520 H1240 V900 H-40Z', MID, 5)}${dim(sil(K, G(840, 840, sin.at({ view: 'side', arm: [40, 30] }).g, 2.7, -1)), 0.6)}${bang(330, 640, 1.35, { view: 'q', mood: 'tight', hd: 14, arm: [10, 50], arm2: [26, 52], over: line('M-34,-66 Q0,-54 34,-66 M-34,-44 Q0,-32 34,-44 M-32,-22 Q0,-10 32,-22', 5, MID) })}`),
    // 16 똑같은 사람으로 마주 섬
    SC([111], [14], 'late', [0.5, 0.3], () => `${gloom(0.2)}${moon(600, 230, 130)}${box('M-40,560 C300,530 900,530 1240,560 V900 H-40Z', K, 5)}${sil(K, `${bang(440, 552, 1.35, { view: 'side', arm: [14, 70], arm2: [22, 66] })}${sin(770, 552, 1.3, { view: 'side' }, -1)}`)}`),
    // 17 네가 내 계집을 뺏으려고
    SC([126], [16], 'late', [0.4, 0.35], () => `${gloom(0.18)}${box('M-40,540 H1240 V900 H-40Z', MID, 5)}${bust(bang, 360, 450, 3.7, { view: 'q', mood: 'shout', arm: [84, -14] })}${sin(930, 660, 1.5, { view: 'side', pose: 'walk', mood: 'worry', hd: -4 })}`),
    // 18 풀숲에 나뒹구는 탕건과 담뱃대
    SC([130], [17], 'late', [0.45, 0.4], () => `${gloom(0.3)}${box('M-40,250 C300,220 900,240 1240,210 V900 H-40Z', MID, 5)}${wheel(1010, 170, 190)}${G(430, 470, G(0, 90, JG, 3.2), 1, 1, 74)}${line('M620,560 L860,520', 15)}${line('M620,560 L860,520', 6, TAN)}${box('M850,496 h34 v38 h-30Z', K, 4)}${shoe(260, 620, 2, K, -24)}${list(12, (i) => G(60 + i * 100, 640 - (i % 3) * 130, line('M0,0 q-6,-20 -18,-30 M0,0 V-40 M0,0 q8,-20 20,-28', 5), 1))}`),
    // 19 사람 살류!
    SC([144], [18], 'late', [0.5, 0.35], () => `${gloom(0.25)}${[[840, 330, 0.5], [980, 350, 0.55], [1120, 330, 0.5]].map(([x, y, s]) => aura(x, y - 20, 80, 0.8) + choga(x, y, s, { lit: 1, open: 1 })).join('')}${box('M700,350 C900,330 1100,350 1240,340 V900 H-40 V480 C300,460 500,380 700,350Z', MID, 5)}${bust(wif, 420, 470, 3.7, { view: 'q', mood: 'wow', mouth: 'yell', brow: 'sad', hd: -6, arm: [30, 0], arm2: [36, 20] })}`),
    // 20 구두 소리와 칼 소리
    SC([155], [19], 'late', [0.65, 0.4], () => `${gloom(0.35)}${ridge(330, K, 0.5)}${box('M-40,430 C300,400 900,420 1240,390 V900 H-40Z', MID, 5)}${lamp(700, 520, 0.9)}${sil(K, `${police(800, 620, 1.45, { view: 'side', pose: 'walk', arm: [56, 30] }, -1)}${police(980, 600, 1.35, { view: 'side', pose: 'walk' }, -1)}`)}${line('M846,440 L920,560 M1024,432 L1090,540', 9)}${line('M846,440 L920,560 M1024,432 L1090,540', 3, PALE)}${sil(MID, bang(230, 640, 1.4, { pose: 'kneel', view: 'side', hd: -8 }))}`),
    // 21 얘, 도망가자
    SC([163], [21], 'late', [0.5, 0.35], () => `${gloom(0.2)}${moon(600, 110, 38)}${box('M-40,480 H1240 V900 H-40Z', MID, 5)}${bang(370, 645, 1.65, { view: 'q', mood: 'cry', eyes: 'dot', mouth: 'open', tear: 1, lean: 14, arm: [76, 6], arm2: [66, 24] })}${wif(850, 645, 1.6, { view: 'q', mood: 'worry', lean: -8, arm: [30, 10], arm2: [36, 24] }, -1)}`),
    // 22 포승에 묶여 끌려감
    SC([179], [22], 'late', [0.45, 0.3], () => `${gloom(0.2)}${moon(520, 190, 84)}${box('M-40,480 C300,440 900,440 1240,480 V900 H-40Z', K, 5)}${sil(K, `${police(330, 470, 1.15, { view: 'side', pose: 'walk' }, -1)}${bang(520, 464, 1.15, { view: 'side', pose: 'walk', hd: 26, arm: [-20, 50], arm2: [-22, 56] }, -1)}${police(680, 464, 1.15, { view: 'side', pose: 'walk', arm: [50, 40] }, -1)}${wif(860, 466, 1.05, { view: 'side', hd: 10 }, -1)}`)}${line('M540,360 Q590,384 624,350', 6, TAN)}`),
  ];
};
