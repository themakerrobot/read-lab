// 세종과 4군 6진(조선왕조실록 6). 단계마다 시작하는 본문 줄 번호. 1433년 앞뒤 압록강과 두만강. 두 줄기 강, 눈 덮인 성벽, 북으로 가는 수레
// 세종 — 4·5화와 같음(붉은 곤룡포) / 최윤덕 — 다부진 몸, 희끗한 구레나룻, 누런 갑옷 / 김종서 — 작지만 다부진 몸, 큰 코, 짙은 눈썹, 검은 긴 수염, 밤색 단령(7화와 같은 얼굴)
// 백성 — 이마 수건, 성긴 수염, 기운 옷, 지게 / 여진 사람 — 털 두른 모자와 가죽 겉옷
import joseon from './kit-joseon.js';
export default (k) => {
  const J = joseon(k), { K, L, RED, G, TAN, MID, PALE, line, box, cap, rect, dot, list, dim, pine, ridge, geo, room, flame, candle, bird, snow, sil, doll, aura, choga, ox, sprout, furrows, S, mk, jeon, beonggeoji, ikseon, paper, sack, sacks, pack, cart, lampB, flagT, spearT, willow, weeds, smoke, ground, boat, pane, gateK, horse, rides, folkM, folkF } = J;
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
  const sol = (i) => mk('', { top: 'vest', cv: [K, MID][i % 2], c: [PALE, TAN][i % 2], c2: L, hat: jeon, w: 21 + (i % 2) * 2, beard: ['tash', '', 'goat', ''][i % 4] });
  const army = (n, x0, dx, y, s, o = {}, f = 1, sp = 1) => list(n, (i) => sil(o.sc || K, sol(i)(x0 + i * dx, y + (i % 3) * 16, s, { view: 'side', pose: 'walk', arm: [40, 24], ...(sp ? { hold: spearT(200, 130) } : {}), ...o }, f)));
  // ── 이어서 나오는 임금(편마다 같음) ──
  const sejong = king('세종', RED, { w: 26, ch: 25, jaw: 0.35, brow2: 1, beard: 'tash goat', fat: 0.5, bw: 27 });
  // ── 여러 편에 나오는 신하 ──
  const kim = (v = {}) => lord('김종서', MID, { w: 23, ch: 27, jaw: 0.8, leg: 56, tor: 90, nose: 'big', brow2: 1, beard: 'tash long', bc: v.bc || K, ...v });
  // ── 궁궐과 물건 ──
  const roof = J.roof;
  // 일월오봉도 병풍과 어좌(앉은 이는 g)
  const throne = (x, y, s = 1, g = '') => G(x, y, `${rect(-210, -390, 420, 330, PALE, 6)}${box('M-206,-64 V-130 L-160,-190 L-116,-120 L-66,-220 L-34,-160 L0,-270 L34,-160 L66,-220 L116,-120 L160,-190 L206,-130 V-64Z', TAN, 4)}${dot(-150, -300, 21, L, 4)}${dot(150, -300, 21, TAN, 4)}${line('M-206,-90 q26,-16 52,0 t52,0 t52,0 t52,0 t52,0 t52,0 t52,0 t48,0', 4, MID)}${rect(-230, -400, 460, 14, MID, 4)}${rect(-130, -60, 260, 60, MID, 5)}${line('M-110,-44 H110 M-110,-20 H110', 3, TAN)}${g}`, s);
  const cols = (y = 540, xs = [70, 1130]) => `${line(xs.map((a) => `M${a},-20 V${y} `).join(''), 44)}${line(xs.map((a) => `M${a},-20 V${y} `).join(''), 30, MID)}${xs.map((a) => rect(a - 34, y - 14, 68, 20, L, 4)).join('')}`;
  const night = (n = 40, y = 330) => list(n, (i) => dot((i * 197 + 60) % 1200, 20 + ((i * 113) % y), 3 + (i % 4), L));
  // 성벽과 문루
  const fortW = (x, y, s = 1, { w = 420, h = 130, open = 0, c = MID } = {}) => G(x, y, `${rect(-w, -h, 2 * w, h, PALE, 5)}${line(list(3, (r) => `M${-w},${-24 - r * 32} H${w} ${list(Math.floor(w / 32), (i) => `M${-w + 24 + (r % 2) * 32 + i * 64},${-24 - r * 32} v-32 `)}`), 3, MID)}${list(Math.floor(w / 27), (i) => (Math.abs(-w + i * 54 + 20) < 130 ? '' : rect(-w + i * 54, -h - 26, 40, 26, PALE, 4)))}${rect(-130, -h - 20, 260, h + 20, TAN, 5)}${box(`M-46,0 V-70 Q0,-116 46,-70 V0Z`, open ? L : K, 5)}${line([-1, -0.34, 0.34, 1].map((q) => `M${q * 96},${-h - 20} v-54 `).join(''), 11)}${rect(-104, -h - 34, 208, 14, MID, 3)}${roof(156, -h - 70, 66, 96, 20, c, PALE)}`, s);
  const teo = (pts, g) => pts.map((p, i) => g(p[0], p[1], i)).join('');
  const peaks = (y, n = 5, c = MID, h = 190, o = 0.8) => dim(list(n, (i) => { const w = 1300 / n, X = -60 + i * w, H = h * (0.7 + ((i * 37) % 10) / 24); return box(`M${X - 60},${y} L${X + w * 0.3},${y - H * 0.7} L${X + w * 0.5},${y - H} L${X + w * 0.72},${y - H * 0.62} L${X + w + 60},${y}Z`, c, 4); }), o);
  // ── 북쪽 강 지도(경도·위도) ──
  const north = geo(127.5, 41.35, 175, 600, 350);
  const AMN = [[124.2, 39.8], [124.6, 40.2], [125.1, 40.55], [125.7, 40.85], [126.15, 41.1], [126.55, 41.4], [126.75, 41.7], [126.95, 41.8], [127.2, 41.6], [127.6, 41.42], [128.05, 41.42], [128.2, 41.65], [128.1, 42]];
  const DUM = [[128.1, 42], [128.6, 42.05], [129.15, 42.2], [129.5, 42.38], [129.72, 42.5], [129.76, 42.78], [130, 42.98], [130.25, 42.82], [130.45, 42.58], [130.65, 42.3]];
  const mapNorth = (g = '') => `${rect(-40, -40, 1280, 760, PALE, 0.1)}${north.land([[123, 38.6], [124.2, 39.8], ...AMN, ...DUM, [130.2, 42], [129.7, 41.5], [129.7, 40.9], [128.9, 40.3], [127.9, 39.9], [127.5, 39.3], [127.6, 38.4], [125, 38.4]], TAN)}${north.path(AMN, 17, K)}${north.path(DUM, 17, K)}${north.path(AMN, 8, L)}${north.path(DUM, 8, L)}${(([x, y]) => `${box(`M${x - 60},${y + 34} L${x - 20},${y - 34} L${x},${y - 20} L${x + 22},${y - 36} L${x + 60},${y + 34}Z`, MID, 5)}${line(`M${x - 28},${y - 18} l10,8 l8,-8 l10,10 l10,-10 l12,8`, 4, L)}`)(north.at(128.1, 42))}${g}`;
  const fortM = (x, y, s = 1, c = L) => G(x, y, `${rect(-20, -24, 40, 24, c, 4)}${box('M-28,-22 L-14,-42 H14 L28,-22Z', K, 3)}${cap('M-6,0 V-12 Q0,-18 6,-12 V0Z')}`, s);
  const yundeok = gen('최윤덕', TAN, { w: 25, ch: 26, jaw: 0.9, brow2: 1, beard: 'full', bc: MID, leg: 60 }, K);
  const jongseo = kim();
  const baek = mk('백성', { top: 'jeo', c: PALE, c2: L, hat: 'towel', beard: 'pine', patch: 1, thin: 1 });
  const furC = `${box('M-24,-12 C-24,-42 24,-42 24,-12Z', TAN, 4)}${box('M-31,-4 Q-34,-22 -22,-20 Q-16,-30 -6,-22 Q4,-30 12,-22 Q22,-30 27,-20 Q36,-20 31,-4 Q0,-16 -31,-4Z', MID, 4)}`;
  const peltO = (f) => `<g transform="scale(${f},1)">${box('M-28,-92 Q-14,-106 0,-100 Q14,-108 30,-92 Q36,-70 24,-66 Q14,-56 4,-66 Q-8,-54 -16,-66 Q-32,-66 -28,-92Z', MID, 4)}${line('M-18,-88 l4,10 M-4,-92 l3,12 M12,-92 l-2,11 M22,-86 l-5,9', 2.6, PALE)}</g>${rect(-27, -34, 54, 9, K, 2)}`;
  const jur = (i) => mk('', { top: 'turu', c: [TAN, PALE][i % 2], c2: MID, hat: furC, beard: ['tash', '', 'goat'][i % 3], fem: i % 4 === 1 ? 1 : 0, w: 22 + (i % 2) * 2, foot: K }, { ov: peltO, ovB: '' });
  const jurK = mk('', { kid: 1, top: 'turu', c: PALE, c2: MID, hat: furC, foot: K }, { ov: (f) => rect(-20, -26, 40, 8, K, 2), ovB: '' });
  const hutJ = (x, y, s = 1) => G(x, y, `${box('M-120,0 V-70 H120 V0Z', TAN, 5)}${line('M-120,-24 H120 M-120,-48 H120', 4, MID)}${rect(-26, -58, 52, 58, K, 4)}${box('M-150,-66 L-80,-130 H80 L150,-66Z', MID, 5)}${line('M-90,-126 L-130,-70 M-40,-128 L-56,-70 M10,-128 V-70 M56,-128 L70,-70', 3, PALE)}`, s);
  const four = [[126.62, 41.28], [126.62, 41.62], [127.02, 41.68], [127.42, 41.34]].map(([a, b]) => north.at(a, b));
  const six = [[129.45, 42.3], [129.52, 42.62], [129.88, 42.8], [130.12, 42.66], [130.34, 42.4], [129.5, 42]].map(([a, b]) => north.at(a, b));
  return [
    // 1 두 줄기 강
    S(0, 0, 'day', [0.5, 0.4], () => `${mapNorth()}${teo([[260, 200], [500, 170]], (x, y) => pine(x, y, 0.5))}`),
    // 2 강가에 살던 여진 마을
    S(1, 1, 'dawn', [0.6, 0.35], () => `${peaks(300, 6, MID, 170, 0.6)}${box('M-40,300 H1240 V390 H-40Z', PALE, 4)}${line('M60,330 h80 M300,360 h90 M620,336 h80 M980,356 h90', 4, MID)}${ground(400)}${hutJ(270, 520, 1.2)}${hutJ(960, 500, 1)}${smoke(330, 370, 0.7)}${jur(0)(560, 640, 1.2, { view: 'q', mood: 'calm', arm: [50, 10], hold: line('M0,100 V-130', 7) })}${jur(1)(700, 645, 1.15, { view: 'q', mood: 'smile', arm: [30, 40], arm2: [40, 50] }, -1)}${jurK(800, 645, 1, { view: 'q', mood: 'smile' }, -1)}${G(1040, 640, horse(TAN, { walk: 0 }), 0.9, -1)}`),
    // 3 오가는 장과 불탄 마을
    S(2, 2, 'dusk', [0.3, 0.4], () => `${rect(-40, -40, 640, 760, PALE, 0.1)}${box('M-40,520 H600 V900 H-40Z', TAN, 4)}${jur(2)(150, 645, 1.25, { view: 'q', mood: 'smile', arm: [60, 30], hold: box('M-20,-10 Q10,-26 40,-10 L46,40 Q34,30 26,44 Q10,30 0,44 Q-12,32 -26,40Z', MID, 4) })}${folkM(0)(430, 645, 1.25, { view: 'q', mood: 'smile', arm: [50, 40] }, -1)}${sacks(300, 650, 1, 1, 0.8)}${rect(600, -40, 660, 760, MID, 0.1)}${box('M600,520 H1240 V900 H600Z', TAN, 4)}${dim(choga(920, 530, 1.1, { c: TAN }), 0.9)}${teo([[820, 380], [930, 356], [1040, 384]], (x, y) => flame(x, y, 2))}${smoke(900, 300, 1)}${sil(K, folkF(1)(760, 645, 1.05, { view: 'side', pose: 'run', arm: [40, 20] }, -1) + rides(1100, 600, 0.6, jur(0), {}, { run: 1 }, -1))}${line('M600,-20 V720', 9)}`),
    // 4 임금의 근심
    S(3, 3, 'night', [0.4, 0.45], () => `${room(pane(760, 70, 300, 370, {}), { night: 1, y: 500 })}${aura(480, 450, 420, 0.95)}${sejong(400, 650, 1.7, { n: 1, view: 'q', pose: 'sit', mood: 'worry', arm: [60, 50], arm2: [40, 66] })}${G(690, 650, `${rect(-160, -70, 320, 14, MID, 5)}${line('M-140,-56 V0 M140,-56 V0', 12)}${box('M-130,-74 L-100,-130 H110 L140,-74Z', L, 5)}${line('M-90,-86 C-50,-90 -40,-110 0,-112 C40,-110 60,-96 100,-116', 6)}${box('M-14,-112 L0,-128 L14,-112Z', MID, 2)}`)}${candle(1000, 640, 1.3)}`),
    // 5 두 갈래로 떠나는 두 사람
    S(4, 4, 'dawn', [0.5, 0.35], () => `${peaks(330, 5, MID, 220, 0.6)}${ground(400)}${box('M560,900 C580,660 420,560 60,430 L120,414 C500,520 600,560 610,600 C640,540 800,480 1120,410 L1180,424 C800,560 660,640 660,900Z', PALE, 4)}${sil(MID, army(3, 330, 60, 500, 0.36, {}, -1))}${rides(230, 560, 0.86, yundeok, { mood: 'calm' }, { c: MID }, -1)}${sil(MID, army(3, 740, 60, 500, 0.36, {}))}${rides(960, 560, 0.86, jongseo, { mood: 'calm' }, { c: L })}`),
    // 6 압록강을 건너
    S(5, 5, 'dawn', [0.5, 0.35], () => `${peaks(260, 7, MID, 150, 0.6)}${box('M-40,250 H1240 V900 H-40Z', PALE, 4)}${line(list(18, (i) => `M${((i * 233) % 1240) - 30},${280 + ((i * 67) % 360)} q20,-12 40,0 q20,12 40,0 `), 5, MID)}${teo([[270, 380], [1010, 390]], (x, y, i) => boat(x, y, 0.62, { g: sil(K, army(3, -70, 60, -30, 0.44, { pose: 'stand' })) }))}${boat(600, 620, 1.35, { g: `${sil(K, sol(0)(-110, -26, 0.62, { view: 'side', arm: [50, 20], hold: line('M10,-120 L-10,120', 8) }))}${flagT(-50, -30, 0.66, RED)}${yundeok(40, -26, 0.72, { view: 'q', mood: 'calm', arm: [64, -10] })}` })}`),
    // 7 강가에 세우는 진
    S(6, 6, 'day', [0.4, 0.35], () => `${peaks(270, 6, MID, 150, 0.6)}${box('M-40,270 H1240 V380 H-40Z', PALE, 4)}${ground(390)}${fortW(860, 520, 0.8, { w: 380 })}${folkM(1)(650, 620, 0.9, { view: 'side', pose: 'push', arm: [62, 20], arm2: [60, 30] })}${rect(705, 550, 70, 66, PALE, 5)}${folkM(4)(1010, 620, 0.9, { view: 'side', pose: 'walk', back: rect(-56, 0, 40, 56, PALE, 5) }, -1)}${yundeok(270, 655, 1.55, { n: 1, view: 'q', mood: 'talk', arm: [80, -14], arm2: [34, 66] })}`),
    // 8 압록강 상류의 네 군
    S(7, 7, 'day', [0.45, 0.4], () => `${mapNorth(four.map(([x, y]) => fortM(x, y + 20, 1.15, L)).join(''))}`),
    // 9 눈 내리는 두만강 가의 김종서
    S(8, 8, 'winter', [0.4, 0.35], () => `${peaks(300, 6, MID, 170, 0.55)}${box('M-40,300 C300,280 800,330 1240,290 V400 H-40Z', PALE, 4)}${box('M-40,400 H1240 V900 H-40Z', L, 4)}${jongseo(360, 545, 1.35, { n: 1, view: 'q', mood: 'calm', brow: 'mad', arm: [30, 60], arm2: [34, 66] })}${sil(MID, sol(0)(780, 536, 0.95, { view: 'back', arm: [40, 24], hold: spearT(230, 140) }))}${flagT(980, 536, 1.1, RED)}${rect(-40, 530, 1300, 200, PALE, 6)}${line('M-40,580 H1240 M-40,630 H1240 M60,530 v50 M220,530 v50 M380,530 v50 M540,530 v50 M700,530 v50 M860,530 v50 M1020,530 v50 M140,580 v50 M300,580 v50 M460,580 v50 M620,580 v50 M780,580 v50 M940,580 v50 M1100,580 v50', 3, MID)}${list(14, (i) => rect(-30 + i * 94, 500, 62, 36, PALE, 5))}${snow(46)}`),
    // 10 두만강 가의 여섯 진
    S(10, 10, 'day', [0.7, 0.4], () => `${mapNorth(`${six.map(([x, y]) => fortM(x, y + 16, 0.82, L)).join('')}`)}`),
    // 11 북으로 가는 수레
    S(11, 11, 'winter', [0.6, 0.35], () => `${peaks(360, 5, MID, 260, 0.6)}${box('M-40,420 C300,390 800,440 1240,400 V900 H-40Z', L, 5)}${dim(sil(MID, list(8, (i) => folkM(i)(1130 - i * 62, 440 + i * 6, 0.36 + i * 0.02, { view: 'side', pose: 'walk', lean: 10 }))), 0.85)}${cart(300, 640, 0.95)}${G(600, 645, ox(0, 0, 0.85))}${folkM(0)(760, 640, 1.1, { view: 'side', pose: 'walk', lean: 10, arm: [44, 30], back: '' })}${folkF(1)(900, 645, 1.05, { view: 'side', pose: 'walk', lean: 10, arm: [34, 40], hold: pack(4, 30, 0.6) })}${doll('', { kid: 1, c: PALE, c2: L, hair: 'braid' })(1000, 645, 0.95, { view: 'side', pose: 'walk' })}${snow(40)}`),
    // 12 고향을 떠나며
    S(12, 12, 'dusk', [0.4, 0.4], () => `${ridge(270, MID, 0.4)}${ground(440)}${choga(900, 560, 1.3)}${line('M820,560 h160', 6)}${willow(1100, 580, 1.1, -1)}${baek(360, 650, 1.6, { n: 1, view: 'q', mood: 'sad', arm: [20, 80], arm2: [40, 60] })}${pack(210, 650, 1.2)}${mk('', { fem: 1, hair: 'jjok', c: L, c2: MID, old: 1, hc: MID })(640, 640, 1.3, { view: 'back', hd: 12 })}`),
    // 13 땅과 벼슬
    S(14, 14, 'day', [0.5, 0.35], () => `${room(cols(490, [70]), { y: 490 })}${off(0)(300, 650, 1.4, { view: 'q', mood: 'calm', arm: [70, 24], arm2: [60, 34], hold: paper(-6, -36, 64, 80, { n: 3, seal: 1 }) })}${baek.with({ hat: beonggeoji, c: TAN, patch: 0, thin: 0 })(600, 650, 1.35, { view: 'q', mood: 'smile', hd: 12, arm: [50, 34], arm2: [44, 40] }, -1)}${rect(760, 60, 400, 380, L, 7)}${G(960, 400, `${ox(-60, 0, 0.55)}${sack(110, 0, 0.8)}${sprout(-140, -10, 1)}${choga(60, -120, 0.55)}`)}`),
    // 14 반대하는 대신들과 임금
    S(15, 15, 'dusk', [0.4, 0.35], () => `${room(cols(490, [1130]), { y: 490 })}${throne(330, 480, 1.15, sejong(0, -62, 0.98, { n: 1, view: 'q', pose: 'stool', mood: 'calm', brow: 'mad', arm: [50, 40], arm2: [34, 76] }))}${teo([[700, 640, 1], [840, 655, 2], [980, 640, 3], [1090, 655, 0]], (x, y, i) => off(i + 1)(x, y, 1.25, { view: 'q', mood: ['worry', 'talk', 'worry', 'sad'][i], brow: 'sad', arm: [50, 20 + i * 8], arm2: [40, 50] }, -1))}`),
    // 15 터전을 떠나는 여진 사람들
    S(18, 18, 'winter', [0.65, 0.4], () => `${peaks(320, 6, MID, 180, 0.6)}${box('M-40,400 C300,380 800,430 1240,390 V900 H-40Z', L, 5)}${dim(hutJ(220, 530, 1.1), 0.8)}${jur(0)(700, 640, 1.25, { view: 'back', hd: 10, arm: [36, 50], hold: line('M0,-80 V120', 7) })}${jur(1)(830, 645, 1.2, { view: 'q', mood: 'sad', arm: [30, 40], arm2: [36, 46] }, -1)}${jurK(930, 645, 1.05, { view: 'back', hd: 8 })}${G(1080, 630, horse(MID, { walk: 0 }) + pack(-20, -146, 0.9), 0.9)}${snow(36)}`),
    // 16 버려진 네 군
    S(20, 20, 'dusk', [0.5, 0.35], () => `${peaks(330, 6, MID, 200, 0.6)}${ground(430)}${dim(fortW(600, 560, 1.15, { open: 1, w: 400, c: TAN }), 0.75)}${weeds(570, 22, 1.7, 60, 1140, MID)}${weeds(620, 16, 1.6, 0, 1200, K)}${line('M300,640 L300,470 M300,470 l54,26', 9)}${bird(860, 140, 1.2)}${bird(930, 116, 1)}`),
    // 17 남은 여섯 진의 봉화
    S(21, 21, 'night', [0.7, 0.35], () => `${night(36, 230)}${peaks(420, 5, K, 260, 0.6)}${teo([[330, 176], [590, 210], [850, 242], [1110, 166]], (x, y) => `${aura(x, y - 30, 80, 0.8)}${rect(x - 16, y - 14, 32, 34, PALE, 4)}${flame(x, y - 14, 1.2)}`)}${ground(480, MID)}${fortW(560, 640, 1.25, { w: 480, c: K })}${teo([[150, 470], [960, 470]], (x, y, i) => sil(K, sol(i)(x, y, 0.62, { view: 'q', arm: [40, 24], hold: spearT(230, 140) })))}`),
    // 18 뒷날의 김종서
    S(23, 23, 'late', [0.6, 0.4], () => `${gateK(820, 560, 2, { c: MID })}${ground(560, MID)}${lampB(610, 250, 0.9)}${kim({ bc: TAN, bcol: MID, old: 1 })(400, 650, 1.5, { view: 'back', hd: 6 })}${teo([[540, 610], [640, 640], [300, 600]], (x, y, i) => G(x, y, box('M0,0 q-14,-14 0,-30 q18,14 0,30Z', TAN, 3), 1.2, 1, i * 60))}`),
    // 19 사람이 사는 국경
    S(24, 24, 'day', [0.5, 0.35], () => `${peaks(260, 6, MID, 150, 0.55)}${box('M-40,260 C300,240 800,290 1240,250 V340 C800,380 300,330 -40,350Z', PALE, 4)}${furrows(400)}${fortW(980, 400, 0.42, { w: 340 })}${teo([[200, 420], [420, 410], [640, 414]], (x, y) => choga(x, y, 0.5))}${folkM(1)(330, 645, 1.1, { view: 'side', pose: 'stoop', arm: [50, 60], hold: line('M-20,-30 L30,40', 8) })}${folkF(1)(560, 640, 1.05, { view: 'q', mood: 'smile', arm: [30, 40], hold: pack(0, 24, 0.5) })}${doll('', { kid: 1, c: PALE, c2: L, hair: 'braid' })(860, 640, 1, { view: 'side', pose: 'run', mood: 'laugh', arm: [50, -20] })}`),
    // 20 네 군과 여섯 진
    S(25, 25, 'dawn', [0.5, 0.4], () => `${mapNorth(`${four.map(([x, y]) => fortM(x, y + 20, 0.9, TAN)).join('')}${six.map(([x, y]) => fortM(x, y + 16, 0.82, L)).join('')}`)}`),
  ];
};
