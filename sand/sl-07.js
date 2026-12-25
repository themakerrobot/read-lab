// 단종과 계유정난(조선왕조실록 7). 단계마다 시작하는 본문 줄 번호. 1452~1457년 한양 궁궐과 영월. 너무 큰 어좌, 떨어진 편지, 꺼지는 촛불, 강물이 휘감은 솔숲
// 단종 — 열두 살 앳된 얼굴, 작은 몸, 익선관과 붉은 곤룡포(귀양 뒤 흰옷) / 수양(세조) — 모난 턱, 벌어진 어깨, 뻗친 콧수염과 긴 수염, 검은 단령 / 김종서 — 6화와 같은 얼굴, 희끗한 긴 수염
// 한명회 — 마르고 구부정한 몸, 뾰족한 턱, 성긴 염소수염, 유건과 누런 도포 / 안평대군 — 갸름한 얼굴, 옅은 도포, 붓
import joseon from './kit-joseon.js';
export default (k) => {
  const J = joseon(k), { K, L, RED, G, TAN, MID, PALE, line, box, rect, dot, list, dim, pine, ridge, room, candle, bird, sil, aura, gloom, moonT, steamT, deung, bowl, soban, S, mk, topknot, jeon, yugeon, ikseon, dopo, dopoB, books, deskK, openBook, brushT, paper, inkset, lampB, spearT, tomb, ground, seaT, boat, pane, giwa, wallK, gateK, screen, bigWall, folkM, dang } = J;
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
  const sol = (i) => mk('', { top: 'vest', cv: [K, MID][i % 2], c: [PALE, TAN][i % 2], c2: L, hat: jeon, w: 21 + (i % 2) * 2, beard: ['tash', '', 'goat', ''][i % 4] });
  // ── 이어서 나오는 임금(편마다 같음) ──
  const munjong = lord('', K, { w: 23, ch: 26, jaw: 0.3, brow2: 1, beard: 'tash', hat: ikseon });
  const SY = { w: 25, ch: 30, jaw: 1, brow2: 1, beard: 'jebi long', bw: 29 };
  const suyang = lord('수양', K, SY);
  const danjong = king('단종', RED, { w: 20.5, ch: 23, jaw: 0.1, leg: 52, tor: 80, bw: 20, hs: 0.98 });
  // ── 여러 편에 나오는 신하 ──
  const kim = (v = {}) => lord('김종서', MID, { w: 23, ch: 27, jaw: 0.8, leg: 56, tor: 90, nose: 'big', brow2: 1, beard: 'tash long', bc: v.bc || K, ...v });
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
  const writer = (x, y, s, o = {}, f = 1) => `${sagwan(x, y, s, { view: 'q', pose: 'sit', hd: 12, mood: 'calm', look: [0.4, 1], arm: [46, 52], arm2: [40, 74], hold: brushT(0, 6, 0.42, 14), ...o }, f)}${deskK(x + f * 74 * s, y + 6, s * 0.86, openBook(0, -54, 1.1))}`;
  // 성벽과 문루
  const teo = (pts, g) => pts.map((p, i) => g(p[0], p[1], i)).join('');
  const peaks = (y, n = 5, c = MID, h = 190, o = 0.8) => dim(list(n, (i) => { const w = 1300 / n, X = -60 + i * w, H = h * (0.7 + ((i * 37) % 10) / 24); return box(`M${X - 60},${y} L${X + w * 0.3},${y - H * 0.7} L${X + w * 0.5},${y - H} L${X + w * 0.72},${y - H * 0.62} L${X + w + 60},${y}Z`, c, 4); }), o);
  const MH = { w: 19.5, ch: 31, jaw: 0, thin: 1, beard: 'tash goat', brow2: 1 };
  const myeong = mk('한명회', { top: 'gown', c: TAN, c2: TAN, flare: 13, bw: 23, hat: yugeon, ...MH }, { sl: TAN, ov: dopo(TAN, K, '', 98, 21), ovB: dopoB(TAN, K, '', 98, 21) });
  const kimO = kim({ bc: TAN, bcol: MID, old: 1 });
  const anp = mk('', { top: 'gown', c: PALE, c2: PALE, flare: 13, bw: 23, hat: topknot, w: 21, ch: 27, beard: 'goat' }, { sl: PALE, ov: dopo(PALE, MID, '', 98, 21), ovB: dopoB(PALE, MID, '', 98, 21) });
  const danW = mk('단종', { top: 'gown', c: L, c2: L, flare: 12, w: 20.5, ch: 24, jaw: 0.1, leg: 56, tor: 86, bw: 21, hat: topknot }, { sl: L, ov: dopo(L, MID, '', 86, 19), ovB: dopoB(L, MID, '', 86, 19) });
  const hammer = `${line('M0,60 V-60', 10)}${dot(0, -74, 24, MID, 5)}`;
  // 청령포: 강이 휘감은 솔숲
  const bend = (g = '') => `${peaks(260, 6, MID, 200, 0.7)}${box('M-40,250 H1240 V900 H-40Z', TAN, 4)}${box('M-40,330 C200,270 860,250 1030,350 C1150,430 1040,560 760,600 C520,630 240,620 -40,690 V600 C200,560 560,560 740,530 C900,500 960,430 880,380 C740,310 260,350 -40,420Z', PALE, 5)}${line('M60,352 h70 M330,316 h90 M640,306 h80 M940,350 l40,24 M960,470 l-30,30 M700,570 h-80 M420,592 h-90 M150,620 h-80', 4, MID)}${teo([[330, 500], [430, 470], [540, 510], [640, 460], [740, 490]], (x, y, i) => pine(x, y, 0.72 + (i % 2) * 0.12))}${g}`;
  return [
    // 1 달밤의 궁궐
    S(0, 0, 'night', [0.4, 0.35], () => `${night(30, 200)}${moonT(260, 130, 44)}${geun(720, 560, 1, { c: K, lit: 0 })}${ground(560, MID)}${bigWall(720, 90)}`),
    // 2 몸이 약한 문종
    S(1, 1, 'dusk', [0.45, 0.45], () => `${room(`${screen(560, 480, 1.3, 6)}`, { y: 500 })}${dang(480, 640, 1.5)}${munjong(460, 610, 1.4, { view: 'q', pose: 'sit', hd: 16, mood: 'weary', arm: [34, 68], arm2: [30, 74] })}${G(760, 640, `${soban(0, 0, 1, bowl(0, -56, 1) + steamT(0, -96, 0.8))}`)}${off(1)(1000, 650, 1.35, { view: 'q', pose: 'kneel', mood: 'sad', hd: 14, arm: [36, 70] }, -1)}`),
    // 3 열두 살 임금과 큰 어좌
    S(2, 2, 'day', [0.5, 0.35], () => `${rect(-40, -40, 1280, 560, PALE, 0.1)}${cols(500, [70, 1130])}${throne(600, 490, 1.25, danjong(0, -60, 0.68, { view: 'front', pose: 'stool', mood: 'worry', mouth: 'flat', arm: [18, 72], arm2: [-18, 72] }))}${ground(500)}${teo([[170, 660], [320, 640], [880, 640], [1030, 660]], (x, y, i) => off(i)(x, y, 1.05, { view: 'back', pose: 'kneel', hd: 16 }))}`),
    // 4 나를 잘 도와주시오
    S(3, 3, 'day', [0.45, 0.35], () => `${room(cols(490, [70, 1130]), { y: 490 })}${kimO(300, 650, 1.45, { view: 'q', mood: 'calm', hd: 8, arm: [36, 40], arm2: [40, 46] })}${lord('', TAN, { w: 24, ch: 28, beard: 'tash long', bc: PALE, bcol: MID, old: 1 })(900, 650, 1.45, { view: 'q', mood: 'calm', hd: 8, arm: [36, 40], arm2: [40, 46] }, -1)}${danjong(600, 640, 1.35, { n: 1, view: 'q', mood: 'faint', brow: 'sad', arm: [44, 34], arm2: [38, 48] })}`),
    // 5 기둥 뒤의 숙부
    S(5, 5, 'dusk', [0.7, 0.35], () => `${rect(-40, -40, 1280, 560, PALE, 0.1)}${throne(850, 470, 0.8, danjong(0, -60, 0.72, { view: 'q', pose: 'stool', mood: 'flat', arm: [18, 72] }))}${ground(480)}${kimO(690, 520, 0.72, { view: 'q', arm: [44, 20] })}${off(0)(1030, 520, 0.72, { view: 'q', arm: [44, 20] }, -1)}${suyang(300, 670, 1.75, { view: 'q', mood: 'glare', look: [1, 0], arm: [30, 60], arm2: [34, 66] })}${line('M170,-20 V720', 110)}${line('M170,-20 V720', 94, MID)}`),
    // 6 등잔 밑의 속삭임
    S(6, 6, 'night', [0.5, 0.45], () => `${room('', { night: 1, y: 500 })}${aura(600, 440, 350, 0.95)}${suyang(810, 650, 1.65, { n: 1, view: 'q', pose: 'sit', mood: 'glare', arm: [40, 66], arm2: [30, 74] }, -1)}${myeong(390, 650, 1.6, { n: 1, view: 'q', pose: 'sit', lean: 10, mood: 'talk', arm: [62, 24], arm2: [40, 66] })}${deung(600, 640, 1.35)}`),
    // 7 밤에 찾아온 손님
    S(8, 8, 'night', [0.35, 0.4], () => `${night(16, 120)}${wallK(-20, 1220, 520, 150)}${G(320, 526, gateK(0, 0, 1.75, { open: 1, c: MID }))}${aura(320, 330, 200, 0.85)}${ground(524, MID)}${kimO(340, 620, 1.3, { n: 1, view: 'q', mood: 'calm', brow: 'up', arm: [40, 30], arm2: [36, 50] })}${suyang(740, 650, 1.5, { view: 'q', mood: 'flat', arm: [60, 24], arm2: [30, 70], hold: paper(-20, -26, 34, 50, { n: 2 }) }, -1)}${sil(K, folkM(1)(960, 645, 1.35, { view: 'side', arm: [10, 84], hold: G(0, -20, hammer, 0.8) }, -1) + folkM(0)(1100, 640, 1.35, { view: 'side' }, -1))}`),
    // 8 떨어진 편지와 등
    S(10, 10, 'night', [0.5, 0.35], () => `${moonT(900, 120, 44)}${gateK(300, 460, 1.4, { open: 1, c: K })}${ground(460, MID)}${G(560, 600, `${aura(0, 0, 150, 0.5)}${G(0, 0, `${box('M-60,-30 L50,-46 L60,30 L-46,44Z', L, 5)}${line('M-40,-14 l70,-10 M-38,4 l72,-10 M-34,22 l70,-10', 5, MID)}`)}`)}${G(800, 640, samoE, 1.6, 1, 14)}${aura(1010, 610, 130, 0.5)}${G(980, 590, lampB(0, 0, 1.1), 1, 1, 74)}${dim(sil(K, folkM(1)(860, 470, 0.9, { view: 'side', pose: 'walk', arm: [40, 60] }) + folkM(0)(1010, 466, 0.9, { view: 'side', pose: 'walk' })), 0.55)}`),
    // 9 한 사람씩 들어서는 궁문
    S(11, 11, 'night', [0.6, 0.35], () => `${night(18, 100)}${bigWall(520, 300)}${rect(470, 210, 330, 314, L, 9)}${G(635, 0, roof(300, 200, 100, 210, 24, K, PALE))}${sil(MID, sol(0)(520, 522, 0.95, { view: 'side', arm: [30, 40], hold: spearT(230, 140) }) + sol(1)(750, 522, 0.95, { view: 'side', arm: [30, 40], hold: spearT(230, 140) }, -1))}${ground(520, MID)}${off(1)(636, 560, 0.95, { view: 'back', hd: 6 })}${off(0)(470, 620, 1.1, { view: 'back' })}${off(5)(290, 655, 1.25, { view: 'back' })}${lampB(1010, 250, 1)}`),
    // 10 계유년(닭의 해)
    S(12, 12, 'dawn', [0.6, 0.35], () => `${ridge(330, MID, 0.4)}${dim(sil(MID, geun(260, 480, 0.6)), 0.7)}${wallK(-20, 1220, 640, 150)}${J.rooster(780, 470, 2.2, { c: K })}${bird(1040, 120, 1.1)}`),
    // 11 붓 위에 드리운 그림자
    S(13, 13, 'dusk', [0.4, 0.4], () => `${rect(-40, -40, 1280, 550, PALE, 0.1)}${dim(sil(K, suyang(840, 700, 2.3, { view: 'q', mood: 'glare', arm: [70, 10], arm2: [30, 70] }, -1)), 0.5)}${box('M-40,510 H1240 V900 H-40Z', TAN, 5)}${writer(300, 640, 1.5, { mood: 'worry' })}${books(560, 640, 5, 1.4)}`),
    // 12 안평대군이 떠난 자리
    S(15, 15, 'dusk', [0.6, 0.35], () => `${ridge(230, MID, 0.4)}${seaT(300, PALE)}${boat(820, 430, 0.95, { g: anp(-20, -28, 0.66, { view: 'back', hd: 10 }) + sil(MID, sol(0)(80, -28, 0.62, { view: 'side' })) + sil(MID, folkM(3)(-110, -28, 0.6, { view: 'side', arm: [40, 20], hold: line('M10,-120 L-10,130', 8) })) })}${ground(540)}${deskK(300, 650, 1.6, `${box('M-70,-58 H60 L74,-54 H-80Z', L, 3)}`)}${paper(150, 470, 190, 90, { n: 5 })}${inkset(400, 562, 0.8)}${brushT(470, 640, 0.9, 66)}`),
    // 13 허울뿐인 자리
    S(16, 16, 'day', [0.55, 0.4], () => `${rect(-40, -40, 1280, 560, PALE, 0.1)}${throne(760, 500, 1.35, danjong(0, -60, 0.78, { n: 1, view: 'q', pose: 'stool', mood: 'sad', eyes: 'low', arm: [18, 72] }, -1))}${ground(500)}${suyang(330, 690, 1.95, { view: 'q', mood: 'glare', arm: [40, 50], arm2: [36, 60] })}${teo([[1000, 650], [1110, 640]], (x, y, i) => off(i)(x, y, 1.05, { view: 'q', hd: 12, look: [1, 0], arm: [36, 44] }, -1))}`),
    // 14 옥새를 넘겨주다
    S(18, 18, 'late', [0.5, 0.4], () => `${room(cols(490, [60, 1140]), { y: 490 })}${aura(600, 380, 330, 0.85)}${danjong(390, 650, 1.45, { view: 'q', mood: 'sad', eyes: 'low', hd: 10, arm: [72, 34], arm2: [66, 44], hold: `${rect(-10, -12, 66, 34, RED, 4)}${box('M6,-12 Q22,-40 42,-12Z', TAN, 4)}` })}${suyang(790, 655, 1.6, { view: 'q', mood: 'calm', brow: 'mad', arm: [70, 40], arm2: [60, 50] }, -1)}`),
    // 15 꺼져 가는 촛불들
    S(19, 19, 'night', [0.5, 0.5], () => `${gloom(0.45)}${ground(470, MID)}${list(12, (i) => { const x = i < 7 ? 180 + i * 150 : 250 + (i - 7) * 175, y = i < 7 ? 512 + (i % 2) * 8 : 632 + (i % 2) * 6; return `${candle(x, y, 1.15, i === 3)}${i === 3 ? '' : line(`M${x},${y - 88} q-14,-22 2,-42 q14,-18 0,-40`, 5, PALE)}`; })}`),
    // 16 영월 가는 길
    S(20, 20, 'dawn', [0.5, 0.35], () => `${bend(`${boat(140, 398, 0.62, { g: danW(-10, -28, 0.62, { view: 'back', hd: 8 }) + sil(K, folkM(3)(90, -28, 0.62, { view: 'side', arm: [40, 20], hold: line('M10,-120 L-10,130', 8) })) + sil(MID, sol(0)(-100, -28, 0.6, { view: 'side' })) })}`)}`),
    // 17 솔숲에 남은 빈 마루
    S(21, 21, 'night', [0.35, 0.35], () => `${night(30, 220)}${moonT(300, 140, 46)}${ridge(380, K, 0.55)}${ground(500, MID)}${pine(1010, 640, 1.7)}${pine(150, 610, 1.3)}${giwa(560, 580, 1.15, { w: 190, n: 3, roofC: MID, open: 1 })}${G(560, 640, `${rect(-90, -26, 180, 26, PALE, 4)}${[-22, 14].map((x) => box(`M${x - 14},-28 q0,-16 14,-14 q22,2 24,14Z`, L, 3.4)).join('')}`)}`),
    // 18 여러 갈래로 전해진 이야기
    S(23, 23, 'dusk', [0.5, 0.4], () => `${ridge(230, MID, 0.4)}${ground(330)}${line('M600,330 C600,440 560,470 380,540 C260,590 160,640 100,720 M600,330 C600,440 600,560 590,720 M600,330 C600,440 640,470 820,540 C940,590 1040,640 1100,720', 54)}${line('M600,330 C600,440 560,470 380,540 C260,590 160,640 100,720 M600,330 C600,440 600,560 590,720 M600,330 C600,440 640,470 820,540 C940,590 1040,640 1100,720', 42, PALE)}${teo([[300, 470, 1], [470, 640, 3], [740, 650, 0], [930, 480, 5]], (x, y, i) => folkM(i + 1)(x, y, 0.9, { view: 'q', mood: 'talk', arm: [44, 10] }, i < 2 ? 1 : -1))}`),
    // 19 이름을 되찾은 기록
    S(24, 24, 'day', [0.5, 0.4], () => `${G(330, 330, `${rect(-150, -210, 300, 430, MID, 8)}${rect(-116, -180, 90, 300, TAN, 5)}${line('M-71,-160 v250', 10)}${line('M130,-210 V220', 4)}${line('M-40,120 L120,-120 M-60,30 L60,-160', 3, TAN)}`, 1, 1, -4)}${line('M530,330 h120 M620,300 l34,30 l-34,30', 10, MID)}${G(860, 330, `${rect(-150, -210, 300, 430, L, 8)}${rect(-116, -180, 90, 300, PALE, 5)}${line('M-71,-160 v250', 12, RED)}${line('M130,-210 V220', 4)}${line(list(5, (i) => `M130,${-170 + i * 86} h20 `), 7, RED)}`, 1, 1, 3)}`),
    // 20 솔숲의 능
    S(26, 26, 'day', [0.5, 0.35], () => `${peaks(320, 6, TAN, 190, 0.6)}${box('M-40,900 V470 C200,440 380,330 600,330 C820,330 1000,440 1240,470 V900Z', TAN, 5)}${tomb(600, 360, 1.2, PALE)}${G(600, 640, `${line('M-70,0 V-230 M70,0 V-230', 16, RED)}${line('M-96,-214 H96 M-84,-186 H84', 12, RED)}${line(list(8, (i) => `M${-70 + i * 20},-186 v-76 `), 7, RED)}`, 1)}${teo([[180, 580], [1030, 580], [330, 470], [880, 470]], (x, y) => pine(x, y, 1))}${line('M560,640 L590,500 M640,640 L612,500', 5, MID)}${off(2)(440, 650, 1.05, { view: 'back', hd: 14 })}${off(0)(770, 650, 1.05, { view: 'back', hd: 14 })}`),
  ];
};
