// 물레방아 4화. ko·en: 단계마다 시작하는 본문 줄 번호. 1920년대 농촌. 정사와 폭력, 죽음은 물레방아 바퀴와 초롱, 떨어진 신, 달빛으로만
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
  const guk = bangP.with({ c: TAN, c2: RED, patch: 0 }); // 감옥의 홍바지
  return [
    // 1 감옥 문을 나섬
    SC([0], [0], 'winter', [0.4, 0.3], () => `${rect(260, 60, 1000, 440, MID, 6)}${line(list(7, (j) => `M260,${110 + j * 56} H1240 `) + list(20, (i) => `M${290 + ((i * 97) % 940)},${110 + (i % 7) * 56} v56 `), 3, TAN)}${rect(640, 190, 220, 310, K, 8)}${line('M700,190 V500 M750,190 V500 M800,190 V500', 7, TAN)}${rect(960, 150, 110, 80, K, 5)}${line('M988,150 v80 M1015,150 v80 M1042,150 v80', 5, TAN)}${yard(500)}${bangP(360, 640, 1.55, { view: 'q', mood: 'weary', hd: 8 }, -1)}`),
    // 2 흠을 만져 보는 신치규
    SC([2], [1], 'day', [0.45, 0.35], () => `${room(520)}${T.hanji(930, 70, 230, 380, { c: PALE })}${bust(sin, 460, 460, 3.5, { view: 'q', mood: 'smile', eyes: 'low', arm: [24, -24] })}${G(800, 520, `${line('M0,70 V-40', 12)}${oval(0, -110, 74, 84, MID, 6)}${oval(0, -110, 58, 68, L, 4)}${line('M-24,-130 l30,-30 M-10,-100 l36,-36', 4, PALE)}${line('M-50,72 H50', 14)}`)}${wifS(1050, 700, 1.5, { view: 'back' })}`),
    // 3 창살 안에서 벼르는 마음
    SC([15], [4], 'late', [0.7, 0.25], () => `${gloom(0.4)}${rect(760, 80, 260, 190, L, 8)}${line('M812,80 V270 M864,80 V270 M916,80 V270 M968,80 V270', 13)}${T.beam(760, 270, 260, 400, -420, 0.4)}${line('M-40,560 H1240', 6)}${guk(430, 645, 1.7, { pose: 'hug', view: 'q', mood: 'glare', hd: 8 })}`),
    // 4 쇠사슬을 차고 일함
    SC([17], [5], 'winter', [0.5, 0.35], () => `${rect(-60, 60, 1340, 330, PALE, 6)}${line('M-40,140 H1240 M-40,220 H1240 M-40,300 H1240', 3, MID)}${yard(400, TAN)}${guk(520, 630, 1.6, { pose: 'stoop', view: 'side', mood: 'glare', arm: [70, 60], arm2: [44, 60], hold: line('M-70,-70 L70,80', 10) + box('M20,64 Q70,50 116,84 L108,96 Q70,76 28,82Z', K, 3) })}${T.rockT(780, 640, 0.8)}${T.rockT(960, 620, 0.6, TAN)}${line(list(9, (i) => `M${250 + i * 24},${640 + (i % 2) * 8} a10,7 0 1 0 20,0 a10,7 0 1 0 -20,0 `), 5)}${dot(230, 632, 28, K)}${guk(1080, 560, 1.1, { pose: 'stoop', view: 'side' }, -1)}`),
    // 5 이백 리 길을 걸어서
    SC([27], [6], 'winter', [0.6, 0.3], () => `${ridge(280, MID, 0.4)}${ridge(360, MID, 0.35)}${box('M-40,430 C300,380 800,460 1240,400 V900 H-40Z', L, 5)}${box('M960,424 C840,480 500,500 400,570 C330,640 280,720 260,900 H620 C600,740 640,660 760,580 C860,520 1000,470 1020,420Z', PALE, 4)}${bangP(520, 600, 0.95, { view: 'side', pose: 'walk', lean: 12, hd: 8 })}${line('M180,560 C170,480 190,420 176,330 M180,460 C210,430 230,410 240,370 M178,420 C150,390 140,370 130,340', 12)}${snowF(26)}`),
    // 6 아는 체하지 않는 사람들
    SC([31], [7], 'winter', [0.45, 0.35], () => `${choga(200, 420, 0.8)}${choga(1000, 430, 0.9)}${yard(440, L)}${bangP(600, 645, 1.6, { view: 'front', mood: 'sad', eyes: 'low', hd: 6 })}${[[180, 0], [330, 1], [900, 2], [1050, 3]].map(([x, i]) => doll('', { fem: i % 2, hair: i % 2 ? 'jjok' : 'crop', hat: i === 0 ? 'towel' : '', top: i % 2 ? 'jeo' : 'turu', c: [PALE, TAN, TAN, L][i], c2: MID })(x, 600 + (i % 2) * 20, 1.35, { view: 'back', pose: i % 2 ? 'stand' : 'walk', arm: undefined, arm2: undefined, hd: i > 1 ? -6 : 6 })).join('')}`),
    // 7 다시 지나가는 방앗간
    SC([37], [8], 'late', [0.3, 0.3], () => `${gloom(0.3)}${ridge(330, K, 0.45)}${box('M-40,460 C300,430 900,430 1240,460 V900 H-40Z', PALE, 5)}${mill(690, 510, 1.3, { turn: 0, ice: 1, wet: 0 })}${bangP(1100, 645, 1.4, { view: 'q', mood: 'glare', brow: 'sad' }, -1)}`),
    // 8 눈 쌓인 밤, 홑옷
    SC([44], [], 'late', [0.45, 0.35], () => `${gloom(0.2)}${box('M-40,560 C300,530 900,540 1240,560 V900 H-40Z', PALE, 5)}${bust(bangP, 520, 460, 4, { view: 'q', mood: 'glare', brow: 'sad', arm: [16, 70] })}${T.fluff([[720, 400, 18], [760, 384, 26], [810, 372, 32]], PALE)}${snowF(50)}`),
    // 9 담을 넘음
    SC([55], [9], 'late', [0.6, 0.3], () => `${gloom(0.35)}${giwa(900, 380, 1.05, { lit: 1 })}${box('M-40,380 H1240 V900 H-40Z', PALE, 5)}${T.wallT(-40, 1240, 590, 170, MID)}${sil(K, bangP(400, 452, 1.15, { pose: 'squat', view: 'side', arm: [40, 60], arm2: [46, 58] }))}${box('M-40,590 H1240 V900 H-40Z', L, 5)}${list(5, (i) => oval(120 + i * 56, 640 - (i % 2) * 18, 16, 8, MID, 3))}`),
    // 10 그 뉘?
    SC([60], [10], 'late', [0.65, 0.35], () => `${gloom(0.4)}${rect(480, -30, 780, 600, MID, 6)}${aura(800, 260, 320, 0.8)}${rect(660, 90, 280, 300, L, 8)}${bust(wifS, 800, 352, 1.9, { view: 'q', mood: 'calm', brow: 'up', mouth: 'open', look: [-1, 0] }, -1)}${rect(660, 386, 280, 26, MID, 6)}${box('M940,90 L1090,60 V430 L940,390Z', PALE, 6)}${line('M990,80 V404 M1040,70 V418 M940,190 L1090,180 M940,290 L1090,300', 4, MID)}${rect(480, 412, 780, 160, MID, 6)}${box('M-40,570 H1240 V900 H-40Z', PALE, 5)}${sil(K, bangP(380, 640, 1.75, { view: 'side', arm: [14, 60], hd: -4 }))}`),
    // 11 얼음처럼 녹는 마음
    SC([68], [11], 'late', [0.5, 0.35], () => `${gloom(0.2)}${T.think(860, 240, 180, `${bang(-60, 160, 0.95, { view: 'q', mood: 'smile' })}${wif(70, 160, 0.92, { view: 'q', mood: 'smile' }, -1)}${T.ginger(-210, 160, 0.75)}${T.ginger(220, 160, 0.75, -1)}`, [520, 400], 320)}${bust(bangP, 330, 480, 3.4, { view: 'q', mood: 'sad', eyes: 'low', tear: 1, arm: [16, 70] })}`),
    // 12 헌 짚신을 신고 나온 아내
    SC([88], [13], 'late', [0.65, 0.35], () => `${gloom(0.35)}${rect(520, -30, 740, 540, MID, 6)}${rect(720, 90, 210, 420, L, 8)}${dim(cap('M720,510 H930 L1010,720 H560Z', L), 0.6)}${box('M-40,510 H520 M930,510 H1240', K, 5)}${wifS(790, 600, 1.55, { view: 'q', mood: 'worry', brow: 'up', look: [-1, 0], arm: [30, 10] }, -1)}${sil(K, bangP(400, 640, 1.75, { view: 'side', arm: [16, 60] }))}`),
    // 13 물레방아로 이어진 발자국
    SC([101], [], 'late', [0.45, 0.25], () => `${gloom(0.35)}${T.stars(12, 180)}${ridge(320, K, 0.5)}${box('M-40,400 C300,370 900,370 1240,400 V900 H-40Z', PALE, 5)}${mill(860, 420, 0.75, { turn: 0, ice: 1, wet: 0 })}${dim(giwa(130, 380, 0.5, { lit: 1 }), 0.8)}${list(13, (i) => { const t = i / 12; return G(180 + t * 560, 640 - Math.sin(t * 3.1) * 40 - t * 170, oval(0, 0, 22 - t * 14, 10 - t * 6, MID, 3), 1, 1, -20); })}${shoe(420, 660, 1.7, TAN, -14)}`),
    // 14 나를 모르겠니?
    SC([105], [14], 'late', [0.5, 0.35], () => `${gloom(0.3)}${dim(wheel(600, 260, 230, { turn: 0, ice: 1 }), 0.65)}${box('M-40,520 H1240 V900 H-40Z', PALE, 5)}${bangP(400, 645, 1.7, { view: 'q', mood: 'sad', mouth: 'open', brow: 'mad', arm: [18, 60] })}${wifS(810, 645, 1.65, { view: 'q', mood: 'wow', lean: -6, arm: [20, 40], arm2: [28, 46] }, -1)}`),
    // 15 태연한 아내
    SC([117], [15], 'late', [0.55, 0.35], () => `${gloom(0.2)}${box('M-40,560 H1240 V900 H-40Z', PALE, 5)}${bust(wifS, 660, 450, 4.1, { view: 'q', mood: 'calm', brow: 'up', mouth: 'open', hd: -8, look: [-1, 0], arm: [16, 70] }, -1)}${snowF(24)}`),
    // 16 기가 막혀 물러서는 방원
    SC([121], [16], 'late', [0.5, 0.35], () => `${gloom(0.25)}${mill(1070, 480, 0.75, { turn: 0, ice: 1, wet: 0 })}${box('M-40,480 H1240 V900 H-40Z', PALE, 5)}${wifS(640, 645, 1.65, { view: 'back', hd: -6 })}${bangP(330, 645, 1.6, { view: 'q', mood: 'wow', brow: 'sad', lean: -8 })}`),
    // 17 흐트러진 발자국과 떨어진 초롱
    SC([131], [17], 'late', [0.5, 0.45], () => `${gloom(0.1)}${box('M-40,-20 H1240 V900 H-40Z', PALE, 0)}${shade('M-40,-20 H1240 V900 H-40Z', 0.5, 0, K)}${oval(620, 452, 210, 44, L, 4)}${G(500, 440, lamp(0, 0, 2.1, 0), 1, 1, 78)}${[[170, 610, -20], [250, 560, -24], [330, 610, 30], [300, 480, 70], [420, 600, -60], [820, 560, 40], [900, 490, -10], [850, 300, -50], [940, 330, 20], [1000, 230, -24], [1080, 270, -20]].map(([x, y, r]) => G(x, y, oval(0, 0, 36, 16, MID, 4), 1, 1, r)).join('')}${line('M380,300 q60,-30 120,-10 M690,590 q60,20 110,-6 M560,250 q40,-16 80,-6', 5, MID)}`),
    // 18 옛날과 같이 멀리 가자
    SC([135], [18], 'late', [0.4, 0.35], () => `${gloom(0.2)}${box('M-40,540 H1240 V900 H-40Z', PALE, 5)}${bust(bangP, 400, 450, 3.7, { view: 'q', mood: 'cry', eyes: 'dot', mouth: 'open', tear: 1, arm: [74, 10] })}${T.think(940, 210, 150, `<clipPath id="rd"><ellipse rx="221" ry="142"/></clipPath><g clip-path="url(#rd)">${box('M-240,40 C-100,-20 100,70 240,10 V160 H-240Z', TAN, 4)}</g>${sil(MID, `${bang(-20, 80, 0.6, { view: 'back', pose: 'walk' })}${wif(50, 80, 0.58, { view: 'back' })}`)}`, [640, 400], 230)}`),
    // 19 그런 생활은 다시 하기 싫어요
    SC([141], [19], 'late', [0.6, 0.35], () => `${gloom(0.25)}${dim(wheel(200, 350, 230, { turn: 0, ice: 1 }), 0.55)}${box('M-40,540 H1240 V900 H-40Z', PALE, 5)}${wifS(720, 660, 1.85, { view: 'q', mood: 'glare', eyes: 'low', hd: 4, arm: [16, 40], arm2: [22, 48] })}${bangP(450, 640, 1.4, { view: 'q', mood: 'sad', eyes: 'low', hd: 14 })}`),
    // 20 잃어버린 것들
    SC([146], [20], 'late', [0.5, 0.35], () => `${gloom(0.3)}${[[250, 0], [600, 1], [950, 2]].map(([x, i]) => `${oval(x, 210, 150, 130, L, 6)}${[choga(x, 270, 0.55), `${rect(x - 70, 140, 140, 130, MID, 5)}${line(`M${x - 35},140 v130 M${x},140 v130 M${x + 35},140 v130`, 9)}`, `${T.gateT(x, 290, 0.85)}`][[0, 2, 1][i]]}`).join('')}${box('M-40,520 H1240 V900 H-40Z', PALE, 5)}${bangP(600, 680, 1.15, { view: 'back', hd: 16 })}`),
    // 21 멈춘 바퀴 앞의 두 그림자
    SC([148], [21], 'late', [0.5, 0.3], () => `${gloom(0.3)}${aura(600, 300, 380, 0.55)}${wheel(600, 300, 230, { turn: 0, ice: 1 })}${box('M-40,560 C300,540 900,540 1240,560 V900 H-40Z', PALE, 5)}${sil(K, `${bangP(260, 610, 1.4, { view: 'side', hd: 10 })}${wifS(940, 610, 1.4, { view: 'side', hd: -4 }, -1)}`)}${snowF(36)}`),
    // 22 눈이 덮어 가는 신
    SC([155], [22], 'late', [0.4, 0.4], () => `${gloom(0.3)}${ridge(300, K, 0.45)}${box('M-40,390 C300,360 900,370 1240,390 V900 H-40Z', PALE, 5)}${mill(880, 420, 0.95, { turn: 0, ice: 1, wet: 0 })}${shoe(300, 570, 2.3, TAN, -8)}${shoe(430, 625, 2.3, TAN, 10)}${shoe(640, 570, 2, L, 6)}${shoe(770, 625, 2, L, -14)}${snowF(70)}`),
  ];
};
