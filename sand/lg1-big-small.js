// 큰 묶음 작은 묶음. ko·en: 단계마다 시작하는 본문 줄 번호
// 꼬마요정 — 도토리 깍지 모자, 뾰족 귀, 잠자리 날개, 나뭇잎 옷, 별 지팡이    돼지 — 뚱뚱한 몸, 멜빵바지, 밀짚모자, 접힌 귀
// 마녀 — 동글동글한 할머니, 끝이 꼬부라진 고깔모자에 별, 둥근 안경, 흰 곱슬머리
// 바구니: 1~9줄 사과 3 배 2 → 10줄 사과 2 배 2 → 11줄부터 사과 3 배 2(과일 5). 23줄 상으로 준 배는 바구니 밖의 것
import people from './kit-people.js';
export default (k) => {
  const C = people(k), { K, L, RED, A, G, N, P, TAN, MID, PALE, line, box, cap, rect, dot, oval, list, glow, dim, floor, wall, rays, SC, think, folk, person, wear, hairs, mug, fig, skull, win, room, door, shelf, frame, split, tree, cloud, sun, stars, bush, table, plate, steam, point, palm, pinch, ask, fence, house, note } = C;
  const S = (ko, en, f, sky = 'day', light = [0.5, 0.35]) => SC([ko], en == null ? [] : [en], sky, light, f);
  const CR = '#f3e6c6';
  // 동물 인형: 사람 인형의 몸에 동물 머리를 얹음(back 얼굴 뒤, mark 얼굴 무늬, snout 부리·주둥이, hat 쓰개)
  const beast = (name, { fw = 42, ft = 38, fc = 36, sq = 0.8, skin = TAN, mz = PALE, back = '', mark = '', hat = '', snout, e = 17, ey = -4, my = 23, ns = 9, up = 74, leg = 38, tor = 58, hy = -32, hs = 1, ...b }) => {
    const nose = cap(`M${-ns},${my - 17} Q0,${my - 22} ${ns},${my - 17} Q${ns * 0.7},${my - 8} 0,${my - 7} Q${-ns * 0.7},${my - 8} ${-ns},${my - 17}Z`);
    const head = (o = {}) => (o.back ? `${back}${skull(fw, ft, fc, sq, skin)}${o.hatB ?? hat}` : `${back}${skull(fw, ft, fc, sq, skin)}${mark}${snout ? snout(o) : oval(0, my - 2, 25, 16, mz, 4) + nose}${mug({ e, ey, my, ...(snout ? { mouth: 'none' } : {}), ...o })}${hat}`);
    const f = (x, y, s = 1, o = {}, q = 1) => `${G(x, y, fig({ c2: skin, cl: skin, hand: skin, foot: skin, leg, tor, hy, hs, w: 25, hw: 30, ...b, ...o, head: head(o) }), s, q)}${o.n ? N(name, Math.round(x), Math.max(56, Math.round(y - s * (leg + tor + up * hs - (o.sit === 'floor' ? 28 : o.sit ? 18 : 0))) - 10)) : ''}`;
    f.head = (x, y, s = 1, o = {}, q = 1) => `${G(x, y, head(o), s, q, o.rot || 0)}${o.n ? N(name, Math.round(x), Math.max(56, Math.round(y - s * up))) : ''}`;
    return f;
  };
  const no = (x, y, s = 1, c = RED) => G(x, y, line('M-26,-26 L26,26 M26,-26 L-26,26', 13, c), s);
  const ok = (x, y, s = 1, c = K) => G(x, y, line('M-26,0 L-6,22 L30,-26', 13, c), s);
  const arr = (x1, y1, x2, y2, c = K, sw = 9) => { const a = Math.atan2(y2 - y1, x2 - x1), q = (t) => `${(x2 - 26 * Math.cos(a + t)).toFixed(1)},${(y2 - 26 * Math.sin(a + t)).toFixed(1)}`; return line(`M${x1},${y1} L${x2},${y2} M${q(0.55)} L${x2},${y2} L${q(-0.55)}`, sw, c); };
  // 말풍선: 네모와 꼬리(tx, ty)
  const say = (x, y, w, h, g, tx, ty) => { const a = Math.atan2(ty - y, tx - x), c = Math.cos(a), n = Math.sin(a), t = Math.min(w / 2 / Math.abs(c || 1e-6), h / 2 / Math.abs(n || 1e-6)) - 14, u = Math.min(46, Math.hypot(tx - x, ty - y) - t), p = (d, q) => `${(x + d * c - q * n).toFixed(1)},${(y + d * n + q * c).toFixed(1)}`; const d = `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="24"/>${P(`M${p(t, 17)} L${p(t + u, 0)} L${p(t, -17)}Z`)}`; return `<g fill="${L}" stroke="${K}" stroke-width="12" stroke-linejoin="round">${d}</g><g fill="${L}">${d}</g>${G(x, y, g)}`; };
  const apple = (x, y, s = 1) => G(x, y, `${line('M0,-28 q2,-14 10,-20', 6)}${box('M0,-24 C-14,-36 -40,-30 -38,0 C-36,26 -16,38 0,30 C16,38 36,26 38,0 C40,-30 14,-36 0,-24Z', RED, 5)}${box('M8,-40 q18,-14 30,0 q-16,12 -30,0Z', MID, 3)}${line('M-24,-10 q2,-10 10,-12', 4, L)}`, s);
  const pear = (x, y, s = 1) => G(x, y, `${line('M0,-46 q-2,-12 6,-20', 6)}${box('M0,-48 C-18,-48 -14,-22 -26,-6 C-44,18 -28,36 0,36 C28,36 44,18 26,-6 C14,-22 18,-48 0,-48Z', PALE, 5)}${[[-12, 8], [6, 18], [14, 2], [-4, -12], [-16, 22]].map(([a, b]) => dot(a, b, 3, MID)).join('')}`, s);
  const row = (x, y, a, b, d = 86, s = 1) => list(a + b, (i) => (i < a ? apple : pear)(x + (i - (a + b - 1) / 2) * d, y, s));
  const bask = (x, y, s = 1, a = 3, b = 2) => G(x, y, `${line('M-200,-96 C-200,-290 200,-290 200,-96', 20)}${line('M-200,-96 C-200,-290 200,-290 200,-96', 10, TAN)}${list(a + b, (i) => (i < a ? apple : pear)((i - (a + b - 1) / 2) * 84, -122, 1.05))}${box('M-236,-100 H236 L200,0 H-200Z', TAN, 6)}${line('M-226,-70 H226 M-216,-38 H216', 4, MID)}${line(list(9, (i) => `M${-184 + i * 46},-96 V-4 `), 4, MID)}`, s);
  // ── 인물 ──
  const wing = [-1, 1].map((q) => `${box(`M${q * 14},-70 C${q * 50},-140 ${q * 116},-140 ${q * 104},-92 C${q * 96},-64 ${q * 50},-58 ${q * 14},-70Z`, L, 4)}${box(`M${q * 14},-62 C${q * 50},-64 ${q * 92},-46 ${q * 78},-22 C${q * 60},-8 ${q * 28},-36 ${q * 14},-62Z`, L, 4)}${line(`M${q * 20},-72 L${q * 86},-106`, 2.6, MID)}`).join('');
  const wand = `${line('M0,8 L18,-50', 7)}${G(20, -62, box('M0,-22 L6,-7 L22,-6 L10,4 L14,20 L0,11 L-14,20 L-10,4 L-22,-6 L-6,-7Z', TAN, 4))}`;
  const fy = folk('꼬마요정', { fw: 42, ft: 37, fc: 34, sq: 0.8, blush: 1, hb: [-1, 1].map((q) => box(`M${q * 34},-8 L${q * 72},-24 L${q * 38},18Z`, L, 4)).join(''), hat: `${box('M-42,10 C-52,-56 52,-56 42,10 C34,-10 20,-14 10,-22 C2,-12 -8,-12 -14,-22 C-22,-12 -34,-8 -42,10Z', TAN, 4)}${box('M-46,-16 C-46,-68 46,-68 46,-16 Q0,-32 -46,-16Z', MID, 5)}${line('M-28,-34 l12,10 M-10,-46 l12,12 M12,-46 l12,12 M-26,-24 l10,-12 M-4,-30 l10,-14 M18,-32 l10,-12', 3)}${line('M0,-58 q0,-14 10,-18', 8)}`, c: MID, c2: MID, w: 21, hw: 30, leg: 36, tor: 50, aw: 14, lw: 14, hy: -31, sleeve: 0, pants: 0, foot: TAN, under: wing, belly: box('M-32,-42 L-24,-14 L-14,-34 L-4,-10 L6,-34 L16,-12 L24,-34 L34,-22 L30,-52 H-30Z', MID, 4) });
  const straw = `${box('M-74,-20 C-50,-38 50,-38 74,-20 C50,-6 -50,-6 -74,-20Z', TAN, 5)}${box('M-34,-24 C-36,-62 36,-62 34,-24 Q0,-34 -34,-24Z', TAN, 5)}${line('M-34,-34 Q0,-44 34,-34', 7)}`;
  const pg = beast('돼지', { fw: 52, ft: 40, fc: 42, skin: PALE, e: 25, ey: 2, my: 30, back: [-1, 1].map((q) => box(`M${q * 30},-26 L${q * 62},-52 L${q * 62},-10 L${q * 48},-2Z`, TAN, 5)).join(''), snout: (o) => `${oval(0, 10, 21, 14, TAN, 5)}${dot(-7, 10, 4)}${dot(7, 10, 4)}${G(0, 33, { laugh: cap('M-16,-5 Q0,0 16,-5 C15,14 -15,14 -16,-5Z'), talk: cap('M-9,-4 Q0,-1 9,-4 Q9,9 0,9 Q-9,9 -9,-4Z'), flat: line('M-8,1 h16', 4.6), wow: `<ellipse cy="3" rx="7" ry="7" fill="${K}"/>` }[o.mood] || line('M-10,-2 q10,9 20,0', 4.6))}`, hat: G(0, -14, straw), c: L, w: 38, hw: 50, leg: 38, tor: 76, aw: 20, lw: 24, hy: -34, up: 78, sleeve: 50, belly: `${box('M-46,-72 Q0,-60 46,-72 L50,-34 Q0,-24 -50,-34Z', MID, 5)}${line('M-24,-68 V-112 M24,-68 V-112', 9, MID)}${dot(-24, -66, 5, L, 3)}${dot(24, -66, 5, L, 3)}` });
  const wHat = `${box('M-40,-22 C-34,-70 -16,-100 6,-128 C22,-136 44,-128 46,-108 C34,-112 26,-108 24,-96 C22,-70 32,-44 40,-22 Q0,-34 -40,-22Z', K, 4)}${line('M-37,-38 Q0,-50 37,-38', 9, TAN)}${G(-2, -76, cap('M0,-13 L4,-4 L13,-4 L6,3 L8,12 L0,7 L-8,12 L-6,3 L-13,-4 L-4,-4Z', L))}${box('M-78,-16 C-54,-36 54,-36 78,-16 C50,-4 -50,-4 -78,-16Z', K, 4)}`;
  const wt = folk('마녀', { fw: 45, ft: 37, fc: 38, sq: 0.8, blush: 1, glasses: 1, hc: L, hb: [[-42, -4, 18], [-50, 18, 16], [-40, 36, 14], [42, -4, 18], [50, 18, 16], [40, 36, 14]].map(([x, y, r]) => dot(x, y, r, L, 4)).join(''), hat: wHat, ...C.dress(K, 44), leg: 44, tor: 74, w: 32, hw: 40, aw: 20, over: `${box('M-34,-114 Q0,-86 34,-114 L42,-84 Q0,-56 -42,-84Z', MID, 4)}${dot(0, -78, 7, TAN, 4)}`, tall: 270 });
  // ── 가게 ──
  const awn = (x, y, w, n = 8) => `${list(n, (i) => box(`M${x + (i * w) / n},${y} h${w / n} v54 q${-w / n / 2},26 ${-w / n},0Z`, i % 2 ? L : MID, 5))}`;
  const stall = (g = '', y = 520) => `${ridge0}${awn(-10, 30, 1220, 12)}${g}${rect(-20, y, 1240, 26, L, 6)}${cap(`M-20,${y + 29} H1240 V740 H-20Z`, TAN)}`;
  const ridge0 = `${C.ridge(430, MID, 0.25)}`;
  const crate = (x, y, s = 1) => G(x, y, `${rect(-80, -60, 160, 60, TAN, 5)}${line('M-76,-32 H76', 4)}`, s);
  const cottage = (x, y, s = 1) => G(x, y, `${box('M-170,0 V-170 H170 V0Z', PALE, 7)}${box('M-220,-160 C-120,-190 -60,-300 20,-420 C50,-440 86,-424 86,-396 C60,-400 50,-380 60,-340 C80,-260 150,-190 220,-160 Q0,-130 -220,-160Z', MID, 7)}${rect(40, -110, 80, 110, K, 5)}${dot(56, -52, 5, L)}${rect(-140, -116, 130, 70, L, 6)}${line('M-75,-116 V-46', 5)}${awn(-154, -136, 158, 5)}`, s);
  const plain = (g) => cap('M-40,-20 H1240 V715 H-40Z', CR) + g;
  const ring = (x, y, rx, ry, c = L, sw = 7) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${K}" stroke-width="${sw}"/>`;
  const spark = (x, y, r, n = 8) => rays(x, y, r, n, 0, 360 - 360 / n, 24, RED, 7);
  const mark = (x, y, n) => list(n, (i) => dot(x + (i - (n - 1) / 2) * 20, y, 7));
  return [
    S(0, 0, () => `${C.ridge(420, MID, 0.3)}${floor(590, TAN)}${tree(100, 600, 1.4)}${tree(1120, 600, 1.2, 'pale')}${cottage(720, 596, 1.25)}` + fy(370, 660, 1.6, { mood: 'laugh', arm: [46, -44], hold: wand })),
    S(1, 1, () => stall() + bask(600, 560, 1.7)),
    S(2, 2, () => stall(crate(1040, 520)) + pg(400, 720, 2.1, { n: 1, mood: 'talk', arm: [64, -34], arm2: [-60, 40] }) + line('M610,210 l24,-16 M620,250 h30 M612,286 l24,14', 7) + fy(910, 640, 1.8, { mood: 'wow' })),
    S(3, 3, () => stall() + fy(360, 760, 2.7, { n: 1, mood: 'worry', arm: [62, -10], arm2: [-62, -10] }) + bask(850, 540, 1.05)),
    S(4, 5, () => stall() + pg(330, 780, 2.3, { n: 1, mood: 'talk', arm: [84, -14] }) + say(700, 220, 190, 190, apple(0, 6, 1.7), 500, 330) + say(950, 300, 190, 190, pear(0, 10, 1.6), 520, 380)),
    S(5, null, () => stall() + bask(780, 550, 1.25) + fy(300, 740, 2.4, { n: 1, mood: 'flat', arm: [80, -20], look: [1, 0], brow: 'up' }) + ask(780, 160, 1)),
    S(6, null, () => stall() + pg(600, 930, 3.5, { mood: 'laugh', arm: [34, 14], arm2: [-34, 14] })),
    S(7, 7, () => plain(ring(780, 320, 330, 230, PALE) + row(780, 250, 3, 0, 110, 1.3) + row(780, 410, 0, 2, 120, 1.3)) + pg(240, 790, 2.1, { n: 1, mood: 'laugh', arm: [92, -40] })),
    S(8, null, () => plain(ring(760, 320, 370, 245, PALE) + ring(620, 320, 150, 150) + ring(920, 320, 150, 150) + apple(620, 262, 1.2) + apple(570, 360, 1.2) + apple(670, 360, 1.2) + pear(870, 330, 1.3) + pear(966, 330, 1.3)) + pg(190, 790, 1.9, { n: 1, mood: 'talk', arm: [88, -40] })),
    S(9, 8, () => stall() + fy(400, 760, 2.6, { n: 1, mood: 'laugh', arm: [84, -30], hold: apple(0, -34, 1) }) + pg(920, 760, 1.9, { mood: 'kind', arm2: [-70, -26] })),
    S(10, null, () => stall() + pg(210, 730, 2, { mood: 'laugh', arm: [104, -14] }) + apple(424, 420, 2) + [[474, 376, 24], [488, 410, 20]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${CR}"/>`).join('') + line('M452,366 q0,30 22,34 q-8,20 14,30', 6) + line('M500,320 l24,-18 M516,354 l30,-6', 6) + bask(860, 560, 1.25, 2, 2)),
    S(11, 9, () => stall() + bask(740, 570, 1.4, 2, 2) + fy(240, 720, 2.2, { mood: 'laugh', arm: [70, -40], hold: wand }) + apple(560, 160, 1.7) + spark(560, 160, 84) + line('M430,300 q30,-60 60,-80', 6, K, 'stroke-dasharray="2 16"')),
    S(12, 10, () => plain('') + row(600, 220, 3, 0, 190, 2.1) + row(600, 460, 0, 2, 190, 2.1)),
    S(13, 11, () => stall(crate(150, 520)) + wt(720, 740, 2, { n: 1, mood: 'laugh', arm: [50, -40] }) + fy(330, 680, 1.8, { mood: 'laugh', look: [1, 0] })),
    S(14, 12, () => stall() + wt(290, 850, 2.5, { n: 1, mood: 'talk', arm: [66, -26], hold: line('M0,0 V-30', 12) + line('M0,0 V-30', 5, L) }) + bask(840, 550, 1.3) + ask(840, 160, 1.1)),
    S(15, 13, () => plain('') + fy(230, 760, 2.4, { n: 1, mood: 'laugh', arm: [70, -40] }) + row(790, 190, 3, 0, 170, 1.9) + [[620, 0], [790, 0]].map(([x]) => line(`M${x},270 V360`, 6, MID, 'stroke-dasharray="4 16"')).join('') + pear(620, 440, 1.7) + pear(790, 440, 1.7)),
    S(16, 14, () => plain('') + wt(230, 800, 2.1, { n: 1, mood: 'kind', arm: [80, -20] }) + ring(610, 310, 160, 190) + ring(1020, 310, 160, 190) + apple(610, 210, 1.3) + apple(552, 340, 1.3) + apple(668, 340, 1.3) + pear(965, 310, 1.4) + pear(1075, 310, 1.4) + line('M790,310 H840 M806,292 L786,310 L806,328 M824,292 L844,310 L824,328', 9)),
    S(17, 15, () => plain('') + wt(200, 790, 2, { n: 1, mood: 'talk', arm: [80, -20] }) + ring(530, 320, 150, 170) + apple(530, 230, 1.2) + apple(478, 340, 1.2) + apple(582, 340, 1.2) + ask(720, 310, 1.2) + ring(970, 320, 200, 215, PALE) + apple(970, 205, 1.1) + pear(900, 310, 1.2) + pear(1040, 310, 1.2) + apple(910, 430, 1.1) + apple(1030, 430, 1.1)),
    S(18, 16, () => stall() + fy(270, 740, 2.3, { mood: 'flat', arm: [26, 6], look: [1, -0.5] }) + think(830, 290, 210, row(0, 10, 3, 2, 100, 1) + ask(0, -120, 1), [360, 330], 310)),
    S(19, null, () => stall() + fy(230, 740, 2.2, { n: 1, mood: 'talk', arm: [80, -10] }) + list(5, (i) => (i < 3 ? apple(460 + i * 160, 270, 1.6) + mark(460 + i * 160, 380, i + 1) : dim(pear(460 + i * 160, 270, 1.6), 0.35)))),
    S(20, 17, () => stall() + fy(230, 740, 2.2, { n: 1, mood: 'laugh', arm: [80, -10] }) + list(5, (i) => (i < 3 ? apple : pear)(460 + i * 160, 270, 1.6) + mark(460 + i * 160, 380, i + 1)) + line('M400,424 q0,26 40,26 H720 l20,20 l20,-20 H1060 q40,0 40,-26', 8, RED)),
    S(21, 18, () => plain('') + fy(190, 730, 2.1, { n: 1, mood: 'laugh', arm: [46, -44], arm2: [-46, -44] }) + rect(360, 110, 780, 170, L, 6) + rect(360, 340, 780, 170, PALE, 6) + list(3, (i) => apple(440 + i * 155, 200, 1.5)) + list(5, (i) => (i < 3 ? apple : pear)(440 + i * 155, 430, 1.5)) + list(2, (i) => `<circle cx="${905 + i * 155}" cy="195" r="46" fill="none" stroke="${MID}" stroke-width="5" stroke-dasharray="4 14"/>`)),
    S(22, 19, () => plain('') + wt(220, 790, 2.1, { n: 1, mood: 'laugh', arm: [84, -30] }) + ring(790, 310, 350, 235, PALE) + ring(650, 320, 165, 160) + apple(650, 246, 1.35) + apple(596, 366, 1.35) + apple(704, 366, 1.35) + pear(920, 320, 1.5) + pear(1040, 320, 1.5) + arr(476, 130, 546, 212, RED, 11)),
    S(23, null, () => stall(crate(1080, 520)) + wt(390, 740, 2, { mood: 'kind', arm: [104, -10], hold: pear(4, -42, 1) }) + spark(606, 400, 92) + fy(900, 690, 2, { mood: 'laugh', arm2: [-62, -30], arm: [50, -30] })),
    S(24, null, () => stall() + fy(600, 650, 2.7, { mood: 'kind', arm: [16, 6], arm2: [-16, 6], top: '' }) + pear(600, 498, 1.6) + [-1, 1].map((q) => G(600 + q * 46, 514, `${oval(0, 0, 24, 20, L, 6)}${line('M-10,-8 H8 M-10,3 H8', 4)}`, 1, -q)).join('') + [[250, 250], [950, 250], [180, 400], [1020, 400]].map(([x, y]) => line(`M${x - 14},${y} h28 M${x},${y - 14} v28 M${x - 9},${y - 9} l18,18 M${x + 9},${y - 9} l-18,18`, 4, K)).join('')),
    S(25, null, () => `${C.ridge(420, MID, 0.3)}${floor(600, TAN)}${tree(1090, 610, 1.3)}` + cottage(860, 606, 0.9) + A(fy(420, 640, 2.2, { n: 1, mood: 'laugh', arm: [70, -34], arm2: [-48, -48], hold: pear(6, -42, 1), walk: true }), { t: [[0, 0], [0, -26]] })),
    S(26, 20, () => plain('') + bask(600, 560, 2.2, 0, 0) + ring(600, 250, 400, 190, PALE) + ring(430, 250, 165, 140) + ring(790, 250, 150, 140) + apple(430, 190, 1.2) + apple(376, 296, 1.2) + apple(484, 296, 1.2) + pear(740, 260, 1.35) + pear(840, 260, 1.35)),
  ];
};
