// 인간 문제 1화. 단계마다 시작하는 본문 줄 번호(두 언어의 줄이 같음). 1920~30년대 황해도 용연. 못 원소의 물과 눈물, 지주 집 기와지붕과 낮은 초가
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
  const vill = (y, s = 1) => `${J.choga(180, y, 0.5 * s)}${J.choga(400, y + 26, 0.56 * s)}${J.choga(1040, y + 14, 0.52 * s)}${J.giwa(720, y - 6, 0.62 * s, { w: 230, n: 4 })}`;
  const poor = (i) => [J.folkM(i), J.folkF(i)][i % 2];
  const empty = J.bowl(4, 14, 0.7);
  const kidB = (i) => doll('', { kid: 1, hair: ['shag', 'braid', 'crop'][i % 3], c: [PALE, L, TAN][i % 3], c2: [L, MID, PALE][i % 3], bottom: i % 3 === 1 ? 'chima' : 'baji', patch: 1, thin: 1 });
  const hearth = (x, y, s = 1) => G(x, y, `${box('M-190,0 V-120 H190 V0Z', TAN, 5)}${box('M-50,0 V-52 Q0,-92 50,-52 V0Z', K, 4)}${aura(0, -20, 170, 0.8)}${A(box('M-26,0 C-40,-24 -14,-34 -12,-62 C6,-48 2,-34 14,-44 C36,-26 30,-8 22,0Z', RED, 3), { s: [1, 0.88], o: [0, 0] })}${[-104, 104].map((a) => `${box(`M${a - 66},-120 Q${a},-98 ${a + 66},-120 L${a + 56},-134 Q${a},-166 ${a - 56},-134Z`, K, 4)}${dot(a, -160, 7, K)}`).join('')}`, s);
  return [
    // 1 마을 위쪽의 못 원소
    S(0, 0, 'dawn', [0.5, 0.3], () => `${mts(210)}${field(330, PALE)}${vill(400, 0.8)}${box('M-40,470 C260,430 900,430 1240,474 V900 H-40Z', TAN, 5)}${J.pond(600, 570, 470, 74, { c: L })}${J.reed(90, 260, 700, 7)}${J.reed(950, 1130, 690, 8)}${J.willow(1110, 520, 0.9)}`),
    // 2 옛날의 인색한 부자와 빈 그릇
    S(2, 2, 'day', [0.6, 0.3], () => `${mts(230)}${J.giwa(840, 380, 0.95, { w: 270 })}${J.wallK(420, 1240, 520, 130)}${J.gateK(760, 530, 1.15)}${field(520)}${[0, 1, 4, 3].map((q, i) => poor(q)(130 + i * 125, 640 + (i % 2) * 8, 1.3, { view: 'back', hd: 8 })).join('')}${[[300, 660], [560, 664]].map(([x, y]) => J.bowl(x, y, 0.9)).join('')}`),
    // 3 고발당해 쫓겨나는 사람들
    S(3, 3, 'dusk', [0.75, 0.3], () => `${mts(260)}${box('M-40,470 C300,520 700,430 1240,480 V900 H-40Z', MID, 5)}${sil(K, [1, 4, 3, 0, 5].map((q, i) => poor(q)(330 + i * 150, 492 - i * 6, 0.95, { pose: 'walk', view: 'side', hd: 16, hold: i % 2 ? bundle : '' })).join(''))}${J.giwa(130, 440, 0.55, { w: 200 })}${J.weeds(600, 14, 1)}`),
    // 4 하룻밤 새 못이 된 기와집
    S(4, 4, 'night', [0.5, 0.35], () => `${J.moonT(940, 110, 40)}${ridge(230, K, 0.5)}${box('M-40,300 H1240 V900 H-40Z', MID, 5)}${dim(J.giwa(600, 655, 1.7, { w: 230, roofC: TAN, c: PALE }), 0.75)}${dim(rect(-40, 440, 1290, 460, MID, 0), 0.45).replace(/stroke="[^"]*" /g, '')}${list(9, (i) => line(`M${120 + ((i * 263) % 900)},${350 + i * 32} q30,-12 60,0 t60,0`, 5, PALE))}${tear(330, 130, 1.4)}${tear(500, 200, 1.1)}${tear(690, 120, 1.25)}${[330, 500, 690].map((x) => `<ellipse cx="${x}" cy="322" rx="54" ry="10" fill="none" stroke="${L}" stroke-width="4"/>`).join('')}`),
    // 5 지금의 부자, 지주 정덕호
    S([5], [5], 'day', [0.5, 0.35], () => `${mts(220)}${J.hallE(640, 500, 1.15).replaceAll(RED, MID)}${field(520)}${dk(640, 436, 1.25, { pose: 'sit', view: 'q', mood: 'smile', brow: 'up', arm: [44, 40], hold: pipe })}${J.sacks(180, 620, 4, 3, 0.85)}${J.sacks(1070, 620, 4, 3, 0.85)}`),
    // 6 소작료와 빚 문서
    S(6, 6, 'day', [0.4, 0.4], () => `${field(470, PALE)}${J.paper(780, 70, 330, 300, { n: 7, seal: 1, r: 4 })}${J.sacks(300, 480, 4, 4, 0.9)}${rect(-40, 520, 1290, 300, MID, 6)}${list(3, (i) => J.bill(640, 500 - i * 16, 1.1, i * 3 - 3))}${sil(K, [0, 4, 8].map((q, i) => J.folkM(q)(150 + i * 170, 706, 1.05, { view: 'back', back: J.jigeB(J.sack(0, -56, 0.8)) })).join(''))}`),
    // 7 정직한 농사꾼 김민수와 어린 선비
    S(8, 8, 'day', [0.45, 0.35], () => `${mts(250)}${J.wallK(560, 1240, 470, 130)}${J.giwa(960, 440, 0.8, { w: 230 })}${field(470)}${ms(560, 640, 1.5, { view: 'side', pose: 'stoop', mood: 'calm', arm: [44, 70], arm2: [60, 46], hold: `${line('M-10,-40 L30,60', 7)}${box('M20,40 L70,86 L10,96Z', TAN, 4)}` }, -1)}${sbK(770, 640, 1.45, { view: 'q', mood: 'smile', arm: [30, 28], arm2: [34, 34], hold: J.fl5(6, 0, 12) }, -1)}`),
    // 8 굶는 아이들에게 돈을 도로 내줌
    S(9, 9, 'winter', [0.3, 0.4], () => `${J.room(`${J.pane(60, 90, 190, 230, { lit: 1 })}`, { y: 450, c: TAN })}${ms(270, 640, 1.55, { pose: 'kneel', view: 'side', mood: 'sad', arm: [78, 16], arm2: [40, 60], hold: J.bill(18, -4, 0.7, -10) })}${doll('', { fem: 1, hair: 'jjok', c: PALE, c2: MID, thin: 1, patch: 1 })(560, 640, 1.4, { pose: 'kneel', view: 'side', mood: 'cry', hd: 14, arm: [42, 20], arm2: [40, 26] }, -1)}${kidB(0)(760, 640, 1.35, { pose: 'hug', mood: 'weary' }, -1)}${kidB(1)(890, 644, 1.35, { pose: 'sit', mood: 'sad', arm: [26, 40] }, -1)}${kidB(2)(1020, 640, 1.3, { pose: 'hug', mood: 'weary' }, -1)}${[640, 830, 960].map((x) => J.bowl(x, 676, 0.9)).join('')}`),
    // 9 이런 괘씸한 놈이 있나
    S(11, 11, 'winter', [0.55, 0.35], () => `${J.maru(`${mts(250)}${flakes(30, 420)}`, { y: 560 })}${bust(dk, 780, 340, 2.7, { n: 1, view: 'q', mood: 'shout', arm: [70, -6], arm2: [30, 70] }, -1)}${rect(-40, 560, 1290, 300, TAN, 5)}${ms(260, 690, 1.45, { view: 'back', pose: 'kneel', hd: 20 })}`),
    // 10 끝내 일어나지 못한 아버지
    S(12, 12, 'night', [0.35, 0.45], () => `${J.room('', { night: 1, y: 450 })}${J.hojong(850, 600, 1.2)}${lie(ms, 480, 612, 1.4, { mood: 'shut', arm: [20, 70], arm2: [16, 74] })}${quilt(560, 646, 1.35)}${sbK(1000, 646, 1.55, { pose: 'sit', view: 'q', mood: 'sad', hd: 16, arm: [30, 30], arm2: [34, 34] }, -1)}`),
    // 11 두 무덤과 홀로 남은 선비
    S(13, 13, 'dusk', [0.65, 0.3], () => `${mts(280)}${box('M-40,500 C260,420 760,420 1240,520 V900 H-40Z', TAN, 5)}${J.tomb(560, 492, 1.15, PALE)}${J.tomb(840, 500, 1.1, L)}${sb(330, 640, 1.25, { view: 'back', hd: 10 })}${J.tree(1120, 540, 1, 'bare')}`),
    // 12 서울 가서 공부도 시켜 주지
    S(14, 14, 'day', [0.5, 0.35], () => `${J.wallK(-20, 520, 500, 150)}${J.wallK(760, 1240, 500, 150)}${J.gateK(640, 520, 1.5, { open: 1, c: MID })}${field(515)}${dk(680, 640, 1.5, { n: 1, view: 'q', mood: 'smile', arm: [64, 14], arm2: [20, 78] }, -1)}${sb(440, 645, 1.4, { view: 'q', mood: 'faint', hd: 10, eyes: 'low', arm: [34, 46], hold: bundle })}${J.folkM(4)(130, 630, 1.25, { view: 'q', mood: 'smile', arm: [36, 40] })}${J.folkF(1)(245, 636, 1.2, { view: 'q', mood: 'smile', arm: [30, 30] })}${J.folkM(8)(1040, 632, 1.25, { view: 'q', mood: 'smile', arm: [40, 30] }, -1)}`),
    // 13 아궁이 앞의 선비
    S(16, 16, 'dusk', [0.55, 0.45], () => `${J.room('', { c: TAN, y: 480 })}${line('M720,90 H1180', 5)}${[[760, 90], [880, 110], [1010, 80]].map(([x, w]) => box(`M${x},92 h${w} v150 q${-w / 2},14 ${-w},0Z`, L, 4)).join('')}${hearth(790, 600, 1.25)}${sb(430, 646, 1.65, { n: 1, pose: 'squat', view: 'side', mood: 'faint', arm: [66, 40], arm2: [54, 48], hold: line('M-10,-4 L74,20', 7, TAN) })}${J.bowl(180, 640, 1.1)}${J.bowl(110, 640, 1.1)}`),
    // 14 마을의 골칫거리 첫째
    S(19, 19, 'dusk', [0.35, 0.35], () => `${mts(250)}${field(470)}${J.choga(260, 500, 1.15, { lit: 1 })}${J.wattle(480, 1240, 500, 110)}${lee(330, 620, 1.2, { view: 'q', mood: 'worry', look: [1, 0], arm: [40, 44], hold: staff })}${ch(850, 645, 1.6, { view: 'side', pose: 'walk', mood: 'glare', hd: 6, arm: [40, 60], hold: J.jug(2, 60, 0.7) })}${sil(MID, `${J.folkF(1)(1090, 520, 0.85, { view: 'q' }, -1)}${J.folkM(5)(1160, 524, 0.88, { view: 'q' }, -1)}`)}`),
    // 15 성질만 죽이면 누구보다 착한 놈
    S(21, 21, 'night', [0.4, 0.4], () => `${J.room(J.pane(500, 80, 200, 240, {}), { night: 1, y: 460, c: TAN })}${J.hojong(610, 560, 1.2)}${lee(330, 640, 1.65, { n: 1, pose: 'sit', view: 'q', mood: 'talk', brow: 'soft', arm: [62, 16], arm2: [30, 60] })}${ch(860, 645, 1.75, { n: 1, pose: 'hug', view: 'q', mood: 'weary', hd: 12 }, -1)}${J.soban(600, 660, 0.8, J.bowl(-30, -56, 0.9) + J.bowl(34, -56, 0.9))}`),
    // 16 물동이를 이고 가는 선비
    S(24, 24, 'dusk', [0.7, 0.35], () => `${mts(230)}${field(400, PALE)}${box('M1240,470 C900,440 700,500 420,470 V500 C700,530 900,474 1240,506Z', L, 4)}${J.willow(1080, 440, 0.8)}${sb(820, 496, 0.95, { view: 'side', pose: 'walk', mood: 'calm', hat: J.tubH(1), arm: [8, 80], arm2: [22, -64] })}${bust(ch, 270, 440, 2.7, { n: 1, view: 'side', mood: 'calm', brow: 'sad', arm: [30, 80], arm2: [10, 90] })}${J.wattle(-20, 560, 720, 130)}`),
    // 17 말없이 마을을 내려다보는 물
    S(27, 27, 'night', [0.6, 0.3], () => `${J.moonT(780, 120, 46)}${ridge(230, K, 0.5)}${box('M-40,330 H1240 V900 H-40Z', MID, 5)}${sil(K, vill(350, 0.7))}${[[182, 326], [720, 330], [1042, 342]].map(([x, y]) => rect(x - 10, y - 10, 20, 16, L, 2)).join('')}${J.pond(600, 540, 500, 100, { c: TAN, moon: 1 })}${J.reed(110, 300, 700, 8)}${J.reed(930, 1120, 700, 9)}`),
  ];
};
