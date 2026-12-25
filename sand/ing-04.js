// 인간 문제 4화. 단계마다 시작하는 본문 줄 번호(두 언어의 줄이 같음). 1930년대 인천 방직 공장과 부두. 끝없는 실과 담 밑 수챗구멍, 몰래 읽는 종이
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
  const girl = (i) => doll('', { fem: 1, hair: ['braid', 'bob', 'jjok'][i % 3], tie: TAN, hat: 'scarf', c: PALE, c2: PALE, apron: 1, w: 20 + (i % 3), ch: 23 + (i % 2) * 3, leg: 54 + (i % 3) * 4 });
  const bossD = doll('', { top: 'vest', cv: K, c: PALE, c2: MID, hat: 'fedora', hatc: K, beard: 'jebi', w: 24, ch: 26, bw: 28, fat: 0.5 });
  const clock = (x, y, r, h, m) => { const p = (a, l) => `${(x + Math.sin(a) * l).toFixed(1)},${(y - Math.cos(a) * l).toFixed(1)}`, T2 = Math.PI * 2; return `${dot(x, y, r, L, 7)}${line(list(12, (i) => `M${p((i / 12) * T2, r * 0.82)} L${p((i / 12) * T2, r * 0.94)} `), 5)}${line(`M${x},${y} L${p(((h % 12) / 12 + m / 720) * T2, r * 0.5)}`, 9)}${line(`M${x},${y} L${p((m / 60) * T2, r * 0.76)}`, 6)}${dot(x, y, 7)}`; };
  const floorM = (y = 470) => `${rect(-40, -20, 1290, y + 20, TAN, 0)}${line(list(5, (i) => `M${i * 300},-20 V${y} `), 12, MID)}${box(`M-40,${y} H1240 V900 H-40Z`, MID, 5)}`;
  return [
    // 1 담 안의 기숙사
    S(0, 0, 'night', [0.6, 0.35], () => `${J.moonT(160, 100, 34)}${mill(330, 360, 0.7, { n: 5, lit: 1 })}${rect(560, 110, 560, 330, TAN, 6)}${list(8, (i) => { const x = 590 + (i % 4) * 132, y = 140 + Math.floor(i / 4) * 150; return `${rect(x, y, 96, 100, L, 5)}${i % 3 === 0 ? sil(MID, dim(bust(girl(i), x + 48, y + 80, 0.95, { view: 'front' }), 0.9)) : ''}${line(`M${x + 24},${y} v100 M${x + 48},${y} v100 M${x + 72},${y} v100`, 5)}`; })}${bwall(-20, 1240, 660, 230)}`),
    // 2 새벽부터 밤늦게까지
    S(2, 2, 'night', [0.5, 0.3], () => `${floorM(400)}${[[200, 0], [600, 0], [1000, 0]].map(([x]) => `${aura(x, 40, 200, 0.75)}${box(`M${x - 40},40 L${x - 14},14 H${x + 14} L${x + 40},40Z`, K, 3)}`).join('')}${loom(300, 430, 0.75, 9)}${loom(860, 430, 0.75, 9)}${girl(0)(180, 480, 0.85, { view: 'back' })}${girl(1)(400, 482, 0.85, { view: 'back' })}${girl(2)(790, 480, 0.85, { view: 'back' })}${girl(3)(980, 480, 0.85, { view: 'back' })}${loom(600, 690, 1.3, 11)}`),
    // 3 석유 냄새 나는 밥과 새우젓
    S(3, 3, 'dusk', [0.5, 0.45], () => `${rect(-40, -20, 1290, 760, TAN, 0)}${line(list(5, (i) => `M-40,${100 + i * 130} H1240 `), 4, MID)}${rect(260, 150, 680, 400, MID, 9)}${rect(286, 176, 628, 348, PALE, 4)}${dot(470, 350, 130, L, 7)}${dot(470, 350, 96, PALE, 4)}${list(26, (i) => oval((470 + Math.cos(i * 2.4) * (12 + i * 2.9)).toFixed(0), (350 + Math.sin(i * 2.4) * (12 + i * 2.9)).toFixed(0), 9, 5, i % 5 ? L : TAN, 2))}${dot(740, 330, 74, L, 6)}${dot(740, 330, 50, TAN, 4)}${list(4, (i) => line(`M${716 + (i % 2) * 40},${312 + Math.floor(i / 2) * 30} q14,-10 18,6`, 5, RED))}${line('M640,480 L880,452 M640,498 L880,474', 9)}${J.steamT(470, 210, 0.9, 2, PALE)}`),
    // 4 손 놀리지 말고 빨리빨리!
    S(4, 4, 'day', [0.4, 0.4], () => `${floorM(480)}${loom(860, 560, 1.35, 10)}${gam(330, 650, 1.75, { n: 1, view: 'q', mood: 'shout', arm: [66, -20], arm2: [30, 40], hold2: G(6, 4, rect(-22, -30, 44, 60, L, 4) + line('M-12,-16 h24 M-12,-2 h24 M-12,12 h16', 3, MID)) })}${sbM(760, 650, 1.55, { view: 'side', mood: 'worry', arm: [54, 8], arm2: [40, 10] })}${girl(1)(1010, 652, 1.5, { view: 'side', mood: 'worry', arm: [54, 10], arm2: [40, 14] })}`),
    // 5 상금도 저축도 우리를 붙잡아 두려는 말
    S([5, 7], [5, 7], 'night', [0.5, 0.4], () => `${J.room(J.pane(500, 60, 220, 200, { lit: 1 }), { night: 1, y: 430, c: TAN })}${line('M555,60 v200 M610,60 v200 M665,60 v200', 7)}${J.beam(500, 260, 220, 400, 60, 0.35)}${sb(400, 650, 1.75, { n: 1, pose: 'hug', view: 'q', mood: 'talk', brow: 'up' })}${gn(800, 650, 1.75, { n: 1, pose: 'hug', view: 'q', mood: 'talk', brow: 'mad' }, -1)}${G(600, 640, `${box('M-60,0 L-52,-16 H52 L60,0Z', L, 4)}${line('M0,-16 V0 M-40,-8 h26 M14,-8 h26', 3, MID)}`)}`, () => `${rect(-40, -20, 1290, 760, TAN, 0)}${J.palm(560, 440, 1.5, PALE)}${dot(690, 170, 44, L, 6)}${dot(690, 170, 32, PALE, 3)}${line('M600,190 q30,30 50,20 M780,150 q24,-20 40,-10 M640,110 q10,-24 34,-30', 5, MID)}`),
    // 6 벽에 드리운 감독의 그림자
    S(8, 8, 'night', [0.5, 0.4], () => `${J.room('', { night: 1, y: 520, c: TAN })}${dim(sil(K, bust(gam, 610, 330, 4.4, { view: 'side' }, -1)), 0.7)}${box('M-40,520 H1240 V900 H-40Z', TAN, 5)}${[0, 1, 2].map((i) => girl(i)(130 + i * 110, 650, 1.2, { view: 'q', mood: 'worry', hd: 10, arm: [24, 30], arm2: [28, 40] })).join('')}`),
    // 7 담 밑 수챗구멍
    S(9, 9, 'night', [0.5, 0.6], () => `${bwall(-20, 1240, 500, 560)}${box('M-40,500 H1240 V900 H-40Z', TAN, 6)}${aura(600, 460, 260, 0.8)}${box('M460,500 V400 Q600,300 740,400 V500Z', K, 8)}${box('M480,540 H720 L800,720 H400Z', PALE, 4)}${line('M560,560 q30,16 60,0 M520,620 q40,18 80,0', 4, MID)}${line('M660,392 L610,466', 72)}${line('M660,392 L610,466', 58, MID)}${dot(604, 480, 34, L, 6)}${leaf(560, 486, 1.05, -30)}${line('M590,470 q-20,4 -26,20 M612,500 q-20,4 -30,14', 8, K)}`),
    // 8 몰래 읽어 봐
    S(10, 10, 'night', [0.45, 0.45], () => `${gloom(0.35)}${aura(600, 420, 420, 0.8)}${bust(gnM, 350, 400, 2.8, { n: 1, view: 'q', mood: 'talk', brow: 'up', arm: [70, 26], arm2: [30, 80], hold: leaf(8, -10, 0.62, 10) })}${bust(sbM, 880, 420, 2.6, { n: 1, view: 'q', mood: 'worry', arm: [58, 30], arm2: [40, 60] }, -1)}`),
    // 9 내가 왜 쫓겨났는지, 이제야 알 것 같아
    S(13, 13, 'night', [0.35, 0.4], () => `${J.room('', { night: 1, y: 520, c: MID })}${sb(270, 650, 1.8, { n: 1, pose: 'sit', view: 'q', mood: 'talk', brow: 'up', arm: [44, 24], arm2: [50, 30], hold: leaf(4, -18, 0.6, 8) })}${box('M430,440 C470,400 500,390 520,360 C450,250 560,90 760,80 C1000,40 1180,140 1150,280 C1140,430 900,470 720,430 C620,420 520,440 430,440Z', L, 6)}${ms(680, 400, 0.85, { view: 'back', pose: 'kneel', hd: 20 })}${sil(K, dk(820, 404, 1.0, { view: 'side', arm: [66, -6] }, -1))}${sil(MID, J.gateK(1020, 404, 0.85))}`),
    // 10 하루 오십 전 남짓
    S(15, 15, 'dusk', [0.45, 0.4], () => `${sea2(340)}${ship(960, 410, 0.7, -1)}${quay(470)}${bossD(880, 645, 1.6, { view: 'q', mood: 'calm', brow: 'up', arm: [40, 30], hold: J.pack(6, 40, 0.5), arm2: [30, 60] }, -1)}${chD(420, 650, 1.75, { n: 1, view: 'q', mood: 'glare', brow: 'sad', hd: 12, lean: 8, arm: [56, 26], arm2: [30, 60], hold: `${dot(6, -14, 9, L, 3.4)}${dot(24, -12, 9, L, 3.4)}` })}`),
    // 11 뭉치면 다르오
    S(18, 18, 'dusk', [0.5, 0.4], () => `${quay(430)}${sacksC(150, 480, 4, 2, 1)}${scD(380, 650, 1.7, { n: 1, pose: 'squat', view: 'q', mood: 'talk', brow: 'up', arm: [58, 60], hold: line('M-10,-34 L10,16', 6) })}${chD(960, 650, 1.7, { n: 1, pose: 'squat', view: 'q', mood: 'calm', brow: 'up', look: [0, 1], hd: 10 }, -1)}${oval(670, 610, 150, 44, L, 4)}${line('M670,610 L670,566 M670,610 L560,640', 5)}${cap('M670,610 L560,640 Q520,622 522,606 Q540,574 670,567Z', TAN)}${list(5, (i) => dot(700 + (i % 3) * 34, 596 + Math.floor(i / 3) * 24, 11, L, 4))}${dot(606, 604, 11, L, 4)}`),
    // 12 함께 배우고 함께 버티는 거요
    S(21, 21, 'night', [0.5, 0.5], () => `${J.room('', { night: 1, y: 420, c: MID })}${line('M600,-20 V130', 5)}${aura(600, 170, 360, 0.95)}${box('M560,190 L580,130 H620 L640,190Z', K, 3)}${dot(600, 198, 14, L, 4)}${chD(330, 640, 1.55, { n: 1, pose: 'sit', view: 'q', mood: 'talk', brow: 'up', arm: [44, 44] })}${scD(880, 640, 1.55, { n: 1, pose: 'sit', view: 'q', mood: 'talk', arm: [56, 14], arm2: [34, 60] }, -1)}${J.folkM(0)(130, 640, 1.35, { pose: 'sit', view: 'q', mood: 'calm' })}${J.folkM(4)(1090, 640, 1.35, { pose: 'sit', view: 'q', mood: 'calm' }, -1)}${[0, 1, 8].map((q, i) => sil(K, J.folkM(q)(490 + i * 115, 770, 1.3, { pose: 'sit', view: 'back' }))).join('')}`),
    // 13 거리를 지나는 여공들의 행렬
    S(24, 24, 'day', [0.6, 0.3], () => `${J.street(400)}${field(400, PALE)}${[0, 1, 2].map((i) => girl(i)(385 + i * 112, 560, 1.15, { pose: 'walk', view: 'side', mood: 'weary', hd: 6 })).join('')}${sbM(722, 560, 1.15, { pose: 'walk', view: 'q', mood: 'calm' })}${[1, 3, 2].map((i, j) => girl(i)(838 + j * 116, 560, 1.15, { pose: 'walk', view: 'side', mood: 'weary', hd: 6 })).join('')}${sil(K, chD(170, 830, 2.1, { view: 'back' }))}`),
    // 14 설마 선비가 이 인천에
    S(26, 26, 'day', [0.45, 0.35], () => `${field(430, PALE)}${bwall(700, 1240, 440, 330)}${bust(chD, 420, 440, 3.3, { n: 1, view: 'q', mood: 'wow', mouth: 'open', look: [1, 0], arm: [4, 92], arm2: [2, 92] })}`),
    // 15 담 안으로 사라진 뒤
    S(27, 27, 'dusk', [0.55, 0.35], () => `${mill(860, 330, 0.75, { n: 5 })}${bwall(-20, 760, 510, 330)}${bwall(960, 1240, 510, 330)}${rect(760, 160, 200, 350, MID, 9)}${line('M860,160 V510 M780,220 H940 M780,440 H940', 7)}${field(508, PALE)}${chD(480, 650, 1.35, { view: 'back', over: `${box('M-28,-80 Q-28,-98 -14,-102 H14 Q28,-98 28,-80 L31,12 Q0,18 -31,12Z', MID, 3)}${line('M0,-96 V8', 2, L)}` })}${G(780, 610, box('M-30,0 q14,-26 34,-6 q22,-18 30,4 q-30,16 -64,2Z', L, 4))}`),
    // 16 하루 열두 시간 넘게
    S(28, 28, 'night', [0.5, 0.35], () => `${rect(-40, -20, 1290, 760, MID, 0)}${aura(600, 240, 380, 0.7)}${clock(600, 230, 180, 11, 40)}${list(10, (i) => `${rect(40 + i * 118, 470, 60, 120, L, 5)}${line(`M${40 + i * 118},490 h60 M${40 + i * 118},512 h60 M${40 + i * 118},534 h60 M${40 + i * 118},556 h60`, 3, MID)}${line(`M${70 + i * 118},470 L${470 + i * 28},${380}`, 2.6, L)}`)}${rect(-40, 590, 1290, 26, K, 0)}`),
  ];
};
