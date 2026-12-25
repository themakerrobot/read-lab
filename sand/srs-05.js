// 상록수(심훈, 1935) 5화. ko·en: 단계마다 시작하는 본문 줄 번호. 영신의 마지막과 상록수 언덕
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
  const ship = (x, y, s = 1) => G(x, y, `${line('M-60,-64 V-170 M80,-64 V-150', 7)}${box('M-10,-64 V-128 H34 V-64Z', K, 3)}${rect(-90, -84, 190, 28, PALE, 4)}${line('M-70,-70 h150', 5, MID)}${box('M-170,-56 H180 L150,6 H-140Z', K, 4)}${A(line('M12,-130 q-10,-30 20,-44 q34,-14 50,-40', 18, MID), { t: [10, -4] })}`, s, -1);
  // 상여: 꽃 장식 지붕과 긴 채, 메는 사람들
  const bier = (x, y, s = 1, men = 1) => G(x, y, `${men ? [-250, -170, 170, 250].map((a, i) => vil(0).with(i % 2 ? { hat: 'towel' } : {})(a, 0, 0.92, { view: 'side', pose: 'walk', mood: 'sad', arm: [20, -10], arm2: [26, -6] })).join('') : ''}${line('M-320,-196 H320', 16)}${line('M-320,-196 H320', 7, TAN)}${rect(-120, -290, 240, 88, L, 5)}${line('M-120,-226 H120 M-60,-290 V-202 M0,-290 V-202 M60,-290 V-202', 3.4, MID)}${box('M-156,-286 Q-130,-300 -110,-336 Q0,-372 110,-336 Q130,-300 156,-286 Q0,-300 -156,-286Z', PALE, 5)}${[-110, -55, 0, 55, 110].map((a, i) => dot(a, -292, 13, i % 2 ? L : TAN, 3.4)).join('')}${dot(0, -362, 13, L, 4)}${line('M-150,-284 v40 M150,-284 v40', 5, MID)}`, s);
  const mourn = (i) => vil(i).with({ c: L, c2: [L, PALE][i % 2] });
  const grave = (x, y, s = 1) => G(x, y, `${box('M-170,0 C-160,-110 -70,-150 0,-150 C70,-150 160,-110 170,0Z', TAN, 6)}${line(list(9, (i) => `M${-120 + i * 30},${-30 - ((i * 37) % 60)} l-6,-16 M${-120 + i * 30},${-30 - ((i * 37) % 60)} v-20 `), 3.6, MID)}`, s);
  return [
    // 1 읍내로 달려가는 영신
    SC([0], [0], 'winter', [0.6, 0.3], () => `${ridge(250, MID, 0.4)}${T.brick(930, 420, 190, 170, { n: 3, r: 2 })}${T.choga(760, 420, 0.5)}${T.choga(1180, 424, 0.46)}${box('M-40,430 C300,410 800,440 1240,420 V900 H-40Z', L, 5)}${line('M60,520 q80,-12 160,0 M700,600 q90,-14 180,0', 4, TAN)}${ysT(440, 640, 1.65, { view: 'q', pose: 'walk', mood: 'worry', lean: 12, arm: [28, 36], arm2: [34, 30] })}`),
    // 2 창살을 사이에 둔 만남
    SC([2], [2], 'late', [0.4, 0.35], () => `${rect(-40, -20, 1280, 920, TAN, 0)}${shade('M-40,-20 H1240 V900 H-40Z', 0.4, 0.1)}${bust(ysT, 280, 570, 2.8, { n: 1, view: 'q', mood: 'worry', mouth: 'open', look: [1, 0], arm: [36, 10] })}${bust(dh, 880, 550, 2.9, { n: 1, view: 'q', mood: 'weary', mouth: 'smile', look: [1, 0] }, -1)}${[520, 600, 680, 760, 1010, 1090, 1170].map((x) => line(`M${x},-20 V900`, 18) + line(`M${x},-20 V900`, 7, MID)).join('')}${line('M500,120 H1240 M500,640 H1240', 16)}`),
    // 3 일본으로 건너가는 배
    SC([5], [5], 'dusk', [0.35, 0.35], () => `${ridge(350, MID, 0.4)}${box('M-40,400 H1240 V900 H-40Z', MID, 5)}${line(list(16, (i) => `M${(i * 211) % 1150},${424 + ((i * 53) % 230)} q24,${alt(-9, 7)} 60,0 `), 4.4, L)}${ship(760, 440, 1.7)}${rect(-40, 560, 520, 340, TAN, 6)}${line('M40,560 V500 M200,560 V500 M360,560 V500 M-40,510 H440', 9)}${ysT(250, 640, 1.5, { view: 'back', arm: [36, 80], hold: G(4, 4, rect(-32, 0, 66, 48, MID, 5) + line('M-10,0 q10,-14 20,0', 5)) })}`),
    // 4 기숙사 책상에서 떠오른 아이들
    SC([6], [6], 'night', [0.5, 0.4], () => `${rect(-40, -20, 1280, 920, TAN, 0)}${rect(-40, 540, 1280, 360, MID, 6)}${vign(330, 200, 250, 150, `${brd(230, 70, 200, 90, 0.5)}${[150, 250, 350, 450].map((x, i) => kid(i)(x, 350, 0.95, { view: 'back', pose: 'sit' })).join('')}`)}${T.win(960, 80, 160, 210, { night: 1 })}${rect(440, 520, 560, 24, MID, 6)}${line('M480,544 V660 M960,544 V660', 16)}${lampO(920, 520, 0.95)}${ysT(720, 760, 1.95, { n: 1, view: 'q', mood: 'sad', eyes: 'dot', mouth: 'flat', look: [1, -0.8], hd: -4, arm: [44, 34], arm2: [36, 40] }, -1)}${rect(440, 520, 560, 24, MID, 6)}${box('M540,520 L470,420 L600,426 L650,520Z', L, 5)}${line('M500,440 L590,444 M514,460 L602,464 M528,480 L614,484', 3.4, MID)}${rect(430, 544, 580, 360, MID, 0)}${line('M480,544 V660 M960,544 V660', 16)}`),
    // 5 붓고 쑤시는 다리
    SC([8], [8], 'late', [0.4, 0.4], () => `${rect(-40, -20, 1280, 920, TAN, 0)}${T.beam(120, -20, 200, 560, 260, 0.45)}${line(list(9, (i) => `M${i * 60 + 640},${600 - i * 60} h60 v-60 `), 8)}${cap(`M640,900 V600 ${list(9, (i) => `h60 v-60 `)} H1240 V900Z`, MID)}${line('M790,340 L1160,-20', 12)}${line('M800,330 V470 M860,268 V360', 8)}${box('M-40,600 H640 V900 H-40Z', MID, 5)}${ysTS(700, 600, 1.7, { view: 'q', pose: 'stool', mood: 'tight', hd: 22, lean: 14, arm: [44, 72], arm2: [38, 76] }, -1)}${G(430, 602, `${rect(-46, -14, 92, 14, L, 4)}${rect(-40, -28, 84, 14, PALE, 4)}`)}`),
    // 6 달려와 매달리는 아이들
    SC([10], [10], 'day', [0.5, 0.3], () => `${ridge(230, MID, 0.4)}${school(860, 400, 0.72)}${T.choga(150, 400, 0.5)}${hill(416, TAN, 20)}${ysT(600, 640, 1.65, { n: 1, view: 'front', mood: 'laugh', arm: [50, 60], arm2: [-50, 60] })}${kid(1, '아이')(460, 645, 1.5, { n: 1, view: 'q', mood: 'laugh', arm: [50, 2], arm2: [46, 14] })}${kid(0)(740, 645, 1.5, { view: 'q', mood: 'laugh', arm: [50, 0], arm2: [46, 14] }, -1)}${kid(2)(280, 645, 1.45, { view: 'q', pose: 'run', mood: 'laugh' })}${kid(3)(930, 645, 1.45, { view: 'q', pose: 'run', mood: 'laugh' }, -1)}`),
    // 7 성치 않은 몸으로 다시 교단에
    SC([14], [14], 'dusk', [0.55, 0.35], () => `${rect(-40, -20, 1280, 920, PALE, 0)}${brd(330, 50, 560, 260, 1.4)}${rect(-40, 560, 1280, 340, TAN, 5)}${ysT(960, 600, 1.6, { view: 'q', mood: 'weary', mouth: 'smile', lean: -5, hd: 8, arm: [60, -36], hold: line('M0,0 L30,-20', 7, L), arm2: [-20, 76], hold2: G(-6, 8, line('M0,-16 V66', 9) + line('M-12,-16 h22', 9)) }, -1)}${crowdB(690, 1.75, 6, K, (i) => kid(i))}${dim(sil(MID, vil(5)(130, 560, 1.4, { view: 'q', mood: 'sad' })), 0.8)}`),
    // 8 갇힌 동혁에게서 온 편지
    SC([15], [15], 'night', [0.45, 0.35], () => `${gloom(0.2)}${rect(-40, 500, 1280, 400, MID, 6)}${lampO(200, 500, 1.3)}${letter(560, 330, 1.25, -5)}${G(930, 520, `${box('M-110,-10 L70,-34 L110,30 L-76,62Z', L, 5)}${box('M-110,-10 L10,22 L70,-34', 'none', 4)}`)}`),
    // 9 불 꺼진 교실, 빈 자리
    SC([16], [16], 'late', [0.65, 0.3], () => `${rect(-40, -20, 1280, 920, TAN, 0)}${gloom(0.35)}${brd(120, 80, 420, 200, 1.05)}${rect(-40, 540, 1280, 360, MID, 6)}${T.win(800, 80, 220, 260)}${dim(cap("M810,344 h210 L900,700 H560Z", L), 0.35)}${G(560, 640, `${line('M-90,-70 V0 M90,-70 V0', 14)}${rect(-120, -92, 240, 22, TAN, 6)}${rect(-60, -108, 90, 16, L, 4)}${line('M46,-96 l34,-6', 7, L)}`)}${G(860, 640, `${line('M-34,0 V-100 M34,0 V-100 M-34,-100 V-190 M34,-100 V-190', 13)}${rect(-46, -108, 92, 14, TAN, 5)}${rect(-40, -196, 80, 22, TAN, 5)}`)}`),
    // 10 장례 날 닿은 동혁
    SC([17], [17], 'dusk', [0.6, 0.35], () => `${ridge(260, MID, 0.45)}${ridge(330, TAN, 0.5, 80)}${hill(430, TAN, 40)}${sil(MID, `${bier(880, 440, 0.42)}${[640, 690, 1080, 1120, 1160].map((x, i) => vil(i)(x, 446, 0.42, { view: 'side', pose: 'walk' })).join('')}`)}${bust(dh, 330, 570, 2.8, { n: 1, view: 'q', mood: 'cry', eyes: 'low', tear: 1, mouth: 'sad', hd: 12 })}`),
    // 11 상여를 따르는 마을 사람들
    SC([19], [19], 'dusk', [0.55, 0.3], () => `${ridge(250, MID, 0.4)}${hill(440, PALE, 30)}${list(26, (i) => sil(i % 2 ? MID : TAN, vil(i)(20 + i * 24, 478 + (i % 3) * 8, 0.62, { view: 'side', pose: 'walk', hd: 14 })))}${bier(890, 610, 1.05)}${[60, 190, 320, 450].map((x, i) => mourn([1, 0, 3, 2][i])(x, 645, 1.35, { view: 'q', pose: 'walk', mood: 'cry', hd: 18, arm: [22, -4], arm2: [28, 4] })).join('')}`),
    // 12 남은 뜻을 잇겠다는 말
    SC([20], [20], 'day', [0.5, 0.35], () => `${ridge(210, MID, 0.35)}${school(600, 420, 1.05)}${yard(424)}${dh(600, 590, 1.55, { n: 1, view: 'front', mood: 'sad', eyes: 'dot', mouth: 'open', arm: [44, 52], arm2: [-40, 62] })}${[60, 210, 360, 840, 990, 1140].map((x, i) => bust((i % 3 === 2 ? kid(i) : mourn(i)), x, 660 - (i % 2) * 16, 1.6, { view: 'back' })).join('')}`),
    // 13 무덤 앞에 홀로 선 동혁
    SC([22], [22], 'dusk', [0.65, 0.35], () => `${ridge(300, MID, 0.45)}${hill(470, TAN, 60)}${grave(800, 560, 1.35)}${juni(1080, 520, 0.8)}${dh(400, 640, 1.65, { n: 1, view: 'q', mood: 'sad', brow: 'soft', eyes: 'low', mouth: 'flat', hd: 12, arm: [14, 78] })}${G(640, 600, `${line('M-34,0 L20,-30 M-30,4 L26,-16 M-26,8 L28,0', 4, MID)}${dot(24, -32, 9, L, 3)}${dot(32, -17, 9, PALE, 3)}${dot(34, 0, 9, L, 3)}`)}`),
    // 14 상록수 언덕을 오르다
    SC([24], [24], 'dawn', [0.65, 0.3], () => `${aura(820, 250, 420, 0.8)}${ridge(380, MID, 0.35)}${box('M-40,640 C240,600 480,440 760,370 C900,340 1080,350 1240,370 V900 H-40Z', TAN, 5)}${hallH(1020, 372, 0.62)}${fir(560, 470, 0.95)}${G(700, 410, pine(0, 0, 0.9))}${fir(850, 376, 0.7)}${box('M180,900 C300,700 520,560 740,470 L770,480 C600,580 420,720 380,900Z', L, 4)}${dh(400, 640, 1.25, { view: 'back', pose: 'walk' })}`),
    // 15 이야기와 그 모델, 그리고 작가
    SC([26], [26], 'late', [0.4, 0.35], () => `${rect(-40, 470, 1280, 430, MID, 6)}${lampO(170, 480, 1.3)}${G(500, 370, `${rect(-190, -230, 380, 330, L, 6)}${line('M-170,-190 H170', 4)}${rect(120, -176, 48, 150, K, 3)}${line(list(7, (i) => `M${96 - i * 38},-170 V-40 `) + list(9, (i) => `M${160 - i * 38},0 V80 `), 4.6, MID)}${rect(-172, -170, 34, 130, PALE, 3)}`, 1, 1, -3)}${G(500, 338, `${fir(-38, 6, 0.42)}${ys(24, 0, 0.42, { view: 'back' })}`)}${G(850, 540, `${line('M-90,30 L80,-30', 15)}${line('M-90,30 L80,-30', 7, TAN)}${cap('M-90,30 L-120,46 L-102,20Z')}`)}${G(1040, 500, `${box('M-34,0 V-46 H34 V0Z', K, 5)}${rect(-22, -62, 44, 16, TAN, 4)}`)}`),
  ];
};
