// 위대한 유산 10화. ko·en: 단계마다 시작하는 본문 줄 번호. 1820년대 런던 감옥 병실, 켄트의 대장간, 열한 해 뒤의 저택 터
// 매그위치 — 흰 셔츠, 여윈 볼, 희끗한 옆머리 / 핍 — 열한 해 뒤에는 옅은 옆수염과 어두운 옷, 같은 얼굴 / 조 — 옅은 곱슬머리와 앞치마 / 비디 — 혼례날 흰 옷과 꽃
// 에스텔라 — 별 머리핀, 어두운 옷과 황토 어깨 망토, 내려온 턱 / 꼬마 핍 — 작은 핍의 정수리 머리칼. 죽음은 맞잡은 손과 창빛으로만
import teen from './kit-teen.js';
export default (k) => {
  const T = teen(k), { K, L, RED, A, N, G, P, at, TAN, MID, PALE, line, box, cap, rect, dot, oval, list, dim, SC, rain, sil, doll, bust, aura, gloom, drizzle } = T;
  // ── 사람 ──
  const BR = '#5a3c20', GR = '#9c8258', HR = '#8f6a38', YW = '#e0c288';
  const clip = (d, g) => { const i = `ge${T.uidT()}`; return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${g}</g>`; };
  const per = (name, v, H = null, hB = '') => { const h = H || {}, mk = (w, more = {}) => doll(name, { ...v, ...(H ? { hat: h[w] || h.q } : {}), view: w, ...more }), P0 = { q: mk('q'), front: mk('front'), side: mk('side'), back: mk('back', { over: hB }) }, pk = (o = {}) => P0[o.view || 'q']; const f = (x, y, s = 1, o = {}, d = 1) => pk(o)(x, y, s, o, d); f.at = (o = {}, d = 1) => pk(o).at(o, d); f.who = name; f.v = v; return f; };
  const hat4 = (q, back = '<g></g>', front = q) => ({ q, front, side: q, back });
  const PH = `${box('M-16,-24 C-27,-27 -31,-38 -22,-43 C-23,-36 -12,-34 3,-31Z', HR, 3)}${line('M-10,-27 q8,-5 18,-3', 2, BR)}`;
  const PF = PH + [[-9, 7], [-4, 10], [18, 7], [14, 10.5]].map(([a, b]) => dot(a, b, 1.5, MID)).join('');
  const PV = { hair: 'crop', hc: HR, bcol: BR, w: 21, ch: 26, jaw: 0.35, foot: K };
  const pk = per('핍', { ...PV, kid: 1, w: 21, ch: 23, top: 'blouse', c: MID, c2: TAN, bottom: 'slim', patch: 1, over: box('M-14,-70 Q3,-58 19,-70 L20,-58 L8,-50 L12,-32 L2,-36 L-2,-51 L-15,-58Z', PALE, 2.6) }, hat4(PF, PH));
  const CRV = `${box('M-14,-112 Q2,-101 18,-112 L18,-91 Q2,-80 -14,-91Z', L, 3)}${box('M2,-90 L-14,-98 V-80Z M2,-90 L18,-98 V-80Z', L, 2.4)}`;
  const PW = `${box('M-9,-88 H16 L18,2 H-12Z', PALE, 3)}${line('M-8,-66 H16 M-9,-46 H17 M-10,-26 H17 M-11,-8 H18 M-1,-82 V0 M9,-82 V0', 2.2, MID)}${CRV}`;
  const GV = { ...PV, leg: 66, tor: 96, bw: 23, top: 'suit', c: MID, c2: PALE, bottom: 'slim', over: PW };
  const pg = per('핍', GV, hat4(PF, PH));
  const pgS = per('핍', { ...GV, top: 'blouse', c: L, over: '' }, hat4(PF, PH));
  const po = per('핍', { ...GV, c: BR, c2: MID, over: `${box('M-9,-88 H16 L18,2 H-12Z', TAN, 3)}${list(4, (i) => dot(4, -66 + i * 18, 2.6, K))}${CRV}` }, hat4(`${cap('M-22,-6 L-13,0 L-11,17 L-19,13Z M22,-6 L19,0 L16,15 L20,10Z', HR)}${PF}`, PH));
  const JHR = [[-24, 2, 8], [-27, -10, 9], [-22, -23, 10], [-10, -33, 10], [4, -36, 11], [17, -30, 10], [25, -18, 9]].map(([a, b, r]) => dot(a, b, r, PALE, 2.8)).join('') + line('M-18,-20 q6,-6 12,-4 M0,-30 q7,-5 13,0', 2, TAN);
  const JHB = `${box('M-26,-4 C-34,-46 34,-46 26,-4 C26,18 -26,18 -26,-4Z', PALE, 3)}${[[-24, -10], [-16, -28], [0, -34], [16, -28], [24, -10], [-14, 8], [0, 12], [14, 8], [-8, -12], [9, -12]].map(([a, b]) => dot(a, b, 9, PALE, 2.6)).join('')}`;
  const JV = { hair: 'none', hc: PALE, bcol: GR, w: 25, ch: 27, jaw: 0.7, bw: 35, leg: 64, tor: 102, fat: 0.25, al: 42, foot: K };
  const JAP = `${line('M-20,-98 L-17,-70 M26,-98 L23,-70', 6, BR)}${box('M-19,-74 H25 L32,-8 L36,52 Q2,64 -32,52 L-28,-8Z', MID, 3.6)}${line('M-28,-10 H32', 5, TAN)}`;
  const jo = per('조', { ...JV, top: 'blouse', c: PALE, c2: BR, bottom: 'slim', roll: 1, over: JAP }, hat4(JHR, JHB));
  const joS = per('조', { ...JV, top: 'suit', c: TAN, c2: MID, bottom: 'slim', over: `${box('M-13,-94 H20 L24,6 H-17Z', L, 3)}${list(4, (i) => dot(4, -66 + i * 18, 3, K))}${box('M-22,-118 L2,-90 L26,-118 L24,-88 L4,-78 L-20,-88Z', L, 3.2)}${box('M3,-88 L-16,-98 V-78Z M3,-88 L22,-98 V-78Z', K, 2)}` }, hat4(JHR, JHB));
  const MGF = `${line('M-8,9 L-3,17 M16,-13 L13,-6', 2.6, MID)}`;
  const MV = { hair: 'none', bcol: BR, w: 24, ch: 28, jaw: 0.95, nose: 'big', brow2: 1, bw: 30, leg: 66, tor: 100, foot: K };
  const MWH = `${box('M-23,-8 C-34,-2 -34,16 -30,30 C-20,28 -13,20 -13,8 C-13,0 -16,-6 -23,-8Z', PALE, 3)}${box('M22,-8 C30,0 30,14 26,24 C20,22 18,10 19,2Z', PALE, 3)}${line('M-28,6 q2,10 0,18 M-22,4 q2,10 -1,18', 2, MID)}${line('M-10,-16 q14,-4 26,0 M-8,-22 q12,-3 22,0', 2, MID)}${MGF}`;
  const MWB = `${box('M-24,-4 C-34,6 -34,24 -28,34 Q0,42 28,34 C34,24 34,6 24,-4 Q0,16 -24,-4Z', PALE, 3)}${line('M-14,10 V32 M0,14 V36 M14,10 V32', 2, MID)}`;
  const MWV = { ...MV, skin: '#f0d9ac', old: 1, hc: PALE, bcol: MID };
  const mwS = per('매그위치', { ...MWV, thin: 1, top: 'blouse', c: L, c2: PALE, bottom: 'slim' }, hat4(MWH, MWB));
  const EC = '#4a2e18';
  const STR = (x, y, r = 9) => box(list(5, (i) => { const a = (i * 72 - 90) * Math.PI / 180, b = a + 36 * Math.PI / 180; return `${i ? 'L' : 'M'}${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)} L${(x + r * 0.45 * Math.cos(b)).toFixed(1)},${(y + r * 0.45 * Math.sin(b)).toFixed(1)} `; }) + 'Z', L, 1.6);
  const cur3 = (a, y = 0) => list(4, (i) => oval(a + (i % 2) * 2, y + i * 8, 6.5 - i * 0.6, 5.4, EC, 2.2));
  const KNOT = `${oval(-7, -38, 13, 10, EC, 3)}${line('M-17,-40 q9,-7 19,0', 2, TAN)}`;
  const EAH = `${KNOT}${box('M-22,6 C-27,-40 27,-40 22,-3 C20,-14 14,-22 6,-26 C-4,-20 -12,-10 -13,6Z', EC, 3)}${cur3(-20)}${cur3(20, -2)}${STR(-3, -36, 10)}`;
  const EAB = `${KNOT}${box('M-22,-3 C-27,-41 27,-41 22,-3 C20,16 -20,16 -22,-3Z', EC, 3)}${cur3(-22)}${cur3(20)}${STR(0, -36, 10)}`;
  const EV = { fem: 1, hair: 'none', hc: EC, w: 19, ch: 27, leg: 65, tor: 90, bw: 20, flare: 46, top: 'gown', foot: K, hd: -5 };
  const SLV = `${box('M-14,-96 Q3,-74 20,-96 L16,-82 Q3,-68 -10,-82Z', L, 2.6)}`;
  const es = per('에스텔라', { ...EV, c: L, c2: L, over: `${SLV}${box('M-19,-12 H20 V0 H-20Z', RED, 2.6)}${dot(3, -76, 3.6, PALE, 2)}` }, hat4(EAH, EAB), box('M-19,-12 H20 V0 H-20Z', RED, 2.6));
  const esO = per('에스텔라', { ...EV, hd: 0, c: MID, c2: MID, over: box('M-26,-100 Q3,-80 30,-100 L34,-58 Q3,-34 -30,-58Z', TAN, 3.4) }, hat4(EAH, EAB), box('M-24,-98 Q0,-86 24,-98 L32,-52 Q0,-36 -32,-52Z', TAN, 3.4));
  const BIH = `${box('M-23,12 C-30,-40 28,-42 22,0 C20,-12 14,-18 8,-22 C-2,-14 -10,-10 -13,10Z', TAN, 3)}${line('M-24,8 C-30,16 -26,30 -18,36', 11)}${line('M-24,8 C-30,16 -26,30 -18,36', 6, TAN)}${box('M-25,-8 C-30,-46 28,-46 24,-12 Q2,-34 -25,-8Z', L, 3)}${line('M-16,-22 h4 M-4,-30 h4 M8,-30 h4 M16,-22 h3', 3.4, MID)}${line('M-24,-10 L-32,-2 M-24,-10 L-34,-14', 5)}`;
  const BIB2 = `${box('M-24,2 C-30,-42 30,-42 24,2 Q0,24 -24,2Z', TAN, 3)}${line('M0,14 V48', 12)}${line('M0,14 V48', 6, TAN)}${box('M-25,-4 C-30,-46 30,-46 25,-4 Q0,10 -25,-4Z', L, 3)}`;
  const bi = per('비디', { fem: 1, hair: 'none', hc: TAN, w: 21, ch: 24, jaw: 0.3, leg: 56, tor: 86, bw: 21, top: 'blouse', c: TAN, c2: GR, bottom: 'chima', apron: 1, foot: K, over: box('M-20,-88 Q2,-72 24,-88 L20,-60 L3,-42 L-16,-60Z', L, 3) }, hat4(BIH, BIB2));
  const biW = per('비디', { fem: 1, hair: 'none', hc: TAN, w: 21, ch: 24, jaw: 0.3, leg: 56, tor: 86, bw: 21, top: 'gown', c: L, c2: L, foot: K, flare: 30, over: box('M-6,-62 q9,-8 18,0 q-2,12 -9,14 q-7,-2 -9,-14Z', RED, 2.4) }, hat4(`${BIH}${[[-16, -30], [-6, -38], [6, -39], [17, -32]].map(([a, b]) => dot(a, b, 6.5, L, 2.6)).join('')}`, BIB2));
  const kp = per('꼬마', { ...PV, kid: 1, hc: TAN, w: 21, ch: 22, leg: 28, tor: 46, bw: 17, top: 'blouse', c: L, c2: MID, bottom: 'slim' }, hat4(`${box('M-6,-30 C-12,-42 -8,-52 4,-54 C0,-46 2,-38 6,-31Z', TAN, 3)}`));
  // ── 물건과 곳 ──
  const S = (n, sky, light, f, m = n) => SC([n], [m], sky, light, f);
  const earth = (y, c = TAN, d = 0) => box(`M-40,${y} C260,${y - 20 + d} 620,${y + 18 - d} 1240,${y - 8} V900 H-40Z`, c, 5);
  const fogB = (y, n = 4, o = 0.5, c = L) => dim(list(n, (i) => P(`M${-120 + ((i * 397) % 900)},${y + i * 34} q150,-34 330,-8 q160,-30 330,6 q-60,30 -300,24 q-240,20 -360,-22Z`, `fill="${c}"`)), o);
  const church = (x, y, s = 1, c = PALE, lit = 0) => G(x, y, `${rect(-40, -90, 220, 90, c, 5)}${box('M-52,-86 L-24,-142 H166 L194,-86Z', MID, 5)}${rect(-112, -170, 80, 170, c, 5)}${box('M-120,-168 L-72,-310 L-24,-168Z', MID, 5)}${line('M-72,-310 v-30', 5)}${box('M-88,-104 v-28 q16,-22 32,0 v28Z', lit ? L : K, 3)}${box('M-90,0 v-44 q18,-26 36,0 v44Z', BR, 4)}${[0, 60, 120].map((a) => box(`M${a - 8},-24 v-34 q12,-18 24,0 v34Z`, lit ? L : K, 3)).join('')}`, s);
  const river = (y, c = PALE, lc = MID) => `${box(`M-40,${y} H1240 V900 H-40Z`, c, 4)}${line(list(20, (i) => `M${(i * 283) % 1180},${y + 22 + ((i * 53) % Math.max(20, 640 - y))} q18,-8 36,0 q18,8 36,0 `), 3.4, lc)}`;
  const flame = (s = 1) => G(0, 0, A(box('M-54,0 C-84,-46 -40,-70 -46,-124 C-10,-98 -20,-74 2,-64 C16,-90 10,-116 30,-140 C36,-96 84,-60 60,0Z', RED, 3), { s: [1, 0.86], o: [0, 0] }) + box('M-22,-2 C-34,-30 -10,-40 -8,-62 C10,-44 30,-30 20,-2Z', L, 0.1), s);
  const brk = (x, y, w, h, c = MID) => line(`${list(Math.floor(h / 26), (r) => `M${x},${y + (r + 1) * 26} h${w} ${list(Math.floor(w / 56), (q) => `M${x + 24 + q * 56 + (r % 2) * 28 > x + w ? x + w : x + 24 + q * 56 + (r % 2) * 28},${y + r * 26} v26 `)}`)}`, 2.6, c);
  const ingle = (x, y, s = 1, { lit = 1 } = {}) => G(x, y, `${lit ? aura(0, -90, 330, 0.7) : ''}${rect(-190, -330, 380, 330, PALE, 6)}${brk(-190, -330, 380, 330, TAN)}${rect(-146, -230, 292, 230, K, 6)}${rect(-214, -262, 428, 34, BR, 5)}${line('M0,-228 V-164 M-28,-166 Q0,-184 28,-166', 5, MID)}${box('M-38,-166 H38 C44,-120 30,-104 0,-104 C-30,-104 -44,-120 -38,-166Z', MID, 4)}${lit ? G(0, -10, flame(0.62)) : box('M-60,-6 Q0,-34 60,-6Z', MID, 3)}${line('M-90,-8 H90', 14, BR)}`, s);
  const kit0 = (y = 580) => `${T.room(PALE, y, MID, 0.7)}${rect(-40, -20, 1280, 46, BR, 4)}`;
  const tabl = (x, y, w = 360, h = 110, g = '', c = TAN) => G(x, y, `${line(`M${-w / 2 + 26},${-h} V0 M${w / 2 - 26},${-h} V0`, 16)}${line(`M${-w / 2 + 26},${-h} V0 M${w / 2 - 26},${-h} V0`, 7, c)}${rect(-w / 2, -h - 14, w, 22, c, 5)}${G(0, -h - 14, g)}`);
  const armc = (x, y, s = 1, c = BR, f = 1) => G(x, y, `${box('M-90,0 V-150 C-120,-190 -104,-300 -40,-304 C6,-304 14,-210 8,-120 H86 V0Z', c, 6)}${box('M-70,-112 H90 V-78 H-70Z', c === BR ? MID : BR, 5)}`, s, f);
  const sash = (x, y, w, h, { night = 0, g = '', rain = 0 } = {}) => `${rect(x, y, w, h, night ? K : L, 8)}${clip(`M${x},${y} h${w} v${h} h${-w}Z`, `${g}${rain ? drizzle(70, { c: night ? L : MID, sl: -12, len: 30, y1: y + h }) : ''}`)}${line(`M${x + w / 3},${y} v${h} M${x + (w * 2) / 3},${y} v${h} M${x},${y + h / 4} h${w} M${x},${y + h / 2} h${w} M${x},${y + (h * 3) / 4} h${w}`, 5, night ? TAN : MID)}${rect(x - 14, y + h, w + 28, 16, PALE, 5)}`;
  const lodg = (y = 590, c = PALE) => `${T.room(c, y, MID, 0.55)}${dim(line(list(20, (i) => `M${20 + i * 62},-20 V${y - 24} `), 3, MID), 0.4)}`;
  const note0 = (x, y, w, h, n = 5, r = 0) => G(x, y, `${rect(-w / 2, -h / 2, w, h, L, 5)}${T.scrib(-w / 2 + 24, -h / 2 + 34, w - 60, n, (h - 60) / n, MID, 4)}`, 1, 1, r);
  const bedL = (x, y, s, d, o = {}, c = PALE) => G(x, y, `${rect(-190, -230, 22, 230, BR, 5)}${rect(200, -130, 20, 130, BR, 5)}${rect(-176, -72, 380, 34, MID, 5)}${box('M-166,-74 C-176,-116 -100,-126 -76,-112 L-70,-74Z', L, 5)}${G(118, -96, d.at({ arm: [10, 78], arm2: [18, 78], ...o }).g, 0.86, 1, -86)}${box('M-26,-74 C-30,-126 20,-146 90,-140 C150,-142 196,-126 206,-74 L210,-40 H-24Z', c, 5)}${line('M20,-124 C10,-100 14,-80 10,-50 M90,-134 C80,-100 90,-80 84,-50 M150,-134 C144,-104 156,-80 150,-50', 3, MID)}`, s);
  const heads = (y, n, s = 1, c = K, x0 = -20, x1 = 1220) => list(n, (i) => G(x0 + ((i + 0.5) * (x1 - x0)) / n, y + ((i * 17) % 13), `${box('M-38,110 C-38,24 -22,8 0,6 C22,8 38,24 38,110Z', c, 2)}${oval(0, -10, 18, 21, c, 2)}${i % 3 === 1 ? box('M-20,-14 C-26,-40 26,-40 20,-14Z', c, 3) : i % 3 === 2 ? line('M0,8 v24', 12, c) : ''}`, s));
  const ruin = (x, y, s = 1) => G(x, y, `${box('M-330,0 V-190 L-306,-196 L-296,-150 L-250,-140 L-236,-70 L-190,-60 L-180,0Z', GR, 6)}${brk(-326, -60, 140, 60, BR)}${box('M150,0 V-60 L196,-76 L210,-150 L250,-160 L262,-240 L300,-232 L306,0Z', GR, 6)}${rect(228, -120, 40, 60, K, 4)}${[[-120, 0], [-80, 4], [-100, -20], [70, 2], [104, 4]].map(([a, b], i) => rect(a, b - 20, 36, 20, i % 2 ? TAN : PALE, 4)).join('')}${line('M-320,-10 C-300,-60 -330,-110 -306,-170 M296,-10 C280,-80 310,-140 290,-210', 6, K)}${[[-312, -60], [-316, -110], [-304, -150], [290, -60], [300, -120], [294, -180]].map(([a, b]) => dot(a, b, 11, BR, 3)).join('')}`, s);
  const vines = (x0, x1, y) => list(Math.floor((x1 - x0) / 40), (i) => dot(x0 + i * 40 + 14, y + ((i * 23) % 26), 16 + (i % 3) * 4, i % 2 ? BR : MID, 4));
  // ── 이 편에만 ──
  const wardW = (x, y, w, h) => `${rect(x, y, w, h, L, 9)}${line(`${list(4, (i) => `M${x + (w / 5) * (i + 1)},${y} v${h} `)}M${x},${y + h / 2} h${w}`, 13, BR)}`;
  const quayS = (x, y, s = 1) => G(x, y, `${line('M-70,-20 V-240 M10,-20 V-280 M90,-20 V-220', 9)}${line('M-110,-190 H-30 M-40,-220 H60 M50,-170 H130', 6)}${box('M-150,-50 L-120,20 H140 L190,-66Z', MID, 6)}`, s);
  const palmT = (x, y, s = 1) => G(x, y, `${line('M0,0 C10,-80 -10,-160 6,-240', 18, BR)}${[[-90, -230], [-70, -290], [0, -320], [70, -290], [100, -226], [-60, -190], [66, -186]].map(([a, b]) => box(`M6,-240 Q${a * 0.5},${b - 20} ${a},${b + 20} Q${a * 0.5},${b + 20} 6,-240Z`, MID, 4)).join('')}`, s);
  return [
    // 1 법정에 든 볕
    S(0, 'late', [0.6, 0.3], () => `${T.room(MID, 600, BR, 0.85)}${wardW(760, 30, 260, 230)}${P('M760,40 H1020 L560,640 H120Z', `fill="${L}" opacity=".5"`)}${rect(-40, 150, 260, 460, BR, 7)}${line('M-40,230 H220 M-40,320 H220 M60,150 V610', 5, MID)}${sil(K, heads(200, 2, 1.1, K, -10, 200))}${rect(260, 420, 380, 190, MID, 7)}${rect(240, 396, 420, 26, TAN, 6)}${line('M330,422 V610 M420,422 V610 M510,422 V610 M590,422 V610', 5, BR)}${sil(BR, heads(590, 10, 1.1, BR, 560, 1240))}`),
    // 2 날마다 앉은 자리
    S(2, 'late', [0.6, 0.35], () => `${T.room(TAN, 610, BR, 0.8)}${wardW(420, 50, 230, 220)}${P('M420,270 H650 L500,650 H40Z', `fill="${L}" opacity=".4"`)}${bedL(400, 650, 1.6, mwS, { mood: 'faint', mouth: at.line === 3 ? 'open' : 'smile' })}${N('매그위치', 185, 420)}${pg(800, 660, 1.65, { pose: 'stool', hip: [-10, -84], mood: 'sad', brow: 'sad', lean: 10, arm: [80, 18], arm2: [60, 40] }, -1)}`),
    // 3 귓가에 전하는 소식
    S(4, 'dusk', [0.4, 0.35], () => `${gloom(0.2)}${aura(620, 290, 440, 0.95)}${bedL(440, 830, 2.6, mwS, { mood: 'smile', eyes: at.line === 5 ? 'shut' : 'half', brow: 'soft', tear: 1 }, PALE)}${bust(pg, 850, 400, 2.9, { n: 1, mood: 'sad', mouth: 'open', brow: 'sad', lean: 8, look: [1, 0.5], arm: [60, 50], arm2: [50, 60] }, -1)}${STR(1090, 110, 26)}`),
    // 4 입술에 댄 손
    S(6, 'dusk', [0.5, 0.35], () => `${T.room(MID, 520, BR, 0.75)}${wardW(470, 40, 270, 230)}${P('M470,270 H740 L980,680 H230Z', `fill="${L}" opacity=".55"`)}${rect(-40, 520, 1280, 260, PALE, 6)}${line('M-40,570 C300,550 800,600 1240,560 M100,640 C400,620 800,660 1100,630', 4, MID)}${line('M-60,560 L430,470', 100)}${line('M-60,560 L430,470', 86, L)}${line('M1260,560 L770,470', 100)}${line('M1260,560 L770,470', 86, MID)}${box('M420,420 C480,400 560,410 620,430 C660,440 670,480 640,500 C560,530 470,530 420,510Z', L, 7)}${box('M790,420 C740,390 640,390 590,410 C560,424 560,450 590,456 L560,470 C550,490 570,506 600,500 C660,530 750,530 790,510Z', L, 7)}${line('M596,456 H670 M600,500 L668,484', 5)}`),
    // 5 빚과 열병
    S(7, 'night', [0.4, 0.45], () => `${rect(-40, -20, 1280, 800, BR, 1)}${gloom(0.3)}${aura(380, 420, 400, 0.7)}${dim(line([90, 170, 250, 330].map((r) => `M${700 - r},${260} a${r},${r * 0.7} 0 1 1 ${r * 1.7},${r * 0.5} `).join(''), 14, MID), 0.8)}${[[560, 130, -20], [820, 90, 14], [980, 260, 40], [700, 280, -8], [1080, 130, 10]].map(([x, y, r]) => note0(x, y, 120, 140, 3, r)).join('')}${bedL(500, 650, 1.6, pgS, { mood: 'tight', mouth: 'open', brow: 'sad' }, MID)}`),
    // 6 머리맡의 낯익은 얼굴
    S(8, 'dawn', [0.45, 0.35], () => `${T.room(PALE, 640, MID, 0.5)}${sash(860, 60, 240, 300)}${aura(520, 260, 430, 1)}${bust(jo, 560, 400, 3.5, { n: 1, mood: at.line === 9 ? 'smile' : 'faint', mouth: at.line === 9 ? 'open' : 'smile', brow: 'sad', look: [-0.6, 0.6], arm: [60, 50], arm2: [50, 60], hold: G(4, 0, `${rect(-20, -6, 40, 30, L, 3)}`) })}`),
    // 7 지나간 일은 지나간 거다
    S(10, 'day', [0.5, 0.35], () => `${lodg(600)}${sash(480, 60, 260, 320)}${armc(350, 650, 1.4, MID)}${pgS(350, 650, 1.6, { n: 1, pose: 'stool', hip: [-10, -86], mood: at.line === 11 ? 'talk' : 'faint', brow: 'sad', tear: at.line > 10 ? 1 : 0, arm: [60, 24], arm2: [40, 50] })}${G(376, 640, box('M-60,-120 C-10,-140 60,-130 90,-90 L100,0 H-70Z', TAN, 5))}${jo(760, 655, 1.8, { n: 1, mood: at.line === 12 ? 'talk' : 'smile', brow: 'soft', arm: [72, 30], arm2: [30, 60] }, -1)}${tabl(1040, 655, 180, 140, T.jar1(0, 0, 0.8, L), TAN)}`),
    // 8 종소리 울리는 고향길
    S(13, 'day', [0.6, 0.3], () => `${aura(820, 180, 360, 0.9)}${T.ridge(380, MID, 0.3)}${earth(430, YW)}${church(800, 470, 1.25)}${box('M260,900 C400,680 600,560 730,470 H790 C720,580 620,700 600,900Z', L, 4)}${at.line === 13 ? '' : [[660, 90], [610, 130], [790, 60]].map(([a, b]) => line(`M${a},${b} q-20,16 0,36`, 6, MID)).join('')}${at.line === 13 ? '' : biW(680, 520, 0.62, { mood: 'smile' }) + joS(740, 520, 0.68, { mood: 'smile' })}${T.tree(120, 560, 1.6, 'cherry').replaceAll(RED, L)}${pg(400, 680, 1.45, { view: 'back' })}`),
    // 9 진심으로 행복하길
    S(15, 'day', [0.45, 0.35], () => `${kit0(590)}${ingle(1010, 600, 0.85)}${aura(480, 280, 400, 0.8)}${joS(230, 655, 1.75, { mood: 'laugh', arm: [30, 60] })}${biW(440, 655, 1.65, { n: 1, mood: at.line === 15 ? 'laugh' : 'smile', mouth: at.line === 15 ? 'open' : 'smile', arm: [64, 24], arm2: [30, 50] })}${pg(740, 655, 1.7, { n: 1, mood: at.line === 16 ? 'talk' : 'smile', brow: 'sad', arm: [62, 24], arm2: [20, 66] }, -1)}`),
    // 10 외국 지점의 검소한 책상
    S(17, 'day', [0.6, 0.35], () => `${T.room(PALE, 600, MID, 0.6)}${rect(660, 60, 420, 370, L, 9)}${clip('M664,64 h412 v362 h-412Z', `${river(300, PALE)}${G(780, 330, quayS(0, 0, 0.5))}${palmT(1000, 420, 1)}`)}${rect(640, 426, 460, 18, TAN, 5)}${pg(330, 640, 1.75, { pose: 'stool', hip: [-10, -90], mood: 'calm', eyes: 'low', arm: [66, 30], arm2: [60, 40], hold: line('M0,0 L24,-54', 6, L) })}${rect(400, 470, 330, 22, TAN, 6)}${line('M430,492 V655 M700,492 V655', 14)}${box('M450,468 C480,448 530,452 552,466 C580,450 630,450 656,468Z', L, 5)}`),
    // 11 난롯가의 꼬마
    S(18, 'late', [0.45, 0.45], () => `${kit0(590)}${ingle(430, 600, 1.1)}${line('M620,595 L610,655 M690,595 L700,655', 11)}${rect(600, 584, 110, 16, TAN, 5)}${kp(654, 655, 1.7, { pose: 'stool', hip: [-4, -38], mood: 'smile', arm: [40, 30], arm2: [44, 26], feet: [[20, -8], [28, -8]] }, -1)}${jo(890, 655, 1.75, { n: 1, hc: L, old: 1, mood: at.line === 19 ? 'talk' : 'smile', brow: 'soft', arm: [64, 40], arm2: [30, 60] }, -1)}${bi(1080, 655, 1.55, { mood: 'smile', arm: [30, 40] }, -1)}${po(180, 655, 1.7, { mood: 'smile', brow: 'up', arm: [30, 40], arm2: [20, 64] })}`),
    // 12 헐린 저택 터
    S(20, 'dusk', [0.55, 0.35], () => `${earth(500, GR)}${ruin(640, 520, 1.25)}${G(640, 560, `${rect(-250, -120, 40, 126, PALE, 5)}${rect(214, -120, 40, 126, PALE, 5)}${dot(-230, -132, 18, PALE, 4)}${dot(234, -132, 18, PALE, 4)}`)}${fogB(250, 6, 0.5)}${line('M560,620 l-8,-26 M700,610 l8,-24 M480,640 l-10,-30 M820,630 l6,-26', 5, BR)}${po(640, 690, 1.15, { view: 'back' })}`),
    // 13 안개 속의 한 사람
    S(21, 'night', [0.6, 0.35], () => `${gloom(0.1)}${T.moonT(860, 100, 44)}${T.stars(8, 160)}${earth(470, MID)}${dim(ruin(560, 480, 0.8), 0.7)}${aura(830, 420, 260, 0.8)}${es ? esO(830, 600, 1.15, { mood: 'faint', arm: [30, 40], arm2: [34, 38] }, -1) : ''}${fogB(400, 5, 0.4)}${po(260, 690, 1.7, { view: 'back' })}`),
    // 14 친구로 남아 줄래
    S(23, 'night', [0.5, 0.35], () => `${gloom(0.15)}${T.moonT(620, 90, 40)}${aura(600, 300, 430, 0.85)}${fogB(430, 4, 0.35)}${bust(esO, 350, 430, 3.2, { n: 1, mood: at.line === 25 ? 'smile' : 'faint', brow: 'sad', mouth: at.line < 25 ? 'open' : 'smile', look: [1, 0], arm: [66, 46], arm2: [36, 50] })}${bust(po, 850, 420, 3.2, { n: 1, mood: 'faint', brow: 'sad', mouth: at.line === 25 ? 'open' : 'smile', look: [1, 0], arm: [66, 46], arm2: [36, 50] }, -1)}`),
    // 15 폐허를 걸어 나오며
    S(26, 'dawn', [0.5, 0.4], () => `${aura(600, 280, 480, 1)}${T.ridge(400, MID, 0.25)}${earth(450, YW)}${box('M380,900 C470,660 560,540 590,448 H626 C660,540 760,660 860,900Z', L, 4)}${G(620, 640, `${rect(-420, -330, 90, 336, PALE, 6)}${rect(330, -330, 90, 336, PALE, 6)}${dot(-375, -356, 34, PALE, 5)}${dot(375, -356, 34, PALE, 5)}`)}${vines(190, 300, 500)}${vines(950, 1050, 440)}${fogB(330, 2, 0.4)}${po(550, 650, 1.35, { view: 'back', arm: [48, 62], arm2: [-30, 76] })}${esO(670, 650, 1.3, { view: 'back', arm2: [-42, 62], arm: [30, 76] })}`),
  ];
};
