// 인간 문제 5화. 단계마다 시작하는 본문 줄 번호(두 언어의 줄이 같음). 인천의 부두와 공장. 쓰러짐은 멈춘 기계와 흰 머릿수건으로, 죽음은 덮은 이불과 붉은 댕기로 고요하게. 엉킨 실타래
import joseon from './kit-joseon.js';
export default (k) => {
  const J = joseon(k), { K, L, RED, A, N, G, S, TAN, MID, PALE, line, box, cap, rect, dot, oval, list, dim, doll, bust, cam, alt, sil, aura, shade, gloom, ridge } = J;
  // ── 인물(다섯 편 모두 같은 코드) ──
  // 선비 — 갸름한 얼굴, 붉은 댕기의 땋은 머리, 흰 저고리에 밤색 치마 / 어릴 때 sbK / 공장 sbM 흰 머릿수건·앞치마·검은 저고리 자락 없는 옅은 옷
  const sb0 = { fem: 1, hair: 'braid', tie: RED, c: L, c2: MID, w: 20.5, ch: 26.5, jaw: 0.15 };
  const sb = doll('선비', sb0), sbK = doll('선비', { ...sb0, w: 21.5, ch: 23, leg: 40, tor: 64, bw: 18, al: 29, hs: 1.02 }), sbM = doll('선비', { ...sb0, hat: 'scarf', c: PALE, c2: PALE, apron: 1 });
  // 간난이 — 작은 키, 둥근 얼굴에 짙은 눈썹, 단발머리, 검은 저고리에 옅은 치마 / 공장 gnM / 고향 시절 gnV 땋은 머리
  const gn0 = { fem: 1, hair: 'bob', c: K, c2: TAN, w: 22.5, ch: 23.5, jaw: 0.45, brow2: 1, leg: 54, tor: 86, tie2: L };
  const gn = doll('간난이', gn0), gnM = doll('간난이', { ...gn0, hat: 'scarf', c: PALE, c2: PALE, apron: 1 }), gnV = doll('간난이', { ...gn0, hair: 'braid', tie: TAN });
  // 첫째 — 벌어진 어깨, 더벅머리, 모난 턱에 짙은 눈썹, 기운 누런 저고리 / 부두 chD 이마 수건에 걷은 소매와 조끼
  const ch0 = { hair: 'shag', c: TAN, c2: PALE, w: 23, ch: 28, jaw: 0.95, brow2: 1, bw: 29, patch: 1, foot: PALE };
  const ch = doll('첫째', ch0), chD = doll('첫째', { ...ch0, hat: 'towel', top: 'vest', cv: MID, patch: 0, roll: 1 });
  // 이서방 — 굽은 등, 흰 긴 수염, 이마 수건, 나무 지팡이
  const lee = doll('이서방', { hair: 'crop', hc: PALE, hat: 'towel', beard: 'tash long', bc: L, old: 1, thin: 1, c: PALE, c2: L, w: 21, patch: 1, bw: 23 });
  const staff = `${line('M0,-46 V112', 9)}${line('M0,-46 V112', 4, TAN)}${line('M-16,-46 H14', 10)}`;
  // 덕호 — 불룩한 배, 넓적한 얼굴, 탕건에 뻗친 콧수염, 검은 조끼에 시곗줄, 긴 담뱃대
  const chain = `${line('M-4,-44 Q12,-28 26,-42', 3, L)}${dot(27, -42, 4, TAN, 2)}`;
  const dk = doll('덕호', { top: 'vest', cv: K, c: L, c2: PALE, hat: J.tanggeon, beard: 'jebi', w: 26, ch: 27, jaw: 0.7, fat: 0.8, bw: 28, foot: K, over: chain });
  const pipe = `${line('M-10,6 L84,-34', 6)}${line('M-10,6 L84,-34', 2, TAN)}${line('M80,-32 v-13', 9)}`;
  // 옥점어미 — 쪽머리에 큰 몸집, 검은 저고리
  const om = doll('옥점어미', { fem: 1, hair: 'jjok', c: K, c2: TAN, w: 24.5, ch: 25, jaw: 0.6, fat: 0.6, bw: 25, old: 1, tie2: L, foot: L });
  // 옥점 — 물결 단발, 옅은 양장에 짧은 치마와 구두, 나들이에는 종 모양 모자(집 안에서는 okH)
  const ok = doll('옥점', { fem: 1, top: 'blouse', bottom: 'skirt', hair: 'bob', hat: 'cloche', hatc: TAN, c: L, c2: TAN, foot: K, w: 21, ch: 25, jaw: 0.2, sock: L });
  const okH = ok.with({ hat: '' });
  // 신철 — 큰 키, 동근 안경, 가르마 머리, 검은 대학생 옷과 학생모 / 집 나온 뒤 scD 흰 셔츠 / 풀려난 뒤 scS 양복과 중절모
  const sc0 = { hair: 'part', specs: 1, w: 20.5, ch: 28, jaw: 0.3, leg: 70, tor: 98, bw: 23 };
  const sc = doll('신철', { ...sc0, top: 'uni', bottom: 'slim', c: K, c2: K, foot: K, hat: 'cap' }), scH = doll('신철', { ...sc0, top: 'uni', bottom: 'slim', c: K, c2: K, foot: K }), scD = doll('신철', { ...sc0, top: 'blouse', bottom: 'slim', c: L, c2: MID, foot: K, roll: 1 }), scS = doll('신철', { ...sc0, top: 'suit', bottom: 'slim', c: MID, c2: MID, foot: K, hat: 'fedora', hatc: K });
  // 감독 — 납작모자, 짧은 콧수염, 허리띠 맨 짙은 제복
  const gam = doll('감독', { top: 'uni', bottom: 'slim', c: MID, c2: K, foot: K, hat: 'flat', hatc: K, beard: 'tash', w: 23, ch: 28, jaw: 0.9, bw: 27, over: `${line('M-28,-30 Q0,-24 28,-30', 8)}${dot(4, -28, 4, TAN, 2)}` });
  // 민수 — 이마 수건, 성긴 수염, 기운 흰옷
  const ms = doll('', { hat: 'towel', beard: 'pine', c: L, c2: L, patch: 1, thin: 1, w: 21, ch: 28 });
  // ── 마을 ──
  const field = (y = 460, c = TAN) => J.ground(y, c);
  const mts = (y = 300) => `${ridge(y, MID, 0.35)}${ridge(y + 60, TAN, 0.6, 80)}`;
  const lie = (d, x, y, s, o = {}, f = 1) => G(x, y, `<g transform="rotate(-84)">${d.at({ view: 'q', ...o }).g}</g>`, s, f); // 누운 사람(머리가 왼쪽)
  const quilt = (x, y, s = 1, c = PALE) => G(x, y, `${box('M-150,4 C-166,-40 -130,-74 -70,-70 C0,-84 110,-74 170,-50 C194,-34 190,-6 176,4Z', c, 5)}${line('M-96,-70 C-104,-40 -100,-20 -92,2 M-20,-76 C-30,-46 -24,-20 -18,2 M66,-72 C58,-44 62,-20 66,2', 3, MID)}${rect(-66, -52, 34, 28, TAN, 3)}${rect(20, -40, 32, 28, L, 3)}`, s);
  const flakes = (n = 40, y1 = 620) => list(n, (i) => dot((i * 191 + 40 + alt(0, 40)) % 1210, 10 + ((i * 127 + alt(0, 34)) % y1), 5 + (i % 3) * 1.6, L));
  const tear = (x, y, s = 1, c = L) => G(x, y, `${box('M0,-34 C10,-14 18,-4 18,8 C18,20 9,27 0,27 C-9,27 -18,20 -18,8 C-18,-4 -10,-14 0,-34Z', c, 4)}${line('M-8,8 q1,8 8,10', 3, MID)}`, s);
  const bundle = G(4, 14, `${box('M-30,28 C-40,4 -26,-12 -8,-12 L-14,-26 L0,-18 L14,-26 L8,-12 C26,-12 40,4 30,28Z', TAN, 4)}${line('M-16,8 q6,-10 14,-14', 2.6)}`);
  // ── 인천 ──
  // 톱니 지붕 공장: n 칸, lit 불 켠 창
  const mill = (x, y, s = 1, { n = 5, lit = 0, c = MID } = {}) => G(x, y, `${[60, 150].map((a, i) => `${box(`M${a},-120 L${a + 7},${-330 + i * 40} H${a + 33} L${a + 40},-120Z`, c, 5)}${dim(A(cap(`M${a + 4},${-336 + i * 40} C${a - 40},${-380 + i * 40} ${a + 60},${-400 + i * 40} ${a + 90},${-450 + i * 40} C${a + 150},${-440 + i * 40} ${a + 110},${-370 + i * 40} ${a + 36},${-336 + i * 40}Z`), { r: [-3, 4], o: [a + 20, -330] }), 0.45)}`).join('')}${rect(-n * 50, -130, n * 100, 130, c, 5)}${list(n, (i) => `${box(`M${-n * 50 + i * 100},-130 V-196 L${-n * 50 + i * 100 + 100},-130Z`, TAN, 5)}${rect(-n * 50 + i * 100 + 18, -96, 64, 50, lit ? L : K, 4)}${line(`M${-n * 50 + i * 100 + 50},-96 v50 M${-n * 50 + i * 100 + 18},-71 h64`, 3, lit ? MID : TAN)}`)}`, s);
  // 벽돌 담
  const bwall = (x0, x1, y, h = 200, c = MID) => `${rect(x0, y - h, x1 - x0, h, c, 5)}${line(list(Math.floor(h / 30), (r) => `M${x0},${y - 30 - r * 30} H${x1} ${list(Math.floor((x1 - x0) / 72), (i) => `M${x0 + (r % 2 ? 20 : 56) + i * 72},${y - 30 - r * 30} v30 `)}`), 2.6, TAN)}${rect(x0 - 10, y - h - 14, x1 - x0 + 20, 18, PALE, 4)}`;
  // 실 잣는 기계: 실패가 늘어선 틀. n 실패 수
  const loom = (x, y, s = 1, n = 8) => G(x, y, `${line(`M${-n * 24 - 14},0 V-190 M${n * 24 + 14},0 V-190`, 16)}${rect(-n * 24 - 24, -200, n * 48 + 48, 18, MID, 5)}${list(n, (i) => { const X = -n * 24 + 24 + i * 48; return `${line(`M${X},-150 V-70`, 2.6)}${rect(X - 11, -182, 22, 34, L, 3.4)}${line(`M${X - 10},-172 h20 M${X - 10},-160 h20`, 2, MID)}${A(box(`M${X - 9},-34 L${X - 12},-68 H${X + 12} L${X + 9},-34Z`, L, 3.4), { r: [-4, 4], o: [X, -34] })}`; })}${rect(-n * 24 - 24, -36, n * 48 + 48, 22, MID, 5)}`, s);
  // 증기선, 하역 다리, 시멘트 포대
  const ship = (x, y, s = 1, f = 1) => G(x, y, `${line('M-150,-100 V-300 M190,-90 V-270', 9)}${line('M-150,-290 L-40,-100 M-150,-290 L-260,-100 M190,-260 L290,-96', 3)}${rect(-60, -170, 170, 80, L, 5)}${list(4, (i) => dot(-34 + i * 40, -132, 9, MID, 4))}${box('M0,-170 L6,-268 H52 L58,-170Z', K, 4)}${line('M4,-236 H54', 12, TAN)}${dim(cap('M10,-274 C-30,-310 30,-340 90,-350 C130,-330 90,-290 48,-274Z'), 0.4)}${box('M-300,-104 H330 L276,10 H-250Z', K, 5)}${line('M-290,-80 H314', 5, L)}`, s, f);
  const sackC = (x, y, s = 1, r = 0) => G(x, y, `${rect(-48, -34, 96, 34, PALE, 4.4)}${line('M-40,-34 V0 M40,-34 V0', 3, MID)}${box('M-12,-26 H12 V-8 H-12Z', TAN, 2.6)}`, s, 1, r);
  const onBack = (n = 1) => G(-20, -6, list(n, (i) => sackC(-6 - i * 2, -8 - i * 33, 0.95, -4)));
  const sacksC = (x, y, rows = 3, n = 4, s = 1) => list(rows, (r) => list(n - r, (i) => sackC(x + (i - (n - r - 1) / 2) * 100 * s, y - r * 34 * s, s)));
  const sea2 = (y = 400) => J.seaT(y, TAN);
  const quay = (y = 520) => `${rect(-40, y, 1290, 400, PALE, 5)}${line(`M-40,${y + 18} H1250 ${list(9, (i) => `M${60 + i * 140},${y + 18} v${26} `)}`, 3, MID)}`;
  const leaf = (x, y, s = 1, r = 0) => G(x, y, `${rect(-34, -46, 68, 92, L, 4)}${line('M-22,-30 h44 M-22,-14 h44 M-22,2 h44 M-22,18 h30', 4, MID)}`, s, 1, r);
  // ── 이 편 ──
  const fa = doll('', { top: 'suit', bottom: 'slim', c: K, c2: K, foot: K, hair: 'part', hc: PALE, beard: 'tash goat', bc: MID, old: 1, w: 21.5, ch: 28, bw: 26 });
  const girl = (i) => doll('', { fem: 1, hair: ['braid', 'bob', 'jjok'][i % 3], tie: TAN, hat: 'scarf', c: PALE, c2: PALE, apron: 1, w: 20 + (i % 3), ch: 23 + (i % 2) * 3, leg: 54 + (i % 3) * 4 });
  const pol = doll('', { top: 'uni', bottom: 'slim', c: K, c2: K, foot: K, hat: 'cap', bw: 27 });
  const floorM = (y = 470) => `${rect(-40, -20, 1290, y + 20, TAN, 0)}${line(list(5, (i) => `M${i * 300},-20 V${y} `), 12, MID)}${box(`M-40,${y} H1240 V900 H-40Z`, MID, 5)}`;
  const dockers = (n, x0, dx, y, s, o = {}, f = 1) => list(n, (i) => J.folkM([0, 4, 8, 5, 1, 9][i % 6])(x0 + i * dx, y + (i % 2) * 10, s, { view: 'q', mood: 'glare', brow: 'up', ...o }, f));
  const tangle = (x, y, r, c = RED) => { let d = `M${x - r},${y}`; for (let i = 1; i < 46; i++) { const a = i * 2.13, q = r * (0.12 + 0.88 * Math.abs(Math.sin(i * 1.13))); d += ` Q${(x + Math.cos(a - 0.9) * q * 1.3).toFixed(0)},${(y + Math.sin(a - 0.9) * q * 1.1).toFixed(0)} ${(x + Math.cos(a) * q).toFixed(0)},${(y + Math.sin(a) * q * 0.86).toFixed(0)}`; } return `${line(d, 7, K)}${line(d, 3.4, c)}`; };
  const ribbon = (x, y, s = 1) => G(x, y, `${box('M-6,-4 C40,-34 80,10 130,-16 L134,8 C84,34 44,-6 2,20Z M0,8 C-40,-34 -76,-10 -54,10 C-40,22 -14,16 0,8Z M0,8 C-14,40 -46,52 -52,30 C-46,14 -20,10 0,8Z', RED, 4)}${dot(0, 8, 9, RED, 4)}`, s);
  return [
    // 1 모여드는 부두 사람들, 눈뜬 선비
    S(0, 0, 'dusk', [0.35, 0.35], () => `${sea2(360)}${quay(470)}${dockers(3, 90, 120, 620, 1.15, {})}${chD(470, 640, 1.4, { view: 'q', mood: 'calm', brow: 'up', arm: [44, 10] }, -1)}${scD(330, 700, 1.4, { view: 'back' })}${rect(620, -20, 640, 760, MID, 0)}${bwall(600, 660, 720, 740)}${rect(780, 90, 320, 380, L, 9)}${sbM(940, 560, 1.6, { view: 'q', mood: 'calm', brow: 'up', arm: [40, 26], arm2: [44, 32], hold: leaf(4, -14, 0.55, 8) })}${rect(740, 474, 400, 260, MID, 0)}${line('M770,474 H1110', 10)}`),
    // 2 경찰에 붙잡혀 간 신철
    S(1, 1, 'night', [0.7, 0.3], () => `${J.street(420, { lit: 1, o: 0.4 })}${field(420, MID)}${aura(880, 300, 260, 0.6)}${scD(620, 560, 1.25, { view: 'back', hd: 12, arm: [18, 66], arm2: [-18, 66] })}${sil(K, `${pol(490, 566, 1.25, { view: 'back' })}${pol(750, 566, 1.25, { view: 'back' })}`)}${G(330, 640, `<circle cx="-24" cy="0" r="20" fill="${L}" stroke="${K}" stroke-width="5"/><circle cx="26" cy="4" r="20" fill="${L}" stroke="${K}" stroke-width="5"/>${line('M-4,0 q5,-6 10,2 M-44,-2 l-26,-14 M46,2 l24,-16', 5)}${line('M18,-12 l6,14 l-8,6', 3)}`)}${leaf(960, 640, 0.8, 70)}`),
    // 3 갇힌 신철과 애원하는 아버지
    S(3, 3, 'dusk', [0.6, 0.35], () => `${rect(-40, -20, 1290, 560, MID, 0)}${box('M-40,540 H1240 V900 H-40Z', TAN, 5)}${J.beam(700, 40, 120, 500, -160, 0.4)}${scD(880, 640, 1.6, { pose: 'stool', view: 'side', mood: 'sad', hd: 18, arm: [44, 56], arm2: [36, 60] }, -1)}${rect(840, 560, 130, 16, K, 0)}${J.bars(520, 1220, 20, 660, 8)}${fa(330, 650, 1.6, { view: 'side', mood: 'cry', lean: 10, arm: [74, 0], arm2: [66, 20] })}`),
    // 4 생각을 바꾸겠다는 종이 한 장
    S(4, 4, 'day', [0.4, 0.35], () => `${sea2(380)}${quay(480)}${sacksC(1000, 620, 4, 3, 1)}${chD(400, 650, 1.75, { n: 1, view: 'q', mood: 'wow', brow: 'sad', arm: [44, 30], arm2: [30, 60] })}${J.folkM(4)(690, 648, 1.5, { view: 'q', mood: 'worry', arm: [60, -8], arm2: [30, 60] }, -1)}`),
    // 5 돌아갈 집이 있던 사람
    S(6, 6, 'night', [0.65, 0.35], () => `${rect(560, -20, 680, 560, MID, 5)}${rect(680, 90, 420, 330, L, 9)}${scS(960, 590, 1.35, { view: 'side', mood: 'calm', hd: 8, arm: [40, 20], hold: J.cup ? J.cup(6, 0, 1) : '' }, -1)}${G(780, 420, `${rect(-70, -40, 150, 40, TAN, 4)}`)}${rect(560, 424, 680, 116, MID, 0)}${line('M890,90 V420 M680,250 H1100', 6)}${rect(680, 90, 420, 330, 'none', 9)}${box('M-40,540 H1240 V900 H-40Z', TAN, 5)}${chD(290, 645, 1.6, { n: 1, view: 'q', mood: 'sad', arm: [6, 84], arm2: [22, 84] })}${J.drizzle(60)}`),
    // 6 일손을 놓고 외치는 부두
    S(8, 8, 'day', [0.5, 0.3], () => `${sea2(340)}${ship(330, 420, 0.75)}${quay(450)}${sacksC(170, 600, 3, 3, 0.9)}${dockers(2, 330, 120, 610, 1.2, { mood: 'shout', arm: [16, 80], arm2: [46, -50] })}${dockers(2, 730, 110, 610, 1.2, { mood: 'shout', arm: [16, 80], arm2: [46, -50] })}${chD(585, 670, 1.5, { view: 'q', mood: 'shout', arm: [16, 80], arm2: [48, -52] })}${sil(K, [0, 1, 2].map((i) => pol(1000 + i * 90, 640 + i * 6, 1.4, { view: 'side', arm: [50, 10], arm2: [40, 40], hold: J.clubT(80, 40) }, -1)).join(''))}`),
    // 7 밤에 담을 넘는 간난이
    S(9, 9, 'night', [0.6, 0.3], () => `${J.moonT(930, 90, 38)}${bwall(-20, 1240, 520, 260)}${box('M-40,520 H1240 V900 H-40Z', MID, 5)}${gn(600, 330, 1.35, { n: 1, pose: 'stool', view: 'q', mood: 'talk', brow: 'up', arm: [40, 60], arm2: [-20, 64], hip: [-10, -60], feet: [[10, 10], [24, 8]] }, -1)}${line('M680,246 C720,300 700,400 726,520', 7, PALE)}${sbM(390, 650, 1.6, { n: 1, view: 'q', mood: 'calm', brow: 'up', look: [1, -1], hd: -12, arm: [24, 66], arm2: [52, -44] })}`),
    // 8 기침을 참으며 지키는 기계
    S(12, 12, 'night', [0.45, 0.4], () => `${floorM(480)}${loom(820, 560, 1.4, 11)}${aura(420, 300, 330, 0.8)}${sbM(430, 670, 2, { view: 'q', mood: 'shut', brow: 'sad', flush: 1, hd: 14, arm: [22, -10], arm2: [40, 60] })}`),
    // 9 멈춘 기계, 떨어진 머릿수건
    S(14, 14, 'night', [0.5, 0.5], () => `${floorM(330)}${loom(600, 440, 1.5, 14)}${aura(560, 590, 280, 0.75)}${box('M420,620 C440,560 520,590 560,566 C620,540 700,580 730,616 C700,650 640,626 590,646 C530,660 440,656 420,620Z', L, 5)}${line('M470,612 q40,-20 80,-6 M600,600 q40,-14 80,14 M540,634 q40,-12 80,-6', 3, MID)}${line('M730,410 C700,470 800,520 740,580 C700,620 820,650 900,630', 4, L)}`),
    // 10 병든 여공은 쓸모없다
    S(15, 15, 'dawn', [0.55, 0.35], () => `${mill(1000, 330, 0.6, { n: 4 })}${bwall(-20, 420, 500, 330)}${bwall(700, 1240, 500, 330)}${rect(420, 150, 280, 350, L, 9)}${field(498, PALE)}${gam(560, 540, 1.3, { n: 1, view: 'front', mood: 'glare', mouth: 'open', arm: [64, 6], arm2: [-30, 84] })}${sb(910, 645, 1.5, { view: 'q', mood: 'weary', hd: 16, lean: 10, arm: [16, 24], arm2: [40, 60], hold2: '' })}`),
    // 11 앓는 선비를 데려가는 간난이
    S(16, 16, 'dusk', [0.7, 0.3], () => `${ridge(250, MID, 0.4)}${box('M-40,560 C300,560 700,420 1240,360 V900 H-40Z', TAN, 5)}${J.choga(1040, 400, 0.8, { lit: 1 })}${J.choga(840, 446, 0.6)}${gn(480, 620, 1.35, { view: 'back', arm: [30, 50], arm2: [-34, 40] })}${sb(400, 626, 1.3, { view: 'back', hd: 12, lean: 8 })}${line('M700,540 q60,-24 120,-50 M600,640 q90,-50 180,-90', 4, MID)}`),
    // 12 달려온 첫째
    S(17, 17, 'night', [0.75, 0.4], () => `${J.moonT(170, 100, 30)}${ridge(240, K, 0.5)}${box('M-40,480 C400,460 800,500 1240,470 V900 H-40Z', MID, 5)}${aura(960, 420, 260, 0.6)}${J.choga(950, 540, 1.35, { lit: 1, open: 1 })}${chD(390, 640, 1.55, { pose: 'run', view: 'side', mood: 'worry' })}`),
    // 13 붉은 댕기
    S(18, 18, 'night', [0.5, 0.45], () => `${J.room('', { night: 1, y: 440 })}${J.hojong(150, 580, 1.15)}${rect(300, 566, 130, 34, L, 4)}${quilt(620, 620, 1.75, L)}${ribbon(400, 610, 0.8)}${chD(790, 706, 1.6, { n: 1, pose: 'kneel', view: 'q', mood: 'sad', hd: 24, arm: [34, 66], arm2: [40, 66] }, -1)}${gn(1040, 650, 1.55, { n: 1, pose: 'hug', view: 'q', mood: 'cry', mouth: 'sad', tear: 1, hd: 10 }, -1)}`),
    // 14 차례로 떠오르는 사람들
    S(21, 21, 'night', [0.5, 0.35], () => `${gloom(0.45, MID)}${box('M-40,90 C300,20 900,20 1240,90 V400 C900,470 300,470 -40,400Z', PALE, 0)}${dim(`${ms(130, 390, 0.95, { view: 'q', mood: 'sad' })}${lee(290, 396, 0.95, { view: 'q', mood: 'calm', arm: [40, 44], hold: staff })}${J.folkM(4)(460, 400, 0.95, { view: 'q', mood: 'sad', back: J.jigeB('') })}${J.folkF(3)(600, 402, 0.95, { view: 'q', mood: 'sad' })}${girl(0)(760, 402, 0.95, { view: 'q', mood: 'weary' })}${girl(1)(900, 398, 0.95, { view: 'q', mood: 'weary' })}${sb(1050, 394, 1, { view: 'q', mood: 'faint' })}`, 0.8)}${J.haze(400, 0.5, 4)}${sil(K, bust(chD, 600, 640, 2, { view: 'back' }))}`),
    // 15 우리를 짓누르는 거대한 덩어리
    S(22, 22, 'night', [0.5, 0.75], () => `${cap('M-40,-20 H1240 V310 C1100,350 1000,330 900,352 C780,372 700,384 600,386 C480,384 420,372 300,354 C180,334 100,340 -40,312Z')}${dim(`${J.giwa(300, 330, 0.9, { w: 200, c: MID, roofC: TAN })}${mill(840, 320, 0.62, { n: 5 })}`, 0.5)}${field(610)}${chD(600, 690, 1.05, { n: 1, view: 'front', mood: 'shout', brow: 'mad', arm: [40, -52], arm2: [-40, -52] })}`),
    // 16 아직 풀지 못한 엉킨 실
    S(24, 24, 'dusk', [0.5, 0.45], () => `${tangle(620, 290, 190)}${line('M440,330 C300,420 220,360 60,470', 9)}${line('M440,330 C300,420 220,360 60,470', 5, RED)}${line('M800,330 C900,420 1040,360 1180,470', 9)}${line('M800,330 C900,420 1040,360 1180,470', 5, RED)}${sil(K, [0, 1, 4].map((q, i) => (q % 2 ? J.folkF(q) : J.folkM(q))(110 + i * 90, 640, 0.8, { view: 'side', arm: [40, -46] })).join(''))}${sil(K, [3, 8, 5].map((q, i) => (q % 2 ? J.folkF(q) : J.folkM(q))(900 + i * 100, 640, 0.8, { view: 'side', arm: [40, -46] }, -1)).join(''))}${field(642)}`),
    // 17 돌아갈 데 없는 우리가 일어서야 한다
    S(25, 25, 'dawn', [0.5, 0.35], () => `${sea2(400)}${box('M-40,540 C300,510 900,510 1240,540 V900 H-40Z', PALE, 5)}${sil(MID, dockers(3, 120, 130, 610, 1.1, { view: 'q' }) + [0, 1, 2].map((i) => girl(i)(860 + i * 120, 612, 1.1, { view: 'q' }, -1)).join(''))}${chD(600, 690, 2, { n: 1, view: 'q', mood: 'calm', brow: 'mad', arm: [16, 84], arm2: [50, -36] })}`),
    // 18 강경애의 원고와 등잔
    S(27, 27, 'night', [0.4, 0.45], () => `${J.room(`${J.pane(760, 60, 280, 300, { lit: 1 })}`, { night: 1, y: 500, c: MID })}${rect(100, 500, 1000, 26, MID, 6)}${J.hojong(290, 500, 1.6)}${J.books(930, 500, 6, 1.4)}${G(560, 496, `${box('M-150,0 L-130,-24 H130 L150,0Z', L, 5)}${line('M-110,-10 h90 M-104,-17 h84 M20,-10 h90 M20,-17 h84', 3, MID)}`)}${G(720, 470, line('M0,20 L70,-70', 9) + line('M0,20 L70,-70', 4, TAN))}${G(1040, 640, tangle(0, -20, 44))}`),
  ];
};
