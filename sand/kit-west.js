// 서양 이야기(그림 형제·이솝·안데르센·페로·영국 민담·그리스 신화) 모래그림 부품. 모두 함수: 이름({ 옵션 }) → SVG 조각.
// 바닥이 원점(0,0), 위가 음수 y, 오른쪽을 봄(왼쪽은 G(x,y,부품,크기,-1)). "잡는 곳" 표시가 있는 것은 손잡이가 원점.
//
// ── 사람(어른 키 약 245, 모자 빼고) 공통 옵션 ──
//   arm:[x,y] 앞손 끝(팔꿈치는 알아서 굽힘. 어깨 약 [10,-176], 팔 길이 약 85. [[어깨],[팔꿈치],[손]]도 됨), arm2:[x,y] 뒷손(기본 없음, 어깨 [-14,-176])
//     좌표는 늘 "서 있을 때" 기준(앉기·무릎 꿇기에서는 몸과 함께 내려감). 머리 가운데 약 [2,-222]. 만세 [40,-250]·[-40,-250], 줍기 lean:20 + [40,-90]
//   hold / hold2: 앞손 / 뒷손에 드는 부품("잡는 곳" 부품), hs·hr / hs2·hr2: 그 크기·기울기
//   hd 고개(+ 숙임, - 듦), lean 허리 굽힘, walk 걷기(두 자세), sit:true 의자(seat 높이 50), sit:'floor' 바닥 앉기, kneel 한쪽 무릎 꿇기,
//   lie 눕기(머리 왼쪽, 등이 바닥, 길이 약 245, 두께 약 95), sleep 감은 눈, open 벌린 입, mood:-1 찡그림, bust 허리 위만(허리가 원점. 거울·창문 속)
//   생김새 바꾸기: hair short|page(단발)|curly|bun(쪽)|long|braid|braids|none, beard short|full|long, white 흰 머리·수염, old 주름, nose hook|big, head 머리 크기(1.2)
//     hat hood|scarf|cap|straw|felt|crown|coronet|tiara|witch|dwarf|chap|rain|night(잠모자)|kettle|helm|greek|laurel|fillet(머리띠)|halo|none, hatC 색(RED 등)
//     fit tunic|vest|doublet|armor|coat|chiton(짧은 옷) / dress|gown|robe|rag|peplos(긴 자락), cape true|'short'|'fur', capeC 색, apron, shawl, feet boot|bare|shoe
//     얼굴·손·맨팔·맨다리는 밝은 면에 짙은 선. 얼굴 옵션(view:'front', face, eyes, brow, mouth, stache, ear, blush, freckle, onFace, onHead, behind … kit.js 의 head 참고)도 됨. mood 는 -1 말고 'happy'·'sad' 같은 이름도 됨
//   person 옵션만으로 새 사람을 만듦    kid 아이 바탕(girl, hood, 위 옵션)
//   manW 남자    womanW 여자(긴 머리)    farmer 농부(밀짚모자)    woman 아주머니(두건·앞치마)
//   oldWoman 할머니(흰 쪽머리·숄·지팡이)    oldMan 할아버지(긴 흰 수염·지팡이)
//   king 왕(왕관·털 망토, 280)    queen 왕비(280)    princess 공주(긴 드레스, 뒷자락 -100)    prince 왕자(짧은 망토)
//   knight 기사(투구·칼·방패, 손에 든 것까지 폭 약 170)    soldier 병사(창, 창끝 330)    hunter 사냥꾼(깃털 모자·활)    woodcutter 나무꾼(도끼)
//   merchant 상인(돈주머니)    fisher 어부(낚싯대)    shepherd 양치기(굽은 지팡이)    witch 마녀(뾰족 모자·굽은 코·빗자루, 330)
//   fairy 요정(날개·별 지팡이)    angel 천사(날개 폭 -180·고리)    giant 거인(몽둥이, 430. 맨손은 hold:''. arm 좌표는 1.75배로 커짐)
//   greekMan 키톤 남자    greekWoman 키톤 여자    hero 투구 쓴 영웅(창·둥근 방패)    god 수염 난 신(월계관·번개. 바다 신은 hold: trident())
//   mermaid 인어(arm, arm2, hd, hair, hat, hold, swim 헤엄, 꼬리 왼쪽 -135)    dwarf 난쟁이(170, 모자 빼고 125. arm 어깨 [14,-70], arm2, hold, hatC, walk, sit:true 바닥, hd)
//   boy 소년    girl 소녀(hood 빨간 두건·망토, hoodC, hair:'long'|'braid', apron): 키 약 118. arm 어깨 [4,-62]·팔 길이 38, 기본 seat 26, 나머지 자세 옵션 같음. 큰 아이는 1.4배쯤
//
// ── 건물·장소(폭×높이) ──
//   cottage 오두막 330×260(lit, smoke, thatch 짚 지붕)    gingerbread 과자집 300×265(lit)    castle 성 450×470(lit, op 흐리게)
//   tower 탑 110×h+(h 440 지붕 끝까지, who: 사람({bust:true}) 창가, hair 늘어뜨린 땋은 머리)    windmill 풍차 330×350    wellRoof 지붕 우물 170×206(bucket)
//   bridge 돌다리 w×134(w 460, 걷는 면 약 -100, 난간)    church 교회 종탑 300×372(lit)    stall 시장 가게 280×216(goods fruit|bread|cloth, 판매대 높이 74)
//   temple 그리스 신전 432×284(n 기둥 수)    column 돌기둥 56×220(h, broken 부러진 것)
//   westRoom(x0, x1, y=160, { window, winX, base:580 }) 박공지붕 방    hall(x0, x1, y=120, { drape, n 칸 수, base:580 }) 궁전 안
// ── 탈것 ── ship 돛단배 440×360(red 붉은 돛, sails)    rowboat 작은 배 280×62(sail 돛 216, oar): 물 높이가 원점, 탄 사람은 먼저 그림(sit:'floor', y -10쯤)
//   carriage 마차 320×200(pumpkin 호박 마차)    cart 짐수레 300×166(load hay|sack|''): 말은 오른쪽 200쯤에
// ── 가구 ── fireplace 벽난로 248×320(fire, potOn 솥 걸기)    bed 침대 330×150(who: 사람({lie:true, sleep:true}), dx 자리(아이는 -60), canopy 높이 262)
//   cradle 요람 130×110(baby)    table 식탁 w×92(w 220, cloth 식탁보, on: 위에 놓을 부품)    chair 의자(앉는 높이 56, 등받이 왼쪽 140)    stool 걸상 50
//   throne 왕좌 106×240(앉는 높이 72: king({ sit:true, seat:66 }))    wardrobe 옷장 160×256(open)    mirror 거울 112×250(who: 사람({bust:true}), wall 벽걸이)
//   stairs 계단(n 7, w 34, h 26, rail): 왼쪽 아래에서 오른쪽 위로
// ── 놓는 소품(높이) ── pot 솥 74(legs, food)    apple 사과 48(red, bite)    bread 빵 50(long)    candle 촛불 104(lit)    book 책 88(open 펼침 폭 144)
//   letter 편지 58(seal)    scroll 두루마리 96    coinBag 금화 자루 82(spill)    chest 보물 상자 80(open)    shoe 구두 44(glass 유리)    bootBig 장화 104
//   crownBig 왕관 76(red)    spinWheel 물레 162    harp 하프 150    lyre 수금 104    rose 장미 106(stem)    beanstalk 콩나무(h 560, op): 잎 폭 ±90
// ── 드는 것(잡는 곳이 원점) ── sword 칼(len 100)    spear 창(up 130, down 150)    shield 방패(round)    bow 활(arrow, pull 당김 0~40)    axe 도끼(gold)
//   broom 빗자루    staff 지팡이(len: 손 높이)    cane 굽은 지팡이(len)    crook 양치기 지팡이(len)    wand 별 지팡이(red)    trident 삼지창    bolt 번개
//   torch 횃불    flute 피리(왼쪽 끝이 입: arm [44,-208])    keyBig 열쇠    lantern 등불(stand:true 면 바닥이 원점)    wBasket 바구니(기본은 바닥이 원점, 들 때 stand:false. full cloth|apple|bread|flower|'')
export default (k) => {
  const { K, L, RED, A, G, P, limb, cut, FACE, skin, lit, fist, feat, head: headDraw } = k;
  const g = (s) => `<g fill="${K}">${s}</g>`;
  const dot = (x, y, r, c = K) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const inked = (c, w = 3) => `fill="${c}" stroke="${K}" stroke-width="${w}"`;

  /* ---------- 머리 ---------- */
  const HAIR = {
    short: () => P('M-20,8 C-30,-22 -10,-33 8,-29 C20,-26 23,-18 20,-11 C8,-18 -4,-14 -8,-2 C-9,5 -14,9 -20,8Z') + cut('M19,-12 C6,-18 -4,-13 -8,-2 C-9,4 -13,8 -18,8', 2),
    page: () => P('M20,-12 C20,-30 0,-34 -14,-26 C-28,-16 -28,8 -30,18 C-24,24 -12,22 -8,16 C-6,2 2,-12 20,-12Z') + cut('M20,-13 C4,-12 -5,2 -8,16', 2.2),
    curly: () => [[10, -26, 9], [-3, -28, 10], [-15, -21, 10], [-23, -9, 10], [-24, 4, 9], [-18, 14, 8]].map((c) => dot(...c)).join('') + cut('M18,-14 C6,-18 -2,-10 -6,0 C-8,8 -10,12 -13,16', 2),
    bun: () => P('M20,-12 C18,-30 -8,-34 -20,-18 C-26,-6 -22,10 -16,12 C-10,4 -4,-14 20,-12Z') + dot(-25, -14, 11.5) + cut('M19,-13 C2,-14 -8,0 -14,12 M-17,-22 C-13,-16 -13,-10 -16,-4', 2.2),
    long: () => P('M20,-12 C18,-32 -14,-34 -24,-16 C-32,4 -26,24 -36,44 C-40,52 -46,56 -54,58 C-34,66 -8,56 -8,22 C-8,6 2,-14 20,-12Z') + cut('M19,-13 C2,-13 -7,2 -9,20 M-18,-10 C-24,8 -20,28 -28,46', 2.2),
    braid: () => P('M20,-12 C18,-31 -10,-34 -22,-16 C-26,-4 -24,10 -18,14 C-10,6 -4,-14 20,-12Z') + cut('M19,-13 C2,-14 -8,2 -13,14', 2.2) + A([[-25, 16, 9.5], [-31, 29, 9], [-35, 42, 8.5], [-37, 54, 7.5]].map((c) => dot(...c)).join('') + cut('M-34,19 L-19,23 M-39,32 L-25,36 M-42,45 L-30,48', 2.4) + P('M-46,60 l18,0 l-3,16 l-13,-1Z', `fill="${RED}"`), { o: [-22, 8], r: [-3, 6] }),
    braids: () => P('M20,-12 C18,-31 -10,-34 -22,-16 C-27,-4 -25,8 -19,12 C-9,6 -4,-14 20,-12Z') + cut('M19,-13 C2,-14 -8,2 -13,13', 2.2) + A(P('M-26,0 C-38,2 -47,12 -46,24 C-46,34 -44,40 -42,44 L-30,44 C-28,34 -26,20 -16,12Z M-45,50 L-29,50 L-26,64 L-36,60 L-48,64Z') + cut('M-40,8 L-26,16 M-46,20 L-29,26 M-46,32 L-30,36', 2.4) + P('M-43,47 H-30', `stroke="${RED}" stroke-width="7"`), { o: [-22, 4], r: [-5, 9] }),
    none: () => '',
  };
  const HAT = {
    hood: (c) => P('M18,-22 C8,-40 -22,-46 -44,-34 C-34,-26 -32,-8 -30,10 C-28,22 -20,28 0,26 C-10,14 -10,-10 18,-22Z', `fill="${c || RED}"`) + cut('M18,-21 C-9,-10 -10,12 0,25', 2.5),
    scarf: (c) => P('M18,-20 C4,-36 -22,-28 -26,-6 C-28,4 -34,14 -46,24 L-18,20 C-6,24 4,28 10,24 C-4,12 -4,-8 18,-20Z', `fill="${c || K}"`) + cut('M18,-19 C-5,-8 -5,12 9,23', 2.5),
    cap: () => P('M-26,-8 C-34,-32 -4,-42 14,-32 C24,-28 28,-20 26,-14 L36,-10 C28,-6 14,-12 -26,-8Z') + cut('M-24,-10 C-6,-15 12,-15 27,-12', 2.5),
    straw: () => P('M-52,-10 C-30,-20 28,-24 52,-14 C34,-8 -20,-4 -52,-10Z M-20,-14 C-22,-40 20,-44 21,-18Z') + cut('M-21,-19 C-8,-23 10,-24 22,-21', 3),
    felt: () => P('M-36,-6 C-22,-20 10,-24 46,-8 C30,-8 -10,-10 -36,-6Z M-22,-13 C-24,-34 -14,-46 -2,-46 C8,-44 20,-32 22,-16Z') + cut('M-22,-17 C-8,-22 10,-22 22,-18', 3) + P('M-8,-22 C-20,-40 -36,-58 -56,-58 C-52,-40 -30,-24 -8,-22Z', `fill="${RED}"`),
    crown: () => P('M-20,-14 L-27,-48 L-12,-33 L0,-54 L12,-34 L28,-46 L21,-14Z') + dot(-27, -49, 4.5) + dot(0, -56, 5) + dot(28, -48, 4.5) + cut('M-21,-17 C-6,-22 8,-22 21,-18', 3.2) + dot(0, -30, 4, L),
    coronet: () => P('M-20,-15 L-24,-36 L-13,-27 L-4,-40 L5,-28 L16,-38 L20,-16Z') + cut('M-20,-17 C-6,-22 8,-22 20,-18', 3),
    tiara: () => P('M-10,-23 L-9,-37 L-1,-31 L6,-44 L12,-31 L21,-34 L20,-15Z') + dot(6, -45, 4) + cut('M-12,-22 C0,-26 12,-23 20,-14', 2.8),
    witch: () => P('M-52,-8 C-26,-24 22,-26 48,-12 C24,-8 -24,-2 -52,-8Z M-22,-14 C-18,-42 -14,-66 -44,-86 C-10,-84 14,-56 21,-18Z') + cut('M-21,-20 C-8,-25 8,-25 20,-22', 4),
    dwarf: (c) => P('M24,-12 C20,-44 -6,-68 -42,-62 C-56,-60 -60,-44 -52,-36 C-36,-46 -28,-34 -25,-8 C-8,-16 10,-17 24,-12Z', `fill="${c || K}"`) + dot(-54, -36, 8) + cut('M-24,-11 C-8,-18 10,-19 23,-14', 3.5),
    chap: () => P('M-26,-8 C-38,-20 -32,-34 -18,-34 C-10,-44 18,-44 24,-30 C34,-26 32,-14 24,-12 C8,-16 -10,-14 -26,-8Z M-24,-22 C-46,-20 -44,10 -40,36 C-30,38 -26,34 -26,28 C-28,10 -30,0 -18,-10Z') + cut('M-26,-18 C-10,-28 10,-28 26,-20', 2.8),
    rain: () => P('M-46,14 C-36,-4 -26,-10 -24,-18 C-16,-42 16,-42 21,-20 L34,-10 C14,-12 -8,-8 -20,6 C-28,14 -36,18 -46,14Z') + cut('M-25,-13 C-10,-20 8,-21 21,-18', 2.8),
    night: () => P('M22,-12 C16,-36 -18,-44 -34,-22 C-44,-8 -40,10 -46,22 C-36,24 -28,14 -24,-6 C-8,-14 8,-16 22,-12Z') + dot(-46, 26, 7) + cut('M-23,-8 C-8,-16 8,-18 21,-14', 3),
    kettle: () => P('M-38,-8 C-20,-20 20,-22 40,-10 C20,-8 -20,-4 -38,-8Z M-22,-14 C-22,-46 20,-48 22,-16Z') + cut('M-22,-18 C-8,-23 10,-23 22,-19 M0,-38 V-24', 2.8),
    helm: (c) => P('M-4,-34 C-12,-66 -52,-66 -62,-26 C-50,-38 -44,-26 -34,-34 C-28,-26 -18,-28 -4,-28Z', `fill="${c || RED}"`) + P('M-24,24 C-30,-8 -22,-38 0,-40 C22,-38 30,-14 28,6 L20,26 C4,30 -10,30 -24,24Z') + cut('M2,-8 H27', 5) + cut('M2,-18 V22 M-23,14 C-8,20 0,20 6,19 M10,6 v5 M17,5 v5', 2.8),
    greek: (c) => P('M28,-32 C16,-70 -40,-66 -50,-22 C-54,0 -50,14 -58,30 C-40,26 -32,6 -28,-12 C-18,-34 6,-38 28,-32Z', `fill="${c || K}"`) + cut('M8,-54 L6,-40 M-10,-58 L-8,-42 M-27,-52 L-20,-38 M-41,-38 L-30,-28 M-49,-18 L-35,-14 M-51,4 L-37,4', 3) + P('M-26,22 C-32,-8 -26,-34 2,-37 C22,-36 26,-18 25,-6 L28,8 L18,28 L6,20 L-6,28Z') + cut('M-29,-14 C-18,-32 4,-37 24,-28', 2.4) + P('M4,-8 C10,-12 18,-10 24,-6 C18,-1 10,-1 4,-8Z M13,3 L25,5 L16,24 L12,22Z', `fill="${L}"`),
    laurel: () => cut('M-23,-6 C-14,-18 4,-20 20,-14', 6) + [[-24, -14, -50], [-14, -24, -30], [-2, -30, -10], [10, -29, 14], [21, -23, 36]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="4.500" ry="10" transform="rotate(${r},${x},${y})"/>`).join(''),
    fillet: () => cut('M-22,-6 C-12,-15 6,-18 20,-14', 3.4),
    halo: () => `<ellipse cx="0" cy="-44" rx="27" ry="8" fill="${L}" stroke="${K}" stroke-width="5"/>`,
    none: () => '',
  };
  const BEARD = {
    short: (c) => P('M-8,6 C2,14 12,12 21,8 C28,20 20,36 8,36 C-6,34 -14,18 -8,6Z', c),
    long: (c) => P('M-10,4 C2,14 12,10 22,8 C32,30 28,56 14,76 C-4,58 -20,28 -10,4Z', c),
    full: (c) => P('M-18,0 C-6,14 8,8 22,7 C36,22 30,44 18,48 C12,56 2,54 -2,48 C-14,46 -24,20 -18,0Z', c),
    none: () => '',
  };
  // 옆얼굴 하나: FACE 좌표(머리 가운데가 원점)
  const face = (o) => {
    const { hair = 'short', hat = 'none', hatC, beard = 'none', white = false, nose, sleep = false, open = false, mood = 0, old = false, view, behind = '', onHead = '' } = o;
    const hid = hat === 'helm' || hat === 'greek', f = view === 'front';
    let hr = (HAIR[hid ? 'none' : hair] || HAIR.none)();
    if (white && !hid && hair !== 'none') hr = `<g fill="${L}" stroke="${K}" stroke-width="3">${hr.replaceAll(`fill="${K}"`, '').replaceAll(`stroke="${L}"`, `stroke="${K}"`)}</g>`;
    const m = typeof mood === 'string' ? mood : mood < 0 ? 'angry' : 'smile', full = beard === 'long' || beard === 'full';
    // 앞얼굴의 머리카락은 kit.js 것을 쓰고, 땋은 머리·긴 머리만 얼굴 뒤로 보냄
    const h = hid ? lit(P(FACE)) : headDraw({ ...o, mood: sleep ? 'sleep' : m, ...(open ? { mouth: 'oh' } : full && !o.mouth && m === 'smile' ? { mouth: '' } : {}), hair: f && hair !== 'none' ? (['short', 'curly'].includes(hair) ? 'up' : 'plain') : 'none', hairD: null, hairC: white ? 'white' : 'dark', ear: o.ear ?? false, brow: o.brow || (old && m === 'smile' ? 'thick' : undefined), behind: '', onHead: '', onFace: `${f ? '' : hr}${o.onFace || ''}` }, { back: f && ['long', 'braid', 'braids', 'page', 'bun'].includes(hair) ? hr : '' });
    const b = beard === 'none' ? '' : (BEARD[beard] || BEARD.short)(white ? inked(L, 2.8) : `stroke="${L}" stroke-width="2.200"`) + (full ? P('M12,16 q4,3 8,-1', `fill="none" stroke="${white ? K : L}" stroke-width="2.4"`) : '') + (white ? (beard === 'long' ? P('M4,28 C6,40 8,50 13,60 M14,26 C18,36 17,46 16,54', `fill="none" stroke="${K}" stroke-width="2.200"`) : '') : '');
    return `${behind}${h}${b}${(HAT[hat] || HAT.none)(hatC)}${onHead}`;
  };

  // 누울 때: 바닥으로 처지는 머리·두건을 짧게
  const flat = ({ hair, hat = 'none' }) => ({ hair: hat === 'scarf' ? 'short' : ['long', 'braid', 'braids'].includes(hair) ? 'page' : hair, hat: hat === 'scarf' ? 'none' : hat });

  /* ---------- 팔 ---------- */
  // arm 은 손끝 [x,y] 하나만 주면 팔꿈치를 알아서 굽힘. [[어깨],[팔꿈치],[손]] 셋을 주어도 됨
  const bend = (a, sh, len) => {
    if (Array.isArray(a[0])) return a;
    const [dx, dy] = [a[0] - sh[0], a[1] - sh[1]], d = Math.hypot(dx, dy) || 1;
    const h = Math.sqrt(Math.max(0, len * len - d * d)) * 0.62;
    let n = [-dy / d, dx / d];
    if (n[1] < -0.15 || (Math.abs(n[1]) <= 0.15 && n[0] > 0)) n = [-n[0], -n[1]];
    return [sh, [sh[0] + dx / 2 + n[0] * h, sh[1] + dy / 2 + n[1] * h].map((v) => +v.toFixed(1)), a];
  };
  // 맨팔·맨다리: 짙은 테두리 안을 밝게
  const bareLimb = (p, w) => limb(p, w + 2.8) + limb(p, w - 2.8).replaceAll(K, L);
  const reach = (a, sh, len, w, item, s = 1, r = 0, puff = 0, naked = false) => {
    if (!a) return '';
    const p = bend(a, sh, len), [x, y] = p.at(-1);
    return `${item ? G(x, y, item, s, 1, r) : ''}${naked ? bareLimb(p, w - 3) : limb(p, w)}${fist(x, y, w * 0.56, w < 12 ? 2.4 : 3)}${puff ? dot(sh[0], sh[1] + 2, puff) + cut(`M${sh[0] - puff},${sh[1] + 9} q${puff},8 ${puff * 2},-2`, 2.2) : ''}`;
  };

  /* ---------- 어른 ---------- */
  const boot = (x, y = 0) => P(`M${x - 12},${y - 34} H${x + 11} L${x + 10},${y - 11} L${x + 24},${y - 8} q7,8 0,8 H${x - 12}Z`) + cut(`M${x - 12},${y - 33} H${x + 11}`, 2.6);
  const bare = (x, y = 0) => P(`M${x - 8},${y - 34} H${x + 8} L${x + 9},${y - 10} L${x + 22},${y - 7} q5,7 0,6 H${x - 10}Z`, skin(2.8)) + P(`M${x - 9},${y - 12} L${x + 9},${y - 20} M${x - 8},${y - 24} L${x + 8},${y - 30}`, `fill="none" stroke="${K}" stroke-width="2.6"`);
  const foot = { boot, bare, shoe: (x, y = 0) => P(`M${x - 9},${y - 34} H${x + 9} L${x + 9},${y - 10} L${x + 23},${y - 7} q6,7 0,7 H${x - 11}Z`) + cut(`M${x - 10},${y - 10} H${x + 10}`, 2.2) };
  // 바지 다리: 서기·걷기·앉기·무릎 꿇기·바닥 앉기
  const legs = ({ pose, walk, seat, feet }) => {
    const f = foot[feet] || boot, nk = feet === 'bare', W = nk ? 17 : 21, shin = (p, w) => (nk ? bareLimb(p, w - 1) : limb(p, w));
    if (pose === 'sit') { const y = -seat - 14, dn = Math.max(y + 14, -50) === y + 14 ? 0 : y + 64; return limb([[0, y], [36, y + 6]], 26) + shin([[36, y + 6], [28, dn - 16]], W) + f(27, dn) + limb([[0, y], [52, y]], 28) + shin([[53, y + 2], [54, dn - 16]], W) + f(54, dn); }
    if (pose === 'kneel') return limb([[-4, -52], [-14, -12]], 28) + shin([[-14, -11], [-58, -9]], 19) + limb([[4, -52], [42, -54]], 27) + shin([[43, -52], [42, -16]], W) + f(42);
    if (pose === 'floor') return limb([[0, -18], [34, -58]], 25) + shin([[34, -58], [58, -16]], W) + f(60) + limb([[0, -16], [60, -14]], 26) + shin([[60, -12], [92, -10]], W);
    const one = (x, r) => { const d = (nk ? P(`M${x - 10},-108 H${x + 10} L${x + 8},-26 H${x - 8}Z`, skin(2.8)) : P(`M${x - 15},-108 H${x + 14} L${x + W / 2 - 1},-24 H${x - W / 2 - 1}Z`)) + f(x); return walk ? A(d, { o: [x * 0.3, -104], r }) : d; };
    return one(-15, [-20, 17]) + one(15, [17, -20]);
  };
  // 긴 치마·겉옷 자락: kind 별로 자세마다 다른 윤곽
  const skirt = (kind, { pose, walk, seat, feet }) => {
    if (pose === 'sit') { const y = -seat - 30; return P(`M-20,${y - 14} C-34,${y + 10} -36,-34 -34,-10 L-10,-4 L-6,${-seat + 6} L30,${-seat + 10} C34,-30 32,-14 28,-6 L72,-6 C78,-30 78,${y + 10} 62,${y + 2} C46,${y - 6} 34,${y - 4} 22,${y - 14}Z M36,-9 h26 q14,3 10,9 h-36Z`) + cut(`M20,${y + 14} C40,${y + 14} 50,${y + 20} 52,-12 M4,${y + 6} C24,${y + 4} 60,${y + 8} 64,-12`, 2.4); }
    if (pose === 'kneel') return P('M-20,-84 C-40,-52 -62,-20 -66,0 H50 C54,-28 40,-60 22,-84Z') + cut('M-8,-78 C-24,-50 -38,-22 -42,-4 M4,-78 C4,-50 0,-20 -8,-4 M14,-78 C26,-52 28,-24 24,-4', 2.4);
    if (pose === 'floor') return P('M-22,-52 C-46,-34 -50,-8 -42,0 H92 C104,-10 96,-26 76,-30 C52,-36 34,-40 22,-52Z') + cut('M0,-40 C30,-24 60,-20 86,-14 M-14,-34 C-10,-18 20,-8 52,-6', 2.4);
    const D = {
      dress: ['M-18,-140 C-46,-104 -60,-44 -58,-12 C-30,-4 30,-4 56,-12 C54,-52 42,-104 20,-140Z', 'M-7,-134 C-22,-98 -32,-50 -32,-12 M5,-134 C6,-98 6,-50 2,-8 M15,-134 C28,-98 34,-50 34,-12'],
      gown: ['M-17,-140 C-38,-104 -56,-40 -100,-4 C-60,4 30,4 66,-2 C62,-50 44,-104 19,-140Z', 'M-8,-134 C-22,-90 -38,-40 -66,-8 M2,-134 C0,-90 -8,-40 -20,-4 M12,-134 C24,-90 32,-46 34,-4 M-78,-12 C-40,-22 20,-24 60,-18'],
      robe: ['M-28,-124 C-40,-84 -46,-40 -50,-10 L50,-10 C50,-44 44,-88 32,-124Z', 'M10,-122 C14,-84 16,-44 16,-12 M-16,-116 C-26,-80 -30,-44 -30,-14'],
      rag: ['M-22,-136 C-48,-96 -62,-44 -66,-2 L-50,-14 L-40,0 L-24,-14 L-10,0 L6,-14 L20,0 L34,-14 L48,0 L60,-8 C58,-50 46,-98 24,-136Z', 'M-8,-128 C-22,-90 -34,-50 -36,-20 M8,-128 C12,-90 14,-50 10,-20'],
      peplos: ['M-18,-140 C-34,-100 -42,-46 -44,-10 L42,-10 C44,-50 34,-104 20,-140Z', 'M-12,-112 C-24,-78 -30,-44 -30,-14 M-3,-112 C-10,-78 -14,-44 -14,-14 M6,-112 C6,-78 4,-44 3,-14 M15,-112 C22,-78 22,-44 22,-14'],
    }[kind];
    const y0 = kind === 'gown' || kind === 'rag' ? 0 : -1;
    const ft = (x, r) => { const d = P(`M${x - 13},-14 H${x + 11} L${x + 24},-7 q5,7 0,7 H${x - 13}Z`); return walk ? A(d, { o: [0, -110], r }) : d; };
    return (kind === 'gown' ? '' : ft(-18, [-5, 9]) + ft(22, [7, -7])) + G(0, y0, P(D[0]) + cut(D[1], 2.4));
  };
  // 윗몸
  const TOP = {
    slim: () => P('M-13,-192 C-24,-182 -25,-160 -19,-136 L21,-136 C28,-156 28,-182 14,-192Z'),
    man: () => P('M-20,-192 C-36,-176 -38,-130 -30,-104 L30,-104 C38,-130 36,-178 18,-192Z'),
  };
  const DY = { stand: () => 0, sit: (s) => 84 - s, kneel: () => 48, floor: () => 76 };
  // 모든 어른의 바탕. fit: tunic·vest·doublet·armor·coat·chiton(바지·맨다리) / dress·gown·robe·rag·peplos(긴 자락)
  const person = (o = {}) => {
    const { fit = 'tunic', fem = false, arm = [66, -150], arm2, hold, hold2, hs = 1, hr = 0, hs2 = 1, hr2 = 0, hd = 0, lean = 0, walk = false, sit = false, kneel = false, lie = false, seat = 50, cape = false, capeC, apron = false, shawl = false, bust = false, wings = '', head = 1.2, feet } = o;
    const pose = lie ? 'stand' : sit === 'floor' ? 'floor' : sit ? 'sit' : kneel ? 'kneel' : 'stand';
    const long = ['dress', 'gown', 'robe', 'rag', 'peplos'].includes(fit), slim = fem || ['dress', 'gown', 'peplos'].includes(fit);
    const dy = DY[pose](seat), ps = { pose, walk: walk && !lie, seat, feet: feet || (fit === 'chiton' ? 'bare' : 'boot') };
    const w = slim ? 14 : 17, sh = slim ? [8, -178] : [10, -176], sb = slim ? [-8, -178] : [-14, -176];
    const low = long ? skirt(lie && fit !== 'robe' ? 'peplos' : fit, ps) : legs(ps);
    // 짧은 옷의 허리 아래 자락
    const flap = long || bust ? '' : pose !== 'stand' ? P('M-31,-108 C-40,-92 -38,-80 -30,-76 L34,-76 C42,-84 40,-98 31,-108Z')
      : { tunic: P('M-30,-110 C-42,-86 -46,-70 -46,-58 L46,-58 C46,-74 42,-92 31,-110Z') + cut('M-12,-98 C-18,-82 -20,-72 -20,-62 M10,-98 C16,-82 18,-72 18,-62', 2.4), vest: P('M-31,-108 L-32,-88 H32 L31,-108Z'), doublet: P('M-30,-110 C-52,-100 -48,-66 -30,-64 L-2,-66 L30,-64 C48,-68 52,-100 31,-110Z') + cut('M-28,-100 C-36,-90 -34,-76 -28,-68 M-10,-102 V-68 M10,-102 V-68 M28,-100 C36,-90 34,-76 28,-68', 2.6), armor: P('M-31,-110 L-44,-70 L-6,-76 L0,-70 L6,-76 L44,-70 L31,-110Z') + cut('M-37,-92 C-12,-86 12,-86 37,-92 M-41,-80 C-12,-76 12,-76 41,-80', 2.4), coat: P('M-31,-112 C-46,-84 -52,-56 -52,-38 L-4,-38 L4,-100 L12,-38 L52,-38 C52,-60 46,-88 31,-112Z'), chiton: P('M-30,-110 C-42,-88 -46,-66 -46,-52 L46,-52 C46,-70 42,-92 31,-110Z') + cut('M-24,-98 C-32,-82 -34,-66 -34,-56 M-10,-98 C-14,-82 -16,-66 -16,-56 M4,-98 V-56 M18,-98 C22,-82 24,-66 24,-56', 2.4) }[fit] || '';
    const mid = {
      tunic: cut('M-33,-109 H33', 3.4) + cut('M4,-190 L2,-166', 2.4), vest: cut('M6,-190 C2,-160 4,-130 6,-108 M-10,-190 C-18,-160 -16,-130 -14,-108 M-32,-106 H32', 2.6),
      doublet: cut('M4,-188 V-110 M-32,-108 H32', 2.6) + [-176, -158, -140, -124].map((y) => dot(10, y, 2.8, L)).join(''),
      armor: cut('M-32,-108 H33 M-32,-120 C-12,-114 12,-114 33,-120 M6,-188 C12,-164 12,-140 8,-118 M-28,-150 C-20,-142 -8,-140 4,-144', 2.8), coat: cut('M4,-190 V-112 M-33,-110 H33', 3) + dot(2, -110, 4.5, L),
      chiton: cut('M-32,-109 H33', 3) + cut('M14,-188 C2,-166 -14,-144 -30,-132 M20,-172 C8,-150 -8,-128 -22,-114', 2.4),
      dress: cut('M-20,-138 H22', 3) + cut('M10,-190 C4,-178 -4,-178 -8,-190', 2.4), gown: cut('M-20,-138 C-6,-132 8,-132 22,-138', 2.8) + cut('M-10,-190 C-6,-168 -2,-150 2,-136 M14,-190 C10,-168 6,-150 2,-136', 2.4),
      robe: (bust ? '' : cut('M-29,-122 H32', 3.4)) + cut('M12,-190 C4,-168 -2,-146 -6,-124', 2.6), rag: cut('M-22,-137 H23', 3.4), peplos: bust ? '' : P('M-20,-138 C-26,-126 -30,-118 -30,-112 L-16,-116 L0,-110 L14,-116 L30,-110 C28,-122 26,-130 21,-138Z') + cut('M-20,-138 H22 M-30,-111 L-16,-115 L0,-109 L14,-115 L30,-109', 2.6) + cut('M-10,-190 C-6,-178 8,-178 13,-190', 2.4),
    }[fit] || '';
    const capeS = cape && !bust && !lie ? (() => { const d = pose === 'stand' ? (cape === 'short' ? 'M10,-192 C-20,-198 -40,-170 -52,-120 C-56,-104 -62,-94 -66,-86 L-20,-84 L0,-150Z' : 'M12,-192 C-26,-200 -44,-168 -58,-100 C-66,-56 -78,-20 -96,-2 L-30,2 L-4,-120Z') : `M12,-192 C-26,-200 -44,-168 -54,-110 C-58,-${96 - 0} -64,${-dy - 20} -76,${-dy - 2} L-24,${-dy - 2} L-8,-120Z`; return P(d, `fill="${capeC || K}"`) + (cape === 'fur' ? cut(pose === 'stand' ? 'M-88,-12 C-70,-6 -50,-4 -34,-6' : `M-68,${-dy - 11} L-30,${-dy - 11}`, 7) : ''); })() : '';
    const clasp = cape ? cut('M-22,-182 C-10,-170 12,-172 20,-184', cape === 'fur' ? 7 : 3) : '';
    const apr = apron && !bust ? (pose === 'stand' ? P('M-4,-136 C-10,-96 -14,-60 -12,-30 L42,-30 C42,-66 32,-106 21,-136Z', `fill="${L}" stroke="${K}" stroke-width="3"`) + P('M6,-122 C4,-96 4,-66 6,-42 M17,-122 C24,-96 28,-66 29,-42', `fill="none" stroke="${K}" stroke-width="2.400"`) : cut('M-20,-138 H22', 4)) : '';
    const shw = shawl ? P('M-6,-200 C-34,-190 -44,-160 -46,-134 C-44,-124 -36,-126 -34,-132 C-32,-122 -24,-122 -20,-130 C-18,-120 -8,-120 -4,-128 C0,-118 10,-120 12,-128 C16,-120 26,-122 28,-132 C32,-160 28,-188 14,-198Z') + cut('M-45,-142 C-24,-136 6,-134 30,-140 M14,-194 C4,-182 0,-164 0,-140 M-10,-190 C-22,-178 -28,-162 -30,-144', 2.6) : '';
    const armS = reach(arm, sh, slim ? 80 : 88, w, hold, hs, hr, fit === 'gown' ? 12 : fit === 'doublet' ? 14 : 0, fit === 'chiton' || fit === 'peplos'), under = o.beard === 'long' || (o.white && o.beard === 'full');
    const up = `${capeS}${wings}${lit(P('M-8,-206 h18 v18 h-18Z'))}${reach(arm2, sb, slim ? 80 : 88, w, hold2, hs2, hr2, fit === 'gown' ? 12 : 0, fit === 'chiton' || fit === 'peplos')}${TOP[slim ? 'slim' : 'man']()}${flap}${mid}${apr}${clasp}${fit === 'armor' ? dot(-22, -180, 14) + dot(20, -180, 14) + cut('M-34,-174 q12,8 24,0 M8,-174 q12,8 24,0', 2.4) : ''}${shw}${under ? armS : ''}
<g transform="translate(2,-222) scale(${head}) rotate(${hd - lean * 0.5})">${face(lie ? { ...o, ...flat(o) } : o)}</g>${under ? '' : armS}`;
    if (bust) return `<g fill="${K}" transform="translate(0,${slim ? 138 : 106})">${up}</g>`;
    const all = `<g fill="${K}">${low}<g transform="translate(0,${dy}) rotate(${lean},0,-100)">${up}</g></g>`;
    return lie ? `<g transform="translate(122,${long ? -50 : -47}) rotate(-90)">${all}</g>` : all;
  };

  /* ---------- 아이 ---------- */
  const kid = (o = {}) => {
    const { girl: f = false, arm = o.lie ? [17, -34] : [34, -44], arm2, hold, hold2, hs = 1, hr = 0, hs2 = 1, hr2 = 0, hd = 0, lean = 0, walk = false, sit = false, kneel = false, lie = false, seat = 26, hood = false, hoodC, apron = false, feet } = o;
    const pose = lie ? 'stand' : sit === 'floor' ? 'floor' : sit ? 'sit' : kneel ? 'kneel' : 'stand', dy = { stand: 0, sit: 36 - seat, kneel: 20, floor: 27 }[pose];
    const shoe = (x, y = 0) => P(`M${x - 8},${y - 10} H${x + 7} L${x + 14},${y - 5} q5,5 0,5 H${x - 8}Z`) + (feet === 'bare' ? '' : cut(`M${x - 7},${y - 11} H${x + 7}`, 2));
    let low;
    if (f) {
      low = pose === 'sit' ? (() => { const y = -seat - 16; return P(`M-14,${y - 4} C-28,${y + 12} -28,-10 -24,-4 L-6,-4 L-4,${-seat + 4} L20,${-seat + 6} L38,${-seat + 16} C48,${y + 14} 40,${y + 4} 14,${y - 4}Z`) + limb([[32, -seat + 8], [32, -seat + 20]], 11) + shoe(32, -seat + 26); })()
        : pose === 'kneel' ? P('M-13,-30 C-34,-18 -44,-4 -42,0 H28 C30,-10 24,-22 13,-30Z') + cut('M-4,-24 C-16,-14 -22,-8 -24,-3 M5,-24 C8,-14 8,-8 6,-3', 2.2)
          : pose === 'floor' ? P('M-14,-20 C-32,-10 -32,0 -26,0 H40 C44,-10 30,-18 13,-20Z') + limb([[34, -7], [50, -6]], 11) + P('M48,0 v-18 q10,-2 10,6 v12Z')
            : (walk && !lie ? A(P('M-14,-14 h11 v8 h-11Z') + shoe(-8), { o: [0, -40], r: [-12, 14] }) + A(P('M6,-14 h11 v8 h-11Z') + shoe(11), { o: [0, -40], r: [12, -14] }) : shoe(-9) + shoe(12)) + P('M-13,-48 C-30,-30 -37,-16 -34,-9 C-16,-5 18,-5 34,-9 C36,-18 28,-32 13,-48Z') + cut('M-5,-42 C-14,-28 -17,-18 -17,-10 M5,-42 C10,-28 14,-18 15,-10', 2.2);
    } else {
      const lg = (x, r) => { const d = P(`M${x - 9},-36 H${x + 8} L${x + 6},-8 H${x - 7}Z`) + shoe(x); return walk && !lie ? A(d, { o: [0, -38], r }) : d; };
      low = pose === 'sit' ? (() => { const y = -seat - 8; return limb([[-2, y], [26, y + 1]], 16) + limb([[27, y + 2], [27, y + 24]], 12) + shoe(28, y + 34); })()
        : pose === 'kneel' ? limb([[-2, -22], [-8, -7]], 15) + limb([[-8, -6], [-28, -5]], 11) + limb([[2, -22], [21, -23]], 14) + limb([[21, -22], [20, -8]], 11) + shoe(21)
          : pose === 'floor' ? limb([[0, -8], [18, -26]], 13) + limb([[18, -26], [30, -8]], 11) + shoe(32) + limb([[0, -7], [42, -6]], 13) + P('M42,0 v-18 q10,-2 10,6 v12Z')
            : lg(-9, [-20, 18]) + lg(10, [18, -20]);
    }
    const body = f ? P('M-6,-72 C-18,-64 -18,-52 -14,-44 L15,-44 C19,-54 16,-66 8,-72Z') + cut('M-15,-45 H16', 2.6) + (apron && pose === 'stand' ? P('M-2,-43 C-6,-32 -7,-24 -6,-16 L25,-16 C24,-26 20,-36 14,-43Z', inked(L, 2.4)) : '')
      : P(pose === 'stand' ? 'M-12,-72 C-22,-60 -24,-42 -27,-26 L27,-26 C24,-44 20,-64 10,-72Z' : 'M-12,-72 C-22,-60 -22,-42 -20,-28 L20,-28 C22,-44 20,-64 10,-72Z') + cut('M-22,-43 H22', 2.8) + cut('M3,-70 L1,-56', 2.2);
    const cp = hood ? P(`M8,-76 C-16,-80 -28,-62 -36,-34 C-40,-22 -44,-16 -46,-12 L-14,-14 L4,-46 L18,-52Z`, `fill="${hoodC || RED}"`) + cut('M-2,-72 C-10,-56 -18,-34 -24,-16', 2) : '';
    const up = `${reach(arm2, [-6, -62], 38, 10.5, hold2, hs2, hr2)}${lit(P('M-5,-78 h11 v10 h-11Z'), 2.4)}${body}${cp}<g transform="translate(0,-90) rotate(${hd - lean * 0.5})">${face({ hair: f ? 'braids' : 'short', blush: true, ...o, ...(lie ? flat({ hair: f ? 'braids' : 'short', ...o }) : {}), ...(hood ? { hat: 'hood', hatC: hoodC || RED, hair: 'none' } : {}) })}</g>${reach(arm, [4, -62], 38, 10.5, hold, hs, hr)}`;
    const all = `<g fill="${K}">${low}<g transform="translate(0,${dy}) rotate(${lean},0,-42)">${up}</g></g>`;
    return lie ? `<g transform="translate(58,-28) rotate(-90)">${all}</g>` : all;
  };

  /* ---------- 손에 드는 것(잡는 곳이 원점) ---------- */
  const sword = ({ len = 100 } = {}) => g(P(`M-6,-14 L-5,${-len} L0,${-len - 16} L5,${-len} L6,-14Z M-22,-18 H22 V-9 H-22Z M-4,-10 H4 V14 H-4Z`) + dot(0, 18, 7) + cut(`M0,-24 V${-len + 6}`, 2.4));
  const spear = ({ up = 130, down = 150 } = {}) => g(limb([[0, down], [0, -up]], 7) + P(`M-13,${-up} C-12,${-up - 18} -4,${-up - 32} 0,${-up - 46} C4,${-up - 32} 12,${-up - 18} 13,${-up}Z`) + cut(`M-9,${-up + 4} H9`, 3));
  const shield = ({ round = false } = {}) => g(round ? `<circle r="46" fill="${K}" stroke="${L}" stroke-width="4"/>` + `<circle r="33" fill="none" stroke="${L}" stroke-width="3"/>` + P('M0,-24 L6,-7 L24,-7 L10,4 L15,21 L0,11 L-15,21 L-10,4 L-24,-7 L-6,-7Z', `fill="${L}"`) : P('M-36,-46 C-16,-40 16,-40 36,-46 C40,0 24,36 0,54 C-24,36 -40,0 -36,-46Z', `stroke="${L}" stroke-width="4"`) + cut('M0,-32 V34 M-22,-10 H22', 8));
  const bow = ({ arrow = true, pull = 0 } = {}) => g(P('M-14,-86 C-20,-80 -10,-74 -4,-66 C22,-40 22,40 -4,66 C-10,74 -20,80 -14,86', `fill="none" stroke="${K}" stroke-width="8"`) + P(`M-12,-82 L${-14 - pull},0 L-12,82`, `fill="none" stroke="${K}" stroke-width="3"`) + (arrow ? limb([[-18 - pull, 0], [58 - pull * 0.5, 0]], 4.5) + P(`M${54 - pull * 0.5},-9 L${78 - pull * 0.5},0 L${54 - pull * 0.5},9Z M${-32 - pull},-9 L${-14 - pull},0 L${-32 - pull},9 L${-26 - pull},0Z`) : ''));
  const axe = ({ gold = false } = {}) => g(limb([[-2, 60], [0, -56]], 9) + P('M-10,-68 L8,-66 C20,-74 32,-82 38,-84 C48,-62 48,-40 38,-18 C32,-24 20,-32 8,-36 L-10,-34Z', gold ? inked('#fff', 4) : '') + (gold ? '' : cut('M34,-74 C42,-58 42,-42 34,-28', 2.6)));
  const staff = ({ len = 158, knob = true } = {}) => g(limb([[0, len], [0, -40]], 8) + (knob ? dot(0, -46, 10) : ''));
  const cane = ({ len = 126 } = {}) => g(P(`M0,${len} V-6 C0,-24 -26,-24 -26,-4`, `fill="none" stroke="${K}" stroke-width="8"`));
  const crook = ({ len = 158 } = {}) => g(P(`M0,${len} V-72 C0,-112 48,-112 46,-80 C44,-64 26,-64 26,-78`, `fill="none" stroke="${K}" stroke-width="8"`));
  const trident = ({ up = 100, down = 160 } = {}) => g(limb([[0, down], [0, -up - 28]], 7) + P(`M-24,${-up - 30} C-24,${-up + 6} 24,${-up + 6} 24,${-up - 30}`, `fill="none" stroke="${K}" stroke-width="7"`) + [-24, 0, 24].map((x) => P(`M${x - 9},${-up - 28} L${x},${-up - 50} L${x + 9},${-up - 28}Z`)).join(''));
  const bolt = () => g(P('M-6,12 L-6,-28 L-28,-24 L4,-104 L6,-56 L28,-62Z', inked(RED, 3)));
  const wand = ({ red = true } = {}) => g(limb([[-4, 10], [16, -44]], 5.5) + P('M22,-88 L28,-70 L46,-70 L32,-59 L37,-41 L22,-52 L7,-41 L12,-59 L-2,-70 L16,-70Z', `fill="${red ? RED : K}"`));
  const broom = () => g(limb([[0, 74], [0, -90]], 7) + P('M-9,72 H9 L26,138 L14,130 L6,142 L-4,132 L-14,142 L-26,136Z') + cut('M-11,82 H12 M-8,96 L-14,126 M0,96 V126 M8,96 L14,124', 2.8));
  const flute = () => g(P('M-30,-5 H46 L54,-9 V9 L46,5 H-30Z') + [-10, 4, 18, 32].map((x) => dot(x, 0, 2.6, L)).join(''));
  const torch = () => g(P('M-5,42 L-10,-20 H10 L5,42Z') + cut('M-10,-12 H10', 3) + A(P('M0,-74 C16,-54 20,-40 12,-22 H-12 C-20,-38 -8,-48 0,-74Z', `fill="${RED}"`), { o: [0, -22], r: [-6, 7] }));
  const lantern = ({ stand = false, lit = true } = {}) => g(G(0, stand ? -86 : 0, P('M-12,20 C-14,-4 14,-4 12,20', `fill="none" stroke="${K}" stroke-width="4"`) + P('M-22,30 L-10,16 H10 L22,30Z M-20,30 H20 V80 H-20Z M-25,78 H25 V87 H-25Z') + P('M-13,36 H13 V73 H-13Z', `fill="${lit ? L : '#b98645'}"`) + (lit ? P('M0,42 C8,54 9,60 6,68 H-6 C-9,60 -6,54 0,42Z', `fill="${RED}"`) : '')));
  const wBasket = ({ stand = true, full = 'cloth' } = {}) => g(G(0, stand ? -74 : 0, P('M-34,42 C-36,-14 36,-14 34,42', `fill="none" stroke="${K}" stroke-width="6"`)
    + ({ apple: [-20, 0, 20].map((x, i) => dot(x, i === 1 ? 27 : 32, 11.5, i === 1 ? RED : K)).join(''), bread: P('M-32,40 L4,8 q14,-4 12,12 L-2,42Z M0,40 C0,20 32,18 32,40Z') + cut('M-12,24 l8,8 M-2,16 l8,8', 2.6), flower: [[-22, 26], [-6, 16], [12, 20], [26, 30]].map(([x, y], i) => limb([[x * 0.6, 44], [x, y]], 4) + dot(x, y, 9.5, i % 2 ? K : RED) + dot(x, y, 3, L)).join(''), cloth: P('M-32,42 C-24,16 24,16 34,42 L20,60 L6,44 L-10,62Z', inked(L, 3)) }[full] || '')
    + (full === 'cloth' ? P('M-42,40 H42 L32,74 H-32Z') + P('M-26,38 H30 L18,58 L4,42 L-10,58Z', `fill="${L}"`) : P('M-42,40 H42 L32,74 H-32Z')) + cut(full === 'cloth' ? 'M-34,64 H34' : 'M-38,52 H38 M-35,63 H35', 2.6)));
  const keyBig = () => g(`<circle cy="-56" r="15" fill="none" stroke="${K}" stroke-width="8"/>` + P('M-5,-42 H5 V34 H-5Z M3,4 H26 V15 H3Z M3,22 H26 V34 H3Z'));
  const coinBag = ({ spill = true } = {}) => g(P('M-34,0 C-52,-26 -34,-54 -12,-62 L-24,-82 C-10,-76 10,-76 24,-82 L12,-62 C34,-54 52,-26 34,0Z') + cut('M-15,-63 C-4,-59 4,-59 15,-63', 4) + `<circle cy="-29" r="13" fill="none" stroke="${L}" stroke-width="3"/>` + cut('M0,-36 V-22', 3) + (spill ? [[52, -7], [70, -7], [60, -19]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="7" fill="${K}"/>` + cut(`M${x - 5},${y} h10`, 2.4)).join('') : ''));

  /* ---------- 놓는 소품(바닥이 원점) ---------- */
  const apple = ({ red = true, bite = false } = {}) => g(P('M0,-34 C10,-42 26,-36 26,-20 C26,-6 14,2 6,0 C2,-2 -2,-2 -6,0 C-14,2 -26,-6 -26,-20 C-26,-36 -10,-42 0,-34Z', `fill="${red ? RED : K}"`) + limb([[0, -34], [4, -48]], 5) + P('M5,-42 C10,-54 24,-54 30,-50 C24,-40 14,-38 5,-42Z') + cut('M-17,-26 C-18,-18 -16,-14 -13,-10', 3) + (bite ? dot(26, -24, 9, L) + dot(25, -13, 8, L) : ''));
  const bread = ({ long = false } = {}) => g(long ? P('M-58,-4 C-70,-24 -50,-30 -30,-30 H34 C56,-30 68,-20 58,-4 C40,2 -40,2 -58,-4Z') + cut('M-36,-24 l12,14 M-12,-25 l12,14 M12,-25 l12,14 M34,-24 l10,12', 3) : P('M-44,-2 C-58,-40 -30,-50 0,-50 C30,-50 58,-40 44,-2 C20,3 -20,3 -44,-2Z') + cut('M-20,-40 L-8,-18 M0,-42 L12,-20 M20,-40 L30,-22', 3.4));
  const candle = ({ lit = true } = {}) => g(P('M-9,-12 H9 V-62 H-9Z M-28,-14 H28 C26,-4 16,0 10,0 H-10 C-16,0 -26,-4 -28,-14Z') + `<circle cx="34" cy="-9" r="8" fill="none" stroke="${K}" stroke-width="5"/>` + cut('M-20,-13 H20 M-3,-60 C-4,-50 -3,-46 -3,-40', 2.4) + (lit ? dot(0, -82, 26, '#fff3c8').replace('/>', ' opacity=".5"/>') + A(P('M0,-104 C10,-88 11,-78 6,-68 H-6 C-11,-78 -7,-88 0,-104Z', `fill="${RED}"`), { o: [0, -68], r: [-5, 6] }) : ''));
  const book = ({ open = false } = {}) => g(open ? P('M0,-44 C-20,-60 -50,-58 -72,-50 V-4 C-48,-10 -18,-10 0,0 C18,-10 48,-10 72,-4 V-50 C50,-58 20,-60 0,-44Z') + P('M-4,-40 C-20,-52 -44,-51 -64,-44 V-14 C-44,-19 -20,-18 -4,-10Z M4,-40 C20,-52 44,-51 64,-44 V-14 C44,-19 20,-18 4,-10Z', `fill="${L}"`) + P('M-54,-36 C-40,-40 -26,-38 -14,-32 M-54,-25 C-40,-29 -26,-27 -14,-21 M54,-36 C40,-40 26,-38 14,-32 M54,-25 C40,-29 26,-27 14,-21', `fill="none" stroke="${K}" stroke-width="3"`) : P('M-34,-88 H34 V0 H-34Z') + cut('M-24,-84 V-4', 3) + cut('M-12,-70 H24 V-52 H-12Z', 3) + dot(6, -26, 7, L));
  const letter = ({ seal = true } = {}) => g(P('M-44,-58 H44 V0 H-44Z', inked(L, 5)) + P('M-42,-56 L0,-24 L42,-56 M-42,-2 L-14,-30 M42,-2 L14,-30', `fill="none" stroke="${K}" stroke-width="3.500"`) + (seal ? dot(0, -24, 9, RED) : ''));
  const scroll = () => g(P('M-30,-86 H30 V-8 H-30Z', inked(L, 4)) + P('M-40,-96 H40 V-82 H-40Z M-40,-14 H40 V0 H-40Z') + P('M-18,-68 H18 M-18,-54 H18 M-18,-40 H8', `stroke="${K}" stroke-width="4"`) + dot(16, -26, 7, RED));
  const chest = ({ open = false, gold = open } = {}) => g((open ? P('M-60,-46 L-76,-88 C-64,-112 44,-116 60,-92 L60,-46Z') + P('M-54,-48 L-64,-84 C-54,-98 40,-102 51,-86 V-48Z', `fill="${L}"`) : P('M-62,-46 C-62,-88 62,-88 62,-46Z') + cut('M-38,-74 V-48 M38,-74 V-48', 3))
    + (gold ? [[-38, -50], [-22, -56], [-6, -61], [10, -58], [26, -54], [40, -49], [2, -50]].map(([x, y], i) => dot(x, y, 10, i === 2 || i === 5 ? RED : K) + cut(`M${x - 3},${y - 3} h6`, 2.6)).join('') : '') + P('M-62,-46 H62 V0 H-62Z') + cut('M-62,-44 H62 M-38,-42 V-2 M38,-42 V-2', 3) + P('M-9,-46 H9 V-24 H-9Z', `fill="${L}"`) + dot(0, -36, 3.5));
  const pot = ({ legs: lg = true, food = false } = {}) => g((lg ? limb([[-28, -12], [-36, 0]], 8) + limb([[28, -12], [36, 0]], 8) : '') + P('M-46,-66 C-58,-20 -30,-4 0,-4 C30,-4 58,-20 46,-66Z M-54,-74 H54 V-62 H-54Z') + P('M-52,-62 C-68,-60 -66,-40 -52,-42 M52,-62 C68,-60 66,-40 52,-42', `fill="none" stroke="${K}" stroke-width="6"`) + cut('M-44,-58 H44', 2.8) + cut('M-34,-46 C-36,-32 -28,-22 -20,-18', 3) + (food ? P('M-44,-74 C-40,-94 -20,-88 -14,-92 C-4,-104 14,-100 18,-90 C32,-94 44,-86 44,-74Z') + dot(-20, -82, 4, L) + dot(16, -84, 4, L) : ''));
  const shoe = ({ glass = false } = {}) => g(P('M-46,-44 C-34,-40 -28,-24 -8,-22 C12,-20 36,-24 50,-12 C56,-4 50,0 42,0 H10 C-8,0 -20,-10 -32,-18 L-34,0 H-42 C-44,-16 -50,-30 -46,-44Z', glass ? inked(L, 5) : `fill="${RED}"`) + (glass ? P('M-26,-20 C-10,-10 10,-10 30,-10', `fill="none" stroke="${K}" stroke-width="2.600"`) + P('M52,-52 l3,9 l9,3 l-9,3 l-3,9 l-3,-9 l-9,-3 l9,-3Z') : cut('M-20,-16 C-4,-8 14,-10 34,-12', 2.8)));
  const bootBig = () => g(P('M-24,-96 H16 L14,-40 C18,-26 44,-26 48,-12 C50,-4 48,0 44,0 H-22 C-18,-40 -20,-60 -24,-96Z M-30,-104 H22 V-84 H-30Z') + cut('M-28,-83 H20 M-20,-8 H46', 3));
  const crownBig = ({ red = false } = {}) => g(P('M-40,0 L-50,-54 L-24,-32 L0,-66 L24,-32 L50,-54 L40,0Z', red ? `fill="${RED}"` : '') + dot(-50, -56, 7) + dot(0, -69, 8) + dot(50, -56, 7) + cut('M-38,-13 H38', 4) + dot(0, -30, 5, L) + dot(-22, -24, 4, L) + dot(22, -24, 4, L));
  const rose = ({ stem = true } = {}) => g((stem ? P('M2,0 C-4,-24 6,-44 0,-68', `fill="none" stroke="${K}" stroke-width="6"`) + P('M0,-24 C-10,-42 -26,-42 -36,-38 C-30,-24 -14,-18 0,-24Z M3,-40 C12,-56 26,-58 36,-54 C32,-42 18,-34 3,-40Z') : '') + P('M0,-62 C-24,-62 -30,-84 -24,-98 C-16,-94 -14,-98 -8,-106 C0,-100 8,-100 12,-106 C16,-98 20,-96 26,-98 C30,-82 22,-62 0,-62Z', `fill="${RED}"`) + cut('M-14,-88 C-8,-76 10,-76 14,-90 M-5,-96 C-3,-88 6,-88 8,-96', 2.8));
  const harp = () => g(P('M-34,0 H28 V-12 H-34Z M-34,-8 C-52,-60 -46,-110 -30,-140 C-22,-152 -8,-146 -4,-136 C8,-116 26,-128 40,-138 L46,-126 C26,-108 0,-104 -14,-122 C-34,-90 -34,-50 -20,-8Z M40,-140 L48,-126 L18,-8 L4,-10Z') + dot(-24, -146, 12) + P('M-20,-104 L-18,-14 M-8,-110 L-8,-14 M4,-110 L2,-14 M16,-114 L10,-14', `stroke="${K}" stroke-width="3" fill="none"`));
  const lyre = () => g(P('M-26,-8 C-60,-40 -20,-60 -36,-96 C-30,-104 -22,-100 -20,-92 C-10,-60 -34,-44 -14,-26 H14 C34,-44 10,-60 20,-92 C22,-100 30,-104 36,-96 C20,-60 60,-40 26,-8 C14,2 -14,2 -26,-8Z M-34,-84 H34 V-75 H-34Z') + P('M-9,-78 V-20 M0,-78 V-20 M9,-78 V-20', `stroke="${K}" stroke-width="3"`));
  const spinWheel = () => { const wh = `<circle r="50" fill="none" stroke="${K}" stroke-width="9"/>` + dot(0, 0, 8) + Array.from({ length: 4 }, (_, i) => `<path d="M-48,0 H48" transform="rotate(${i * 45})" stroke="${K}" stroke-width="4.500"/>`).join(''); return g(G(38, -92, A(wh, { r: [0, 22] })) + P('M-84,-44 L78,-30 V-18 L-84,-32Z') + limb([[-70, -36], [-82, 0]], 8) + limb([[62, -24], [80, 0]], 8) + limb([[34, -26], [28, 0]], 8) + limb([[38, -92], [30, -28]], 9) + limb([[-62, -40], [-62, -118]], 7) + P('M-62,-162 C-44,-146 -44,-120 -54,-108 H-70 C-80,-120 -80,-146 -62,-162Z') + cut('M-74,-130 L-50,-138 M-74,-118 L-50,-126', 2.8) + P('M-54,-112 C-30,-130 0,-140 24,-140', `fill="none" stroke="${K}" stroke-width="2.600"`)); };
  const beanstalk = ({ h = 560, op = 1 } = {}) => { let s = '', a = 'M-6,4', b = 'M8,4'; const n = Math.max(2, Math.round(h / 70)), d = h / n; for (let i = 0; i < n; i++) { const y = -i * d, q = i % 2 ? -1 : 1; a += ` C${-22 * q},${y - d * 0.35} ${-22 * q},${y - d * 0.65} ${-2 * q},${(y - d).toFixed(1)}`; b += ` C${22 * q},${y - d * 0.35} ${22 * q},${y - d * 0.65} ${2 * q},${(y - d).toFixed(1)}`; const ly = y - d * 0.55, lx = 12 * q; s += G(lx, ly, A(P('M0,2 C14,-34 44,-44 78,-32 C74,-4 40,18 0,2Z') + cut('M10,-4 C28,-14 46,-22 64,-24', 2.6), { o: [0, 0], r: [-5, 5] }), 1, q) + (i % 2 ? G(-lx, ly - 8, P('M0,0 C18,-4 34,-14 32,-26 C30,-36 16,-34 18,-24', `fill="none" stroke="${K}" stroke-width="4"`), 1, -q) : ''); } return `<g opacity="${op}">${g(P(a, `fill="none" stroke="${K}" stroke-width="13"`) + P(b, `fill="none" stroke="${K}" stroke-width="11"`) + s + P(`M0,${-h + 4} C-6,${-h - 26} 10,${-h - 44} 26,${-h - 38} C36,${-h - 30} 22,${-h - 20} 18,${-h - 28}`, `fill="none" stroke="${K}" stroke-width="7"`))}</g>`; };

  /* ---------- 가구 ---------- */
  const table = ({ w = 220, cloth = false, on = '' } = {}) => g(G(0, -92, on) + P(`M${-w / 2},-92 H${w / 2} V-80 H${-w / 2}Z`) + P(`M${-w / 2 + 14},-82 h16 L${-w / 2 + 26},0 h-12Z M${w / 2 - 14},-82 h-16 L${w / 2 - 26},0 h12Z`) + (cloth ? P(`M${-w / 2 - 4},-90 H${w / 2 + 4} V-54 ${Array.from({ length: 6 }, (_, i) => `L${(w / 2 + 4 - ((w + 8) * (i + 0.5)) / 6).toFixed(0)},-44 L${(w / 2 + 4 - ((w + 8) * (i + 1)) / 6).toFixed(0)},-54`).join(' ')}Z`, inked(L, 4)) : cut(`M${-w / 2 + 4},-79 H${w / 2 - 4}`, 2.4)));
  const chair = () => g(P('M-34,-56 H34 V-44 H-34Z M-36,-134 q8,-6 15,0 L-22,0 h-12Z M22,-46 h11 V0 h-11Z') + cut('M-32,-100 h8 M-32,-80 h8', 3) + P('M-30,-22 H28 v7 H-30Z'));
  const stool = () => g(P('M-32,-50 H32 V-39 H-32Z') + limb([[-22, -40], [-30, 0]], 9) + limb([[22, -40], [30, 0]], 9) + limb([[0, -40], [0, -4]], 8));
  const throne = () => g(P('M-54,0 V-190 L-44,-226 L-30,-204 L-14,-222 V-60 H52 V0Z M-14,-104 H50 V-92 H-14Z M40,-96 h10 v40 h-10Z') + dot(-44, -232, 8) + cut('M-40,-184 V-70 M-28,-184 V-70 M-44,-12 H42 M-8,-56 H46', 3) + P('M-10,-72 H48 V-60 H-10Z', `fill="${RED}"`));
  const bed = ({ canopy = false, who = '', dx = -8 } = {}) => g((canopy ? P('M-170,-250 H170 V-232 H-170Z M-166,-240 h12 V0 h-12Z M154,-240 h12 V0 h-12Z M-176,-262 H176 V-248 H-176Z') + P('M-154,-234 C-116,-180 -150,-120 -154,-70Z M154,-234 C116,-180 150,-120 154,-70Z') + cut('M-150,-226 C-132,-180 -146,-130 -152,-96 M150,-226 C132,-180 146,-130 152,-96', 2.6) : '')
    + P('M-160,-122 C-154,-140 -138,-140 -132,-122 V0 H-160Z M136,-84 C142,-96 154,-96 160,-84 V0 H136Z') + P('M-140,-60 H144 V-24 H-140Z') + P('M-128,-56 C-136,-84 -120,-92 -96,-88 C-70,-92 -56,-82 -62,-58Z', inked(L, 4)) + (who ? G(dx, -56, who, 0.88) : '')
    + P(who ? 'M-26,-58 C-34,-116 -4,-132 30,-128 C58,-126 74,-152 98,-150 C118,-148 126,-112 142,-90 V-22 H-32 C-38,-34 -34,-46 -26,-58Z' : 'M-40,-58 C-44,-76 -20,-78 10,-78 C70,-78 130,-80 142,-72 V-22 H-44 C-48,-36 -46,-46 -40,-58Z') + cut(who ? 'M-26,-58 C-34,-116 -4,-132 30,-128 M8,-116 C14,-86 8,-50 10,-26 M52,-114 C60,-86 54,-50 56,-26 M98,-136 C108,-90 100,-50 102,-26 M-28,-74 C30,-84 90,-80 140,-70' : 'M-40,-60 C-36,-50 -40,-36 -44,-24 M4,-72 V-26 M50,-72 V-26 M96,-72 V-26 M-42,-48 H140', 2.8));
  const cradle = ({ baby = true } = {}) => A(g(P('M-60,-14 C-40,8 40,8 60,-14', `fill="none" stroke="${K}" stroke-width="9"`) + (baby ? `<g transform="translate(-26,-62) rotate(-70) scale(.72)">${headDraw({ mood: 'sleep', hair: 'none', blush: true, ear: false })}</g>` : '') + P('M-60,-58 H56 L46,-10 H-50Z M-62,-60 C-74,-104 -38,-112 -24,-98 L-44,-56Z') + cut('M-54,-46 H50 M-40,-90 L-52,-62', 3)), { r: [-4, 4] });
  const wardrobe = ({ open = false } = {}) => g(P('M-72,-232 C-40,-256 40,-256 72,-232 V-10 H-72Z M-80,-236 H80 V-222 H-80Z M-66,-12 h16 V0 h-16Z M50,-12 h16 V0 h-16Z') + (open ? P('M-54,-210 H54 V-24 H-54Z', `fill="${L}"`) + P('M-50,-200 H50 V-194 H-50Z M-36,-196 L-50,-176 L-46,-90 H-20 L-18,-176Z M4,-196 L-8,-176 L-14,-76 H22 L16,-176Z M34,-196 L24,-180 V-110 H48 V-180Z') + P('M-54,-212 L-104,-222 V-14 L-54,-22Z M54,-212 L104,-222 V-14 L54,-22Z') + cut('M-62,-196 L-94,-202 V-36 L-62,-40Z M62,-196 L94,-202 V-36 L62,-40Z', 3) : cut('M0,-218 V-16 M-58,-206 H-12 V-124 H-58Z M12,-206 H58 V-124 H12Z M-58,-108 H-12 V-26 H-58Z M12,-108 H58 V-26 H12Z', 3) + dot(-7, -116, 4, L) + dot(7, -116, 4, L)));
  const mirror = ({ who = '', wall = false } = {}) => g((wall ? '' : limb([[0, -40], [-40, 0]], 10) + limb([[0, -40], [40, 0]], 10) + P('M-8,-60 h16 V-24 h-16Z')) + G(0, wall ? 45 : 0, `<ellipse cx="0" cy="-138" rx="56" ry="88"/>` + P('M-26,-216 C-16,-244 16,-244 26,-216Z') + dot(0, -240, 9) + `<ellipse cx="0" cy="-138" rx="43" ry="74" fill="${L}"/>` + (who ? G(0, -80, who, 0.72) : P('M-20,-150 L4,-186 M-14,-128 L18,-172', `stroke="${K}" stroke-width="3.500" opacity=".5"`))));
  const fireplace = ({ fire = true, potOn = false } = {}) => g(P('M-110,-150 H110 V0 H-110Z M-124,-164 H124 V-148 H-124Z M-84,-164 L-62,-320 H62 L84,-164Z') + cut('M-108,-146 H108', 3) + cut('M-100,-116 h26 M-104,-84 h28 M-100,-52 h26 M-104,-22 h28 M100,-116 h-26 M104,-84 h-28 M100,-52 h-26 M104,-22 h-28 M-40,-200 h34 M8,-232 h30 M-34,-264 h28', 2.6) + P('M-64,0 V-76 C-64,-124 64,-124 64,-76 V0Z', `fill="${L}"`) + (fire ? A(P(potOn ? 'M-26,-10 C-32,-24 -18,-28 -16,-40 C-6,-32 -2,-28 2,-42 C14,-34 28,-28 26,-10Z' : 'M-32,-8 C-44,-36 -22,-44 -22,-66 C-8,-54 -8,-40 0,-34 C2,-56 14,-62 10,-84 C34,-62 44,-34 32,-8Z', `fill="${RED}"`), { o: [0, -8], s: [[1, 0.94], [1, 1.06]] }) : '') + limb([[-40, -5], [36, -13]], 9) + limb([[-34, -13], [42, -5]], 9) + (potOn ? limb([[0, -106], [0, -90]], 5) + G(0, -44, pot({ legs: false }), 0.6) : ''));
  const stairs = ({ n = 7, w = 34, h = 26, rail = true } = {}) => g(P(`M0,0 ${Array.from({ length: n }, (_, i) => `V${-(i + 1) * h} H${(i + 1) * w}`).join(' ')} V0Z`) + cut(Array.from({ length: n }, (_, i) => `M${i * w + 4},${-(i + 1) * h + 7} H${(i + 1) * w}`).join(' '), 2.4) + (rail ? Array.from({ length: n }, (_, i) => (i % 2 ? '' : P(`M${i * w + 14},${-(i + 1) * h} v-62`, `stroke="${K}" stroke-width="5"`))).join('') + P(`M8,${-h - 60} L${(n - 1) * w + 20},${-n * h - 60}`, `stroke="${K}" stroke-width="9"`) + dot(8, -h - 62, 9) : ''));

  /* ---------- 건물·장소 ---------- */
  const win = (x, y, w = 34, h = 44, lit = true, arch = false) => (arch ? P(`M${x},${y + h} V${y + w / 2} A${w / 2},${w / 2} 0 0 1 ${x + w},${y + w / 2} V${y + h}Z`, `fill="${lit ? L : '#b98645'}"`) : `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${lit ? L : '#b98645'}"/>`) + P(`M${x + w / 2},${y} V${y + h} M${x},${y + h * 0.5} H${x + w}`, `stroke="${K}" stroke-width="3.500"`);
  const flag = (x, y, c = RED) => limb([[x, y], [x, y - 44]], 4) + A(P(`M${x},${y - 44} L${x + 34},${y - 34} L${x},${y - 22}Z`, `fill="${c}"`), { o: [x, y - 34], s: [[1, 1], [0.8, 1.1]] });
  const cren = (x, y, w, n, h = 14) => { const u = w / (n * 2 - 1); return Array.from({ length: n }, (_, i) => `M${(x + i * 2 * u).toFixed(1)},${y + 1} v${-h} h${u.toFixed(1)} v${h}Z`).join(' '); };
  const cottage = ({ lit = true, smoke = true, thatch = false } = {}) => g((smoke ? A(P('M88,-262 C70,-282 112,-292 92,-316 C80,-332 112,-340 104,-356', `fill="none" stroke="${K}" stroke-width="13" opacity=".28"`), { t: [[0, 0], [7, -8]] }) : '') + P('M70,-250 h36 v90 h-36Z M64,-256 h48 v12 h-48Z')
    + (thatch ? P('M-168,-96 C-150,-130 -110,-200 -70,-226 C-40,-240 50,-240 78,-226 C112,-200 150,-130 168,-96 C120,-88 -120,-88 -168,-96Z') + cut('M-120,-104 L-84,-184 M-70,-104 L-50,-210 M-20,-104 L-16,-224 M36,-104 L28,-222 M88,-104 L64,-204 M130,-106 L98,-172', 2.6) : P('M-166,-96 L-92,-222 H92 L166,-96 L156,-88 H-156Z') + cut('M-140,-116 H140 M-120,-148 H122 M-102,-180 H104 M-100,-148 V-118 M-50,-148 V-118 M0,-148 V-118 M50,-148 V-118 M100,-148 V-118 M-74,-180 V-150 M-24,-180 V-150 M26,-180 V-150 M76,-180 V-150 M-50,-216 V-182 M0,-216 V-182 M50,-216 V-182', 2.4))
    + P('M-132,-96 H132 V0 H-132Z') + cut('M-132,-88 H132', 3) + P('M-24,0 V-56 C-24,-80 24,-80 24,-56 V0Z', `fill="${lit ? L : '#b98645'}"`) + P('M-18,0 V-54 C-18,-72 18,-72 18,-54 V0Z') + cut('M-6,-66 V-2 M6,-66 V-2', 2.2) + win(-104, -70, 46, 40, lit) + win(58, -70, 46, 40, lit));
  const gingerbread = ({ lit = true } = {}) => g(P('M60,-250 h32 v100 h-32Z') + P('M-150,-104 L0,-262 L150,-104 L130,-84 H-130Z') + [-120, -80, -40, 0, 40, 80, 120].map((x) => dot(x, -92, 21)).join('') + cut('M-128,-104 q21,22 42,0 q21,22 42,0 q21,22 42,0 q21,22 42,0 q21,22 42,0 q21,22 42,0', 4) + [[-70, -146], [-24, -188], [24, -150], [66, -144], [4, -222]].map(([x, y], i) => dot(x, y, 10, i % 2 ? L : RED) + dot(x, y, 4)).join('') + P('M-116,-90 H116 V0 H-116Z') + win(-96, -66, 42, 40, lit) + win(54, -66, 42, 40, lit) + P('M-24,0 V-50 C-24,-78 24,-78 24,-50 V0Z', `fill="${L}"`) + P('M-17,0 V-48 C-17,-68 17,-68 17,-48 V0Z') + dot(8, -28, 4, L) + G(-140, 0, limb([[0, 0], [0, -74]], 9) + P('M0,-74 C0,-108 -36,-108 -34,-80', `fill="none" stroke="${K}" stroke-width="9"`) + cut('M-4,-14 l8,-6 M-4,-34 l8,-6 M-4,-54 l8,-6', 4)));
  const cone = (x, w, y, h) => P(`M${x - w / 2 - 8},${y} L${x},${y - h} L${x + w / 2 + 8},${y}Z`);
  const castle = ({ lit = true, op = 1 } = {}) => `<g opacity="${op}">${g(P('M-216,-170 h64 V0 h-64Z M152,-170 h64 V0 h-64Z M-96,-280 h54 V-100 h-54Z M42,-280 h54 V-100 h-54Z M-34,-330 h68 V-140 h-68Z M-160,-120 H160 V0 H-160Z M-100,-190 H100 V-100 H-100Z') + P(cren(-150, -119, 300, 11)) + P(cren(-40, -189, 80, 4)) + cone(-184, 64, -168, 78) + cone(184, 64, -168, 78) + cone(-69, 54, -278, 82) + cone(69, 54, -278, 82) + cone(0, 68, -328, 100)
    + flag(0, -424) + flag(-184, -242) + flag(184, -242) + cut('M-216,-166 h64 M152,-166 h64 M-96,-276 h54 M42,-276 h54 M-34,-326 h68 M-148,-112 H148', 2.8) + win(-196, -132, 24, 40, lit, true) + win(172, -132, 24, 40, lit, true) + win(-80, -250, 22, 38, lit, true) + win(58, -250, 22, 38, lit, true) + win(-14, -296, 28, 44, lit, true) + win(-74, -170, 22, 34, lit, true) + win(52, -170, 22, 34, lit, true) + win(-118, -84, 22, 34, lit, true) + win(96, -84, 22, 34, lit, true)
    + P('M-42,0 V-50 C-42,-104 42,-104 42,-50 V0Z', `fill="${L}"`) + P('M-28,-78 V0 M-14,-86 V0 M0,-90 V0 M14,-86 V0 M28,-78 V0 M-40,-56 H40 M-42,-30 H42', `stroke="${K}" stroke-width="4"`))}</g>`;
  const tower = ({ h = 440, lit = true, who = '', hair = false } = {}) => { const t = -h + 170; return g(P(`M-50,0 L-40,${t + 20} H40 L50,0Z M-54,${t - 74} H54 V${t} L40,${t + 24} H-40 L-54,${t}Z`) + cone(0, 108, t - 70, 100) + flag(0, t - 166) + cut(`M-52,${t + 2} H52 M-54,${t - 68} H54`, 3) + P(`M-30,${t - 4} V${t - 34} C-30,${t - 72} 30,${t - 72} 30,${t - 34} V${t - 4}Z`, `fill="${lit ? L : '#b98645'}"`) + (who ? G(-3, t - 4, who, 0.45) : '') + cut(Array.from({ length: Math.max(1, Math.floor((h - 200) / 34)) }, (_, i) => `M${i % 2 ? -34 : 4},${-24 - i * 34} h26 M${i % 2 ? 10 : -30},${-40 - i * 34} h16`).join(' '), 2.4) + (hair ? P(`M12,${t - 12} C40,${t - 16} 34,${t + 30} 30,${t + 60} C24,${t + 110} 38,${(t - 60) / 2} 32,-46`, `fill="none" stroke="${L}" stroke-width="21"`) + P(`M12,${t - 12} C40,${t - 16} 34,${t + 30} 30,${t + 60} C24,${t + 110} 38,${(t - 60) / 2} 32,-46`, `fill="none" stroke="${K}" stroke-width="14"`) + P(`M12,${t - 12} C40,${t - 16} 34,${t + 30} 30,${t + 60} C24,${t + 110} 38,${(t - 60) / 2} 32,-46`, `fill="none" stroke="${L}" stroke-width="14" stroke-dasharray="2.600 14" stroke-linecap="butt"`) + P('M22,-46 h20 l4,26 l-14,-6 l-14,6Z', inked(RED, 3)) : '')); };
  const windmill = () => { const sail = Array.from({ length: 4 }, (_, i) => `<g transform="rotate(${i * 90 + 22})">${P('M-4,0 H4 V-150 H-4Z')}${P('M4,-34 H36 V-146 H4Z', `fill="none" stroke="${K}" stroke-width="5"`)}${P('M4,-62 H36 M4,-90 H36 M4,-118 H36 M20,-34 V-146', `stroke="${K}" stroke-width="3.500"`)}</g>`).join(''); return g(P('M-66,0 L-42,-196 H42 L66,0Z M-48,-190 C-46,-236 46,-236 48,-190Z') + cut('M-44,-192 H44 M-54,-110 H54', 3) + P('M-18,0 V-38 C-18,-56 18,-56 18,-38 V0Z', `fill="${L}"`) + win(-14, -160, 28, 32) + win(-14, -98, 28, 30) + G(0, -204, A(sail, { r: [0, 24] }) + dot(0, 0, 11) + dot(0, 0, 4, L))); };
  const wellRoof = ({ bucket = true } = {}) => g(P('M-60,-60 H60 V0 H-60Z M-70,-70 H70 V-56 H-70Z M-56,-168 h11 V-66 h-11Z M45,-168 h11 V-66 h-11Z M-84,-156 L0,-206 L84,-156 L76,-146 L0,-188 L-76,-146Z M-84,-156 L0,-206 L84,-156Z') + cut('M-58,-39 H58 M-58,-20 H58 M-26,-56 V-40 M22,-56 V-40 M-42,-38 V-21 M4,-38 V-21 M42,-38 V-21 M-20,-18 V-2 M26,-18 V-2 M-58,-162 L0,-196 L58,-162', 2.6) + P('M-50,-134 H66 V-126 H-50Z M62,-134 h7 v24 h-7Z') + (bucket ? limb([[0, -130], [0, -104]], 4) + P('M-15,-106 H15 L11,-78 H-11Z') + cut('M-13,-98 H13', 2.4) : ''));
  const bridge = ({ w = 460 } = {}) => { const h = w / 2; return g(P(`M${-h},0 V-64 C${-h * 0.5},-112 ${h * 0.5},-112 ${h},-64 V0 H${h - 34} C${h - 40},-68 ${h * 0.12},-70 14,0 H-14 C${-h * 0.12},-70 ${-h + 40},-68 ${-h + 34},0Z`) + P(`M${-h},-60 V-84 C${-h * 0.5},-134 ${h * 0.5},-134 ${h},-84 V-60`, `fill="none" stroke="${K}" stroke-width="7"`) + Array.from({ length: 9 }, (_, i) => { const x = -h + (w * (i + 0.5)) / 9, y = -64 - 36 * (1 - (x / h) ** 2); return limb([[x, y + 6], [x, y - 20]], 6); }).join('') + cut(`M${-h + 6},-54 C${-h * 0.5},-100 ${h * 0.5},-100 ${h - 6},-54 M-8,-24 h16 M-10,-40 h20 M-20,-56 h16 M4,-56 h16`, 2.6)); };
  const church = ({ lit = true } = {}) => g(P('M-132,0 V-214 H-56 V0Z M-140,-208 L-94,-326 L-48,-208Z M-60,-118 H140 V0 H-60Z M-60,-112 L-60,-190 H96 L156,-112Z') + limb([[-94, -324], [-94, -372]], 6) + limb([[-108, -354], [-80, -354]], 6) + P('M-114,-150 V-180 C-114,-204 -74,-204 -74,-180 V-150Z', `fill="${L}"`) + A(P('M-94,-196 C-87,-192 -87,-178 -84,-169 H-104 C-101,-178 -101,-192 -94,-196Z') + dot(-94, -166, 4), { o: [-94, -196], r: [-14, 14] }) + cut('M-132,-206 H-56 M-132,-138 H-56 M-54,-110 H146 M-40,-134 H130 M-40,-160 H110', 2.8) + win(-32, -88, 28, 58, lit, true) + win(24, -88, 28, 58, lit, true) + win(80, -88, 28, 58, lit, true) + P('M-114,0 V-50 C-114,-82 -74,-82 -74,-50 V0Z', `fill="${lit ? L : '#b98645'}"`) + P('M-94,-72 V0', `stroke="${K}" stroke-width="4"`));
  const stall = ({ goods = 'fruit' } = {}) => g(P('M-122,-176 h9 V0 h-9Z M113,-176 h9 V0 h-9Z') + P('M-116,-216 H116 L140,-160 H-140Z') + Array.from({ length: 7 }, (_, i) => { const x = -140 + i * 40; return P(`M${x},-162 h40 v8 a20,17 0 0 1 -40,0Z`, i % 2 ? inked(L, 4) : ''); }).join('') + [1, 3, 5].map((i) => P(`M${-116 + i * 33.1},-214 h33 L${-140 + (i + 1) * 40},-162 h-40Z`, `fill="${L}"`)).join('') + P('M-130,-74 H130 V-62 H-130Z M-122,-64 H122 V0 H-122Z') + cut('M-120,-58 H120 M-120,-38 H120 M-120,-18 H120', 2.6)
    + (goods === 'bread' ? [-84, -14, 58].map((x) => G(x, -74, bread({ long: x < 0 && x > -50 }), 0.62)).join('') : goods === 'cloth' ? [-80, -10, 60].map((x, i) => P(`M${x - 30},-94 h60 v20 h-60Z M${x - 24},-112 h48 v18 h-48Z`, i === 1 ? inked(RED, 3) : '') + cut(`M${x - 28},-93 h56`, 2.4)).join('') : [-88, -30, 30, 88].map((x, j) => [[-15, -82], [0, -82], [15, -82], [-8, -95], [8, -95], [0, -107]].map(([a, b]) => dot(x + a, b, 8.5, j === 1 ? RED : K)).join('')).join('')));
  const temple = ({ n = 6 } = {}) => { const w = 360, u = (w - 32) / (n - 1); return g(P('M-216,-14 H216 V0 H-216Z M-202,-27 H202 V-13 H-202Z M-190,-40 H190 V-26 H-190Z M-190,-206 H190 V-184 H-190Z M-204,-212 L0,-284 L204,-212 V-204 H-204Z') + P('M-140,-216 L0,-266 L140,-216Z', `fill="${L}"`) + P('M0,-256 C10,-250 10,-240 6,-236 C22,-234 26,-224 26,-218 H-26 C-26,-224 -22,-234 -6,-236 C-10,-240 -10,-250 0,-256Z M-86,-218 L-44,-234 V-218Z M86,-218 L44,-234 V-218Z') + Array.from({ length: n }, (_, i) => { const x = -w / 2 + 16 + i * u; return P(`M${x - 17},-184 h34 l-4,11 h-26Z M${x - 11},-174 h22 l3,126 h-28Z M${x - 18},-48 h36 v9 h-36Z`) + cut(`M${x - 4},-168 L${x - 5},-52 M${x + 4},-168 L${x + 5},-52`, 2.4); }).join('') + cut('M-188,-200 H188 M-200,-20 H200', 2.8)); };
  const column = ({ h = 220, broken = false } = {}) => g(P(`M-24,0 H24 V-10 H-24Z M-19,-10 H19 L15,${-h + 16} H-15Z`) + (broken ? P(`M-15,${-h + 17} L-8,${-h - 6} L0,${-h + 8} L8,${-h - 10} L15,${-h + 17}Z`) : P(`M-28,${-h} H28 V${-h + 9} H-28Z M-24,${-h + 8} H24 L16,${-h + 20} H-16Z`)) + cut(`M-8,-14 L-6,${-h + 24} M0,-14 V${-h + 24} M8,-14 L6,${-h + 24}`, 2.6));

  /* ---------- 탈것 ---------- */
  const ship = ({ red = false, sails = true } = {}) => A(g(P('M-190,-66 C-180,-62 -150,-52 -60,-50 H90 C140,-52 170,-66 206,-86 C196,-40 166,0 130,14 H-120 C-160,0 -182,-34 -190,-66Z M-190,-96 H-122 V-50 H-186Z') + cut('M-178,-42 C-120,-30 100,-30 182,-52 M-166,-22 C-100,-12 90,-12 168,-32', 2.8) + limb([[-10, -48], [-10, -318]], 9) + limb([[104, -50], [104, -238]], 8) + limb([[180, -72], [246, -112]], 7) + (sails ? P('M-100,-284 H76 C98,-236 98,-186 82,-152 C40,-140 -60,-140 -106,-152 C-86,-190 -86,-240 -100,-284Z', red ? `fill="${RED}"` : '') + cut('M-92,-236 C-40,-228 40,-228 90,-236 M-90,-196 C-40,-188 40,-188 92,-196 M-40,-282 C-28,-240 -28,-190 -42,-146 M24,-282 C36,-240 36,-190 22,-146', 2.8) + P('M112,-226 L232,-108 L112,-88Z') + cut('M120,-160 L166,-160', 2.6) : '') + limb([[-20, -118], [2, -118]], 6) + flag(-10, -314) + P('M-168,-86 h18 v16 h-18Z', `fill="${L}"`)), { o: [0, 0], r: [-2, 2] });
  const rowboat = ({ sail = false, oar = true } = {}) => A(g((sail ? limb([[0, -20], [0, -216]], 8) + P('M10,-208 C70,-170 96,-110 100,-62 H10Z M-10,-190 L-64,-62 H-10Z') + cut('M18,-120 H76 M18,-90 H88', 2.6) : '') + P('M-136,-54 C-120,-42 -80,-36 0,-36 C80,-36 120,-42 142,-62 C134,-18 108,8 84,12 H-84 C-110,6 -130,-20 -136,-54Z') + cut('M-126,-34 C-90,-22 90,-22 130,-40', 3) + (oar ? P('M-26,-74 L62,24', `stroke="${K}" stroke-width="7"`) + P('M56,14 L70,8 C88,26 90,40 84,46 C74,46 62,36 56,14Z') : '')), { r: [-2.5, 2.5] });
  const wheel = (r = 34, w = 8) => A(`<circle r="${r}" fill="none" stroke="${L}" stroke-width="${w + 5}"/><circle r="${r}" fill="none" stroke="${K}" stroke-width="${w}"/>` + Array.from({ length: 4 }, (_, i) => `<path d="M${-r},0 H${r}" transform="rotate(${i * 45 + 10})" stroke="${K}" stroke-width="4.500"/>`).join('') + dot(0, 0, 8), { r: [0, 24] });
  const carriage = ({ pumpkin = false } = {}) => g((pumpkin ? P('M0,-206 C-6,-222 8,-230 20,-234 L24,-224 C14,-220 12,-212 12,-202Z') + P('M0,-206 C46,-222 112,-186 108,-120 C104,-66 58,-46 0,-48 C-58,-46 -104,-66 -108,-120 C-112,-186 -46,-222 0,-206Z') + cut('M-20,-202 C-62,-170 -62,-84 -24,-52 M20,-202 C62,-170 62,-84 24,-52 M-64,-196 C-100,-160 -98,-96 -68,-62 M64,-196 C100,-160 98,-96 68,-62', 3) : P('M-96,-172 C-60,-196 60,-196 96,-172 L104,-160 H-104Z M-92,-162 H92 C96,-110 76,-60 52,-50 H-52 C-76,-60 -96,-110 -92,-162Z') + dot(0, -194, 9) + cut('M-94,-158 H94 M-36,-154 V-54 M36,-154 V-54 M-84,-100 H-40 M40,-100 H84', 2.8)) + P(pumpkin ? 'M-24,-140 C-24,-166 24,-166 24,-140 V-104 H-24Z' : 'M-24,-146 H24 V-104 H-24Z', `fill="${L}"`) + P('M0,-160 V-104', `stroke="${K}" stroke-width="3.500"`)
    + P('M-120,-52 C-60,-34 60,-34 118,-56 L128,-96 L138,-94 L130,-44 C60,-22 -60,-22 -124,-42Z M126,-100 h36 v9 h-36Z') + limb([[126, -46], [196, -56]], 7) + G(-78, -40, wheel(40)) + G(84, -30, wheel(30)));
  const cart = ({ load = 'hay' } = {}) => g((load === 'hay' ? P('M-104,-84 C-120,-130 -70,-168 -10,-166 C56,-168 112,-130 100,-84Z') + cut('M-70,-104 l16,-30 M-30,-100 l10,-40 M14,-100 l4,-40 M52,-102 l-6,-34 M80,-100 l-10,-22', 2.8) : load === 'sack' ? [-58, 0, 58].map((x) => G(x, -80, coinBag({ spill: false }), 0.86)).join('') : '') + P('M-116,-92 H116 L108,-52 H-108Z') + cut('M-110,-78 H110 M-108,-64 H108', 2.6) + limb([[100, -60], [190, -48]], 8) + G(-54, -38, wheel(38)) + G(58, -38, wheel(38)));

  /* ---------- 방(서양식): 왼쪽 x0 ~ 오른쪽 x1, 바닥 y 580 ---------- */
  const westRoom = (x0 = -140, x1 = 140, y = 160, { window: wn = true, winX, base = 580 } = {}) => {
    const c = (x0 + x1) / 2, w = (x1 - x0) / 2, top = y - Math.min(120, w * 0.5), at = (t) => `${(x0 - 46 + (c - x0 + 46) * t).toFixed(0)},${(y + 16 + (top - y - 16) * t).toFixed(0)}`, at2 = (t) => `${(x1 + 46 - (x1 + 46 - c) * t).toFixed(0)},${(y + 16 + (top - y - 16) * t).toFixed(0)}`;
    const chy = top - 20 + ((y + 46 - top) * (w - 78)) / (w + 60); // 굴뚝 자리의 지붕 높이
    const wx = (winX ?? c) - 40, wy = y + 54;
    return `<path d="M${x0},${base} V${y} L${c},${top + 4} L${x1},${y} V${base}Z" fill="${L}"/><g fill="${K}">${P(`M${x0 - 60},${y + 26} L${c},${top - 20} L${x1 + 60},${y + 26} L${x1 + 44},${y + 42} L${c},${top + 16} L${x0 - 44},${y + 42}Z`)}${P(`M${x1 - 96},${(chy - 74).toFixed(0)} h36 v90 h-36Z M${x1 - 102},${(chy - 80).toFixed(0)} h48 v12 h-48Z M${x0 - 14},${y + 10} h26 V${base} h-26Z M${x1 - 12},${y + 10} h26 V${base} h-26Z M${x0},${y + 4} H${x1} v13 H${x0}Z`)}${P(`M${c - 6},${top + 10} h12 V${y + 6} h-12Z M${x0 + 12},${y + 78} L${x0 + 78},${y + 14} h-16 L${x0 + 12},${y + 60}Z M${x1 - 12},${y + 78} L${x1 - 78},${y + 14} h16 L${x1 - 12},${y + 60}Z`)}${cut([0.25, 0.5, 0.75].map((t) => `M${at(t)} l10,12 M${at2(t)} l-10,12`).join(' '), 2.6)}${wn ? `<g opacity=".55">${P(`M${wx},${wy} h80 v84 h-80Z M${wx - 8},${wy + 84} h96 v9 h-96Z`)}${P(`M${wx + 8},${wy + 8} h28 v31 h-28Z M${wx + 44},${wy + 8} h28 v31 h-28Z M${wx + 8},${wy + 46} h28 v31 h-28Z M${wx + 44},${wy + 46} h28 v31 h-28Z`, `fill="${L}"`)}</g>` : ''}</g>`;
  };
  // 궁전 안: 기둥·아치·드리운 천
  const hall = (x0 = -140, x1 = 140, y = 120, { base = 580, drape = true, n = 3 } = {}) => {
    const w = (x1 - x0) / n;
    return `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="${base - y}" fill="${L}"/><g fill="${K}">${P(`M${x0 - 30},${y - 40} H${x1 + 30} V${y - 6} H${x0 - 30}Z`)}${Array.from({ length: n }, (_, i) => { const a = x0 + i * w; return P(`M${a},${y - 8} H${a + w} V${y + w * 0.34} C${a + w - 8},${y + 4} ${a + 8},${y + 4} ${a},${y + w * 0.34}Z`) + (drape ? P(`M${a + 14},${y + 10} C${a + w * 0.3},${y + 70} ${a + w * 0.7},${y + 70} ${a + w - 14},${y + 10} C${a + w * 0.7},${y + 36} ${a + w * 0.3},${y + 36} ${a + 14},${y + 10}Z`, `fill="${i === (n >> 1) ? RED : K}"`) : ''); }).join('')}${Array.from({ length: n + 1 }, (_, i) => { const x = x0 + i * w; return P(`M${x - 13},${y} h26 V${base} h-26Z M${x - 22},${y + w * 0.3} h44 v12 h-44Z M${x - 22},${base - 16} h44 V${base} h-44Z`) + cut(`M${x - 4},${y + w * 0.3 + 20} V${base - 24} M${x + 5},${y + w * 0.3 + 20} V${base - 24}`, 2.4); }).join('')}${cut(`M${x0 - 28},${y - 14} H${x1 + 28}`, 3)}</g>`;
  };

  /* ---------- 이름 있는 사람 ---------- */
  const fig = (base, o) => person({ ...base, ...(o.lie ? { arm: [30, -112], arm2: null, hold: '', hold2: '', hr: 0, lean: 0 } : o.bust ? { arm: null, arm2: null, hold: '', hold2: '', lean: 0 } : {}), ...o });
  const as = (base) => (o = {}) => fig(base, o);
  const boy = (o = {}) => kid({ ...o });
  const girl = ({ hood = false, ...o } = {}) => kid({ girl: true, hood, ...(hood ? { arm: [36, -46] } : {}), ...o });
  const farmer = as({ fit: 'tunic', hat: 'straw', beard: 'none' });
  const woman = as({ fit: 'dress', hair: 'bun', hat: 'scarf', apron: true, arm: [58, -148] });
  const oldWoman = (o = {}) => fig({ fit: 'dress', hair: 'bun', old: true, white: true, shawl: true, lean: 14, arm: [60, -134], hold: o.sit ? '' : cane({ len: 118 }), hr: -14 }, o);
  const oldMan = (o = {}) => fig({ fit: 'robe', hair: 'short', old: true, white: true, beard: 'long', lean: 8, arm: [62, -142], hold: o.sit ? '' : staff({ len: 134 }), hr: -8 }, o);
  const king = as({ fit: 'robe', hat: 'crown', hair: 'page', beard: 'full', cape: 'fur', arm: [62, -146] });
  const queen = as({ fit: 'gown', hat: 'crown', hair: 'bun', cape: 'fur', arm: [54, -140] });
  const princess = as({ fit: 'gown', hat: 'tiara', hair: 'long', arm: [58, -150] });
  const prince = as({ fit: 'doublet', hat: 'coronet', hair: 'page', cape: 'short' });
  const knight = (o = {}) => fig({ fit: 'armor', hat: 'helm', arm: [54, -140], hold: sword(), hr: 12, arm2: [-46, -128], hold2: shield() }, o);
  const soldier = (o = {}) => fig({ fit: 'armor', hat: 'kettle', arm: [54, -150], hold: spear({ down: 150 }) }, o);
  const hunter = (o = {}) => fig({ fit: 'tunic', hat: 'felt', beard: 'short', arm: [62, -166], hold: bow({ arrow: false }) }, o);
  const woodcutter = (o = {}) => fig({ fit: 'vest', hat: 'cap', beard: 'full', arm: [56, -150], hold: axe(), hr: 14 }, o);
  const merchant = as({ fit: 'coat', hat: 'chap', beard: 'short', arm: [58, -140], hold: g(P('M-14,34 C-26,20 -16,6 -6,2 L-12,-8 H12 L6,2 C16,6 26,20 14,34Z') + cut('M-7,3 H7', 3)) });
  const fisher = (o = {}) => fig({ fit: 'vest', hat: 'rain', beard: 'short', white: false, arm: [60, -160], hold: g(limb([[-18, 40], [70, -110]], 6) + P('M70,-110 C84,-70 84,-20 82,30 q-2,16 -14,6', `fill="none" stroke="${K}" stroke-width="4"`)) }, o);
  const shepherd = (o = {}) => fig({ fit: 'tunic', hat: 'none', hair: 'curly', cape: 'short', arm: [58, -152], hold: crook({ len: 150 }) }, o);
  const witch = (o = {}) => fig({ fit: 'rag', hat: 'witch', hair: 'long', nose: 'hook', lean: 12, old: true, arm: [74, -138], hold: broom(), hr: -6, hs: 0.88 }, o);
  const fairyWing = A(P('M-6,-172 C-36,-262 -118,-272 -118,-218 C-116,-178 -56,-160 -6,-166Z M-6,-164 C-56,-164 -100,-140 -88,-104 C-74,-78 -28,-110 -6,-156Z', `fill="${K}" fill-opacity=".34" stroke="${K}" stroke-width="5"`) + cut('M-24,-184 C-54,-222 -84,-236 -102,-226 M-26,-156 C-50,-146 -68,-128 -74,-114', 3), { o: [-6, -166], r: [-8, 8] });
  const fairy = (o = {}) => fig({ fit: 'gown', hair: 'bun', hat: 'tiara', wings: fairyWing, arm: [58, -172], hold: wand() }, o);
  const angelWing = A(P('M-2,-186 C-22,-222 -50,-268 -92,-282 C-124,-290 -146,-268 -148,-238 C-150,-206 -146,-178 -142,-146 C-134,-128 -124,-140 -122,-154 C-120,-132 -106,-120 -100,-146 C-96,-124 -82,-118 -78,-144 C-72,-126 -58,-124 -56,-146 C-48,-132 -36,-134 -34,-150 C-26,-142 -12,-146 -4,-156Z') + cut('M-132,-222 q10,14 20,0 q10,14 20,0 q10,14 20,0 q10,14 18,0 M-120,-248 q10,13 20,0 q10,13 20,0 q8,12 16,2 M-122,-196 V-158 M-100,-196 V-152 M-78,-196 V-150 M-56,-196 V-152 M-36,-190 V-156 M-130,-198 q-4,20 -4,38', 3), { o: [-6, -170], r: [-6, 5] });
  const angel = as({ fit: 'peplos', hair: 'curly', hat: 'halo', wings: angelWing, arm: [52, -164] });
  const mermaid = ({ swim = false, arm = [58, -164], arm2 = [-44, -128], hd = 0, hair = 'long', hat = 'none', hold, sleep, open, mood, ...o } = {}) => { const s = `<g fill="${K}">${A(P('M-19,-142 C-34,-110 -34,-80 -10,-52 C8,-32 0,-16 -40,-14 C-66,-12 -84,-24 -92,-40 L-104,-30 C-92,0 -50,8 -20,4 C30,0 58,-34 42,-76 C34,-100 30,-120 21,-142Z') + P('M-90,-34 C-112,-34 -132,-52 -134,-82 C-116,-74 -106,-72 -98,-62 C-98,-78 -88,-92 -70,-98 C-68,-70 -74,-46 -90,-34Z') + cut('M-20,-112 q9,9 18,0 q9,9 18,0 M-22,-92 q10,9 20,0 q10,9 20,0 M-10,-72 q10,9 20,0 q9,8 16,0 M6,-52 q9,8 18,0 M-4,-34 q10,6 18,0 M-112,-66 L-94,-44 M-82,-80 L-88,-48', 2.6), { o: [0, -130], r: [-2, 3] })}${lit(P('M-8,-206 h18 v18 h-18Z'))}${reach(arm2, [-8, -178], 80, 13)}${TOP.slim()}${cut('M-20,-140 q10,8 20,0 q10,8 20,0 M-10,-168 q8,8 14,0 q8,8 14,0', 2.6)}<g transform="translate(2,-222) scale(1.2) rotate(${hd})">${face({ ...o, hair, hat, sleep, open, mood })}</g>${reach(arm, [8, -178], 80, 13, hold)}</g>`; return swim ? `<g transform="translate(-110,-40) rotate(68)">${s}</g>` : s; };
  const dwarf = ({ arm = [44, -58], arm2, hold, hs = 1, hr = 0, hd = 0, hatC = RED, white = true, walk = false, sit = false, ...o } = {}) => { const f = (x, r) => { const d = P(`M${x - 11},-30 H${x + 10} L${x + 10},-10 L${x + 20},-7 q6,7 0,7 H${x - 12}Z`) + cut(`M${x - 11},-16 H${x + 10}`, 2.4); return walk ? A(d, { o: [0, -34], r }) : d; }; return `<g fill="${K}">${sit ? limb([[0, -14], [36, -12]], 18) + P('M34,0 v-24 q12,-2 12,8 v16Z') : f(-15, [-16, 14]) + f(15, [14, -16])}<g transform="translate(0,${sit ? 11 : 0})">${reach(arm2, [-14, -72], 46, 14)}${P('M-20,-84 C-40,-66 -40,-36 -32,-24 L34,-24 C42,-40 40,-68 18,-84Z')}${cut('M-37,-41 H38', 4)}${reach(arm, [14, -70], 46, 14, hold, hs, hr)}<g transform="translate(2,-98) scale(1.15) rotate(${hd})">${face({ hat: 'dwarf', hatC, hair: 'none', nose: 'big', beard: 'long', white, ...o })}</g></g></g>`; };
  const giant = (o = {}) => G(0, 0, fig({ fit: 'tunic', hat: 'none', hair: 'curly', beard: 'full', nose: 'big', mood: -1, head: 0.98, feet: 'bare', arm: [66, -150], arm2: [-52, -132], hold: o.sit ? '' : g(P('M-7,18 L-12,-20 C-34,-90 -24,-118 0,-120 C24,-118 34,-90 12,-20 L7,18Z') + dot(-12, -90, 5, L) + dot(8, -76, 5, L) + dot(4, -102, 5, L) + dot(-6, -56, 4, L)), hr: 20 }, o), 1.75);
  const greekMan = as({ fit: 'chiton', hat: 'fillet', hair: 'curly' });
  const greekWoman = as({ fit: 'peplos', hair: 'bun', hat: 'fillet', arm: [56, -150] });
  const hero = (o = {}) => fig({ fit: 'chiton', hat: 'greek', cape: 'short', arm: [54, -156], hold: spear({ down: 154 }), arm2: [-44, -134], hold2: shield({ round: true }) }, o);
  const god = (o = {}) => fig({ fit: 'robe', hat: 'laurel', hair: 'curly', beard: 'full', white: true, cape: true, arm: [68, -186], hold: bolt(), hr: 16 }, o);
  const manW = as({ fit: 'tunic', hair: 'short' });
  const womanW = as({ fit: 'dress', hair: 'long', arm: [58, -148] });

  return { person, kid, boy, girl, manW, womanW, farmer, woman, oldWoman, oldMan, king, queen, princess, prince, knight, soldier, hunter, woodcutter, merchant, fisher, shepherd, witch, fairy, angel, mermaid, dwarf, giant, greekMan, greekWoman, hero, god,
    cottage, gingerbread, castle, tower, windmill, wellRoof, bridge, church, stall, temple, column, ship, rowboat, carriage, cart, westRoom, hall, fireplace, bed, cradle, table, chair, stool, throne, wardrobe, mirror, stairs,
    wBasket, pot, broom, apple, bread, candle, book, letter, scroll, sword, spear, shield, bow, axe, harp, lyre, flute, coinBag, chest, keyBig, shoe, bootBig, crownBig, spinWheel, staff, cane, crook, wand, trident, bolt, torch, lantern, rose, beanstalk };
};
