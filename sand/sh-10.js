// 시험
import hanwar from './kit-hanwar.js';
export default (k) => {
  const H = hanwar(k), { A, G, K, L, MID, PALE, RED, S, TAN, alt, arm, aura, beard, bearded, box, bust, dot, line, list, man, mk, old, pine, rect, robe, snow, wom } = H;
  const Z = (l, ...r) => S(l, l, ...r);
  // 송나라 복두: futou 양쪽으로 곧은 뿔, soft 늘어진 띠
  const capB = (c = K) => `${box('M-25,-8 C-28,-26 -25,-33 -20,-33 C-21,-60 20,-61 22,-33 C26,-32 29,-26 25,-8 Q0,-20 -25,-8Z', c, 3)}${line('M-21,-16 Q0,-27 22,-17 M-19,-33 Q0,-42 21,-33', 2.2, c === K || c === MID ? TAN : MID)}`;
  const futou = `${box('M-20,-25 L-86,-31 L-86,-23 L-20,-17Z M20,-25 L88,-31 L88,-23 L20,-17Z', K, 2)}${capB()}`;
  const soft = (c = K) => `${box('M-19,-18 C-34,-14 -42,6 -46,30 L-34,34 C-32,14 -26,2 -16,-6Z', c, 2.6)}${capB(c)}`;
  // 두 귀가 솟은 두건 · 상투를 싼 띠 · 겹 네모관 · 술 달린 넓은 전립 · 검은 높은 모자
  const earW = (c = TAN) => `${box('M-26,-6 C-29,-34 -20,-44 -13,-44 L-23,-62 L-2,-48 L20,-62 L14,-44 C24,-42 29,-30 26,-7 Q0,-20 -26,-6Z', c, 3.4)}${line('M-23,-15 Q0,-28 24,-16 M-10,-44 Q0,-38 12,-44', 2.4, c === K || c === MID ? PALE : MID)}`;
  const bandT = (c = TAN) => `${box('M-14,-20 C-20,-50 20,-52 15,-21 Q0,-27 -14,-20Z', c, 3)}${line('M-13,-28 Q1,-34 14,-29', 4)}${box('M-22,-13 C-38,-10 -44,4 -54,16 L-46,24 C-38,12 -30,4 -18,-4Z', c, 2.6)}${line('M-24,-10 Q0,-24 24,-12', 9)}${line('M-23,-10 Q0,-24 23,-12', 4.6, c)}`;
  const dongpa = `${box('M-20,-18 L-23,-68 H24 L22,-18Z', K, 3)}${box('M-27,-7 L-31,-50 L-3,-40 V-15 Q-16,-15 -27,-7Z M27,-8 L32,-50 L7,-40 V-15 Q18,-15 27,-8Z', K, 3)}${line('M-24,-14 L-28,-46 L-6,-38 M24,-15 L29,-46 L10,-38 M-18,-62 H19', 2.2, TAN)}`;
  const felt = (c = PALE, t = 1) => `${box('M-21,-18 C-22,-54 23,-54 23,-18Z', c, 3.6)}${box('M-54,-12 Q0,-32 56,-12 Q30,-4 0,-9 Q-30,-4 -54,-12Z', c, 3.6)}${line('M-20,-25 Q0,-33 22,-25', 4, MID)}${t ? line('M1,-46 q-12,-14 -22,0 M1,-46 q-6,-18 -18,-12 M1,-46 q10,-14 18,0 M1,-46 v-10', 4.6, RED) : ''}`;
  const tallB = `${box('M-24,-9 L-19,-62 Q0,-70 20,-62 L25,-10 Q0,-22 -24,-9Z', K, 3)}${line('M-22,-18 Q0,-30 23,-19', 3, TAN)}${box('M20,-24 C30,-40 36,-58 34,-78 C24,-66 16,-46 15,-28Z', RED, 2.4)}`;
  const lotus = `${box('M-13,-20 L-11,-34 H13 L15,-21 Q0,-27 -13,-20Z', K, 3)}${box('M0,-32 C-26,-34 -26,-54 -20,-60 C-14,-56 -10,-50 -8,-44 C-8,-58 -4,-68 1,-74 C8,-66 10,-56 10,-44 C12,-50 16,-56 22,-60 C28,-52 26,-34 0,-32Z', TAN, 3)}`;
  const jewel = `${box('M-14,-20 C-20,-42 20,-44 16,-21 Q0,-27 -14,-20Z', K, 3)}${box('M-16,-30 L-20,-50 L-8,-44 L1,-62 L10,-44 L22,-50 L18,-30 Q0,-37 -16,-30Z', TAN, 3)}${dot(1, -42, 4.4, RED, 2)}`;
  // 깃 둥근 관복(송나라 단령): 여밈은 입은 이의 오른쪽 어깨
  const won = (c, belt = K, t = 98, w = 25, g = '') => Object.assign((f) => `<g transform="scale(${f},1)">${box(`M-16,${-t - 2} H20 L22,${-t + 74} H-22 L-22,${-t + 10}Z`, c, 0.1)}${box(`M-13,${-t - 7} Q2,${-t + 18} 18,${-t - 7} L23,${-t - 1} Q2,${-t + 32} -18,${-t - 1}Z`, L, 2.6)}${line(`M-16,${-t + 6} L-21,${-t + 60}`, 2.4, c === K || c === MID ? PALE : MID)}${dot(-17, -t + 12, 3, TAN, 2)}</g>${rect(-w - 2, -t + 62, 2 * w + 4, 11, belt, 3)}${[-14, 0, 14].map((a) => rect(a - 4, -t + 64, 8, 7, TAN, 1.8)).join('')}${g}`, { robe: 1 });
  const wonB = (belt = K, t = 98, w = 25) => `${rect(-w - 2, -t + 62, 2 * w + 4, 11, belt, 3)}`;
  const offi = (name, v, belt = RED, g = '') => { const t = v.tor ?? 98, w = (v.bw ?? 25) + (v.fat || 0) * 6; return mk(name, { top: 'turu', c2: v.c, hair: 'part', flare: 20, foot: K, hat: futou, ...v }, { sl: v.c, ov: won(v.c, belt, t, w, g), ovB: wonB(belt, t, w) }); };
  // 짧은 겉옷(무릎 위)과 각반
  const shortC = (c, trim = K, sash = MID, t = 98, w = 25) => { const sk = box(`M${-w - 1},-22 L${-w - 8},34 Q0,44 ${w + 8},34 L${w + 1},-22Z`, c, 4), d = c === K || c === MID ? PALE : MID; return { ov: (f, low) => `${low ? '' : sk + line('M4,-18 L8,36', 2.4, d)}${H.han(c, trim, -t, sash)(f)}`, ovB: (f, low) => `${low ? '' : sk + line('M0,-18 V38', 2.4, d)}${rect(-w - 1, -t + 60, 2 * w + 2, 11, sash, 3)}` }; };
  const man2 = (name, v, trim, sash) => mk(name, { top: 'jeo', bottom: 'baji', hair: 'part', foot: K, ...v }, shortC(v.c, trim, sash, v.tor ?? 98, (v.bw ?? 25) + (v.fat || 0) * 6));
  // 염주
  const beads = (t = 98, c = MID, r = 5.4) => list(13, (i) => { const a = Math.PI * (i / 12); return dot(+(-Math.cos(a) * 21).toFixed(1), +(-t + 2 + Math.sin(a) * 46).toFixed(1), r, c, 2.2); });
  // ── 호걸 ──
  const LUV = { w: 28, ch: 27, jaw: 0.8, fat: 1, bw: 36, leg: 62, tor: 102, beard: 'full', brow2: 1, nose: 'big', flare: 26 };
  const lu0 = man2('노지심', { ...LUV, c: TAN, c2: PALE, hat: earW(MID) }, K, K);
  const lu = mk('노지심', { ...LUV, top: 'turu', c: MID, c2: MID, hair: 'none', foot: K }, { sl: MID, ov: Object.assign((f) => `${H.han(MID, PALE, -102, TAN)(f)}${line('M-40,-36 Q0,-28 40,-36', 12)}${line('M-39,-36 Q0,-28 39,-36', 6, TAN)}${beads(102, PALE, 6.6)}`, { robe: 1 }), ovB: `${line('M-40,-36 Q0,-28 40,-36', 12)}${line('M-39,-36 Q0,-28 39,-36', 6, TAN)}` });
  const LCV = { w: 25, ch: 23, jaw: 0.5, bw: 27, leg: 70, brow2: 1, beard: 'jebi' };
  const lin = man2('임충', { ...LCV, c: PALE, c2: MID, hat: bandT(RED) }, K, K);
  const brand = line('M10,9 h9 M14,6 v11 M11,16 h8', 2.2, MID);
  const linX = bearded(man2('임충', { ...LCV, c: TAN, c2: MID, hat: bandT(PALE), beard: 'jebi pine' }, K, MID), brand);
  const SJV = { w: 24, ch: 24, jaw: 0.3, leg: 50, tor: 88, bw: 25, skin: '#ebc496', brow: 'soft', beard: 'tash goat', hat: soft(), flare: 18 };
  const song = offi('송강', { ...SJV, c: MID }, K);
  const songT = offi('송강', { ...SJV, c: TAN }, RED);
  const WUV = { w: 23, ch: 29, jaw: 0.8, leg: 77, tor: 104, bw: 29, brow2: 1, nose: 'big' };
  const wu = man2('무송', { ...WUV, c: TAN, c2: PALE, hat: bandT(RED) }, K, K);
  const wuG = offi('무송', { ...WUV, c: PALE, hat: earW(K) }, RED);
  const wuM = mk('무송', { ...WUV, top: 'turu', c: K, c2: K, hair: 'long', foot: K, hat: `${line('M-24,-11 Q0,-25 24,-13', 9)}${line('M-23,-11 Q0,-25 23,-13', 4.4, TAN)}${dot(3, -20, 5, TAN, 2.4)}` }, { sl: K, ov: Object.assign((f) => `${H.han(K, TAN, -104, TAN)(f)}${beads(104, L, 5)}`, { robe: 1 }), ovB: rect(-30, -42, 60, 11, TAN, 3) });
  const wild = `${box('M-27,-4 L-42,-6 L-33,-16 L-44,-28 L-30,-30 L-34,-46 L-18,-41 L-14,-58 L-2,-45 L10,-60 L14,-42 L30,-48 L27,-32 L42,-30 L32,-18 L40,-8 L26,-6 L18,-17 L8,-10 L0,-18 L-9,-9 L-17,-16Z', K, 2.6)}${line('M-27,-22 Q0,-36 28,-24', 7, TAN)}`;
  const LKV = { w: 28, ch: 24, jaw: 1, leg: 54, tor: 92, bw: 33, skin: '#e2b583', beard: 'full', brow2: 1, nose: 'big', hair: 'shag', hat: wild };
  const liK = man2('이규', { ...LKV, c: K, c2: TAN }, TAN, RED);
  const wuY = man('오용', { w: 21, ch: 31, jaw: 0.2, leg: 72, tor: 102, bw: 23, c: PALE, hat: dongpa, beard: 'tash long', brow: 'soft', eyes: 'half' }, { trim: K, sash: MID });
  const blue = box('M-21,3 C-12,3 -6,6 -7,14 C-8,21 -13,25 -17,20 C-20,16 -22,9 -21,3Z', MID, 1.6);
  const YZV = { w: 22.5, ch: 29, jaw: 0.6, leg: 74, bw: 27, brow: 'mad', beard: 'pine' };
  const yang = bearded(man2('양지', { ...YZV, c: MID, c2: TAN, hat: felt(PALE) }, PALE, RED), blue);
  const chao = man('조개', { w: 27, ch: 28, jaw: 1, bw: 31, leg: 66, tor: 100, c: TAN, hat: earW(MID), beard: 'tash full', bc: MID, flare: 22 }, { trim: K, sash: K });
  const chai = offi('시진', { w: 21, ch: 28, jaw: 0.2, leg: 72, c: L, hat: jewel, beard: 'tash goat' }, RED, `${dot(0, -74, 11, TAN, 3)}${line('M-6,-74 q6,-10 12,0 q-6,10 -12,0', 2.2)}`);
  const wangL = man('왕륜', { w: 19.5, ch: 31, jaw: 0, thin: 1, leg: 66, bw: 21, c: L, hat: H.flatC(MID), beard: 'jebi', eyes: 'half', brow: 'up' }, { trim: MID, sash: MID });
  const dai = man2('대종', { w: 20.5, ch: 28, jaw: 0.4, leg: 82, bw: 23, c: TAN, c2: L, hat: tallB, beard: 'tash' }, MID, MID);
  const luJ = offi('노준의', { w: 23.5, ch: 31, jaw: 0.6, leg: 78, tor: 106, bw: 30, c: PALE, hat: soft(MID), beard: 'tash long', flare: 22 }, K, `${line('M-22,-60 q6,-10 12,0 q6,10 12,0 q6,-10 12,0', 3, MID)}`);
  // ── 벼슬아치와 그 밖 ──
  const gao = offi('고구', { w: 19.5, ch: 32, jaw: 0, thin: 1, leg: 68, c: K, beard: 'tash', eyes: 'half', brow: 'up', nose: 'hook' }, RED);
  const hong = offi('홍태위', { w: 27, ch: 25, jaw: 0.7, fat: 0.8, leg: 58, c: TAN, beard: 'jebi' }, K);
  const jin0 = man('진인', { w: 21, ch: 29, thin: 1, old: 1, c: PALE, hat: lotus, hc: L, beard: 'tash long', bc: L, brow: 'sad' }, { trim: K, sash: K });
  const dong = H.as(H.tong, '동자');
  const wangJ = man2('왕진', { w: 23, ch: 28, jaw: 0.7, leg: 72, c: MID, c2: PALE, hat: earW(TAN), beard: 'tash' }, PALE, TAN);
  const momW = wom('', { c: PALE, c2: MID, hc: PALE, old: 1, hat: 'scarf' }, { trim: MID, sash: MID });
  const lian = wom('취련', { c: L, c2: TAN, w: 20.5, hat: H.bunsF }, { trim: MID, sash: MID });
  const papa = man2('', { w: 21, ch: 28, thin: 1, old: 1, c: PALE, c2: L, hat: 'towel', hc: PALE, beard: 'goat', bc: L, patch: 1 }, MID, MID);
  const jeong = man2('정도', { w: 27, ch: 26, jaw: 1, fat: 0.7, bw: 31, leg: 58, c: L, c2: MID, hat: soft(MID), beard: 'tash' }, MID, K);
  const abbot = mk('장로', { w: 22, ch: 28, thin: 1, old: 1, top: 'turu', c: L, c2: L, hair: 'none', beard: 'tash long', bc: L, brow: 'sad', bcol: MID, foot: TAN }, { sl: L, ov: Object.assign((f) => `<g transform="scale(${f},1)">${box('M-16,-102 H20 L24,-24 H-24Z', L, 0.1)}${box('M20,-104 L26,-20 L20,30 H-26 L-27,-30Z', RED, 3.4)}${line('M10,-84 L14,28 M-6,-64 L-2,28 M-25,-20 H25 M-24,6 H22', 2.4, PALE)}${line('M-12,-102 L2,-80', 4, K)}</g>`, { robe: 1 }), ovB: box('M-20,-104 L26,-20 L20,30 H-26 L-27,-60Z', RED, 3.4) });
  const lady0 = wom('부인', { c: PALE, c2: MID, hat: H.topF, w: 20.5, ch: 27 }, { trim: K, sash: TAN });
  const guardS = man2('설패', { w: 24, ch: 29, jaw: 0.9, nose: 'hook', leg: 66, bw: 28, c: K, c2: PALE, hat: tallB, beard: 'jebi' }, TAN, RED);
  const guardD = man2('', { w: 21, ch: 26, leg: 60, c: K, c2: PALE, hat: tallB, beard: 'goat' }, TAN, RED);
  const luQ = man('육겸', { w: 20, ch: 29, thin: 1, leg: 66, bw: 22, c: MID, hat: soft(TAN), beard: 'goat', eyes: 'half', nose: 'hook' }, { trim: TAN, sash: K });
  const stew = offi('도관', { w: 22, ch: 28, old: 1, thin: 1, leg: 60, c: PALE, hat: soft(TAN), hc: PALE, beard: 'tash goat', bc: L }, MID);
  const bai = man2('백승', { w: 20, ch: 27, thin: 1, leg: 66, bw: 22, c: L, c2: L, hat: 'towel', hair: 'shag', beard: 'pine', bottom: 'bare' }, MID, TAN);
  const inn = man2('주인', { w: 25, ch: 25, fat: 0.4, leg: 58, c: PALE, c2: MID, hat: 'towel', beard: 'tash', brow: 'sad' }, MID, TAN);
  const wuD = man2('무대', { w: 24, ch: 24, jaw: 0.6, leg: 36, tor: 80, bw: 24, c: PALE, c2: L, hat: earW(TAN), brow: 'soft', nose: 'big' }, MID, MID);
  const ha = man('하구숙', { w: 21, ch: 29, old: 1, c: MID, hat: soft(TAN), beard: 'goat', bc: PALE, brow: 'sad' }, { trim: PALE, sash: PALE });
  const yun = H.as(H.tong.with({ c: PALE, c2: TAN, hat: 'towel' }), '운가');
  const folkS = (i) => man2('', { w: 21 + (i % 3) * 2, ch: 25 + (i % 2) * 3, leg: 58 + (i % 4) * 5, c: [PALE, L, TAN, MID][i % 4], c2: [L, TAN, PALE, L][i % 4], hat: [earW(TAN), 'towel', 'satgat', bandT(PALE), soft(MID)][i % 5], beard: ['', 'tash', 'pine', 'goat', ''][i % 5], old: i % 6 === 4, bottom: i % 3 === 1 ? 'bare' : 'baji' }, [MID, K, K, PALE][i % 4], [MID, TAN, K, TAN][i % 4]);
  const solS = (i) => arm('', { w: 21 + (i % 3) * 2, ch: 26 + (i % 2) * 2, leg: 62 + (i % 3) * 4, c: TAN, c2: PALE, hat: felt(MID, i % 2), beard: ['', 'tash', 'goat'][i % 3] }, { lc: MID, sash: K });
  // ── 병기와 손에 든 것 ──
  const pole = (up, dn, w = 9) => line(`M0,${-up} V${dn}`, w) + line(`M0,${-up} V${dn}`, w * 0.4, TAN);
  const sunj = `${pole(150, 120, 11)}${box('M-10,-150 C-30,-160 -34,-196 -26,-216 Q0,-206 26,-216 C34,-196 30,-160 10,-150Z', L, 4)}${box('M-8,118 C-34,118 -44,146 -34,166 C-26,146 26,146 34,166 C44,146 34,118 8,118Z', L, 4)}${dot(0, -150, 7, TAN, 2.6)}`;
  const axe = `${line('M0,24 V-66', 9)}${line('M0,24 V-66', 3.6, TAN)}${box('M-6,-66 L-8,-40 L8,-42 C24,-34 34,-26 44,-28 C52,-46 50,-68 40,-82 C30,-76 18,-68 -6,-66Z', L, 3.6)}`;
  const spearL = `${pole(150, 110, 9)}${box('M0,-202 L11,-164 L0,-148 L-11,-164Z', L, 3.6)}${line('M-6,-146 l-6,20 M0,-146 v22 M6,-146 l6,20', 4.4, RED)}`;
  const knife = `${box('M-6,-12 L-9,-96 C-6,-116 10,-124 20,-122 C14,-108 12,-60 8,-12Z', L, 3.6)}${rect(-14, -14, 28, 8, TAN, 3)}${line('M0,-8 V20', 9)}`;
  const club = `${line('M0,40 V-110', 19)}${line('M0,38 V-108', 10, TAN)}`;
  const whipH = `${line('M0,14 V-34', 9)}${line('M0,-34 C10,-120 90,-140 120,-60 C130,-30 150,-30 160,-50', 5)}`;
  const gourd = `${box('M-14,0 C-34,-10 -30,-42 -8,-46 C-16,-60 -10,-72 0,-72 C10,-72 16,-60 8,-46 C30,-42 34,-10 14,0Z', TAN, 3.6)}${line('M-8,-46 H8', 4, RED)}`;
  const bowlH = G(0, 2, box('M-20,-18 H20 C18,-2 9,2 0,2 C-9,2 -18,-2 -20,-18Z', L, 3.6));
  const ladle = G(0, 0, `${line('M0,0 L52,-14', 7)}${box('M50,-24 H92 C92,4 54,8 50,-24Z', PALE, 3.6)}`);
  const fanF = `${box('M0,8 L-46,-44 Q0,-88 48,-42Z', L, 3.6)}${line('M0,8 L-28,-56 M0,8 L-8,-64 M0,8 L14,-64 M0,8 L32,-54', 2.4, MID)}`;
  const flute = `${line('M-56,-6 L30,4', 9)}${line('M-54,-6 L28,4', 4, TAN)}`;
  // ── 한자 획(쓴 글자 크기 40) ──
  const HZ = { 天: 'M-14,-14 H14 M-18,-1 H18 M0,-14 C0,4 -8,14 -18,20 M2,2 C6,12 12,16 18,20', 行: 'M-6,-18 L-18,-8 M-6,-8 L-18,4 M-12,-2 V20 M2,-14 H18 M0,-2 H20 M12,-2 V18 L6,14', 道: 'M-2,-20 l3,5 M12,-20 l-3,5 M-6,-14 H18 M6,-14 l-2,5 M-3,-9 H15 V10 H-3Z M-3,-3 H15 M-3,3 H15 M-16,-14 l5,5 M-18,-3 H-10 L-14,8 L-18,14 M-14,8 Q-8,18 20,17', 替: 'M-18,-16 H-4 M-20,-9 H-2 M-11,-20 C-11,-8 -14,-2 -20,1 M-10,-8 L-3,0 M4,-16 H18 M2,-9 H20 M11,-20 C11,-8 8,-2 2,1 M12,-8 L19,0 M-9,4 H9 V20 H-9Z M-9,12 H9', 遇: 'M-2,-20 H14 V-8 H-2Z M-2,-14 H14 M6,-20 V5 M-6,10 V-4 H18 V9 L13,8 M0,4 L13,2 M-16,-14 l5,5 M-18,-3 H-10 L-14,8 L-18,14 M-14,8 Q-8,18 20,17', 洪: 'M-16,-16 l6,5 M-19,-4 l6,4 M-18,16 L-9,4 M0,-18 V4 M12,-18 V4 M-5,-9 H18 M-7,4 H20 M1,8 L-5,18 M11,8 L18,18', 而: 'M-18,-16 H18 M1,-16 L-3,-7 M-14,18 V-7 H14 V16 L9,14 M-5,-7 V13 M5,-7 V13', 開: 'M-18,20 V-18 H-4 V-4 H-18 M-18,-11 H-4 M18,16 V-18 H4 V-4 H18 M4,-11 H18 M18,16 L13,15 M-8,2 H8 M-10,9 H10 M-3,2 C-3,10 -5,15 -9,19 M4,2 V19', 酒: 'M-17,-16 l6,5 M-19,-4 l6,4 M-18,16 L-9,4 M-5,-16 H19 M-3,-8 H17 V18 H-3Z M4,-16 V-2 L1,3 M11,-16 V-2 L16,2 M-3,10 H17', 忠: 'M-11,-17 H11 V-6 H-11Z M0,-22 V2 M-16,6 L-18,14 M-8,5 C-8,20 6,20 9,14 M0,4 L3,9 M12,4 L17,12', 義: 'M-6,-21 l3,5 M7,-21 l-3,5 M-13,-15 H13 M-10,-10 H10 M-17,-4 H17 M0,-15 V-4 M-4,0 L-14,4 M-18,9 H18 M-9,3 V19 L-14,17 M-16,16 L-4,12 M4,0 C5,10 10,17 17,19 V14 M14,12 L4,19 M11,1 l4,4', 堂: 'M0,-22 V-14 M-9,-20 l3,5 M9,-20 l-3,5 M-16,-7 V-13 H16 V-7 M-8,-8 H8 V1 H-8Z M-11,8 H11 M0,2 V18 M-17,18 H17' };
  const hz = (c, x, y, s = 1, w = 4, col = K) => G(x, y, line(HZ[c], w, col), s);
  const hzs = (t, x, y, d = 46, s = 1, w = 4, col = K) => [...t].map((c, i) => hz(c, x, y + i * d, s, w, col)).join('');
  // ── 곳 ──
  const snowG = (y, c = L) => box(`M-40,${y} C260,${y - 30} 700,${y + 24} 1240,${y - 14} V900 H-40Z`, c, 5);
  const bliz = (n = 90) => `${list(n, (i) => { const x = (i * 197 + alt(0, 60)) % 1260 - 30, y = (i * 131 + alt(0, 30)) % 640; return line(`M${x},${y} l${-16 - (i % 4) * 7},${8 + (i % 3) * 4}`, 4.4 + (i % 3), L); })}`;
  // 갈대: 앞에 큰 갈대밭
  const reedF = (x0, x1, y, n = 20, s = 1, c = K, h = L) => list(n, (i) => { const x = x0 + ((x1 - x0) * (i + 0.5)) / n + ((i * 29) % 22) - 11, t = (150 + ((i * 53) % 110)) * s, b = (((i * 31) % 9) - 3) * 6 * s, X = (x + b).toFixed(0), Y = (y - t).toFixed(0); return `${line(`M${x.toFixed(0)},${y} Q${(x + b * 0.2).toFixed(0)},${(y - t * 0.6).toFixed(0)} ${X},${Y}`, 5 * s, c)}${line(`M${x.toFixed(0)},${(y - t * 0.3).toFixed(0)} q${(i % 2 ? 24 : -24) * s},${-16 * s} ${(i % 2 ? 44 : -44) * s},${8 * s}`, 4 * s, c)}${box(`M${X},${+Y + 10 * s} q${-12 * s},${-24 * s} ${4 * s},${-54 * s} q${16 * s},${22 * s} ${4 * s},${54 * s}Z`, h, 3 * s)}`; });
  // 양산박: 층진 산과 세 관문, 나무 울, 깃발(멀리)
  const liang = (x, y, s = 1, { flag = 1, c = MID, big = 0 } = {}) => G(x, y, `${box('M-470,0 C-400,-70 -340,-90 -290,-150 C-250,-200 -210,-190 -180,-240 C-130,-330 -60,-390 10,-390 C80,-390 120,-320 170,-250 C210,-200 260,-200 300,-140 C350,-80 420,-60 480,0Z', c, 6)}${line('M-210,-150 C-170,-190 -160,-210 -130,-240 M60,-350 C90,-310 100,-280 130,-250 M220,-150 C260,-120 280,-90 330,-60 M-330,-60 L-290,-100 M-60,-330 l-30,50', 4, TAN)}${box('M-34,0 C-60,-60 60,-90 10,-140 C-30,-180 40,-210 12,-262 H30 C64,-206 0,-180 40,-136 C90,-84 0,-60 44,0Z', PALE, 3)}${[[-10, -58, 0.42], [22, -152, 0.34], [10, -258, 0.3]].map(([a, b, q]) => `${line(`M${a - 190 * q * 1.6},${b + 4} H${a + 190 * q * 1.6}`, 3)}${line(list(26, (i) => `M${(a - 190 * q * 1.6 + i * 24.3 * q).toFixed(0)},${b + 4} v${(-70 * q).toFixed(0)} `), 7 * q + 1.4, PALE)}${H.gate(a, b + 6, q, { c: TAN, name: 0, open: 0 })}`).join('')}${flag ? H.flagC(10, -384, 0.62, RED) : ''}`, s);
  const marsh = (y = 400, c = TAN) => H.river(y, c, L);
  // 취의청·충의당 안: 통나무 기둥, 가운데 의자
  const seatR = (x, y, s = 1) => G(x, y, `${rect(-56, -190, 112, 150, MID, 5)}${box('M-66,-186 Q0,-236 66,-186 L56,-170 Q0,-206 -56,-170Z', TAN, 4)}${rect(-70, -78, 140, 44, TAN, 5)}${line('M-58,-34 V0 M58,-34 V0', 14)}${line('M-70,-78 V-112 H-50 M70,-78 V-112 H50', 9)}`, s);
  const lodge = (g = '', { y = 480, night = 0, c = MID } = {}) => H.room(`${line(list(6, (i) => `M-40,${40 + i * 78} H1240 `), 2.6, TAN)}${line('M0,58 H1200', 28)}${line('M0,58 H1200', 16, c)}${line(list(4, (i) => `M${110 + i * 326},-20 V${y} `), 44)}${line(list(4, (i) => `M${110 + i * 326},-20 V${y} `), 30, c)}${line(list(4, (i) => `M${110 + i * 326},58 l-70,-70 M${110 + i * 326},58 l70,-70 `), 13, c)}${g}`, { y, night });
  // 주막·거리 집: 앞이 트인 가게
  const shop = (x, y, s = 1, g = '', { w = 230, h = 220, roofC = MID, back = PALE } = {}) => G(x, y, `${rect(-w, -h, 2 * w, h, back, 5)}${line(`M${-w},${-h * 0.62} H${w}`, 3, TAN)}${g}${line(`M${-w},0 V${-h} M${w},0 V${-h}`, 20)}${line(`M${-w},0 V${-h} M${w},0 V${-h}`, 10, TAN)}${box(`M${-w - 66},${-h + 14} Q${-w - 10},${-h - 24} ${-w + 30},${-h - 82} H${w - 30} Q${w + 10},${-h - 24} ${w + 66},${-h + 14} Q0,${-h - 8} ${-w - 66},${-h + 14}Z`, roofC, 5)}${line(list(11, (i) => `M${-w + 34 + (i * (2 * w - 68)) / 10},${-h - 76} L${-w - 36 + (i * (2 * w + 72)) / 10},${-h - 4} `), 3, TAN)}${line(`M${-w + 20},${-h - 82} H${w - 20}`, 12)}`, s);
  const wineF = (x, y, s = 1, g = hz('酒', 0, 0, 1.5, 5)) => G(x, y, `${line('M0,0 V-330 M0,-318 H120', 9)}${A(`${box('M34,-312 H112 V-170 L92,-184 L73,-168 L54,-184 L34,-170Z', L, 4.4)}${G(73, -250, g)}`, { r: [-2, 3], o: [73, -312] })}`, s);
  const jar = (x, y, s = 1) => G(x, y, `${box('M-34,0 C-62,-26 -58,-82 -26,-96 H26 C58,-82 62,-26 34,0Z', MID, 4.6)}${box('M-28,-94 C-30,-112 30,-112 28,-94Z', RED, 3.4)}${line('M-46,-52 Q0,-40 46,-52', 3, TAN)}`, s);
  // 산신묘
  const shrine = (x, y, s = 1, { snow = 1, lit = 0, open = 0 } = {}) => G(x, y, `${rect(-150, -20, 300, 20, PALE, 4)}${rect(-122, -160, 244, 142, TAN, 5)}${line('M-122,-120 H122 M-122,-80 H-46 M46,-80 H122 M-122,-44 H-46 M46,-44 H122', 2.6, MID)}${rect(-46, -138, 92, 118, open ? K : MID, 5)}${open ? '' : line('M0,-138 V-20 M-34,-120 V-40 M34,-120 V-40', 3, TAN)}${line('M-122,-20 V-160 M122,-20 V-160', 13)}${box('M-196,-146 Q-140,-176 -96,-236 H96 Q140,-176 196,-146 Q0,-166 -196,-146Z', snow ? L : MID, 5)}${line('M-120,-164 L-80,-228 M-60,-168 L-42,-232 M0,-170 V-234 M60,-168 L42,-232 M120,-164 L80,-228', 3, snow ? PALE : TAN)}${line('M-106,-236 H106', 11)}${rect(-36, -164, 72, 24, L, 3)}${line('M-20,-152 h12 M-2,-152 h8 M12,-152 h12', 4)}${lit ? aura(0, -80, 120, 0.8) : ''}`, s);
  // 이마 흰 호랑이: 뛰어오름
  const leap = (x, y, s = 1, f = 1) => G(x, y, `${box('M-168,-96 C-220,-70 -250,-130 -300,-120 C-318,-112 -316,-92 -300,-94 C-264,-100 -230,-46 -160,-66Z', TAN, 5)}${line('M-292,-119 l6,24 M-262,-118 l-2,24 M-232,-100 l-10,20', 7)}${H.tube('M-120,-80 C-160,-50 -180,-20 -210,24', 40, TAN)}${H.tube('M-96,-66 C-120,-20 -150,10 -170,52', 38, TAN)}${H.tube('M110,-150 C160,-150 190,-170 226,-206', 38, TAN)}${H.tube('M96,-120 C140,-90 180,-90 226,-108', 38, TAN)}${box('M-170,-84 C-170,-150 -90,-186 0,-190 C70,-196 130,-214 160,-190 C184,-160 150,-100 90,-74 C20,-46 -60,-36 -110,-40 C-150,-44 -170,-56 -170,-84Z', TAN, 6)}${box('M-90,-42 C-20,-50 60,-66 110,-96 C70,-60 0,-36 -90,-42Z', L, 0.1)}${line('M-140,-140 q14,30 4,56 M-104,-160 q18,36 6,70 M-64,-174 q18,40 4,78 M-22,-182 q18,40 4,74 M20,-186 q16,36 6,62 M60,-190 q14,30 4,54', 13)}${line('M214,-212 l22,-6 M218,-200 l22,4 M212,-112 l24,-8 M216,-100 l22,6', 6)}${G(176, -216, `${box('M-52,-34 C-66,-66 -48,-78 -30,-60 C-12,-70 18,-70 34,-58 C52,-76 68,-60 54,-32 C66,-4 54,30 26,42 C10,52 -14,52 -28,42 C-56,30 -66,-4 -52,-34Z', TAN, 5)}${box('M-26,-58 C-10,-66 16,-66 30,-56 L18,-22 H-14Z', L, 0.1)}${line('M-14,-46 H18 M-10,-34 H14 M2,-56 V-24', 6)}${box('M-30,-14 Q-16,-24 -6,-10 Q-18,-4 -30,-14Z M34,-14 Q20,-24 10,-10 Q22,-4 34,-14Z', L, 3)}${dot(-16, -12, 4)}${dot(20, -12, 4)}${box('M-8,2 H12 L2,12Z', K, 2)}${box('M-24,16 Q2,10 28,16 Q24,46 2,46 Q-20,46 -24,16Z', K, 3)}${box('M-16,16 l5,14 l6,-15Z M20,16 l-5,14 l-6,-15Z', L, 1.6)}${line('M-50,-10 h16 M-54,6 h18 M56,-10 h-14 M60,6 h-16', 6)}`)}`, s, f);
  // 비석(글자 네 개)과 구덩이
  const stele = (x, y, s = 1, g = '') => G(x, y, `${box('M-120,0 C-126,-36 -96,-56 -60,-52 H70 C110,-56 128,-34 120,0Z', MID, 5)}${box('M112,-30 C140,-52 170,-40 172,-18 C160,-6 136,-4 116,-10Z', MID, 5)}${dot(154, -28, 4, L, 2)}${line('M-90,0 q-12,8 -24,4 M-70,-46 l20,26 l28,-26 M20,-46 l20,26 l28,-26', 4, TAN)}${box('M-66,-50 V-300 C-60,-350 60,-350 66,-300 V-50Z', PALE, 6)}${box('M-66,-296 C-58,-350 58,-350 66,-296 Q0,-316 -66,-296Z', MID, 4)}${line('M-30,-322 q30,-20 60,0', 4, PALE)}${g}`, s);
  // 별: 네 갈래 빛
  const starB = (x, y, r = 10, c = L) => box(`M${x},${y - r} Q${x + r * 0.16},${y - r * 0.16} ${x + r},${y} Q${x + r * 0.16},${y + r * 0.16} ${x},${y + r} Q${x - r * 0.16},${y + r * 0.16} ${x - r},${y} Q${x - r * 0.16},${y - r * 0.16} ${x},${y - r}Z`, c, 0.1);
  const stars108 = (y0 = 20, y1 = 380, x0 = 20, x1 = 1180, r = 8) => list(108, (i) => starB(+(x0 + ((i * 0.6180339) % 1) * (x1 - x0)).toFixed(0), +(y0 + ((i * 0.7548776 + 0.13) % 1) * (y1 - y0)).toFixed(0), i < 36 ? r * 1.6 : r));
  const tablet0 = (x, y, s = 1) => G(x, y, `${rect(-44, -22, 88, 22, MID, 4)}${rect(-30, -190, 60, 170, TAN, 5)}${box('M-42,-186 C-40,-226 40,-226 42,-186Z', MID, 4.4)}${rect(-17, -170, 34, 136, L, 3)}${line('M0,-156 v12 M-7,-150 h14 M0,-132 v14 M-8,-128 h16 M-6,-108 h12 M0,-112 v18 M-7,-82 h14 M0,-86 v20 M-7,-54 h14', 3.4)}`, s);
  const candle = (x, y, s = 1) => G(x, y, `${aura(0, -70, 110, 0.85)}${rect(-8, -50, 16, 50, L, 3.4)}${A(box('M0,-52 C-12,-62 -8,-76 0,-90 C10,-76 12,-62 0,-52Z', RED, 3), { s: [1, 0.86], o: [0, -52] })}`, s);
  const broken = (x, y, s = 1, r = 0) => G(x, y, `${line('M-150,0 L-10,-6', 9)}${line('M-150,0 L-10,-6', 3.6, TAN)}${line('M20,10 L130,28', 9)}${line('M20,10 L130,28', 3.6, TAN)}${box('M130,18 L176,36 L128,40Z', L, 3.4)}${line('M-10,-6 l10,-8 M-10,-4 l12,2 M20,10 l-10,-6 M20,12 l-12,6', 4)}`, s, 1, r);
  return [
    Z(0, 'day', [0.5, 0.35], () => [lu0, lu, lin, linX, song, songT, wu, wuG].map((w, i) => w(80 + i * 148, 640, 1.35, { view: 'q', arm: [40, 30] })).join('')),
    Z(1, 'day', [0.5, 0.35], () => [wuM, liK, wuY, yang, chao, chai, wangL, dai].map((w, i) => w(80 + i * 148, 640, 1.35, { view: 'q', arm: [40, 30] })).join('')),
    Z(2, 'day', [0.5, 0.35], () => [luJ, gao, hong, jin0, dong, wangJ, momW, lian].map((w, i) => w(80 + i * 148, 640, 1.35, { view: 'q' })).join('')),
    Z(3, 'day', [0.5, 0.35], () => [papa, jeong, abbot, lady0, guardS, guardD, luQ, stew].map((w, i) => w(80 + i * 148, 640, 1.35, { view: 'q' })).join('')),
    Z(4, 'day', [0.5, 0.35], () => [bai, inn, wuD, ha, yun, folkS(0), folkS(3), solS(1)].map((w, i) => w(80 + i * 148, 640, 1.35, { view: 'q' })).join('')),
    Z(5, 'day', [0.5, 0.35], () => [lu0, lu, lin, song, wu, wuM, liK, gao].map((w, i) => w(80 + i * 148, 640, 1.35, { view: 'back' })).join('')),
    Z(6, 'day', [0.5, 0.35], () => [bust(lu, 200, 380, 3), bust(song, 520, 380, 3), bust(yang, 820, 380, 3), bust(liK, 1080, 380, 3)].join('')),
    Z(7, 'day', [0.5, 0.35], () => [sunj, axe, spearL, knife, club, whipH, gourd, bowlH, ladle, fanF, flute].map((w, i) => G(70 + i * 104, 330, w, 1.2)).join('') + hzs('替天行道', 80, 500, 0, 1).slice(0, 0) + [...'替天行道遇洪而開酒忠義堂'].map((c, i) => hz(c, 90 + i * 84, 610, 1.6, 4)).join('')),
    Z(8, 'day', [0.5, 0.35], () => H.hills(330, PALE, 1) + marsh(400) + liang(600, 420, 1) + reedF(-20, 420, 690, 16, 1.3) + reedF(860, 1220, 690, 14, 1.3)),
    Z(9, 'winter', [0.5, 0.35], () => H.hills(330, PALE, 1) + snowG(450) + shrine(330, 560, 1.4) + leap(820, 480, 1.1, -1) + bliz()),
    Z(11, 'late', [0.5, 0.35], () => lodge(seatR(600, 480, 1)) + tablet0(300, 640, 1) + candle(420, 640) + broken(800, 620)),
    Z(12, 'late', [0.5, 0.35], () => stele(300, 620, 1.5, hzs('遇洪而開', 0, -260, 54, 1.1)) + shop(850, 500, 1) + wineF(560, 600, 1) + jar(900, 640, 1) + stars108()),
  ];
};
