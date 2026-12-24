// 케이크 자르는 법(이모네 식탁). ko·en: 단계마다 시작하는 본문 줄 번호
// 온이·봄이 — 쌍둥이라 얼굴이 꼭 같음(동그란 볼, 콧등 주근깨). 온이: 정수리에 소라처럼 말린 머리, 가로줄 옷 / 봄이: 턱까지 오는 단발, 딸기 핀, 물방울 옷
// 이모 — 갸름한 얼굴, 어깨 앞으로 땋아 내린 긴 머리, 납작한 베레모, 긴 겉옷
// 케이크(왼쪽|오른쪽): 딸기 4|3, 크림 1|7. 딸기 자리와 크림 자리는 모든 칸에서 같음. 18번 줄의 자르는 금은 가운데보다 조금 왼쪽(크림 쪽이 넓음). 봄이가 왼쪽, 온이가 오른쪽
// 13~15번 줄(만약)의 한쪽만 큰 케이크는 점선 풍선 안에만
import people from './kit-people.js';
export default (k) => {
  const C = people(k), { K, L, RED, A, G, N, TAN, MID, PALE, line, box, cap, rect, dot, oval, list, dim, SC, think, folk } = C;
  const S = (a, b, sky, li, f) => SC([a], b == null ? [] : [b], sky, li, f);
  const A2 = (a, b) => (k.at.line % 2 ? b : a);
  const full = (c = PALE, o = 1) => dim(cap('M-40,-20 H1240 V715 H-40Z', c), o);
  const gd = (y, c = TAN) => `${cap(`M-40,${y} H1240 V715 H-40Z`, c)}${line(`M-40,${y} H1240`, 6)}`;
  const X = (x, y, s = 1) => G(x, y, line('M-44,-44 L44,44 M44,-44 L-44,44', 30, L) + line('M-44,-44 L44,44 M44,-44 L-44,44', 17, RED), s);
  const yes = (x, y, s = 1) => G(x, y, dot(0, 0, 40, K) + line('M-19,2 L-5,17 L20,-15', 10, L), s);
  const arr = (x1, y1, x2, y2, c = RED, sw = 11) => { const a = Math.atan2(y2 - y1, x2 - x1), q = (t) => `${(x2 - 27 * Math.cos(a + t)).toFixed(1)},${(y2 - 27 * Math.sin(a + t)).toFixed(1)}`; return line(`M${x1},${y1} L${x2},${y2} M${q(0.6)} L${x2},${y2} L${q(-0.6)}`, sw, c); };
  // 말풍선(실선, 꼬리는 말하는 이 [a, b] 쪽)
  const say = (x, y, rx, ry, g, [a, b]) => { const l = Math.hypot(a - x, b - y), u = (a - x) / l, v = (b - y) / l, m = Math.min(rx, ry) * 0.5, t = (w, d) => `M${(x + u * m - v * w).toFixed(1)},${(y + v * m + u * w).toFixed(1)} L${(a - u * d).toFixed(1)},${(b - v * d).toFixed(1)} L${(x + u * m + v * w).toFixed(1)},${(y + v * m - u * w).toFixed(1)}Z`; return `${box(t(34, 0), L, 6)}${oval(x, y, rx, ry, L, 6)}${cap(t(29, 14), L)}${G(x, y, g)}`; };
  // 테두리 안에서만 보이는 칸
  const pan = (id, x, y, w, h, g, bg = PALE) => `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>${rect(x, y, w, h, bg, 7)}<g clip-path="url(#${id})">${g}</g>${rect(x, y, w, h, 'none', 7)}`;
  let TY = 0; // 사람 → 식탁(@T@ 자리, 없으면 맨 뒤) → 케이크 차례로 겹침
  const T = (a, b, sky, li, f) => S(a, b, sky, li, () => { TY = 0; const d = f(); return !TY ? d : d.includes('@T@') ? d.replace('@T@', table(TY)) : d + table(TY); });
  const cloud = (x, y, rx, ry, g, from) => think(x, y, ry, g, from, rx);
  // ── 인물 ──
  const face = { fw: 41, ft: 38, fc: 34, sq: 0.85, freckle: 1, e: 16, my: 19, w: 24, hw: 29, leg: 36, tor: 54, aw: 15, lw: 17, hy: -31 };
  const oH = `${box('M-43,8 C-52,-58 52,-58 43,8 C40,-10 30,-18 14,-22 C4,-14 -20,-14 -30,-22 C-38,-14 -41,-4 -43,8Z', K, 3)}${line('M-4,-44 C-22,-56 -10,-78 8,-72 C20,-66 10,-54 2,-60', 8)}`;
  const on = folk('온이', { ...face, hat: oH, hatB: oH, hc: K, c: L, c2: MID, sleeve: 50, pants: 60, over: line('M-24,-78 H24 M-25,-62 H25 M-27,-46 H27', 7, MID) });
  const pin = G(26, -30, `${box('M0,14 C-14,4 -14,-10 0,-8 C14,-10 14,4 0,14Z', RED, 3)}${line('M-8,-10 L0,-6 L8,-10', 4)}`);
  const bH = [box('M-46,0 C-54,-66 54,-66 46,0 L50,34 Q38,44 28,32 L-28,32 Q-38,44 -50,34Z', K, 3), `${box('M-43,10 C-52,-60 52,-60 43,10 C40,-12 30,-22 10,-30 C-6,-16 -30,-12 -43,10Z', K, 3)}${pin}`];
  const bo = folk('봄이', { ...face, hb: bH[0], hat: bH[1], hc: K, c: TAN, c2: TAN, skirt: 20, pants: 0, sleeve: 50, over: [[-14, -76], [12, -72], [-2, -58], [-18, -44], [16, -46]].map(([a, b]) => dot(a, b, 5, L)).join('') });
  const beret = `${box('M-44,-20 C-62,-58 40,-82 56,-40 C60,-24 40,-20 0,-26 C-20,-28 -36,-24 -44,-20Z', RED, 5)}${line('M4,-62 l4,-12', 7)}`;
  const am = folk('이모', { fw: 36, ft: 38, fc: 43, sq: 0.55, e: 14, my: 23, hat: `${box('M-38,8 C-46,-58 46,-58 38,8 C34,-12 18,-20 -8,-30 C-14,-16 -30,-10 -38,8Z', MID, 3)}${beret}`, hc: MID, c: L, c2: MID, w: 28, hw: 34, leg: 60, tor: 84, aw: 18, lw: 20, sleeve: 92, top: `${[0, 1, 2, 3].map((i) => dot(27 + i, -142 + i * 17, 11, MID, 3)).join('')}${dot(31, -80, 7, RED, 3)}`, over: `${box('M-30,-140 L-12,-144 L-8,-50 H-38Z M30,-140 L12,-144 L8,-50 H38Z', TAN, 4)}${dot(0, -116, 3.4)}${dot(0, -98, 3.4)}` });
  // ── 케이크: 위에서 비스듬히 본 네모. cut 자른 자리(null 이면 안 자름), gap 벌어진 틈 ──
  const berry = (x, y, s = 1) => G(x, y, `${box('M0,26 C-28,8 -26,-18 0,-14 C26,-18 28,8 0,26Z', RED, 4)}${box('M0,-10 L-20,-18 L-8,-22 L0,-30 L8,-22 L20,-18Z', MID, 3)}${[[-9, -2], [9, -2], [0, 8]].map(([a, b]) => dot(a, b, 2.6, L)).join('')}`, s);
  const cream = (x, y, s = 1) => G(x, y, `${box('M-26,12 C-32,-6 -16,-14 -14,-14 C-14,-26 0,-34 4,-36 C4,-26 16,-22 14,-12 C28,-10 32,4 26,12 Q0,24 -26,12Z', L, 4)}${line('M-20,4 Q0,14 20,2 M-11,-10 Q0,-4 11,-12', 3.4, MID)}`, s);
  const BY = [[-250, -46], [-240, 56], [-130, -50], [-115, 50], [60, -54], [170, 54], [262, -40]], CR = [[-185, 6], [30, 46], [100, 26], [120, -52], [190, -20], [236, 40], [168, -76 + 6], [262, 76 - 6 + 14]];
  const pc = (x0, x1, dx = 0) => G(dx, 0, `${rect(x0, 100, x1 - x0, 66, PALE, 6)}${rect(x0 + 4, 124, x1 - x0 - 8, 16, MID, 0.1)}${rect(x0, -100, x1 - x0, 204, PALE, 7)}${line(`M${x0 + 4},104 ${list(Math.max(1, Math.floor((x1 - x0 - 8) / 30)), () => 'q15,20 30,0 ')}`, 6, L)}${CR.filter(([a]) => a > x0 && a < x1).map(([a, b]) => cream(a, b, 0.9)).join('')}${BY.filter(([a]) => a > x0 && a < x1).map(([a, b]) => berry(a, b, 1.05)).join('')}`);
  const CUT = -30, BAD = 215;
  const cake = (x, y, s = 1, { cut = null, gap = 0, tray = 1 } = {}) => G(x, y, `${tray ? box(`M${-345 - gap},-60 H${345 + gap} L${365 + gap},184 H${-365 - gap}Z`, L, 6) : ''}${cut == null ? pc(-300, 300) : pc(-300, cut, -gap) + pc(cut, 300, gap)}`, s);
  const left = (x, y, s = 1, cut = CUT) => G(x, y, G(-(cut - 300) / 2, -40, pc(-300, cut)), s), right = (x, y, s = 1, cut = CUT) => G(x, y, G(-(cut + 300) / 2, -40, pc(cut, 300)), s);
  const plate = (x, y, w = 150) => oval(x, y, w, w * 0.24, L, 6);
  // 케이크 칼(끝이 둥근 뒤집개 꼴), 고르는 손가락
  const knife = (x, y, s = 1, r = 0) => G(x, y, `${line('M0,60 V8', 15)}${line('M0,56 V10', 7, RED)}${box('M-15,6 L-19,-66 Q0,-92 19,-66 L15,6Z', L, 5)}${line('M-6,-8 V-56', 3.4, MID)}`, s, 1, r);
  const pick = (x, y, s = 1) => C.point(x + 72 * s, y - 14 * s, 0.42 * s, TAN);
  const table = (y = 520) => `${box(`M-20,${y} H1220 V${y + 30} H-20Z`, MID, 6)}${cap(`M-20,${y + 30} H1220 V715 H-20Z`, L)}${line(list(12, (i) => `M${50 + i * 100},${y + 34} q-14,60 6,170 `), 5, TAN)}`;
  const lampH = (x, h = 90) => `${line(`M${x},-20 V${h}`, 6)}${box(`M${x - 70},${h + 50} C${x - 60},${h - 10} ${x + 60},${h - 10} ${x + 70},${h + 50}Z`, TAN, 6)}${dot(x, h + 58, 13, L, 4)}`;
  const rm = (g = '', y = 520) => `${dim(cap('M-40,-20 H1240 V715 H-40Z', TAN), 0.35)}${dim(line(list(13, (i) => `M${i * 100},-20 V${y} `), 4, MID), 0.35)}${(TY = y, g)}`;
  const room0 = (g) => C.room(TAN, 560, MID) + g;
  const cardS = (x, y, w, h, g) => `${rect(x - w / 2, y - h / 2, w, h, L, 7)}${G(x, y, g)}`;
  const ruler = (x, y, w = 600, s = 1, r = 0) => G(x, y, `${rect(-w / 2, -20, w, 40, TAN, 5)}${line(list(Math.floor(w / 25) - 1, (i) => `M${-w / 2 + 25 * (i + 1)},-18 v${i % 2 ? 22 : 13} `), 4)}`, s, 1, r);
  return [
    T(0, 0, 'day', [0.5, 0.4], () => `${room0(`${lampH(200)}${C.win(930, 90, 180, 220, { cur: PALE })}`, 580)}${am(600, 610, 1.75, { mood: 'laugh', arm: [70, 10], arm2: [-70, 10], n: 1 })}${on(200, 640, 1.6, { mood: 'laugh', look: [1, 0], arm: [50, -40], arm2: [-50, -40] })}${bo(1000, 640, 1.6, { mood: 'laugh', look: [-1, 0], arm: [50, -40], arm2: [-50, -40] })}${cake(600, 440, 0.62)}`),
    T(1, 1, 'day', [0.45, 0.4], () => `${rm(lampH(120))}${on(330, 640, 2.2, { mood: 'laugh', arm: [70, -40], hold: knife(0, -30, 0.7), n: 1 })}@T@${cake(800, 460, 0.7)}`),
    T(2, 2, 'day', [0.5, 0.4], () => `${rm()}${bo(260, 650, 2.2, { mood: 'shout', look: [1, 0], arm: [66, -20], n: 1 })}${cloud(800, 250, 310, 200, `${on(-160, 100, 1.05, { mood: 'laugh', arm: [44, -20], hold: knife(0, -18, 0.42) })}${left(-140, 80, 0.42, 215)}${bo(150, 100, 1.05, { mood: 'sad' })}${right(150, 80, 0.42, 215)}`, [420, 420])}`),
    T(3, 3, 'day', [0.5, 0.42], () => `${rm('', 470)}${on(150, 560, 1.9, { mood: 'mad', look: [1, 0], arm: [46, 30] })}${bo(1050, 560, 1.9, { mood: 'mad', look: [-1, 0], arm2: [-46, 30] })}@T@${cake(600, 420, 0.92)}${line('M470,190 l40,26 l-14,20 l44,24 M730,190 l-40,26 l14,20 l-44,24', 11, RED)}`),
    T(4, 5, 'day', [0.5, 0.4], () => `${rm(lampH(1080), 560)}${am(820, 600, 1.75, { mood: 'worry', look: [-1, 0.2], arm2: [-52, 20], n: 1 })}${on(370, 650, 2, { mood: 'talk', brow: 'sad', look: [1, -0.4], arm: [96, -20], hold: ruler(20, 0, 190, 1, -14), n: 1 })}@T@${cake(560, 580, 0.42)}`),
    T(5, null, 'day', [0.5, 0.4], () => `${rm(`${C.win(120, 100, 170, 210, { cur: PALE })}`, 470)}${am(600, 520, 1.9, { mood: 'flat', brow: 'sad', look: [0, 1], arm: [22, -22], arm2: [-40, 40] })}@T@${cake(600, 520, 0.78)}`),
    T(6, null, 'day', [0.5, 0.42], () => `${full(TAN, 0.4)}${cake(600, 300, 1.42)}`),
    T(7, null, 'day', [0.5, 0.42], () => `${rm('', 540)}${am(180, 640, 1.7, { mood: 'worry', look: [1, 0], arm: [66, -10], n: 1 })}${rect(350, 56, 800, 440, L, 7)}${cake(750, 260, 0.9, { tray: 0 })}${ruler(750, 130, 540)}${line('M750,100 V430', 8, K, 'stroke-dasharray="3 17"')}${[620, 880].map((x) => `<circle cx="${x}" cy="452" r="34" fill="${PALE}" stroke="${K}" stroke-width="5"/>${G(x, 446, C.mug({ mood: 'sad' }), 0.85)}`).join('')}`),
    T(8, null, 'day', [0.45, 0.4], () => `${rm(lampH(110))}${bo(330, 680, 2.4, { mood: 'laugh', arm: [54, -30], n: 1 })}${say(800, 230, 170, 130, berry(0, 0, 3), [480, 390])}`),
    T(9, null, 'day', [0.55, 0.4], () => `${rm(lampH(1100))}${on(860, 680, 2.4, { mood: 'laugh', arm2: [-54, -30], n: 1 })}${say(370, 230, 260, 140, cream(-100, 14, 2.6) + berry(110, 4, 2.6), [710, 390])}`),
    T(10, 6, 'day', [0.5, 0.42], () => `${rm('', 560)}${am(210, 660, 1.75, { mood: 'smile', mouth: 'open', arm: [70, -30], n: 1 })}${cardS(570, 270, 270, 340, knife(0, 14, 1.7))}${arr(725, 270, 805, 270, RED, 14)}${cardS(960, 270, 270, 340, pick(14, 20, 1.25))}`),
    T(11, 7, 'day', [0.45, 0.42], () => `${rm(C.win(880, 90, 190, 230, { cur: PALE }), 540)}${on(500, 690, 2.4, { mood: 'flat', brow: 'sad', mouth: 'open', hd: -10, arm: [74, -6], arm2: [-74, -6], n: 1 })}@T@${cake(980, 520, 0.42)}`),
    T(12, 8, 'day', [0.5, 0.42], () => `${rm('', 580)}${am(600, 610, 1.55, { mood: 'talk', eyes: 'happy', arm: [100, 0], arm2: [-100, 0], n: 1 })}${cardS(230, 300, 330, 410, `${on(-60, 180, 1.35, { mood: 'smile', arm: [40, 10] })}${knife(92, 0, 1.3)}`)}${cardS(970, 300, 330, 410, `${bo(-60, 180, 1.35, { mood: 'smile', arm: [40, 10] })}${pick(40, -110, 1.2)}`)}`),
    T(13, 9, 'day', [0.5, 0.42], () => `${full(TAN, 0.4)}<rect x="120" y="60" width="960" height="470" rx="60" fill="${L}" stroke="${K}" stroke-width="7" stroke-dasharray="3 16" stroke-linecap="round"/>${cake(600, 330, 1.05, { cut: BAD, gap: 34 })}${C.ask(600, 120, 0.9)}`),
    T(14, 10, 'day', [0.5, 0.42], () => `${rm('', 560)}${bo(230, 680, 2.1, { mood: 'laugh', arm: [66, -30], n: 1 })}${cloud(790, 280, 350, 220, `${bo(-20, 30, 1.25, { mood: 'laugh', arm: [90, 40], arm2: [-90, 40] })}${left(-20, 110, 0.6, BAD)}${right(262, 60, 0.45, BAD)}`, [390, 470])}`),
    T(15, 11, 'day', [0.5, 0.42], () => `${rm('', 560)}${on(960, 680, 2.1, { mood: 'cry', brow: 'sad', arm2: [-60, -20], n: 1 })}${cloud(420, 280, 350, 220, `${on(0, 80, 1.5, { mood: 'sad', look: [0, 1] })}${plate(0, 110, 110)}${right(0, 100, 0.5, BAD)}${bo(-235, 60, 0.85, { mood: 'laugh' })}${left(-215, 60, 0.32, BAD)}`, [810, 470])}`),
    T(16, 12, 'day', [0.5, 0.42], () => `${rm('', 560)}${on(240, 690, 2.2, { mood: 'wow', brow: 'up', look: [1, -1], arm: [30, -6], n: 1 })}${cloud(790, 270, 340, 210, `${line('M0,150 V-90 M-190,-80 H190', 13)}${line('M-60,154 H60', 13)}${[-1, 1].map((q) => line(`M${q * 180},-80 L${q * 180 - 90},20 M${q * 180},-80 L${q * 180 + 90},20`, 4) + box(`M${q * 180 - 104},20 H${q * 180 + 104} Q${q * 180},64 ${q * 180 - 104},20Z`, TAN, 5) + rect(q * 180 - 62, -36, 124, 54, PALE, 5) + line(`M${q * 180 - 60},-8 h120`, 8, MID)).join('')}`, [400, 460])}`),
    T(17, 13, 'day', [0.5, 0.45], () => `${rm(lampH(150), 420)}${A(on(600, 500, 2.45, { mood: 'flat', eyes: 'wide', brow: 'up' }), { t: [[-190, 0], [190, 0]] })}@T@${cake(600, 440, 1.25)}`),
    T(18, null, 'day', [0.5, 0.42], () => `${full(TAN, 0.4)}${cake(690, 300, 1.32)}${line(`M${690 + CUT * 1.32},120 V560`, 11, K, 'stroke-dasharray="4 20"')}${line('M300,140 V112 H644 V140', 9, RED)}${line('M658,140 V88 H1086 V140', 9, RED)}${list(4, (i) => berry(408 + i * 48, 74, 0.7))}${list(3, (i) => cream(822 + i * 62, 52, 0.75))}${on(130, 700, 1.75, { mood: 'talk', look: [1, -0.6], arm: [56, -36], n: 1 })}`),
    T(19, 14, 'day', [0.5, 0.45], () => `${full(TAN, 0.4)}${cake(560, 330, 1.45, { cut: CUT, gap: 5 })}${G(530, 420, knife(0, 0, 2.2, 180))}${C.pinch(530, 330, 0.95, L, -40)}${line('M440,560 q-20,-10 -24,-30 M620,560 q20,-10 24,-30', 8, MID)}`),
    T(20, 15, 'day', [0.5, 0.42], () => `${rm(lampH(600, 20), 480)}${on(600, 520, 2.1, { mood: 'laugh', arm: [112, 6], arm2: [-112, 6], n: 1 })}@T@${cake(600, 490, 0.8, { cut: CUT, gap: 60 })}`),
    T(21, 16, 'day', [0.45, 0.42], () => `${rm('', 480)}${bo(170, 600, 2, { mood: 'laugh', look: [1, 0.5], arm: [90, 16], n: 1 })}@T@${cake(700, 400, 0.98, { cut: CUT, gap: 60 })}${arr(540, 130, 540, 230, RED, 15)}`),
    T(22, 17, 'day', [0.5, 0.42], () => `${rm('', 500)}${bo(320, 540, 2, { mood: 'laugh', look: [0, 1] })}${on(850, 540, 2, { mood: 'laugh', look: [0, 1], n: 1 })}@T@${plate(320, 560, 200)}${left(320, 530, 0.9)}${plate(850, 560, 220)}${right(850, 530, 0.9)}`),
    T(23, 18, 'day', [0.5, 0.4], () => `${rm(C.win(100, 90, 170, 210, { cur: PALE }), 560)}${am(600, 640, 1.85, { mood: 'wow', brow: 'up', arm: [34, 0], arm2: [-60, 20], n: 1 })}${bo(250, 620, 1.55, { mood: 'kind', arm: [22, 8], hold: line('M0,0 V-34', 7) + berry(0, -40, 0.6) })}${on(960, 620, 1.55, { mood: 'kind', arm2: [-22, 8], hold2: line('M0,0 V-34', 7) + cream(0, -40, 0.6) })}@T@${plate(250, 610, 100)}${left(250, 600, 0.36)}${plate(960, 610, 100)}${right(960, 600, 0.36)}`),
    T(24, null, 'day', [0.5, 0.42], () => `${rm('', 580)}${bo(190, 690, 1.9, { mood: 'talk', eyes: 'happy', arm: [60, -30], n: 1 })}${rect(360, 56, 780, 230, L, 7)}${rect(360, 306, 780, 230, L, 7)}${on(450, 262, 1.05, { mood: 'smile' })}${knife(560, 166, 1.1)}${arr(630, 170, 700, 170, RED, 12)}${left(810, 190, 0.6)}${right(1020, 190, 0.6)}${bo(450, 512, 1.05, { mood: 'smile' })}${pick(566, 420, 0.8)}${arr(630, 420, 700, 420, RED, 12)}${left(850, 430, 0.75)}${G(1050, 420, box('M0,34 C-54,0 -36,-42 0,-16 C36,-42 54,0 0,34Z', RED, 5))}`),
    T(25, 19, 'day', [0.5, 0.42], () => `${rm('', 580)}${on(480, 660, 1.75, { mood: 'laugh', arm2: [-56, -36], n: 1 })}${bo(730, 660, 1.75, { mood: 'laugh', arm: [56, -36], n: 1 })}${cardS(190, 250, 290, 340, `${bo(-56, 145, 1.15, { mood: 'smile' })}${knife(80, 10, 1.1)}`)}${cardS(1010, 250, 290, 340, `${on(-56, 145, 1.15, { mood: 'smile' })}${pick(34, -100, 1.05)}`)}${arr(350, 90, 850, 90, RED, 12)}`),
    T(26, 20, 'dusk', [0.5, 0.4], () => `${rm(`${lampH(600, 60)}${C.win(80, 100, 170, 210, { cur: PALE })}${C.frame(960, 130, 130, 110, berry(1025, 185, 1.6))}`, 520)}${am(600, 580, 1.5, { mood: 'kind', arm: [14, 4], hold: line('M0,6 V-22', 7) })}${bo(330, 590, 1.6, { mood: 'laugh', look: [1, 0] })}${on(870, 590, 1.6, { mood: 'laugh', look: [-1, 0] })}@T@${[330, 600, 870].map((x) => plate(x, 575, 105)).join('')}${left(330, 558, 0.36)}${right(870, 558, 0.36)}${G(600, 560, `${box('M-24,-28 H24 L18,6 H-18Z', L, 4)}${C.steam(0, -36, 0.6, 2)}`)}`),
  ];
};
