// 사육신과 생육신(조선왕조실록 8). 단계마다 시작하는 본문 줄 번호. 1456년 한양 궁궐과 그 뒤. 나란한 두 책, 빈 칼집, 촛불, 떠도는 길
// 성삼문 — 단단한 턱, 짙은 눈썹, 염소수염, 누런 단령 / 박팽년 — 둥근 얼굴, 얌전한 콧수염, 옅은 단령 / 세조 — 7화 수양대군과 같은 얼굴(익선관과 붉은 곤룡포)
// 김시습 — 헝클어진 상투와 다박수염, 형형한 눈, 옅은 도포(승려가 된 뒤 삿갓과 잿빛 장삼, 지팡이)
import joseon from './kit-joseon.js';
export default (k) => {
  const J = joseon(k), { K, L, RED, G, TAN, MID, PALE, line, box, rect, dot, list, dim, pine, ridge, blocks, room, flame, sil, doll, bust, aura, gloom, beam, moonT, hojong, deung, choga, jars, rockT, S, mk, topknot, jeon, banggeon, ikseon, dopo, dopoB, books, deskK, openBook, brushT, pack, cup, feast, incense, bars, cell, straw, blossom, petals, smoke, tomb, ground, seaT, boat, pane, giwa, pav, wallK, gateK, folkF, pond } = J;
  // ── 임금과 벼슬아치 옷: 조선 초(흉배가 생기기 전, 뿔이 처진 사모) ──
  const own = (g) => Object.assign(g, { robe: 1 });
  const curl = `${dot(0, 0, 15, TAN, 3)}${line('M-8,6 C-13,-8 8,-13 9,0 C9,8 -4,8 -2,0 M9,0 l4,-6 M-8,6 l-3,5', 2.6)}`;
  const jade = (c = L) => `${line('M-27,-24 Q0,-16 27,-24', 9, K)}${line('M-25,-24 Q0,-16 25,-24', 4, c)}`;
  const ryong = (c) => own((f) => `<g transform="scale(${f},1)">${box('M-16,-98 Q0,-72 20,-98 L22,-28 L-22,-20 L-22,-90Z', c, 0.1)}${line('M-14,-98 Q2,-76 18,-98', 5, L)}${line('M-14,-99 Q2,-71 19,-98', 2.4, K)}</g>${G(0, -52, curl)}${jade()}`);
  const ryongB = `${G(0, -56, curl)}${jade()}`;
  const king = (name, c, v) => mk(name, { top: 'turu', c, c2: L, hat: ikseon, ...v }, { sl: c, ov: ryong(c), ovB: ryongB });
  const samoE = `${[-1, 1].map((q) => box(`M${q * 18},-30 C${q * 38},-36 ${q * 54},-20 ${q * 52},2 C${q * 47},7 ${q * 41},4 ${q * 41},-3 C${q * 40},-14 ${q * 32},-18 ${q * 18},-18Z`, K, 2)).join('')}${box('M-25,-8 C-28,-32 -22,-40 -15,-40 C-15,-62 15,-62 15,-41 C23,-40 28,-30 25,-8 Q0,-20 -25,-8Z', K, 3)}${line('M-20,-17 Q0,-27 20,-17 M-14,-40 Q0,-47 14,-40', 2.2, TAN)}`;
  const gwanE = (c) => own((f) => `<g transform="scale(${f},1)">${box('M-16,-98 Q0,-72 20,-98 L22,-28 L-22,-20 L-22,-90Z', c, 0.1)}${line('M-14,-98 Q2,-76 18,-98', 5, L)}${line('M-14,-99 Q2,-71 19,-98', 2.4, K)}${line('M16,-74 Q20,-50 17,-30', 2.4, c === K || c === MID ? PALE : MID)}</g>${jade(TAN)}`);
  const lord = (name, c, v) => mk(name, { top: 'turu', c, c2: L, hat: samoE, ...v }, { sl: c, ov: gwanE(c), ovB: jade(TAN) });
  const off = (i) => lord('', [TAN, PALE, MID][i % 3], { beard: ['tash goat', '', 'goat', 'tash', 'pine'][i % 5], w: 20 + (i % 3) * 2, ch: 25 + (i % 2) * 4 });
  // 갑옷: 이어 붙인 쇠비늘, 어깨 가리개, 붉은 허리띠. 투구는 목 가리개와 붉은 술
  const armO = (c = MID) => (f) => `${box('M-18,-100 Q-38,-98 -38,-62 L-22,-60Z M18,-100 Q38,-98 38,-62 L22,-60Z', c, 4)}${line(list(2, (r) => `M-34,${-84 + r * 12} l14,-2 M34,${-84 + r * 12} l-14,-2 `), 2.6, PALE)}${list(6, (r) => (r === 4 ? '' : line(list(6, (i) => `M${-22 + i * 8},${-82 + r * 14} q3,5 6,0 `), 2.6, PALE)))}<g transform="scale(${f},1)">${box('M-15,-103 L4,-84 L20,-103Z', L, 3)}${line('M4,-84 V-34', 2.4, PALE)}</g>${rect(-26, -34, 52, 11, RED, 3)}${dot(0, -28, 6, TAN, 2.4)}`;
  const helm = (c = K, pl = RED) => `${box('M-25,-14 L-36,22 L-24,32 L-19,-4Z M25,-14 L36,22 L25,32 L21,-4Z', c, 3)}${line('M-28,2 l-3,12 M28,2 l3,12', 3, PALE)}${box('M-26,-10 C-28,-40 -10,-50 0,-54 C10,-50 28,-40 26,-10 Q0,-22 -26,-10Z', c, 3)}${line('M-24,-15 Q0,-27 24,-15', 3.4, TAN)}${line('M0,-52 V-76', 5)}${box('M0,-76 C-18,-80 -22,-62 -15,-50 C-8,-60 8,-60 15,-50 C22,-62 18,-80 0,-76Z', pl, 3)}`;
  const gen = (name, c, v, h = K) => mk(name, { top: 'turu', c, c2: K, hat: helm(h), bw: 28, foot: K, ...v }, { ov: armO(c), ovB: (f) => armO(c)(f) });
  // ── 이어서 나오는 임금(편마다 같음) ──
  const SY = { w: 25, ch: 30, jaw: 1, brow2: 1, beard: 'jebi long', bw: 29 };
  const sejo = king('세조', RED, SY);
  // 일월오봉도 병풍과 어좌(앉은 이는 g)
  const throne = (x, y, s = 1, g = '') => G(x, y, `${rect(-210, -390, 420, 330, PALE, 6)}${box('M-206,-64 V-130 L-160,-190 L-116,-120 L-66,-220 L-34,-160 L0,-270 L34,-160 L66,-220 L116,-120 L160,-190 L206,-130 V-64Z', TAN, 4)}${dot(-150, -300, 21, L, 4)}${dot(150, -300, 21, TAN, 4)}${line('M-206,-90 q26,-16 52,0 t52,0 t52,0 t52,0 t52,0 t52,0 t52,0 t48,0', 4, MID)}${rect(-230, -400, 460, 14, MID, 4)}${rect(-130, -60, 260, 60, MID, 5)}${line('M-110,-44 H110 M-110,-20 H110', 3, TAN)}${g}`, s);
  const cols = (y = 540, xs = [70, 1130]) => `${line(xs.map((a) => `M${a},-20 V${y} `).join(''), 44)}${line(xs.map((a) => `M${a},-20 V${y} `).join(''), 30, MID)}${xs.map((a) => rect(a - 34, y - 14, 68, 20, L, 4)).join('')}`;
  const night = (n = 40, y = 330) => list(n, (i) => dot((i * 197 + 60) % 1200, 20 + ((i * 113) % y), 3 + (i % 4), L));
  // 성벽과 문루
  const teo = (pts, g) => pts.map((p, i) => g(p[0], p[1], i)).join('');
  const peaks = (y, n = 5, c = MID, h = 190, o = 0.8) => dim(list(n, (i) => { const w = 1300 / n, X = -60 + i * w, H = h * (0.7 + ((i * 37) % 10) / 24); return box(`M${X - 60},${y} L${X + w * 0.3},${y - H * 0.7} L${X + w * 0.5},${y - H} L${X + w * 0.72},${y - H * 0.62} L${X + w + 60},${y}Z`, c, 4); }), o);
  const sam = lord('성삼문', TAN, { w: 22, ch: 29, jaw: 0.7, brow2: 1, beard: 'goat' });
  const paeng = lord('박팽년', PALE, { w: 24, ch: 25, jaw: 0.1, beard: 'tash' });
  const GS = { w: 21, ch: 28, jaw: 0.4, brow2: 1, beard: 'pine tash', thin: 1 };
  const sis = mk('김시습', { top: 'gown', c: PALE, c2: PALE, flare: 13, bw: 23, hair: 'shag', hat: topknot, ...GS }, { sl: PALE, ov: dopo(PALE, K, '', 98, 21), ovB: dopoB(PALE, K, '', 98, 21) });
  const sisM = mk('김시습', { top: 'gown', c: MID, c2: MID, flare: 13, bw: 23, hair: 'none', hat: 'satgat', ...GS }, { sl: MID, ov: dopo(MID, K, '', 98, 21), ovB: dopoB(MID, K, '', 98, 21) });
  const hyo = mk('', { top: 'gown', c: L, c2: L, flare: 13, bw: 23, hat: banggeon, w: 20, ch: 28, beard: 'goat' }, { sl: L, ov: dopo(L, MID, '', 98, 21), ovB: dopoB(L, MID, '', 98, 21) });
  const danjongW = king('', PALE, { w: 20.5, ch: 23, jaw: 0.1, leg: 56, tor: 84, bw: 20, hs: 0.98 });
  const rack = (x, y, s, n = 2) => G(x, y, `${line('M-90,0 V-130 M90,0 V-130 M-110,0 H-70 M70,0 H110', 12)}${list(n, (i) => `${line(`M-130,${-110 + i * 46} H130`, 15)}${line(`M-126,${-110 + i * 46} H60`, 6, MID)}${line(`M66,${-122 + i * 46} v24`, 7, TAN)}`)}`, s);
  const tab = (x, y, s = 1, c = TAN) => G(x, y, `${rect(-46, -14, 92, 14, MID, 4)}${box('M-26,-14 V-120 Q0,-146 26,-120 V-14Z', c, 5)}${line('M0,-112 V-32', 6)}`, s);
  const bookC = (x, y, c, r, m) => G(x, y, `${rect(-140, -200, 280, 400, c, 8)}${rect(-110, -172, 80, 260, L, 5)}${line('M-70,-154 v222', 10, m)}${line('M116,-200 V200', 4)}${line(list(5, (i) => `M116,${-160 + i * 80} h24 `), 7, m)}`, 1, 1, r);
  return [
    // 1 나란히 놓인 두 책
    S(0, 0, 'dusk', [0.5, 0.45], () => `${rect(-40, 520, 1280, 200, MID, 6)}${aura(600, 340, 440, 0.7)}${bookC(380, 320, MID, -3, K)}${bookC(820, 320, PALE, 4, RED)}${G(600, 640, hojong(0, 0, 1.2))}`),
    // 2 새 임금 앞에 고개 숙이지 않는 사람들
    S(1, 1, 'day', [0.5, 0.35], () => `${rect(-40, -40, 1280, 560, PALE, 0.1)}${cols(480, [70, 1130])}${throne(600, 470, 1, sejo(0, -62, 0.9, { view: 'front', pose: 'stool', mood: 'glare', arm: [28, 76], arm2: [-28, 76] }))}${ground(490)}${teo([[470, 655], [600, 640], [730, 655], [870, 640], [1010, 655]], (x, y, i) => off(i + 1)(x, y, 0.9, { view: 'back', pose: 'kneel', hd: 20 }))}${sam(170, 655, 1.3, { view: 'back' })}${paeng(320, 655, 1.25, { view: 'back' })}`),
    // 3 경회루 못가의 다짐
    S(2, 2, 'night', [0.4, 0.35], () => `${night(26, 170)}${ridge(280, K, 0.5)}${pond(1010, 440, 330, 80, { c: MID, moon: 1 })}${pav(950, 420, 0.8, '', { w: 230, hi: 90, roofC: K })}${ground(500, MID)}${sam(300, 650, 1.55, { n: 1, view: 'q', mood: 'glare', mouth: 'open', arm: [40, 30], arm2: [36, 60] })}${paeng(590, 650, 1.5, { n: 1, view: 'q', mood: 'calm', brow: 'sad', arm: [36, 10], arm2: [30, 70] }, -1)}`),
    // 4 사신을 맞는 잔치와 숨은 뜻
    S(4, 4, 'day', [0.5, 0.35], () => `${room(cols(480, [60, 1140]), { y: 480 })}${throne(600, 470, 0.95, sejo(0, -62, 0.92, { view: 'front', pose: 'stool', mood: 'calm', arm: [28, 76], arm2: [-28, 76] }))}${feast(330, 640, 1.3)}${feast(870, 640, 1.3)}${mk('', { top: 'turu', c: MID, c2: L, hat: samoE, w: 24, beard: 'jebi' }, { sl: MID, ov: gwanE(MID) })(160, 645, 1.3, { view: 'q', pose: 'sit', mood: 'smile', arm: [50, 40], hold: cup(4, 4, 1.2) })}${sam(1050, 650, 1.35, { view: 'q', mood: 'tight', eyes: 'low', brow: 'mad', mouth: 'flat', arm: [30, 60], arm2: [36, 64] }, -1)}`),
    // 5 들이지 않은 칼
    S(5, 5, 'dusk', [0.65, 0.4], () => `${wallK(-20, 1220, 480, 220)}${gateK(820, 486, 1.7, { c: MID })}${ground(484)}${rack(330, 640, 1.7, 2)}${sil(K, gen('', K, { w: 24, beard: 'full', hat: jeon })(560, 640, 1.35, { view: 'back', hd: 14 }))}`),
    // 6 새어 나간 말
    S(6, 6, 'night', [0.6, 0.45], () => `${gloom(0.3)}${rect(260, 90, 700, 470, L, 10)}${line('M435,90 V560 M610,90 V560 M785,90 V560 M260,240 H960 M260,400 H960', 4, MID)}${sil(MID, off(1)(500, 556, 1.35, { view: 'side', lean: 14, hd: 10, arm: [50, -10] }) + lord('', K, { beard: 'long', w: 23 })(720, 556, 1.3, { view: 'side', arm: [20, 70] }, -1))}${rect(-40, 556, 1280, 160, K, 0.1)}${rect(230, 548, 760, 24, MID, 5)}`),
    // 7 세조의 분노
    S(7, 7, 'dusk', [0.4, 0.4], () => `${room(`${rect(620, 40, 520, 440, PALE, 6)}${sil(MID, list(4, (i) => off(i)(700 + i * 118, 478, 1, { view: 'back', hd: 8 })))}`, { y: 490 })}${bust(sejo, 330, 400, 3, { n: 1, view: 'q', mood: 'angry', mouth: 'open', arm: [6, 92], arm2: [2, 92] })}`),
    // 8 옥에 비친 뒷모습
    S(8, 8, 'late', [0.6, 0.4], () => `${cell(`${rect(860, 90, 150, 110, L, 7)}${line('M897,90 v110 M935,90 v110 M972,90 v110', 7)}${beam(860, 200, 150, 380, -330, 0.35)}${straw(610)}${teo([[360, 630], [560, 640], [760, 630]], (x, y, i) => mk('', { top: 'jeo', c: L, c2: L, hat: topknot })(x, y, 1.3, { view: 'back', pose: 'sit', hd: i === 1 ? 0 : 12 }))}`, 0.5)}${bars(-10, 1210, 40, 670, 9)}`),
    // 9 빈집
    S(9, 9, 'dusk', [0.5, 0.35], () => `${ridge(230, MID, 0.35)}${giwa(620, 500, 1.4, { w: 210, n: 4, open: 2 })}${ground(500)}${jars(230, 610, 1)}${G(760, 640, `${box('M-60,6 C-40,-20 20,-16 60,6 Q0,16 -60,6Z', L, 4)}${line('M-20,0 q20,-10 40,0', 3, MID)}`)}${[[540, 640], [590, 646]].map(([x, y]) => box(`M${x - 18},${y} q0,-18 18,-16 q28,2 30,16Z`, PALE, 4)).join('')}${sil(MID, folkF(1)(1090, 560, 0.75, { view: 'back', pose: 'walk', hd: 14 }) + doll('', { kid: 1, c: PALE })(1150, 556, 0.62, { view: 'back', hd: 10 }))}`),
    // 10 반역이라 적은 붓
    S(10, 10, 'day', [0.5, 0.45], () => `${rect(-40, -40, 1280, 760, MID, 0.1)}${box('M160,90 L1060,60 L1100,640 L120,650Z', L, 8)}${line(list(4, (i) => `M${960 - i * 130},130 v${[420, 400, 430, 260][i]} `), 15, K)}${line(list(4, (i) => list(8, (j) => (i === 3 && j > 4 ? '' : `M${934 - i * 130},${150 + j * 50} h52 `))), 8, K)}${G(400, 470, brushT(0, 0, 2, -28))}`),
    // 11 나으리라 불렀다는 이야기(후대의 책 속 그림)
    S([11], [11], 'dusk', [0.5, 0.4], () => `${G(600, 610, `${box('M0,0 Q-270,-70 -540,-14 V-500 Q-270,-560 0,-480 Q270,-560 540,-500 V-14 Q270,-70 0,0Z', L, 8)}${line('M0,-480 V0', 6)}`)}${line('M130,170 v300 M190,160 v330 M250,150 v280', 7, MID)}${sam(440, 545, 1.25, { view: 'q', mood: 'calm', brow: 'mad', arm: [16, 82], arm2: [24, 78] })}${throne(850, 535, 0.92, sejo(0, -62, 0.92, { view: 'q', pose: 'stool', mood: 'angry', mouth: 'flat', arm: [50, 20], arm2: [30, 76] }, -1))}`),
    // 12 여섯 사람
    S(13, 13, 'dawn', [0.5, 0.35], () => `${ridge(330, MID, 0.4)}${ground(500)}${teo([[190, 0], [355, 1], [520, 2], [685, 3], [850, 4]], (x, i) => [sam, paeng, off(2), off(5), off(4)][i](x, 630, [1.35, 1.3, 1.4, 1.28, 1.36][i], { view: 'back' }))}${gen('', MID, { w: 25, bw: 30 })(1025, 630, 1.4, { view: 'back' })}`),
    // 13 여섯보다 훨씬 많은
    S(14, 15, 'dawn', [0.5, 0.3], () => `${ground(360, PALE)}${dim(sil(MID, list(16, (i) => off(i)(40 + i * 75, 400 + (i % 3) * 8, 0.5, { view: 'back' }))), 0.6)}${dim(sil(MID, list(11, (i) => off(i + 2)(70 + i * 107, 510 + (i % 2) * 10, 0.8, { view: 'back' }))), 0.85)}${sil(K, list(6, (i) => off(i)(190 + i * 165, 650, 1.1, { view: 'back' })))}`),
    // 14 붓을 꺾다
    S(15, 16, 'dusk', [0.4, 0.4], () => `${room(pane(760, 70, 290, 370, {}), { y: 500 })}${sis(430, 650, 1.7, { n: 1, view: 'q', mood: 'glare', mouth: 'open', arm: [74, 6], arm2: [44, 60], hold: `${line('M0,0 L44,-56', 12)}${line('M0,0 L44,-56', 5, TAN)}${box('M36,-64 L52,-50 L68,-82Z', K, 3)}`, hold2: `${line('M0,0 L52,40', 12)}${line('M0,0 L52,40', 5, TAN)}` })}${deskK(730, 640, 1.2, openBook(0, -54, 1.2))}${books(930, 640, 8, 1.3)}`),
    // 15 책을 사르고 떠돌다
    S(17, 18, 'dawn', [0.6, 0.35], () => `${peaks(360, 5, MID, 280, 0.65)}${ground(440)}${box('M420,900 C560,700 900,600 820,440 L850,438 C960,580 760,700 740,900Z', PALE, 4)}${sisM(660, 630, 1.35, { view: 'side', pose: 'walk', lean: 4, arm: [52, 30], hold: line('M0,-90 V140', 8), back: pack(-34, 70, 0.6) })}${G(230, 640, `${books(0, 0, 3, 0.9)}${G(0, -40, flame(0, 0, 1.6))}`)}${smoke(236, 520, 1)}`),
    // 16 여섯 사람의 여섯 자리
    S(18, 19, 'day', [0.5, 0.4], () => `${[0, 1, 2, 3, 4, 5].map((i) => { const x = 210 + (i % 3) * 390, y = 170 + Math.floor(i / 3) * 280, id = `sl8v${i}`; const g = [
      () => `${peaks(100, 4, MID, 130, 0.7)}${sisM(0, 118, 0.62, { view: 'q', arm: [40, 30], hold: line('M0,-80 V110', 7) })}`,
      () => `${seaT(40, PALE)}${sil(K, boat(0, 70, 0.6, { g: hyo(0, -28, 0.7, { view: 'side', pose: 'sit' }) }))}`,
      () => `${ground(80)}${choga(-60, 90, 0.7)}${mk('', { top: 'gown', c: L, c2: L, flare: 13, bw: 23, hat: banggeon, specs: 0 })(90, 118, 0.62, { view: 'q', mood: 'shut', arm: [30, 40], hold: line('M0,-20 V90', 6) })}`,
      () => `${seaT(60, PALE)}${rockT(-70, 110, 0.7)}${mk('', { top: 'jeo', c: PALE, c2: L, hat: 'satgat' })(-70, 74, 0.66, { view: 'side', pose: 'sit', arm: [50, 20], hold: line('M0,0 L120,-50 L124,60', 4) })}`,
      () => `${ground(70)}${tomb(-50, 90, 0.7)}${mk('', { top: 'gown', c: L, c2: L, flare: 13, bw: 23, hat: topknot })(90, 118, 0.62, { view: 'back', pose: 'kneel', hd: 16 })}`,
      () => `${rect(-300, 70, 600, 100, TAN, 4)}${G(-20, 118, `${hyo(-20, 0, 0.66, { view: 'q', pose: 'sit', hd: 10, arm: [46, 50], hold: brushT(0, 6, 0.42, 14) })}${deskK(50, 4, 0.6, openBook(0, -54, 1.1))}`)}`,
    ][i](); return `<clipPath id="${id}"><ellipse cx="0" cy="0" rx="178" ry="122"/></clipPath>${G(x, y, `<g clip-path="url(#${id})">${rect(-200, -140, 400, 290, L, 0.1)}${g}</g><ellipse rx="178" ry="122" fill="none" stroke="${K}" stroke-width="7"/>`)}`; }).join('')}`),
    // 17 육신전을 쓰는 남효온
    S(19, 20, 'night', [0.45, 0.45], () => `${room('', { night: 1, y: 500 })}${aura(480, 430, 380, 0.95)}${hyo(420, 645, 1.6, { view: 'q', pose: 'sit', hd: 12, mood: 'calm', eyes: 'low', arm: [52, 50], arm2: [42, 70], hold: brushT(0, 6, 0.42, 14) })}${deskK(560, 645, 1.4, openBook(0, -54, 1.3))}${deung(240, 640, 1.3)}${dim(sil(MID, list(6, (i) => off(i)(740 + i * 80, 500, 0.86, { view: 'back' }))), 0.7)}`),
    // 18 숙종 때 되찾은 이름
    S(20, 21, 'day', [0.5, 0.35], () => `${room(`${rect(150, 60, 900, 380, TAN, 7)}`, { y: 500 })}${rect(170, 380, 860, 60, MID, 6)}${list(6, (i) => tab(250 + i * 140, 384, 1.25, L))}${G(600, 640, incense(0, 0, 1))}${off(0)(420, 655, 1.15, { view: 'back', pose: 'kneel', hd: 18 })}${off(1)(780, 655, 1.15, { view: 'back', pose: 'kneel', hd: 18 })}`),
    // 19 역적과 충신: 한 사람의 두 그림자
    S(21, 22, 'dusk', [0.5, 0.35], () => `${rect(-40, -40, 640, 760, MID, 0.1)}${rect(600, -40, 660, 760, L, 0.1)}${box('M-40,560 H1240 V900 H-40Z', TAN, 5)}${dim(sil(K, sam(300, 560, 1.45, { view: 'front' })), 0.9)}${dim(sil(TAN, sam(900, 560, 1.45, { view: 'front' })), 0.9)}${tab(600, 640, 1.6, PALE)}${line('M600,-20 V440', 6)}`),
    // 20 노량진의 묘역
    S(22, 23, 'day', [0.5, 0.35], () => `${box('M-40,250 H1240 V370 H-40Z', PALE, 4)}${line('M80,290 h90 M360,320 h100 M700,290 h90 M980,326 h100', 4, MID)}${dim(blocks([[80, 90, 110], [200, 70, 150], [420, 110, 90], [640, 70, 160], [740, 90, 120], [980, 80, 140]], 250), 0.5)}${box('M-40,900 V430 C300,350 860,350 1240,430 V900Z', TAN, 5)}${teo([[210, 510], [440, 480], [680, 480], [910, 510], [330, 610], [800, 610]], (x, y) => tomb(x, y, 0.72, PALE) + rect(x + 78, y - 42, 20, 42, L, 4))}${pine(80, 640, 1.1)}${pine(1130, 640, 1.2)}`),
    // 21 두 기록을 나란히 읽다
    S(24, 25, 'dusk', [0.5, 0.4], () => `${room('', { y: 470 })}${rect(60, 500, 1080, 30, MID, 6)}${G(360, 492, openBook(0, 0, 3))}${G(840, 492, openBook(0, 0, 3))}${doll('', { kid: 1, fem: 1, top: 'uni', hair: 'bob', c: MID, c2: K, w: 21 }).with({})(600, 690, 1.9, { view: 'back', arm: [26, 80], arm2: [-26, 80] })}`),
    // 22 금오산의 김시습
    S(25, 26, 'night', [0.35, 0.35], () => `${night(30, 200)}${moonT(270, 140, 46)}${peaks(430, 4, K, 230, 0.55)}${ground(480, MID)}${blossom(1000, 600, 1.05)}${giwa(560, 600, 1.35, { w: 170, n: 3, lit: 1, open: 1, roofC: MID, h: 130 })}${G(556, 574, `${sisM.with({ hat: '', hair: 'bald' })(-10, 0, 0.62, { view: 'q', pose: 'sit', hd: 10, arm: [46, 50], hold: brushT(0, 6, 0.42, 14) })}${deskK(44, 2, 0.5, openBook(0, -54, 1.1))}`)}${petals(7, 780, 1160, 420, 640)}`),
  ];
};
