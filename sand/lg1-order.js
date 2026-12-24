// 순서를 찾아라. ko·en: 단계마다 시작하는 본문 줄 번호
// 제빵사 — 덩치 큰 밤색 곰, 부푼 요리 모자, 콧수염 같은 밝은 주둥이, 긴 앞치마, 목수건    생쥐 — 작은 흰 생쥐, 가는 귀, 정수리 뻗친 털, 줄무늬 목도리
// 토끼 — 갈색 토끼, 곧게 선 긴 귀, 귀 사이에 묶은 점박이 머릿수건, 주근깨
// 카드: d 반죽 · g 부풀리기 · b 굽기 · c 크림. 4줄까지는 굽기·크림·반죽·부풀리기로 섞임
// 14줄 [ ][ ][ ][크림] → 15줄 [반죽][부풀리기][ ][크림] → 16줄 [반죽][부풀리기][굽기][크림]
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
  const DOT = 'stroke-dasharray="4 16"';
  // ── 카드 그림(가운데 원점) ──
  const bowl = (h) => `${box(`M-46,4 C-46,${4 - h * 1.35} 46,${4 - h * 1.35} 46,4Z`, L, 5)}${box('M-56,4 H56 C52,44 30,50 0,50 C-30,50 -52,44 -56,4Z', MID, 5)}`;
  const bun = (cr = 0) => `${box('M-54,30 C-66,-34 66,-34 54,30 Q0,44 -54,30Z', TAN, 5)}${cr ? box('M-46,-2 C-52,-22 -34,-28 -28,-22 C-30,-40 -4,-42 0,-32 C-2,-50 10,-54 16,-48 C20,-44 16,-38 12,-34 C28,-42 38,-30 32,-22 C48,-26 54,-8 44,0 C36,12 24,2 16,6 C6,16 -6,4 -14,6 C-26,14 -40,10 -46,-2Z', L, 5) : line('M-24,-8 l10,14 M-4,-12 l10,16 M16,-10 l10,14', 4)}`;
  const fire = (x, y, s = 1) => C.flame(x, y, s);
  const ovenS = (g) => `${box('M-60,54 V-10 C-60,-72 60,-72 60,-10 V54Z', MID, 5)}${box('M-40,30 V-4 C-40,-46 40,-46 40,-4 V30Z', K, 3)}${g}${fire(-24, 52, 0.5)}${fire(0, 52, 0.6)}${fire(24, 52, 0.5)}`;
  const PIC = {
    d: `${box('M-50,34 C-60,-10 -30,-14 0,-10 C30,-14 60,-10 50,34 Q0,44 -50,34Z', L, 5)}${line('M-20,8 q10,8 20,0 M8,16 q10,6 18,-2', 4, MID)}${[-1, 1].map((q) => `${line(`M${q * 70},-74 L${q * 28},-24`, 26)}${line(`M${q * 70},-74 L${q * 28},-24`, 16, MID)}${oval(q * 24, -18, 19, 15, L, 5)}${line(`M${q * 24 - 6},-8 v-9 M${q * 24 + 5},-8 v-9`, 3)}`).join('')}`,
    g: `${bowl(58)}${line('M-70,-10 V-60 M-82,-46 L-70,-62 L-58,-46 M70,-10 V-60 M58,-46 L70,-62 L82,-46', 7, RED)}`,
    b: ovenS(G(0, 8, bun(), 0.58)),
    c: G(0, 14, bun(1), 1.15),
  };
  const card = (x, y, t, s = 1, r = 0) => G(x, y, `<rect x="-92" y="-100" width="184" height="200" rx="16" fill="${L}" stroke="${K}" stroke-width="6"/>${t ? G(0, 2, PIC[t]) : `<rect x="-76" y="-84" width="152" height="168" rx="10" fill="${TAN}" stroke="${K}" stroke-width="3"/>${G(0, 0, bun(), 0.8)}`}`, s, 1, r);
  const slot = (x, y, s = 1) => G(x, y, `<rect x="-92" y="-100" width="184" height="200" rx="16" fill="${L}" fill-opacity=".5" stroke="${K}" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round"/>`, s);
  const rowC = (t, y, s = 1.2, d = 262) => [...t].map((c, i) => (c === '_' ? slot : card)(600 + (i - 1.5) * d, y, ...(c === '_' ? [s] : [c, s]))).join('') + list(3, (i) => line(`M${600 + (i - 1) * d - 12},${y} h22 m-10,-10 l12,10 l-12,10`, 7));
  // ── 인물 ──
  const toque = `${box('M-32,-26 L-36,-56 C-66,-62 -58,-104 -28,-96 C-20,-120 20,-120 28,-96 C58,-104 66,-62 36,-56 L32,-26 Q0,-38 -32,-26Z', L, 5)}${line('M-34,-52 Q0,-62 34,-52', 4)}`;
  const br = beast('제빵사', { fw: 52, ft: 42, fc: 40, skin: MID, e: 20, back: [-1, 1].map((q) => dot(q * 42, -36, 19, MID, 5) + dot(q * 42, -36, 9, TAN)).join(''), hat: G(0, -4, toque), c: L, w: 40, hw: 48, leg: 40, tor: 88, aw: 24, lw: 26, hy: -34, up: 118, sleeve: 60, belly: `${box('M-26,-104 H26 L34,-68 H-34Z M-46,-70 H46 L50,-24 Q0,-14 -50,-24Z', PALE, 4)}${box('M-26,-128 Q0,-112 26,-128 L30,-116 Q0,-96 -30,-116Z', RED, 4)}` });
  const ms = beast('생쥐', { fw: 38, ft: 33, fc: 36, sq: 0.6, skin: L, mz: L, ns: 6, my: 22, e: 15, back: [-1, 1].map((q) => `<ellipse cx="${q * 34}" cy="-40" rx="17" ry="24" transform="rotate(${q * 24},${q * 34},-40)" fill="${L}" stroke="${K}" stroke-width="5"/>`).join(''), hat: line('M-4,-32 q-6,-16 -14,-18 M2,-34 V-54 M8,-32 q4,-14 14,-16', 5), c: PALE, w: 21, hw: 26, leg: 28, tor: 50, aw: 14, lw: 15, up: 72, under: `${line('M18,-30 C70,-20 66,-70 94,-60', 7, MID)}`, over: `${box('M-24,-84 Q0,-68 24,-84 V-70 Q0,-52 -24,-70Z M8,-66 L14,-34 H30 L24,-70Z', MID, 4)}${line('M-10,-76 v14 M6,-74 v14 M14,-50 h14', 4, L)}` });
  const rEar = [-1, 1].map((q) => `${box(`M${q * 4},-30 C${q * 2},-84 ${q * 14},-124 ${q * 28},-122 C${q * 44},-118 ${q * 40},-70 ${q * 32},-26Z`, TAN, 5)}${cap(`M${q * 14},-40 C${q * 14},-80 ${q * 20},-104 ${q * 27},-104 C${q * 34},-96 ${q * 32},-66 ${q * 27},-38Z`, PALE)}`).join('');
  const scarfR = `${box('M-44,-4 C-46,-24 -30,-40 0,-40 C30,-40 46,-24 44,-4 C30,-20 -30,-20 -44,-4Z', L, 4)}${[[-30, -20], [-14, -30], [4, -30], [22, -26], [36, -14]].map(([x, y]) => dot(x, y, 4, MID)).join('')}`;
  const rb = beast('토끼', { fw: 42, ft: 37, fc: 36, back: rEar, skin: TAN, mz: L, ns: 7, hat: `${scarfR}${line('M-5,28 h10', 0.1)}`, mark: [[-32, 16], [-34, 23], [32, 16], [34, 23]].map(([x, y]) => dot(x, y, 2.6)).join(''), c: MID, w: 24, hw: 30, leg: 38, tor: 62, up: 156, belly: box('M-20,-78 H20 L24,-54 H-24Z M-32,-56 H32 L36,-24 Q0,-14 -36,-24Z', L, 4) });
  // ── 빵집 ──
  const oven = (x, y, s = 1, g = '', lit = 0) => G(x, y, `${box('M-210,0 V-200 C-210,-380 210,-380 210,-200 V0Z', PALE, 8)}${line('M-206,-60 H206 M-206,-120 H-130 M130,-120 H206 M-206,-180 H-130 M130,-180 H206 M-186,-250 H-110 M110,-250 H186 M-150,-60 V0 M-40,-60 V0 M70,-60 V0 M170,-60 V-120 M-170,-60 V-120', 4, MID)}${rect(-40, -420, 80, 90, PALE, 7)}${box('M-130,-70 V-170 C-130,-280 130,-280 130,-170 V-70Z', K, 7)}${lit ? list(5, (i) => fire(-90 + i * 45, -76, 0.9 + (i % 2) * 0.3)) : ''}${g}`, s);
  const loaf = (x, y, s = 1) => G(x, y, `${box('M-60,0 C-70,-50 70,-50 60,0Z', TAN, 5)}${line('M-30,-30 l12,18 M-4,-34 l12,20 M22,-32 l12,18', 4)}`, s);
  const shelfB = (x, y, n = 3) => `${rect(x, y, n * 110 + 20, 14, MID, 5)}${list(n, (i) => loaf(x + 65 + i * 110, y - 2, 0.75))}`;
  const shop = (g = '') => `${room(CR, 580, TAN, 0.6)}${g}`;
  const bench = (y = 510) => `${rect(-20, y, 1240, 28, L, 6)}${cap(`M-20,${y + 31} H1240 V740 H-20Z`, TAN)}`;
  const plain = (g) => cap('M-40,-20 H1240 V715 H-40Z', CR) + g;
  const phone = `<rect x="-11" y="-30" width="22" height="44" rx="5" fill="${K}"/>`;
  const wind = (x, y, s = 1) => G(x, y, line('M0,0 H200 q50,0 50,-34 q-4,-30 -34,-26 q-22,6 -16,26 M-40,46 H130 M30,84 H250 q40,2 40,30 q-6,24 -30,18', 8, MID), s);
  const big = (g, x, y, s) => G(x, y, g, s);
  const paw = (x, y, c, g = '', s = 1) => G(x, y, `${g}${line('M10,-6 L700,-230', 78)}${line('M10,-6 L700,-230', 64, c)}${dot(0, 0, 44, c, 7)}${line('M-34,-14 h24 M-36,4 h24 M-28,22 h22', 5)}`, s);
  const NUM = ['M-6,-14 L4,-22 V22', 'M-12,-12 C-10,-26 14,-26 12,-8 C10,4 -8,12 -12,22 H14', 'M-11,-18 C2,-28 16,-14 2,-2 C18,2 12,26 -12,18', 'M6,22 V-22 L-14,10 H16'];
  return [
    S(0, 0, () => shop(oven(250, 580, 0.95, '', 1) + shelfB(760, 150, 3)) + br(620, 690, 1.7, { mood: 'smile', arm: [60, -6] }) + [780, 870, 960, 1050].map((x, i) => card(x, 420, '', 0.66, -9 + i * 6)).join('')),
    S(1, null, () => shop() + bench(470) + card(600, 300, 'd', 1.9) + paw(770, 330, MID, line('M24,-36 L-62,50', 15) + line('M24,-36 L-50,38', 7, TAN), 1) + [[180, 560], [330, 580], [960, 570]].map(([x, y], i) => G(x, y, `${rect(-70, -15, 116, 30, [RED, K, L][i], 5)}${box('M46,-15 L78,0 L46,15Z', [RED, K, L][i], 5)}${line('M-50,-13 v26 M28,-13 v26', 5, i === 1 ? L : K)}`, 1, 1, [-12, 8, 16][i])).join('')),
    S(2, 1, () => shop(rect(90, 110, 190, 230, L, 7) + box('M90,110 L30,80 V360 L90,340Z M280,110 L340,80 V360 L280,340Z', PALE, 6)) + wind(300, 170, 1.2) + wind(420, 440, 0.9) + A(card(480, 260, 'c', 0.85, -24), { t: [[0, 0], [14, -14]] }) + A(card(700, 420, 'd', 0.85, 18), { t: [[0, 0], [10, 12]] }) + A(card(860, 200, 'b', 0.85, 38), { t: [[0, 0], [16, -8]] }) + A(card(1040, 400, 'g', 0.85, -16), { t: [[0, 0], [12, 10]] })),
    S(3, null, () => shop(shelfB(60, 160, 3)) + ms(430, 760, 2.8, { n: 1, mood: 'worry', arm: [44, -36], arm2: [-44, -36] }) + card(780, 540, 'b', 0.72, -30) + card(930, 560, 'd', 0.72, 14) + card(1080, 530, 'c', 0.72, 44) + card(860, 390, 'g', 0.72, 8)),
    S(4, 2, () => plain('') + ['b', 'c', 'd', 'g'].map((t, i) => card(150 + i * 230, 210, t, 1.1, [-4, 3, -3, 4][i])).join('') + rb(1040, 760, 2, { n: 1, mood: 'talk', arm2: [-66, -30] })),
    S(5, 3, () => shop() + bench(530) + ms(270, 690, 2.3, { n: 1, mood: 'laugh', arm: [62, -36] }) + think(780, 270, 210, `${G(0, 40, bun(1), 2.6)}`, [360, 340], 300)),
    S(6, 4, () => shop() + rb(230, 760, 2, { n: 1, mood: 'worry', arm: [66, -26] }) + big(`${ovenS('')}${G(0, 6, `${box('M-34,18 C-40,-12 40,-12 34,18Z', TAN, 2)}${box('M-30,4 C-34,-12 34,-12 30,4 V22 q-6,8 -8,-2 q-4,-10 -8,4 V32 q-6,6 -8,-2 V14 q-6,-6 -8,2 V24 q-6,8 -9,-2Z', L, 2)}`)}`, 780, 300, 4)),
    S(7, null, () => shop(oven(960, 580, 0.85)) + ms(400, 800, 2.9, { n: 1, mood: 'sad', brow: 'up', mouth: 'flat', arm: [30, -4] }) + G(640, 150, bun(1), 1.7) + arr(740, 190, 850, 260, K, 11) + no(792, 224, 1)),
    S(8, 5, () => split(shop('') + ms(180, 690, 2, { mood: 'wow', arm: [34, -16], hold: phone }) + rb(410, 700, 1.8, { mood: 'smile', look: [-1, 0] }), plain('') + G(610, 40, list(6, (i) => box(`M${i * 104},0 h104 v52 q-52,28 -104,0Z`, i % 2 ? L : MID, 5))) + `${rect(620, 520, 600, 200, TAN, 6)}` + [[1010, 505], [1070, 505], [1130, 505], [1040, 460], [1100, 460]].map(([x, y]) => dot(x, y, 28, L, 5)).join('') + br(840, 720, 1.9, { mood: 'talk', arm2: [-48, -10], hold2: phone, arm: [54, 60], hold: `${line('M-20,4 Q0,-30 20,4', 6)}${box('M-34,2 H34 L28,48 H-28Z', TAN, 5)}` })) + line('M530,120 q18,-22 36,0 q18,22 36,0 q18,-22 36,0 q18,22 36,0', 8, RED)),
    S(9, 6, () => plain('') + G(-20, 30, list(12, (i) => box(`M${i * 104},0 h104 v52 q-52,28 -104,0Z`, i % 2 ? L : MID, 5))) + br(430, 860, 2.6, { n: 1, mood: 'laugh', arm: [74, -30], hold: line('M-10,0 L-18,-34 M0,0 V-40 M10,0 L18,-34', 16) + line('M-10,0 L-18,-34 M0,0 V-40 M10,0 L18,-34', 8, MID), arm2: [-54, -10], hold2: phone }) + [800, 930, 1060].map((x) => rect(x - 48, 230, 96, 130, L, 6) + ask(x, 298, 0.7)).join('')),
    S(10, 7, () => plain('') + br(180, 790, 1.8, { n: 1, mood: 'talk', arm: [80, -20] }) + card(560, 310, 'd', 1.6) + arr(730, 310, 830, 310, RED, 14) + card(1000, 310, 'g', 1.6)),
    S(11, 8, () => plain('') + br(180, 790, 1.8, { n: 1, mood: 'talk', arm: [80, -20] }) + card(560, 310, 'g', 1.6) + arr(730, 310, 830, 310, RED, 14) + card(1000, 310, 'b', 1.6)),
    S(12, 9, () => plain('') + rowC('___c', 180, 1) + arr(993, 400, 993, 298, RED, 14) + br(420, 860, 1.9, { n: 1, mood: 'kind', arm: [96, -26] })),
    S(13, 10, () => plain('') + rowC('____', 150, 0.95) + ['b', 'c', 'd', 'g'].map((t, i) => card(330 + i * 180, 440, t, 0.8, [-8, 5, -5, 8][i])).join('') + ms(110, 640, 1.6, { mood: 'flat', arm: [26, 2], look: [1, 0] }) + rb(1090, 650, 1.5, { mood: 'flat', arm2: [-26, 6], look: [-1, 0] })),
    S(14, 11, () => plain('') + rowC('___c', 180) + rb(790, 800, 1.75, { n: 1, mood: 'talk', arm: [78, -44] }) + ms(330, 720, 1.9, { mood: 'smile', look: [1, -1] })),
    S(15, 12, () => plain('') + rowC('dg_c', 180) + arr(210, 390, 210, 316, RED, 12) + ms(330, 740, 2.1, { n: 1, mood: 'laugh', arm2: [-54, -44] }) + rb(860, 800, 1.75, { mood: 'smile', look: [-1, -1] })),
    S(16, 13, () => plain('') + rowC('dgbc', 180) + arr(732, 390, 732, 316, RED, 12) + rb(600, 800, 1.75, { n: 1, mood: 'talk', arm: [66, -40] }) + ms(240, 740, 1.9, { mood: 'smile', look: [1, -1] })),
    S(17, 14, () => shop() + rowC('dgbc', 150, 0.86, 230) + ms(380, 750, 2.3, { n: 1, mood: 'laugh', arm: [44, -44], arm2: [-44, -44] }) + rb(820, 800, 1.9, { mood: 'laugh', arm: [48, 2], arm2: [-48, 2] })),
    S(18, 15, () => shop(shelfB(60, 150, 3)) + ms(370, 640, 2.1, { mood: 'kind', arm: [54, 14], look: [1, 1] }) + rb(830, 640, 2, { mood: 'laugh', arm2: [-60, 10], look: [-1, 1] }) + bench(530) + G(600, 500, `${box('M-130,30 C-150,-40 -60,-60 0,-46 C60,-64 150,-40 130,30 Q0,50 -130,30Z', L, 6)}${line('M-60,-10 q20,16 40,0 M20,4 q20,14 44,-4', 5, MID)}`) + G(500, 480, line('M-30,-24 L10,-2', 34) + line('M-30,-24 L10,-2', 24, L)) + G(710, 480, line('M30,-24 L-10,-2', 34) + line('M30,-24 L-10,-2', 24, TAN)) + G(1060, 520, `${box('M-54,0 C-64,-50 -50,-90 -34,-96 H34 C50,-90 64,-50 54,0Z', PALE, 6)}${line('M-34,-96 q-14,-20 -4,-30 M34,-96 q14,-20 4,-30 M-34,-96 H34', 6)}`)),
    S(19, null, () => shop(win(160, 70, 280, 260, { g: sun(300, 190, 40) })) + bench(480) + G(560, 490, bowl(16), 1.5) + arr(660, 450, 730, 450, RED, 12) + G(880, 480, bowl(86), 2.4) + line('M700,330 q-20,-30 0,-60 M1060,330 q20,-30 0,-60', 7, MID)),
    S(20, 16, () => shop() + oven(600, 640, 1.45, [-66, 0, 66].map((x) => G(x, -112, bun(), 0.62)).join(''), 1) + steam(290, 260, 1.4, 2) + steam(910, 260, 1.4, 2) + ms(170, 650, 1.6, { mood: 'kind' }) + rb(1040, 660, 1.6, { mood: 'kind' })),
    S(21, 17, () => shop(shelfB(700, 130, 3)) + bench(500) + G(560, 440, bun(1), 3) + paw(790, 250, TAN, line('M0,0 L-110,70', 22) + line('M0,0 L-110,70', 11, L), 0.95) + plate(960, 540, 150) + G(960, 512, bun(), 1.3) + plate(180, 540, 150) + G(180, 508, bun(1), 1.3)),
    S(22, 18, () => shop(door(80, 580, 210, 430)) + br(400, 730, 2.1, { n: 1, mood: 'laugh', eyes: 'shut', arm: [54, 66], hold: `${line('M-20,4 Q0,-34 20,4', 6)}${box('M-36,2 H36 L30,50 H-30Z', TAN, 5)}` }) + rect(780, 520, 460, 200, L, 6) + plate(960, 520, 130) + G(960, 490, bun(1), 1.5) + line('M830,410 C740,420 700,330 590,366 M850,360 C760,350 720,280 620,320', 7, MID)),
    S(23, 19, () => shop(shelfB(60, 140, 2)) + ms(430, 830, 3.1, { n: 1, mood: 'laugh', arm: [92, -6], hold: G(14, -30, bun(1), 0.75) }) + rb(1000, 760, 1.8, { mood: 'laugh' })),
    S(24, null, () => plain('') + ['d', 'g', 'b', 'c'].map((t, i) => card(160 + i * 225, 220, t, 1.08) + dot(160 + i * 225, 360, 30, TAN, 5) + G(160 + i * 225, 360, line(NUM[i], 6), 0.8)).join('') + rb(1050, 760, 2, { n: 1, mood: 'smile', arm2: [-62, -26], hold2: line('M6,14 L-14,-36', 12) })),
    S(25, null, () => shop(win(520, 60, 160, 170) + shelfB(60, 160, 3)) + ms(260, 610, 1.9, { mood: 'laugh', arm: [62, 8], hold: G(0, -26, bun(1), 0.6) }) + br(570, 670, 2, { n: 1, mood: 'laugh', arm: [80, 0], hold: G(8, -28, bun(1), 0.6) }) + rb(1020, 640, 1.8, { mood: 'laugh', arm2: [-66, 4], hold2: G(0, -28, bun(1), 0.6) }) + rect(60, 545, 1080, 34, L, 6) + cap('M60,582 H1140 V740 H60Z', TAN)),
    S(26, 20, () => plain('') + rowC('dgbc', 270, 1.15) + [0, 1, 2, 3].map((i) => list(i + 1, (j) => dot(207 + i * 262 + (j - i / 2) * 24, 430, 8))).join('')),
  ];
};
