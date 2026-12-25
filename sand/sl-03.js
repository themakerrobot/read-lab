// 태종과 왕자의 난(조선왕조실록 3). 단계마다 시작하는 본문 줄 번호. 1392~1418년 한양과 개경. 나란히 걸린 활, 갈라진 길, 사관의 붓
// 이방원 — 홀쭉한 볼, 매부리코, 짙은 눈썹, 뻗친 콧수염과 염소수염, 밤색 단령(왕이 된 뒤 익선관과 밤색 곤룡포) / 태조 — 1·2화와 같음(검은 곤룡포, 바랜 긴 수염)
// 이방간 — 넓은 얼굴, 검은 구레나룻, 누런 단령 / 방석 — 앳된 아이 / 정종 — 둥근 얼굴, 짧은 수염, 옅은 옷 / 세종 — 둥근 얼굴, 넉넉한 몸
import joseon from './kit-joseon.js';
export default (k) => {
  const J = joseon(k), { K, L, RED, G, TAN, MID, PALE, line, box, rect, dot, list, dim, think, pine, ridge, room, flame, snow, sil, bust, aura, beam, choga, S, mk, jeon, ikseon, deskK, openBook, brushT, paper, flagT, spearT, sword, ground, dustT, pane, giwa, gateK, bigWall, horse, rides, folkM, folkF, dang } = J;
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
  const TJ = { w: 24.5, ch: 29, jaw: 0.75, brow2: 1, beard: 'tash long', bw: 28 };
  const taejo = king('태조', K, { ...TJ, bc: TAN, bcol: MID, old: 1 });
  const TW = { w: 21, ch: 30, jaw: 0.5, thin: 1, brow2: 1, beard: 'jebi goat', nose: 'hook' };
  const wonS = lord('이방원', MID, TW);
  const wonA = gen('이방원', K, TW, K);
  const taejong = king('이방원', MID, TW);
  // ── 여러 편에 나오는 신하 ──
  const dojeon = lord('정도전', TAN, { w: 25, ch: 27, jaw: 0.5, fat: 0.6, beard: 'tash goat', brow2: 1 });
  const sagwan = lord('', PALE, { w: 20, ch: 27, jaw: 0.1 });
  // ── 궁궐과 물건 ──
  const roof = J.roof;
  // 근정전: 두 단 월대 위의 두 층 전각
  const geun = (x, y, s = 1, { c = MID, lit = 0 } = {}) => G(x, y, `${rect(-400, -34, 800, 34, L, 4)}${rect(-340, -66, 680, 32, L, 4)}${line(`${list(17, (i) => `M${-392 + i * 49},-34 v-14 `)}${list(14, (i) => `M${-332 + i * 51},-66 v-14 `)}M-396,-46 H396 M-336,-78 H336`, 4)}${rect(-250, -186, 500, 120, PALE, 5)}${list(5, (i) => pane(-238 + i * 98, -176, 84, 106, { lit }))}${line(list(6, (i) => `M${-250 + i * 100},-66 V-186 `), 14)}${line(list(6, (i) => `M${-250 + i * 100},-66 V-186 `), 6, RED)}${roof(330, -178, 84, 214, 24, c, PALE)}${rect(-196, -304, 392, 46, PALE, 5)}${line(list(9, (i) => `M${-180 + i * 45},-304 v44 `), 4, MID)}${roof(270, -296, 96, 170, 24, c, PALE)}${rect(-40, -306, 80, 28, K, 3)}${line('M-24,-292 h12 M-6,-292 h12 M12,-292 h12 M-18,-299 v14 M0,-299 v14 M18,-299 v14', 3, L)}${box('M-70,0 L-46,-66 H46 L70,0Z', L, 4)}${line('M-24,0 L-16,-66 M24,0 L16,-66 M-62,-20 H62 M-55,-42 H55', 3, MID)}`, s);
  // 일월오봉도 병풍과 어좌(앉은 이는 g)
  const throne = (x, y, s = 1, g = '') => G(x, y, `${rect(-210, -390, 420, 330, PALE, 6)}${box('M-206,-64 V-130 L-160,-190 L-116,-120 L-66,-220 L-34,-160 L0,-270 L34,-160 L66,-220 L116,-120 L160,-190 L206,-130 V-64Z', TAN, 4)}${dot(-150, -300, 21, L, 4)}${dot(150, -300, 21, TAN, 4)}${line('M-206,-90 q26,-16 52,0 t52,0 t52,0 t52,0 t52,0 t52,0 t52,0 t48,0', 4, MID)}${rect(-230, -400, 460, 14, MID, 4)}${rect(-130, -60, 260, 60, MID, 5)}${line('M-110,-44 H110 M-110,-20 H110', 3, TAN)}${g}`, s);
  const cols = (y = 540, xs = [70, 1130]) => `${line(xs.map((a) => `M${a},-20 V${y} `).join(''), 44)}${line(xs.map((a) => `M${a},-20 V${y} `).join(''), 30, MID)}${xs.map((a) => rect(a - 34, y - 14, 68, 20, L, 4)).join('')}`;
  const night = (n = 40, y = 330) => list(n, (i) => dot((i * 197 + 60) % 1200, 20 + ((i * 113) % y), 3 + (i % 4), L));
  // 붓과 사초를 앞에 둔 사관. f 방향
  const bow = (x, y, s = 1, r = 0, slack = 0) => G(x, y, `${line(slack ? 'M-22,-150 Q-70,-60 -30,20 Q-66,90 -22,150' : 'M-22,-150 L-22,150', 4)}${line('M-22,-150 C-10,-172 14,-150 24,-96 C32,-50 2,-30 2,0 C2,30 32,50 24,96 C14,150 -10,172 -22,150', 17)}${line('M-22,-150 C-10,-172 14,-150 24,-96 C32,-50 2,-30 2,0 C2,30 32,50 24,96 C14,150 -10,172 -22,150', 8, TAN)}${line('M2,-18 V18', 14, RED)}`, s, 1, r);
  // 성벽과 문루
  const fortW = (x, y, s = 1, { w = 420, h = 130, open = 0, c = MID } = {}) => G(x, y, `${rect(-w, -h, 2 * w, h, PALE, 5)}${line(list(3, (r) => `M${-w},${-24 - r * 32} H${w} ${list(Math.floor(w / 32), (i) => `M${-w + 24 + (r % 2) * 32 + i * 64},${-24 - r * 32} v-32 `)}`), 3, MID)}${list(Math.floor(w / 27), (i) => (Math.abs(-w + i * 54 + 20) < 130 ? '' : rect(-w + i * 54, -h - 26, 40, 26, PALE, 4)))}${rect(-130, -h - 20, 260, h + 20, TAN, 5)}${box(`M-46,0 V-70 Q0,-116 46,-70 V0Z`, open ? L : K, 5)}${line([-1, -0.34, 0.34, 1].map((q) => `M${q * 96},${-h - 20} v-54 `).join(''), 11)}${rect(-104, -h - 34, 208, 14, MID, 3)}${roof(156, -h - 70, 66, 96, 20, c, PALE)}`, s);
  const teo = (pts, g) => pts.map((p, i) => g(p[0], p[1], i)).join('');
  const peaks = (y, n = 5, c = MID, h = 190, o = 0.8) => dim(list(n, (i) => { const w = 1300 / n, X = -60 + i * w, H = h * (0.7 + ((i * 37) % 10) / 24); return box(`M${X - 60},${y} L${X + w * 0.3},${y - H * 0.7} L${X + w * 0.5},${y - H} L${X + w * 0.72},${y - H * 0.62} L${X + w + 60},${y}Z`, c, 4); }), o);
  const bangan = lord('이방간', TAN, { w: 25, ch: 27, jaw: 0.8, brow2: 1, beard: 'full', bw: 28 });
  const banganA = gen('이방간', TAN, { w: 25, ch: 27, jaw: 0.8, brow2: 1, beard: 'full' }, K);
  const seok = mk('', { kid: 1, top: 'turu', c: PALE, c2: L, hat: ikseon }, { sl: PALE, ov: ryong(PALE), ovB: ryongB });
  const jeongjong = king('', PALE, { w: 24, ch: 26, jaw: 0.5, beard: 'tash' });
  const chung = lord('', TAN, { w: 24, ch: 24, jaw: 0.3, brow2: 1, fat: 0.4, hat: ikseon });
  const horseG = (x, y, s, c = MID, o = {}, f = 1, r = 0) => G(x, y, horse(c, { saddle: 1, walk: 0, ...o }), s, f, r);
  return [
    // 1 막내가 앉은 세자 자리
    S(0, 0, 'day', [0.5, 0.35], () => `${rect(-40, -40, 1280, 560, PALE, 0.1)}${cols(470, [80, 1120])}${throne(600, 460, 1.15, `${taejo(-56, -62, 0.86, { view: 'q', pose: 'stool', mood: 'faint', arm: [44, 50], arm2: [30, 76] })}${seok(70, -58, 0.8, { view: 'front', mood: 'smile' })}`)}${ground(480)}${teo([[150, 640], [280, 655], [900, 655], [1030, 640]], (x, y, i) => off(i + 1)(x, y, 1.1, { view: 'back', hd: i % 2 ? 10 : 0 }))}`),
    // 2 뒤로 밀려난 왕자들
    S(2, 2, 'dusk', [0.35, 0.35], () => `${dim(geun(860, 470, 0.72), 0.75)}${ground(480)}${sil(MID, off(1)(120, 610, 1, { view: 'q', hd: 8 }) + off(3)(250, 600, 1.02, { view: 'q' }) + bangan(1090, 620, 1.05, { view: 'q' }, -1))}${wonS(470, 660, 1.6, { n: 1, view: 'q', mood: 'glare', look: [1, 0], arm: [20, 78], arm2: [30, 74] })}`),
    // 3 거두어 가는 무기
    S(4, 4, 'day', [0.6, 0.35], () => `${giwa(860, 470, 1.15, { w: 230, n: 4, open: 1 })}${ground(480)}${G(470, 640, `${line('M-120,-10 H120 M-120,-130 H120 M-110,0 V-150 M110,0 V-150', 12)}${list(5, (i) => G(-80 + i * 40, -10, `${line('M0,0 V-240', 8)}${box('M0,-286 L10,-250 L0,-238 L-10,-250Z', L, 3)}`))}`)}${teo([[700, 640], [810, 650], [920, 640]], (x, y, i) => sol(i)(x, y, 1.05, { view: 'side', pose: 'walk', mood: 'sad', arm: [44, 30], hold: i === 1 ? '' : spearT(230, 130) }, -1))}${dojeon(230, 650, 1.35, { view: 'q', mood: 'flat', arm: [70, 10], hold: paper(-6, -40, 56, 74, { n: 3, seal: 1 }) })}${wonS(1100, 640, 1.2, { view: 'q', mood: 'glare', arm: [20, 80] }, -1)}`),
    // 4 1398년 여름밤
    S(5, 5, 'night', [0.6, 0.35], () => `${night(30, 200)}${geun(860, 420, 0.5, { c: K })}${bigWall(560, 130)}${G(860, 560, gateK(0, 0, 1.15, { open: 1 }))}${ground(556, MID)}${sil(K, army(6, 80, 74, 610, 0.86, {}))}${sil(K, rides(640, 640, 0.95, wonA, {}))}${teo([[120, 330], [270, 340], [420, 326]], (x, y) => `${aura(x, y, 80, 0.8)}${flame(x, y, 1.4)}`)}`),
    // 5 비어 버린 세자의 방
    S(6, 6, 'late', [0.6, 0.35], () => `${room(`${pane(700, 60, 330, 390, {})}`, { night: 1, y: 510 })}${beam(700, 440, 300, 220, -160, 0.35)}${dang(420, 610, 1.2)}${G(420, 578, ikseon, 1.7)}${G(690, 640, `${line('M-54,0 Q-58,-36 -30,-40 M54,0 Q58,-36 30,-40', 8)}${horseG(0, -4, 0.42, TAN)}`)}${deskK(200, 640, 1.1, openBook(0, -54, 1.2))}`),
    // 6 서로 겨눈 칼을 보는 아버지
    S(7, 7, 'dusk', [0.5, 0.4], () => `${ridge(420, MID, 0.4)}${ground(520)}${sil(MID, geun(840, 520, 0.42))}${G(610, 640, sword, 1.7, 1, 52)}${G(1090, 640, sword, 1.7, 1, -52)}${bust(taejo, 320, 390, 2.9, { n: 1, view: 'q', mood: 'sad', eyes: 'low', arm: [6, 92], arm2: [2, 92] })}`),
    // 7 넘겨준 옥새, 개경으로 돌아가는 길
    S(8, 8, 'dawn', [0.5, 0.35], () => `${room(cols(500, [70, 1130]), { y: 500 })}${taejo(400, 650, 1.5, { view: 'q', mood: 'sad', hd: 8, arm: [60, 30], arm2: [56, 40], hold: `${rect(-10, -12, 66, 34, RED, 4)}${box('M6,-12 Q22,-40 42,-12Z', TAN, 4)}` })}${jeongjong(800, 650, 1.45, { view: 'q', mood: 'worry', arm: [50, 40], arm2: [44, 48] }, -1)}`),
    // 8 넷째의 야심
    S(10, 10, 'dusk', [0.35, 0.4], () => `${room(pane(730, 80, 300, 414, { lit: 1 }), { y: 500 })}${sil(MID, off(2)(890, 494, 1.05, { view: 'side', lean: 10, arm: [50, 0] }, -1))}${line('M730,204 h300 M730,349 h300 M805,80 v414 M880,80 v414 M955,80 v414', 3, MID)}${bangan(420, 650, 1.65, { n: 1, view: 'q', mood: 'angry', arm: [44, 20], arm2: [40, 60], hold: G(0, 10, sword, 0.9, 1, 20) })}`),
    // 9 개경 거리에서 부딪친 형제
    S(12, 12, 'winter', [0.5, 0.35], () => `${ridge(220, MID, 0.35)}${teo([[130, 420], [380, 410], [820, 410], [1080, 420]], (x, y) => choga(x, y, 0.6))}${ground(440, L)}${army(5, 40, 70, 560, 0.72, { pose: 'run' })}${army(5, 890, 70, 560, 0.72, { pose: 'run', sc: MID }, -1)}${rides(400, 645, 1.0, wonA, { mood: 'angry', mouth: 'flat', arm: [70, -20], hold: G(0, 0, sword, 0.8, 1, 50) }, { c: K, run: 1 })}${rides(810, 645, 1.0, banganA, { mood: 'angry', mouth: 'flat', arm: [70, -20], hold: G(0, 0, sword, 0.8, 1, 50) }, { c: TAN, run: 1 }, -1)}${snow(26)}`),
    // 10 귀양 가는 형
    S(13, 13, 'winter', [0.65, 0.35], () => `${ridge(230, MID, 0.4)}${ground(400, L)}${box('M500,900 C620,660 820,560 780,400 L830,398 C900,540 800,700 860,900Z', PALE, 4)}${bangan(790, 520, 0.8, { view: 'back', hd: 12 })}${sil(MID, sol(0)(710, 500, 0.7, { view: 'back' }) + sol(1)(880, 500, 0.7, { view: 'back' }))}${wonS(270, 655, 1.45, { view: 'back', hd: 4 })}${pine(1080, 620, 1)}${snow(22)}`),
    // 11 왕위에 오른 이방원
    S(14, 14, 'day', [0.5, 0.35], () => `${room('', { y: 500 })}${throne(600, 520, 1.45, taejong(0, -62, 0.92, { n: 1, view: 'front', pose: 'stool', mood: 'calm', arm: [30, 76], arm2: [-30, 76] }))}${line('M70,-20 V500 M1130,-20 V500', 34, MID)}`),
    // 12 나라의 군대, 다시 한양으로
    S(15, 15, 'dawn', [0.6, 0.3], () => `${dim(box('M330,330 L440,170 L560,90 L640,140 L720,110 L900,330Z', MID, 5), 0.7)}${geun(620, 400, 0.6)}${fortW(620, 520, 0.95, { open: 1, w: 640 })}${ground(516)}${sil(MID, army(4, 60, 62, 580, 0.7, {}))}${teo([[330, 600], [390, 640]], (x, y) => flagT(x, y, 0.9, RED))}${rides(470, 650, 0.95, taejong, { mood: 'calm' }, { c: K })}${sil(MID, army(4, 830, 70, 600, 0.72, { view: 'back', pose: 'stand' }))}`),
    // 13 함흥 가는 길: 멀어진 아버지와 아들
    S(16, 16, 'winter', [0.4, 0.35], () => `${peaks(380, 6, MID, 240, 0.7)}${ground(370, L)}${giwa(980, 440, 0.6, { w: 170, n: 3 })}${sil(K, taejo(880, 450, 0.42, { view: 'back' }))}${line('M860,470 C600,480 760,560 460,580 C300,590 260,640 160,720', 26, PALE)}${sil(K, rides(560, 560, 0.5, off(1), {}, {}))}${taejong(200, 655, 1.35, { view: 'back', hd: 6 })}${snow(28)}`),
    // 14 전설은 부풀고: 연기 속 화살
    S(17, 17, 'dusk', [0.5, 0.4], () => `${folkM(2)(300, 645, 1.4, { view: 'q', pose: 'sit', mood: 'talk', arm: [60, -20], arm2: [40, 60] })}${sil(K, folkM(1)(90, 650, 1.05, { view: 'back', pose: 'sit' }) + folkF(1)(500, 655, 1.05, { view: 'back', pose: 'sit' }))}${think(860, 260, 200, `${dim(sil(K, rides(-40, 120, 0.62, off(1), {}, { run: 1 })), 0.85)}${bow(130, -20, 0.62, 180)}${line('M110,-20 H20 M20,-20 l16,-9 M20,-20 l16,9', 6, RED)}`, [430, 330], 270)}`),
    // 15 사냥터에서 말에서 떨어지다
    S(19, 19, 'day', [0.5, 0.3], () => `${ridge(230, MID, 0.35)}${ground(440)}${pine(120, 520, 1.1)}${horseG(790, 600, 1.15, MID, { run: 1 }, 1, -8)}${taejong(430, 640, 1.3, { view: 'q', pose: 'sit', mood: 'tight', lean: -14, arm: [34, 70], arm2: [-40, 60] })}${dustT(520, 640)}${bow(300, 640, 0.6, 80)}${sagwan(1130, 640, 1.05, { view: 'q', mood: 'calm', arm: [44, 30], hold: paper(-10, -40, 50, 64, { n: 3 }) }, -1)}`),
    // 16 그 말까지 적는 붓
    S(21, 21, 'day', [0.45, 0.45], () => `${G(640, 560, `${rect(-300, -400, 420, 400, L, 7)}${line(list(5, (i) => `M${70 - i * 74},-364 v${[320, 300, 330, 250, 130][i]} `), 13, K)}${line(list(5, (i) => list(6, (j) => `M${52 - i * 74},${-350 + j * 46} h36 `)).replace(/M-262,-(166|120|212|258) h36 /g, ''), 7, K)}`)}${brushT(376, 440, 1.7, 28)}${taejong(990, 660, 1.45, { n: 1, view: 'q', mood: 'worry', brow: 'mad', mouth: 'flat', arm: [-20, 50], arm2: [30, 74] }, -1)}`),
    // 17 꺾인 외척의 세력
    S(24, 24, 'late', [0.4, 0.4], () => `${giwa(420, 520, 1.45, { w: 220, n: 4, roofC: MID })}${ground(520, MID)}${G(860, 640, `${line('M0,0 C-10,-70 10,-120 0,-180 M0,-110 C40,-130 70,-160 84,-200', 26)}${box('M-14,-176 L-4,-206 L4,-190 L14,-204 L16,-172Z', PALE, 3)}`)}${G(990, 640, `${line('M-60,-10 C20,-40 100,-20 180,-50 M60,-28 L110,-80 M110,-34 l50,20', 18)}`)}${teo([[950, 560], [1040, 540], [1100, 600], [900, 610]], (x, y) => box(`M${x},${y} q-14,-12 0,-26 q16,12 0,26Z`, TAN, 3))}${mk('', { fem: 1, hair: 'jjok', c: MID, c2: K, w: 21 })(600, 655, 1.3, { view: 'back', hd: 14 })}`),
    // 18 셋째에게
    S(25, 25, 'dawn', [0.6, 0.35], () => `${rect(-40, -40, 1280, 560, PALE, 0.1)}${cols(470, [80, 1120])}${ground(480)}${G(600, 480, `${list(4, (i) => rect(-330 + i * 50, -i * 28, 660 - i * 100, 28, i % 2 ? PALE : L, 4))}`)}${taejong(520, 396, 1, { view: 'q', mood: 'faint', arm: [66, 20], arm2: [60, 30], hold: `${rect(-10, -12, 60, 30, RED, 4)}${box('M6,-12 Q20,-36 36,-12Z', TAN, 4)}` })}${chung(720, 396, 1, { view: 'q', mood: 'calm', hd: 8, arm: [44, 40], arm2: [40, 46] }, -1)}${sil(MID, lord('', K, { w: 22 })(1020, 640, 1.15, { view: 'back', pose: 'walk' }))}${teo([[130, 640], [270, 655]], (x, y, i) => off(i)(x, y, 1.05, { view: 'back', hd: 14 }))}`),
  ];
};
