// 모래그림 부품: 그리스 신화의 신과 사람들. 여러 편에 나오는 인물을 늘 같은 모습으로 그림(몸은 kit-look, 머리 장식은 여기서 덧그림).
//   import greek from './kit-greek.js';  export default (k) => { const { G, N } = k, { who, line, dot, ink, key, zeus, athena } = greek(k); …
//
// ■ 쓰는 법
//   zeus({ 옵션 })  발끝(0,0), 오른쪽을 봄: G(300, 580, zeus({ arm: [92, -180] }), 1.1). 왼쪽은 G(x, y, …, 크기, -1)
//   옵션은 kit-look 의 who 와 같음(arm·arm2·hd·lean·walk·sit·kneel·mood·hold …). 인물에 정해 둔 것도 덮어씀: poseidon({ hold: '' }) 이면 삼지창 없음
//   zeus({ big: true, zoom, look: [dx, dy] })  화면 가득 얼굴(머리 장식까지): G(600, 675, zeus({ big: true, mood: 'angry' }))
//   make({ kit-look 옵션 }, 머리 장식 그림)  한 편에만 나오는 인물 만들기. 장식은 머리 가운데가 원점이고 머리 반지름이 약 27
//     보기: const hera = make({ body: 'tall', hair: 'updo', wear: 'peplos' }, line('M-23,-12 C-8,-22 10,-22 22,-15', 5, L));  hera({ mood: 'happy' })
//
// ■ 신 — 이름(굳은 특징, 어른 보통 키 1 에 견준 키)
//   zeus 제우스: 떡 벌어진 어깨, 물결 머리와 풍성한 수염, 뾰족 왕관, 긴 망토 1.08     poseidon 포세이돈: 다부진 몸, 배까지 오는 수염, 물결 관, 삼지창
//   hades 하데스: 껑충하고 뾰족턱, 염소수염, 높은 관, 짙은 망토, 두 갈래 창     athena 아테나: 껑충한 키, 볏 달린 투구, 긴 창(부엉이는 owl 로 따로)
//   hermes 헤르메스: 껑충한 젊은이, 날개 챙모자, 발목 날개(땅에 선 자세에 맞춤), 뱀 두 마리 지팡이     apollo 아폴론: 늘어진 곱슬, 흰 머리띠, 물방울무늬 옷, 화살통 1.06
//   demeter 데메테르: 넉넉한 몸, 밀 이삭 관, 나뭇잎무늬 옷과 숄     persephone 페르세포네: 가냘픈 소녀, 붉은 꽃 두 송이, 꽃무늬 옷 .88
//   eros 에로스: 통통한 꼬마, 곱슬머리, 파닥이는 작은 날개(활은 따로)
// ■ 티탄·사람
//   cronus 크로노스: 산만 한 왕, 주걱턱, 갈래 수염, 뾰족 왕관, 지그재그 옷     rhea 레아: 긴 천을 두른 어머니, 마름모무늬 옷
//   prometheus 프로메테우스: 큰 몸, 뻗친 머리에 흰 띠, 짧은 수염, 기운 옷     epimetheus 에피메테우스: 배불뚝이, 통통한 볼, 뻗친 머리 한 가닥
//   pandora 판도라: 가는 몸, 올린 머리에 붉은 띠, 귀고리와 목걸이, 별무늬 옷     heracles 헤라클레스: 사자 머리 두건을 쓴 네모턱 장사
// ■ 물건(그림 조각. 손잡이가 원점이라 hold·prop 이나 G 로 놓음)
//   trident 삼지창 · caduceus 뱀 두 마리 지팡이 · bolt 붉은 번개(손에 쥔 아래쪽이 원점) · petasos 날개 챙모자(머리 가운데가 원점) · erosWing 날개 한 짝
//   owl(크기, x, y) 아테나의 부엉이(앞모습, 발끝이 원점, 높이 84) · bloom(x, y, 반지름, 색) 다섯 잎 꽃
//   key(y, x0, x1, 크기) 그리스 도자기의 네모 물결 띠(흰 선이라 짙은 바탕 위에)
// ■ 그리기 도우미  line(길, 굵기, 색) 굵은 선 · dot(x, y, r, 색) 점 · ink(길, 테두리) 흰 테두리를 두른 짙은 덩어리 · who·bust·back·hand·spot·cast 는 kit-look 것 그대로
//   맨살(살빛 SKIN 을 따라 저절로 바뀜): limbs(길, 테두리까지 굵기, 살 굵기) 맨팔 · skin(길, 테두리) 손·얼굴 덩어리 · fist(x, y, r) 둥근 주먹 · crease(길, 굵기) 손금·손가락 선
//     손수 그리는 맨팔·맨손은 line·ink 가 아니라 이것으로 그려야 얼굴 색과 맞음
import look from './kit-look.js';

export default (k) => {
  const { K, L, RED, A, G, P, cut } = k;
  const { cast, back, who, bust, hand, spot } = look(k);
  const line = (d, w = 6, c = K, x = '') => P(d, `fill="none" stroke="${c}" stroke-width="${w}" ${x}`);
  const dot = (x, y, r, c = K, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
  const ink = (d, w = 3) => P(d, `fill="${K}" stroke="${L}" stroke-width="${w}"`);
  // 살빛에 맞춘 맨팔·맨손(화면 가득한 얼굴 곁에 손수 그릴 때). kit-look 의 SKIN 이 밝으면 저절로 밝은 살에 짙은 테두리
  const lit = hand({ pose: 'fist' }) === hand({ pose: 'fist', skin: 'light' }), [SK, SL] = lit ? [L, K] : [K, L];
  const limbs = (d, w1, w2, d2 = d) => line(d, w1, SL) + line(d2, w2, SK);
  const skin = (d, w = 5) => P(d, `fill="${SK}" stroke="${SL}" stroke-width="${w}"`);
  const fist = (x, y, r, w = 5) => dot(x, y, r, SK, `stroke="${SL}" stroke-width="${w}"`);
  const crease = (d, w = 5) => line(d, w, SL);
  // 사람 + 머리에 얹는 그림(머리 가운데가 원점). f({ big: true }) 면 화면 가득 얼굴
  const make = (base, art = '') => (o = {}) => {
    const p = { ...Object.fromEntries(Object.entries(base).filter(([n]) => !(n in o))), ...o }; // 덮어쓴 눈·입이 mood 뒤에 오게(그래야 mood 를 이김)
    if (p.big) return `<g>${bust(p)}<g transform="scale(${p.zoom || 1}) translate(6,-300) scale(7.8) rotate(${p.hd || 0})">${art}</g></g>`;
    const q = spot(p), z = (q.tall + q.head[1]) / 27;
    return `<g>${who(p)}<g transform="translate(${q.head}) scale(${z.toFixed(2)}) rotate(${(p.hd || 0) + (p.lean || 0) * 0.38})">${art}</g></g>`;
  };
  // 그리스 도자기의 네모 물결 띠
  const key = (y, x0 = -20, x1 = 1220, s = 1) => cut(Array.from({ length: Math.ceil((x1 - x0) / (44 * s)) }, (_, i) => `M${x0 + i * 44 * s},${y} h${36 * s} v${-26 * s} h${-24 * s} v${14 * s} h${12 * s}`).join(' '), 4 * Math.max(0.8, s));
  const bolt = P('M-6,14 L-8,-30 L-32,-24 L6,-112 L8,-60 L32,-66Z', `fill="${RED}" stroke="${K}" stroke-width="4"`);
  const zeus = make({ body: 'strong', height: 1.08, face: 'roman', hair: 'wavy', beard: 'full', brow: 'thick', wear: 'himation', cape: true, hs: 1 }, ink('M-24,-13 L-30,-40 L-16,-29 L-10,-54 L1,-33 L14,-55 L16,-30 L31,-38 L24,-11 C10,-19 -10,-20 -24,-13Z', 2.2) + cut('M-20,-20 C-8,-25 8,-25 21,-18', 2.6));
  const trident = ink('M-5,170 L-4,-92 H-34 V-138 L-24,-156 L-16,-136 V-108 H-6 V-146 L2,-172 L10,-146 V-108 H20 V-136 L28,-156 L38,-138 V-92 H8 L7,170Z', 3);
  const poseidon = make({ body: 'stocky', face: 'bulb', hair: 'long', beard: 'long', brow: 'thick', wear: 'himation', pattern: 'wave', hold: trident }, ink('M-24,-12 C-34,-26 -30,-40 -20,-44 C-22,-36 -18,-32 -12,-32 C-14,-46 -4,-56 6,-54 C0,-46 2,-38 8,-34 C10,-46 20,-50 28,-46 C22,-40 24,-30 23,-11 C10,-19 -10,-20 -24,-12Z', 2.2));
  const hades = make({ body: 'tall', face: 'sharp', hair: 'straight', beard: 'goatee', brow: 'thick', wear: 'himation', topC: 'dark', cape: true, hold: ink('M-5,172 L-4,-92 C-26,-96 -28,-124 -20,-156 L-10,-150 C-14,-126 -10,-108 1,-106 C12,-108 16,-126 12,-150 L22,-156 C30,-124 28,-96 7,-92 L6,172Z', 3) }, ink('M-24,-10 L-27,-58 L-15,-32 L-8,-66 L1,-34 L10,-66 L16,-32 L28,-58 L24,-9 C10,-17 -10,-18 -24,-10Z', 2.2) + dot(0, -22, 3.6, L));
  const athena = make({ body: 'tall', girth: 0.95, face: 'gentle', hair: 'long', eyes: 'lash', hat: 'greek', wear: 'peplos', pattern: 'hem', shawl: false, hold: ink('M-4,172 V-120 L-13,-122 L1,-172 L15,-122 L6,-120 V172Z', 3) });
  // 아테나의 부엉이(앞모습, 발끝이 원점)
  const owl = (s = 1, x = 0, y = 0) => G(x, y, ink('M-20,0 C-36,-20 -34,-52 -26,-66 L-28,-84 L-12,-74 H12 L28,-84 L26,-66 C34,-52 36,-20 20,0Z', 3) + dot(-12, -56, 11, L) + dot(12, -56, 11, L) + dot(-11, -56, 5) + dot(13, -56, 5) + P('M-5,-48 h10 l-5,12Z', `fill="${L}"`) + cut('M-14,-24 l5,7 l5,-7 M2,-24 l5,7 l5,-7 M-8,-12 l5,6 l5,-6', 3), s);
  const wing = 'M-14,-26 C-34,-34 -52,-52 -54,-76 C-44,-66 -38,-62 -34,-62 C-38,-70 -38,-78 -36,-84 C-24,-66 -10,-54 -4,-36Z';
  const petasos = ink('M-40,-12 C-24,-24 22,-26 42,-16 C24,-8 -20,-4 -40,-12Z', 2.2) + ink('M-19,-17 C-20,-42 18,-44 20,-19 C8,-23 -8,-22 -19,-17Z', 2.2) + ink(wing, 2.2) + cut('M-14,-36 L-42,-64 M-10,-42 L-32,-72', 2);
  const caduceus = ink('M-4,92 L-4,-74 H4 L4,92Z', 2.4) + line('M0,40 C-26,24 -22,4 0,-6 C20,-16 18,-34 0,-42 M0,40 C26,24 22,4 0,-6 C-20,-16 -18,-34 0,-42', 6) + ink('M0,-60 C-16,-84 -40,-86 -52,-78 C-40,-60 -20,-50 0,-52 C20,-50 40,-60 52,-78 C40,-86 16,-84 0,-60Z', 2.4) + dot(0, -80, 9);
  // 발목의 작은 날개는 땅에 섰을 때만(fly 면 아래쪽에 같이 그림)
  const hermesBody = make({ body: 'lanky', face: 'button', hair: 'curly', wear: 'chiton', cape: 'short', hold: caduceus }, petasos);
  const hermes = (o = {}) => `<g>${hermesBody(o)}${o.big ? '' : [-20, 16].map((x) => ink(`M${x},-14 C${x - 12},-15 ${x - 22},-24 ${x - 24},-36 C${x - 16},-32 ${x - 6},-30 ${x},-24Z`, 2.4)).join('')}</g>`;
  const apollo = make({ body: 'norm', height: 1.06, face: 'roman', hair: 'ringlet', wear: 'chiton', pattern: 'dot', on: 'low', cape: 'short', pack: 'quiver' }, line('M-23,-9 C-8,-17 8,-18 22,-13', 5, L));
  const wheat = [[-18, -24, -34], [-8, -30, -14], [4, -31, 6], [15, -26, 26]].map(([x, y, r]) => `<g transform="translate(${x},${y}) rotate(${r})">${ink('M0,4 C-8,-4 -8,-14 0,-32 C8,-14 8,-4 0,4Z', 1.8)}${cut('M0,0 V-20 M0,-6 l-4,-5 M0,-6 l4,-5 M0,-14 l-3,-4 M0,-14 l3,-4', 1.6)}</g>`).join('');
  const demeter = make({ body: 'pear', face: 'soft', hair: 'bun', eyes: 'lash', wear: 'peplos', pattern: 'leaf', on: 'low', shawl: true }, wheat + line('M-24,-14 C-8,-24 10,-24 22,-16', 4.5, L));
  const bloom = (x, y, r = 7, c = RED) => [0, 72, 144, 216, 288].map((a) => dot((x + r * Math.sin(a / 57.3)).toFixed(1), (y - r * Math.cos(a / 57.3)).toFixed(1), r * 0.62, c)).join('') + dot(x, y, r * 0.42, L);
  const persephone = make({ body: 'slight', height: 0.88, face: 'button', hair: 'wavy', eyes: 'lash', wear: 'peplos', pattern: 'flower', on: 'low' }, bloom(-12, -24, 8) + bloom(6, -28, 7));
  const erosWing = ink('M-14,-64 C-40,-104 -78,-108 -92,-92 C-84,-88 -80,-82 -82,-76 C-74,-76 -70,-70 -72,-62 C-62,-64 -58,-58 -58,-50 C-44,-48 -26,-50 -14,-56Z', 3) + cut('M-24,-68 C-40,-84 -58,-90 -76,-88 M-24,-62 C-40,-70 -52,-72 -66,-70', 3);
  const erosBody = make({ body: 'kid4', face: 'kchubby', hair: 'curly', wear: 'chiton' });
  const eros = (o = {}) => `<g>${o.big ? '' : A(erosWing, { o: [-14, -60], r: [-8, 12] })}${erosBody(o)}</g>`;
  const prometheus = make({ body: 'giant', girth: 0.86, face: 'plain', hair: 'messy', beard: 'short', wear: 'chiton', pattern: 'patch', on: 'low' }, line('M-23,-10 C-8,-17 8,-18 22,-13', 5, L));
  const epimetheus = make({ body: 'belly', height: 0.96, face: 'chubby', hair: 'cowlick', beard: 'stubble', wear: 'chiton', pattern: 'button', on: 'top' });
  const pandora = make({ body: 'thin', face: 'mild', hair: 'updo', eyes: 'lash', earring: true, beads: true, wear: 'peplos', pattern: 'star', on: 'low' }, line('M-23,-12 C-8,-22 10,-22 22,-15', 5, RED));
  const lionHood = ink('M-30,26 C-46,-4 -40,-40 -8,-46 C4,-52 22,-48 34,-38 L42,-24 L30,-18 L22,-24 C8,-24 -4,-16 -10,-2 C-12,14 -16,24 -20,34Z M-20,-40 C-28,-54 -18,-62 -8,-56 L-4,-46Z', 2.2) + dot(18, -36, 3.4, L) + P('M26,-22 l3,9 l5,-10Z', `fill="${L}"`) + cut('M-32,14 l8,-6 M-36,0 l9,-4 M-36,-14 l9,0 M-30,-28 l8,4', 2);
  const heracles = make({ body: 'strong', girth: 1.15, height: 1.05, face: 'square', hair: 'short', beard: 'short', wear: 'chiton', cape: 'short', capeC: 'mid' }, lionHood);
  const cronus = make({ body: 'giant', girth: 1.18, face: 'lantern', hair: 'long', beard: 'fork', brow: 'one', wear: 'himation', pattern: 'zigzag', on: 'low' }, ink('M-25,-10 L-34,-46 L-18,-32 L-12,-60 L0,-36 L14,-60 L18,-32 L34,-46 L25,-9 C10,-17 -10,-18 -25,-10Z', 2.2));
  const rhea = make({ body: 'norm', face: 'gentle', hair: 'long', hat: 'veil', eyes: 'lash', wear: 'peplos', pattern: 'diamond', on: 'low' });
  return {
    who, bust, back, hand, spot, cast, make, line, dot, ink, key, limbs, skin, fist, crease,
    zeus, poseidon, hades, athena, hermes, apollo, demeter, persephone, eros,
    prometheus, epimetheus, pandora, heracles, cronus, rhea,
    trident, caduceus, bolt, petasos, erosWing, owl, bloom,
  };
};
