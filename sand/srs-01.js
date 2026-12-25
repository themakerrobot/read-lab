// 상록수(심훈, 1935) 1화. ko·en: 단계마다 시작하는 본문 줄 번호. 1930년대 초 경성과 농촌
import teen from './kit-teen.js';
export default (k) => {
  const T = teen(k), { K, L, RED, A, G, SC, TAN, MID, PALE, line, box, cap, rect, dot, oval, list, dim, doll, bust, sil, alt, ridge, aura, shade, gloom, tree, pine } = T;
  // ── 인물(1~5화 모두 같은 코드) ──
  // 채영신 — 자그마한 몸, 단정한 단발, 곧은 눈썹, 흰 저고리에 검은 통치마와 구두(ysT 야윈 뒤, 앉을 때 긴 치마)
  const ys0 = { fem: 1, hair: 'bob', c: L, c2: K, w: 21, ch: 25, jaw: 0.4, leg: 57, tor: 86, foot: K, tie2: K, over: box('M-17,-42 H17 L19,0 H-19Z', K, 4) + line('M-6,-34 V-4 M7,-34 V-4', 2, L) };
  const ys = doll('영신', { ...ys0, bottom: 'skirt' }), ysS = doll('영신', ys0), ysT = ys.with({ thin: 1 }), ysTS = ysS.with({ thin: 1 });
  // 박동혁 — 큰 키, 떡 벌어진 어깨, 모난 턱, 짙은 눈썹, 짧은 머리. dhU 고등농림 학생복(학교 때), dh 흰 저고리에 누런 바지
  const dh0 = { hair: 'crop', w: 24, ch: 29, jaw: 0.95, brow2: 1, bw: 29, leg: 69, tor: 102 };
  const dh = doll('동혁', { ...dh0, c: L, c2: TAN }), dhU = doll('동혁', { ...dh0, top: 'uni', bottom: 'slim', c: K, c2: K, foot: K }), dhT = dh.with({ hat: 'towel' });
  // 박동화 — 형보다 작은 키, 뻗친 더벅머리, 검은 조끼, 기운 바지 / 건배 — 껑충하게 마른 키, 염소수염, 이마 수건, 누런 저고리
  const hwa = doll('동화', { hair: 'shag', top: 'vest', cv: K, c: PALE, c2: PALE, patch: 1, w: 22, ch: 26, jaw: 0.6, leg: 61, tor: 92 });
  const gb = doll('건배', { hat: 'towel', beard: 'goat', c: TAN, c2: L, w: 20, ch: 30, jaw: 0.3, thin: 1, leg: 73, tor: 98, bw: 23 });
  // 강기천 — 불룩한 배, 뻗친 콧수염, 중절모, 밤색 두루마기 / 백현경 — 올린 머리, 둥근 안경, 짙은 블라우스 / 주임 — 검은 제복과 제모, 짧은 콧수염
  const gc = doll('기천', { top: 'turu', c: MID, c2: L, hat: 'fedora', hatc: K, beard: 'jebi', fat: 0.8, w: 25, ch: 27, bw: 27, foot: K });
  const baek = doll('백현경', { fem: 1, hair: 'wave', specs: 1, top: 'blouse', bottom: 'chima', c: MID, c2: K, w: 22, foot: K });
  const cop = doll('주임', { top: 'uni', bottom: 'slim', c: K, c2: K, hat: 'cap', beard: 'tash', w: 23, jaw: 0.6, bw: 27, foot: K });
  // 동혁 아버지 — 이마 수건, 흰 수염, 벌어진 어깨 / 아이들 kid(번호), 마을 사람 vil(번호: 홀수 여자)
  const abu = doll('', { hat: 'towel', hc: TAN, beard: 'tash goat', bc: TAN, old: 1, c: L, c2: L, bw: 28, w: 23 });
  const kid = (i, n = '') => doll(n, [{ kid: 1, hair: 'crop', c: L, c2: PALE, patch: 1 }, { kid: 1, fem: 1, hair: 'braid', c: PALE, c2: MID, bottom: 'chima' }, { kid: 1, hair: 'shag', c: TAN, c2: L }, { kid: 1, fem: 1, hair: 'bob', c: L, c2: TAN, bottom: 'chima', patch: 1 }, { kid: 1, hair: 'crop', c: PALE, c2: TAN, w: 23 }][i % 5]);
  const vil = (i) => doll('', [{ hat: 'towel', c: L, c2: L }, { fem: 1, hair: 'jjok', c: L, c2: MID }, { c: TAN, c2: PALE, hair: 'shag' }, { fem: 1, hat: 'scarf', hair: 'jjok', c: PALE, c2: K }, { hat: 'gat', top: 'turu', c: L, c2: L, beard: 'tash goat', bc: TAN, old: 1 }, { fem: 1, hair: 'jjok', hc: PALE, c: TAN, c2: PALE, old: 1 }, { hat: 'straw', c: PALE, c2: L, beard: 'tash' }][i % 7]);
  // ── 마을과 집 ──
  const yard = (y = 480, c = PALE) => box(`M-40,${y} H1240 V900 H-40Z`, c, 5);
  const hill = (y, c = TAN, h = 60) => box(`M-40,${y} C260,${y - h} 780,${y + h * 0.4} 1240,${y - h * 0.5} V900 H-40Z`, c, 5);
  const vlg = (y = 420, s = 0.5, o = 1) => dim([[130, 0], [330, 22], [560, -6], [820, 20], [1040, 2]].map(([a, b], i) => T.choga(a, y + b, s * (1 + (i % 2) * 0.14))).join(''), o);
  const wins = (n, x0, w, y, lit, c = MID) => list(n, (i) => `${rect(x0 + i * (w / n) + 8, y, w / n - 16, 56, lit ? L : c, 4)}${line(`M${x0 + (i + 0.5) * (w / n)},${y} v56 M${x0 + i * (w / n) + 8},${y + 28} h${w / n - 16}`, 3, lit ? MID : TAN)}`);
  const chapel = (x, y, s = 1, { lit = 0, open = 1 } = {}) => G(x, y, `${rect(-190, -130, 380, 130, PALE, 5)}${box('M-216,-122 L-176,-204 H120 L216,-122Z', TAN, 5)}${line('M-120,-200 L-146,-126 M-50,-200 L-60,-126 M20,-200 L28,-126', 2.6, MID)}${wins(3, -186, 220, -100, lit)}${rect(70, -190, 100, 190, L, 5)}${box('M56,-184 L120,-256 L184,-184Z', MID, 5)}${line('M120,-256 V-304 M102,-286 H138', 8)}${rect(92, -100, 56, 100, open ? K : MID, 4)}`, s); // 예배당
  const school = (x, y, s = 1, { lit = 0, g = '' } = {}) => G(x, y, `${rect(-280, -20, 560, 20, MID, 4)}${rect(-260, -150, 520, 130, L, 5)}${wins(3, -256, 190, -124, lit)}${wins(3, 66, 190, -124, lit)}${rect(-46, -128, 92, 108, lit ? L : K, 5)}${T.roof(310, -142, 84, 230, 14, MID)}${box('M-76,-146 L0,-206 L76,-146Z', PALE, 5)}${rect(30, -128, 22, 84, L, 4)}${line('M41,-116 v60', 5, MID)}${g}`, s); // 새 학원 집
  const hallH = (x, y, s = 1, { lit = 0, g = '' } = {}) => G(x, y, `${rect(-250, -16, 500, 18, MID, 4)}${rect(-230, -126, 460, 110, PALE, 5)}${wins(2, -226, 150, -106, lit)}${wins(2, 76, 150, -106, lit)}${rect(-60, -108, 120, 92, lit ? L : K, 5)}${line('M-230,-126 V-16 M-76,-126 V-16 M76,-126 V-16 M230,-126 V-16', 9)}${box('M-284,-112 C-262,-160 -190,-208 0,-212 C190,-208 262,-160 284,-112 Q262,-100 0,-110 Q-262,-100 -284,-112Z', TAN, 5)}${line('M-180,-186 L-214,-114 M-90,-204 L-108,-110 M0,-210 V-112 M90,-204 L108,-110 M180,-186 L214,-114', 2.6, MID)}${g}`, s); // 농우회 회관(초가)
  const fir = (x, y, s = 1, c = MID) => G(x, y, `${line('M0,0 V-60', 13)}${box('M0,-250 L-36,-176 H-18 L-56,-108 H-30 L-74,-36 Q0,-20 74,-36 L30,-108 H56 L18,-176 H36Z', c, 5)}${line('M-14,-150 L0,-168 L14,-150 M-26,-80 L0,-102 L26,-80', 3.4, c === K ? TAN : L)}`, s); // 전나무
  const juni = (x, y, s = 1, c = MID) => G(x, y, `${line('M0,0 V-40', 12)}${box('M0,-210 C40,-170 50,-90 34,-34 Q0,-18 -34,-34 C-50,-90 -40,-170 0,-210Z', c, 5)}${line('M-12,-70 q10,-22 4,-50 M12,-60 q-6,-24 4,-60', 3.4, L)}`, s); // 향나무
  const ever = (x, y, s = 1) => `${fir(x - 150 * s, y + 6, s)}${pine(x, y - 4, s)}${juni(x + 140 * s, y + 8, s)}`;
  const torch = `${line('M0,60 V-60', 11)}${line('M0,60 V-60', 4, TAN)}${A(box('M0,-56 C-28,-70 -20,-104 2,-134 C22,-106 28,-72 0,-56Z', RED, 4) + box('M0,-62 C-12,-72 -8,-88 2,-102 C12,-88 12,-72 0,-62Z', L, 0.1), { s: [1, 0.9], o: [0, -56] })}`;
  const glowT = (x, y, s = 1) => `${aura(x, y - 100 * s, 150 * s, 0.85)}${G(x, y, torch, s)}`;
  // ── 물건 ──
  const lampO = (x, y, s = 1) => `${aura(x, y - 92 * s, 210 * s, 0.95)}${T.oil(x, y, s, 0)}${T.flame(x, y - 62 * s, 0.9 * s)}`;
  const dk = (x, y, w = 260, g = '', s = 1) => G(x, y, `${line(`M${-w / 2 + 20},-66 V0 M${w / 2 - 20},-66 V0`, 14)}${line(`M${-w / 2 + 20},-66 V0 M${w / 2 - 20},-66 V0`, 6, MID)}${rect(-w / 2, -80, w, 18, MID, 5)}${G(0, -80, g)}`, s);
  const room = (y = 480, c = TAN) => `${dim(rect(-40, -20, 1280, y + 20, c, 0), 0.5)}${T.matT(y, TAN)}`;
  const letter = (x, y, s = 1, r = 0, lines = 6) => G(x, y, `${rect(-120, -150, 240, 300, L, 6)}${line(list(lines, (i) => `M${84 - i * 34},-120 ${list(9 - ((i * 3) % 4), () => 'q7,6 0,12 t0,12 ')}`), 5, MID)}`, s, 1, r); // 세로로 쓴 편지
  const flatL = `${box('M-60,-6 L40,-14 L62,2 L-44,12Z', L, 4)}${line('M-34,0 L40,-6 M-30,5 L30,1', 2.4, MID)}`;
  // 획으로 쓴 글자: 가갸거겨 와 한글 낱자(칸 48×52)
  const GL = { g: 'M0,0 H24 Q24,26 8,44', n: 'M2,2 V38 H26', d: 'M26,2 H2 V38 H28', a: 'M42,-6 V52 M42,22 H56', ya: 'M42,-6 V52 M42,14 H56 M42,32 H56', eo: 'M46,-6 V52 M46,22 H32', yeo: 'M46,-6 V52 M46,14 H32 M46,32 H32' };
  const gl = (a, b, x, y, s = 1, c = L, w = 7) => G(x, y, line(GL[a], w, c) + line(GL[b], w, c), s);
  const word = (x, y, s = 1, c = L, w = 7, cons = 'g') => ['a', 'ya', 'eo', 'yeo'].map((v, i) => gl(cons, v, x + i * 76 * s, y, s, c, w)).join('');
  const brd = (x, y, w, h, s = 1) => T.board(x, y, w, h, word(x + w / 2 - 142 * s, y + h * 0.2, s) + (h > 170 ? word(x + w / 2 - 142 * s, y + h * 0.6, s, L, 7, 'n') : ''));
  const vign = (x, y, rx, ry, g) => { const id = `sr${T.uidT()}`; return `<clipPath id="${id}"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/></clipPath><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${L}" opacity=".8"/><g clip-path="url(#${id})">${g}</g><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${MID}" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round"/>`; };
  const clip = (d, g) => { const id = `sc${T.uidT()}`; return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${g}</g>`; };
  const bund = G(0, 18, box('M-30,-14 C-40,20 -20,34 0,34 C20,34 40,20 30,-14Z', PALE, 4) + box('M-6,-12 L-20,-28 L0,-20 L20,-28 L6,-12Z', PALE, 3)); // 보따리
  const crowdB = (y, s = 1.7, n = 7, c = K, f = vil) => sil(c, list(n, (i) => bust(f(i + 1), 40 + (i * 1120) / (n - 1), y - (i % 2) * 14, s, { view: 'back' })));
  const stu = (i) => (i % 3 === 1 ? doll('', { fem: 1, hair: i % 2 ? 'braid' : 'bob', c: L, c2: K, bottom: 'skirt', foot: K, tie: K }) : doll('', { top: 'uni', bottom: 'slim', c: i % 2 ? K : MID, c2: i % 2 ? K : MID, hat: 'cap', foot: K, w: 21 + (i % 3) }));
  const cart = (x, y, s, who) => G(x, y, `${who}${line('M-150,-86 H190', 14)}${line('M-150,-86 H190', 6, TAN)}${line('M-130,-90 V-130 M-60,-90 V-130 M10,-90 V-130 M-146,-128 H30', 8)}<circle cx="-60" cy="-54" r="52" fill="${PALE}" stroke="${K}" stroke-width="9"/>${G(-60, -54, `<g transform="rotate(${alt(0, 18)})">${line('M-48,0 H48 M0,-48 V48 M-34,-34 L34,34 M34,-34 L-34,34', 6)}</g>`)}${dot(-60, -54, 11, MID, 4)}`, s); // 달구지
  return [
    // 1 1930년대 초의 가난한 농촌
    SC([0], [0], 'dusk', [0.6, 0.3], () => `${ridge(230, MID, 0.45)}${T.choga(180, 330, 0.62)}${T.choga(420, 320, 0.5)}${T.furrows(350, TAN)}${vil(0)(390, 600, 1.45, { view: 'side', pose: 'stoop', mood: 'weary', hold: G(4, 0, line('M-20,-60 L30,70', 9) + line('M-20,-60 L30,70', 3, TAN) + box('M26,60 L60,66 L30,86Z', K, 3)) })}${vil(3)(760, 610, 1.4, { view: 'side', pose: 'stoop', mood: 'weary' }, -1)}${kid(2)(1010, 560, 1.15, { view: 'q', pose: 'squat', mood: 'calm' }, -1)}`),
    // 2 글을 가르치러 떠나는 학생들
    SC([2], [2], 'day', [0.6, 0.3], () => `${ridge(260, MID, 0.35)}${vlg(400, 0.42)}${hill(420, PALE, 30)}${box('M120,900 C300,640 760,560 820,410 H860 C860,600 640,700 560,900Z', L, 4)}${stu(1)(330, 640, 1.5, { view: 'back', pose: 'walk', arm: [22, 80], hold: bund })}${stu(3)(500, 610, 1.35, { view: 'back', pose: 'walk' })}${stu(2)(650, 570, 1.12, { view: 'back', pose: 'walk' })}${stu(4)(740, 530, 0.9, { view: 'back', pose: 'walk' })}`),
    // 3 신문사가 연 보고회
    SC([3], [3], 'day', [0.5, 0.3], () => `${rect(-40, -20, 1280, 620, PALE, 0)}${[60, 960].map((x) => T.win(x, 90, 170, 230)).join('')}${rect(300, 60, 600, 74, L, 6)}${T.scrib(340, 100, 540, 1, 20, K, 8)}${rect(260, 430, 680, 60, MID, 6)}${G(600, 430, `${box('M-64,-120 H64 L54,0 H-54Z', TAN, 6)}${rect(-74, -134, 148, 18, MID, 5)}`)}${box('M-40,490 H1240 V900 H-40Z', TAN, 5)}${sil(MID, [90, 270, 870, 1060].map((x, i) => bust(stu(i + 1), x, 650, 1.7, { view: 'back' })).join(''))}${bust(dhU, 570, 640, 2.4, { view: 'back' })}`),
    // 4 단상에 오른 채영신
    SC([5], [5], 'day', [0.5, 0.35], () => `${rect(-40, -20, 1280, 920, PALE, 0)}${aura(600, 260, 400, 0.9)}${box('M-40,-20 H190 C250,160 220,360 160,560 H-40Z M1240,-20 H1010 C950,160 980,360 1040,560 H1240Z', MID, 5)}${ys(600, 640, 1.8, { n: 1, view: 'front', mood: 'talk', arm: [50, -16], arm2: [-44, 62] })}${G(600, 640, `${box('M-150,-170 H150 L130,0 H-130Z', TAN, 7)}${rect(-170, -190, 340, 24, MID, 6)}${line('M-90,-130 H90 L80,-36 H-80Z', 4, MID)}`)}${sil(K, [150, 1050].map((x, i) => bust(stu(i + 2), x, 700, 1.8, { view: 'back' })).join(''))}`),
    // 5 뜨거워진 동혁의 가슴
    SC([8], [8], 'day', [0.65, 0.35], () => `${rect(-40, -20, 1280, 920, PALE, 0)}${rect(-40, 430, 1280, 470, TAN, 0)}${rect(760, 340, 400, 60, MID, 5)}${G(960, 340, `${ys(0, 0, 0.72, { view: 'q', mood: 'smile', hd: 12, arm: [20, 50] }, -1)}`)}${sil(MID, [700, 850, 1010, 1150].map((x, i) => bust(stu(i), x, 610, 1.4, { view: 'back' })).join(''))}${bust(dhU, 340, 560, 3, { n: 1, view: 'q', mood: 'talk', look: [1, -0.4], arm: [16, 10] })}`),
    // 6 백현경의 집 저녁 모임
    SC([11], [11], 'night', [0.5, 0.4], () => `${room(490)}${T.win(80, 80, 170, 210, { night: 1 })}${T.shelf(960, 100, 180, 3, 80)}${line('M600,-20 V110', 5)}${aura(600, 160, 230, 0.95)}${box('M540,150 C550,110 650,110 660,150Z', TAN, 5)}${dot(600, 160, 14, L, 4)}${baek(600, 530, 1.5, { n: 1, view: 'front', pose: 'sit', mood: 'smile', mouth: 'open', arm: [30, 62], arm2: [-30, 62] })}${T.soban(600, 640, 1.5, `${T.bowl(-60, -56, 0.8, T.rice)}${T.bowl(0, -56, 0.8, T.greens)}${T.bowl(60, -56, 0.8, T.rice)}`)}${ysS(260, 645, 1.65, { n: 1, view: 'q', pose: 'sit', mood: 'talk', brow: 'up', look: [1, 0] })}${dhU(950, 645, 1.6, { view: 'q', pose: 'sit', mood: 'smile', look: [1, 0] }, -1)}`),
    // 7 저마다 내려갈 마을
    SC([14], [14], 'night', [0.5, 0.4], () => `${gloom(0.15)}${vign(330, 190, 230, 140, `${rect(60, 40, 540, 320, PALE, 0)}${ridge(200, MID, 0.5)}${T.choga(250, 270, 0.5)}${T.choga(420, 276, 0.44)}${rect(60, 270, 540, 90, TAN, 4)}`)}${vign(880, 190, 230, 140, `${rect(600, 40, 560, 320, PALE, 0)}${chapel(880, 296, 0.6)}${rect(600, 290, 560, 90, TAN, 4)}`)}${bust(dhU, 340, 590, 2.4, { n: 1, view: 'q', mood: 'talk', look: [1, 0] })}${bust(ys, 870, 600, 2.4, { n: 1, view: 'q', mood: 'smile', mouth: 'open', look: [1, 0] }, -1)}`),
    // 8 밤길에서 나눈 약속
    SC([17], [17], 'night', [0.5, 0.35], () => `${T.street(430, { lit: 1, o: 0.6, low: 1 })}${yard(436, MID)}${dim(box('M340,600 C460,560 740,560 860,600 C760,660 440,660 340,600Z', L, 0), 0.4)}${aura(600, 190, 260, 0.85)}${T.lamp(600, 600, 1.45, 1)}${dhU(380, 640, 1.55, { n: 1, view: 'q', mood: 'talk', arm: [58, 26] })}${ys(830, 640, 1.55, { n: 1, view: 'q', mood: 'smile', mouth: 'open', arm: [30, 24], arm2: [24, 34] }, -1)}`),
    // 9 학교를 그만두고 돌아온 동혁
    SC([20], [20], 'dusk', [0.6, 0.35], () => `${ridge(250, MID, 0.45)}${vlg(400, 0.46)}${hill(424, TAN, 24)}${box('M300,900 C420,680 640,540 660,420 H700 C720,560 640,740 620,900Z', L, 4)}${dhU(470, 645, 1.6, { view: 'back', pose: 'walk', arm: [40, 80], hold: G(6, 6, rect(-34, 0, 70, 50, MID, 5) + line('M-10,0 q10,-14 20,0', 5)), arm2: [-38, 78] })}${G(890, 480, line('M0,0 V-150', 12) + rect(-26, -170, 52, 120, TAN, 5) + dot(-9, -140, 5) + dot(9, -140, 5) + line('M-8,-118 h16 M0,-96 v34', 5))}`),
    // 10 아우 동화
    SC([21], [21], 'day', [0.5, 0.35], () => `${T.choga(900, 430, 1.35, { open: 1 })}${yard(436)}${T.jars(180, 470, 0.8)}${hwa(340, 645, 1.6, { n: 1, view: 'q', mood: 'wow', mouth: 'open', arm: [58, 10], arm2: [40, 40] })}${dhU(760, 645, 1.6, { n: 1, view: 'q', mood: 'smile', mouth: 'open', arm: [62, 0], arm2: [16, 70] }, -1)}${G(960, 645, rect(-60, -70, 120, 70, MID, 5) + line('M-16,-70 q16,-20 32,0 M-60,-36 h120', 5))}`),
    // 11 달구지를 타고 청석골로
    SC([24], [24], 'dusk', [0.35, 0.3], () => `${ridge(230, MID, 0.4)}${ridge(290, TAN, 0.6, 90)}${T.choga(800, 370, 0.4)}${T.choga(960, 386, 0.48)}${T.choga(1120, 372, 0.4)}${box('M-40,470 C300,440 800,420 1240,380 V900 H-40Z', TAN, 5)}${G(330, 560, cart(0, 0, 1.2, G(-66, -84, ysS.at({ view: 'q', pose: 'sit', mood: 'calm', look: [1, -0.4], arm: [36, 44] }).g, 0.98)))}${T.ox(740, 560, 1.15, { c: MID })}${vil(6)(960, 585, 1.25, { view: 'q', pose: 'walk', mood: 'calm' })}`),
    // 12 내가 일할 곳
    SC([25], [25], 'dusk', [0.6, 0.35], () => `${ridge(200, MID, 0.35)}${vlg(330, 0.62)}${yard(350, TAN)}${bust(ys, 330, 580, 3, { n: 1, view: 'q', mood: 'smile', mouth: 'open', look: [1, 0] })}${kid(0)(720, 600, 1.35, { view: 'q', mood: 'calm', brow: 'up' }, -1)}${kid(1)(850, 610, 1.35, { view: 'q', mood: 'smile' }, -1)}${kid(2)(1000, 600, 1.3, { view: 'q', mood: 'smile', arm: [30, 10] }, -1)}`),
    // 13 서로 다른 마을, 같은 새벽
    SC([26], [26], 'dawn', [0.5, 0.35], () => T.split(`${ridge(300, MID, 0.4)}${clip('M-40,-20 H600 V900 H-40Z', `${T.choga(130, 420, 0.6)}${T.choga(480, 410, 0.5)}${T.paddy(424, PALE)}`)}${dh(310, 640, 1.6, { view: 'back', hold: '', arm: [44, 60], hold: G(4, 0, line('M0,-110 V90', 10) + line('M0,-110 V90', 4, TAN) + box('M-14,86 H14 L10,120 H-10Z', K, 3)) })}`, `${ridge(300, MID, 0.4)}${clip('M600,-20 H1240 V900 H600Z', `${chapel(950, 420, 0.86)}${hill(430, TAN, 10)}`)}${ys(840, 640, 1.6, { view: 'back', arm: [40, 60], hold: rect(-18, -30, 50, 64, MID, 4) })}`)),
    // 14 민중 속으로 — 등불 아래 배우는 손
    SC([27], [27], 'night', [0.5, 0.35], () => `${gloom(0.2)}${brd(330, 60, 540, 250, 1.35)}${lampO(200, 420, 1.2)}${rect(90, 420, 220, 20, MID, 5)}${stu(3)(980, 640, 1.55, { view: 'q', mood: 'talk', arm: [62, -40], hold: line('M0,0 L30,-20', 7, L) }, -1)}${crowdB(690, 1.8, 5, K, (i) => [vil(0), vil(1), kid(1), vil(3), kid(2)][i % 5])}`),
  ];
};
