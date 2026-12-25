// 인간 문제 2화. 단계마다 시작하는 본문 줄 번호(두 언어의 줄이 같음). 여름 용연. 부엌 문턱과 대청마루, 한 마을의 두 세상. 간난이의 일은 뒷모습과 닫힌 문으로만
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
  const para = `${line('M0,30 V-120', 6)}${box('M-84,-104 Q-70,-176 0,-182 Q70,-176 84,-104 Q56,-118 42,-104 Q22,-118 0,-104 Q-22,-118 -42,-104 Q-56,-118 -84,-104Z', L, 4)}${line('M0,-182 L-42,-106 M0,-182 L42,-106 M0,-182 V-106', 2.6, MID)}`;
  const caseB = `${line('M-12,6 q12,-14 24,0', 5)}${rect(-34, 6, 68, 46, TAN, 4)}${line('M-18,6 v46 M18,6 v46', 3, MID)}`;
  const kitch = (x, y, w, h, g = '') => `${rect(x, y, w, h, K, 9)}${g}${rect(x, y, w, h, 'none', 9)}`;
  const crop = (x, y, s = 1) => G(x, y, line('M0,0 C-4,-30 4,-50 0,-76 M0,-30 q-22,-6 -30,-26 M0,-44 q22,-6 30,-28 M0,-62 q-12,-6 -16,-20', 5), s);
  const stake = (x, y, s = 1) => G(x, y, `${line('M0,20 V-150', 15)}${line('M0,18 V-148', 7, PALE)}${rect(-46, -170, 92, 66, L, 5)}${line('M-28,-152 h56 M-28,-138 h56 M-28,-124 h36', 4, MID)}${rect(14, -126, 14, 14, RED, 2)}`, s);
  const torch = `${line('M0,34 V-40', 9)}${A(box('M-10,-40 C-26,-62 -8,-76 -6,-104 C10,-86 14,-78 18,-84 C26,-60 20,-48 10,-40Z', RED, 3), { s: [1, 0.88], o: [0, -40] })}`;
  const train = (x, y, s = 1) => G(x, y, `${rect(-420, -96, 170, 80, MID, 5)}${rect(-236, -96, 170, 80, MID, 5)}${list(6, (i) => rect(-400 + (i % 3) * 50 + (i > 2 ? 184 : 0), -80, 34, 30, L, 3.4))}${box('M-50,-16 V-120 H10 V-84 H130 Q144,-50 130,-16Z', K, 4)}${rect(-38, -106, 34, 30, L, 3)}${rect(92, -122, 20, 40, K, 3)}${dim(cap('M96,-128 C40,-170 120,-190 20,-206 C-60,-236 -160,-200 -240,-216 C-120,-160 30,-160 112,-126Z'), 0.45)}${[-390, -290, -206, -100, -24, 40, 100].map((a) => dot(a, -8, 15, MID, 5)).join('')}`, s);
  return [
    // 1 지주 집에 들어가 사는 선비
    S(0, 0, 'day', [0.6, 0.3], () => `${mts(230)}${J.giwa(690, 500, 1.5, { w: 270, n: 5 })}${J.jars(170, 560, 1)}${field(520)}${sb(330, 640, 1.25, { view: 'side', pose: 'stoop', mood: 'calm', hd: 6, arm: [44, 60], arm2: [56, 40], hold: `${line('M-10,-40 L26,40', 7)}${box('M18,30 L62,74 L8,80Z', TAN, 4)}` })}`),
    // 2 방학을 맞아 온 옥점과 신철
    S(1, 1, 'day', [0.5, 0.3], () => `${mts(270)}${J.paddy(400)}${box('M-40,560 C300,520 800,520 1240,560 V900 H-40Z', TAN, 5)}${J.willow(1100, 550, 1.05)}${ok(470, 640, 1.5, { pose: 'walk', view: 'q', mood: 'smile', arm: [30, -10], arm2: [-20, 74], hold: para })}${sc(730, 645, 1.5, { pose: 'walk', view: 'q', mood: 'calm', arm: [20, 80], arm2: [-14, 82], hold: caseB })}${[[130, 470], [220, 500], [310, 462]].map(([x, y]) => J.sprout ? line(`M${x},${y} l-6,-26 M${x},${y} v-30 M${x},${y} l7,-25`, 4) : '').join('')}`),
    // 3 이 마을 땅이 거의 다 우리 아버지 거예요
    S(4, 4, 'day', [0.5, 0.35], () => `${J.maru(`${mts(190)}${J.paddy(330)}${J.choga(330, 350, 0.4)}${J.choga(560, 344, 0.36)}${J.choga(890, 352, 0.4)}${sil(K, [250, 960, 1040].map((x, i) => J.folkM(i)(x, 440 + i * 10, 0.4, { view: 'side', pose: 'stoop' })).join(''))}`, { y: 560 })}${okH(420, 690, 1.65, { n: 1, view: 'q', mood: 'laugh', arm: [72, -18], arm2: [10, 74] })}${scH(740, 692, 1.7, { n: 1, view: 'back' }, -1)}`),
    // 4 부엌에서 일하는 선비에게 머무는 눈길
    S(6, 6, 'day', [0.65, 0.4], () => `${J.room('', { c: PALE, y: 520 })}${kitch(800, 110, 300, 420, `${dim(aura(950, 380, 220, 0.6), 1)}${sb(950, 524, 1.2, { view: 'side', mood: 'calm', eyes: 'low', hd: 10, arm: [44, 30], arm2: [40, 40], hold: J.bowl(4, 10, 0.9) }, -1)}`)}${scH(480, 646, 1.6, { n: 1, view: 'side', mood: 'calm', brow: 'soft', arm: [40, 50] })}${okH(230, 646, 1.5, { n: 1, view: 'q', mood: 'glare', arm: [34, 20], arm2: [30, 34], look: [1, 0] })}`),
    // 5 부엌에나 들어가 있어!
    S([9, 11], [9, 11], 'day', [0.45, 0.35], () => `${J.jars(1120, 470, 0.9)}${field(480)}${bust(okH, 400, 330, 2.9, { n: 1, view: 'side', mood: 'shout', arm: [70, -10], arm2: [20, 80] })}${bust(sb, 900, 500, 2.3, { n: 1, view: 'q', mood: 'worry', hd: 10, arm: [30, 40], arm2: [34, 46] }, -1)}`, () => `${J.room('', { c: PALE, y: 540 })}${kitch(430, 60, 340, 490, aura(600, 420, 260, 0.35))}${sb(600, 590, 1.6, { n: 1, view: 'q', mood: 'sad', hd: 18, arm: [26, 60], arm2: [22, 64] })}${sil(MID, okH(1040, 640, 1.6, { view: 'side', pose: 'walk' }))}`),
    // 6 첫째가 부치던 밭을 떼어 간 덕호
    S(13, 13, 'day', [0.5, 0.35], () => `${mts(220)}${J.furrows(400)}${[[170, 470], [320, 450], [1010, 460], [1120, 500]].map(([x, y]) => crop(x, y, 0.8)).join('')}${stake(610, 560, 1.15)}${ch(330, 645, 1.6, { n: 1, view: 'q', mood: 'shout', brow: 'sad', arm: [60, 20], arm2: [40, 50] })}${dk(900, 645, 1.6, { n: 1, view: 'q', mood: 'glare', arm: [46, 30], hold: pipe, look: [1, -0.4] }, -1)}`),
    // 7 하소연할 곳 없는 닫힌 문
    S(16, 16, 'dusk', [0.5, 0.3], () => `${J.wallK(-20, 1240, 470, 210)}${J.gateK(600, 480, 1.75, { c: MID })}${field(475)}${ch(600, 660, 1.0, { view: 'back', hd: 14 })}${dim(cap('M560,662 L640,662 L860,760 H700Z'), 0.35)}`),
    // 8 나가서 돌아오지 않은 이서방
    S(17, 17, 'night', [0.7, 0.3], () => `${J.moonT(900, 110, 34)}${ridge(260, K, 0.5)}${box('M-40,420 C400,380 800,430 1240,390 V900 H-40Z', MID, 5)}${J.choga(210, 560, 1.15, { lit: 1, open: 1 })}${box('M330,620 C520,560 640,470 860,410 H890 C740,500 640,600 520,700 H330Z', TAN, 4)}${G(846, 392, staff, 0.62)}${lee(800, 460, 0.62, { view: 'back', hd: 8, lean: 4 })}${J.bowl(400, 640, 0.8)}`),
    // 9 이서방! 어디 계시오!
    S(18, 18, 'night', [0.4, 0.45], () => `${ridge(230, K, 0.55)}${box('M-40,520 C300,440 700,560 1240,470 V900 H-40Z', MID, 5)}${J.tree(1040, 500, 1.3, 'bare')}${J.tree(150, 500, 1.1, 'bare')}${aura(640, 210, 330, 0.9)}${ch(540, 640, 1.65, { n: 1, pose: 'walk', view: 'q', mood: 'shout', brow: 'sad', arm: [56, -30], arm2: [-30, 60], hold: torch })}${J.weeds(600, 16, 1.1)}`),
    // 10 쫓겨난 간난이
    S(20, 20, 'dawn', [0.7, 0.3], () => `${mts(260)}${J.wallK(-20, 430, 480, 180)}${J.gateK(280, 490, 1.35, { c: MID })}${field(485)}${box('M420,720 C560,620 760,540 1240,470 V500 C900,560 760,640 700,720Z', PALE, 4)}${gnV(800, 610, 1.2, { view: 'back', hd: 14, arm: [40, 60], hold: bundle })}`),
    // 11 간난아, 너는 어디서 무얼 하고 있니
    S(22, 22, 'night', [0.35, 0.35], () => `${J.maru(`${J.moonT(330, 160, 46)}${ridge(330, K, 0.5)}${dim(rect(-40, 420, 1290, 200, MID, 0), 1)}`, { y: 540 })}${sb(790, 650, 1.75, { n: 1, pose: 'hug', view: 'q', mood: 'sad', look: [1, -1], hd: -6 }, -1)}${G(560, 620, `${box('M-6,-4 C40,-34 80,10 130,-16 L134,8 C84,34 44,-6 2,20Z M0,8 C-40,-34 -76,-10 -54,10 C-40,22 -14,16 0,8Z M0,8 C-14,40 -46,52 -52,30 C-46,14 -20,10 0,8Z', TAN, 4)}${dot(0, 8, 9, TAN, 4)}`, 0.8)}`),
    // 12 같은 마을, 다른 세상
    S(23, 23, 'dusk', [0.5, 0.4], () => `${rect(-40, -20, 640, 520, PALE, 0)}${rect(600, -20, 640, 520, MID, 0)}${J.giwa(280, 330, 0.95, { w: 220, n: 3, lit: 1 })}${J.sacks(130, 440, 2, 2, 0.8)}${J.feast(420, 450, 0.9)}${J.choga(900, 340, 0.95, { lit: 0 })}${J.soban(900, 450, 0.8, J.bowl(0, -56, 1))}${line('M600,-20 V470', 8)}${box('M-40,470 H1240 V900 H-40Z', TAN, 6)}${scH(600, 700, 1.6, { n: 1, view: 'front', mood: 'worry', arm: [30, 82], arm2: [-30, 82] })}`),
    // 13 오가는 혼담
    S(25, 25, 'day', [0.5, 0.4], () => `${J.room(`${J.screen(300, 480, 1.35, 6)}${J.pane(840, 70, 260, 280, { lit: 1 })}`, { y: 480 })}${dk(330, 650, 1.6, { pose: 'sit', view: 'q', mood: 'laugh', arm: [56, 20], arm2: [34, 60] })}${okH(560, 650, 1.45, { pose: 'kneel', view: 'q', mood: 'smile', eyes: 'low', arm: [30, 50] })}${J.wine(760, 660, 1.1)}${scH(980, 652, 1.6, { pose: 'sit', view: 'q', mood: 'worry', look: [1, -0.4], hd: 6 })}`),
    // 14 말 한마디 건네지 못하고
    S(27, 27, 'dusk', [0.25, 0.3], () => `${mts(260)}${field(430)}${box('M300,720 C340,620 240,520 170,432 H210 C320,520 480,600 520,720Z', PALE, 4)}${sc(270, 540, 0.95, { view: 'back', arm: [38, 80], hold: caseB })}${J.well ? J.well(960, 630, 1.1) : ''}${sb(800, 640, 1.5, { view: 'side', mood: 'sad', arm: [30, 40], arm2: [36, 44] }, -1)}`),
    // 15 고향을 떠나는 농민들
    S(28, 28, 'dusk', [0.7, 0.35], () => `${ridge(260, MID, 0.45)}${box('M-40,400 H1240 V900 H-40Z', TAN, 5)}${line(`M-40,412 H1240 ${list(26, (i) => `M${i * 48},404 v18 `)}`, 5)}${train(760, 402, 1.15)}${sil(K, [0, 1, 4, 3, 8, 5].map((q, i) => (q % 2 ? J.folkF(q) : J.folkM(q))(110 + i * 150, 640 - i * 14, 1.05 - i * 0.05, { view: 'back', pose: 'walk', arm: [34, 66], hold: i % 2 ? bundle : '', back: i % 2 ? '' : G(0, 30, box('M-34,30 C-44,-10 -30,-34 0,-34 C30,-34 44,-10 34,30Z', K, 3)) })).join(''))}`),
  ];
};
