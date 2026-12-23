// 모래그림 부품: 저마다 다르게 생긴 사람 만들기. 얼굴 옆모습·눈·입·머리·수염·쓰개·몸집·옷·무늬를 따로 골라 섞음.
//   import look from './kit-look.js';  export default (k) => { const { G, N } = k, { who, cast, bust, back, hand, spot } = look(k); …
//
// ■ 쓰는 법
//   who({ 옵션 })  사람 하나. 발끝(0,0), 오른쪽을 봄(왼쪽은 G(x,y,…,크기,-1)). 어른 키는 몸집에 따라 약 190~300
//   cast('욕심쟁이 형', { age, sex, land, rank, mood, prop, …덮어쓸 옵션 })  이름표에서 뽑은 옵션 묶음. 같은 이름표·조건이면 늘 같은 모습
//     age 숫자 또는 baby·toddler·kid·teen·adult·old   sex 'm'·'f'   land 아래 나라   rank poor(기운 옷)·rich·royal(관)   prop:true 어울리는 것을 손에 듦
//     보기: const A = cast('kr-흥부', { sex:'m', rank:'poor', body:'thin' });  who(A)  who({ ...A, mood:'cry', walk:true })  bust({ ...A, mood:'laugh' })  back(A)
//     이름표에 이야기 id 를 넣으면 다른 편의 같은 이름과도 달라짐. 마음에 안 들면 이름표를 조금 바꾸거나 옵션을 덮어씀. 주인공은 특징 하나를 꼭 직접 정함
//   bust({ 같은 옵션, zoom, look:[dx,dy] })  화면 가득 얼굴: G(600, 675, bust(A)). 높이 약 600(모자가 크면 zoom:.8), look 은 눈동자 방향(±2)
//   back({ 같은 옵션 })  뒷모습(who({ back:true }) 와 같음)
//   hand({ pose })  큰 손(너비 약 350, 소매는 왼쪽. 원점은 손바닥 가운데)
//     pose grab 잡기·point 가리키기·open 펴기·fist 주먹·pray 모으기·pinch 집기·wave 흔들기·cup 받치기   wear 소매 tube·wide·slim·none, sleeve 소매 길이, small 아이 손, old 주름, skin 'light'·'dark'·'mid', hold 쥔 것(hs 크기, hr 각도)
//   skin:'light'·'dark' 살빛(who·cast·bust·back·hand 모두). light 는 모래를 긁어낸 밝은 얼굴·손에 짙은 이목구비. 안 적으면 아래 상수 SKIN. 어느 나라 사람이든 같은 방식
//     장면에서 얼굴 위에 선을 덧그릴 때는 skin 을 꼭 적어 두면 색이 어긋나지 않음
//   spot({ 같은 옵션 })  { head, top, hand, hand2: [x,y], tall } 이름표(N)·소품 자리. 보기: N('흥부', 300 + top[0]*s, 580 + top[1]*s)
//
// ■ 자세(kit-west 의 person 과 같은 방식)
//   arm:[x,y] 앞손 끝(팔꿈치 자동), arm2:[x,y] 뒷손(기본 없음). 어깨 [10,-176]·[-14,-176], 팔 길이 88인 "보통 어른" 좌표로 적으면 몸집에 맞게 옮겨짐(아이도 같은 숫자)
//     내림 [46,-108], 앞으로 [66,-150], 가리킴 [92,-180], 만세 [40,-250]·[-40,-250], 입가 [44,-204], 줍기 lean:22 + [50,-90], arm:false 앞팔 없음. [[어깨],[팔꿈치],[손]]도 됨
//   hd 고개(+ 숙임), lean 허리 굽힘(+ 앞으로), walk 걷기(두 자세), sit:true 의자(seat 높이), sit:'floor' 바닥, kneel 무릎, lie 눕기(머리 왼쪽)
//   prop·prop2 앞손·뒷손에 든 것(아래 이름 또는 손잡이가 원점인 그림. hold·hold2 도 같음), hs·hr / hs2·hr2 크기·기울기, pack 등에 진 것
//
// ■ 얼굴 face (숫자 묶음 { n:'hawk', c:6, j:4, w:1.1 … } 도 됨: profile 참고)
//   plain 보통 / hawk 매부리코 / snub 들창코 / bulb 주먹코 / long 긴 코 / droop 늘어진 코 / roman 높은 콧대 / button 단추코 / lantern 주걱턱 / double 두턱 / sharp 뾰족턱 / nochin 턱 없음 / chubby 통통한 볼 / gaunt 홀쭉한 볼
//   dome 튀어나온 이마 / mouth 큰 입 / buck 앞니 / wrinkle 주름 / gum 합죽이 / ear 큰 귀 / square 네모턱 / egg 긴 얼굴 / moon 보름달 / heart 작은 얼굴 / brow 굵은 눈두덩 / pear 아래가 넓음 / flat 납작 / slope 뒤로 누운 이마
//   순한 얼굴(낮고 둥근 코, 작은 입. cast 는 여기서 가장 많이 뽑음): soft / round 동그란 / apple 볼록한 볼 / mild 갸름 / gentle / calm
//   어린이: kround 동글 / ksnub 들창코 / kdome 짱구 / kchubby 통통 / kear 큰 귀 / kbuck 앞니 / kpoint 뾰족 / ksmall 작은 얼굴 / ksquare 네모
// ■ 눈 eyes dot·big 부리부리·moon 반달·shut 감음·droop 처짐·sly 흘김·sleepy 졸림·wide 동그람·lash 속눈썹·up 위를 봄·squint 찡긋·glass 안경·patch 안대
//   눈썹 brow none·thin·thick·angry·sad·raise·one 일자·bushy 흰 털   입 mouth smile·flat·sad·smirk·pout·grin 이·open·laugh·shout·oh·teeth 앞니·wail·tongue
//   mood happy·laugh·sad·cry·angry·shout·scared·surprise·sly·sleep·talk·calm·think·proud·dizzy·smile 입만·smirk·grin: 눈·눈썹·입을 한꺼번에(안경·안대·흰 눈썹은 남음)
//     mood 와 함께 따로 적은 eyes·brow·mouth 가 이김: { ...A, mood:'sad', eyes:'up' } 처럼 mood 뒤에 적음. 인물 묶음에 먼저 적어 둔 eyes·brow 는 mood 를 따름
//   old 주름, grey 흰 머리·수염, blush 볼연지, freckle 주근깨, mole 점, earring 귀고리, head 머리 크기 배율
// ■ 머리 hair (hairC 'dark'·'mid'·'light')
//   두루 short·crop 바짝·part 가르마·slick 넘김·spiky 뻗침·messy 더벅·cowlick 한 가닥·bowl 바가지·curly·wavy·page 단발·bob·long·straight·pony·side 옆묶음·twin 양갈래·braids 짧은 땋음·bun·updo 올림·high 높은 묶음·ringlet 늘어진 곱슬·bald·ring 옆머리만·wisp 몇 가닥·tuft 배냇머리
//   한국 knot 상투·loose 떠꺼머리·braid 댕기·jjok 쪽머리(비녀)   유럽 옛날 wig 가발·tonsure 수도사   중국 bun2 쌍상투·high   일본 chonmage·shimada   인도 gajra 꽃 두른 쪽   아프리카 afro·puffs·cornrow·locs   아메리카 twobraid 두 갈래·andes 긴 두 갈래
// ■ 수염 beard (beardC) stache 콧수염·pencil 가는 것·kaiser 말아 올림·walrus 처진 것·goatee 염소·three 세 가닥·short·bushy 덥수룩·full·long·wide·mutton 구레나룻·fork 갈래·braided 땋음·stubble 까칠
// ■ 쓰개 hat (hatC)
//   한국 gat·biggat·paeraengi 패랭이·satgat 삿갓·jeongja 정자관·tanggeon 탕건·samo 사모·chorip 초립·band 머리띠·towel 머릿수건·jokduri 족두리·jobawi 조바위·bokgeon 복건·gulle 굴레·jeonrip 전립·ikseon 익선관
//   서양 straw·floppy·felt 깃털·cap·scarf 두건·kerchief·hood·cone 고깔·jester·coif·crown·coronet·tiara·laurel·helm·greek 투구·top 실크햇·bowler·tricorn·fedora·bonnet·beret·night 잠모자·sailor·wimple·beanie·ball 야구 모자·witch
//   서아시아·인도 turban·kufiya·fez·hijab·veil 머리에 두른 천·pagri 꼬리 있는 터번   중국 guan·putou·dongpa·douli·phoenix 봉관   일본 eboshi·kasa   초원 fur·kalpak
//   아프리카 gele 높이 두른 천·wrap·kufi·fila·isicholo(줄루 결혼한 여자)   안데스 chullo·montera   북아메리카 feather 머리띠와 깃 하나   북극 parka 털 두건
// ■ 몸집 body norm·fat·thin·tall·short 땅딸보·strong 장사·bent 꼬부랑·belly 배불뚝이·slight 가냘픔·pear·stocky 다부짐·lanky 팔다리 긺·stoop 구부정·giant 거인·small / baby 아기·kid4·kid8·kid12
//   girth 굵기·height 길이 배율(1 이 기본, .8~1.3), body:{ H 다리, T 윗몸, sh 어깨, be 배, hu 등, al 팔 … } 처럼 숫자로도 됨
// ■ 옷 wear
//   한국 jeogori 바지저고리·durumagi·dopo·chima 치마저고리·chima2 일하는 치마·dangui·gwanbok·work 잠방이·baeja·saekdong·saekchima   중세 tunic·doublet·gown·kirtle·monk·rag·armor·royal   근대 tailcoat·waistcoat·crinoline·bustle·overalls·sailor·pinafore·coat·shirt
//   그리스 chiton·himation·peplos   서아시아 thawb·bisht·kaftan·sirwal   인도 sari·kurta·dhoti·lehenga·sherwani·angrakha   중국 hanfu·ruqun·changshan·tang   일본 kimono·hakama·happi   초원 deel
//   아프리카 boubou·wrapper·dashiki·shuka·kanga   안데스 poncho·pollera   북아메리카 fringe·fringed(긴 것)   북극 parka   현대 tee·hoodie·suit·shorts·dressm·skirtm·jacket·trench·bodysuit(아기)
//   topC·lowC 위·아래 짙기 'dark'·'mid'·'light'(먼 데서도 갈라 보이는 가장 큰 실마리), flare 치마폭, belt:false, apron(true·무늬 이름), cape(true·'short', capeC), shawl(true·'light'), poncho, scarf, beads 목걸이, satchel 가방
//   blush 볼연지(밝은 얼굴의 아이·통통한 볼에는 저절로 작게, blush:false 로 끔)
//   red 색모래 한 곳: 'hat'·'top'·'low'·'belt'·'cape'·'scarf'·'tie'(댕기)·'goreum'(고름)·'beads'
// ■ 무늬 pattern stripe·hoop 가로줄·check·dot·bigdot·flower·bolt 번개·patch 기운 자국·button·zigzag·wave·star·diamond·leaf·dash·cross·lattice·hem 밑단·band 띠·fold 주름   on 'top'·'low'·'all', pattern2 아래만 다른 무늬, hem 밑단에 덧댈 무늬
// ■ 든 것 prop cane·staff·gnarl 굽은 지팡이(바닥까지 저절로 닿음)·book·open 펼친 책·fan·basket·lantern·flower·broom·umbrella·scroll·bowl·hammer·hoe·brush·bag·ball·spoon·pail·flute·stick·bundle   등 pack bundle·quiver·basket·sack·school·baby·lute
// ■ 나라 land kr·west 중세·euro 근대·greek·arab·india·china·japan·africa·andes·america·arctic·steppe·modern (이름 목록은 names 로도 봄)
//
// ■ 모르는 이름: 목록에 없는 이름은 기본 모습으로 그려지고, 검사할 때(node)만 "kit-look: 모르는 이름 …" 한 줄이 나옴. 별명: face jut=lantern·point=sharp·straight=plain, wear robe=monk
//
// ■ 지킬 것: 코·턱·몸집 같은 생김새를 어느 겨레의 표나 못된 사람의 표로 쓰지 않음(cast 는 나라마다 굳은 편견이 있는 옆모습을 빼고 뽑음). 나쁜 역할은 mood·자세·짙기로 나타냄.
//   깃 머리띠·isicholo 처럼 뜻이 있는 쓰개는 그 고장 이야기에서만 씀.
// 살빛의 기본값: 'dark' 짙은 모래 얼굴 / 'light' 모래를 긁어낸 밝은 얼굴. 여기만 바꾸면 이 부품을 쓰는 모든 장면이 바뀜
const SKIN = 'light';

export default (k) => {
  const { K, L, RED, A, G, P, limb, cut } = k;
  const MID = '#8d8175'; // 반쯤 뿌린 모래(중간 짙기)
  const f1 = (v) => +(+v).toFixed(1);
  const rep = (n, f) => Array.from({ length: Math.max(0, n) }, (_, i) => f(i)).join('');
  const dot = (x, y, r, c = K, more = '') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${c}" ${more}/>`;
  const oval = (x, y, rx, ry, rot = 0, c = K, more = '') => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${rx}" ry="${ry}" fill="${c}" ${rot ? `transform="rotate(${rot},${f1(x)},${f1(y)})"` : ''} ${more}/>`;
  const line = (d, w = 3, c = L, more = '') => P(d, `fill="none" stroke="${c}" stroke-width="${f1(w)}" ${more}`);
  // 색(모래 짙기): f 바탕, o 테두리, p 무늬 선
  const INK = { dark: { f: K, o: L, p: L, w: 2.2 }, light: { f: L, o: K, p: K, w: 3 }, mid: { f: MID, o: K, p: K, w: 3 }, red: { f: RED, o: L, p: L, w: 2 } };
  const ink = (t) => INK[t] || INK.dark;
  let Z = 1; // 선 굵기 배율(얼굴을 크게 그릴 때 가늘게)
  const fillOf = (i, w = i.w) => `fill="${i.f}" stroke="${i.o}" stroke-width="${f1(w * Z)}"`;

  // 살빛: FK 살, FL 이목구비 선. 사람마다 그리기 전에 setSkin 으로 맞춤
  let FK = K, FL = L, lit = false;
  const setSkin = (v) => { lit = (v || SKIN) === 'light'; [FK, FL] = lit ? [L, K] : [K, L]; };
  const skinInk = () => (lit ? INK.light : INK.dark);
  const rim = (x) => (lit ? `stroke="${K}" stroke-width="${f1(x)}"` : ''); // 밝은 살의 짙은 윤곽

  /* ---------- 이름에서 고르게 뽑기 ---------- */
  const hash = (s) => { let h = 2166136261; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); return (h ^ (h >>> 16)) >>> 0; };

  /* ---------- 옷감 한 장: 위 y0 ~ 아래 y1, 왼쪽 l(v) ~ 오른쪽 r(v) ---------- */
  // keys [[v, 값]…] 을 부드럽게 이음
  const curve = (keys) => (v) => {
    let i = 0;
    while (i < keys.length - 2 && v > keys[i + 1][0]) i++;
    const [a, b] = [keys[i], keys[i + 1]], p = keys[i - 1] || a, q = keys[i + 2] || b, t = Math.max(0, Math.min(1, (v - a[0]) / (b[0] - a[0] || 1)));
    const m1 = i ? (b[1] - p[1]) / 2 : b[1] - a[1], m2 = keys[i + 2] ? (q[1] - a[1]) / 2 : b[1] - a[1], t2 = t * t, t3 = t2 * t;
    return a[1] * (2 * t3 - 3 * t2 + 1) + m1 * (t3 - 2 * t2 + t) + b[1] * (3 * t2 - 2 * t3) + m2 * (t3 - t2);
  };
  const area = (y0, y1, l, r, n = 14) => {
    const y = (v) => y0 + (y1 - y0) * v, x = (u, v) => l(v) + ((r(v) - l(v)) * (u + 1)) / 2;
    const pt = (u, v) => `${f1(x(u, v))},${f1(y(v))}`;
    const vs = Array.from({ length: n + 1 }, (_, i) => i / n);
    return { y0, y1, l, r, x, y, pt, d: `M${vs.map((v) => pt(-1, v)).join(' L')} L${vs.reverse().map((v) => pt(1, v)).join(' L')}Z`,
      down: (u, a = 0, b = 1) => `M${Array.from({ length: 7 }, (_, i) => pt(u, a + ((b - a) * i) / 6)).join(' L')}`,
      across: (v, a = -1, b = 1, sag = 0) => `M${pt(a, v)} Q${f1(x((a + b) / 2, v))},${f1(y(v) + sag)} ${pt(b, v)}` };
  };

  /* ---------- 무늬 ---------- */
  // 칸 가운데마다 그림(엇갈리게)
  const tile = (a, step, f, odd = true, pad = 8) => {
    const h = Math.abs(a.y1 - a.y0), n = Math.max(1, Math.floor((h - pad * 1.2) / step)); let s = '', c = 0;
    for (let i = 0; i < n; i++) {
      const v = (pad * 0.8 + (h - pad * 1.6) * ((i + 0.5) / n)) / h, x0 = a.l(v) + pad, x1 = a.r(v) - pad, w = x1 - x0; if (w < 0) continue;
      const m = Math.max(1, Math.round(w / step)) + (odd && i % 2 ? 1 : 0);
      for (let j = 0; j < m; j++) s += f(f1(m === 1 ? (x0 + x1) / 2 : x0 + (w * j) / (m - 1)), f1(a.y(v)), c++);
    }
    return s;
  };
  const PATTERN = {
    stripe: (a, c, z) => { const n = Math.max(3, Math.round((a.r(0.5) - a.l(0.5)) / (13 * z))); return rep(n - 1, (i) => line(a.down(-1 + (2 * (i + 1)) / n, 0.04, 0.96), 3 * z, c)); },
    hoop: (a, c, z) => { const n = Math.max(2, Math.round((a.y1 - a.y0) / (15 * z))); return rep(n - 1, (i) => line(a.across((i + 1) / n, -0.96, 0.96, 5), 4 * z, c)); },
    check: (a, c, z) => PATTERN.stripe(a, c, z * 1.25) + PATTERN.hoop(a, c, z * 1.15),
    dot: (a, c, z) => tile(a, 17 * z, (x, y) => dot(x, y, 3.3 * z, c)),
    bigdot: (a, c, z) => tile(a, 27 * z, (x, y) => dot(x, y, 6.2 * z, c), true, 11),
    flower: (a, c, z) => tile(a, 28 * z, (x, y) => rep(5, (i) => dot(+x + Math.cos(i * 1.257 - 1.57) * 5.2 * z, +y + Math.sin(i * 1.257 - 1.57) * 5.2 * z, 3 * z, c)), true, 11),
    bolt: (a, c, z) => tile(a, 30 * z, (x, y) => P(`M${+x + 4 * z},${+y - 12 * z} l${-9 * z},${13 * z} h${6 * z} l${-4 * z},${12 * z} l${11 * z},${-15 * z} h${-6 * z} l${5 * z},${-10 * z}Z`, `fill="${c}"`), true, 12),
    patch: (a, c, z) => [[-0.45, 0.3, -8], [0.4, 0.62, 10], [-0.3, 0.84, 5]].map(([u, v, r]) => `<g transform="translate(${a.pt(u, v)}) rotate(${r}) scale(${z})">${line('M-8,-8 H8 V8 H-8Z', 2.6, c)}${line('M-11,-4 h6 M5,3 h6 M-3,-11 v6 M4,5 v6', 2.4, c)}</g>`).join(''),
    button: (a, c, z) => line(a.down(0.2, 0.04, 0.98), 2.2 * z, c) + [0.2, 0.42, 0.64, 0.86].map((v) => { const [x, y] = a.pt(0.42, v).split(','); return dot(+x, +y, 3.4 * z, c); }).join(''),
    zigzag: (a, c, z) => { const n = Math.max(1, Math.round((a.y1 - a.y0) / (24 * z))); return rep(n, (i) => { const v = (i + 0.5) / n, w = a.r(v) - a.l(v), m = Math.max(4, 2 * Math.round(w / (15 * z))); return line(`M${Array.from({ length: m + 1 }, (_, j) => `${f1(a.x(-0.92 + (1.84 * j) / m, v))},${f1(a.y(v) + (j % 2 ? -5 : 5) * z)}`).join(' L')}`, 3 * z, c); }); },
    wave: (a, c, z) => tile(a, 20 * z, (x, y) => line(`M${+x - 7 * z},${+y + 3 * z} q${7 * z},${-11 * z} ${14 * z},0`, 2.8 * z, c), true, 9),
    star: (a, c, z) => tile(a, 30 * z, (x, y) => G(x, y, P('M0,-8 L2.500,-2.500 L8,-2 L3.500,2 L5,8 L0,4.500 L-5,8 L-3.500,2 L-8,-2 L-2.500,-2.500Z', `fill="${c}"`), z), true, 11),
    diamond: (a, c, z) => tile(a, 25 * z, (x, y) => P(`M${x},${+y - 8 * z} l${6 * z},${8 * z} l${-6 * z},${8 * z} l${-6 * z},${-8 * z}Z`, `fill="${c}"`), true, 10),
    leaf: (a, c, z) => tile(a, 25 * z, (x, y, i) => oval(x, y, 3.2 * z, 8 * z, i % 2 ? 38 : -38, c), true, 10),
    dash: (a, c, z) => tile(a, 16 * z, (x, y) => line(`M${x},${+y - 3.5 * z} v${7 * z}`, 3 * z, c), true, 8),
    cross: (a, c, z) => tile(a, 23 * z, (x, y) => line(`M${+x - 5 * z},${y} h${10 * z} M${x},${+y - 5 * z} v${10 * z}`, 3 * z, c), true, 10),
    lattice: (a, c, z) => { const n = Math.max(2, Math.round((a.r(0.5) - a.l(0.5)) / (24 * z))); return rep(n, (i) => { const u = -1 + (2 * i) / n, e = 2 / n; return line(`M${a.pt(u + 0.04, 0.03)} L${a.pt(Math.min(0.96, u + e * 2), 0.97)} M${a.pt(-u - 0.04, 0.03)} L${a.pt(Math.max(-0.96, -u - e * 2), 0.97)}`, 2.4 * z, c); }); },
    hem: (a, c, z) => line(a.across(0.86, -0.97, 0.97, 3), 3 * z, c) + rep(9, (i) => { const [x, y] = a.pt(-0.88 + i * 0.22, 0.93).split(','); return dot(x, y, 2.8 * z, c); }),
    band: (a, c, z) => line(a.across(0.72, -0.97, 0.97, 4), 3 * z, c) + line(a.across(0.9, -0.97, 0.97, 4), 3 * z, c) + line(`M${Array.from({ length: 13 }, (_, j) => a.pt(-0.94 + (1.88 * j) / 12, j % 2 ? 0.76 : 0.86)).join(' L')}`, 2.6 * z, c),
    fold: (a, c, z) => [-0.62, -0.2, 0.2, 0.6].map((u, i) => line(a.down(u, 0.12 + (i % 2) * 0.1, 0.95), 2.4 * z, c)).join(''),
    fold2: (a, c, z) => [-0.4, 0.3].map((u) => line(a.down(u, 0.16, 0.94), 2.4 * z, c)).join(''),
    none: () => '',
  };

  /* ---------- 얼굴 옆모습 ---------- */
  // 머리 가운데가 원점. f 이마, b 눈두덩, n 코 모양, s 코 크기, u·o 윗·아랫입술, c 턱 앞으로, y 턱 아래로, j 볼·턱살, w 앞뒤 폭, t 정수리 높이, e 귀 크기
  const NOSE = {
    soft: (s) => `C17.500,-1 ${20.5 + 2 * s},0 ${22.5 + 2 * s},3 C${23.5 + 2 * s},7 21,8.500 18,8`,
    straight: (s) => `C19,-3 ${22 + 4 * s},0 ${24 + 4 * s},3.500 C${25 + 4 * s},8 21,8.500 18,8`,
    hawk: (s) => `C${25 + 3 * s},-11 ${31 + 4 * s},-3 ${29 + 4 * s},9 C${27 + 2 * s},9 23,7 18,8`,
    snub: (s) => `C18,1 ${21 + 2 * s},-1 ${25 + 3 * s},-2.500 C${30 + 4 * s},-1 ${28 + 4 * s},7.500 18,8`,
    bulb: (s) => `C20,-6 23,-6 25,-5 C${32 + 6 * s},-8 ${34 + 6 * s},10 ${26 + s},11 C22,11 20,9 18,8`,
    long: (s) => `C24,-5 ${32 + 6 * s},1 ${36 + 7 * s},5 C${33 + 5 * s},10 25,9 18,8`,
    droop: (s) => `C23,-6 ${29 + 3 * s},2 ${30 + 4 * s},12 C${27 + 3 * s},14 23,10 18,8`,
    roman: (s) => `C${24 + 2 * s},-12 ${28 + 4 * s},-5 ${30 + 4 * s},5 C${28 + 3 * s},8 22,8 18,8`,
    button: (s) => `C18,0.500 19.500,-1 ${21.8 + 2 * s},-0.500 C${25.5 + 2 * s},1 ${24.5 + s},8 18,8`,
    point: (s) => `C18,0 ${23 + 3 * s},-1 ${27 + 6 * s},-1.500 C${28 + 5 * s},3 ${25 + 3 * s},8 18,8`,
    broad: (s) => `C20,-4 ${27 + 3 * s},-3 ${29 + 4 * s},3 C${30 + 4 * s},9 23,9 18,8`,
  };
  const profile = ({ f = 0, b = 0, n = 'straight', s = 0.5, u = 0, o = 0, c = 0, y = 0, j = 0, w = 1, t = 0, pt = 0, dbl = 0 } = {}) => {
    const B = -21 * w, X = 8 + c * 0.55;
    return `M${B},-3 C${B - 1},${-17 - t} ${-12 * w},${-26 - t} 1,${-26 - t} C${10 + f * 0.6},${-26 - t} ${17 + f},${-23 - t * 0.4} ${18 + f},-13 C${18 + f},-10 ${18 + b},-9 ${18 + b},-7 ${(NOSE[n] || NOSE.straight)(s)} C${22 + u},8 ${23 + u},12 ${17 + Math.min(0, u)},12.5 C${22 + o},13 ${22 + o},17.500 ${17 + c * 0.6},17.500 `
      + (pt ? `C${20 + c},18 ${19 + c + pt * 0.5},${24 + y + pt * 0.5} ${17 + c + pt * 0.4},${25 + y + pt * 0.5} C${10 + c * 0.5},${25 + y} 2,${21 + j} ${-8 * w},${17 + j}` : `C${23 + c},18 ${23 + c},${27 + y} ${X + 4},${27 + y} C${X - 6},${28 + y + j * 0.4} ${-6 * w},${26 + j} ${-14 * w},${17 + j}`)
      + (dbl ? ` L${-10 * w},${24 + j} C-2,${38 + j} 14,${37 + j} 15,${27 + y}` : '') + ` C${B + 1},${8 + j * 0.7} ${B},3 ${B},-3Z`;
  };
  // 이름: [옆모습 숫자, 파낸 선]. 선: cheek 볼, gaunt 홀쭉한 볼, wr 주름, teeth 앞니, big 큰 입
  const FACES = {
    plain: { n: 'straight', s: 0.4 }, hawk: { n: 'hawk', s: 0.7, c: 1 }, snub: { n: 'snub', s: 0.6, c: 1 }, bulb: { n: 'bulb', s: 0.7, w: 1.05 }, long: { n: 'long', s: 0.6, c: -2 }, droop: { n: 'droop', s: 0.9, y: 2, wr: 1 },
    roman: { n: 'roman', s: 0.6, f: -2, c: 2, t: 2 }, button: { n: 'button', s: 0.2, j: 3, w: 1.04 }, lantern: { n: 'straight', s: 0.4, c: 13, y: 7, o: 5, u: -2 }, double: { n: 'button', s: 0.8, j: 6, dbl: 1, w: 1.14, cheek: 1 },
    sharp: { n: 'point', s: 0.4, pt: 11, c: 3, y: 3, w: 0.94 }, nochin: { n: 'broad', s: 0.9, c: -13, y: -3, o: -5, u: 3 }, chubby: { n: 'button', s: 0.6, j: 8, w: 1.2, c: 3, t: -1, cheek: 1 }, gaunt: { n: 'roman', s: 0.7, w: 0.84, t: 4, y: 6, c: 0, gaunt: 1 },
    dome: { n: 'button', s: 0.8, f: 9, t: 7, w: 1.08, c: -3 }, mouth: { n: 'broad', s: 0.3, u: 6, o: 7, c: 4, y: 3, big: 1 }, buck: { n: 'snub', s: 0.3, u: 5, c: -6, teeth: 1 }, wrinkle: { n: 'droop', s: 0.3, wr: 2, o: 2, gaunt: 1 },
    gum: { n: 'droop', s: 0.7, u: -5, o: -4, c: 9, y: -1, pt: 4, wr: 1 }, ear: { n: 'straight', s: 0.7, e: 1.8, w: 0.96 }, square: { n: 'broad', s: 0.6, c: 8, y: 7, j: 7, w: 1.08, t: -2 }, egg: { n: 'straight', s: 0.8, w: 0.86, t: 7, y: 9, c: 1 },
    moon: { n: 'button', s: 0.3, w: 1.16, j: 5, y: 3, c: 4, f: 2 }, heart: { n: 'point', s: 0.1, w: 0.98, f: 3, t: 3, pt: 4, y: -2 }, brow: { n: 'broad', s: 0.8, b: 7, f: 1, c: 6, y: 3 }, pear: { n: 'bulb', s: 0.2, j: 9, w: 1.12, t: -5, f: -4, c: 4, y: 3, cheek: 1 },
    flat: { n: 'button', s: 0.1, w: 1.02, y: 2, o: 2, u: 2 }, slope: { n: 'long', s: 0, f: -7, t: 1, c: -6, y: 1 },
    // 순한 얼굴: 낮고 둥근 코, 작은 입
    soft: { n: 'soft', s: 0.3, u: -1, o: -1, j: 2, w: 1.02, soft: 1 }, round: { n: 'soft', s: 0.6, u: -1, o: -1, j: 6, w: 1.12, c: 1, y: 1, soft: 1 }, apple: { n: 'button', s: 0, u: -1, o: -1, j: 7, w: 1.12, cheek: 1, c: 1, soft: 1 }, mild: { n: 'soft', s: 0.8, u: -1, o: -1, w: 0.95, t: 3, y: 4, soft: 1 },
    gentle: { n: 'button', s: 0.1, u: -1, o: -1, w: 1, t: 2, y: 2, f: 1, j: 1, soft: 1 }, calm: { n: 'soft', s: 1, u: -1, o: 0, w: 1.06, t: -1, y: 3, c: 3, j: 4, soft: 1 },
    // 어린이
    kround: { n: 'button', s: 0.3, w: 1.1, j: 4, f: 2, kid: 1 }, ksnub: { n: 'snub', s: 0.2, w: 1.05, f: 2, j: 2, kid: 1 }, kdome: { n: 'button', s: 0.1, f: 8, t: 5, w: 1.1, c: -3, kid: 1 }, kchubby: { n: 'button', s: 0.1, j: 9, w: 1.22, c: 2, cheek: 1, kid: 1 },
    kear: { n: 'button', s: 0.5, w: 1, e: 1.7, c: -2, kid: 1 }, kbuck: { n: 'button', s: 0.4, w: 1.04, u: 4, c: -4, teeth: 1, kid: 1 }, kpoint: { n: 'point', s: 0, w: 1.02, f: 3, pt: 2, kid: 1 }, ksmall: { n: 'straight', s: 0, w: 0.94, t: 2, c: -3, kid: 1 }, ksquare: { n: 'broad', s: 0, w: 1.1, j: 5, c: 4, y: 3, kid: 1 },
  };

  /* ---------- 눈·눈썹·입 ---------- */
  const w = (d, x = 2.6) => line(d, x * Z, FL), wf = (d) => P(d, `fill="${L}" ${rim(2 * Z)}`), ball0 = (x, y, r) => dot(x, y, r, L, rim(2.2 * Z)); // 흰자
  const EYES = {
    dot: () => dot(10, -4, 4.1, FL), big: () => ball0(10, -4, 6.6) + dot(12, -4, 2.9), moon: () => w('M3.500,-2 q6,-8 12.500,0', 3), shut: () => w('M3.500,-5 q6,6.500 12.500,0', 3), droop: () => wf('M3,-3 L17,-7.500 C18,1.500 7,4 3,-3Z') + w('M0.500,-2.500 L18,-8.500', 2.6) + dot(11.5, -2.8, 2.3),
    sly: () => wf('M2,-5.500 L17,-4.500 C16,2 5,2 2,-5.500Z') + w('M1,-6.500 L18,-5', 2.4) + dot(13, -3, 2.1), sleepy: () => wf('M3,-4 H17 C17,3 5,3 3,-4Z') + dot(11, -2.5, 2), wide: () => ball0(9, -5, 8) + dot(10, -5, 2.2), lash: () => dot(10.5, -4, 3.4, FL) + w('M7.200,-5.200 C5.800,-5.600 4.600,-5.600 3.200,-5.200 M8,-7.200 C6.800,-8 5.600,-8.200 4.200,-8', 1.8), up: () => ball0(10, -4, 6.4) + dot(11, -7.5, 2.8),
    squint: () => w('M3,-7 L13,-4 L4,-1', 2.8), glass: () => `<circle cx="10" cy="-4" r="8.500" fill="none" stroke="${FL}" stroke-width="${2.6 * Z}"/>` + dot(10, -4, 2.8, FL) + w('M1.500,-5 L-13,-7', 2.4), patch: () => P('M1,-11 H18 L15,3 C10,6 5,4 3,1Z', `fill="${K}" stroke="${L}" stroke-width="${2.2 * Z}"`) + w('M1,-10 L-20,-14 M4,2 L-18,14', 2),
  };
  const BROW = {
    none: () => '', thin: () => w('M3,-12 q7,-5 13,0', 2.4), thick: () => w('M3,-13 q7,-4 13,1', 4.4), angry: () => w('M3,-15 q7,0 13,4', 3.4), sad: () => w('M2,-9 L15,-15', 3.4), raise: () => w('M3,-15 q7,-7 13,-1', 3), one: () => w('M-1,-13 L19,-12', 4.4),
    bushy: () => P('M1,-10 C4,-19 16,-19 28,-15 L22,-11 L25,-7 L15,-9Z', `fill="${L}" stroke="${K}" stroke-width="${2 * Z}"`),
  };
  const wm = (d) => P(d, `fill="${FL}" stroke="${K}" stroke-width="${2.4 * Z}"`);
  const MOUTH = {
    smile: () => w('M8.500,9.500 q4.500,6 10.500,2.500', 2.9), flat: () => w('M9,12.500 h9', 2.8), sad: () => w('M9,15.500 q4,-5 10,-3', 2.6), smirk: () => w('M8,9 q4.500,5.500 11,3.500', 2.6), pout: () => w('M13,12.500 h6', 2.6) + w('M8,17 q4,2 7,1', 2),
    grin: () => wm('M19.500,11 C15.500,11.500 11,11 7,8.500 C9,14.500 14,16.500 19,14.500Z'), open: () => wm('M19.500,11.500 C16,12 12,11.500 8.500,10 C9.500,15 14,17.500 18.500,16Z'), laugh: () => wm('M20,10.500 C15.500,11.500 10,10.500 5.500,7.500 C7,15.500 13.500,19 19.500,16.500Z'),
    shout: () => wm('M19.500,10.500 C16,10.200 12,10.500 9,11 C8,15 11,19 15,19 C18,19 20,15 19.500,10.500Z'), oh: () => oval(18, 13, 3.4, 4.2, 0, FL, `stroke="${K}" stroke-width="${2 * Z}"`), teeth: () => w('M9,10 q4,4 9,2.500', 2.6) + P('M16.500,12 h5 v3.500 q-2.500,1.500 -5,0Z', `fill="${L}" ${rim(1.8 * Z)}`),
    wail: () => wm('M8.500,17 C10,11.500 15,10.500 19.500,11.500 C20,13.500 19.500,15.500 18.800,17 C15.500,14.800 12,15 8.500,17Z'), tongue: () => w('M8,12 q2.500,-3 5,0 t5,0', 2.6),
  };
  const MOOD = {
    happy: ['moon', 'raise', 'smile'], laugh: ['moon', 'raise', 'laugh'], sad: ['droop', 'sad', 'sad'], cry: ['shut', 'sad', 'wail'], angry: ['big', 'angry', 'sad'], shout: ['big', 'angry', 'shout'], scared: ['wide', 'sad', 'oh'], surprise: ['wide', 'raise', 'open'],
    sly: ['sly', 'thin', 'smirk'], sleep: ['shut', 'none', 'flat'], talk: [null, null, 'open'], calm: ['dot', 'none', 'flat'], think: ['up', 'raise', 'pout'], proud: ['shut', 'raise', 'smirk'], dizzy: ['squint', 'sad', 'tongue'],
  };
  Object.assign(MOOD, { smile: [null, null, 'smile'], smirk: ['sly', 'raise', 'smirk'], grin: ['moon', 'raise', 'grin'] });
  const STRONG = new Set(['open', 'laugh', 'shout', 'wail', 'sad', 'pout', 'grin', 'tongue', 'oh']);
  // 크게 볼 때의 눈: 흰자·눈동자·빛
  const bigEye = (e, [lx, ly] = [0, 0]) => {
    if (['shut', 'moon', 'squint'].includes(e)) return EYES[e]() + (e === 'shut' ? w('M4,-1 l-2,3 M8,1.500 l-1,3.500 M13,0 l1,3', 2) : '');
    if (e === 'glass') return `<circle cx="10" cy="-4" r="10" fill="none" stroke="${FL}" stroke-width="1.500"/>${w('M0,-5 L-13,-7', 2.6)}<g transform="translate(2,-.8) scale(.8)">${bigEye('dot', [lx, ly])}</g>`;
    if (e === 'patch') return EYES.patch();
    const s = { big: 1.14, wide: 1.2, up: 1.14 }[e] || 1.05, lid = { droop: 'M0,-4 L18.500,-10', sly: 'M0,-7.500 L18.500,-5.500', sleepy: 'M0,-6 H18' }[e], dy = e === 'up' ? -2 : 0;
    return `<g transform="translate(9.500,-4) scale(${s})"><path d="M-8,0.500 C-6,-8 5,-9 7.500,-1 C6,6.500 -5,7 -8,0.500Z" fill="${L}" ${rim(1.5)}/>${dot(0.8 + lx, -0.6 + ly + dy, 4.9)}${dot(2.5 + lx, -2.6 + ly + dy, 1.9, L)}${dot(-1 + lx, 1.8 + ly + dy, 0.9, L)}</g>${lid ? P(`${lit ? lid.replace(/(L|H)18(\.500)?/, '$115.800') : lid} V-11.500 H0Z`, `fill="${FK}"`) + w(lid, 2.4) : w('M1,-8 C6,-15.500 14,-15 18.500,-8', 1.7)}${e === 'lash' ? w('M2,-7.500 l-4,-3 M5,-10.500 l-3,-4 M9,-12 l-1,-4', 2) : ''}`;
  };

  /* ---------- 머리 모양 ---------- (b 몸 뒤, f 얼굴 위) */
  let hc = INK.dark;
  const H = (d, x = '') => P(d, `${fillOf(hc)} ${x}`), S = (d, x = 2.2) => line(d, x * Z, hc.p), HD = (x, y, r) => dot(x, y, r, hc.f, `stroke="${hc.o}" stroke-width="${f1(hc.w * Z)}"`);
  const ball = (list) => { const bg = list.map(([x, y, r]) => dot(x, y, r + 2.2 * Z, hc.o)).join(''); return bg + list.map(([x, y, r]) => dot(x, y, r, hc.f)).join(''); };
  let tieC = L, PL = 1; // 땋은 머리 끝 색, 길이 배율(작은 아이는 짧게)
  const tie = (x, y, r = 0, s = 1) => G(x, y, P('M-6,-4 H6 L9,16 L0,11 L-9,16Z', `fill="${tieC}" stroke="${K}" stroke-width="2.200"`), s, 1, r);
  const under = 'M-20,-12 C-27,-4 -27,8 -20,14 C-12,14 -9,6 -8,-3 C-8,-9 -10,-14 -20,-12Z';
  const cap = 'M-19,12 C-31,0 -29,-35 2,-35 C19,-35 25,-24 20,-12 C11,-17 -2,-15 -7,-2 C-9,7 -12,13 -19,12Z';
  const plait = (x, y, dx, dy, n0, r = 8.5, n = Math.max(2, Math.round(n0 * PL))) => ball(Array.from({ length: n }, (_, i) => [x + dx * i, y + dy * i, r * (1 - i * 0.05)])) + rep(n - 1, (i) => S(`M${f1(x + dx * (i + 0.5) - r)},${f1(y + dy * (i + 0.5) - 2)} l${r * 1.4},4`, 2)) + tie(x + dx * n, y + dy * n, -dx * 2);
  const HAIR = {
    short: () => H(cap) + S('M-16,-16 C-12,-26 0,-30 10,-28 M-20,-4 C-19,-10 -17,-12 -15,-15'),
    crop: () => H('M-20,9 C-27,-20 -12,-31 4,-31 C14,-31 20,-24 19,-16 C8,-20 -4,-16 -9,-4 C-11,4 -14,9 -20,9Z') + S('M-17,-12 l3,-4 M-9,-22 l4,-2 M2,-26 l4,0', 2),
    part: () => H('M-18,12 C-30,0 -28,-32 -4,-34 C0,-42 24,-42 26,-20 C24,-14 20,-13 18,-15 C8,-16 -4,-14 -7,-2 C-9,7 -12,12 -18,12Z') + S('M-4,-33 C0,-24 10,-22 24,-24'),
    slick: () => H('M-18,16 C-34,8 -32,-24 -8,-32 C8,-38 22,-28 19,-13 C8,-18 -4,-14 -8,-2 C-8,8 -10,16 -18,16Z M-20,12 L-34,18 L-22,0Z') + S('M-24,2 C-22,-16 -4,-26 14,-24 M-20,8 C-18,-6 -8,-18 6,-20'),
    bald: () => '', ring: () => H('M-21,-9 C-29,-2 -30,14 -23,21 C-14,21 -9,10 -8,-2 C-12,-10 -17,-12 -21,-9Z') + S('M-20,-2 L-21,12 M-14,-2 L-16,11', 1.8),
    tuft: () => ball([[-1, -30, 5], [5, -34, 5], [9, -40, 4]]), cowlick: () => H('M-19,10 C-29,0 -28,-32 0,-33 C-4,-44 4,-56 18,-56 C10,-50 8,-42 10,-32 C20,-30 22,-20 20,-13 C10,-18 -2,-14 -7,-2 C-9,6 -12,11 -19,10Z'),
    spiky: () => H('M-18,14 L-34,8 L-24,-2 L-40,-14 L-22,-18 L-30,-36 L-10,-28 L-6,-46 L6,-31 L20,-42 L20,-24 L30,-20 L20,-12 C8,-18 -3,-14 -7,-2 C-9,8 -12,13 -18,14Z'),
    messy: () => H('M-16,16 L-30,20 L-26,8 L-38,4 L-28,-8 L-36,-22 L-22,-22 L-20,-36 L-6,-29 L4,-40 L10,-29 L26,-30 L20,-20 L26,-8 L16,-14 L10,-6 L4,-15 L-2,-4 L-8,-10 C-8,4 -10,12 -16,16Z'),
    bowl: () => H('M-24,2 C-34,-30 -10,-38 4,-37 C24,-36 28,-20 24,-8 L-6,-6 L-8,8 L-22,10Z') + S('M-20,-6 C-8,-10 8,-12 23,-13 M-14,-8 v14'),
    curly: () => ball([[16, -23, 8], [7, -32, 10], [-7, -34, 11], [-20, -26, 11], [-28, -13, 10], [-28, 2, 10], [-21, 13, 9], [-8, -20, 12], [-16, -8, 11]]) + S('M-20,-26 q6,-4 8,3 M-26,-6 q6,-4 7,4 M-4,-32 q7,-3 8,4 M-20,8 q6,-3 7,3'),
    afro: () => H('M18,-14 C30,-26 22,-46 0,-50 C-28,-54 -48,-34 -46,-8 C-44,14 -28,24 -14,20 C-8,14 -8,2 -6,-4 C-2,-14 8,-18 18,-14Z') + S('M-34,-14 q4,-5 8,0 M-26,-32 q4,-5 8,0 M-6,-38 q4,-5 8,0 M-32,4 q4,-5 8,0 M-18,-14 q4,-5 8,0 M8,-30 q4,-5 8,0'),
    puffs: () => H('M-18,8 C-26,-16 -12,-30 4,-30 C16,-29 20,-20 19,-15 C6,-18 -4,-12 -8,0Z') + ball([[-28, -20, 15], [-10, -40, 13]]) + S('M-34,-22 q5,-5 9,0 M-14,-42 q5,-5 9,0 M-28,-12 q5,-5 9,0'),
    cornrow: () => H('M-20,8 C-27,-20 -12,-30 4,-30 C14,-30 20,-24 19,-16 C8,-20 -4,-16 -9,-4 C-11,4 -14,9 -20,8Z') + S('M14,-26 C-2,-27 -18,-18 -22,2 M17,-21 C2,-24 -12,-16 -17,4') + ball([[-24, 12, 5], [-27, 21, 5], [-29, 30, 4.5], [-16, 14, 5], [-18, 24, 5], [-19, 33, 4.5]]),
    locs: () => H(cap) + [[-26, 0, -34, 38], [-19, 8, -25, 46], [-12, 8, -15, 42]].map(([a, b, c, d]) => line(`M${a},${b} L${c},${d}`, 11, hc.o) + line(`M${a},${b} L${c},${d}`, 7.5, hc.f)).join('') + S('M-30,16 l6,2 M-22,24 l6,2 M-16,20 l6,2'),
    page: () => H('M20,-12 C24,-34 0,-39 -14,-32 C-32,-22 -30,6 -34,22 C-26,28 -10,28 -4,20 C-6,4 0,-14 20,-12Z') + S('M8,-30 C-14,-28 -20,-4 -22,20 M-28,-2 L-30,18'),
    bob: () => H('M22,-6 C26,-30 8,-39 -8,-36 C-30,-32 -32,-6 -28,12 C-22,22 -10,16 2,20 C4,6 2,-2 6,-8Z') + S('M20,-10 L6,-11 M-20,-20 C-22,-6 -20,4 -16,12'),
    long: () => H('M20,-12 C20,-35 -14,-39 -27,-19 C-37,4 -30,30 -40,54 C-46,68 -54,74 -60,76 C-40,84 -8,72 -7,32 C-7,10 0,-14 20,-12Z') + S('M-18,-14 C-26,8 -20,34 -34,64 M-6,-22 C-18,4 -10,30 -22,62'),
    straight: () => H('M20,-10 C20,-34 -14,-38 -26,-20 C-34,-2 -32,46 -36,84 L-6,84 C-6,50 -8,24 -6,8 L4,-10Z') + S('M-20,-10 C-26,14 -26,48 -27,80 M-12,2 C-16,28 -15,54 -16,80'),
    wavy: () => H('M20,-12 C22,-36 -12,-41 -28,-22 C-40,-8 -28,6 -36,18 C-46,30 -32,42 -42,54 C-30,66 -4,60 -4,44 C6,34 -8,26 -4,12 C-8,4 4,-12 20,-12Z') + S('M-16,-18 C-28,-2 -14,14 -26,28 C-32,38 -22,46 -28,54'),
    pony: () => A(H('M-18,-22 C-36,-36 -54,-22 -54,-2 C-54,16 -44,26 -50,42 C-34,34 -30,14 -34,0 C-36,-10 -28,-14 -18,-14Z'), { o: [-22, -18], r: [-4, 7] }) + H('M20,-13 C18,-33 -8,-35 -20,-22 C-28,-10 -24,4 -18,8 C-10,2 -2,-14 20,-13Z') + line('M-26,-25 L-20,-11', 6 * Z, tieC) + S('M10,-24 C-2,-24 -12,-20 -18,-14'),
    side: () => H('M20,-13 C18,-33 -8,-35 -20,-20 C-28,-8 -24,6 -18,10 C-10,2 -2,-14 20,-13Z') + A(H('M-16,6 C-28,10 -34,24 -28,40 C-26,50 -30,54 -34,58 C-18,60 -8,46 -10,30 C-10,20 -8,12 -6,8Z') + S('M-18,18 C-22,28 -20,40 -24,50'), { o: [-12, 8], r: [-4, 5] }) + line('M-20,10 L-6,8', 6 * Z, tieC),
    twin: () => H('M20,-13 C18,-33 -8,-35 -20,-20 C-28,-8 -24,6 -18,8 C-10,2 -2,-14 20,-13Z') + A(H('M-20,-10 C-42,-24 -56,-6 -54,12 C-54,24 -60,28 -64,30 C-46,38 -34,22 -34,8 C-34,0 -28,-2 -20,0Z'), { o: [-20, -6], r: [-6, 8] }) + A(H('M0,-28 C-6,-52 -30,-54 -42,-42 C-28,-44 -20,-36 -14,-26Z'), { o: [-6, -28], r: [5, -6] }) + line('M-26,-12 L-20,0 M-14,-30 L-2,-32', 6 * Z, tieC),
    braids: () => H('M20,-12 C18,-33 -10,-36 -22,-18 C-28,-4 -25,8 -19,12 C-9,6 -4,-14 20,-12Z') + S('M12,-24 C-2,-24 -14,-16 -18,0') + A(plait(-20, 16, -4.5, 13, 4), { o: [-18, 10], r: [-4, 7] }) + G(12, -2, '') ,
    braid: () => H('M20,-12 C18,-33 -10,-36 -22,-18 C-28,-4 -26,10 -18,14 C-9,6 -4,-14 20,-12Z') + S('M14,-22 C0,-26 -16,-16 -20,2') + A(plait(-23, 18, -3.4, 14, 6, 8), { o: [-20, 12], r: [-3, 6] }),
    loose: () => H('M19,-12 C22,-34 -8,-38 -20,-27 C-32,-18 -31,0 -30,12 C-30,22 -33,32 -38,42 L-28,40 L-29,51 L-19,43 L-11,48 C-4,34 -10,14 -6,0 L2,-14 L6,-6Z') + S('M-18,-14 C-22,4 -16,20 -20,38'),
    bun: () => H('M20,-12 C19,-33 -9,-37 -22,-20 C-28,-6 -24,8 -17,12 C-9,5 -3,-14 20,-12Z') + HD(-28, 10, 11) + S('M12,-24 C-4,-26 -16,-14 -20,2 M-33,6 q6,-3 10,3'),
    jjok: () => H('M20,-12 C19,-31 -8,-34 -20,-18 C-26,-6 -24,8 -17,12 C-9,5 -3,-14 20,-12Z') + S('M15,-20 C-2,-24 -16,-12 -20,4') + HD(-25, 13, 10) + line('M-40,2 L-10,22', 5.5 * Z, K) + line('M-40,2 L-10,22', 3 * Z, tieC),
    updo: () => H('M20,-12 C20,-30 4,-34 -8,-30 C-26,-24 -26,0 -17,10 C-9,4 -3,-14 20,-12Z') + ball([[-16, -36, 13], [-2, -42, 11], [-26, -24, 11]]) + S('M-24,-40 q8,-6 12,4 M-8,-48 q8,-2 8,6 M-32,-28 q8,-4 10,4'),
    high: () => H('M20,-12 C20,-32 -8,-36 -20,-20 C-27,-6 -24,6 -17,10 C-9,4 -3,-14 20,-12Z') + HD(-10, -44, 13) + line('M-18,-32 Q-8,-36 2,-34', 5 * Z, tieC) + S('M-17,-46 q7,-6 12,2'),
    knot: () => H('M20,-13 C18,-31 -8,-34 -20,-18 C-26,-6 -22,8 -16,10 C-10,2 -4,-15 20,-13Z') + H('M-7,-29 C-14,-40 -10,-50 -2,-50 C7,-50 9,-40 4,-29Z') + line('M-9,-31 H6', 4 * Z, tieC) + line('M-22,-10 C-10,-20 6,-20 20,-15', 3 * Z, L),
    bun2: () => H('M20,-13 C18,-31 -8,-34 -20,-18 C-26,-6 -22,8 -16,10 C-10,2 -4,-15 20,-13Z') + HD(-22, -30, 10) + HD(7, -36, 10) + line('M-22,-20 l8,-6 M2,-28 l9,1', 4 * Z, tieC),
    chonmage: () => H('M-20,10 C-28,-2 -26,-14 -18,-20 C-12,-16 -9,-6 -9,2 C-10,8 -14,12 -20,10Z') + H('M-20,-18 C-24,-30 -20,-38 -10,-38 L10,-36 C14,-34 14,-29 10,-29 L-8,-28 L-12,-20Z') + line('M-22,-24 L-12,-25', 3.4 * Z, tieC),
    shimada: () => H('M21,-10 C28,-30 12,-40 0,-34 C-8,-56 -34,-54 -34,-38 C-42,-26 -40,0 -26,14 C-16,18 -10,12 -8,2 C-4,-10 8,-14 21,-10Z') + S('M0,-34 C-10,-30 -22,-32 -33,-37 M-32,-8 C-22,-2 -14,-2 -8,0') + line('M-24,-50 L2,-46', 4 * Z, tieC) + dot(8, -36, 5, L, `stroke="${K}" stroke-width="2"`),
    gajra: () => H('M20,-12 C19,-33 -9,-37 -22,-20 C-28,-6 -24,8 -17,12 C-9,5 -3,-14 20,-12Z') + HD(-28, 8, 12) + rep(7, (i) => dot(-28 + Math.cos(i * 0.9) * 13, 8 + Math.sin(i * 0.9) * 13, 3.6 * (Z < 1 ? 0.9 : 1), L)) + S('M16,-18 C0,-26 -16,-14 -20,4'),
    ringlet: () => H('M20,-12 C20,-34 -12,-39 -25,-20 C-30,-6 -26,4 -20,8 L-6,6 C-6,-4 4,-14 20,-12Z') + [[-28, -1], [-18, 1], [-8, 0]].map(([x, d]) => ball(Array.from({ length: 5 }, (_, i) => [x + d * i + (i % 2) * 2, 10 + i * 9, 6 - i * 0.4]))).join('') + S('M-22,8 l8,3 M-32,16 l7,3 M-22,26 l8,3 M-12,17 l8,3 M-32,34 l7,3 M-12,36 l7,3', 2),
    wig: () => H('M20,-12 C24,-36 -6,-42 -22,-28 C-34,-16 -30,2 -24,8 L-8,8 C-8,-4 4,-16 20,-12Z') + ball([[-18, 4, 6], [-18, 14, 6]]) + H('M-26,18 C-38,26 -36,42 -30,52 L-20,46 C-18,34 -18,26 -18,20Z') + line('M-32,18 h16', 6 * Z, K) + S('M14,-26 C-4,-32 -20,-20 -24,-4 M-24,4 h12 M-24,14 h12'),
    tonsure: () => H('M-22,-14 C-31,-6 -30,12 -18,15 C-8,14 -7,4 -7,-2 C0,-10 10,-14 21,-10 C22,-18 18,-21 14,-20 C2,-16 -12,-16 -22,-14Z'),
    twobraid: () => H('M20,-12 C18,-31 -10,-34 -22,-18 C-28,-4 -26,8 -18,12 C-9,6 -4,-14 20,-12Z') + S('M16,-16 C2,-24 -14,-14 -20,2') + A(plait(-24, 18, -3, 14, 5, 7), { o: [-20, 12], r: [-2, 4] }) + plait(-9, 20, 1.5, 14, 5, 7),
    andes: () => H('M20,-12 C18,-31 -10,-34 -22,-18 C-28,-4 -26,8 -18,12 C-9,6 -4,-14 20,-12Z') + A(plait(-22, 18, -2, 13, 7, 6), { o: [-20, 12], r: [-2, 4] }),
    under: () => H(under), wisp: () => S('M-14,-18 C-12,-34 -2,-38 6,-34 M-8,-22 C-6,-32 4,-34 10,-30', 0).replaceAll(hc.p, K) + line('M-14,-20 C-14,-36 -2,-40 8,-35 M-6,-24 C-4,-34 6,-36 14,-31', 3 * Z, K) + H('M-21,-6 C-27,2 -28,14 -22,20 C-14,20 -10,10 -9,-1 C-12,-7 -17,-9 -21,-6Z') + S('M-19,0 L-20,12 M-14,0 L-16,10', 1.8),
  };
  // 머리를 덮는 쓰개 아래에서는 부피가 큰 머리를 눌러 줌
  const FLAT = new Set(['bald', 'ring', 'tonsure', 'page', 'bob', 'long', 'straight', 'side', 'braid', 'braids', 'bun', 'jjok', 'twobraid', 'andes', 'loose', 'ringlet', 'wig', 'locs', 'cornrow', 'gajra', 'under']);
  const underHat = (h) => (FLAT.has(h) ? h : h === 'curly' || h === 'afro' || h === 'puffs' ? 'curlyU' : h === 'wavy' ? 'long' : h === 'pony' || h === 'twin' ? 'side' : 'under');
  HAIR.curlyU = () => ball([[-24, -10, 9], [-29, 2, 9], [-22, 12, 9], [-14, 2, 9]]);

  /* ---------- 수염 ---------- */
  let bc = INK.dark;
  const B = (d) => P(d, fillOf(bc)), BS = (d, x = 2) => line(d, x * Z, bc.p);
  const BEARD = {
    none: () => '', goatee: () => B('M10,20 C18,18 22,18 24,17 C28,28 26,42 20,54 C14,46 8,34 10,20Z') + BS('M17,25 C19,34 19,40 19,46'), stache: () => (lit ? P('M23,8 C16,6 6,9 0,18.500 C8,17 17,16 24,12.500 C26,11 25,8.500 23,8Z', `fill="${bc.f}" stroke="${K}" stroke-width="${1.8 * Z}"`) : P('M22.500,8.500 C16,6.500 6,9 0,18.500 C8,14.500 17,14.500 22.500,8.500Z', `fill="${L}"`)),
    pencil: () => line('M12,9.500 C18,7 24,8 28,9.500', 3.6 * Z, FL), kaiser: () => B('M4,8 C2,0 -4,2 -3,8 C0,18 14,18 21,12 C28,18 40,12 40,2 C39,-4 33,-3 34,2 C32,9 26,8 21,7 C15,6 9,12 4,8Z'),
    walrus: () => B('M6,11 C11,6 18,6 23,8.500 C29,10 30,19 27,29 C25,23 23,18.500 20,16.500 C13,18 7,26 1,32 C0,23 2,15 6,11Z') + BS('M17,10 C11,12.500 7,18 5,24', 1.8), short: () => B('M-8,8 C0,15 10,13 22,11 C32,22 24,40 10,40 C-6,38 -14,20 -8,8Z'),
    bushy: () => B('M-18,0 C-8,12 4,8 24,8 L34,16 L30,24 L38,34 L28,38 L28,50 L16,48 L10,58 L0,50 L-10,54 L-12,42 L-22,38 L-18,26 L-26,18Z') + BS('M0,20 L-4,36 M12,20 L12,40 M22,18 L26,32'), full: () => B('M-18,-2 C-6,14 8,9 24,9 C40,24 32,48 18,52 C12,60 2,58 -4,50 C-16,48 -26,20 -18,-2Z') + BS('M-6,18 C-6,30 -2,38 2,44 M12,18 C14,30 14,40 12,48'),
    long: () => B('M-12,6 C2,15 12,11 24,10 C36,34 32,70 14,98 C-4,72 -22,32 -12,6Z') + BS('M2,26 C4,46 8,62 13,78 M15,24 C20,42 19,60 17,72'), wide: () => B('M-17,2 C0,15 12,10 24,10 C46,30 46,66 40,84 L26,76 L14,92 L0,78 L-14,86 C-26,62 -28,24 -17,2Z') + BS('M-6,24 C-10,44 -8,56 -8,68 M8,22 V72 M22,22 C28,40 28,54 28,64'),
    mutton: () => B('M-12,-4 C-4,-4 -2,0 -1,6 C2,14 8,14 12,16 C12,26 4,34 -6,32 C-18,26 -18,6 -12,-4Z') + BS('M-8,8 L-10,20 M0,18 L-2,26'), fork: () => B('M-6,10 C4,16 14,12 23,11 C32,26 34,44 38,58 C28,56 20,44 16,34 C12,46 4,56 -6,58 C2,44 -8,26 -6,10Z'), three: () => line('M14,9 C22,10 30,18 32,34 M8,22 C6,34 8,44 12,54 M20,24 C22,34 22,44 18,56', 4 * Z, K) + line('M16,8 C20,9 23,12 24,16', 2 * Z, L),
    braided: () => B('M-10,8 C0,15 12,12 23,11 C30,22 24,34 12,36 C-2,34 -12,22 -10,8Z') + ball([[12, 40, 6], [12, 50, 5.6], [12, 60, 5]]) + tie(12, 68, 0, 0.8), stubble: () => rep(9, (i) => dot(-6 + (i % 5) * 5.5, 16 + Math.floor(i / 5) * 5, 1.3, FL)),
  };
  const GOAT = new Set(['stache', 'pencil', 'kaiser', 'walrus', 'goatee', 'mutton', 'three', 'stubble', 'none']); // 입이 보이는 수염

  /* ---------- 모자·쓰개 ---------- */
  let tc = INK.dark;
  const T = (d, x = '') => P(d, `${fillOf(tc)} ${x}`), V = (d, x = 3) => line(d, x * Z, tc.p), TD = (x, y, r) => dot(x, y, r, tc.f, `stroke="${tc.o}" stroke-width="${f1(tc.w * Z)}"`), TE = (x, y, a, b, r = 0) => oval(x, y, a, b, r, tc.f, `stroke="${tc.o}" stroke-width="${f1(tc.w * Z)}"`);
  const HAT = {
    none: () => '',
    // 한국
    gat: () => T('M-19,-20 L-15,-60 H18 L22,-20Z') + T('M-58,-15 Q2,-32 62,-15 Q2,-8 -58,-15Z') + V('M-17,-27 H20') + line('M-9,-10 Q-2,14 9,24', 2.2 * Z, FL), biggat: () => T('M-18,-20 L-14,-54 H17 L21,-20Z') + T('M-80,-10 Q2,-36 84,-10 Q2,-4 -80,-10Z') + V('M-17,-27 H20') + line('M-9,-10 Q-2,14 9,24', 2.2 * Z, FL),
    paeraengi: () => T('M-24,-14 C-22,-46 22,-46 25,-14Z') + T('M-44,-12 Q2,-24 46,-12 Q2,-4 -44,-12Z') + V('M-20,-22 H22 M-14,-34 H16', 2.4), satgat: () => T('M-66,2 L2,-58 L70,2 Q2,-10 -66,2Z') + V('M2,-54 L-34,-6 M2,-54 L-6,-9 M2,-54 L20,-8 M2,-54 L48,-4', 2.4),
    jeongja: () => T('M-23,-10 L-27,-40 L-14,-34 L-12,-56 L2,-46 L16,-56 L17,-34 L30,-40 L24,-10Z') + V('M-22,-16 H23 M-16,-32 L-14,-20 M2,-42 V-20 M19,-32 L17,-20', 2.6), tanggeon: () => T('M-22,-11 C-24,-34 -16,-46 -4,-46 L2,-36 C14,-38 21,-28 22,-12Z') + V('M-21,-17 H21', 2.6),
    samo: () => TE(-44, -28, 20, 8, 10) + TE(46, -28, 20, 8, -10) + T('M-23,-10 C-26,-30 -24,-60 -8,-62 C6,-63 8,-50 9,-36 C21,-36 25,-24 23,-10Z') + V('M-22,-16 H22 M-17,-33 C-6,-38 4,-38 13,-34', 2.6), chorip: () => T('M-15,-19 L-12,-46 H14 L18,-19Z') + T('M-42,-15 Q2,-29 46,-15 Q2,-7 -42,-15Z') + V('M-13,-25 H16') + limb([[14, -40], [30, -64]], 4),
    band: () => line('M-23,-9 L20,-15', 9 * Z, K) + line('M-23,-9 L20,-15', 6 * Z, L) + P('M-20,-14 L-44,-8 L-40,2 L-22,-6Z M-22,-8 L-38,10 L-30,14 L-18,-4Z', `fill="${L}" stroke="${K}" stroke-width="${2.4 * Z}"`), towel: () => T('M-26,2 C-32,-30 -8,-39 6,-35 C22,-32 26,-20 23,-9 L-6,-6 L-34,20 L-44,10Z') + V('M-22,-12 Q0,-22 20,-19 M-24,2 L-38,14', 2.4),
    jokduri: () => T('M-16,-20 L-23,-44 Q2,-56 25,-44 L18,-20Z') + [-14, 1, 16].map((x, i) => TD(x, i === 1 ? -59 : -54, 5)).join('') + V('M-19,-40 Q2,-49 21,-40', 2.6) + dot(1, -31, 5, tc.p), jobawi: () => T('M22,-8 C24,-34 -4,-41 -18,-28 C-32,-14 -30,16 -24,28 C-14,32 2,26 2,14 C-8,8 -4,-10 22,-8Z') + V('M-24,-10 C-20,-4 -18,12 -18,24', 2.4) + TD(3, -37, 5), bokgeon: () => T('M-24,-2 C-32,-32 -12,-39 -4,-42 C-2,-55 12,-52 9,-41 C20,-36 26,-24 23,-11 C6,-15 -4,-13 -7,0 L-12,22 L-20,64 L-48,58 C-36,32 -26,12 -24,-2Z') + V('M-24,-8 C-26,14 -34,38 -38,56', 2.2),
    gulle: () => T('M22,-9 C20,-34 -6,-39 -20,-26 C-30,-14 -26,4 -24,12 C-16,8 -8,4 -6,-4 C2,-12 12,-12 22,-9Z') + V('M-22,-10 C-6,-20 10,-20 21,-15 M-10,-32 C-14,-22 -18,-10 -18,6 M4,-35 C4,-28 6,-22 8,-18', 2.6) + TD(-2, -39, 5) + T('M-24,8 L-38,34 L-28,32 L-24,42 L-16,12Z'), jeonrip: () => T('M-20,-15 C-20,-44 22,-44 22,-15Z') + T('M-48,-10 Q2,-30 50,-10 Q2,-4 -48,-10Z') + V('M-19,-22 Q2,-28 21,-22') + P('M4,-40 C20,-62 44,-58 54,-34 C42,-46 26,-44 10,-36Z', `fill="${tc.f === K ? K : tc.f}" stroke="${L}" stroke-width="${2 * Z}"`),
    ikseon: () => T('M-28,-22 C-46,-30 -44,-54 -34,-62 C-34,-48 -28,-40 -16,-38Z M-16,-34 C-36,-48 -30,-68 -20,-74 C-22,-62 -14,-52 -4,-50Z') + T('M-23,-10 C-26,-34 -22,-62 -6,-64 C6,-65 8,-52 9,-38 C21,-38 25,-24 23,-10Z') + V('M-22,-16 H22 M-17,-33 C-6,-39 4,-39 13,-36', 2.6),
    // 서양
    straw: () => T('M-22,-13 C-24,-44 22,-48 23,-17Z') + T('M-56,-8 C-34,-22 28,-26 56,-12 C34,-7 -20,-3 -56,-8Z') + V('M-21,-20 C-8,-25 10,-26 22,-22'), floppy: () => T('M-22,-12 C-24,-46 18,-50 23,-16Z') + T('M-58,8 C-44,-20 -20,-20 0,-20 C26,-22 40,-14 54,2 C34,-8 14,-10 -4,-8 C-26,-8 -40,0 -58,8Z') + V('M-22,-18 C-8,-24 10,-25 22,-21', 4), felt: () => T('M-22,-12 C-26,-36 -14,-50 -2,-48 C10,-46 22,-34 23,-15Z') + T('M-38,-4 C-22,-20 10,-26 50,-8 C30,-9 -10,-10 -38,-4Z') + V('M-22,-17 C-8,-23 10,-23 22,-19') + T('M-8,-22 C-20,-42 -36,-62 -58,-62 C-54,-42 -30,-26 -8,-22Z') + V('M-16,-30 L-46,-54', 2),
    cap: () => T('M-27,-6 C-36,-34 -4,-46 14,-35 C26,-30 28,-22 26,-14 L42,-8 C30,-3 14,-12 -27,-6Z') + V('M-24,-10 C-6,-16 12,-17 27,-13', 2.6), scarf: () => T('M22,-14 C10,-40 -22,-36 -29,-8 C-31,6 -36,16 -48,24 L-20,24 C-8,28 4,32 12,29 C-3,14 -4,-10 22,-14Z') + V('M-26,-4 C-24,8 -26,16 -34,22', 2.2) + T('M4,26 L16,40 L4,42 L-4,30Z'), kerchief: () => T('M20,-13 C16,-36 -14,-37 -23,-18 L-36,-10 L-46,8 L-30,4 L-36,20 L-20,4 C-8,-8 6,-13 20,-13Z') + V('M-24,-8 L-34,4', 2.4),
    hood: () => T('M20,-18 C8,-44 -26,-52 -50,-38 C-36,-28 -34,-8 -32,12 C-30,28 -18,32 4,30 C-8,14 -8,-10 20,-18Z') + V('M-26,-24 C-26,-6 -24,8 -20,20', 2.4), cone: () => T('M-22,-12 C-16,-20 14,-24 22,-14 L-10,-86Z') + V('M-20,-17 C-6,-24 10,-24 20,-19') + TD(-10, -88, 7), jester: () => T('M22,-12 C28,-34 44,-40 54,-20 C36,-54 10,-46 2,-32 C-8,-58 -44,-54 -52,-20 C-40,-34 -28,-24 -24,-8 C-8,-17 8,-18 22,-12Z') + TD(54, -17, 6) + TD(-52, -17, 6) + V('M2,-31 V-18', 2.4),
    crown: () => T('M-20,-13 L-28,-50 L-12,-34 L0,-58 L12,-35 L29,-48 L22,-13Z') + TD(-28, -51, 5) + TD(0, -60, 5.5) + TD(29, -50, 5) + V('M-21,-18 C-6,-23 8,-23 22,-19') + dot(0, -31, 4.5, tc.p), coronet: () => T('M-20,-14 L-24,-36 L-13,-27 L-4,-42 L5,-28 L17,-38 L21,-15Z') + V('M-20,-18 C-6,-23 8,-23 20,-19'), tiara: () => T('M-10,-23 L-10,-39 L-1,-32 L6,-48 L12,-32 L22,-36 L20,-14Z') + dot(6, -30, 3, tc.p), laurel: () => line('M-23,-4 C-18,-20 4,-26 20,-15', 4 * Z, tc.o) + [[-24, -4, 14], [-22, -14, 34], [-14, -23, 58], [-3, -27, 80], [8, -26, 102], [18, -19, 124]].map(([x, y, r]) => TE(x, y, 4.2, 9.5, r)).join(''),
    helm: () => T('M-24,22 C-32,-8 -22,-40 0,-43 C22,-41 30,-14 28,4 L22,26 C6,30 -10,30 -24,22Z') + line('M2,-7 H28', 6 * Z, L) + V('M3,-20 V20 M12,6 v6 M19,5 v6', 2.6) + T('M-2,-42 C-10,-72 -50,-70 -58,-30 C-46,-42 -30,-38 -8,-34Z'), greek: () => T('M28,-34 C14,-72 -42,-68 -52,-24 C-56,0 -52,14 -60,30 C-40,26 -30,6 -26,-12 C-16,-34 6,-40 28,-34Z') + V('M8,-55 L5,-42 M-12,-58 L-9,-44 M-30,-51 L-22,-38 M-44,-34 L-31,-26 M-50,-12 L-35,-10', 2.6) + T('M-26,22 C-32,-8 -26,-36 2,-39 C22,-38 26,-18 25,-10 L6,-12 L8,2 L16,2 L14,26 L4,20 L-6,28Z'),
    top: () => T('M-20,-18 L-24,-72 C-10,-78 14,-78 26,-72 L22,-18Z') + T('M-40,-14 C-20,-26 24,-28 42,-16 C24,-10 -20,-8 -40,-14Z') + V('M-20,-28 C-6,-33 10,-33 22,-29', 4.5), bowler: () => T('M-23,-16 C-26,-52 24,-54 25,-18Z') + T('M-38,-16 C-28,-10 -20,-14 0,-18 C20,-20 30,-16 40,-20 C34,-8 -28,-2 -38,-16Z') + V('M-22,-23 C-8,-29 10,-29 23,-25'), tricorn: () => T('M-20,-24 C-20,-54 22,-56 24,-28Z') + T('M34,-8 C38,-18 42,-28 52,-42 C40,-38 28,-34 14,-20Z') + T('M-50,-44 C-40,-26 -12,-36 20,-22 L36,-6 C6,-10 -36,-6 -50,-44Z') + V('M-43,-33 C-32,-22 -8,-28 18,-16 L27,-9 M46,-34 C41,-29 38,-22 35,-14', 2.6) + dot(-14, -22, 4.2, tc.p), fedora: () => T('M-22,-15 C-24,-36 -20,-50 -8,-46 C0,-42 6,-50 16,-46 C24,-42 22,-28 24,-17Z') + T('M-40,-10 C-20,-20 20,-24 44,-14 C26,-8 -20,-6 -40,-10Z') + V('M-21,-22 C-6,-28 10,-28 22,-24', 4),
    bonnet: () => T('M-30,6 C-40,-34 -4,-42 10,-36 L32,-40 C40,-24 36,-6 26,2 C22,-14 8,-18 -4,-10 C-10,0 -12,14 -8,22 C-20,24 -28,18 -30,6Z') + V('M10,-36 C2,-28 -2,-18 -5,-9 M30,-34 C32,-22 30,-12 26,-4', 2.4), beret: () => T('M-30,-14 C-48,-30 -20,-46 4,-42 C26,-40 30,-22 20,-14 C6,-19 -12,-18 -30,-14Z') + V('M-24,-17 C-8,-22 8,-22 19,-18', 2.6) + limb([[-6, -42], [-8, -50]], 4), night: () => T('M23,-11 C16,-40 -20,-48 -38,-26 C-50,-8 -44,12 -52,26 C-38,26 -30,12 -25,-5 C-8,-15 8,-17 23,-11Z') + TD(-52, 31, 8) + V('M-23,-9 C-8,-18 8,-20 21,-16') + V('M-26,-30 C-20,-24 -18,-18 -18,-12 M-40,-10 L-28,-8', 2.4), sailor: () => T('M-22,-14 L-32,-32 C-14,-44 20,-44 34,-32 L22,-14Z') + V('M-22,-19 C-6,-24 10,-24 22,-19 M-30,-31 C-10,-37 14,-37 32,-31', 2.4) + T('M-22,-14 L-38,8 L-30,10 L-18,-8Z'),
    wimple: () => T('M22,-14 C20,-34 -4,-42 -20,-28 C-36,-10 -34,30 -46,62 L-10,56 L4,36 C-6,14 -6,-12 22,-14Z') + V('M20,-20 C4,-26 -16,-14 -20,10 C-22,28 -26,42 -32,54', 2.4), beanie: () => T('M-24,-6 C-28,-42 22,-46 23,-12Z') + V('M-23,-13 C-8,-19 10,-20 22,-18 M-12,-34 V-20 M0,-38 V-21 M12,-34 V-21', 2.6) + TD(-2, -42, 8), ball: () => T('M-24,-8 C-28,-40 22,-44 22,-14 L48,-10 C44,-4 26,-8 14,-10Z') + V('M-22,-12 C-8,-17 8,-18 22,-15 M-2,-37 C-6,-30 -7,-22 -7,-17', 2.4) + TD(-1, -38, 3),
    witch: () => T('M-22,-14 C-18,-44 -14,-70 -46,-92 C-8,-90 16,-56 22,-18Z') + T('M-54,-6 C-26,-24 22,-28 50,-12 C24,-8 -24,-1 -54,-6Z') + V('M-20,-22 C-8,-27 8,-27 20,-24', 4),
    // 서아시아·인도
    turban: () => T('M-28,-6 C-42,-24 -30,-46 -4,-48 C22,-50 36,-30 24,-12 C8,-17 -10,-14 -28,-6Z') + V('M-30,-16 C-14,-34 6,-34 26,-20 M-24,-34 C-8,-40 14,-36 28,-26 M-30,-10 C-16,-24 -2,-26 10,-24', 2.4), pagri: () => T('M-26,0 C-40,14 -34,36 -44,58 L-24,54 C-20,34 -14,18 -14,2Z') + T('M-26,-6 C-38,-22 -28,-42 -4,-46 C20,-48 32,-30 23,-13 C8,-18 -8,-15 -26,-6Z') + T('M2,-44 L-6,-66 L6,-58 L16,-66 L14,-44Z') + V('M-28,-18 L16,-42 M-22,-10 L26,-32', 2.6), kufiya: () => T('M22,-14 C20,-34 -6,-41 -21,-27 C-35,-10 -30,26 -46,56 L-20,62 L-4,40 C-10,20 -8,-10 22,-14Z') + V('M-18,-16 C-26,10 -24,34 -34,54 M-8,-6 C-14,16 -14,34 -18,54', 2.4) + line('M-25,-17 C-10,-29 8,-30 21,-21', 8 * Z, tc.o) + line('M-25,-17 C-10,-29 8,-30 21,-21', 4.6 * Z, tc.p === L ? L : K), fez: () => T('M-20,-14 L-15,-48 H16 L21,-16Z') + V('M-18,-22 H20', 2.4) + line('M0,-48 C-14,-52 -24,-46 -26,-26', 3.4 * Z, K) + oval(-26, -20, 3.5, 7), hijab: () => T('M20,-13 C20,-36 -8,-42 -22,-26 C-36,-8 -28,18 -38,40 C-20,54 14,54 26,34 L12,26 C-4,16 -6,-10 20,-13Z') + V('M10,-22 C-10,-18 -14,2 -4,22 C4,32 14,34 24,32 M-24,0 C-22,16 -26,28 -30,38', 2.4), veil: () => T('M12,-28 C-4,-40 -24,-32 -28,-14 C-38,10 -38,54 -52,92 L-14,86 C-14,50 -10,20 -10,-2 C-6,-14 2,-20 12,-28Z') + V('M-22,-10 C-28,18 -28,52 -38,86', 2.4) + V('M8,-26 C-6,-20 -14,-8 -15,8 C-17,34 -18,60 -20,82', 2.4),
    // 중국·일본·초원
    guan: () => T('M-10,-28 C-12,-46 10,-46 10,-28Z') + line('M-22,-34 L22,-34', 4 * Z, K) + V('M-8,-30 H9 M0,-42 V-31', 2.2), putou: () => T('M-22,-12 C-24,-30 -14,-36 -10,-36 C-12,-56 12,-56 10,-35 C20,-32 23,-22 22,-13Z') + V('M-20,-18 C-6,-23 8,-23 21,-19 M-10,-36 C-4,-32 4,-32 10,-35', 2.6) + T('M-20,-18 L-50,-26 L-52,-16 L-20,-12Z'), dongpa: () => T('M-20,-12 L-20,-58 H14 L16,-12Z') + T('M-26,-10 L-26,-38 L-4,-32 L20,-40 L22,-12Z') + V('M-22,-17 H20 M-4,-32 V-17', 2.4), douli: () => T('M-54,-2 C-30,-14 -10,-34 0,-46 C10,-34 32,-14 56,-4 C30,-12 -28,-10 -54,-2Z') + V('M0,-42 L-26,-12 M0,-42 V-12 M0,-42 L28,-13', 2.2),
    phoenix: () => T('M-20,-14 C-30,-40 -18,-52 -4,-54 L2,-68 L10,-54 C26,-50 30,-32 22,-14Z') + T('M-20,-34 C-38,-44 -44,-32 -44,-12 C-38,-24 -30,-24 -20,-20Z') + V('M-20,-19 C-6,-24 10,-24 22,-19', 2.8) + [[-10, -36], [2, -42], [14, -36], [2, -30]].map(([x, y]) => dot(x, y, 3.6, tc.p)).join('') + limb([[24, -22], [27, 2]], 3) + dot(27, 5, 4), eboshi: () => T('M-20,-14 C-26,-44 -22,-72 -4,-76 C12,-74 18,-44 20,-16Z') + V('M-19,-20 C-6,-25 8,-25 19,-21 M-14,-40 C-6,-48 2,-46 8,-40', 2.6), kasa: () => T('M-52,-12 C-40,-34 40,-38 54,-14 C30,-19 -28,-18 -52,-12Z') + V('M-30,-26 C-10,-32 14,-32 34,-26', 2.4) + line('M-10,-12 L4,24', 2.2 * Z, FL), fur: () => T('M-20,-24 C-16,-52 16,-54 20,-28Z') + T('M-32,-6 C-40,-28 -10,-34 4,-32 C26,-32 34,-22 26,-10 C8,-16 -12,-14 -22,-4 C-20,10 -22,24 -28,30 C-40,24 -36,6 -32,-6Z') + V('M-24,-22 l5,8 M-10,-28 l3,9 M6,-29 l1,9 M20,-25 l-2,8 M-34,2 l9,2 M-34,14 l9,1', 2.4) + TD(0, -51, 5), kalpak: () => T('M-26,-14 L-14,-62 C-4,-68 8,-68 16,-62 L27,-16 C10,-10 -10,-9 -26,-14Z') + V('M-24,-22 C-8,-17 10,-18 25,-24 M-2,-64 L-4,-22', 2.8),
    // 아프리카·아메리카·북극
    gele: () => T('M-26,-4 C-54,-20 -48,-56 -20,-58 C-14,-72 22,-72 26,-52 C46,-44 36,-18 22,-12 C6,-18 -10,-14 -26,-4Z') + V('M-24,-10 C-34,-28 -30,-44 -16,-54 M-14,-14 C-18,-34 -8,-50 12,-62 M4,-17 C2,-32 12,-44 28,-46', 2.8), wrap: () => T('M-24,-2 C-34,-26 -20,-38 4,-36 C22,-34 26,-20 21,-11 C6,-17 -10,-14 -24,-2Z') + T('M4,-34 C-4,-56 20,-60 18,-44 C32,-52 36,-34 18,-30Z') + V('M-24,-12 C-10,-26 6,-28 20,-22', 2.6), kufi: () => T('M-23,-10 L-21,-36 C-8,-42 12,-42 20,-36 L22,-14 C8,-19 -8,-18 -23,-10Z') + V('M-22,-16 C-6,-23 10,-23 22,-20 M-20,-27 L-14,-34 L-8,-27 L-2,-36 L4,-28 L10,-36 L16,-28', 2.4), fila: () => T('M-23,-10 C-24,-30 -30,-44 -44,-50 C-24,-58 14,-54 22,-34 L22,-14 C8,-19 -8,-18 -23,-10Z') + V('M-22,-16 C-6,-23 10,-23 22,-20 M-24,-42 C-10,-40 6,-36 20,-30', 2.6), isicholo: () => T('M-20,-13 L-44,-54 C-20,-68 26,-68 46,-54 L21,-14 C6,-20 -8,-19 -20,-13Z') + V('M-42,-52 C-18,-42 22,-42 44,-52 M-22,-20 C-8,-26 8,-26 24,-21', 3),
    chullo: () => T('M22,-10 C24,-34 8,-44 -2,-58 C-12,-42 -30,-32 -26,-6 C-26,8 -22,18 -14,24 C-8,16 -8,4 -6,-4 C2,-12 12,-13 22,-10Z') + V('M-25,-13 C-10,-22 8,-23 22,-18 M-20,-22 L-14,-29 L-7,-23 L0,-31 L7,-24 L14,-30', 2.6) + TD(-2, -60, 7) + limb([[-15, 22], [-16, 44]], 4) + TD(-16, 48, 5), montera: () => T('M-46,-20 C-20,-12 24,-12 48,-22 C44,-34 24,-36 0,-36 C-24,-36 -46,-32 -46,-20Z') + V('M-40,-23 C-16,-17 20,-17 42,-24', 2.6) + rep(5, (i) => limb([[-36 + i * 8, -16], [-37 + i * 8, -6]], 3)), feather: () => T('M-20,-16 C-34,-30 -46,-54 -42,-74 C-28,-60 -18,-36 -14,-18Z') + V('M-19,-22 L-37,-60', 2) + line('M-23,-8 C-10,-17 6,-19 20,-15', 9 * Z, K) + line('M-23,-8 C-10,-17 6,-19 20,-15', 6 * Z, L) + line('M-18,-11 L18,-16', 3 * Z, K, `stroke-dasharray="${4} ${6}"`), parka: () => T('M12,-36 C-10,-50 -38,-34 -38,-4 C-38,16 -30,32 -12,37 L8,35 C-12,20 -12,-16 12,-36Z') + line('M16,-34 C-10,-24 -12,16 8,33', 12 * Z, K) + line('M16,-34 C-10,-24 -12,16 8,33', 8.5 * Z, L, `stroke-dasharray="${2} ${8.5 * Z + 1}"`),
  };
  const FULL = new Set(['hood', 'helm', 'greek', 'hijab', 'jobawi', 'wimple', 'parka', 'kufiya', 'scarf', 'bonnet', 'bokgeon', 'night', 'gulle']); // 머리카락을 거의 덮는 것
  const LOW = new Set(['none', 'band', 'tiara', 'laurel', 'guan', 'jokduri', 'veil', 'feather', 'kerchief']); // 머리 모양이 그대로 보이는 것

  // 머리 하나(머리 가운데가 원점)
  // 벌린 입이 수염 위에 놓이면 수염 짙기에 맞춤
  const mouthOn = (m, beard) => { const old = [FK, FL, lit]; if (!GOAT.has(beard)) { lit = bc.f !== K; [FK, FL] = lit ? [L, K] : [K, L]; } const out = (MOUTH[m] || MOUTH.smile)(); [FK, FL, lit] = old; return out; };
  const head = (o, big = false) => {
    setSkin(o.skin);
    const F = typeof o.face === 'object' ? o.face : FACES[o.face] || FACES.plain, m = MOOD[o.mood] || [];
    const grey = o.grey ?? o.white, spec = o.eyes === 'glass' || o.eyes === 'patch';
    // mood 와 함께 따로 적은 것이 이김: mood 뒤에 적었거나, cast 가 뽑은 바탕과 다르거나, 뚜렷한 입(open·laugh…). 인물의 타고난 눈·눈썹(먼저 적은 것)은 mood 를 따름
    const ks = Object.keys(o), own = (n) => o[n] && (!o.mood || (o.base?.[n] ? o[n] !== o.base[n] : ks.indexOf(n) > ks.indexOf('mood')) || (n === 'mouth' && STRONG.has(o[n]) && o.base?.mouth !== o.mouth));
    const eye = spec || own('eyes') ? o.eyes : m[0] || o.eyes || 'dot', brow = own('brow') ? o.brow : m[1] && o.brow !== 'bushy' ? m[1] : o.brow || 'none', mouth = own('mouth') ? o.mouth : m[2] || o.mouth || (F.teeth ? 'teeth' : F.big ? 'grin' : 'smile');
    const hat = HAT[o.hat] ? o.hat : 'none', ww = F.w || 1, tt = F.t || 0, beard = BEARD[o.beard] ? o.beard : 'none';
    hc = ink(o.hairC || (grey ? 'light' : 'dark')); bc = ink(o.beardC || (grey ? 'light' : 'dark')); tc = ink(o.hatC || (o.red === 'hat' ? 'red' : 'dark')); tieC = o.red === 'tie' ? RED : L;
    const hairN = hat === 'none' || LOW.has(hat) ? o.hair || 'short' : FULL.has(hat) ? 'bald' : underHat(o.hair || 'short');
    const lift = (s, f = 0.55) => (ww === 1 && !tt ? s : `<g transform="translate(0,${f1(-tt * f)}) scale(${f1(ww * 10) / 10},1)">${s}</g>`);
    const closed = hat === 'helm', e = F.e || 1, bare = ['bald', 'ring', 'crop', 'wisp', 'tonsure', 'chonmage', 'under', 'short', 'part', 'cornrow', 'tuft', 'knot'].includes(hairN) && !FULL.has(hat);
    const ear = (!bare && e < 1.5) || ['gat', 'biggat'].includes(hat) ? '' : e > 1.4 ? `<g transform="translate(${-8 * ww},0) rotate(-14) scale(${e * 0.56})">${P('M4,8 C-2,14 -16,6 -16,-6 C-16,-16 0,-18 4,-6Z', `fill="${FK}" stroke="${FL}" stroke-width="${2.4 * Z}"`)}${line('M-10,-6 C-8,-11 -2,-9 -2,-3 C-2,2 -6,3 -6,6', 2 * Z, FL)}</g>` : big ? P('M-1,8 C-6,15 -14,8 -13,-1 C-13,-10 -2,-11 0,-3Z', `fill="${FK}" stroke="${FL}" stroke-width="1.500"`) + line('M-9,-1 C-8,-6 -3,-5 -4,0 C-4,4 -7,4 -6,7', 1.2, FL) : line('M-3,5 C-8,9 -13,3 -11,-3 C-9,-7 -4,-5 -4,-1', 2.2, FL);
    const wr = F.wr || o.old ? w(`M5,3 q5,1 6,5${(F.wr || 0) > 1 || o.old ? ' M-3,-5 l5,2 M-3,-1 l5,0' : ''}`, 2) + (hat === 'none' && (F.wr || 0) > 1 ? w('M6,-19 q5,-2 9,1', 2) : '') : '';
    const extra = (F.cheek ? w('M0,9 q3.500,-3.500 7,-0.500', 1.9) : '') + (F.gaunt ? w('M2,5 C6,9 5,14 2,18', 2.2) : '') + (o.blush || (lit && (F.kid || F.cheek) && o.blush !== false) ? (lit ? dot(2.5, 7.5, o.blush ? 4 : 2.8, RED) : dot(5, 5, 4.6, RED)) : '') + (o.freckle ? dot(4, 4, 1.5, FL) + dot(8, 6, 1.5, FL) + dot(11, 3, 1.5, FL) : '') + (o.mole ? dot(4, 13, 2, FL) : '')
      + (big ? (F.kid || F.soft || (lit && !['hawk', 'long', 'droop', 'roman', 'bulb'].includes(F.n)) ? '' : line('M22,5.500 q2.500,-1.500 4,0.500', 1.2, FL)) : '');
    const showM = GOAT.has(beard) || ['open', 'laugh', 'shout', 'oh', 'wail', 'grin'].includes(mouth);
    const tear = o.mood === 'cry' ? A(P('M12,2 C16,8 15,12 12,12 C9,12 8,8 12,2Z', `fill="${L}" ${rim(1.8 * Z)}`), { t: [[0, 0], [1, 7]] }) : '';
    return P(profile(F), `fill="${FK}" stroke="${FL}" stroke-width="${(lit ? 3 : 2.2) * Z}"`) + lift((HAIR[hairN] || HAIR.short)()) + ear
      + (closed ? '' : (big ? bigEye(eye, o.look) : EYES[eye] ? EYES[eye]() : EYES.dot()) + (big && !['shut', 'moon', 'squint'].includes(eye) ? `<g transform="translate(0,-3.500)">${(BROW[brow] || BROW.none)()}</g>` : (BROW[brow] || BROW.none)()) + wr + extra + tear)
      + (closed ? '' : ['stache', 'kaiser', 'pencil', 'walrus', 'three'].includes(beard) ? `<g transform="translate(0,${beard === 'three' ? 0 : 5})">${(MOUTH[mouth] || MOUTH.smile)()}</g>` + BEARD[beard]() : BEARD[beard]() + (showM ? mouthOn(mouth, beard) : '')) + (o.earring ? `<circle cx="-7" cy="13" r="4.500" fill="none" stroke="${o.earring === 'red' ? RED : FL}" stroke-width="${2.4 * Z}"/>` : '')
      + `<g transform="translate(0,${{ gat: -4, biggat: -4, satgat: -8, chorip: -3, paeraengi: -3, douli: -5, floppy: -4 }[hat] || 0})">${lift(HAT[hat](), 0.8)}</g>`;
  };

  /* ---------- 몸집 ---------- */
  // H 엉덩이 높이, T 윗몸 길이, sh·ch·wa·hp 어깨·가슴·허리·엉덩이 반폭, be 배, hu 등, aw·al 팔 굵기·길이, lw 다리 굵기, hs 머리 크기, nk 목, lean 늘 굽은 정도
  const b = (H, T, sh, ch, wa, hp, aw, al, lw, hs, nk, x = {}) => ({ H, T, sh, ch, wa, hp, aw, al, lw, hs, nk, be: 0, hu: 0, lean: 0, nf: 2, ...x });
  const BODY = {
    norm: b(96, 94, 30, 33, 30, 32, 17, 88, 20, 1.25, 9), fat: b(70, 104, 40, 52, 62, 58, 23, 82, 30, 1.36, 0, { be: 10, nf: 6 }), thin: b(108, 96, 21, 19, 15, 18, 10.5, 94, 11, 1.14, 18), tall: b(136, 104, 27, 27, 23, 25, 14, 108, 16, 1.14, 14), short: b(50, 80, 35, 39, 41, 41, 20, 66, 26, 1.5, 0),
    strong: b(94, 108, 56, 52, 35, 32, 28, 98, 27, 1.08, 3, { nf: 6 }), bent: b(84, 84, 26, 29, 27, 29, 14, 88, 16, 1.24, 4, { hu: 14, lean: 32, nf: 8 }), belly: b(82, 98, 27, 31, 34, 32, 16, 82, 17, 1.24, 5, { be: 38, lean: -4 }), slight: b(100, 82, 19, 18, 15, 20, 11.5, 78, 13, 1.2, 12), pear: b(76, 88, 23, 28, 42, 54, 15, 78, 24, 1.26, 4, { be: 6 }),
    stocky: b(76, 94, 45, 45, 42, 40, 23, 80, 28, 1.3, 0, { nf: 5 }), lanky: b(130, 76, 23, 21, 18, 20, 11.5, 116, 13, 1.2, 14), stoop: b(116, 96, 24, 25, 22, 24, 13, 100, 15, 1.2, 8, { hu: 9, lean: 14, nf: 10 }), giant: b(150, 150, 62, 64, 58, 54, 34, 140, 40, 1.7, 4, { be: 10, nf: 8 }), small: b(74, 74, 23, 24, 23, 25, 14, 68, 16, 1.2, 6),
    baby: b(16, 32, 16, 19, 22, 23, 11, 27, 14, 1.02, 0), kid4: b(28, 38, 17, 19, 21, 21, 10.5, 33, 13, 1.2, 0), kid8: b(50, 48, 18, 19, 18, 19, 10.5, 46, 12, 1.2, 3), kid12: b(74, 60, 20, 20, 17, 19, 11, 60, 12, 1.14, 7),
  };
  const bodyOf = (o) => {
    const B0 = typeof o.body === 'object' ? { ...BODY.norm, ...o.body } : BODY[o.body] || BODY.norm, g = o.girth || 1, t = o.height || 1, m = { ...B0 };
    for (const n of ['sh', 'ch', 'wa', 'hp', 'aw', 'lw']) m[n] *= n === 'aw' || n === 'lw' ? 1 + (g - 1) * 0.7 : g;
    for (const n of ['H', 'T', 'al']) m[n] *= t;
    m.hs *= (o.head || 1) * (m.S < 75 ? 1.08 : 1.15); // 표정이 모래에서도 읽히게
     m.S = m.H + m.T; m.hy = -(m.S + m.nk + 21 * m.hs); m.small = m.S < 150; m.z = m.S < 100 ? 0.72 : m.S < 150 ? 0.8 : 1;
    return m;
  };

  /* ---------- 옷 ---------- */
  // low 아래(pants 곧은 바지·baggy 발목 묶은 바지·wide 통 넓은 바지·knee 무릎 바지·bare 맨다리·skirt 치마·자락), hem 자락 끝 높이, fl 자락 벌어짐, shape bell·a·col, hi 치마허리 높이(0~1),
  // flap 웃옷이 허리 아래로 내려온 길이(엉덩이 높이에 견준 비율), ff 그 벌어짐, sl 소매(slim·tube·wide·bell·short·none·puff), sw 소매 늘어짐, col 깃, mid 허리, over 덧옷, ft 신발, tc·lc 위·아래 짙기, fold 주름
  const WEAR = {
    // 한국
    jeogori: { low: 'baggy', flap: 0.1, ff: 1.12, sl: 'tube', col: 'kr', ft: 'kr' }, durumagi: { low: 'skirt', robe: 1, hem: 16, fl: 1.65, shape: 'a', sl: 'tube', col: 'krlong', ft: 'kr', fold: 'front' }, dopo: { low: 'skirt', robe: 1, hem: 14, fl: 1.8, shape: 'a', sl: 'wide', sw: 42, col: 'kr', mid: 'cord', ft: 'kr', fold: 'front' }, chima: { low: 'skirt', hem: 7, fl: 2.25, shape: 'bell', hi: 0.38, one: 1, gor: 1, sl: 'tube', col: 'krshort', ft: 'kr' },
    chima2: { low: 'skirt', hem: 20, fl: 1.85, shape: 'bell', hi: 0.42, one: 1, gor: 0.7, sl: 'tube', col: 'krshort', ft: 'straw' }, dangui: { low: 'skirt', hem: 5, fl: 2.4, shape: 'bell', flap: 0.36, ff: 1.35, tail: 1, sl: 'wide', sw: 18, col: 'krshort', gor: 1, ft: 'kr', fold: 'fold' }, gwanbok: { low: 'skirt', robe: 1, hem: 9, fl: 1.8, shape: 'col', sl: 'wide', sw: 34, col: 'round', mid: 'hoop', badge: 1, ft: 'boot', fold: 'fold2' }, work: { low: 'knee', flap: 0.12, ff: 1.15, sl: 'short', col: 'kr', ft: 'straw', mid: 'rope' }, baeja: { low: 'baggy', flap: 0.08, ff: 1.05, sl: 'tube', col: 'vest', ft: 'kr' }, saekdong: { low: 'baggy', flap: 0.12, ff: 1.15, sl: 'tube', stripe: 1, col: 'kr', ft: 'kr' }, saekchima: { low: 'skirt', hem: 9, fl: 2.3, shape: 'bell', hi: 0.4, one: 1, gor: 0.8, sl: 'tube', stripe: 1, col: 'krshort', ft: 'kr' },
    // 서양 중세
    tunic: { low: 'pants', flap: 0.42, ff: 1.45, sl: 'slim', col: 'slit', mid: 'belt', ft: 'boot' }, doublet: { low: 'hose', flap: 0.26, ff: 1.6, puffy: 1, sl: 'puff', col: 'ruff', ft: 'point', button: 1 }, gown: { low: 'skirt', hem: 3, fl: 2.3, shape: 'a', train: 34, sl: 'bell', sw: 40, col: 'low', mid: 'point', ft: 'shoe', fold: 'fold' }, kirtle: { low: 'skirt', hem: 12, fl: 2, shape: 'bell', sl: 'slim', col: 'lace', mid: 'belt', ft: 'shoe', fold: 'fold2' }, monk: { low: 'skirt', hem: 10, fl: 1.55, shape: 'col', sl: 'wide', sw: 26, col: 'hood', mid: 'rope', ft: 'sandal', fold: 'fold2' }, rag: { low: 'skirt', hem: 30, fl: 1.7, shape: 'a', ragged: 1, sl: 'short', col: 'slit', ft: 'bare' }, armor: { low: 'pants', flap: 0.24, ff: 1.45, sl: 'slim', col: 'plate', mid: 'belt', pad: 1, ft: 'boot' }, royal: { low: 'skirt', hem: 5, fl: 1.95, shape: 'a', sl: 'bell', sw: 26, col: 'fur', mid: 'belt', over: 'cape', ft: 'shoe', fold: 'front' },
    // 서양 근대
    tailcoat: { low: 'slimp', flap: 0.62, ff: 1.05, tails: 1, sl: 'slim', col: 'lapel', button: 1, ft: 'shoe' }, waistcoat: { low: 'knee', flap: 0.06, ff: 1, sl: 'puff', col: 'waistcoat', ft: 'buckle' }, crinoline: { low: 'skirt', hem: 5, fl: 3.1, shape: 'bell', sl: 'puff', col: 'low', mid: 'point', ft: 'shoe', fold: 'fold' }, bustle: { low: 'skirt', hem: 5, fl: 1.7, shape: 'a', bustle: 26, train: 14, sl: 'slim', col: 'high', button: 1, ft: 'boot', fold: 'fold2' }, overalls: { low: 'pants', sl: 'tube', col: 'overall', ft: 'boot', tc: 'light' }, sailor: { low: 'wide', flap: 0.08, ff: 1.1, sl: 'tube', col: 'sailor', ft: 'shoe' }, pinafore: { low: 'skirt', hem: 0.34, fl: 2, shape: 'bell', sl: 'puff', col: 'apron', mid: 'belt', ft: 'shoe', apronOn: 1 }, coat: { low: 'pants', flap: 0.72, ff: 1.5, sl: 'tube', col: 'lapel', button: 1, mid: 'belt', ft: 'boot' }, shirt: { low: 'pants', sl: 'tube', col: 'susp', ft: 'boot', tc: 'light' },
    // 그리스
    chiton: { low: 'bare', flap: 0.46, ff: 1.45, sl: 'none', col: 'drape', mid: 'belt', ft: 'sandal', fold: 'fold' }, himation: { low: 'skirt', hem: 11, fl: 1.4, shape: 'col', sl: 'none', col: 'himation', ft: 'sandal', fold: 'fold' }, peplos: { low: 'skirt', hem: 8, fl: 1.45, shape: 'col', flap: 0.16, ff: 1.2, sl: 'none', col: 'pins', mid: 'belt', ft: 'sandal', fold: 'fold' },
    // 서아시아
    thawb: { low: 'skirt', robe: 1, hem: 9, fl: 1.4, shape: 'col', sl: 'bell', sw: 14, col: 'placket', ft: 'sandal', tc: 'light', lc: 'light' }, bisht: { low: 'skirt', hem: 9, fl: 1.4, shape: 'col', sl: 'wide', sw: 24, col: 'placket', over: 'open', ft: 'sandal', fold: 'fold2' }, kaftan: { low: 'skirt', hem: 7, fl: 1.8, shape: 'a', sl: 'bell', sw: 32, col: 'kaftan', mid: 'sash', ft: 'curl', fold: 'front' }, sirwal: { low: 'balloon', flap: 0.04, ff: 1, sl: 'puff', col: 'openvest', mid: 'sash', ft: 'curl' },
    // 인도
    sari: { low: 'skirt', hem: 7, fl: 1.6, shape: 'col', sl: 'short', col: 'sari', ft: 'bare', fold: 'pleat', trim: 'hem' }, kurta: { low: 'pants', flap: 0.6, ff: 1.2, sl: 'tube', col: 'placket', ft: 'curl' }, dhoti: { low: 'dhoti', sl: 'short', col: 'angav', ft: 'sandal', lc: 'light' }, lehenga: { low: 'skirt', hem: 8, fl: 2.5, shape: 'a', sl: 'short', col: 'dupatta', ft: 'curl', fold: 'fold2', trim: 'band' }, sherwani: { low: 'slimp', flap: 0.7, ff: 1.3, sl: 'slim', col: 'stand', button: 1, mid: 'sash', ft: 'curl' },
    // 중국·일본
    hanfu: { low: 'skirt', hem: 8, fl: 1.75, shape: 'a', sl: 'wide', sw: 56, col: 'cross', mid: 'sash', ft: 'cloth', fold: 'front' }, ruqun: { low: 'skirt', hem: 5, fl: 2, shape: 'a', hi: 0.4, sl: 'wide', sw: 46, col: 'cross', ribbon: 1, ft: 'cloth', fold: 'fold' }, changshan: { low: 'skirt', robe: 1, hem: 16, fl: 1.35, shape: 'col', sl: 'tube', col: 'mandarin', ft: 'cloth', slit: 1 }, tang: { low: 'wide', flap: 0.22, ff: 1.2, sl: 'tube', col: 'frog', ft: 'cloth' },
    kimono: { low: 'skirt', hem: 7, fl: 1.2, shape: 'tube', sl: 'box', sw: 48, col: 'kimono', mid: 'obi', ft: 'geta', slit: 1 }, hakama: { low: 'skirt', hem: 9, fl: 1.8, shape: 'a', sl: 'box', sw: 34, col: 'kimono', mid: 'sash', ft: 'geta', fold: 'pleat' }, happi: { low: 'slimp', flap: 0.3, ff: 1.25, sl: 'box', sw: 18, col: 'kimono', mid: 'sash', ft: 'geta' }, deel: { low: 'pants', flap: 0.66, ff: 1.45, sl: 'tube', col: 'deel', mid: 'sash', ft: 'curl' },
    // 아프리카
    boubou: { low: 'skirt', hem: 9, fl: 1.95, shape: 'a', sl: 'wide', sw: 72, col: 'boubou', ft: 'sandal', fold: 'fold2' }, wrapper: { low: 'skirt', hem: 12, fl: 1.35, shape: 'tube', hi: 0.24, sl: 'none', col: 'bead', ft: 'bare', trim: 'band' }, dashiki: { low: 'pants', flap: 0.4, ff: 1.35, sl: 'bell', sw: 22, col: 'boubou', ft: 'sandal' }, shuka: { low: 'bare', flap: 0.42, ff: 1.3, sl: 'none', col: 'himation', ft: 'sandal', trim: 'check' }, kanga: { low: 'skirt', hem: 14, fl: 1.5, shape: 'col', sl: 'short', col: 'round', mid: 'sash', ft: 'sandal', trim: 'hem' },
    // 안데스·북아메리카·북극
    poncho: { low: 'pants', sl: 'tube', col: 'none', over: 'poncho', ft: 'sandal' }, pollera: { low: 'skirt', hem: 0.3, fl: 2.5, shape: 'bell', sl: 'tube', col: 'pin', over: 'lliclla', ft: 'sandal', trim: 'band' }, fringe: { low: 'pants', flap: 0.36, ff: 1.3, sl: 'tube', col: 'fringe', tassel: 1, ft: 'mocc' }, fringed: { low: 'skirt', hem: 0.22, fl: 1.5, shape: 'a', sl: 'bell', sw: 14, col: 'fringe', tassel: 1, mid: 'belt', ft: 'mocc' }, parka: { low: 'pants', flap: 0.42, ff: 1.4, sl: 'tube', furry: 1, col: 'none', ft: 'muk', mitt: 1 },
    // 현대
    tee: { low: 'pants', flap: 0.05, ff: 1.05, sl: 'short', col: 'round', ft: 'sneak' }, hoodie: { low: 'pants', flap: 0.1, ff: 1.1, sl: 'tube', col: 'hoodie', ft: 'sneak' }, suit: { low: 'pants', flap: 0.22, ff: 1.12, sl: 'tube', col: 'suit', ft: 'shoe' }, shorts: { low: 'bare', flap: 0.36, ff: 1.12, split: 1, sl: 'short', col: 'round', ft: 'sneak' }, dressm: { low: 'skirt', hem: 0.42, fl: 1.9, shape: 'a', sl: 'short', col: 'round', mid: 'belt', ft: 'shoe' }, skirtm: { low: 'skirt', hem: 0.36, fl: 1.5, shape: 'a', sl: 'tube', col: 'collar', ft: 'shoe', tc: 'light' }, jacket: { low: 'pants', flap: 0.08, ff: 1.05, sl: 'tube', col: 'zip', ft: 'sneak' }, trench: { low: 'pants', flap: 0.74, ff: 1.45, sl: 'tube', col: 'lapel', button: 1, mid: 'belt', ft: 'shoe' }, bodysuit: { low: 'bloom', sl: 'short', col: 'round', ft: 'bare' },
  };
  // 신발: 발목 가운데 x, 바닥 y
  const FOOT = {
    kr: () => P('M-10,-12 H10 C12,-8 18,-8 23,-14 C28,-8 24,0 16,0 H-12Z') + cut('M-9,-12 C-2,-7 6,-7 11,-10', 2), straw: () => P('M-10,-11 H9 L23,-6 q5,6 0,6 H-12Z') + cut('M0,-10 l8,8 M10,-9 l-4,8', 2), boot: () => P('M-11,-32 H11 L11,-11 L24,-8 q7,8 0,8 H-12Z') + cut('M-11,-31 H11', 2.4), shoe: () => P('M-9,-14 H9 L22,-7 q6,7 0,7 H-11Z') + cut('M-9,-13 H9', 2), buckle: () => P('M-9,-14 H9 L22,-8 q6,8 0,8 H-11Z') + cut('M-9,-13 H9 M8,-9 h7 v5 h-7Z', 2),
    point: () => P('M-9,-14 H8 C18,-8 28,-8 38,-12 C34,-2 24,0 14,0 H-11Z') + cut('M-9,-13 H9', 2), curl: () => P('M-10,-13 H8 C18,-6 26,-8 28,-18 C36,-16 32,0 18,0 H-11Z') + cut('M-9,-12 H8', 2), sandal: () => P('M-7,-16 H7 L20,-7 q5,5 0,5 H-9Z M-11,-3 H24 V1 H-11Z') + cut('M-8,-4 L8,-12 M8,-3 L14,-9', 2), bare: () => P('M-7,-16 H6 L20,-7 q6,7 0,7 H-9Z') + cut('M17,-6 v5', 1.8), cloth: () => P('M-10,-10 H9 L22,-7 q5,7 0,7 H-11Z') + cut('M-10,-3 H24', 2), geta: () => P('M-8,-18 H8 L20,-12 q4,5 0,5 H-9Z M-12,-8 H25 V-4 H-12Z M-7,-5 h6 v6 h-6Z M10,-5 h6 v6 h-6Z') + cut('M8,-16 L16,-9', 2), mocc: () => P('M-10,-20 H10 L22,-7 q5,7 0,7 H-11Z') + cut('M-10,-13 L-4,-18 L2,-12 L8,-17', 2), muk: () => P('M-13,-34 H13 L12,-12 L24,-9 q7,9 0,9 H-14Z') + cut('M-13,-30 H13', 5), sneak: () => P('M-10,-16 H8 L22,-9 q6,9 0,9 H-12Z') + cut('M-11,-4 H25 M4,-13 l4,4 M9,-11 l4,4', 2),
  };
  const footAt = (kind, x, y, z) => lit && kind === 'bare' ? `<g transform="translate(${f1(x)},${f1(y)}) scale(${f1(z * 100) / 100})" fill="${L}" stroke="${K}" stroke-width="2.600">${FOOT.bare().replaceAll(L, K)}</g>` : `<g transform="translate(${f1(x)},${f1(y)}) scale(${f1(z * 100) / 100})">${(FOOT[kind] || FOOT.shoe)()}</g>`;
  // 깃·앞섶(목 아래 가운데가 원점, 어른 크기). q 는 선, W 반폭 비율
  const COL = {
    none: () => '', krshort: (q) => q('M3,-1 L-11,30 M3,-1 L17,26', 3.4), kr: (q) => q('M3,-1 L-9,32 M3,-1 L21,27', 3) + q('M7,30 C-1,46 4,60 -3,82 M7,30 C16,44 12,58 18,70', 3.2), krlong: (q) => q('M3,-1 L-9,34 M3,-1 L22,30', 3) + q('M9,34 C2,52 6,72 0,104 M9,34 C18,52 14,70 20,88', 3.4), vest: (q) => q('M3,-1 L-8,30 M3,-1 L18,26 M4,30 V92 M-20,10 C-15,40 -17,70 -19,92 M22,12 C17,40 19,70 21,92', 2.8), round: (q) => q('M-12,3 Q4,16 16,3', 2.8),
    slit: (q) => q('M-10,2 Q4,9 14,2 M4,7 V28', 2.6), low: (q) => q('M-15,4 C-8,24 14,24 19,4', 2.8), lace: (q) => q('M-14,5 C-8,16 12,16 17,5 M-2,22 L10,32 M10,22 L-2,32 M-2,38 L10,48 M10,38 L-2,48 M-2,54 L10,64', 2.4), ruff: (q) => q('M-20,1 q5,7 9,0 q5,7 9,0 q5,7 9,0 q5,7 9,0', 5), hood: (q) => q('M-18,4 C-8,26 14,26 20,4 M-16,0 C-22,14 -20,26 -12,34', 2.8),
    plate: (q) => q('M4,4 C12,28 12,54 8,80 M-26,44 C-18,54 -4,56 6,50 M-28,78 C-12,86 12,86 30,78', 2.8), fur: (q) => q('M-16,3 C-10,20 14,20 19,3', 8) + q('M4,20 V94', 7), lapel: (q) => q('M-6,0 L6,40 L20,2 M6,40 V94 M-6,0 L-14,20 L-4,20 M20,2 L24,20 L15,22', 2.6), waistcoat: (q) => q('M-8,0 L4,30 L17,0 M4,30 V84 M-20,12 C-16,40 -18,66 -18,84 L4,94 L24,84 C22,60 20,36 22,12', 2.8), high: (q) => q('M-9,2 H13 M-12,10 q8,8 26,0', 2.6),
    overall: () => P('M-14,34 H18 V92 H-16Z M-14,2 L-9,34 H-3 L-7,0Z M16,2 L12,34 H18 L22,4Z', `fill="${K}"`) + dot(-7, 40, 3.2, L) + dot(13, 40, 3.2, L) + cut('M-4,52 H10 V66 H-4Z', 2.4), sailor: (q) => q('M-20,12 L4,34 L22,12 M-15,8 L4,26 L18,8', 2.6) + q('M4,34 L-4,52 M4,34 L12,52', 5), apron: () => P('M-8,16 H15 L17,92 H-10Z M-8,18 L-14,0 M15,18 L19,2', `fill="${L}" stroke="${K}" stroke-width="2.600"`), susp: () => line('M-13,3 C-10,34 -14,64 -16,92 M17,3 C14,34 18,64 20,92', 5, K) + line('M3,3 V92', 2, K),
    drape: (q) => q('M14,2 C2,26 -14,46 -28,60 M20,16 C8,40 -8,62 -22,78', 2.6), himation: (q) => q('M18,3 C4,34 -14,58 -30,72 M24,14 C12,46 -6,74 -26,90 M27,34 C20,62 8,80 -8,94', 3), pins: (q) => q('M-14,4 C-6,18 14,18 18,4', 2.6) + q('M-14,5 h.1 M18,5 h.1', 7), placket: (q) => q('M-10,2 Q4,8 14,2 M1,6 V48 H9 V6', 2.4) + q('M5,18 h.1 M5,32 h.1', 4), kaftan: (q) => q('M-10,2 L4,30 L16,2 M4,30 V94 M-3,18 V94', 2.6), openvest: (q) => q('M-16,3 C-6,30 -8,60 -14,88 M20,3 C12,30 14,60 22,88', 4),
    sari: (q) => q('M20,2 C6,34 -10,58 -32,78', 7) + q('M12,1 C-2,26 -16,44 -30,56 M26,22 C14,50 -4,74 -22,92', 2.4), angav: (q) => q('M-8,2 L18,40 M15,2 L4,22 M18,40 l-8,12 M18,40 l6,14', 2.8), dupatta: (q) => q('M-22,8 C-4,40 14,62 32,84', 6) + q('M-14,3 C2,30 18,48 32,60', 2.4), stand: (q) => q('M-9,1 V8 M13,1 V8 M-10,9 Q3,14 14,9 M3,12 V94', 2.6), cross: (q) => q('M-9,0 L17,46 M15,0 L-1,28 M-14,5 L10,50', 2.8), mandarin: (q) => q('M-9,8 Q3,13 13,8 M3,11 C10,18 20,22 26,30', 2.6) + q('M3,14 h.1 M13,22 h.1 M23,33 h.1 M27,54 h.1 M27,76 h.1', 5.5), frog: (q) => q('M-9,6 Q3,11 13,6 M3,9 V94', 2.4) + q('M-6,24 H12 M-6,44 H12 M-6,64 H12 M-6,84 H12', 3.6),
    kimono: (q) => q('M-8,0 L14,50 M14,0 L0,26 M-15,4 L8,54', 3), deel: (q) => q('M-9,5 Q3,10 13,5 M3,8 C-4,24 -18,28 -28,34', 5), boubou: (q) => q('M-9,2 L4,40 L17,2', 3) + q('M4,46 C-8,48 -8,64 4,66 C16,64 16,48 4,46 M-10,34 C-16,44 -14,54 -8,58 M18,34 C24,44 22,54 16,58', 2.6), bead: (q) => q('M-14,3 C-6,14 14,14 18,3 M-18,8 C-8,23 16,23 22,8', 3.4) , pin: (q) => q('M-10,2 Q3,10 14,2', 2.6), fringe: (q) => q('M-9,2 L4,24 L16,2', 2.8) + q('M-26,26 H30', 2.6) + q('M-22,28 v11 M-14,28 v12 M-6,28 v11 M2,28 v12 M10,28 v11 M18,28 v12 M26,28 v11', 2.6),
    hoodie: (q) => q('M-14,3 C-8,18 14,18 18,3 M0,14 V34 M8,14 V34', 2.8) + q('M-14,62 H22 L26,84 H-18Z', 2.4), suit: (q) => P('M-6,0 L5,44 L17,0Z', `fill="${L}"`) + P('M3,4 h5 l3,28 l-5,10 l-5,-10Z', `fill="${K}"`) + q('M5,44 V94 M-6,0 L5,46 L17,0', 2.6) + q('M-14,34 h8', 2.4), collar: () => line('M-8,1 L2,12 L6,2 M6,2 L14,12 L17,1 M5,12 V90', 2.6, K), zip: (q) => q('M-9,7 Q3,13 14,7 M3,10 V94 M-20,54 h12 M12,54 h12', 2.8),
  };

  /* ---------- 팔 ---------- */
  const bend = (a, sh, len) => {
    const [dx, dy] = [a[0] - sh[0], a[1] - sh[1]], d = Math.hypot(dx, dy) || 1, h = Math.sqrt(Math.max(0, len * len - d * d)) * 0.62;
    let n = [-dy / d, dx / d];
    if (n[1] < -0.15 || (Math.abs(n[1]) <= 0.15 && n[0] > 0)) n = [-n[0], -n[1]];
    return [sh, [sh[0] + dx / 2 + n[0] * h, sh[1] + dy / 2 + n[1] * h], a];
  };
  const armS = (p, m, W, i, item) => {
    const [s, e, h] = p.map((q) => q.map(f1)), aw = m.aw, z = m.z, sl = W.sl || 'tube', dir = h[0] >= s[0] ? 1 : -1;
    const dx = h[0] - e[0], dy = h[1] - e[1], n = Math.hypot(dx, dy) || 1, ux = dx / n, uy = dy / n, d = `M${s} Q${e} ${h}`;
    const near = (r) => [h[0] - ux * r, h[1] - uy * r], cuff = (r, sw, c, hw = aw * 0.5) => { const [x, y] = near(r); return line(`M${f1(x - uy * hw)},${f1(y + ux * hw)} L${f1(x + uy * hw)},${f1(y - ux * hw)}`, sw, c); };
    const hand = W.mitt ? dot(h[0], h[1], aw * 0.72, K) : dot(h[0], h[1], aw * 0.55, FK, rim(2.8 * z)), skinArm = (t, e = 4.4) => line(d, t + (lit ? 5.6 * z : e), FL) + line(d, t, FK), stroke = (t) => line(d, t + (i.f === K ? 4.4 : 6), i.o) + line(d, t, i.f);
    let out;
    if (['wide', 'bell', 'box'].includes(sl)) {
      const sw = (W.sw || 30) * (m.S / 190), [a, c] = near(aw * 0.55), mx = (s[0] + e[0]) / 2, my = (s[1] + e[1]) / 2, t = sl === 'bell' ? 0.55 : 1;
      const back = sl === 'box' ? `L${f1(a + dir * 3)},${f1(c + sw)} L${f1(a - dir * aw * 1.5)},${f1(c + sw)} Q${f1(mx)},${f1(my + aw)} ${f1(s[0] - dir * aw * 0.5)},${f1(s[1] + aw)}` : `L${f1(a + dir * 4 * t)},${f1(c + sw)} Q${f1(e[0] * 0.7 + mx * 0.3)},${f1(e[1] + sw * 0.75 * t + aw * 0.6)} ${f1(s[0] - dir * aw * 0.5)},${f1(s[1] + aw * 1.1)}`;
      out = skinArm(aw * 0.8, 4) + hand + P(`M${f1(s[0] - dir * aw * 0.4)},${f1(s[1] - aw * 0.45)} Q${f1(e[0])},${f1(e[1] - aw * 0.75)} ${f1(a)},${f1(c - aw * 0.6)} ${back}Z`, `fill="${i.f}" stroke="${i.o}" stroke-width="${i.w + 0.4}"`) + line(`M${f1(a - dir * 5 * z)},${f1(c + 1)} L${f1(a - dir * (sl === 'box' ? 1 : 0) - dir * 4 * z)},${f1(c + sw - 5)}`, 2.6 * z, i.p);
    } else if (sl === 'none' || sl === 'short') {
      const t = aw * 0.84; out = lit ? dot(h[0], h[1], aw * 0.52, FK, rim(5.6 * z)) + skinArm(t) + dot(h[0], h[1], aw * 0.52, FK) : skinArm(t) + dot(h[0], h[1], aw * 0.52);
      if (sl === 'short') { const q = [(s[0] + e[0]) / 2 + (h[0] - s[0]) * 0.06, (s[1] + e[1]) / 2 + (h[1] - s[1]) * 0.06], x = e[0] - s[0], y = e[1] - s[1], r = Math.hypot(x, y) || 1, v = aw * 0.72; out += line(`M${s} L${q.map(f1)}`, aw * 1.25 + (i.f === K ? 4 : 6), i.o, 'stroke-linecap="butt"') + line(`M${s} L${q.map(f1)}`, aw * 1.25, i.f, 'stroke-linecap="butt"') + dot(s[0], s[1], aw * 0.62, i.f) + line(`M${f1(q[0] - (y / r) * v)},${f1(q[1] + (x / r) * v)} L${f1(q[0] + (y / r) * v)},${f1(q[1] - (x / r) * v)}`, 2.8 * z, i.f === K ? L : K); }
    } else out = stroke(sl === 'slim' ? aw * 0.86 : aw) + (i.f === K || lit ? hand : dot(h[0], h[1], aw * 0.56)) + cuff(aw * 0.75, (W.furry ? 6 : 2.6) * z, i.p) + (sl === 'puff' ? dot(s[0], s[1] + 3, aw * 0.86, i.f, `stroke="${i.o}" stroke-width="${i.w}"`) + line(`M${f1(s[0] - aw * 0.6)},${f1(s[1] + aw * 0.5)} q${f1(aw * 0.6)},5 ${f1(aw * 1.2)},0`, 2.2 * z, i.p) : '')
      + (W.stripe ? [0.28, 0.42, 0.56, 0.7].map((t) => { const q = (a, b2, c) => (1 - t) ** 2 * a + 2 * t * (1 - t) * b2 + t * t * c, x = q(s[0], e[0], h[0]), y = q(s[1], e[1], h[1]), tx = (1 - t) * (e[0] - s[0]) + t * (h[0] - e[0]), ty = (1 - t) * (e[1] - s[1]) + t * (h[1] - e[1]), r = Math.hypot(tx, ty) || 1, v = aw * 0.42; return line(`M${f1(x - (ty / r) * v)},${f1(y + (tx / r) * v)} L${f1(x + (ty / r) * v)},${f1(y - (tx / r) * v)}`, 3.4 * z, i.p); }).join('') : '')
      + (W.tassel ? [0.35, 0.5, 0.65, 0.8].map((t) => { const x = (1 - t) ** 2 * s[0] + 2 * t * (1 - t) * e[0] + t * t * h[0], y = (1 - t) ** 2 * s[1] + 2 * t * (1 - t) * e[1] + t * t * h[1]; return line(`M${f1(x)},${f1(y + aw * 0.4)} l${-dir * 3},${f1(13 * z)}`, 3 * z, K); }).join('') : '');
    return (item || '') + out;
  };

  /* ---------- 손에 드는 것(잡는 곳이 원점) ---------- */
  const g = (s) => `<g fill="${K}">${s}</g>`;
  const PROP = {
    cane: (n = 112) => g(line(`M0,${f1(n)} V-6 C0,-24 -24,-24 -24,-4`, 7, K)), staff: (n = 130) => g(limb([[4, n], [-2, -70]], 8) + dot(-3, -76, 9)), gnarl: (n = 122) => g(line(`M2,${f1(n)} C-4,${f1(n * 0.65)} 8,${f1(n * 0.3)} 0,0 C-4,-30 10,-44 2,-66 C-4,-84 16,-88 18,-74`, 7.5, K)), book: () => g(P('M-4,-26 H30 V18 H-4Z') + cut('M2,-22 V14 M10,-16 H24 V-6 H10Z', 2.4)), open: () => g(P('M0,8 C16,-2 40,-2 56,4 L62,-28 C44,-36 22,-34 6,-24 C-6,-34 -20,-36 -34,-32 L-36,-2 C-22,-4 -8,0 0,8Z', `fill="${L}" stroke="${K}" stroke-width="3"`) + line('M5,-22 L1,6 M14,-24 L46,-26 M14,-15 L46,-17 M-24,-24 L-6,-20', 2.4, K)),
    fan: () => g(P('M0,4 L-30,-34 C-14,-56 30,-56 44,-32Z') + cut('M0,0 L-18,-38 M0,0 L-2,-46 M0,0 L16,-46 M0,0 L32,-38', 2.4)), basket: () => g(line('M-24,38 C-26,-12 26,-12 24,38', 5, K) + P('M-32,34 H32 L24,66 H-24Z') + cut('M-28,46 H28 M-26,57 H26', 2.4)), lantern: () => g(limb([[0, 0], [22, -18]], 5) + limb([[22, -18], [22, -4]], 3) + P('M8,-4 H36 V2 C44,14 44,30 36,42 H8 C0,30 0,14 8,2Z') + cut('M16,4 C11,16 11,30 16,40 M28,4 C33,16 33,30 28,40', 3)), flower: () => g(limb([[0, 14], [4, -30]], 4) + rep(5, (i) => dot(5 + Math.cos(i * 1.257) * 8, -38 + Math.sin(i * 1.257) * 8, 6.5)) + dot(5, -38, 4, L)), broom: () => g(limb([[-6, 74], [4, -80]], 6) + P('M-14,72 H4 L14,122 H-26Z') + cut('M-12,82 H6 M-8,94 L-14,118 M0,94 V118', 2.4)),
    umbrella: () => g(limb([[0, 20], [0, -110]], 5) + P('M-74,-92 C-60,-150 60,-150 74,-92 C60,-102 48,-102 37,-92 C24,-102 12,-102 0,-92 C-12,-102 -24,-102 -37,-92 C-48,-102 -60,-102 -74,-92Z') + cut('M0,-134 C-22,-122 -34,-108 -37,-94 M0,-134 V-94 M0,-134 C22,-122 34,-108 37,-94', 2.4)), scroll: () => g(P('M-4,-22 H34 V46 H-4Z', `fill="${L}" stroke="${K}" stroke-width="3"`) + limb([[-10, -22], [40, -22]], 7) + limb([[-10, 46], [40, 46]], 7) + line('M6,-8 V34 M16,-8 V28 M26,-8 V34', 2.4, K)), bowl: () => g(P('M-18,-14 H26 C24,4 14,10 4,10 C-6,10 -16,4 -18,-14Z') + cut('M-12,-7 H20', 2.4)), hammer: () => g(limb([[-4, 30], [4, -40]], 7) + P('M-14,-54 L24,-50 L22,-32 L-16,-36Z')), hoe: () => g(limb([[-6, 90], [4, -60]], 7) + P('M2,-64 L40,-54 L34,-36 L4,-50Z')), brush: () => g(limb([[-4, 24], [4, -14]], 5) + P('M-1,-14 C2,-26 8,-34 8,-40 C14,-30 14,-22 9,-13Z')), bag: () => g(P('M-14,10 C-24,40 -16,56 6,56 C28,56 36,40 26,10Z M-10,10 L-16,-4 H28 L22,10Z') + cut('M-11,11 H23', 3)), ball: () => g(dot(4, -8, 16) + cut('M-8,-16 C2,-8 6,2 6,8 M12,-22 C8,-12 10,-2 18,-2', 2.4)), spoon: () => g(limb([[-10, 20], [12, -26]], 5) + oval(18, -38, 8, 12, 24)), pail: () => g(line('M-20,34 C-14,-8 14,-8 20,34', 4, K) + P('M-24,32 H24 L18,74 H-18Z') + cut('M-21,44 H21', 2.4)), flute: () => g(limb([[-26, 4], [40, -8]], 7) + cut('M-6,0 h.1 M8,-2 h.1 M22,-5 h.1', 4)), stick: () => g(limb([[-10, 24], [18, -52]], 6)), bundle: () => g(limb([[14, 18], [-46, -46]], 6) + dot(-52, -36, 22) + cut('M-66,-46 C-54,-40 -46,-46 -40,-54', 2.6) + P('M-46,-54 L-36,-72 L-30,-56Z')),
  };
  const propS = (p, s, r, n) => { const it = typeof p === 'function' ? p() : PROP[p] ? PROP[p](['cane', 'staff', 'gnarl'].includes(p) && n > 20 ? n / s - 3 : undefined) : p; return it ? `<g transform="rotate(${r}) scale(${f1(s * 100) / 100})">${it}</g>` : ''; };

  /* ---------- 사람 ---------- */
  const parts = (o) => { // 자세마다 값을 한 번에 계산
    const m = bodyOf(o), W = { ...(typeof o.wear === 'object' ? { ...WEAR.tunic, ...o.wear } : WEAR[o.wear] || WEAR.tunic) };
    const pose = o.lie ? 'stand' : o.sit === 'floor' || (o.body === 'baby' && !o.stand && !o.walk) ? 'floor' : o.sit ? 'sit' : o.kneel ? 'kneel' : 'stand';
    const seat = o.seat ?? (m.S < 80 ? 14 : m.S < 110 ? 24 : m.S < 150 ? 34 : 50);
    const drop = { stand: 0, sit: m.H - seat - m.lw * 0.6, floor: m.H - m.lw * 0.9, kneel: m.H * 0.5 }[pose], lean = m.lean * (pose === 'stand' || pose === 'kneel' ? 1 : 0.7) + (o.lean || 0);
    return { m, W, pose, seat, drop, lean, long: W.low === 'skirt' };
  };
  const rot = ([x, y], [cx, cy], a) => { const r = (a * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r); return [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]; };
  // 자리: 머리 가운데·정수리 위·손·키(이름표나 소품을 맞출 때)
  const spot = (o = {}) => {
    const { m, drop, lean } = parts(o), at = (p) => rot(p, [0, -m.H], lean).map((v, i) => f1(v + (i ? drop : 0)));
    const map = (a, s, ref) => [s[0] + ((a[0] - ref[0]) * m.al) / 88, s[1] + ((a[1] - ref[1]) * m.al) / 88];
    const h = at([m.nf, m.hy]);
    return { head: h, top: [h[0], f1(h[1] - 32 * m.hs)], hand: at(map(o.arm || [58, -128], [m.sh * 0.3, -m.S + 17 * m.z], [10, -176])), hand2: at(map(o.arm2 || [-44, -128], [-m.sh * 0.5, -m.S + 17 * m.z], [-14, -176])), tall: f1(-h[1] + 27 * m.hs) };
  };
  const shin = (pts, t) => (lit ? line(`M${pts[0]} L${pts[1]}`, t + 5, K) + line(`M${pts[0]} L${pts[1]}`, t, L) : limb(pts, t));
  const figure = (o, back = false) => {
    setSkin(o.skin);
    const { m, W, pose, seat, drop, lean, long } = parts(o), sway = lean * (pose === 'stand' && Math.abs(lean) > 12 ? 0.3 : 1); PL = m.S < 75 ? 0.4 : m.S < 110 ? 0.62 : m.S < 150 ? 0.8 : 1; const z = m.z, walk = o.walk && !o.lie, tk = m.T / 96;
    const ti = ink(o.red === 'top' ? 'red' : o.topC || W.tc), li = ink(o.red === 'low' ? 'red' : o.lowC || W.lc);
    const at = (x) => back ? (v) => (x.l(v) - x.r(v)) / 2 : x.l, sy = (x) => back ? { ...area(x.y0, x.y1, at(x), (v) => -at(x)(v)) } : x;
    // 윗몸
    const base = curve([[0, m.sh * 0.6], [0.1, m.sh], [0.36, m.ch], [0.7, m.wa], [1, m.hp]]), hump = (v, c, s) => Math.exp(-(((v - c) / s) ** 2));
    const top = sy(area(-m.S, -m.H + 2, (v) => -base(v) * 0.96 - m.hu * hump(v, 0.2, 0.26), (v) => base(v) + m.be * hump(v, 0.74, 0.28)));
    const cloth = (a, i, more = '') => P(a.d, `fill="${i.f}" stroke="${i.o}" stroke-width="${i.w}" ${more}`);
    const pat = (a, name, i, zz = z) => (PATTERN[name] && name !== 'none' ? PATTERN[name](a, i.p, zz) : '');
    const topP = o.pattern && o.on !== 'low' ? o.pattern : '', lowP = o.pattern2 || (o.pattern && o.on !== 'top' && (long || o.on === 'low') ? o.pattern : '');
    // 자락 끝 높이(1 아래면 엉덩이 높이의 비율)
    const hem = (h) => (h < 1 ? m.H * h : h * Math.min(1, m.H / 90));
    const bulge = m.be * 0.62;
    let low = '';
    const foot = (x, y = 0) => footAt(W.ft, x, y, Math.max(0.66, Math.min(1.25, (m.lw / 20 + 1) / 2)) * (m.small ? 0.84 : 1));
    if (long) {
      const wd = m.hp + Math.min(m.hp, 34 * tk) * Math.min(1, 40 / m.hp) * (W.fl - 1) * (o.flare || 1), sh = { bell: [[0, m.hp + 2], [0.3, m.hp + (wd - m.hp) * 0.62], [0.65, m.hp + (wd - m.hp) * 0.92], [1, wd]], a: [[0, m.hp + 1], [0.4, m.hp + (wd - m.hp) * 0.36], [1, wd]], col: [[0, m.hp + 1], [0.3, m.hp + (wd - m.hp) * 0.7], [1, wd]], tube: [[0, m.hp + 1], [0.4, m.hp * 1.12], [1, wd]] }[W.shape || 'a'], c = curve(sh);
      if (pose === 'stand') {
        const a = sy(area(-m.H - 2, -hem(W.hem), (v) => -c(v) - (W.train || 0) * tk * v ** 3 - (W.bustle || 0) * tk * hump(v, 0.18, 0.24), (v) => c(v) + bulge * (1 - v)));
        const ft = (x, r) => { const bareLeg = hem(W.hem) > 24 ? shin([[0, -hem(W.hem) - 14], [0, -10]], m.lw * 0.62) : hem(W.hem) > 14 ? limb([[0, -hem(W.hem) - 6], [0, -10]], m.lw * 0.8) : '', d = G(x, 0, bareLeg) + foot(x); return walk ? A(d, { o: [0, -m.H], r }) : d; };
        const st = Math.min(wd * 0.36, 19);
        low = (back ? foot(-st) + foot(st) : ft(-st * 0.95, [-9, 13]) + ft(st, [12, -10])) + (W.one ? '' : (W.ragged ? P(a.d.replace(/L[^L]*L[^L]*$/, (s) => s), fillOf(li)) + P(`M${Array.from({ length: 11 }, (_, i) => `${f1(a.x(-1 + i * 0.2, 1))},${f1(a.y1 + (i % 2 ? 11 : -1) * z)}`).join(' L')}Z`, `fill="${li.f}"`) : cloth(a, li))
          + (lowP ? pat(a, lowP, li) : W.fold === 'front' ? line(a.down(back ? 0 : 0.22, 0.02, 0.97), 2.8 * z, li.p) + line(a.down(-0.5, 0.3, 0.95), 2.2 * z, li.p) : W.fold === 'pleat' ? [-0.7, -0.42, -0.14, 0.14, 0.42, 0.7].map((u) => line(a.down(u, 0.05, 0.96), 2.4 * z, li.p)).join('') : pat(a, W.fold, li))
          + (o.hem || W.trim ? pat(a, o.hem || W.trim, li) : '') + (W.slit ? line(a.down(0.45, 0.35, 1), 2.8 * z, li.p) : '') + (W.apronOn || o.apron ? (() => { const q = area(-m.H, -hem(W.hem) - (a.y1 - a.y0) * 0.16, (v) => a.x(-0.1 - v * 0.12, v * 0.84), (v) => a.x(0.86, v * 0.84)); return back ? '' : cloth(q, INK.light) + (typeof o.apron === 'string' ? pat(q, o.apron, INK.light) : line(q.down(-0.3, 0.2, 0.86) + q.down(0.35, 0.2, 0.86), 2.2 * z, K)); })() : ''));
      } else if (pose === 'sit') {
        const kn = Math.min(m.H * 0.56, 66), y = -seat - m.lw * 0.5, lap = area(y - m.lw * 0.5, y + m.lw * 0.75, (v) => -m.hp - 2 - 4 * v, (v) => kn * (0.7 + 0.32 * v) + m.lw * 0.3), dr = area(y, -Math.min(hem(W.hem), seat * 0.6), (v) => kn - m.lw * 1.5 - 10 * v, (v) => kn + m.lw * 0.55 + 4 * v);
        low = foot(kn - 4) + (hem(W.hem) > 18 ? shin([[kn - 4, -hem(W.hem)], [kn - 4, -8]], m.lw * 0.7) : '') + cloth(dr, li) + cloth(lap, li) + (lowP ? pat(lap, lowP, li) + pat(dr, lowP, li) : line(`M4,${f1(y + 4)} C${kn * 0.6},${f1(y + 2)} ${kn - 6},${f1(y + 8)} ${kn - 6},${-hem(W.hem) - 4}`, 2.4 * z, li.p));
      } else {
        const kn = pose === 'kneel', wd2 = Math.min(wd, m.hp * 2) , a = area(kn ? -m.H * 0.52 : -m.lw * 1.5, 0, curve([[0, -m.hp - 2], [0.6, -m.hp - (kn ? 24 : 12) * z], [1, -wd2 * (kn ? 1.15 : 0.95) - 6]]), curve([[0, m.hp + bulge], [0.5, m.hp + bulge + (kn ? 6 : 26) * z], [1, wd2 * (kn ? 0.7 : 1.25) + 14 * z]]));
        low = cloth(a, li) + (lowP ? pat(a, lowP, li) : pat(a, 'fold2', li)) + (o.hem || W.trim ? pat(a, o.hem || W.trim, li) : '');
      }
    } else {
      const lw = m.lw, x1 = m.hp * 0.5, bareLeg = ['bare', 'bloom'].includes(W.low);
      const legW = { pants: [[0, lw * 0.72], [0.5, lw * 0.6], [1, lw * 0.5]], slimp: [[0, lw * 0.62], [0.5, lw * 0.44], [1, lw * 0.36]], hose: [[0, lw * 0.56], [0.55, lw * 0.4], [0.75, lw * 0.42], [1, lw * 0.3]], baggy: [[0, lw * 0.8], [0.45, lw * 0.98], [0.8, lw * 0.8], [1, lw * 0.44]], wide: [[0, lw * 0.75], [0.5, lw * 0.86], [1, lw * 1.05]], balloon: [[0, lw * 0.9], [0.4, lw * 1.35], [0.8, lw * 1.2], [1, lw * 0.4]], dhoti: [[0, lw * 0.9], [0.4, lw * 1.05], [0.64, lw * 0.75], [0.7, lw * 0.36], [1, lw * 0.3]], knee: [[0, lw * 0.8], [0.4, lw * 0.92], [0.56, lw * 0.8], [0.62, lw * 0.36], [0.78, lw * 0.4], [1, lw * 0.28]], bare: [[0, lw * 0.44], [0.55, lw * 0.36], [0.75, lw * 0.4], [1, lw * 0.28]], bloom: [[0, lw * 0.6], [1, lw * 0.36]] }[W.low] || [[0, lw * 0.7], [1, lw * 0.5]], c = curve(legW), I = bareLeg ? skinInk() : li, calf = W.ft === 'buckle' ? INK.dark : skinInk();
      const ankle = ['boot', 'muk'].includes(W.ft) ? 14 : 9;
      const leg = (x) => { const a = area(-m.H - 2, -ankle * z, (v) => x - c(v), (v) => x + c(v)); let s;
        if (['knee', 'dhoti'].includes(W.low)) { const cutv = W.low === 'knee' ? 0.6 : 0.68, up = area(a.y0, a.y0 + (a.y1 - a.y0) * cutv, (v) => a.l(v * cutv), (v) => a.r(v * cutv)); s = foot(x) + cloth(a, calf) + cloth(up, li) + (lowP ? pat(up, lowP, li) : W.low === 'dhoti' ? line(up.across(0.3, -0.9, 0.9, 12) + up.across(0.6, -0.9, 0.9, 12), 2.4 * z, li.p) : line(up.across(0.86, -0.95, 0.95), 2.6 * z, li.p)); }
        else s = foot(x) + cloth(a, I) + (bareLeg ? '' : lowP ? pat(a, lowP, li) : '') + (['baggy', 'balloon'].includes(W.low) ? line(a.across(0.94, -1, 1), 3 * z, li.p) + line(a.down(0.1, 0.35, 0.8), 2.2 * z, li.p) : W.tassel ? rep(5, (i) => line(`M${a.pt(-1, 0.3 + i * 0.14)} l${-7 * z},${6 * z}`, 3 * z, K)) : '');
        return s; };
      if (pose === 'stand') { const L1 = leg(-x1), L2 = leg(x1); low = walk ? A(L1, { o: [0, -m.H], r: [-22, 19] }) + A(L2, { o: [0, -m.H], r: [19, -22] }) : L1 + L2; }
      else {
        const kn = Math.min(m.H * 0.56, 66), y = -seat - lw * 0.4, tw = lw * (['baggy', 'wide', 'balloon', 'dhoti'].includes(W.low) ? 1.55 : 1.25), bw = lw * (bareLeg || W.low === 'knee' || W.low === 'dhoti' ? 0.72 : 0.95), sIn = bareLeg || W.low === 'knee' || W.low === 'dhoti' ? (bareLeg ? skinInk() : calf) : li;
        const seg = (p, wd3, i) => line(p, wd3 + (i.f === K ? 4 : 6), i.o) + line(p, wd3, i.f);
        if (pose === 'sit') low = foot(kn * 0.6) + seg(`M${kn * 0.66},${f1(y)} L${kn * 0.58},-14`, bw, sIn) + foot(kn) + seg(`M${kn},${f1(y)} L${kn},-14`, bw, sIn) + seg(`M0,${f1(y)} L${kn},${f1(y)}`, tw, li);
        else if (pose === 'kneel') low = seg(`M-4,${-m.H * 0.5} L-12,${-lw * 0.6}`, tw, li) + seg(`M-12,${-lw * 0.5} L${-m.H * 0.55},${-lw * 0.45}`, bw, sIn) + foot(m.H * 0.45) + seg(`M${m.H * 0.45},${-m.H * 0.5} L${m.H * 0.43},-14`, bw, sIn) + seg(`M2,${-m.H * 0.5} L${m.H * 0.45},${-m.H * 0.52}`, tw, li);
        else { const r = Math.max(26, m.H * 0.55); low = W.low === 'bloom' ? P(`M${-m.hp - 3},-4 C${-m.hp - 8},-26 ${m.hp + 6},-28 ${m.hp + 4},-4 C${m.hp},2 ${-m.hp},2 ${-m.hp - 3},-4Z`, fillOf(li)) + seg(`M6,-6 L${m.hp + 12},-6`, lw * 0.9, skinInk()) + dot(m.hp + 15, -10, lw * 0.5, FK, rim(2.8)) : seg(`M${r * 0.4},${-lw * 0.45} L${-r * 0.55},${-lw * 0.5}`, bw, sIn) + seg(`M0,${-lw * 0.7} C${r * 0.7},${-lw * 1.1} ${r * 1.1},${-lw} ${r * 1.15},${-lw * 0.55} C${r * 0.8},${-lw * 0.4} ${r * 0.4},${-lw * 0.4} ${r * 0.1},${-lw * 0.45}`, bw * 1.1, li) + seg(`M${-m.hp * 0.6},${-lw * 0.8} L${m.hp * 0.6},${-lw * 0.8}`, tw, li); }
      }
      if (bareLeg && W.low === 'bloom' && pose === 'stand') low += P(`M${-m.hp - 3},${-m.H - 2} H${m.hp + 3} L${m.hp},${-m.H * 0.45} H${-m.hp}Z`, fillOf(li));
    }
    // 허리 아래로 내려온 웃옷 자락
    let flap = '';
    if (W.flap) {
      const len = m.H * W.flap, ff = m.hp * W.ff, y1 = pose === 'stand' ? -m.H + len : -m.H + Math.min(len, m.lw * 0.9), a = sy(area(-m.H - 1, y1, curve([[0, -m.hp], [0.5, -(m.hp + (ff - m.hp) * (W.puffy ? 1.1 : 0.6))], [1, -(W.puffy ? m.hp * 1.05 : ff)]]), curve([[0, m.hp + bulge], [0.5, m.hp + bulge * 0.8 + (ff - m.hp) * (W.puffy ? 1.1 : 0.6)], [1, (W.puffy ? m.hp * 1.05 : ff) + bulge * 0.5]])));
      const col2 = W.split ? li : W.puffy ? li : ti;
      flap = (W.tails && !back ? P(`M${-m.hp * 0.98},${-m.H - 2} H${m.hp * 0.5} C${m.hp * 0.2},${-m.H + 14} ${-m.hp * 0.1},${-m.H + 26} ${-m.hp * 0.3},${y1} L${-m.hp * 1.2},${y1 + 4}Z`, fillOf(ti)) : cloth(a, col2)
        + (W.split ? line(a.down(0, 0.35, 1), 3 * z, col2.p) : topP && !W.puffy ? pat(a, topP, ti) : W.puffy ? pat(a, 'stripe', col2) : W.fold && !long ? pat(a, W.fold, ti) : len > 26 ? line(a.down(back ? 0 : 0.25, 0.1, 0.96), 2.4 * z, ti.p) : '')
        + (W.furry ? line(a.across(0.92, -0.98, 0.98, 2), 7 * z, L) : '') + (W.trim && !long ? pat(a, W.trim, ti) : '') + (W.tassel ? rep(7, (i) => { const u = -0.9 + i * 0.3; return line(`M${a.pt(u, 1)} v${10 * z}`, 3.2 * z, K); }) : '') + (W.tail && !back ? P(`M${a.pt(-0.5, 1)} Q${a.x(0, 1)},${a.y1 + 26 * z} ${a.pt(0.5, 1)}Z`, fillOf(ti)) : ''));
    }
    // 가슴까지 올라온 치마허리
    const hi = W.hi != null ? sy(area(-m.S + m.T * W.hi, -m.H + 3, (v) => top.l(W.hi + (1 - W.hi) * v) - 1.5 * v, (v) => top.r(W.hi + (1 - W.hi) * v) + 1.5 * v)) : null;
    // 치마저고리: 가슴에서 바로 퍼지는 치마 한 장(허리 솔기 없음). 몸이 기울어도 자락은 바닥에
    const one = hi && W.one && pose === 'stand' ? (() => {
      const y0 = hi.y0, y1 = -hem(W.hem), wt = (hi.r(0) - hi.l(0)) / 2 + 2, mid0 = back ? 0 : (hi.r(0) + hi.l(0)) / 2, wd = Math.max(m.hp * 1.2, wt + 6 * z) + Math.min(m.hp, 34 * tk) * (W.fl - 1.2) * (o.flare || 1), kk = curve([[0, wt], [0.14, wt * 0.55 + wd * 0.5], [0.42, wd * 0.84 + wt * 0.08], [0.76, wd], [1, wd * 0.98]]), tn = Math.tan((lean * Math.PI) / 180), sf = (v) => mid0 * (1 - v) + tn * Math.max(0, -(y0 + (y1 - y0) * v) - m.H);
      const a = area(y0, y1, (v) => sf(v) - kk(v), (v) => sf(v) + kk(v) + bulge * hump(v, 0.3, 0.3), 18);
      return `<g transform="rotate(${f1(-lean)},0,${-m.H})">${cloth(a, li)}${lowP && !['hem', 'band'].includes(lowP) ? pat(a, lowP, li) : [-0.72, -0.42, -0.12, 0.18, 0.48, 0.76].map((u, i) => line(a.down(u, 0.1, i % 2 ? 0.8 : 0.95), 2.3 * z, li.p)).join('')}${lowP === 'hem' || lowP === 'band' || o.hem ? pat(a, o.hem || lowP, li) : ''}${line(a.across(0.035, -0.98, 0.98, 2), 5 * z, li.f === K ? L : K)}</g>`;
    })() : '';
    // 고름: 두 가닥이 치마 위로 길게
    const gor = W.gor && !back ? (() => { const x = -7 * tk + m.nf * 0.3, y = -m.S + m.T * (W.hi ?? 0.4) - 5 * z, n = m.T * 0.62 * (W.gor === 1 ? 1 : 0.75), c = o.red === 'goreum' ? RED : L, t = (a, b, h) => P(`M${f1(x)},${f1(y)} C${f1(x + a)},${f1(y + h * 0.35)} ${f1(x + b * 0.4)},${f1(y + h * 0.7)} ${f1(x + b)},${f1(y + h)} L${f1(x + b + 9 * z)},${f1(y + h - 3 * z)} C${f1(x + b * 0.4 + 10 * z)},${f1(y + h * 0.65)} ${f1(x + a + 10 * z)},${f1(y + h * 0.35)} ${f1(x + 6 * z)},${f1(y - 1)}Z`, `fill="${c}" stroke="${K}" stroke-width="${f1(2.2 * z)}"`); return t(-4 * z, -14 * z, n) + t(6 * z, -1 * z, n * 0.74) + P(`M${f1(x - 5 * z)},${f1(y - 5 * z)} l${15 * z},${2 * z} l${-1 * z},${9 * z} l${-13 * z},${-2 * z}Z`, `fill="${c}" stroke="${K}" stroke-width="${f1(2.2 * z)}"`); })() : '';
    const hiS = one ? one : hi ? cloth(hi, li) + (lowP ? pat(hi, lowP, li) : line(hi.down(-0.3, 0.12, 1) + hi.down(0.3, 0.12, 1), 2.2 * z, li.p)) + (W.ribbon ? line(`M4,${f1(hi.y0 + 2)} C-2,${f1(hi.y0 + 24)} 6,${f1(-m.H + 24)} 0,${f1(-m.H + 44)}`, 4 * z, li.p) : '') : '';
    const q = (d, x) => line(d, (x * z) / tk, ti.p), colS = back ? '' : `<g transform="translate(${f1(m.nf * 0.5)},${-m.S}) scale(${f1(m.sh / 30 * 100) / 100 > 1.5 ? 1.5 : f1((m.sh / 30) * 100) / 100},${f1(tk * 100) / 100})">${(COL[W.col] || COL.none)(q)}</g>`;
    const wy = 0.985, beltC = o.red === 'belt' ? RED : ti.p;
    const mid = o.belt === false ? '' : (({ belt: () => line(top.across(wy, -1, 1, 3), 4 * z, beltC) + (back ? '' : P(`M${f1(top.x(0.25, 1) - 6 * z)},${f1(-m.H - 7 * z)} h${12 * z} v${13 * z} h${-12 * z}Z`, `fill="${ti.f}" stroke="${beltC}" stroke-width="${2.8 * z}"`)), rope: () => line(top.across(wy, -1, 1, 4), 4 * z, beltC) + line(`M${top.pt(0.2, 0.99)} c4,14 -2,24 2,${36 * z} M${top.pt(0.2, 0.99)} c-6,10 -4,18 -8,${28 * z}`, 3.4 * z, beltC), sash: () => line(top.across(0.95, -1, 1, 4), 11 * z, ti.o) + line(top.across(0.95, -1, 1, 4), 8 * z, o.red === 'belt' ? RED : ti.f === K ? L : MID) + (back ? '' : P(`M${top.pt(0.1, 0.98)} l${-9 * z},${34 * z} h${10 * z} l${6 * z},${-32 * z}Z`, `fill="${o.red === 'belt' ? RED : L}" stroke="${K}" stroke-width="${2.4 * z}"`)), obi: () => { const a = sy(area(top.y(0.66), top.y(1), (v) => top.l(0.66 + v * 0.34) - 1, (v) => top.r(0.66 + v * 0.34) + 1)); return (back ? '' : P(`M${a.pt(-1, 0.1)} l${-20 * z},${-8 * z} l${-3 * z},${34 * z} l${22 * z},${-4 * z}Z`, `fill="${o.red === 'belt' ? RED : K}" stroke="${L}" stroke-width="2.200"`)) + P(a.d, `fill="${o.red === 'belt' ? RED : L}" stroke="${K}" stroke-width="3"`) + line(a.across(0.5, -1, 1, 2), 4 * z, K) + (back ? P(`M${-20 * z},${a.y0 - 4} h${40 * z} v${34 * z} h${-40 * z}Z`, `fill="${K}" stroke="${L}" stroke-width="2.600"`) : ''); },
      hoop: () => line(top.across(0.72, -1.06, 1.1, 14), 9 * z, L) + line(top.across(0.72, -1.06, 1.1, 14), 5 * z, K), cord: () => line(top.across(0.6, -1, 1, 5), 3.4 * z, beltC) + line(`M${top.pt(0.2, 0.62)} c-4,26 4,50 -2,${76 * z}`, 3.4 * z, beltC), point: () => line(`M${top.pt(-1, 0.94)} L${f1(top.x(0.15, 1))},${f1(-m.H + 12 * z)} L${top.pt(1, 0.94)}`, 3 * z, ti.p) }[W.mid] || (() => (long && !hi && !W.robe || !long && !W.flap ? line(top.across(wy, -1, 1, 3), 3 * z, ti.p) : '')))());
    const btn = W.button && !back ? [0.18, 0.4, 0.62, 0.84].map((v) => { const [x, y] = top.pt(0.34, v).split(','); return dot(+x, +y, 3 * z, ti.p); }).join('') : '';
    const badge = W.badge ? line(`M${-13 * tk},${f1(-m.S + 26 * tk)} h${30 * tk} v${30 * tk} h${-30 * tk}Z`, 3 * z) + line(`M${-6 * tk},${f1(-m.S + 48 * tk)} q${8 * tk},${-14 * tk} ${17 * tk},${-14 * tk} M${-7 * tk},${f1(-m.S + 34 * tk)} q8,4 ${16 * tk},${10 * tk}`, 2.6 * z) : '';
    const pads = W.pad ? dot(top.l(0.1) + 4, -m.S + 14, 15 * z, K, `stroke="${L}" stroke-width="2.400"`) : '';
    // 덧옷·장식
    const capeC = ink(o.red === 'cape' ? 'red' : o.capeC), cape = o.cape || W.over === 'cape', cy = pose === 'stand' ? (cape === 'short' ? -m.H * 0.72 : -6) : -m.H - 0 + (m.H - drop) * 0.8;
    const capeS = cape && !o.lie ? (() => { const a = back ? area(-m.S - 2, cy, (v) => -m.sh * 0.8 - (m.hp * 1.5) * v ** 0.7, (v) => m.sh * 0.8 + (m.hp * 1.5) * v ** 0.7) : area(-m.S - 2, cy, (v) => -m.sh * 0.7 - (cape === 'short' ? 34 : m.hp * 1.7) * tk ** 0.5 * v ** 0.8, (v) => m.sh * 0.5 - m.sh * 0.6 * v); return cloth(a, capeC) + line(a.down(-0.6, 0.15, 0.95) + a.down(-0.1, 0.2, 0.95), 2.4 * z, capeC.p) + (W.col === 'fur' ? line(a.across(0.97, -0.98, 0.6, 3), 7 * z, L) : ''); })() : '';
    const clasp = cape ? line(`M${top.pt(-0.9, 0.06)} Q0,${f1(-m.S + 24 * tk)} ${top.pt(0.7, 0.03)}`, 3 * z) : '';
    const shawl = o.shawl || W.over === 'lliclla' ? (() => { const i = ink(typeof o.shawl === 'string' ? o.shawl : 'dark'), a = sy(area(-m.S - 5 * z, -m.S + m.T * 0.6, curve([[0, -m.sh * 0.5], [0.3, -m.sh * 1.15 - m.hu], [1, -m.ch * 1.35 - m.hu]]), curve([[0, m.sh * 0.5], [0.3, m.sh * 1.05], [1, m.ch * 1.1]]))); return cloth(a, i) + line(a.across(0.8, -0.98, 0.98, 4), 2.8 * z, i.p) + rep(9, (n) => line(`M${a.pt(-0.94 + n * 0.235, 1)} v${8 * z}`, 3 * z, K)) + (back ? '' : line(`M${a.pt(0.25, 0)} Q${a.pt(0, 0.4)} ${a.pt(0.1, 0.8)}`, 2.6 * z, i.p)); })() : '';
    const poncho = W.over === 'poncho' || o.poncho ? (() => { const a = sy(area(-m.S - 3, -m.H + m.H * 0.16, curve([[0, -m.sh * 0.45], [0.25, -m.sh * 1.2 - m.hu], [1, -m.hp * 1.65]]), curve([[0, m.sh * 0.45], [0.25, m.sh * 1.2], [1, m.hp * 1.65 + m.be * 0.6]]))); return cloth(a, ti) + pat(a, topP || 'band', ti) + rep(9, (n) => line(`M${a.pt(-0.94 + n * 0.235, 1)} v${9 * z}`, 3.2 * z, K)); })() : '';
    const openS = W.over === 'open' ? line(`M${top.pt(-0.15, 0)} L${top.pt(-0.3, 1)} M${top.pt(0.45, 0)} L${top.pt(0.6, 1)}`, 4 * z, ti.p) : '';
    const scarf = o.scarf ? (() => { const c = o.red === 'scarf' ? RED : L, n = m.sh / 30; return P(`M${-15 * n},${f1(-m.S - 8 * z)} C${-4 * n},${f1(-m.S + 2)} ${10 * n},${f1(-m.S + 2)} ${18 * n},${f1(-m.S - 8 * z)} L${20 * n},${f1(-m.S + 6 * z)} C${8 * n},${f1(-m.S + 17 * z)} ${-8 * n},${f1(-m.S + 17 * z)} ${-19 * n},${f1(-m.S + 6 * z)}Z M${-12 * n},${f1(-m.S + 6 * z)} L${-34 * n},${f1(-m.S + 40 * z)} L${-20 * n},${f1(-m.S + 46 * z)} L${-2 * n},${f1(-m.S + 12 * z)}Z`, `fill="${c}" stroke="${K}" stroke-width="${2.6 * z}"`); })() : '';
    const beads = o.beads && !back ? line(`M${top.pt(-0.5, 0.03)} C${-8 * tk},${f1(-m.S + 34 * tk)} ${14 * tk},${f1(-m.S + 34 * tk)} ${top.pt(0.62, 0.03)}`, 5.5 * z, o.red === 'beads' ? RED : ti.p, `stroke-dasharray="0.1 ${8 * z}"`) : '';
    const strap = o.satchel ? line(`M${top.pt(0.5, 0.04)} L${top.pt(-0.9, 0.9)}`, 4 * z, ti.p) + `<g transform="translate(${top.pt(-1, 1)}) scale(${z})">${P('M-16,-8 H16 V20 H-16Z', `fill="${K}" stroke="${L}" stroke-width="2.600"`) + cut('M-16,2 H16 M0,2 v6', 2.4)}</g>` : '';
    const pack = o.pack ? `<g transform="translate(${back ? `${22 * z},${f1(top.y(0.45))}` : top.pt(-1, 0.4)}) scale(${z})">${PACK[o.pack] ? PACK[o.pack]() : o.pack}</g>` : '';
    // 팔(어른 기준 좌표를 이 몸의 어깨·팔 길이로 옮김)
    const put = (a, s, ref) => { const f = (p) => [s[0] + ((p[0] - ref[0]) * m.al) / 88, s[1] + ((p[1] - ref[1]) * m.al) / 88]; if (Array.isArray(a[0])) { const p = a.map(f); return p.length > 2 ? [s, p[1], p[2]] : [s, [(s[0] + p[1][0]) / 2, (s[1] + p[1][1]) / 2 + 4], p[1]]; } return bend(f(a), s, m.al); };
    const s1 = [back ? m.sh * 0.72 : m.sh * 0.3, -m.S + 17 * z], s2 = [back ? -m.sh * 0.72 : -m.sh * 0.5, -m.S + 17 * z];
    const rest = o.lie ? [22, -98] : pose === 'sit' ? [56, -128] : pose === 'floor' ? [54, -132] : back ? [34, -104] : o.body === 'bent' ? [44, -112] : ['wide', 'box', 'bell'].includes(W.sl) ? [60, -146] : [46, -108];
    const a1 = o.arm === null || o.arm === false ? null : o.arm || rest, a2 = o.arm2 || (back ? [-34, -104] : null);
    const item = (p, it, s, r) => (it ? `<g transform="translate(${p[2].map(f1)}) rotate(${f1(-lean)})">${propS(it, s, r, -(rot(p[2], [0, -m.H], lean)[1] + drop))}</g>` : '');
    const A1 = a1 ? (() => { const p = put(back ? a1 : a1, s1, back ? [22, -176] : [10, -176]); return armS(p, m, W, ti, item(p, o.hold ?? o.prop, o.hs ?? Math.max(0.62, m.al / 88), o.hr || 0)); })() : '';
    const A2 = a2 ? (() => { const p = put(a2, s2, back ? [-22, -176] : [-14, -176]); return armS(p, m, W, ti, item(p, o.hold2 ?? o.prop2, o.hs2 ?? Math.max(0.62, m.al / 88), o.hr2 || 0)); })() : '';
    const hx = back ? 0 : m.nf, neck = P(`M${f1(hx - 8 * m.hs * 0.9)},${f1(m.hy + 12)} H${f1(hx + 9 * m.hs * 0.8)} L${f1(m.sh * 0.42)},${-m.S + 5} H${f1(-m.sh * 0.42)}Z`, `fill="${FK}" ${rim(2.8 * z)}`);
    const headG = `<g transform="translate(${f1(hx)},${f1(m.hy)}) scale(${f1(m.hs * 100) / 100}) rotate(${f1((o.hd || 0) - lean * 0.62)})">${back ? headBack(o) : head(o)}</g>`;
    const high = Array.isArray(o.arm) && !Array.isArray(o.arm[0]) && o.arm[1] < -225, deep = high || ['long', 'wide', 'bushy', 'full', 'fork', 'braided', 'goatee'].includes(o.beard) && !(o.arm && o.arm[1] < -190 && !high);
    const upper = `${back ? '' : capeS + A2 + pack}${neck}${cloth(top, ti)}${topP && !W.over ? pat(top, topP, ti) : ''}${colS}${btn}${badge}${W.robe && pose === 'stand' ? line(top.across(1, -0.9, 0.9), 7 * z, ti.f) : ''}${W.tails || sway !== lean ? '' : flap}${openS}${pads}${mid}${hiS}${gor}${clasp}${beads}${strap}${W.over === 'poncho' ? A1 + poncho : ''}${shawl}${scarf}${W.over === 'poncho' ? headG : deep || back ? (back ? A2 : '') + A1 + (back ? capeS + pack : '') + headG : headG + A1}`;
    const tail = W.tails ? flap : '', skirtF = !W.tails && sway !== lean ? `<g transform="rotate(${f1(sway)},0,${-m.H})">${flap}</g>` : '';
    const all = `<g fill="${K}">${tail && pose === 'stand' ? `<g transform="rotate(${f1(lean * 0.4)},0,${-m.H})">${tail}</g>` : ''}${low}${skirtF}<g transform="translate(0,${f1(drop)}) rotate(${f1(lean)},0,${-m.H})">${upper}</g></g>`;
    return o.lie ? `<g transform="translate(${f1(m.S * 0.62)},${f1(-m.hp - 4)}) rotate(-90)">${all}</g>` : all;
  };
  // 등에 진 것(등 가운데가 원점)
  const PACK = {
    bundle: () => dot(-20, 0, 26, K, `stroke="${L}" stroke-width="2.600"`) + cut('M-40,-8 C-26,2 -12,-2 0,-16', 3) + P('M-18,-22 L-32,-38 L-20,-40 L-15,-28 L-4,-40 L4,-32Z', `fill="${K}"`), quiver: () => P('M-6,40 L-30,-34 L-12,-40 L10,34Z', `fill="${K}" stroke="${L}" stroke-width="2.400"`) + limb([[-24, -36], [-34, -62]], 4) + limb([[-18, -38], [-24, -66]], 4) + cut('M-26,-24 L-10,-30', 2.6), basket: () => P('M-46,-30 H2 L-6,40 H-34Z', `fill="${K}" stroke="${L}" stroke-width="2.600"`) + cut('M-44,-16 H0 M-41,2 H-2 M-38,20 H-4 M-30,-28 L-26,38 M-14,-28 L-16,38', 2.2), sack: () => P('M-4,-34 C-34,-46 -58,-10 -44,28 C-34,42 -8,40 2,30Z', `fill="${K}" stroke="${L}" stroke-width="2.600"`) + cut('M-12,-28 C-20,-20 -26,-20 -32,-26 M-34,8 l14,8', 2.6), school: () => P('M-34,-28 H2 V28 H-34 C-40,20 -40,-20 -34,-28Z', `fill="${K}" stroke="${L}" stroke-width="2.600"`) + cut('M-34,-4 H0 M-26,8 H-8 V20 H-26Z', 2.6), baby: () => dot(-16, -30, 15, K, `stroke="${L}" stroke-width="2.600"`) + P('M-34,-14 C-46,8 -36,36 0,34 L4,-14Z', `fill="${K}" stroke="${L}" stroke-width="2.600"`) + cut('M-38,2 C-24,8 -10,8 2,2 M-24,-32 q4,4 7,0', 2.6), lute: () => limb([[-24, 34], [14, -52]], 7) + oval(-26, 32, 17, 23, 22, K, `stroke="${L}" stroke-width="2.600"`) + cut('M-24,22 L-30,42', 2.4),
  };

  /* ---------- 뒷머리 ---------- */
  const BACKHAIR = { bald: 0, ring: 'ring', tonsure: 'ring', tuft: 0, wisp: 'ring', long: 'long', straight: 'long', wavy: 'long', loose: 'long', veil: 'long', locs: 'long', ringlet: 'long', braid: 'braid', andes: 'two', twobraid: 'two', braids: 'two', twin: 'twin', pony: 'pony', side: 'pony', bun: 'bun', jjok: 'jjok', gajra: 'bun', updo: 'top', high: 'top', knot: 'top', chonmage: 'top', shimada: 'top', bun2: 'ears', puffs: 'ears', curly: 'curl', afro: 'afro', page: 'bob', bob: 'bob', bowl: 'bob', spiky: 'spiky', messy: 'spiky', wig: 'pony' };
  const headBack = (o) => {
    setSkin(o.skin);
    const F = FACES[o.face] || FACES.plain, ww = F.w || 1, e = F.e || 1, grey = o.grey ?? o.white, hat = HAT[o.hat] ? o.hat : 'none';
    hc = ink(o.hairC || (grey ? 'light' : 'dark')); tc = ink(o.hatC || (o.red === 'hat' ? 'red' : 'dark')); tieC = o.red === 'tie' ? RED : L;
    let n = BACKHAIR[o.hair || 'short']; if (n === undefined) n = 'plain'; if (hat !== 'none' && !LOW.has(hat) && ['top', 'ears', 'afro', 'curl', 'spiky', 'twin'].includes(n)) n = 'plain';
    const skull = (d) => H(d || 'M0,-32 C-18,-32 -25,-18 -24,-2 C-23,10 -16,20 0,20 C16,20 23,10 24,-2 C25,-18 18,-32 0,-32Z');
    const st = { ring: () => H('M-23,-9 C-14,-15 14,-15 23,-9 C24,12 13,21 0,21 C-13,21 -24,12 -23,-9Z') + S('M-9,-9 C-15,0 -15,8 -10,16 M9,-9 C15,0 15,8 10,16 M-1,-10 C-4,0 -3,8 1,17'), plain: () => skull() + S('M0,-27 V13 M-4,-26 C-13,-14 -14,2 -12,12 M4,-26 C13,-14 14,2 12,12'), long: () => H('M0,-34 C-22,-34 -28,-14 -28,6 C-28,34 -34,54 -30,76 C-10,84 10,84 30,76 C34,54 28,34 28,6 C28,-14 22,-34 0,-34Z') + S('M0,-28 V60 M-12,-22 C-18,10 -16,40 -18,70 M12,-22 C18,10 16,40 18,70'), braid: () => skull() + S('M0,-28 V8') + plait(0, 24, 0, 13, 7, 8), two: () => skull() + S('M0,-30 V16') + plait(-17, 22, -1.5, 12, 5, 7) + plait(17, 22, 1.5, 12, 5, 7), twin: () => skull() + S('M0,-30 V16') + H('M-22,-14 C-48,-20 -54,8 -48,28 C-36,22 -34,0 -22,-4Z M22,-14 C48,-20 54,8 48,28 C36,22 34,0 22,-4Z'), pony: () => skull() + H('M-6,-14 C-16,6 -14,34 -4,56 C10,42 14,10 6,-14Z') + line('M-8,-13 H8', 6 * Z, tieC) + S('M0,0 C-3,16 -2,30 -1,42'), bun: () => skull() + HD(0, 8, 13) + S('M0,-29 V-7 M4,2 C-4,-1 -8,8 -2,12 C4,15 8,8 3,6'), jjok: () => skull() + S('M0,-30 V-2 M-5,-26 C-15,-14 -16,0 -14,6 M5,-26 C15,-14 16,0 14,6') + HD(0, 12, 12) + line('M-24,8 L24,16', 6 * Z, K) + line('M-24,8 L24,16', 3.4 * Z, tieC),
      top: () => skull() + HD(0, -40, 12) + line('M-8,-30 H8', 5 * Z, tieC) + S('M-9,16 C-11,0 -7,-16 -2,-27 M9,16 C11,0 7,-16 2,-27 M0,16 V-26'), ears: () => skull() + HD(-20, -30, 12) + HD(20, -30, 12) + S('M0,-30 V16'), curl: () => ball([[0, -28, 13], [-16, -22, 12], [16, -22, 12], [-24, -6, 12], [24, -6, 12], [-18, 10, 12], [18, 10, 12], [0, 14, 13], [0, -8, 18]]) + S('M-14,-18 q6,-5 9,2 M6,-16 q6,-5 9,2 M-20,2 q6,-5 9,2 M2,4 q6,-5 9,2'), afro: () => H('M0,-50 C-34,-50 -46,-24 -42,2 C-38,24 -16,26 0,24 C16,26 38,24 42,2 C46,-24 34,-50 0,-50Z') + S('M-24,-20 q4,-5 8,0 M0,-30 q4,-5 8,0 M16,-14 q4,-5 8,0 M-14,0 q4,-5 8,0 M8,6 q4,-5 8,0 M-30,2 q4,-5 8,0'), bob: () => H('M0,-34 C-22,-34 -30,-16 -29,4 C-29,14 -28,20 -26,24 H26 C28,20 29,14 29,4 C30,-16 22,-34 0,-34Z') + S('M0,-28 V18 M-14,-22 C-18,-6 -17,8 -17,20 M14,-22 C18,-6 17,8 17,20'), spiky: () => H('M0,22 L-12,26 L-14,16 L-30,18 L-26,4 L-38,-6 L-26,-14 L-30,-32 L-12,-28 L-4,-46 L6,-30 L24,-38 L24,-18 L38,-10 L26,2 L32,16 L16,16 L12,26Z') }[n];
    const er = 4.5 * e; return oval(0, -4, 23 * ww, 25, 0, FK, rim(3)) + (n === 'long' || n === 'bob' || n === 'afro' || FULL.has(hat) ? '' : oval(-23 * ww - er * 0.3, 0, er, er * 1.6, -10, FK, `stroke="${FL}" stroke-width="2"`) + oval(23 * ww + er * 0.3, 0, er, er * 1.6, 10, FK, `stroke="${FL}" stroke-width="2"`))
      + `<g transform="scale(${ww},1)">${FULL.has(hat) ? T('M0,-42 C-26,-40 -32,-16 -30,6 C-30,22 -36,34 -40,44 C-16,54 16,54 40,44 C36,34 30,22 30,6 C32,-16 26,-40 0,-42Z') + V('M0,-34 C-3,-6 -3,18 0,40 M-14,-22 C-18,0 -18,16 -22,34 M14,-22 C18,0 18,16 22,34', 2.4) : (st ? st() : '') + (hat === 'veil' ? T('M0,-38 C-26,-36 -30,-10 -32,20 L-38,96 H38 L32,20 C30,-10 26,-36 0,-38Z') + V('M-12,-20 L-18,88 M12,-20 L18,88', 2.4) : `<g transform="translate(0,2)">${HAT[hat]()}</g>`)}</g>`;
  };

  /* ---------- 이름 살피기 ---------- */
  // 비슷한 이름은 별명으로 받아 줌
  const ALIAS = { face: { jut: 'lantern', point: 'sharp', straight: 'plain' }, wear: { robe: 'monk' } };
  const TONE = { dark: 1, mid: 1, light: 1, red: 1 };
  const KNOWN = { mood: MOOD, eyes: EYES, brow: BROW, mouth: MOUTH, face: FACES, hair: HAIR, hat: HAT, beard: BEARD, body: BODY, wear: WEAR, pattern: PATTERN, pattern2: PATTERN, hem: PATTERN, prop: PROP, prop2: PROP, hold: PROP, hold2: PROP, pack: PACK,
    topC: TONE, lowC: TONE, hatC: TONE, hairC: TONE, beardC: TONE, capeC: TONE, skin: { dark: 1, light: 1 }, on: { top: 1, low: 1, all: 1 }, red: { hat: 1, top: 1, low: 1, belt: 1, cape: 1, scarf: 1, tie: 1, goreum: 1, beads: 1 } };
  const has = (t, n) => Object.prototype.hasOwnProperty.call(t, n);
  // 검사할 때(node)만 모르는 이름을 한 번씩 알림. 브라우저에서는 조용함
  const node = typeof window === 'undefined' && typeof process !== 'undefined' && !!process.versions?.node, told = new Set();
  const warn = (kind, v) => { if (node && !told.has(kind + v)) { told.add(kind + v); console.warn(`kit-look: 모르는 이름 ${kind}: '${v}'`); } };
  const tidy = (o) => {
    let out = o;
    if (o.hat === 'knot' || o.hat === 'braid' || o.hat === 'jjok') out = o = { ...o, hat: 'none', hair: o.hair || o.hat }; // 머리 모양을 쓰개 자리에 적은 것
    for (const n in KNOWN) {
      let v = o[n]; if (typeof v !== 'string' || !v || v.includes('<')) continue;
      if (ALIAS[n] && has(ALIAS[n], v)) { v = ALIAS[n][v]; if (out === o) out = { ...o }; out[n] = v; if (o.base?.[n] === o[n]) out.base = { ...out.base, [n]: v }; }
      if (v !== 'none' && !has(KNOWN[n], v)) warn(n, v);
    }
    return out;
  };

  /* ---------- 부르는 함수 ---------- */
  const LIEHAIR = new Set(['braid', 'braids', 'twobraid', 'andes', 'long', 'straight', 'wavy', 'loose', 'pony', 'side', 'twin', 'locs', 'ringlet', 'jjok', 'bun']);
  const who = (o0 = {}) => { const o = tidy(o0); return figure(o.lie ? { ...o, hair: LIEHAIR.has(o.hair) ? 'page' : o.hair, cape: false, pack: null, satchel: false } : o, !!o.back); };
  const back = (o = {}) => figure({ ...tidy(o), hd: 0, lean: o.lean || 0 }, true);
  // 얼굴을 크게: 아래 가운데가 원점(화면 아래에 맞춤), 높이 약 600
  const bust = (o0 = {}) => {
    const o = tidy(o0);
    setSkin(o.skin);
    const m = bodyOf(o), W = typeof o.wear === 'object' ? { ...WEAR.tunic, ...o.wear } : WEAR[o.wear] || WEAR.tunic, ti = ink(o.red === 'top' ? 'red' : o.topC || W.tc), zoom = o.zoom || 1, ww = Math.min(1.35, (m.sh / 30) ** 0.7), bw = ww * (m.small ? 1.02 : 1), s = 7.8;
    const a = area(-118, 0, curve([[0, -60 * bw], [0.3, -190 * bw], [1, -285 * bw - m.hu * 2]]), curve([[0, 74 * bw], [0.3, 180 * bw], [1, 255 * bw]]));
    const Z0 = Z; Z = 0.5;
    const wide = m.small ? 0.86 : 1, h = `<g transform="translate(6,${-300 + (m.small ? 24 : 0)}) scale(${s}) rotate(${o.hd || 0})">${head({ ...o }, true)}</g>`;
    Z = Z0;
    const q = (d, x) => line(d, x * 0.62, ti.p), cs = 5.2 * ww;
    const p = o.pattern && PATTERN[o.pattern] ? PATTERN[o.pattern](a, ti.p, 2.6) : '';
    const fur = W.furry ? line('M-190,-50 C-70,-6 90,-6 190,-50', 34, L, 'stroke-dasharray="4 30"') : '';
    return `<g fill="${K}" transform="scale(${f1(zoom * wide * 100) / 100})">${P(`M${-62 * ww ** 0.5},-200 H${64 * ww ** 0.5} L${88 * ww},-70 H${-96 * ww}Z`, `fill="${FK}" ${rim(10)}`)}${P(a.d, `fill="${ti.f}" stroke="${ti.o}" stroke-width="7"`)}${p || W.over === 'poncho' ? p : `<clipPath id="bustc"><path d="${a.d}"/></clipPath><g clip-path="url(#bustc)"><g transform="translate(8,-112) scale(${f1(cs)},${f1(cs * 0.8)})">${(COL[W.col] || COL.none)(q)}</g></g>`}${fur}${o.scarf ? P('M-110,-128 C-40,-70 60,-70 124,-128 L134,-70 C60,-10 -50,-10 -126,-70Z', `fill="${o.red === 'scarf' ? RED : L}" stroke="${K}" stroke-width="7"`) : ''}${h}</g>`;
  };

  /* ---------- 손 크게 ---------- */
  // 손가락: 굵은 선 하나씩, 흰 테두리로 떨어져 보이게
  const HANDS = { open: 1, point: 1, fist: 1, grab: 1, pinch: 1, cup: 1, wave: 1, pray: 1, shake: 1 };
  const hand = ({ pose = 'open', wear = 'tube', cuff = true, sleeve = 220, small = false, old = false, hold = '', hs = 1, hr = 0, skin } = {}) => {
    setSkin(skin);
    if (!has(HANDS, pose)) warn('pose', pose);
    const fw = small ? 30 : 34, I = skin === 'mid' ? INK.mid : skinInk(), fg = (d, x = fw) => line(d, x + 9, I.o) + line(d, x, I.f), pal = (d) => P(d, `fill="${I.f}" stroke="${I.o}" stroke-width="7"`), nail = (x, y, r) => oval(x, y, 9, 6, r, 'none', `stroke="${I.p}" stroke-width="3.500"`), kn = (d) => line(d, 4.5, I.p);
    const it = hold ? G(0, 0, hold, hs, 1, hr) : '';
    // 팔목과 소매: 손목 (x,y) 에서 r 방향(도)으로 뻗음
    const arm = (x, y, r) => { const sw = { wide: 84, tube: 56, slim: 44, none: 0 }[wear] ?? 56; return `<g transform="translate(${x},${y}) rotate(${r})">${P(`M-14,-34 H${sleeve} V34 H-14Z`, `fill="${I.f}"${I.f === K ? '' : ` stroke="${K}" stroke-width="7"`}`)}${sw ? P(`M44,${-sw * 0.86} L${sleeve + 40},${-sw * 1.15} V${sw * 1.15} L44,${wear === 'wide' ? sw * 1.7 : sw * 0.86}Z`, `fill="${K}" stroke="${L}" stroke-width="7"`) + (cuff ? cut(`M68,${-sw * 0.8} V${wear === 'wide' ? sw * 1.55 : sw * 0.8}`, 7) : '') : ''}</g>`; };
    const D = {
      open: () => arm(-96, 14, 176) + fg('M-54,-34 C-40,-62 -30,-84 -34,-112', fw + 2) + pal('M-104,-22 C-70,-52 -20,-50 14,-38 C30,-20 30,24 8,42 C-30,56 -76,52 -104,46Z') + fg('M6,-30 L98,-54') + fg('M12,-8 L118,-14') + fg('M10,14 L108,26') + fg('M0,34 L78,60', fw - 5) + kn('M-66,-14 C-40,-4 -26,14 -24,36 M-40,-28 C-20,-20 -6,-10 0,4'),
      point: () => arm(-96, 10, 178) + fg('M6,-26 L142,-34', fw) + pal('M-104,-28 C-70,-52 -10,-48 14,-40 C36,-20 34,30 12,46 C-30,58 -76,52 -104,44Z') + fg('M16,-2 C44,-4 44,18 14,18') + fg('M12,18 C38,18 36,38 8,38', fw - 3) + fg('M4,38 C24,40 22,56 -4,54', fw - 8) + fg('M-46,-20 C-20,-28 6,-16 22,-8', fw + 2) + nail(134, -36, -4),
      fist: () => arm(-92, 8, 178) + pal('M-100,-34 C-60,-64 20,-62 44,-42 C60,-16 56,40 34,56 C-10,68 -70,60 -100,46Z') + fg('M8,-44 C56,-46 60,-20 26,-18') + fg('M12,-18 C62,-20 64,8 26,10') + fg('M10,10 C58,8 58,34 22,36') + fg('M4,36 C44,36 44,58 12,58', fw - 7) + fg('M-44,-22 C-10,-30 14,-10 20,14', fw + 4),
      grab: () => arm(-110, 6, 178) + pal('M-118,-30 C-80,-52 -34,-52 -8,-42 L0,44 C-40,54 -90,52 -118,44Z') + it + fg('M-14,-40 C38,-48 44,-18 6,-14') + fg('M-10,-14 C46,-18 50,12 6,14') + fg('M-10,12 C42,10 44,36 4,38') + fg('M-16,36 C28,38 28,58 -4,58', fw - 7) + fg('M-60,-22 C-44,-60 -20,-70 6,-66', fw + 3),
      pinch: () => arm(-124, 30, 168) + pal('M-134,-12 C-104,-40 -60,-46 -34,-34 C-14,-16 -16,28 -38,42 C-76,56 -116,56 -134,56Z') + fg('M-36,18 L38,58', fw - 3) + fg('M-34,2 L52,34', fw - 1) + it + fg('M-40,-20 C-10,-46 18,-34 4,-8', fw) + fg('M-86,16 C-60,30 -30,24 -6,8', fw + 2) + nail(5, -14, 70),
      cup: () => it + arm(-130, 26, 166) + fg('M-20,20 C30,40 76,26 102,-8', fw) + pal('M-140,-2 C-110,-18 -90,-12 -66,2 C-40,14 0,10 30,18 C34,44 4,62 -40,62 C-80,64 -120,62 -140,54Z') + fg('M10,32 C50,48 90,38 114,6', fw - 3) + fg('M-92,14 C-78,-16 -60,-36 -44,-44', fw + 1) + kn('M-60,22 C-30,30 0,32 24,30'),
      wave: () => A(arm(0, 92, 92) + fg('M34,30 C62,14 74,-4 84,-26', fw + 2) + pal('M-38,96 C-52,50 -52,10 -42,-10 C-20,-22 24,-22 42,-8 C54,30 44,70 34,96Z') + fg('M-32,-2 L-62,-84', fw - 5) + fg('M-12,-8 L-24,-116') + fg('M12,-8 L16,-122') + fg('M34,0 L54,-100') + kn('M-28,28 C-8,14 18,14 34,26 M-10,58 C4,48 18,48 28,56'), { o: [0, 160], r: [-9, 10] }) + P('M-104,-96 C-124,-76 -128,-50 -122,-26 M98,-104 C118,-84 124,-60 120,-36', `fill="none" stroke="${K}" stroke-width="8"`),
      pray: () => arm(14, 112, 92) + arm(-16, 112, 88) + pal('M-34,104 C-54,60 -46,10 -28,-20 L0,-124 C10,-134 20,-126 20,-112 L16,-20 L18,104Z') + pal('M50,104 C64,60 56,10 42,-18 L32,-118 C28,-134 8,-132 8,-116 L4,104Z') + fg('M34,46 C22,24 14,6 6,-6', fw - 4) + kn('M44,-14 L38,-70 M52,76 C40,70 30,72 22,78') + nail(24, -114, 84),
    };
    D.shake = D.wave;
    return `<g fill="${K}">${(D[pose] || D.open)()}${old ? line('M-84,-4 C-70,-10 -62,-8 -54,-2 M-88,18 C-72,14 -64,16 -58,22', 4.5, I.p) : ''}${pose !== 'grab' && pose !== 'cup' && pose !== 'pinch' ? it : ''}</g>`;
  };
  /* ---------- 이름표로 뽑기 ---------- */
  const sp = (s) => (s || '').split(' ').filter(Boolean);
  // 나라마다 m 남자·f 여자(w 옷, r 넉넉한 집 옷, h 쓰개('-'는 맨머리), a 머리 모양), 아이(mk·fk)
  const LAND = {
    kr: { m: { w: 'jeogori baeja durumagi durumagi dopo work', p: 'work jeogori', r: 'dopo durumagi gwanbok', h: '- - - gat gat gat biggat paeraengi satgat band', a: 'knot knot knot loose' }, f: { w: 'chima chima chima2', p: 'chima2', r: 'dangui chima', h: '- - - - - towel', a: 'jjok jjok jjok bun' }, mk: { w: 'saekdong jeogori work', h: '- - - - band bokgeon', a: 'braid braid braid loose cowlick' }, fk: { w: 'saekchima chima chima2', h: '-', a: 'braid braid braid twin bob' } },
    west: { m: { w: 'tunic tunic doublet monk coat waistcoat', p: 'rag tunic', r: 'royal doublet', h: '- - - straw felt cap hood coif beret', a: 'short crop part curly page messy ring bald bowl wavy' }, f: { w: 'kirtle kirtle gown crinoline', p: 'rag kirtle', r: 'gown crinoline royal', h: '- - - scarf wimple kerchief bonnet hood', a: 'long wavy braids bun updo curly braid high' }, mk: { w: 'tunic doublet rag overalls', h: '- - - cap hood beret', a: 'bowl messy curly crop cowlick page' }, fk: { w: 'kirtle pinafore gown', h: '- - - scarf bonnet kerchief', a: 'braids twin curly bob long wavy' } },
    euro: { m: { w: 'tailcoat waistcoat overalls coat shirt sailor', p: 'shirt overalls', r: 'tailcoat coat', h: '- top bowler tricorn fedora cap straw sailor beret', a: 'short part slick curly ring wig messy bald' }, f: { w: 'bustle crinoline kirtle pinafore', p: 'kirtle', r: 'bustle crinoline', h: '- - bonnet floppy straw kerchief beret', a: 'updo bun ringlet high wavy curly bob' }, mk: { w: 'waistcoat overalls sailor shirt', h: '- - cap sailor beret', a: 'part messy curly bowl cowlick short' }, fk: { w: 'pinafore pinafore kirtle', h: '- - bonnet beret floppy', a: 'ringlet braids twin bob pony wavy' } },
    greek: { m: { w: 'chiton chiton himation', h: '- - - laurel band straw', a: 'curly short page wavy ring bald' }, f: { w: 'peplos peplos himation', h: '- - veil laurel', a: 'high bun updo wavy curly' }, mk: { w: 'chiton', h: '- - laurel', a: 'curly short messy bowl' }, fk: { w: 'peplos chiton', h: '- -', a: 'high curly pony wavy' } },
    arab: { m: { w: 'thawb bisht kaftan sirwal', r: 'bisht kaftan', h: 'turban turban kufiya kufiya fez kufi -', a: 'short crop wavy curly' }, f: { w: 'kaftan kaftan bisht', h: 'hijab hijab veil veil', a: 'long wavy braid' }, mk: { w: 'thawb sirwal kaftan', h: '- - kufi turban fez', a: 'curly short messy' }, fk: { w: 'kaftan', h: '- veil kerchief', a: 'braids long curly pony' } },
    india: { m: { w: 'kurta dhoti sherwani angrakha', p: 'dhoti', r: 'sherwani', h: '- - pagri pagri turban kufi', a: 'short slick wavy curly high' }, f: { w: 'sari sari lehenga', h: '- - veil', a: 'gajra bun braid braid long' }, mk: { w: 'kurta dhoti', h: '- - pagri', a: 'short messy curly tuft' }, fk: { w: 'lehenga sari', h: '- -', a: 'braids braid twin gajra' } },
    china: { m: { w: 'hanfu tang changshan', p: 'tang', r: 'hanfu changshan', h: '- - guan putou douli band', a: 'knot knot high loose' }, f: { w: 'ruqun ruqun hanfu', h: '- - - douli', a: 'updo bun2 high long shimada' }, mk: { w: 'tang hanfu', h: '- - - douli', a: 'bun2 tuft knot' }, fk: { w: 'ruqun tang', h: '- -', a: 'bun2 twin bob' } },
    japan: { m: { w: 'kimono hakama happi', p: 'happi', r: 'hakama', h: '- - - kasa band', a: 'chonmage knot high loose' }, f: { w: 'kimono', h: '- - - kasa kerchief', a: 'shimada bun straight updo' }, mk: { w: 'kimono happi', h: '- - band', a: 'bowl tuft crop' }, fk: { w: 'kimono', h: '- -', a: 'bob straight bun2' } },
    africa: { m: { w: 'boubou dashiki shuka', r: 'boubou', h: '- - kufi fila kufi', a: 'crop crop locs bald curly' }, f: { w: 'wrapper kanga boubou', h: '- - gele wrap', a: 'afro cornrow puffs crop locs' }, mk: { w: 'dashiki shuka', h: '- - kufi', a: 'crop afro curly' }, fk: { w: 'kanga wrapper', h: '- - wrap', a: 'puffs cornrow afro' } },
    andes: { m: { w: 'poncho', h: 'chullo chullo fedora montera', a: 'short straight page' }, f: { w: 'pollera', h: 'bowler montera montera -', a: 'andes andes braid' }, mk: { w: 'poncho', h: 'chullo -', a: 'short bowl messy' }, fk: { w: 'pollera', h: '- montera chullo', a: 'andes braids' } },
    america: { m: { w: 'fringe', h: '- feather band', a: 'twobraid straight long' }, f: { w: 'fringed', h: '- - band', a: 'twobraid straight braid' }, mk: { w: 'fringe', h: '- band', a: 'straight twobraid' }, fk: { w: 'fringed', h: '- band', a: 'twobraid braids' } },
    arctic: { m: { w: 'parka', h: 'parka parka fur', a: 'short straight' }, f: { w: 'parka', h: 'parka - fur', a: 'braids straight twobraid' }, mk: { w: 'parka', h: 'parka fur', a: 'bowl' }, fk: { w: 'parka', h: 'parka -', a: 'braids bob' } },
    steppe: { m: { w: 'deel', h: 'fur kalpak - fur', a: 'short knot crop' }, f: { w: 'deel', h: 'fur - kerchief', a: 'braids twobraid braid' }, mk: { w: 'deel', h: 'fur - kalpak', a: 'crop tuft' }, fk: { w: 'deel', h: '- fur', a: 'braids twin' } },
    modern: { m: { w: 'tee hoodie suit jacket trench overalls', r: 'suit trench', h: '- - - ball beanie fedora', a: 'short part curly crop bald messy slick spiky' }, f: { w: 'dressm skirtm trench jacket tee', h: '- - - beanie floppy beret', a: 'long bob pony bun curly wavy crop side' }, mk: { w: 'tee shorts hoodie overalls', h: '- - ball beanie', a: 'spiky messy bowl curly crop cowlick' }, fk: { w: 'dressm skirtm tee overalls', h: '- - beanie beret', a: 'twin pony braids bob curly side' } },
  };
  WEAR.angrakha = { low: 'slimp', flap: 0.66, ff: 1.7, sl: 'slim', col: 'angav', mid: 'sash', ft: 'curl', fold: 'fold' };
  HAT.coif = () => T('M20,-15 C18,-36 -10,-38 -22,-22 C-28,-6 -22,12 -12,18 C-6,8 -6,-8 20,-15Z') + V('M-10,16 L2,24', 2.4) + V('M-2,-32 C-10,-24 -16,-10 -14,8', 2.2);
  FULL.add('coif');
  const FACE_M = 'plain hawk snub bulb long droop roman button lantern double sharp nochin chubby gaunt dome mouth buck ear square egg moon brow pear slope flat', FACE_F = 'plain plain button button heart heart flat flat snub snub moon egg roman double sharp chubby dome mouth buck pear long ear', FACE_O = 'wrinkle gum droop bulb double lantern ear pear egg moon', FACE_K = 'kround ksnub kdome kchubby kear kbuck kpoint ksmall ksquare';
  const MILD_A = 'soft soft round round apple mild gentle gentle calm moon', MILD_K = 'kround kround ksnub kchubby ksmall kdome', PLAIN = 'plain button flat double chubby ear egg heart dome snub pear'; // 순한 얼굴이 바탕, 두드러진 생김새는 드물게
  // 어느 겨레의 얼굴을 한 가지로 굳히지 않도록 뺀 것
  const AVOID = { arab: 'hawk droop long roman slope', africa: 'brow lantern mouth slope hawk droop long buck pear nochin', china: 'buck slope mouth', japan: 'buck slope mouth', india: 'hawk droop buck mouth', america: 'hawk droop buck mouth', andes: 'hawk droop buck mouth', arctic: 'buck mouth slope', steppe: 'buck mouth slope' };
  const PAT = 'none none stripe hoop check dot bigdot flower zigzag wave star diamond leaf dash cross lattice band button';
  const cast = (label = '아무개', { age = 'adult', sex, land = 'kr', mood, rank, prop, ...rest } = {}) => {
    const id = String(label), pick = (salt, list) => { const l = Array.isArray(list) ? list : sp(list); return l[hash(`${id}/${salt}`) % l.length]; }, roll = (salt) => hash(`${salt}:${id}`) / 4294967296;
    const n = typeof age === 'number' ? age : { baby: 1, toddler: 4, kid: 8, teen: 13, adult: 32, old: 72 }[age] || 32;
    const sx = sex ? (/^(f|girl|woman|여)/.test(sex) ? 'f' : 'm') : roll('sex') < 0.5 ? 'm' : 'f', f = sx === 'f', kid = n < 16, old = n >= 60;
    if (!has(LAND, land)) warn('land', land);
    if (typeof age !== 'number' && !['baby', 'toddler', 'kid', 'teen', 'adult', 'old'].includes(age)) warn('age', age);
    if (rank && !['poor', 'rich', 'royal'].includes(rank)) warn('rank', rank);
    const J = LAND[land] || LAND.kr, D = J[kid ? `${sx}k` : sx], A0 = J[sx], poor = rank === 'poor', rich = rank === 'rich' || rank === 'royal';
    const no = new Set(sp(AVOID[land])), faces = sp(n < 14 ? FACE_K : old ? FACE_O : f ? FACE_F : FACE_M).filter((x) => !no.has(x) && !(x === 'kbuck' && no.has('buck')));
    const body = n < 3 ? 'baby' : n < 6 ? 'kid4' : n < 11 ? 'kid8' : n < 15 ? 'kid12' : pick('body', old ? (f ? 'bent bent short pear small fat thin norm slight' : 'bent bent short thin norm belly small stoop fat tall') : n < 19 ? 'slight lanky thin norm small' : rich ? 'fat belly tall stocky norm pear' : f ? 'norm fat thin tall short pear slight stocky small lanky' : 'norm fat thin tall short strong belly stoop lanky stocky slight');
    const eastA = ['kr', 'china', 'japan', 'steppe', 'arctic'].includes(land), fr = roll('mild'), o = { face: n < 14 ? (fr < 0.72 ? pick('face', MILD_K) : pick('face', faces)) : fr < (eastA ? 0.72 : 0.6) ? pick('face', MILD_A) : fr < (f ? (eastA ? 2 : 0.96) : 0.92) ? pick('face', sp(PLAIN).filter((x) => !no.has(x))) : pick('face', faces), body, girth: +(kid ? 0.84 + roll('g') * 0.5 : 0.9 + roll('g') * 0.24).toFixed(2), height: +(kid ? 0.88 + roll('h') * 0.26 : 0.93 + roll('h') * 0.14).toFixed(2), head: +(0.94 + roll('hd') * 0.18).toFixed(2) };
    o.eyes = pick('eyes', land === 'africa' ? 'dot dot moon lash' : kid ? 'dot dot big moon lash round up' : old ? 'dot moon moon droop shut' : 'dot dot dot big moon moon droop lash'); if (o.eyes === 'round' || (o.eyes === 'lash' && !f)) o.eyes = 'big';
    if (roll('glass') < (['modern', 'euro'].includes(land) ? 0.24 : old && land !== 'greek' ? 0.12 : 0)) o.eyes = 'glass';
    o.brow = pick('brow', kid ? 'none none thin raise' : old ? 'bushy raise raise sad thin' : f ? 'none thin thin raise' : 'thick thin thin raise none');
    if (o.brow === 'bushy' && f) o.brow = 'raise';
    o.mouth = pick('mouth', kid ? (no.has('buck') ? 'smile smile smile oh' : 'smile smile smile oh grin') : 'smile smile smile flat smirk'); if (o.face === 'mouth') o.mouth = 'grin'; if (['buck', 'kbuck'].includes(o.face)) o.mouth = 'teeth';
    o.wear = pick('wear', poor && A0.p && !kid ? A0.p : rich && A0.r && !kid ? A0.r : D.w);
    o.hat = pick('hat', D.h); if (o.hat === '-') o.hat = 'none';
    if (rank === 'royal') o.hat = land === 'kr' ? (f ? 'jokduri' : 'ikseon') : land === 'china' ? (f ? 'phoenix' : 'putou') : land === 'japan' ? 'eboshi' : land === 'greek' ? 'laurel' : ['west', 'euro'].includes(land) ? (f ? 'tiara' : 'crown') : o.hat;
    o.hair = n < 3 ? pick('hair', 'tuft bald cowlick') : pick('hair', D.a);
    if (land === 'kr') { // 옷과 쓰개·머리가 서로 맞게
      if (old && o.hair === 'loose') o.hair = 'wisp';
      if (n >= 16 && n < 20) o.hair = f ? 'braid' : pick('hair', 'braid loose');
      if (o.wear === 'gwanbok' && rank !== 'royal') o.hat = 'samo';
      if (old && rich && !f && rank !== 'royal' && o.wear !== 'gwanbok') o.hat = pick('hat', 'jeongja gat biggat');
      if (f && (old || rich) && rank !== 'royal' && roll('jobawi') < 0.35) o.hat = 'jobawi';
      if (n < 7 && roll('gulle') < 0.25) o.hat = 'gulle';
      if (o.wear === 'work' && !['none', 'band', 'towel', 'paeraengi', 'satgat'].includes(o.hat)) o.hat = pick('hat', kid ? 'band none none' : 'band none paeraengi satgat');
      if (['dopo', 'durumagi'].includes(o.wear) && !f && ['band', 'towel'].includes(o.hat)) o.hat = 'gat';
      if (o.hair === 'loose' && !['none', 'band'].includes(o.hat)) o.hair = 'knot';
    }
    // 옛 남자의 빗은 머리는 맨머리일 때 드러남
    if (!kid && !f) o.beard = pick('beard', old ? 'long wide full goatee fork walrus three none bushy' : n < 19 ? 'none' : { kr: 'none none none three goatee stache short', china: 'none none three goatee stache long', japan: 'none none none stache goatee', arab: 'full short goatee long none bushy', africa: 'none none short goatee', andes: 'none none stache', america: 'none', arctic: 'none none stache', greek: 'none full short bushy none', steppe: 'none stache three goatee' }[land] || 'none none stache kaiser bushy full mutton goatee walrus short pencil stubble braided');
    else o.beard = 'none';
    if (old) { o.old = true; if (roll('grey') < 0.8) o.grey = true; } else if (['west', 'euro', 'modern', 'greek'].includes(land)) { const r = roll('hc'); if (r < 0.2) o.hairC = 'mid'; else if (r < 0.34) o.hairC = 'light'; if (o.hairC) o.beardC = o.hairC; }
    if (o.beard === 'walrus' && !o.grey) o.beard = 'short'; // 짙은 처진 수염은 부리처럼 보임
    if (o.beard === 'stache') o.beard = 'none'; // 작게 보면 찌푸린 입 같아 저절로는 뽑지 않음(직접 고르면 됨)
    // 서 있는 버릇(팔)
    o.arm = pick('arm', [undefined, undefined, [46, -108], [62, -150], [54, -122], [36, -106], [66, -168], [48, -186]]); if (!o.arm) delete o.arm; if (roll('arm2') < 0.4) o.arm2 = pick('a2', [[-50, -120], [-40, -108], [-30, -150], [-58, -134]]);
    // 무늬와 위·아래 짙기: 멀리서도 갈라 보이는 가장 큰 실마리
    o.pattern = poor && roll('pat') < 0.7 ? 'patch' : pick('pat', land === 'kr' ? (f ? 'none none none flower dot hem band leaf' : 'none none none none stripe dash check') : eastA ? 'none none stripe check dash flower wave leaf diamond' : PAT); if (o.pattern === 'none') delete o.pattern; else { o.on = pick('on', 'top low low all'); if (WEAR[o.wear].over === 'poncho') o.on = 'top'; }
    const W = WEAR[o.wear], tone = roll('tone'); if (!W.tc && !W.lc) { if (tone < 0.2) o.topC = 'light'; else if (tone < 0.36) o.topC = 'mid'; else if (tone < 0.58) o.lowC = 'mid'; else if (tone < 0.72) o.lowC = 'light'; } else if (tone < 0.3 && !W.lc) o.lowC = 'mid';
    if (['durumagi', 'dopo', 'gwanbok', 'hanfu', 'changshan', 'kimono', 'monk', 'boubou'].includes(o.wear)) { if (o.topC) o.lowC = o.topC; else delete o.lowC; if (o.pattern) o.on = 'all'; } // 위아래가 한 벌
    if (land === 'kr' && !f && WEAR[o.wear].robe) { delete o.pattern; delete o.on; o.topC = o.lowC = tone < 0.5 ? 'light' : tone < 0.72 ? 'mid' : 'dark'; }
    if (land === 'kr' && f) { // 저고리와 치마가 한눈에 갈리게
      delete o.topC; delete o.lowC; o.on = 'low';
      if (tone < 0.5) o.topC = 'light'; else if (tone < 0.62) { o.topC = 'light'; o.lowC = 'mid'; } else if (tone < 0.76) o.topC = 'mid'; else if (tone < 0.9) o.lowC = 'light'; else o.lowC = 'mid';
    }
    if (o.hat !== 'none') { const r = roll('hatc'); if (r < 0.22) o.hatC = 'light'; else if (r < 0.4) o.hatC = 'mid'; if (o.hat === 'kufiya') o.hatC = 'light'; if (['gat', 'biggat', 'samo', 'ikseon', 'top', 'jeongja'].includes(o.hat)) delete o.hatC; }
    // 작은 장식 하나
    const ac = pick('acc', { kr: '- - - - - - scarf bundle', west: '- - scarf satchel cape shawl basket', euro: '- - scarf satchel cape shawl', greek: '- - cape satchel', arab: '- - satchel beads', india: 'beads earring earring satchel -', africa: 'beads beads earring satchel -', andes: '- satchel bundle', america: 'beads beads quiver -', arctic: '- - bundle', steppe: '- satchel beads', modern: '- scarf satchel school -' }[land] || '- - satchel');
    if (n >= 3) { if (['bundle', 'basket', 'quiver', 'school'].includes(ac)) { if (!kid || ac === 'school') o.pack = ac; } else if (ac === 'cape' && !kid) o.cape = roll('cp') < 0.5 ? true : 'short'; else if (ac === 'shawl' && f) o.shawl = pick('sh', 'dark mid light'); else if (['scarf', 'satchel', 'beads', 'earring'].includes(ac)) o[ac] = true; }
    if (body !== 'baby' && body !== 'bent') { o.lean = Math.round(roll('lean') * 9 - 3); o.hd = Math.round(roll('nod') * 16 - 8); }
    if (kid && roll('fr') < 0.16) o.freckle = true; if (!kid && roll('mole') < 0.08) o.mole = true;
    if (kid && f && roll('tie') < 0.3) o.red = 'tie';
    if (prop === true) o.prop = pick('prop', kid ? 'ball flower basket stick book lantern' : old ? 'cane gnarl staff basket lantern fan' : { kr: 'fan basket hoe book lantern broom', west: 'basket hoe broom book pail lantern', modern: 'bag umbrella book flower' }[land] || 'basket staff scroll bowl lantern'); else if (prop) o.prop = prop;
    else if (body === 'bent' && roll('cane') < 0.6) o.prop = pick('cn', 'cane gnarl');
    if (body === 'bent' && ['cane', 'gnarl', 'staff'].includes(o.prop)) o.arm = [58, -122];
    Object.assign(o, rest);
    o.base = { eyes: o.eyes, brow: o.brow, mouth: o.mouth }; // 타고난 표정: mood 가 있으면 mood 를 따름
    if (mood) o.mood = mood;
    Object.defineProperty(o, 'toString', { value: () => who(o), enumerable: false });
    return o;
  };
  const names = { face: Object.keys(FACES), eyes: Object.keys(EYES), brow: Object.keys(BROW), mouth: Object.keys(MOUTH), mood: Object.keys(MOOD), hair: Object.keys(HAIR), beard: Object.keys(BEARD), hat: Object.keys(HAT), body: Object.keys(BODY), wear: Object.keys(WEAR), pattern: Object.keys(PATTERN), prop: Object.keys(PROP), pack: Object.keys(PACK), land: Object.keys(LAND) };
  return { who, bust, back, hand, cast, spot, names };
};
