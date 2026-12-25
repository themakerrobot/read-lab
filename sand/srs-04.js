// 상록수(심훈, 1935) 4화. ko·en: 단계마다 시작하는 본문 줄 번호. 청석골 낙성식과 한곡리의 겨울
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
  const flags = (x0, y0, x1, y1, sag = 60, n = 9) => `${line(`M${x0},${y0} Q${(x0 + x1) / 2},${(y0 + y1) / 2 + sag * 2} ${x1},${y1}`, 4)}${list(n, (i) => { const t = (i + 0.5) / n, x = (1 - t) ** 2 * x0 + 2 * t * (1 - t) * ((x0 + x1) / 2) + t * t * x1, y = (1 - t) ** 2 * y0 + 2 * t * (1 - t) * ((y0 + y1) / 2 + sag * 2) + t * t * y1; return box(`M${x - 17},${y} h34 l-17,40Z`, [L, TAN, PALE, MID][i % 4], 3); })}`;
  const meat = (r = 0) => G(0, 10, `${line('M0,-26 V0', 4)}${box('M-22,0 C-36,20 -26,52 0,54 C26,52 36,20 22,0Z', MID, 4)}${line('M-24,20 Q0,30 24,20 M0,2 V52', 4, L)}`, 1, 1, r);
  const snowG = (y) => box(`M-40,${y} C260,${y - 30} 780,${y + 20} 1240,${y - 24} V900 H-40Z`, L, 5);
  const cop2 = cop.with({ beard: '', w: 21, jaw: 0.4 });
  // 병상에 누운 영신
  const bedY = (x, y, s, mood = 'weary') => G(x, y, `${line('M-250,0 V-170 M250,0 V-120', 13)}${line('M-250,-150 H-250', 13)}${rect(-250, -76, 500, 24, MID, 5)}${rect(-236, -104, 130, 30, L, 5)}${G(-146, -124, `<g transform="rotate(-78)">${T.headT({ ...ysT.v, mood }, 'q')}</g>`, 1.35)}${box('M-120,-78 C-124,-130 -90,-142 -40,-140 L200,-122 C236,-118 244,-100 244,-78Z', PALE, 5)}${line('M-60,-138 q-14,30 -4,58 M60,-130 q-10,26 0,50 M160,-124 q-8,20 0,44', 3, MID)}`, s);
  return [
    // 1 푸른 나무가 선 회관 언덕
    SC([0], [0], 'day', [0.5, 0.3], () => `${ridge(260, MID, 0.4)}${hill(470, TAN, 110)}${hallH(620, 430, 0.95)}${fir(230, 500, 0.8)}${G(1010, 470, pine(0, 0, 0.8))}${juni(330, 500, 0.7)}${sil(MID, `${dh(560, 560, 0.7, { view: 'q', pose: 'walk' })}${gb(650, 560, 0.7, { view: 'q', pose: 'walk' })}${hwa(740, 560, 0.7, { view: 'q', pose: 'walk' })}`)}`),
    // 2 청석골 학원의 낙성식
    SC([1], [1], 'day', [0.5, 0.3], () => `${ridge(230, MID, 0.35)}${school(600, 460, 1.4)}${yard(464)}${flags(-20, 60, 600, 150, 40, 8)}${flags(600, 150, 1220, 60, 40, 8)}${[0, 1, 4, 3, 5, 2].map((v, i) => vil(v)([110, 230, 350, 850, 970, 1090][i], 650 + (i % 2) * 10, 1.35, { view: 'back' })).join('')}${kid(1)(470, 650, 1.3, { view: 'back', arm: [30, -40], arm2: [-30, -40] })}${kid(0)(740, 650, 1.3, { view: 'back', arm: [30, -40], arm2: [-30, -40] })}`),
    // 3 몰라보게 야윈 얼굴
    SC([3], [3], 'day', [0.6, 0.35], () => `${rect(-40, -20, 1280, 920, PALE, 0)}${rect(520, 40, 200, 300, L, 7)}${line('M620,40 V340 M520,190 H720', 5, MID)}${bust(dh, 320, 550, 3, { n: 1, view: 'q', mood: 'worry', brow: 'up', mouth: 'open', look: [1, 0.2], arm: [40, 20] })}${bust(ysT, 860, 580, 2.9, { n: 1, view: 'q', mood: 'weary', mouth: 'smile', look: [1, 0] }, -1)}`),
    // 4 모두의 땀으로 지은 집입니다
    SC([6], [6], 'day', [0.5, 0.35], () => `${rect(-40, -20, 1280, 600, L, 0)}${rect(330, 60, 540, 420, PALE, 7)}${rect(480, 130, 240, 350, TAN, 7)}${rect(-40, 470, 1280, 70, MID, 6)}${box('M-40,540 H1240 V900 H-40Z', TAN, 5)}${flags(-20, 30, 1220, 30, 30, 15)}${ysT(600, 480, 1.4, { n: 1, view: 'front', mood: 'talk', eyes: 'half', arm: [40, 46], arm2: [-36, 60] })}${crowdB(690, 1.8, 7, K)}`),
    // 5 쓰러진 영신
    SC([7], [7], 'late', [0.5, 0.45], () => `${gloom(0.2)}${aura(600, 460, 420, 0.85)}${yard(520, TAN)}${ysTS(640, 645, 1.6, { view: 'q', pose: 'kneel', mood: 'tight', hd: 28, lean: 26, arm: [22, 60], arm2: [30, 58] })}${dh(440, 645, 1.6, { n: 1, view: 'q', pose: 'kneel', mood: 'shout', brow: 'sad', arm: [78, 14], arm2: [70, 40] })}${sil(MID, `${vil(1)(980, 600, 1.35, { view: 'q', mood: 'wow', arm: [40, 0] }, -1)}${vil(4)(1100, 604, 1.35, { view: 'q' }, -1)}${kid(1)(150, 604, 1.3, { view: 'q', arm: [30, -10] })}`)}`),
    // 6 병상의 두 사람
    SC([9], [9], 'dusk', [0.5, 0.35], () => `${rect(-40, -20, 1280, 580, PALE, 0)}${T.win(520, 70, 170, 220)}${rect(-40, 540, 1280, 360, TAN, 5)}${G(1100, 540, `${line('M-60,0 V-120 M60,0 V-120', 11)}${rect(-74, -136, 148, 18, MID, 5)}${G(-24, -136, `${box('M-16,0 V-44 L-8,-54 V-68 H8 V-54 L16,-44 V0Z', L, 4)}${rect(-16, -30, 32, 20, TAN, 3)}`)}${T.bowl(34, -136, 0.8)}`)}${G(390, 610, bedY(0, 0, 1.25))}${T.N('영신', 210, 390)}${dh(860, 645, 1.6, { n: 1, view: 'q', pose: 'stool', mood: 'worry', mouth: 'open', arm: [50, 30], arm2: [40, 50] }, -1)}${G(880, 645, line('M-34,0 V-100 M34,0 V-100', 12) + rect(-50, -112, 100, 14, MID, 5))}`),
    // 7 앞날을 함께하자는 약속
    SC([13], [13], 'dusk', [0.5, 0.35], () => `${rect(-40, -20, 1280, 920, PALE, 0)}${T.beam(420, -20, 260, 500, 60, 0.7)}${box('M-40,470 C300,440 800,450 1240,470 V900 H-40Z', L, 6)}${line('M120,480 q20,90 -10,200 M420,470 q30,110 10,220 M760,466 q-20,110 10,220 M1050,470 q-30,100 0,220', 4, TAN)}${T.palm(610, 390, 1.35, L, 1, -3)}${T.grip(800, 366, 1.35, L, -1, -12)}${G(150, 190, `${line('M0,60 V-40 M0,10 L30,-20 M0,24 L-28,-8', 6)}${juni(0, 40, 0.5)}${box('M-34,40 H34 L26,96 H-26Z', MID, 5)}`)}${line('M60,288 H260', 12, MID)}`),
    // 8 고기를 돌리는 기천
    SC([15], [15], 'night', [0.6, 0.3], () => `${T.moonT(620, 110, 58)}${T.choga(980, 430, 1.05, { lit: 1 })}${rect(90, 170, 90, 300, L, 6)}${line('M135,190 q14,10 0,20 t0,20 t0,20 t0,20 t0,20 t0,20 t0,20 t0,20 t0,20 t0,20 t0,20 t0,20', 9)}${snowG(450)}${gc(420, 645, 1.6, { view: 'q', mood: 'smile', brow: 'mad', arm: [64, 6], hold: meat(), arm2: [40, 50], hold2: meat(8) })}${vil(4)(730, 645, 1.5, { view: 'q', mood: 'smile', arm: [62, 14], arm2: [50, 26] }, -1)}${vil(4).with({ c: TAN, hat: '', hair: 'part', hc: TAN })(900, 648, 1.45, { view: 'q', mood: 'wow', mouth: 'smile', arm: [44, 30] }, -1)}`),
    // 9 고기 몇 근에 산 표
    SC([17], [17], 'day', [0.5, 0.35], () => `${rect(-40, -20, 1280, 580, PALE, 0)}${T.board(400, 50, 400, 120, `${line(list(4, (i) => `M${440 + i * 74},92 h48 M${464 + i * 74},92 v50 M${464 + i * 74},114 h22 M${446 + i * 74},114 v28 M${438 + i * 74},142 h56 `), 5, L)}`)}${rect(-40, 540, 1280, 360, TAN, 5)}${gc(600, 565, 1.1, { view: 'front', mood: 'smile', brow: 'up' })}${G(600, 580, `${rect(-90, -90, 180, 90, MID, 6)}${rect(-30, -84, 60, 9, K)}`)}${hwa(230, 645, 1.6, { n: 1, view: 'q', mood: 'shout', arm: [66, -14], arm2: [20, 40] })}${dh(980, 645, 1.6, { n: 1, view: 'q', mood: 'calm', brow: 'sad', mouth: 'open', arm: [54, 20] }, -1)}`),
    // 10 할 말을 하는 동혁
    SC([20], [20], 'day', [0.45, 0.35], () => `${rect(-40, -20, 1280, 920, PALE, 0)}${rect(-40, 520, 1280, 380, TAN, 5)}${dh(430, 640, 1.75, { n: 1, view: 'q', mood: 'glare', mouth: 'open', arm: [58, -4], arm2: [14, 78] })}${gc(860, 640, 1.55, { view: 'q', mood: 'worry', mouth: 'flat', look: [-0.8, 0.8], hd: 8, arm: [14, -4], arm2: [30, 60] }, -1)}${sil(MID, [70, 210, 640, 1040, 1160].map((x, i) => bust(vil([0, 4, 2, 6, 4][i]), x, 700, 1.7, { view: 'back' })).join(''))}`),
    // 11 회관 처마에 붙은 불
    SC([22], [22], 'night', [0.4, 0.35], () => `${gloom(0.35)}${hill(500, MID, 30)}${aura(300, 300, 330, 0.9)}${hallH(640, 540, 1.5)}${A(box('M222,372 C190,340 214,310 224,276 C240,300 250,296 258,262 C284,300 290,330 272,370Z', RED, 4) + box('M236,370 C224,350 238,336 246,316 C258,336 264,352 256,370Z', L, 0.1), { s: [1, 0.88], o: [246, 370] })}${[[250, 220, 20], [290, 170, 30], [350, 110, 42]].map(([a, b, r]) => dim(dot(a, b, r, TAN), 0.6)).join('')}${hwa(120, 645, 1.45, { view: 'back', pose: 'reel', arm: [52, -44], hold: G(0, -24, torch, 0.66), arm2: [-30, 70] })}`),
    // 12 아우를 끌고 온 동혁
    SC([24], [24], 'night', [0.5, 0.4], () => `${room(500, MID)}${lampO(150, 490, 0.9)}${T.hanji(880, 80, 210, 340, { n: 4, m: 7 })}${dh(430, 645, 1.7, { n: 1, view: 'q', mood: 'cry', eyes: 'dot', brow: 'mad', mouth: 'yell', arm: [70, 6], arm2: [30, 50] })}${hwa(800, 645, 1.55, { view: 'q', pose: 'kneel', mood: 'sad', eyes: 'low', hd: 30, lean: 14, arm: [22, 66], arm2: [30, 64] }, -1)}`),
    // 13 마을을 빠져나간 발자국
    SC([26], [26], 'late', [0.7, 0.3], () => `${ridge(260, MID, 0.45)}${vlg(400, 0.42, 0.8)}${snowG(420)}${list(13, (i) => { const t = i / 12; return G(500 + 330 * t + (i % 2 ? 26 : -26) * (1 - t * 0.7), 660 - 236 * t, oval(0, 0, 13, 7, MID, 3), 1.25 - t * 0.85); })}${sil(K, hwa(850, 424, 0.5, { view: 'back', pose: 'walk', hd: 10 }))}`),
    // 14 끝내 입을 다문 동혁
    SC([27], [27], 'winter', [0.5, 0.35], () => `${ridge(270, MID, 0.35)}${T.choga(180, 420, 0.8)}${snowG(430)}${cop(330, 640, 1.55, { view: 'q', pose: 'walk', mood: 'glare', arm: [56, 34] })}${dh(570, 645, 1.6, { view: 'front', mood: 'calm', brow: 'mad', mouth: 'flat', arm: [12, 62], arm2: [-12, 62], over: line('M-26,-40 H26', 9, MID) })}${line('M556,466 h30 M556,478 h30', 7, K)}${cop2(800, 640, 1.5, { view: 'q', mood: 'glare', arm: [50, 40] }, -1)}${vil(3)(1060, 645, 1.4, { view: 'q', mood: 'cry', arm: [24, -4], arm2: [30, 6] }, -1)}`),
    // 15 마을에 드리운 그림자
    SC([29], [29], 'dusk', [0.7, 0.3], () => `${ridge(240, MID, 0.4)}${vlg(400, 0.56)}${snowG(410)}${rect(900, 250, 80, 270, L, 6)}${line('M940,276 q14,10 0,20 t0,20 t0,20 t0,20 t0,20 t0,20 t0,20 t0,20 t0,20 t0,20', 9)}${dim(`<g transform="translate(300,900) scale(3.6)">${sil(K, cop(0, 0, 0.78, { view: 'back' }))}</g>`, 0.55)}`),
  ];
};
