// 세상의 시작. ko·en: 단계마다 시작하는 본문 줄 번호
// 할머니 — 등이 동그랗게 굽고 흰 쪽머리, 동그란 안경, 술 달린 숄
// 손녀 — 짱구 이마에 양 갈래 머리, 물방울무늬 원피스, 궁금하면 몸이 앞으로 기욺
// 가이아 — 누우면 그대로 언덕이 되는 여신. 머리에 나무와 풀이 자람
// 우라노스 — 별이 박힌 밤하늘 망토를 두른 신. 위에서 아래를 내려다봄
import look from './kit-look.js';
import stage from './kit-stage.js';
export default (k) => {
  const { K, L, RED, A, when, N, G, P, cut, star } = k;
  const s = stage(k);
  const { who: who0, bust: bust0, hand, spot } = look(k);
  // 슬픈 얼굴은 눈썹 안쪽이 올라가고 눈은 동그랗게(화난 눈으로 보이지 않게)
  const calm = (o) => (o.mood === 'sad' ? { ...o, mood: '', eyes: o.eyes === 'glass' ? 'glass' : 'dot', brow: 'sad', mouth: o.mouth || 'sad' } : o);
  const who = (o = {}) => who0(calm(o)), bust = (o = {}) => bust0(calm(o));
  const line = (d, w = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${w}" ${x}`);
  const dot = (x, y, r, c = K, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
  const ink = (d, w = 3) => P(d, `fill="${K}" stroke="${L}" stroke-width="${w}"`);
  // 사람 + 머리에 얹는 그림(머리 가운데가 원점). f({ big: true }) 면 화면 가득 얼굴
  const make = (base, art = '') => (o = {}) => {
    const p = { ...base, ...o };
    if (p.big) return `<g>${bust(p)}<g transform="scale(${p.zoom || 1}) translate(6,-300) scale(7.8) rotate(${p.hd || 0})">${art}</g></g>`;
    const q = spot(p), z = (q.tall + q.head[1]) / 27;
    return `<g>${who(p)}<g transform="translate(${q.head}) scale(${z.toFixed(2)}) rotate(${(p.hd || 0) + (p.lean || 0) * 0.38})">${art}</g></g>`;
  };
  // 그리스 도자기의 네모 물결 띠
  const key = (y, x0 = -20, x1 = 1220, s = 1) => cut(Array.from({ length: Math.ceil((x1 - x0) / (44 * s)) }, (_, i) => `M${x0 + i * 44 * s},${y} h${36 * s} v${-26 * s} h${-24 * s} v${14 * s} h${12 * s}`).join(' '), 4 * Math.max(0.8, s));
  const granny = (o = {}) => who({ body: 'stoop', height: 0.92, face: 'soft', hair: 'bun', hairC: 'mid', old: true, eyes: 'glass', shawl: true, wear: 'kirtle', ...o });
  const girl = (o = {}) => who({ body: 'kid8', face: 'kdome', hair: 'twin', wear: 'dressm', pattern: 'dot', on: 'low', red: 'tie', ...o });
  const granB = (o = {}) => bust({ body: 'stoop', face: 'soft', hair: 'bun', hairC: 'mid', old: true, eyes: 'glass', wear: 'kirtle', ...o });
  const girlB = (o = {}) => bust({ body: 'kid8', face: 'kdome', hair: 'twin', wear: 'dressm', pattern: 'dot', ...o });
  const halo = (x) => `<g stroke-linejoin="round">${x}</g>`;
  const bench = (w = 200) => `<g>${ink(`M${-w / 2},-52 H${w / 2} V-36 H${-w / 2}Z M${-w / 2 + 14},-36 h16 V4 h-16Z M${w / 2 - 30},-36 h16 V4 h-16Z`, 3)}</g>`;
  // 이야기를 듣는 두 사람(긴 의자에 앉아 아래 구석에 작게)
  const pair = (x, y, z = 1, g = {}, c = {}) => G(x, y, halo(bench(230) + G(-46, 0, granny({ sit: true, seat: 50, ...g })) + G(56, 0, girl({ sit: true, seat: 50, ...c }), 1.15)), z);
  // 가이아 머리에 난 나무들
  const sprout = [[-24, -20, -40, 1], [-13, -29, -18, 1.2], [1, -33, 4, 1.35], [14, -28, 24, 1.05]].map(([x, y, r, z]) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${z})">${ink('M-1.6,4 L-1.2,-6 C-9,-6 -11,-14 -5,-17 C-5,-24 5,-24 5,-17 C11,-14 9,-6 1.2,-6 L1.6,4Z', 1.4)}</g>`).join('');
  const gaia = (o = {}) => make({ big: true, body: 'norm', face: 'gentle', hair: 'wavy', eyes: 'lash', wear: 'peplos', pattern: 'leaf' }, sprout)(o);
  const uranus = (o = {}) => make({ big: true, body: 'strong', face: 'plain', hair: 'long', beard: 'full', brow: 'thick', wear: 'himation', pattern: 'star' }, [[-22, -16], [-10, -27], [4, -31], [17, -25]].map(([x, y]) => `<g transform="translate(${x},${y}) scale(.95)">${P('M0,-10 L3,-3 L10,-2 L4.500,3 L6,10 L0,6 L-6,10 L-4.500,3 L-10,-2 L-3,-3Z', `fill="${L}" stroke="${K}" stroke-width="1.500"`)}</g>`).join(''))(o);
  // 누운 가이아: 오른쪽에 얼굴, 어깨와 엉덩이가 언덕. y 는 옮기는 높이
  const lying = (o = {}, bump = 0) => `${G(945, 668, gaia({ hd: -8, ...o }), 0.86, -1)}${P(`M-40,600 C60,560 130,${500 - bump} 260,${450 - bump} C380,${410 - bump} 470,440 540,500 C610,540 690,520 760,500 C840,480 900,560 1010,610 L1240,600 V715 H-40Z`, `fill="${K}"`)}${cut(`M200,${500 - bump} C330,${440 - bump} 450,470 520,540 M120,560 C280,500 420,510 500,575 M700,540 C770,524 820,545 870,590`, 4)}`;
  const smallTree = (x, y, z = 1) => G(x, y, P('M-4,4 L-3,-18 C-24,-18 -28,-40 -12,-46 C-10,-64 12,-64 13,-46 C28,-40 24,-18 4,-18 L5,4Z', `fill="${K}"`), z);
  // 하늘 망토: 화면 위를 덮는 별밭
  const mantle = `${P('M-40,-40 H1240 V420 C1190,300 1080,214 900,190 C760,172 640,200 560,250 C480,290 420,316 330,330 C200,344 60,360 -40,380Z', `fill="${K}"`)}${[[560, 90], [660, 130], [760, 60], [860, 130], [960, 80], [1060, 150], [1130, 70], [1160, 230], [480, 60], [500, 170], [1010, 190], [700, 40]].map(([x, y], i) => star(x, y, 1.2 + (i % 3) * 0.5)).join('')}${cut('M520,150 L660,130 L760,60 L860,130 M960,80 L1060,150 L1130,70', 2.4)}`;
  const titan = (i, o = {}) => who({ body: ['giant', 'tall', 'strong', 'tall'][i % 4], girth: 1.1, height: [0.86, 1.05, 1.08, 1][i % 4], face: ['plain', 'roman', 'square', 'soft'][(i * 3 + 1) % 4], hair: ['wavy', 'curly', 'long', 'high', 'messy', 'updo'][i % 6], beard: i % 2 ? 'none' : ['full', 'fork', 'long'][(i / 2) % 3], wear: i % 2 ? 'peplos' : 'chiton', pattern: ['zigzag', 'dot', 'wave', 'diamond', 'star', 'cross'][i % 6], on: 'low', walk: true, ...o });
  // 그리스 항아리(바닥 가운데가 원점, 높이 약 430)
  const vase = (art) => `${P('M-52,0 H52 L40,-26 C120,-90 168,-190 150,-280 C140,-324 90,-336 62,-352 V-398 H78 V-424 H-78 V-398 H-62 V-352 C-90,-336 -140,-324 -150,-280 C-168,-190 -120,-90 -40,-26Z', `fill="${K}"`)}${line('M-72,-384 C-160,-392 -190,-320 -146,-284 M72,-384 C160,-392 190,-320 146,-284', 15)}${P('M-146,-272 H146 C156,-200 130,-130 104,-96 H-104 C-130,-130 -156,-200 -146,-272Z', `fill="${L}"`)}${key(-302, -128, 128, 0.72)}${cut('M-86,-76 H86 M-74,-60 H74 M-60,-376 H60', 5)}${art}`;
  return [
    // 언덕 위 긴 의자, 넓은 밤하늘을 보는 두 뒷모습 → 무릎에 앉은 손녀
    { ko: [0, 2], en: [0, 2], sky: 'night', light: [0.55, 0.3], draw: () => `${s.milkyway()}${[[140, 90], [330, 200], [900, 110], [1080, 240], [760, 60], [520, 130]].map(([x, y], i) => star(x, y, 1 + (i % 3) * 0.5)).join('')}
${when(0, `${P('M-40,560 C200,540 420,440 620,430 C840,430 1000,520 1240,560 V715 H-40Z', `fill="${K}"`)}${G(620, 436, `${G(-34, 0, granny({ back: true }))}${G(64, 0, girl({ back: true, arm: [40, -250] }))}`, 0.95)}${N('할머니', 585, 190)}${N('손녀', 690, 268)}${s.treeOlive ? G(230, 540, s.treeOlive(), 0.9) : ''}`, 1)}
${when(1, `${s.crescent(980, 130, 60)}${P('M-40,610 H1240 V715 H-40Z', `fill="${K}"`)}${G(560, 612, bench(260) + granny({ sit: true, seat: 50, hd: -14, arm: [66, -140], mood: 'talk' }) + G(62, -52, girl({ sit: true, seat: 20, hd: -16, arm: [70, -196] })), 1.75)}${N('할머니', 575, 150)}${N('손녀', 720, 270)}`)}` },
    // 아무것도 없던 때: 텅 빈 커다란 틈
    { ko: [3, 5], en: [3, 4], sky: 'late', light: [0.5, 0.4], draw: () => `${when(0, `<ellipse cx="600" cy="270" rx="430" ry="230" fill="${L}" opacity=".75"/>`, 1)}${when(1, `<ellipse cx="600" cy="280" rx="400" ry="230" fill="${K}"/>${A(cut('M600,280 C640,250 690,290 650,330 C590,380 500,330 520,260 C545,180 700,170 760,250 C820,350 690,440 560,430 C400,420 340,300 400,200 C470,100 680,70 820,130', 7), { o: [600, 280], r: [0, 24] })}`)}
${G(190, 690, granB({ mood: 'talk', hd: -4 }), 0.62)}${N('할머니', 200, 262)}${G(1010, 690, girlB({ mood: when(1, '1') ? 'surprise' : 'think', hd: -6 }), 0.62, -1)}${N('손녀', 1000, 300)}` },
    // 땅의 여신 가이아: 누운 몸이 그대로 언덕
    { ko: [6, 8], en: [5, 7], sky: 'day', light: [0.35, 0.25], draw: () => `${lying({ mood: 'happy' })}${[[330, 432, 1.3], [410, 442, 0.9], [690, 516, 0.8]].map((t) => smallTree(...t)).join('')}${N('가이아', 900, 120)}${when(1, `${pair(190, 612, 0.86, { mood: 'talk', hd: 4 }, { mood: 'surprise', arm: [80, -200] })}`)}${when(1, N('할머니', 160, 380) + N('손녀', 275, 462))}` },
    // 혼자 누워 텅 빈 위를 올려다봄
    { ko: [10], en: [9], sky: 'dusk', light: [0.4, 0.2], draw: () => `${lying({ mood: 'sad', hd: -20, look: [0, -2] })}${[[250, 456, 1], [330, 432, 1.3], [410, 442, 0.9]].map((t) => smallTree(...t)).join('')}${N('가이아', 860, 130)}` },
    // 별 망토를 펼쳐 땅을 덮는 하늘 우라노스
    { ko: [12], en: [10], sky: 'night', light: [0.5, 0.62], draw: () => `${mantle}<circle cx="300" cy="134" r="146" fill="#fff3c8" opacity=".92"/>${G(170, 288, uranus({ mood: 'happy', hd: 6 }), 0.62, 1, 22)}${N('우라노스', 330, 26)}${lying({ mood: 'happy', hd: -16 })}${[[250, 456, 0.9], [330, 432, 1.1], [410, 442, 0.8]].map((t) => smallTree(...t)).join('')}${N('가이아', 880, 180)}` },
    // 산이 불쑥불쑥, 파도가 철썩철썩
    { ko: [14, 15], en: [12, 13], sky: 'day', light: [0.5, 0.2], draw: () => `${when(0, `${A(P('M40,600 L200,250 L270,340 L400,120 L540,400 L600,310 L760,600Z', `fill="${K}"`) + cut('M400,120 L370,230 L410,300 L380,390 M200,250 L190,340 L220,420 M600,310 L590,390', 6) + P('M400,120 L352,204 L382,190 L398,220 L420,186 L446,212Z', `fill="${L}"`), { t: [[0, 70], [0, 0]] })}${line('M100,300 l-36,-30 M280,140 l-20,-44 M540,190 l30,-40', 9)}${G(965, 640, gaia({ mood: 'surprise', hd: -6 }), 0.86, -1)}${P('M-40,560 C200,530 500,560 760,540 C900,540 1000,600 1240,590 V715 H-40Z', `fill="${K}"`)}`, 1)}
${when(1, `${s.mtRidge ? s.mtRidge({ y: 330, op: 0.35 }) : ''}${P('M-40,330 H1240 V715 H-40Z', `fill="${K}" opacity=".35"`)}${A([[-60, 470, 1.1], [300, 440, 1.3], [700, 470, 1.15], [1020, 440, 1.2]].map(([x, y, z]) => G(x, y, P('M-60,240 C-30,120 0,20 90,-30 C180,-70 270,-20 262,50 C256,100 190,110 176,66 C168,36 200,22 214,42 C200,10 150,14 146,70 C146,130 220,170 330,180 V240Z', `fill="${K}" stroke="${L}" stroke-width="5"`) + cut('M-10,170 C10,90 40,20 110,-4 M40,190 C50,120 70,60 116,36', 5), z)).join(''), { t: [[-20, 8], [16, -6]] })}${[[170, 330], [240, 290], [560, 320], [640, 280], [960, 330], [1060, 290]].map(([x, y], i) => dot(x, y, 7 + (i % 2) * 4, L)).join('')}`)}` },
    // 우리 세상 같아요: 둥근 그림 속의 하늘·산·바다
    { ko: [16], en: [14], sky: 'late', light: [0.5, 0.42], draw: () => `<circle cx="600" cy="300" r="262" fill="${L}"/><clipPath id="gbw"><circle cx="600" cy="300" r="250"/></clipPath><g clip-path="url(#gbw)">${P('M340,30 H860 V170 C780,140 700,190 600,160 C500,140 420,180 340,150Z', `fill="${K}" opacity=".85"`)}${star(480, 90, 1.4)}${star(590, 70, 1)}${star(700, 100, 1.5)}${P('M330,420 L450,230 L510,310 L610,190 L730,350 L780,290 L880,430Z', `fill="${K}"`)}${cut('M610,190 L596,260 L622,320 M450,230 L446,300', 5)}${P('M330,410 H880 V570 H330Z', `fill="${K}" opacity=".6"`)}${cut('M380,450 q24,-16 48,0 q24,16 48,0 M560,440 q24,-16 48,0 q24,16 48,0 M460,500 q24,-16 48,0 q24,16 48,0 M660,490 q24,-16 48,0', 6)}</g><circle cx="600" cy="300" r="252" fill="none" stroke="${K}" stroke-width="13"/>
${P('M-40,620 H1240 V715 H-40Z', `fill="${K}"`)}${G(170, 622, girl({ mood: 'happy', arm: [40, -250], arm2: [-40, -250] }), 1.75)}${N('손녀', 180, 322)}${G(1030, 622, granny({ mood: 'happy', arm: [84, -196] }), 1.35, -1)}${N('할머니', 1010, 236)}` },
    // 쿵쿵! 열두 티탄
    { ko: [18, 19], en: [16, 17], sky: 'dusk', light: [0.5, 0.3], draw: () => `${when(0, `${A([0, 1, 2, 3, 4, 5].map((i) => `<g opacity=".6">${G(190 + i * 184, 470, titan(i + 6), 1)}</g>`).join('') + P('M-40,466 C300,456 800,456 1240,466 V480 H-40Z', `fill="${K}" opacity=".5"`), { t: [[0, 0], [0, -8]] })}${A([0, 1, 2, 3, 4, 5].map((i) => G(96 + i * 188, 610, titan(i), 1.02)).join(''), { t: [[0, 0], [0, -10]] })}${P('M-40,606 H1240 V715 H-40Z', `fill="${K}"`)}${cut('M200,640 l30,-20 l20,24 l34,-22 M600,642 l30,-22 l20,24 l34,-22 M930,640 l30,-20 l24,22', 5)}`, 1)}
${when(1, `${mantle}<circle cx="300" cy="134" r="146" fill="#fff3c8" opacity=".92"/>${G(170, 288, uranus({ mood: 'laugh', hd: 6 }), 0.62, 1, 22)}${N('우라노스', 330, 26)}${lying({ mood: 'happy', hd: -4 })}${N('가이아', 880, 180)}${A(Array.from({ length: 12 }, (_, i) => G(80 + i * 54, [552, 528, 500, 474, 452, 438, 430, 440, 466, 500, 524, 526][i] + 8, titan(i, { walk: false }), 0.26 + (i % 3) * 0.03)).join(''), { t: [[0, 0], [0, -6]] })}`)}` },
    // 제우스는 땅의 손자: 항아리에 그려진 가이아 → 티탄 → 제우스
    { ko: [21, 22], en: [18, 19], sky: 'late', light: [0.5, 0.42], draw: () => `${s.glow(600, 340, 330)}${P('M-40,612 H1240 V715 H-40Z', `fill="${K}"`)}${G(600, 612, vase(`${G(-84, -98, make({ body: 'norm', face: 'gentle', hair: 'wavy', wear: 'peplos', pattern: 'leaf', on: 'low', arm: [70, -160] }, sprout)(), 0.62)}${G(8, -98, titan(2, { walk: false, arm: [70, -160] }), 0.56)}${when(1, G(92, -98, who({ body: 'kid4', face: 'kround', hair: 'curly', wear: 'chiton', arm: [40, -250], hold: ink('M-6,12 L-6,-28 L-28,-24 L4,-104 L6,-56 L28,-62Z', 3), hs: 0.55 }), 0.9), 99)}${when(0, line('M74,-190 q0,-26 22,-26 q22,0 20,20 q-2,16 -20,22 v14', 8) + dot(96, -138, 6), 1)}`), 1.18)}
${G(190, 614, girl({ mood: when(1, '1') ? 'surprise' : 'think', hd: -6, arm: when(1, '1') ? [92, -190] : [44, -204] }), 1.75)}${N('손녀', 200, 326)}${G(1015, 614, granny({ mood: 'talk', arm: [92, -180] }), 1.35, -1)}${N('할머니', 1000, 232)}` },
    // 코를 맞대고 웃는 두 사람(얼굴 가까이)
    { ko: [23], en: [], sky: 'night', light: [0.5, 0.4], draw: () => `${s.crescent(600, 90, 44)}${star(120, 90, 1.5)}${star(1080, 110, 1.3)}${star(460, 60)}${G(320, 700, girlB({ mood: 'laugh', hd: -8 }), 0.96)}${N('손녀', 340, 82)}${G(860, 710, granB({ mood: 'laugh', hd: 6 }), 1, -1)}${N('할머니', 850, 60)}` },
    // 땅을 쓰다듬는 손녀, 땅속에서 미소 짓는 가이아
    { ko: [25], en: [20], sky: 'night', light: [0.4, 0.2], draw: () => `${star(150, 70, 1.3)}${star(900, 60, 1.4)}${star(1080, 130)}${P('M-40,270 C200,250 400,262 640,256 C880,250 1040,262 1240,250 V715 H-40Z', `fill="${K}"`)}${G(360, 262, girl({ kneel: true, lean: 26, hd: 8, mood: 'happy', arm: [70, -92] }), 1.25)}${N('손녀', 400, 96)}${s.grass ? '' : [60, 150, 620, 980, 1100].map((x) => G(x, 262, P('M-6,4 Q-6,-20 -20,-30 Q-2,-22 0,-34 Q4,-20 18,-28 Q8,-12 8,4Z', `fill="${K}"`))).join('')}<ellipse cx="880" cy="440" rx="300" ry="150" fill="${L}" opacity=".85"/><clipPath id="gbg"><ellipse cx="880" cy="440" rx="296" ry="146"/></clipPath><g clip-path="url(#gbg)">${G(930, 660, gaia({ mood: 'happy', hd: -14 }), 0.62, -1)}</g>` },
    // 궁금한 마음을 항아리에 그리는 옛사람
    { ko: [27], en: [21], sky: 'dawn', light: [0.6, 0.35], draw: () => `${[90, 330, 870, 1110].map((x) => ink(`M${x - 34},590 V60 H${x + 34} V590Z M${x - 50},40 H${x + 50} V66 H${x - 50}Z`, 4) + cut(`M${x - 14},80 V580 M${x + 14},80 V580`, 4)).join('')}${P('M-40,-20 H1240 V46 H-40Z M-40,588 H1240 V715 H-40Z', `fill="${K}"`)}${key(32)}${G(690, 590, vase(`${P('M-140,-104 C-110,-150 -70,-160 -40,-130 C-10,-116 20,-140 40,-150 C70,-140 100,-120 118,-104Z', `fill="${K}"`)}${G(46, -118, make({ big: true, body: 'norm', face: 'gentle', hair: 'wavy', wear: 'peplos' }, sprout)(), 0.2, -1)}`), 1.05)}${G(400, 590, who({ body: 'slight', face: 'long', hair: 'curly', beard: 'goatee', wear: 'chiton', sit: true, seat: 60, arm: [92, -176], prop: ink('M-26,8 L44,-10 L46,-2 L-24,16Z', 2) }) + ink('M-40,-58 H34 V-46 H-40Z M-34,-46 h12 V0 h-12Z M16,-46 h12 V0 h-12Z', 3), 1.45)}` },
  ];
};
