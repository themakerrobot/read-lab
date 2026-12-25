// 상록수(심훈, 1935) 2화. ko·en: 단계마다 시작하는 본문 줄 번호. 청석골 예배당 글방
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
  const women = (x, y, s, o, f) => vil(1)(x, y, s, o, f);
  return [
    // 1 예배당을 빌려 시작한 글방
    SC([0], [0], 'day', [0.55, 0.3], () => `${ridge(230, MID, 0.4)}${vlg(390, 0.4, 0.8)}${hill(410, TAN, 24)}${box('M460,900 C540,700 760,560 806,470 H862 C860,580 760,720 740,900Z', L, 4)}${chapel(740, 480, 1.25)}${ys(430, 645, 1.5, { view: 'back', pose: 'walk', arm: [40, 70], hold: rect(-14, -34, 74, 54, K, 5) })}${kid(0)(620, 610, 1.2, { view: 'back', pose: 'walk' })}${kid(1)(290, 640, 1.25, { view: 'back', pose: 'walk' })}`),
    // 2 밤이면 모여드는 부녀자들
    SC([2], [2], 'night', [0.35, 0.35], () => `${gloom(0.25)}${brd(470, 60, 420, 190, 1.05)}${rect(130, 370, 170, 18, MID, 5)}${lampO(215, 370, 1.1)}${ys(1010, 610, 1.5, { view: 'q', mood: 'calm', mouth: 'smile', arm: [62, -44], hold: line('M0,0 L30,-16', 7, L) }, -1)}${rect(-40, 560, 1280, 340, MID, 6)}${crowdB(690, 2, 6, K, (i) => [vil(1), vil(3), vil(5)][i % 3])}`),
    // 3 이제 제 이름도 쓸 수 있어요
    SC([3], [3], 'day', [0.45, 0.35], () => `${room(500)}${T.win(520, 70, 170, 210)}${kid(0, '아이')(420, 640, 1.95, { n: 1, view: 'q', mood: 'laugh', arm: [58, 22], arm2: [54, 30], hold: G(40, -4, `${rect(-46, -38, 96, 74, L, 5)}${gl('g', 'a', -32, -22, 0.6, K, 8)}${gl('n', 'ya', 10, -22, 0.6, K, 8)}`) })}${ysS(830, 640, 1.75, { n: 1, view: 'q', pose: 'kneel', mood: 'laugh', arm: [54, 6], arm2: [40, 40] }, -1)}${dk(180, 645, 200, G(0, 0, `${rect(-50, -12, 100, 12, TAN, 4)}`))}`),
    // 4 금세 비좁아진 예배당
    SC([5], [5], 'day', [0.5, 0.3], () => `${rect(-40, -20, 1280, 920, PALE, 0)}${brd(400, 40, 400, 170, 1)}${ys(930, 330, 0.95, { view: 'q', mood: 'smile', arm: [58, -30] }, -1)}${[0, 1, 2, 3].map((r) => list(9 - r, (i) => { const n = 9 - r, x = 60 + ((1080 - 0) * (i + 0.5)) / n; return kid((i * 2 + r * 3) % 5)(x, 420 + r * 86, 0.95 + r * 0.17, { view: 'back', pose: 'sit' }); })).join('')}`),
    // 5 부잣집 대문 앞에서 돌아선 영신
    SC([6], [6], 'dusk', [0.35, 0.35], () => `${T.wallT(-40, 1240, 480, 230)}${G(820, 280, T.roof(330, 0, 110, 240, 18, K))}${yard(488)}${T.gateT(820, 510, 1.8)}${ysT.with({ thin: 0 })(400, 645, 1.6, { view: 'q', pose: 'walk', mood: 'sad', eyes: 'low', hd: 16, arm: [26, 60], arm2: [22, 64], hold: rect(-20, -28, 44, 58, MID, 4) }, -1)}${T.coin(560, 640, 12)}`),
    // 6 주재소에 불려 간 영신
    SC([8], [8], 'late', [0.45, 0.35], () => `${rect(-40, -20, 1280, 920, TAN, 0)}${rect(70, 80, 200, 240, L, 7)}${line('M110,80 V320 M150,80 V320 M190,80 V320 M230,80 V320', 9)}${rect(-40, 520, 1280, 380, MID, 6)}${rect(960, 90, 190, 130, L, 5)}${T.scrib(984, 124, 140, 4, 24, MID, 5)}${cop(850, 660, 1.75, { n: 1, view: 'q', mood: 'glare', mouth: 'open', arm: [56, 10], arm2: [34, 34] }, -1)}${G(850, 650, `${rect(-210, -120, 420, 24, MID, 6)}${rect(-190, -96, 380, 130, TAN, 6)}${rect(60, -138, 110, 18, L, 4)}${rect(70, -152, 100, 14, PALE, 4)}`)}${ys(360, 645, 1.6, { n: 1, view: 'q', mood: 'tight', eyes: 'dot', brow: 'mad', mouth: 'open', arm: [30, 40], arm2: [24, 48] })}`),
    // 7 뒤를 따르는 그림자
    SC([12], [12], 'dusk', [0.2, 0.35], () => `${ridge(300, MID, 0.4)}${vlg(420, 0.4, 0.7)}${yard(440)}${dim(`<g transform="translate(-60,640) rotate(87) scale(1,2.7)">${sil(K, cop(0, 0, 1, { view: 'back' }))}</g>`, 0.6)}${ys(930, 640, 1.5, { view: 'q', pose: 'walk', mood: 'cry', eyes: 'low', mouth: 'sad', hd: 16, arm: [22, 40], arm2: [30, 44] })}`),
    // 8 이름을 부른 사람만
    SC([14], [14], 'day', [0.45, 0.35], () => `${rect(560, -20, 700, 560, PALE, 6)}${rect(740, 90, 230, 450, TAN, 7)}${line('M720,-20 V540 M990,-20 V540', 7, MID)}${yard(536, TAN)}${ys(850, 600, 1.6, { n: 1, view: 'q', mood: 'sad', mouth: 'open', eyes: 'low', hd: 12, arm: [42, 40], hold: G(4, -4, rect(-34, -28, 62, 56, L, 4) + line('M-24,-14 h40 M-24,-2 h40 M-24,10 h28', 3, MID)) }, -1)}${kid(0)(120, 640, 1.5, { view: 'q', mood: 'sad' })}${kid(1)(260, 650, 1.5, { view: 'q', mood: 'sad', eyes: 'low', hd: 14 })}${kid(2)(400, 640, 1.5, { view: 'q', mood: 'worry', arm: [40, 20] })}${kid(3)(540, 650, 1.45, { view: 'q', mood: 'sad', arm: [30, -10] })}`),
    // 9 담에 매달리고 나뭇가지에 오른 아이들
    SC([15], [15], 'day', [0.6, 0.3], () => `${rect(420, 20, 860, 420, PALE, 6)}${rect(560, 60, 520, 270, L, 9)}${G(820, 100, `${rect(-190, 0, 380, 170, K, 5)}${word(-142, 40, 1.1)}`)}${line('M820,60 V330', 8)}${line('M-10,900 C40,600 20,420 60,200 M46,420 C140,380 260,380 380,330 M54,300 C120,240 170,190 260,170', 44)}${line('M-10,900 C40,600 20,420 60,200 M46,420 C140,380 260,380 380,330 M54,300 C120,240 170,190 260,170', 32, MID)}${[[40, 90, 110], [200, 60, 90], [330, 130, 60]].map(([a, b, r]) => oval(a, b, r, r * 0.7, MID, 4)).join('')}${kid(2)(190, 420, 1.1, { view: 'back', pose: 'sit', arm: [34, 10] })}${kid(0)(310, 390, 1.05, { view: 'back', pose: 'sit' })}${[470, 640, 810, 980, 1130].map((x, i) => kid(i + 1)(x, 650 + (i % 2) * 14, 1.5, { view: 'back', arm: [26, -28], arm2: [-26, -28] })).join('')}${box('M400,480 Q800,450 1260,480 V900 H400Z', TAN, 6)}${list(3, (r) => list(10, (i) => oval(440 + i * 86 + (r % 2) * 40, 530 + r * 56, 38, 23, [PALE, MID, PALE][(i + r) % 3], 3.6)))}${[470, 640, 810, 980, 1130].map((x, i) => dot(x - 38, 482, 11, L, 4) + dot(x + 38, 482, 11, L, 4)).join('')}`),
    // 10 땅바닥에 쓰는 글자
    SC([17], [17], 'day', [0.45, 0.4], () => `${yard(-40, PALE)}${dim(box('M-60,-40 H1260 V90 H-60Z', TAN, 0), 0.6)}${kid(4, '아이')(330, 520, 1.95, { n: 1, view: 'q', pose: 'squat', mood: 'calm', mouth: 'open', brow: 'up', look: [1, -0.3], arm: [54, 40], hold: line('M-8,-34 L34,62', 9, MID) })}${gl('g', 'a', 520, 490, 1.9, MID, 13)}${gl('n', 'a', 660, 490, 1.9, MID, 13)}${gl('d', 'a', 800, 490, 1.9, MID, 13)}${kid(3)(1040, 470, 1.7, { view: 'q', pose: 'squat', mood: 'calm', eyes: 'low', hd: 16 }, -1)}`),
    // 11 창가에서 터진 울음
    SC([19], [19], 'dusk', [0.5, 0.35], () => `${rect(-40, -20, 1280, 920, MID, 0)}${rect(300, 50, 600, 470, L, 10)}${clip('M305,55 H895 V515 H305Z', `${bust(ys, 600, 480, 3.1, { n: 1, view: 'front', mood: 'cry', eyes: 'shut', mouth: 'sad', tear: 1, hd: 6, arm: [20, 20], arm2: [-20, 20] })}`)}${rect(270, 516, 660, 26, TAN, 6)}${sil(K, [170, 1030].map((x, i) => bust(kid(i + 1), x, 640, 2.3, { view: 'back' })).join(''))}`),
    // 12 긴 편지와 답장
    SC([21], [21], 'night', [0.5, 0.4], () => T.split(`${rect(-40, -20, 640, 920, TAN, 0)}${rect(-40, 520, 640, 380, MID, 6)}${lampO(520, 565, 0.8)}${ysS(230, 645, 1.75, { view: 'q', pose: 'sit', mood: 'sad', eyes: 'low', hd: 16, arm: [54, 24], arm2: [30, 50], hold: line('M-4,24 L18,-22', 6) })}${dk(440, 645, 230, `${rect(-90, -8, 150, 8, L, 4)}`)}`, `${rect(600, -20, 640, 920, MID, 0)}${rect(600, 520, 640, 380, K, 6)}${lampO(1110, 520, 1)}${bust(dh, 860, 540, 2.5, { n: 1, view: 'q', mood: 'talk', brow: 'soft', eyes: 'low', arm: [44, 26], hold: letter(20, -14, 0.34, 6, 5) })}`)),
    // 13 돌을 나르고 흙을 이기고
    SC([23], [23], 'day', [0.55, 0.3], () => `${ridge(240, MID, 0.4)}${T.choga(140, 380, 0.5)}${hill(400, PALE, 20)}${box('M360,470 H1080 L1180,560 H260Z', TAN, 5)}${line('M360,470 V430 M1080,470 V430 M260,560 V510 M1180,560 V510 M360,440 H1080 M260,520 H1180', 5, MID)}${T.rockT(640, 520, 0.42, TAN)}${T.rockT(760, 516, 0.34, MID)}${T.rockT(860, 524, 0.4, PALE)}${ys(330, 645, 1.5, { view: 'q', pose: 'walk', mood: 'calm', arm: [48, 40], arm2: [44, 48], hold: G(8, 6, T.rockT(0, 14, 0.36, TAN)) })}${vil(1)(620, 650, 1.45, { view: 'q', pose: 'walk', mood: 'calm', hat: G(0, -30, T.rockT(0, 0, 0.44, MID)), arm: [26, -56], armU: 1 })}${vil(3)(1000, 645, 1.45, { view: 'q', pose: 'stoop', mood: 'calm', arm: [34, 80], arm2: [40, 76] }, -1)}${dim(oval(900, 646, 90, 18, MID, 4), 0.9)}`),
    // 14 끼니도 거르고, 그래도 웃는 얼굴
    SC([24], [24], 'dawn', [0.35, 0.4], () => `${rect(-40, 540, 1280, 360, MID, 6)}${T.win(840, 80, 220, 250)}${lampO(150, 540, 1)}${bust(ys, 420, 570, 3, { n: 1, view: 'q', mood: 'smile', mouth: 'open', eyes: 'half', look: [0.6, 0] })}${G(800, 540, `${T.soban(0, 0, 1.3, `${T.bowl(-44, -56, 0.9, T.rice)}${T.bowl(36, -56, 0.9, T.greens)}`)}`)}${vil(5)(1050, 640, 1.5, { view: 'q', mood: 'worry', arm: [40, 24], arm2: [34, 30] }, -1)}`),
    // 15 학교 문턱도 밟지 못한 아이
    SC([27], [27], 'day', [0.65, 0.3], () => `${ridge(250, MID, 0.35)}${T.brick(720, 420, 380, 180, { n: 6, r: 2, c: TAN, top: 'gable' })}${yard(424)}${T.wallT(560, 830, 470, 80)}${T.wallT(990, 1240, 470, 80)}${rect(818, 340, 26, 134, MID, 5)}${rect(978, 340, 26, 134, MID, 5)}${kid(2)(330, 640, 1.7, { view: 'back', back: T.jigeB(1, 0.62) })}`),
  ];
};
