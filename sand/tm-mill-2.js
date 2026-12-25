// 물레방아 2화. ko·en: 단계마다 시작하는 본문 줄 번호. 1920년대 농촌. 정사와 폭력, 죽음은 물레방아 바퀴와 초롱, 떨어진 신, 달빛으로만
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
  const porch = (g = '', mid = 1) => `${rect(560, 40, 700, 470, PALE, 6)}${line(`M620,-20 V520 ${mid ? 'M900,-20 V520 ' : ''}M1180,-20 V520`, 20)}${T.hanji(650, 100, 220, 330, { c: L })}${T.hanji(930, 100, 220, 330, { c: L })}${g}${rect(520, 500, 760, 44, MID, 6)}${rect(560, 544, 720, 40, PALE, 5)}`;
  const door = (g) => `${gloom(0.35)}${rect(260, 60, 680, 500, L, 9)}${g}${line(`${list(5, (i) => `M${260 + (i + 1) * 113},60 V560 `)}${list(4, (i) => `M260,${60 + (i + 1) * 100} H940 `)}`, 4, MID)}${rect(260, 60, 680, 500, 'none', 9)}${box('M-40,580 H1240 V900 H-40Z', MID, 5)}`;
  return [
    // 1 사랑 마당으로 불려 간 방원
    SC([0], [0], 'day', [0.45, 0.35], () => `${porch()}${yard(584)}${sin(800, 500, 1.4, { view: 'q', mood: 'calm', arm: [34, 40] }, -1)}${bang(320, 640, 1.5, { view: 'q', mood: 'calm', eyes: 'low', hd: 18, lean: 8, arm: [26, 60], arm2: [32, 58] })}`),
    // 2 '마는'이라는 말
    SC([10], [1], 'day', [0.4, 0.35], () => `${shade('M-40,-20 H1240 V900 H-40Z', 0.1, 0.25, MID)}${sil(MID, dim(sin(1000, 560, 1.5, { view: 'side', arm: [36, 40] }, -1), 0.7))}${bust(bang, 440, 450, 4, { view: 'q', mood: 'wow', brow: 'sad', mouth: 'flat', look: [1, -0.3], arm: [16, 70] })}`),
    // 3 문을 가리키는 담뱃대
    SC([15], [3], 'day', [0.6, 0.35], () => `${T.wallT(-40, 760, 440, 150)}${T.wallT(1010, 1240, 440, 150)}${yard(450)}${T.gateT(880, 454, 1.4, { open: 1 })}${G(280, 830, sin.at({ view: 'back', arm: [74, 8], hold: line('M0,0 L84,-14', 6) + box('M80,-26 h14 v16 h-13Z', K, 2) }).g, 1.9)}${bang(690, 640, 1.35, { view: 'q', mood: 'sad', eyes: 'low', hd: 16 }, -1)}`),
    // 4 돈에 눌린 저울
    SC([17], [4], 'day', [0.5, 0.35], () => `${line('M600,110 V560 M480,570 H720', 20)}<g transform="rotate(12,600,150)">${line('M270,150 H930', 18)}</g>${line('M287,84 L138,392 M287,84 L402,392 M913,217 L748,432 M913,217 L1052,432', 5)}${dot(600, 150, 18, TAN, 5)}${box('M130,390 H410 Q380,450 270,450 Q160,450 130,390Z', MID, 6)}${bang(270, 392, 0.7, { view: 'front', mood: 'sad', eyes: 'low', hd: 6 })}${box('M740,430 H1060 Q1020,500 900,500 Q780,500 740,430Z', MID, 6)}${list(5, (i) => coin(810 + i * 45, 412, 26))}${list(4, (i) => coin(832 + i * 45, 372, 26))}${list(3, (i) => coin(855 + i * 45, 332, 26))}${bill(900, 292, 0.8, -6)}`),
    // 5 빌고 또 빌어도 닫히는 문
    SC([22], [5], 'dusk', [0.4, 0.35], () => `${porch(rect(760, 100, 230, 400, TAN, 6), 0)}${yard(584, TAN)}${sin(870, 500, 1.25, { view: 'back' })}${bang(330, 650, 1.6, { pose: 'kneel', view: 'q', mood: 'sad', eyes: 'low', lean: 20, hd: 16, arm: [58, 40], arm2: [54, 48] })}`),
    // 6 아내에게 털어놓음
    SC([28], [7], 'dusk', [0.5, 0.45], () => `${room(480, TAN, 0.1)}${T.hanji(130, 110, 180, 300, { c: PALE })}${T.deung(600, 600, 1.1)}${bang(380, 650, 1.6, { pose: 'sit', view: 'q', mood: 'sad', mouth: 'open', arm: [50, 30] })}${wif(840, 650, 1.6, { pose: 'sit', view: 'q', mood: 'calm', brow: 'mad', look: [1, 0] }, -1)}`),
    // 7 이제 나를 어떻게 먹여 살릴 터이요
    SC([33], [8], 'dusk', [0.6, 0.35], () => `${room(560)}${bust(wif, 760, 440, 3.9, { view: 'q', mood: 'angry', mouth: 'open', arm: [50, 30], look: [-1, 0] }, -1)}${G(290, 640, `${T.soban(0, 0, 1.4, `${bowl(-40, -56, 1)}${bowl(36, -56, 1)}`)}`)}`),
    // 8 남의 집 행랑만 떠돈 길
    SC([41], [9], 'dusk', [0.6, 0.3], () => `${aura(800, 260, 330, 0.7)}${ridge(320, MID, 0.4)}${box('M-40,430 C300,390 800,460 1240,410 V900 H-40Z', TAN, 5)}${box('M-40,560 C300,520 700,640 1240,540 V640 C760,730 300,620 -40,650Z', PALE, 4)}${choga(180, 440, 0.5)}${choga(560, 430, 0.42)}${choga(960, 440, 0.5)}${bang(700, 625, 1.15, { view: 'side', pose: 'walk', back: T.jigeB(rect(-46, -120, 92, 90, MID, 5)) })}${wif(530, 620, 1.1, { view: 'side', pose: 'walk', hat: G(0, -28, box('M-34,0 C-44,-30 -14,-42 0,-40 C16,-44 42,-28 34,0Z', PALE, 4)), arm: [30, -50] })}`),
    // 9 설마 요대로 늙어 죽기야
    SC([47], [], 'dusk', [0.4, 0.35], () => `${room(560)}${bust(bang, 400, 450, 3.9, { view: 'q', mood: 'talk', brow: 'sad', arm: [56, 20] })}${wif(980, 700, 1.75, { view: 'back', hd: -8 })}`),
    // 10 마주 선 두 사람
    SC([51], [], 'dusk', [0.5, 0.4], () => `${room(500, TAN, 0.1)}${bang(390, 645, 1.7, { view: 'q', mood: 'glare', arm: [20, 60] })}${wif(800, 645, 1.7, { view: 'q', mood: 'glare', hd: -6, arm: [16, 50], arm2: [24, 54] }, -1)}`),
    // 11 은가락지 은비녀
    SC([65], [10], 'dusk', [0.5, 0.45], () => `${shade('M-40,-20 H1240 V900 H-40Z', 0.35, 0.1, MID)}${aura(600, 340, 380, 0.9)}<g opacity=".85">${line('M250,250 L880,180', 30)}${line('M254,250 L878,181', 15, L)}${dot(236, 252, 32, L, 8)}${dot(236, 252, 12, PALE, 4)}${[[530, 0], [690, 40]].map(([x, d]) => `<ellipse cx="${x}" cy="${430 + d}" rx="86" ry="62" fill="none" stroke="${K}" stroke-width="34"/><ellipse cx="${x}" cy="${430 + d}" rx="86" ry="62" fill="none" stroke="${L}" stroke-width="18"/>`).join('')}</g>`),
    // 12 창호지에 비친 다툼
    SC([67], [11], 'night', [0.5, 0.45], () => door(sil(K, `${bang(430, 580, 1.5, { view: 'side', mood: 'shout', arm: [64, -10] })}${wif(780, 580, 1.45, { view: 'side', mood: 'shout', arm: [60, 0] }, -1)}`))),
    // 13 방바닥에 떨어진 비녀와 엎어진 그릇
    SC([75], [12], 'night', [0.5, 0.45], () => `${gloom(0.15)}${T.matT(-30, TAN)}${line('M430,400 L720,330', 26)}${line('M434,399 L716,331', 12, L)}${dot(420, 402, 20, L, 6)}${box('M820,560 C740,540 690,570 640,566 C690,610 780,604 850,580Z', L, 4)}${G(850, 510, `${rect(96, -26, 16, 52, L, 5)}${box('M0,-74 C70,-74 104,-40 104,0 C104,40 70,74 0,74Z', L, 7)}${oval(0, 0, 28, 74, MID, 6)}`, 1, 1, 14)}${line('M250,560 C320,520 380,600 460,560 M560,560 L600,610 M300,230 l40,40', 6, MID)}`),
    // 14 제 가슴을 찌르는 아픔
    SC([89], [13], 'night', [0.5, 0.35], () => `${gloom(0.12)}${bust(bang, 600, 460, 4.2, { view: 'front', mood: 'shut', brow: 'sad', mouth: 'sad', tear: 1, hd: 10, arm: [4, 40] })}`),
    // 15 때린 뒤의 후회
    SC([92], [15], 'late', [0.45, 0.45], () => `${gloom(0.25)}${T.matT(480, MID)}${T.hanji(870, 80, 210, 330, { c: L })}${T.beam(870, 410, 210, 260, -220, 0.35)}${bang(420, 650, 1.65, { pose: 'hug', view: 'q', mood: 'sad', eyes: 'low', hd: 24 }, -1)}${wif(880, 650, 1.55, { pose: 'sit', view: 'back', hd: 10 })}`),
    // 16 나란한 두 베개
    SC([95], [16], 'late', [0.4, 0.45], () => `${gloom(0.2)}${T.matT(330, TAN)}${T.deung(180, 420, 1)}${G(640, 600, `${box('M-330,40 L-250,-170 H290 L370,40Z', PALE, 6)}${box('M-250,-90 L-262,-60 Q0,-40 322,-60 L306,-90 Q0,-70 -250,-90Z', RED, 4)}${[-120, 130].map((a) => G(a, -160, `${rect(-96, -44, 192, 62, L, 5)}${rect(-96, -44, 24, 62, MID, 4)}${rect(72, -44, 24, 62, MID, 4)}`)).join('')}`)}`),
    // 17 일부러 소리 높여 욺
    SC([98], [17], 'day', [0.5, 0.35], () => `${choga(600, 470, 1.8)}${yard(480)}${wif(620, 640, 1.6, { pose: 'sit', view: 'q', mood: 'cry', hd: 6, arm: [20, -24], arm2: [40, 60] })}${bang(1010, 640, 1.4, { view: 'back', hd: 16 })}`),
    // 18 또 사랑싸움을 하는군
    SC([100], [18], 'day', [0.5, 0.35], () => `${choga(960, 420, 0.8)}${yard(430)}${doll('', { fem: 1, hair: 'jjok', c: TAN, c2: MID, w: 23 })(470, 640, 1.6, { view: 'q', mood: 'smile', arm: [30, 0] })}${doll('', { top: 'vest', cv: TAN, hair: 'crop', hat: 'towel', beard: 'tash' })(260, 640, 1.6, { view: 'q', mood: 'laugh' })}${doll('', { top: 'jeo', c: PALE, c2: MID, hair: 'part', w: 21 })(700, 640, 1.65, { view: 'q', mood: 'laugh', arm: [60, -4] })}${rect(-36, 530, 890, 175, TAN, 0)}${T.wattle(-40, 860, 700, 190)}`),
    // 19 눈이 휘둥그레진 동네 아이들
    SC([110], [19], 'day', [0.5, 0.35], () => `${T.wattle(-40, 1240, 430, 130)}${yard(440)}${list(6, (i) => doll('', { kid: 1, fem: i % 2, hair: i % 2 ? (i === 3 ? 'bob' : 'braid') : 'crop', c: [L, TAN, PALE][i % 3], c2: [MID, K, TAN][i % 3], leg: 32 + ((i * 7) % 3) * 6, w: 20 + (i % 3) * 1.5 })(200 + i * 160, 640, 1.65, { view: 'front', mood: 'wow', look: [i < 3 ? 0.6 : -0.6, 0] }))}`),
  ];
};
