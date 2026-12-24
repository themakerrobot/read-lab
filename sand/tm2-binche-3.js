// 빈처 3화. ko·en: 단계마다 시작하는 본문 줄 번호. 1921년 무렵 경성의 살림집, 이월(음력)의 봄밤과 그 이튿날들
// 나(K, 무명 작가) — 가르마 머리, 홀쭉한 볼, 흰 저고리와 옅은 바지(나들이는 두루마기) / 아내 — 쪽머리, 홀쭉한 볼, 흰 저고리에 밤색 치마(나들이는 온통 흰 당목옷)
// T(은행원) — 짧은 머리, 모난 턱, 밤색 양복 / 처형 — 아내와 같은 얼굴에 살이 오름, 비단 저고리에 붉은 고름, 검은 비단 치마 / 할멈 — 흰 쪽머리에 행주치마 / 장모 — 바랜 쪽머리, 밤색 저고리
import teen from './kit-teen.js';
export default (k) => {
  const T = teen(k), { K, L, RED, A, G, SC, TAN, MID, PALE, line, box, cap, rect, dot, oval, list, dim, doll, bust, cam, alt, sil, ridge, choga, hanji, soban, bowl, rice, greens, aura, shade, gloom, drizzle, moonT, steamT, wallT, gateT, brick, rick, coin, P } = T, C = T;
  const na = doll('나', { hair: 'part', thin: 1, c: L, c2: PALE, w: 21 });
  const naT = na.with({ top: 'turu', c: PALE, c2: L }); // 나들이 두루마기
  const wf = doll('아내', { fem: 1, hair: 'jjok', c: L, c2: MID, thin: 1 });
  const wfO = wf.with({ c2: L, c: L }); // 당목옷
  const wfY = wf.with({ thin: 0, c: PALE, c2: RED }); // 갓 시집온 때
  const tt = doll('T', { top: 'suit', bottom: 'slim', c: MID, c2: MID, hair: 'crop', w: 24, jaw: 0.75, foot: K });
  const hy = doll('처형', { fem: 1, hair: 'jjok', c: TAN, c2: K, tie2: RED });
  const halm = doll('할멈', { fem: 1, hair: 'jjok', hc: PALE, c: PALE, c2: TAN, old: 1, apron: 1, nose: 'big' });
  const jm = doll('장모', { fem: 1, hair: 'jjok', hc: TAN, c: MID, c2: PALE, old: 1 });
  // ── 방과 살림 ──
  const wall = (y = 500, c = TAN, f = PALE) => `${dim(cap(`M-40,-20 H1240 V${y} H-40Z`, c), 0.5)}${box(`M-40,${y} H1240 V900 H-40Z`, f, 5)}${line(`M-40,${y - 16} H1240`, 3, MID)}${line(`M160,${y} L-60,720 M470,${y} L400,720 M760,${y} L820,720 M1060,${y} L1280,720`, 2.6, TAN)}`;
  const night = (x, y, r = 420, o = 0.42) => `${gloom(o)}${aura(x, y, r, 0.95)}${aura(x, y, r * 0.6, 0.7)}`;
  const lamp = (x, y, s = 1, lit = 1) => `${lit ? aura(x, y - 92 * s, 165 * s, 0.95) : ''}${C.oil(x, y, s, 0)}${lit ? C.flame(x, y - 62 * s, 0.9 * s) : ''}`; // 남포등
  const jang = (x, y, s = 1, { open = 0, g = '' } = {}) => G(x, y, `${rect(-120, -330, 240, 330, MID, 6)}${line('M-120,-168 H120', 7)}${open ? `${rect(-104, -316, 208, 140, K, 4)}${g}${box('M-104,-316 L-168,-296 V-160 L-104,-176Z M104,-316 L168,-296 V-160 L104,-176Z', TAN, 5)}` : `${rect(-104, -316, 100, 140, TAN, 4)}${rect(4, -316, 100, 140, TAN, 4)}${oval(0, -246, 17, 17, L, 4)}${line('M0,-262 V-230', 3)}`}${rect(-104, -154, 100, 134, TAN, 4)}${rect(4, -154, 100, 134, TAN, 4)}${oval(0, -88, 17, 17, L, 4)}${line('M0,-104 V-72', 3)}${line('M-108,0 V14 M108,0 V14', 14)}${rect(-128, -342, 256, 16, K, 3)}`, s);
  const dk = (x, y, w = 260, g = '', s = 1) => G(x, y, `${line(`M${-w / 2 + 20},-66 V0 M${w / 2 - 20},-66 V0`, 14)}${line(`M${-w / 2 + 20},-66 V0 M${w / 2 - 20},-66 V0`, 6, MID)}${rect(-w / 2, -80, w, 18, MID, 5)}${G(0, -80, g)}`, s);
  const bookS = (x, y, w = 78, c = MID, t = 16) => `${rect(x, y - t, w, t, c, 3.4)}${line(`M${x + 9},${y - t} v${t} M${x + 16},${y - t} v${t}`, 2.2, c === K || c === MID ? L : K)}`;
  const heap = (x, y, n = 4, s = 1) => G(x, y, list(n, (i) => bookS(-40 + ((i * 7) % 11), -i * 17, 74 - ((i * 5) % 9), [MID, TAN, K, L, MID, PALE][i % 6])), s);
  const open2 = (x, y, s = 1) => G(x, y, `${box('M0,-4 C-20,-16 -44,-14 -58,-6 L-62,4 C-44,-4 -20,-4 0,6 C20,-4 44,-4 62,4 L58,-6 C44,-14 20,-16 0,-4Z', L, 3.6)}${line('M-48,-6 q16,-4 36,0 M12,-6 q18,-4 36,0', 2.2, MID)}`, s);
  const paper = (x, y, r = 0, s = 1) => G(x, y, `${rect(-26, -34, 52, 68, L, 3.4)}${line('M-14,-24 V22 M-4,-24 V24 M6,-24 V16 M16,-24 V24', 2.6, MID)}`, s, 1, r);
  const ink = (x, y, s = 1) => G(x, y, `${box('M-12,0 V-16 H12 V0Z', K, 3)}${line('M2,-16 L18,-50', 4)}`, s);
  const sewB = (x, y, s = 1) => G(x, y, `${box('M-54,-26 H54 L44,0 H-44Z', TAN, 4.4)}${line('M-50,-14 H50', 2.6, MID)}${rect(-34, -42, 18, 16, L, 3)}${line('M-34,-36 h18 M-34,-31 h18', 2, MID)}${rect(2, -40, 16, 14, RED, 2.6)}${oval(34, -30, 12, 8, PALE, 3)}`, s);
  const cloth = (c = L) => box('M-34,-10 C-14,-22 16,-20 40,-6 L46,34 C20,44 -16,42 -40,30Z', c, 4) + line('M-18,-6 q4,20 -4,36 M14,-10 q4,22 2,42', 2.4, MID);
  const fire = (x, y, s = 1, g = '') => G(x, y, `${box('M-54,-44 H54 C52,-14 34,-6 26,0 H-26 C-34,-6 -52,-14 -54,-44Z', MID, 5)}${oval(0, -44, 56, 12, K, 4)}${line('M-24,-44 l10,-4 M4,-42 l12,-3', 6, RED)}${g}`, s); // 화로
  const potT = (x, y, s = 1) => G(x, y, `${steamT(0, -46, 0.7, 2, L)}${box('M-40,-34 H40 C38,-6 24,2 0,2 C-24,2 -38,-6 -40,-34Z', PALE, 4.4)}${oval(0, -35, 42, 8, L, 3.6)}${line('M-40,-24 h-12 M40,-24 h12', 6)}`, s);
  const maru = (y = 470, h = 60, c = TAN) => `${rect(-40, y, 1280, h, c, 5)}${line(`M150,${y} V${y + h} M340,${y} V${y + h} M530,${y} V${y + h} M720,${y} V${y + h} M910,${y} V${y + h} M1100,${y} V${y + h}`, 3, MID)}`;
  const quilt = (x, y, w = 420, c = PALE) => `${box(`M${x},${y} q-14,-34 20,-40 H${x + w - 20} q34,4 20,40Z`, c, 5)}${line(`M${x + 40},${y - 38} q-8,18 0,36 M${x + w * 0.5},${y - 39} q-8,18 0,37 M${x + w - 50},${y - 38} q-8,18 0,36`, 2.6, MID)}`;
  const mount = (y = 420, f = 1) => `${ridge(y, MID, 0.4)}${ridge(y + 40, TAN, 0.5, 80)}`;
  const bub = (x, y, rx, ry, g) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${L}" stroke="${K}" stroke-width="5" stroke-dasharray="16 12"/>${g}`;
  const uni = (i) => doll('', { fem: 1, hair: ['jjok', 'bob', 'jjok', 'braid'][i % 4], c: [TAN, PALE, MID, L][i % 4], c2: [K, RED, K, MID][i % 4], tie2: i % 2 ? L : RED });
  const guest = [doll('', { top: 'turu', hat: 'gat', c: L, beard: 'goat' }), doll('', { top: 'suit', bottom: 'slim', c: MID, c2: MID, hair: 'part' }), doll('', { top: 'turu', hat: 'fedora', c: TAN, beard: 'tash' })];
  const dish = (x, y, s = 1, g = '') => G(x, y, `${g}${box('M-30,-12 H30 L20,0 H-20Z', L, 3.6)}`, s);
  const cakes = (n = 4) => list(n, (i) => rect(-22 + (i % 3) * 14, -26 - Math.floor(i / 3) * 12, 14, 12, i % 2 ? TAN : PALE, 2.6));
  const feast = (x, y, w = 560) => `${line(`M${x - w / 2 + 40},${y - 60} V${y} M${x + w / 2 - 40},${y - 60} V${y}`, 16)}${rect(x - w / 2, y - 74, w, 20, MID, 5)}${dish(x - w * 0.38, y - 74, 1.2, cakes(5))}${dish(x - w * 0.2, y - 74, 1.2, list(5, (i) => dot(-18 + (i % 3) * 18, -18 - Math.floor(i / 3) * 14, 9, i % 2 ? RED : TAN, 3)))}${bowl(x, y - 74, 1.1, rice)}${bowl(x + w * 0.17, y - 74, 0.95, greens)}${dish(x + w * 0.35, y - 74, 1.3, box('M-26,-14 C-14,-28 8,-28 18,-16 L30,-26 V-6 L18,-14 C8,-6 -14,-6 -26,-14Z', PALE, 3))}`;
  const screen6 = (x, y, w = 420, h = 260) => list(6, (i) => { const a = x + (i * w) / 6, d = i % 2 ? 10 : 0; return box(`M${a},${y - h + d} L${a + w / 6},${y - h + 10 - d} V${y + 10 - d} L${a},${y + d}Z`, L, 4) + line(i % 2 ? `M${a + 20},${y - 30} C${a + 30},${y - 120} ${a + 16},${y - 160} ${a + 44},${y - 210} M${a + 24},${y - 120} l24,-16` : `M${a + 18},${y - 60} q14,-16 30,0 M${a + 18},${y - 110} q14,-16 30,0 M${a + 20},${y - 170} h28`, 3.6, MID); });
  const cupS = (x, y, s = 1) => G(x, y, box('M-16,-20 H16 L10,0 H-10Z', L, 3.4) + oval(0, -20, 16, 4, PALE, 2.6), s);
  const day = () => `${wall(500, PALE, PALE)}`;
  const shoe = (x, y, s = 1, c = MID, f = 1) => G(x, y, `${box('M-70,0 C-78,-20 -74,-44 -60,-50 C-30,-44 -8,-40 14,-26 C40,-20 66,-30 84,-46 C92,-30 86,-6 66,0Z', c, 5)}${box('M-58,-46 C-30,-42 -8,-36 8,-24 C-12,-14 -44,-18 -60,-30Z', K, 3)}`, s, f);
  return [
    // 1 무너지듯 쓰러지는 두 사람
    SC([0], [0], 'late', [0.5, 0.45], () => `${wall(470)}${night(330, 430, 440, 0.5)}${lamp(190, 640, 1.05)}${na(560, 660, 1.65, { pose: 'sit', lean: -16, mood: 'shut', brow: 'sad', hd: -14, arm: [34, 58], arm2: [-44, 70] })}${wf(810, 660, 1.6, { pose: 'kneel', lean: 26, mood: 'cry', mouth: 'sad', tear: 1, arm: [70, 6], arm2: [66, 20], hd: 6 }, -1)}`),
    // 2 뺨 사이로 젖어 퍼지는 눈물
    SC([11], [2], 'late', [0.5, 0.4], () => `${gloom(0.4)}${aura(600, 320, 440, 0.95)}${bust(na, 500, 560, 3.9, { mood: 'shut', brow: 'sad', mouth: 'flat', tear: 1, hd: 12, arm: [40, 60] })}${bust(wf, 740, 580, 3.9, { mood: 'shut', brow: 'sad', mouth: 'sad', tear: 1, hd: 14, arm: [40, 60] }, -1)}`),
    // 3 눈물을 씻은 뒤
    SC([19], [3], 'late', [0.45, 0.45], () => `${wall(480)}${night(600, 420, 460, 0.38)}${lamp(1010, 640, 1.05)}${na(420, 650, 1.55, { pose: 'sit', mood: 'faint', mouth: 'flat', look: [1, 0], arm: [36, 62] })}${wf(740, 650, 1.55, { pose: 'sit', mood: 'sad', mouth: 'open', eyes: 'low', look: [1, 0], arm: [34, 34], arm2: [38, 32] }, -1)}`),
    // 4 비 갠 아침 햇발
    SC([30], [4], 'day', [0.25, 0.25], () => `${wall(520, PALE)}${hanji(90, 40, 360, 400, { n: 5, m: 8 })}${T.beam(120, 440, 330, 260, 330, 0.7)}${quilt(420, 640, 420)}${na(560, 640, 1.45, { pose: 'sit', mood: 'half', eyes: 'half', arm: [22, 4], look: [-1, 0] }, -1)}${box('M430,642 q-6,-40 30,-44 H690 q30,8 26,44Z', PALE, 5)}${jang(990, 540, 0.95, { open: 1 })}${wf(850, 640, 1.3, { view: 'back', arm: [66, 0], arm2: [-30, 70] })}`),
    // 5 처가에서 온 할멈
    SC([38], [5], 'day', [0.6, 0.35], () => `${cap('M-40,-20 H1240 V900 H-40Z', TAN)}${rect(420, 40, 620, 580, L, 9)}${wallT(428, 1032, 430, 140, PALE)}${gateT(620, 440, 0.95, { open: 1 })}${rect(426, 520, 608, 96, TAN, 5)}${halm(800, 580, 1.35, { mood: 'laugh', mouth: 'open', arm: [44, 30] }, -1)}${wf(330, 660, 1.65, { view: 'back', arm2: [-24, 80], arm: [70, 10] })}`),
    // 6 친정아버지 생신을 잊다니
    SC([44], [7], 'day', [0.5, 0.35], () => `${wall(560, PALE)}${halm(330, 1040, 2.5, { mood: 'smile', eyes: 'arc', mouth: 'open', arm: [50, 20], hd: -4 })}${wf(830, 1040, 2.4, { mood: 'sad', eyes: 'low', look: [0, 0.8], hd: 14, arm: [18, -4], armU: 0 }, -1)}`),
    // 7 하는 수 없이 두루마기를
    SC([50], [8], 'day', [0.4, 0.35], () => `${day()}${hanji(860, 70, 240, 330, { n: 4, m: 7 })}${naT(420, 650, 1.65, { mood: 'calm', brow: 'sad', look: [0, 0.8], arm: [20, 20], arm2: [30, 26] })}${wf(770, 650, 1.55, { mood: 'faint', flush: 0.6, look: [0.6, 0.4], arm: [40, 40] }, -1)}`),
    // 8 서로 등지고 선 두 사람
    SC([61], [9], 'day', [0.5, 0.35], () => `${day()}${jang(990, 560, 1.15, { open: 1 })}${wf(790, 650, 1.55, { view: 'side', mood: 'sad', brow: 'sad', hd: 10, arm: [50, 14], arm2: [30, 60] })}${naT(420, 650, 1.65, { view: 'side', mood: 'sad', hd: 12, arm: [8, 84], arm2: [0, 84] }, -1)}`),
    // 9 당목옷으로 갈아입고 방그레
    SC([66], [10], 'day', [0.5, 0.3], () => `${wall(600, PALE)}${hanji(150, 40, 330, 420, { n: 5, m: 8 })}${aura(690, 260, 330, 0.7)}${wfO(690, 1050, 2.75, { mood: 'smile', brow: 'sad', look: [-0.3, 0], arm: [30, 44], arm2: [34, 42] })}`),
    // 10 천변 길, 늘 뒤떨어지는 아내
    SC([72], [11], 'day', [0.5, 0.3], () => `${ridge(230, MID, 0.35)}${dim(T.street(360, { low: 1 }), 0.8)}${box('M-40,356 H1240 V900 H-40Z', PALE, 5)}${box('M-40,500 C300,480 900,420 1240,400 V470 C900,500 340,560 -40,600Z', MID, 5)}${line('M40,540 q30,-8 70,-4 M300,520 q30,-8 70,-4 M640,484 q30,-6 60,-4 M940,452 q24,-6 50,-4', 4, L)}${list(4, (i) => box(`M${560 + i * 42},${524 - i * 6} q20,14 40,0 l-4,14 h-32Z`, TAN, 3))}${line('M548,520 L740,494', 12, PALE)}${line('M548,514 L740,488', 3)}${naT(950, 660, 1.5, { view: 'q', pose: 'walk', look: [1, 0], mood: 'worry' }, -1)}${wfO(200, 420, 0.62, { pose: 'walk', hd: 8, view: 'side' })}`),
    // 11 비단옷 사이의 당목옷과 청목당혜
    SC([75], [12], 'day', [0.5, 0.4], () => `${T.street(430, {})}${box('M-40,426 H1240 V900 H-40Z', PALE, 5)}${uni(0)(180, 560, 1.15, { mood: 'smile', pose: 'walk' })}${uni(1)(330, 580, 1.15, { mood: 'smile' }, -1)}${uni(2)(900, 566, 1.15, { mood: 'laugh', pose: 'walk' }, -1)}${uni(3)(1040, 580, 1.15, { mood: 'smile' })}${wfO(610, 650, 1.55, { mood: 'tight', eyes: 'low', brow: 'sad', mouth: 'flat', pose: 'walk', hd: 12, arm: [30, 50] })}`),
    // 12 넓고 높은 처가 대문
    SC([77], [13], 'day', [0.5, 0.3], () => `${wallT(-40, 340, 500, 300)}${wallT(860, 1240, 500, 300)}${gateT(600, 520, 2.4, { open: 1 })}${rect(519, 128, 162, 388, L, 5)}${line('M524,400 H676', 4, MID)}${box('M-40,514 H1240 V900 H-40Z', PALE, 5)}${rect(420, 508, 360, 22, TAN, 5)}${naT(600, 650, 1.15, { view: 'back', pose: 'walk', hd: 6 })}${guest[0](230, 640, 1.2, { mood: 'calm', eyes: 'half', look: [1, 0], arm: [30, 40] })}${guest[1](1000, 640, 1.2, { mood: 'calm', eyes: 'half', brow: 'up', look: [1, 0], arm: [18, 0] }, -1)}`),
    // 13 분분한 인사, 달아오르는 얼굴
    SC([85], [], 'day', [0.5, 0.35], () => `${wall(470, PALE, TAN)}${line('M130,-20 V480 M1070,-20 V480', 32)}${line('M130,-20 V480 M1070,-20 V480', 20, MID)}${screen6(390, 460, 420, 260)}${sil(MID, guest[0](260, 560, 1.15, { arm: [50, 20] }) + uni(0)(400, 540, 1.1, { arm: [50, 0] }) + uni(2)(800, 540, 1.1, { arm: [50, 10] }, -1) + guest[2](940, 560, 1.15, { arm: [54, -20] }, -1))}${naT(600, 1010, 2.35, { view: 'front', mood: 'worry', flush: 0.8, look: [0, 0.8], hd: 8 })}`),
    // 14 비단을 감은 처형
    SC([88], [14], 'day', [0.5, 0.35], () => `${wall(500, PALE, TAN)}${screen6(120, 490, 460, 300)}${hy(700, 652, 1.75, { mood: 'smile', arm: [44, 20], arm2: [20, 80] }, -1)}${naT(330, 660, 1.65, { view: 'back', hd: 6 })}${line('M850,250 l22,-16 M868,290 h28 M846,210 l12,-26', 5)}`),
    // 15 분 밑의 멍
    SC([94], [16], 'day', [0.5, 0.35], () => `${wall(620, PALE)}${bust(hy, 640, 560, 4.3, { mood: 'faint', brow: 'soft', mouth: 'open', look: [-0.6, 0], hat: dim(oval(12, -10, 8, 4, MID, 0.1).replace(/stroke="[^"]*"/, ''), 0.75), arm: [22, 0] }, -1)}`),
    // 16 중문에 들어선 아내
    SC([104], [], 'day', [0.6, 0.3], () => `${wallT(-40, 1240, 460, 230)}${gateT(660, 480, 1.6, { open: 1 })}${box('M-40,474 H1240 V900 H-40Z', PALE, 5)}${wfO(660, 560, 1.15, { mood: 'faint', eyes: 'low', arm: [26, 40], arm2: [30, 38] }, -1)}${naT(200, 1000, 2.2, { view: 'back', hd: 4 })}${hy(1010, 990, 2.1, { mood: 'smile', view: 'q' }, -1)}`),
    // 17 만발한 꽃과 마른 낙엽
    SC([107], [17], 'day', [0.5, 0.35], () => C.split(`${aura(260, 280, 380, 0.7)}${bust(hy, 330, 570, 3.7, { mood: 'smile', look: [0.5, 0] })}${bloomF(110, 170, 1)}${bloomF(520, 120, 0.7)}`, `${shade('M600,-20 H1240 V900 H600Z', 0.32, 0.12, MID)}${bust(wfO, 870, 570, 3.7, { mood: 'sad', mouth: 'smile', eyes: 'low', look: [-0.5, 0] }, -1)}${leafF(700, 160, 1.1, 20)}${leafF(1090, 260, 0.9, -40)}${leafF(1040, 100, 0.8, 80)}`)),
    // 18 못 먹는 술 넉 잔, 출렁이는 방바닥
    SC([113], [19], 'dusk', [0.5, 0.35], () => `${dim(cap('M-40,-20 H1240 V480 H-40Z', TAN), 0.4)}${box('M-40,470 C140,400 260,560 460,490 S760,420 900,510 S1140,440 1240,480 V900 H-40Z', PALE, 5)}${line('M-40,560 C140,490 260,650 460,580 S760,510 900,600 S1140,530 1240,570 M-40,650 C140,580 260,740 460,670 S760,600 900,690 S1140,620 1240,660', 4, TAN)}${G(910, 560, feast(0, 0, 380), 1, 1, 10)}${naT(470, 640, 1.7, { pose: 'reel', mood: 'weary', flush: 0.9, arm: [48, 30], arm2: [-56, 20] })}${cupS(690, 640, 1.3)}${cupS(740, 652, 1.3)}${cupS(790, 640, 1.3)}${G(850, 650, cupS(0, 0, 1.3), 1, 1, 84)}`),
    // 19 한잠 자고 가게
    SC([117], [], 'dusk', [0.5, 0.35], () => `${wall(500, TAN, PALE)}${hanji(120, 70, 280, 340, { n: 5, m: 7 })}${jm(820, 650, 1.6, { mood: 'worry', mouth: 'open', arm: [64, 10], arm2: [58, 30] }, -1)}${naT(480, 650, 1.65, { pose: 'reel', mood: 'weary', flush: 0.9, view: 'q', arm: [54, -14], arm2: [-30, 70] })}`),
    // 20 인력거를 불러 오게
    SC([127], [21], 'dusk', [0.4, 0.35], () => `${wallT(-40, 420, 460, 230)}${gateT(560, 480, 1.7, { open: 1 })}${wallT(700, 1240, 460, 230)}${box('M-40,474 H1240 V900 H-40Z', TAN, 5)}${jm(560, 540, 1.1, { mood: 'worry', arm: [60, -8] })}${halm(300, 560, 1.15, { pose: 'run', mood: 'calm' }, -1)}${rick(960, 650, 1.35, { hood: 1 }, -1)}`),
    // 21 인력거에서 잠이 들다
    SC([135], [22], 'dusk', [0.3, 0.35], () => `${dim(T.street(400, { lit: 1 }), 0.75)}${box('M-40,396 H1240 V900 H-40Z', TAN, 5)}${rick(470, 640, 1.55, { hood: 1, who: naT(-6, 66, 0.62, { pose: 'stool', mood: 'shut', flush: 0.8, hd: 22, arm: [30, 60] }) })}${doll('', { hat: 'straw', c: MID, c2: L, bottom: 'bare' })(790, 640, 1.35, { pose: 'run', view: 'side', grab: [-44, -96], grab2: [-40, -92] })}${bub(930, 110, 110, 64, G(930, 130, `${rect(-34, -46, 68, 54, MID, 4)}${line('M-24,-46 v54', 3, L)}${rect(-10, -34, 34, 14, L, 2.6)}`))}${dot(660, 220, 7, L, 4)}${dot(760, 180, 10, L, 4)}`),
    // 22 남폿불 아래 바느질하는 아내
    SC([138], [23], 'late', [0.6, 0.45], () => `${wall(470)}${night(760, 400, 430, 0.5)}${lamp(890, 640, 1.15)}${wf(690, 650, 1.6, { pose: 'sit', mood: 'calm', eyes: 'low', look: [0, 1], hd: 14, arm: [44, 34], arm2: [50, 30], hold: cloth(L) })}${fire(1050, 646, 1.05, potT(0, -46, 0.95))}${quilt(-20, 650, 520)}${G(80, 570, T.headT({ ...na.v, mood: 'half', eyes: 'half' }, 'q'), 1.55, 1, -66)}${rect(-10, 590, 110, 40, L, 5)}`),
    // 23 인제 그만 일어나 진지를
    SC([143], [], 'late', [0.45, 0.45], () => `${wall(480)}${night(500, 420, 460, 0.4)}${lamp(120, 640, 0.95)}${na(360, 650, 1.55, { pose: 'sit', mood: 'weary', arm: [26, -18], hold: G(4, 6, bowl(0, 0, 0.7), 1, 1, -20), arm2: [40, 50] })}${soban(620, 646, 1.35, `${bowl(-54, -56, 1, rice)}${bowl(6, -56, 0.9)}${dish(62, -56, 0.9, greens)}`)}${wf(860, 650, 1.55, { pose: 'kneel', mood: 'smile', eyes: 'low', arm: [62, 40], arm2: [58, 50] }, -1)}${fire(1070, 650, 0.95, potT(0, -46, 0.9))}`),
    // 24 생선 뼈를 추려 주는 손
    SC([150], [24], 'late', [0.5, 0.4], () => `${gloom(0.4)}${aura(560, 320, 520, 0.95)}${box('M-40,430 H1240 V900 H-40Z', MID, 6)}${bowl(240, 470, 4.4, rice)}${oval(660, 500, 260, 74, L, 6)}${oval(660, 494, 210, 54, PALE, 3)}${box('M480,492 C540,440 700,440 770,486 L840,446 V540 L770,502 C700,546 540,546 480,492Z', TAN, 5)}${line('M560,494 H760 M600,494 l-14,-24 M640,494 l-14,-28 M680,494 l-12,-28 M720,494 l-10,-22 M600,494 l-14,22 M640,494 l-14,26 M680,494 l-12,26', 4)}${dot(516, 484, 6)}${handC(760, 470)}`),
    // 25 이제야 밥을 먹는 아내
    SC([155], [25], 'late', [0.5, 0.45], () => `${wall(480)}${night(560, 420, 460, 0.45)}${soban(560, 646, 1.2, `${bowl(-40, -56, 0.9, rice)}${bowl(20, -56, 0.8)}`)}${wf(390, 650, 1.55, { pose: 'sit', view: 'side', mood: 'calm', eyes: 'low', hd: 10, arm: [32, -4], arm2: [50, 46], hold: line('M-6,4 L34,-10', 4) })}${na(860, 650, 1.6, { pose: 'hug', mood: 'sad', eyes: 'low', mouth: 'smile', look: [1, 0.2] }, -1)}${lamp(1070, 640, 0.95)}`),
    // 26 불빛 밴 창호지 너머 두 그림자
    SC([158], [26], 'night', [0.5, 0.45], () => `${cap('M-40,-20 H1240 V900 H-40Z', MID)}${line('M-40,60 H1240', 44)}${aura(600, 330, 560, 0.7)}${rect(260, 120, 680, 430, L, 9)}${dim(sil(K, na(450, 540, 1.35, { pose: 'sit', view: 'side', arm: [40, 30] }) + wf(740, 540, 1.3, { pose: 'sit', view: 'side', arm: [36, 40] }, -1)), 0.85)}${hanji(260, 120, 680, 430, { c: 'none', n: 10, m: 7 })}${line('M600,120 V550', 9)}${rect(-40, 560, 1280, 60, TAN, 6)}`),
  ];
  function bloomF(x, y, s) { return G(x, y, `${list(6, (i) => G(0, 0, box('M0,0 C-34,-20 -34,-66 0,-78 C34,-66 34,-20 0,0Z', RED, 4), 1, 1, i * 60))}${dot(0, 0, 18, L, 4)}`, s); }
  function leafF(x, y, s, r) { return G(x, y, box('M0,0 C-44,-20 -40,-70 0,-96 C36,-74 48,-24 0,0Z', TAN, 4) + line('M0,18 V-80 M0,-24 l-20,-16 M0,-24 l20,-18 M0,-50 l-14,-12 M0,-50 l15,-14', 3, MID), s, 1, r); }
  function handC(x, y) { return `${line(`M${x + 40},${y - 30} L${x + 250},${y - 200} L${x + 520},${y - 260}`, 92)}${line(`M${x + 40},${y - 30} L${x + 250},${y - 200} L${x + 520},${y - 260}`, 78, L)}${line(`M${x - 150},${y + 10} L${x + 90},${y - 120} M${x - 140},${y - 14} L${x + 100},${y - 132}`, 8)}${box(`M${x - 30},${y - 30} C${x - 20},${y - 70} ${x + 40},${y - 104} ${x + 80},${y - 90} C${x + 110},${y - 60} ${x + 90},${y - 10} ${x + 40},${y + 4} C${x + 10},${y + 10} ${x - 10},${y - 10} ${x - 30},${y - 30}Z`, L, 6)}${line(`M${x - 6},${y - 40} q20,-20 44,-24 M${x + 6},${y - 20} q24,-14 44,-18`, 4)}`; }
};
