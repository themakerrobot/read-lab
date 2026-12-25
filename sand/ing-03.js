// 인간 문제 3화. 단계마다 시작하는 본문 줄 번호(두 언어의 줄이 같음). 용연을 떠나 서울과 인천으로. 몹쓸 짓은 꺼진 등잔과 닫힌 문, 흩어진 신으로만. 부두와 높은 공장 담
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
  // 신철의 아버지 — 희끗한 가르마 머리, 염소수염, 검은 두루마기
  const fa = doll('', { top: 'suit', bottom: 'slim', c: K, c2: K, foot: K, hair: 'part', hc: PALE, beard: 'tash goat', bc: MID, old: 1, w: 21.5, ch: 28, bw: 26 });
  const shoeK = (x, y, r = 0, s = 1) => G(x, y, `${box('M-34,0 C-40,-16 -24,-24 -8,-18 C8,-14 26,-22 40,-14 C46,-4 40,4 30,4 H-26Z', L, 4)}${oval(-14, -12, 17, 5, MID, 3)}`, s, 1, r);
  const caseB = `${line('M-12,6 q12,-14 24,0', 5)}${rect(-34, 6, 68, 46, TAN, 4)}${line('M-18,6 v46 M18,6 v46', 3, MID)}`;
  const gull = (x, y, s = 1) => J.bird(x, y, s);
  return [
    // 1 고된 나날, 지켜지지 않은 말
    S(0, 0, 'day', [0.6, 0.3], () => `${mts(240)}${field(400)}${box('M-40,520 C300,480 800,560 1240,500 V640 C800,690 300,620 -40,650Z', L, 5)}${line('M120,560 q30,-10 60,0 M420,590 q30,-10 60,0 M900,560 q30,-10 60,0', 4, MID)}${box('M860,410 C900,370 990,340 1080,284 H1096 C1040,350 960,370 950,410Z', L, 3)}${sb(560, 560, 1.35, { view: 'side', pose: 'squat', mood: 'calm', eyes: 'low', hd: 16, arm: [56, 56], arm2: [60, 46], hold: line('M-6,20 L18,-46', 13, TAN) })}${G(320, 556, box('M-90,0 C-110,-50 -60,-60 -50,-90 C-20,-130 40,-120 50,-84 C90,-70 110,-30 90,0Z', L, 5) + line('M-60,-20 q40,-30 80,-10 M-30,-70 q30,-16 60,0 M10,-30 q30,-10 56,4', 3, MID))}`),
    // 2 꺼진 등잔, 닫힌 문
    S(2, 2, 'night', [0.3, 0.3], () => `${J.room('', { night: 1, y: 480, c: MID })}${rect(420, 70, 360, 420, MID, 9)}${line('M600,70 V490 M510,70 V490 M690,70 V490 M420,170 H780 M420,280 H780 M420,390 H780', 6, K)}${gloom(0.35)}${shoeK(560, 590, 0, 1.2)}${shoeK(700, 640, 154, 1.2)}${J.hojong(990, 610, 1.3, 0)}${line('M990,520 q-16,-26 4,-50 q16,-26 0,-54', 5, PALE)}`),
    // 3 도리어 선비를 탓하는 옥점어미
    S(3, 3, 'day', [0.45, 0.35], () => `${J.giwa(700, 470, 1.35, { w: 260, n: 4 })}${field(480)}${om(430, 645, 1.75, { n: 1, view: 'q', mood: 'shout', arm: [72, 4], arm2: [26, 70] })}${sb(820, 650, 1.55, { pose: 'kneel', view: 'q', mood: 'cry', hd: 26, arm: [24, 40], arm2: [28, 46] }, -1)}`),
    // 4 손가락질받은 것은 선비였다
    S(5, 5, 'dusk', [0.5, 0.4], () => `${J.point(330, 180, 0.95, K, 1, 14)}${J.point(300, 420, 0.95, MID, 1, -6)}${J.point(900, 200, 0.95, K, -1, -14)}${J.point(930, 440, 0.95, MID, -1, 6)}${field(560)}${sb(610, 640, 1.7, { n: 1, pose: 'hug', view: 'q', mood: 'cry', tear: 1, hd: 12 })}`),
    // 5 한밤에 나선 길
    S(7, 7, 'night', [0.75, 0.3], () => `${J.moonT(930, 120, 40)}${ridge(270, K, 0.5)}${J.wallK(-20, 560, 480, 170)}${J.gateK(330, 490, 1.35, { open: 1, c: K })}${field(485, MID)}${sb(720, 640, 1.55, { pose: 'walk', view: 'side', mood: 'worry', arm: [44, 50], hold: bundle })}`),
    // 6 원소에 비친 옛사람들의 눈물
    S(9, 9, 'night', [0.5, 0.35], () => `${J.moonT(820, 100, 40)}${ridge(220, K, 0.5)}${field(320, MID)}${J.pond(620, 530, 540, 150, { c: TAN })}${dim(sil(L, [0, 1, 4, 3].map((q, i) => (q % 2 ? J.folkF(q) : J.folkM(q))(430 + i * 130, 610, 0.62, { view: 'front', hd: 8 })).join('')), 0.62)}${[[380, 480], [660, 420], [900, 560]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="50" ry="10" fill="none" stroke="${L}" stroke-width="4"/>`).join('')}${sb(190, 640, 1.4, { view: 'back', hd: 6, arm: [40, 60], hold: bundle })}`),
    // 7 몰라보게 달라진 간난이
    S(10, 10, 'day', [0.5, 0.35], () => `${J.street(430)}${field(430, PALE)}${bust(gn, 370, 380, 2.8, { n: 1, view: 'q', mood: 'talk', arm: [66, 16], arm2: [30, 80] })}${bust(sb, 850, 400, 2.6, { n: 1, view: 'q', mood: 'faint', arm: [52, 22], arm2: [40, 60] }, -1)}`),
    // 8 인천으로 가자, 방직 공장
    S(13, 13, 'day', [0.6, 0.3], () => `${J.seaT(330, PALE)}${mill(820, 420, 0.95, { n: 6 })}${bwall(480, 1240, 430, 60)}${box('M-40,520 C260,470 700,600 1240,560 V900 H-40Z', TAN, 5)}${gn(330, 645, 1.6, { n: 1, view: 'q', mood: 'smile', arm: [66, -26], arm2: [20, 70] })}${sb(150, 650, 1.55, { view: 'q', mood: 'calm', arm: [30, 50], hold: bundle })}`),
    // 9 용연을 떠나는 첫째
    S(15, 15, 'dusk', [0.65, 0.3], () => `${mts(260)}${field(440)}${J.choga(290, 500, 1.2)}${line('M160,470 L420,380 M160,380 L420,470', 9, MID)}${J.wattle(480, 700, 510, 80)}${ch(820, 645, 1.65, { n: 1, view: 'q', mood: 'sad', look: [1, -0.3], arm: [40, 40], back: G(-6, 24, box('M-34,34 C-46,-4 -30,-34 0,-34 C24,-34 34,-8 26,34Z', PALE, 4)) }, -1)}`),
    // 10 인천 부두의 막일꾼
    S(17, 17, 'day', [0.5, 0.3], () => `${sea2(380)}${ship(780, 480, 1.15)}${quay(530)}${line('M520,410 L330,560', 22)}${line('M520,410 L330,560', 12, TAN)}${J.folkM(1)(440, 474, 0.72, { view: 'side', lean: 16, arm: [20, -30], hold: '', back: onBack(1) }, -1)}${chD(250, 650, 1.55, { pose: 'walk', view: 'side', mood: 'weary', lean: 20, arm: [36, 34], arm2: [30, 60], back: onBack(2) }, -1)}${sacksC(980, 640, 3, 4, 0.95)}${gull(140, 130, 1.2)}${gull(250, 90, 1)}`),
    // 11 땅과 돈을 보고 혼인하지 않겠습니다
    S(18, 18, 'day', [0.45, 0.4], () => `${J.room(`${J.shelf ? J.shelf(60, 70, 260, 330) : ''}${J.pane(860, 70, 240, 280, { lit: 1 })}`, { y: 500 })}${fa(370, 645, 1.65, { view: 'side', mood: 'shout', arm: [66, -4], arm2: [30, 70] })}${scH(800, 650, 1.65, { n: 1, view: 'side', mood: 'calm', brow: 'mad', arm: [16, 80], arm2: [4, 82] }, -1)}`),
    // 12 이제 몸으로 겪어 보겠다
    S(20, 20, 'dawn', [0.6, 0.3], () => `${sea2(420)}${ship(960, 450, 0.6)}${box('M-40,500 C300,470 800,560 1240,540 V900 H-40Z', PALE, 5)}${scD(400, 645, 1.7, { n: 1, view: 'q', pose: 'walk', mood: 'calm', brow: 'up', arm: [24, 78], arm2: [-14, 82], hold: caseB })}${gull(720, 160, 1.3)}${gull(850, 110, 1)}`),
    // 13 나란히 시멘트 포대를 진 두 사람
    S(23, 23, 'day', [0.5, 0.35], () => `${sea2(360)}${quay(500)}${sacksC(1060, 640, 5, 3, 0.95)}${chD(360, 650, 1.75, { n: 1, view: 'q', mood: 'smile', brow: 'up', arm: [30, 30], arm2: [34, 60], lean: 8, back: onBack(3) })}${scD(740, 652, 1.65, { n: 1, view: 'q', mood: 'smile', brow: 'sad', arm: [30, 30], arm2: [34, 60], lean: 16, back: onBack(1) })}${[[640, 380], [900, 420]].map(([x, y]) => line(`M${x},${y} q-6,14 0,18`, 4, PALE)).join('')}`),
    // 14 높은 담 안으로
    S(26, 26, 'dawn', [0.5, 0.35], () => `${mill(600, 330, 0.9, { n: 7 })}${bwall(-20, 480, 540, 300)}${bwall(720, 1240, 540, 300)}${rect(480, 200, 240, 340, L, 9)}${box('M480,200 L430,220 V580 L480,540Z M720,200 L770,220 V580 L720,540Z', K, 5)}${field(538, PALE)}${gn(560, 650, 1.05, { view: 'back', arm: [36, 60] })}${sb(660, 650, 1.1, { view: 'back', arm2: [-38, 60], hold2: bundle })}`),
    // 15 같은 도시, 서로 모르는 두 사람
    S(27, 27, 'night', [0.3, 0.4], () => `${sea2(420)}${J.moonT(170, 110, 34)}${quay(540)}${chD(290, 645, 1.55, { pose: 'stool', view: 'side', mood: 'weary', arm: [40, 60] })}${sacksC(262, 640, 2, 1, 0.9)}${rect(610, -20, 640, 740, MID, 0)}${rect(820, 120, 240, 280, L, 9)}${dim(sbM(940, 470, 1.2, { view: 'side', mood: 'calm' }, 1), 1)}${rect(780, 404, 330, 330, MID, 0)}${line('M880,120 V400 M940,120 V400 M1000,120 V400', 8)}${rect(820, 120, 240, 280, 'none', 9)}${bwall(560, 640, 720, 740)}`),
    // 16 공장으로 몰려드는 사람들
    S(28, 28, 'dusk', [0.5, 0.3], () => `${mill(330, 330, 0.75, { n: 5, lit: 1 })}${mill(880, 330, 0.85, { n: 5, lit: 1 })}${field(328, PALE)}${box('M-40,720 C200,560 420,420 540,330 H640 C760,420 1000,560 1240,720Z', TAN, 4)}${sil(K, list(17, (i) => { const r = Math.floor(i / 4), t = r / 4, y = 690 - t * 300, s = 0.95 - t * 0.62, w = 230 - t * 160; return (i % 2 ? J.folkF(i) : J.folkM(i))(600 + ((i % 4) - 1.5) * w * 1.05, y, s, { view: 'back', arm: i % 2 ? [36, 66] : undefined, hold: i % 2 ? bundle : '' }); }))}`),
  ];
};
