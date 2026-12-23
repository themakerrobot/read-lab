// 모래그림 부품: 자주 나오는 동물·괴물의 서로 다른 생김새. 같은 호랑이라도 이야기마다 다른 호랑이를 씀.
// 쓰는 법: const b = beasts(k); G(x, y, b.tigerOld({ up: true, arm: [60, -130], acc: 'gat' }), 1)
// 모두 오른쪽을 보고(왼쪽은 G(…, 크기, -1)), 원점은 발끝 바닥. 견줄 키: 어른 약 265, 아이 약 115. ※ [몸] 은 몸 가운데가 원점.
//
// ■ 네발 동물(tiger~ lion~) 공통 옵션 — kit-animals.js 와 같은 이름
//   (없음) 네 발로 섬(토끼는 앉음, stand 면 섬) · walk 걷기(발 두 자세) · run 달리기(땅에서 조금 뜸, 두 자세) · sit 앉음 · lie 엎드려 잠(shut:false 면 눈 뜸)
//   up 두 발로 섬: arm·arm2 손끝 [x,y] 또는 [어깨,팔꿈치,손], null 이면 숨김 · walk · lean 기울기 · cloth 저고리 깃과 띠 · cane 앞손에 지팡이
//   big 앞에서 본 얼굴을 화면 가득(아래) · open 입 벌림 · hd 고개(음수면 위로) · low 목 숙임 각도 · shut 눈 감음 · white 흰 동물 · rim 흰 테두리(어두운 것 앞에 설 때)
//   acc 장신구 하나나 여럿(['bag', 'scarf']). 빨강이 드는 것은 한 장면에 한둘만
//     머리: gat 갓 · straw 삿갓 · crown 붉은 관 · leaf 연잎 · flower 붉은 꽃 · kerchief 흰 머릿수건 · band 흰 머리띠 · specs 안경 · patch 안대
//     목: scarf 붉은 목도리 · bell 방울 · ribbon 붉은 리본 · beads 구슬 · collar 붉은 목줄     등: bag 봇짐
//
// 이름          생김새                                                        네발 키×길이   up 키  up 손끝
// tigerBrave    우람함: 떡 벌어진 어깨, 볼 갈기, 굵은 쐐기 줄, 송곳니, 매서운 눈     208×409     321   139,-165
// tigerOld      늙음: 꺼진 등과 솟은 어깨뼈, 해진 귀, 흰 눈썹, 처진 긴 수염, 성긴 줄  131×374     282   78,-145
// tigerFat      뚱뚱함: 공 같은 몸, 짧은 다리, 작은 귀, 겹턱, 웃는 눈, 흰 배         152×310     265   120,-133
// tigerThin     마름: 껑충한 다리, 긴 목, 좁은 얼굴, 동그란 눈, 촘촘한 가는 줄        228×430     317   61,-211
// tigerSilly    어수룩함: 큰 머리, 접힌 귀, 왕방울 눈, 내민 붉은 혀, 꺾인 꼬리        205×367     278   87,-117
// tigerCub      새끼: 큰 머리와 큰 귀, 짧은 몸, 토막 꼬리                          128×200     174   62,-62
// rabbitLop     귀가 축 늘어진 통통이          rabbitHare  껑충한 산토끼(아주 긴 귀, 매서운 눈)   rabbitTrick 한 귀 꺾인 꾀보(앞니, 흰 조끼)
//               앉은 키 115·220·194          up 키 150·284·230                              up 손끝 60,-78 · 44,-136 · 52,-97
// foxSly        날씬함, 아주 긴 주둥이와 큰 꼬리, 가는 눈 162   foxOld 늙은 여우(수염, 해진 귀) 107, tails: 9 면 구미호   foxPlump 귀가 아주 큰 통통한 새끼 134
//               up 키 233·198·182            up 손끝 44,-130 · 45,-108 · 52,-63
// wolfGaunt     비쩍 마르고 갈비뼈 149          wolfAlpha 우두머리(온몸 갈기, 흉터) 184         wolfShabby 어리숙함(접힌 귀, 기운 자리, 이 하나) 127
//               up 키 267·278·217            up 손끝 52,-160 · 89,-139 · 70,-111
// bearBig       반달가슴, 솟은 어깨 144          bearHoney 둥글둥글 순둥이(흰 주둥이와 배) 113    bearShag 털보(앞머리가 눈을 덮음) 143
//               up 키 284·196·246            up 손끝 126,-143 · 99,-87 · 106,-118
// dogShag       삽살개(긴 털이 눈을 가림) 105     dogSpry 쫑긋한 귀, 말린 꼬리 144                dogHound 긴 몸 짧은 다리, 긴 귀, 붉은 목줄 95(acc: [] 면 없음)
//               up 키 172·207·182            up 손끝 67,-84 · 51,-115 · 56,-110
// catFat        뚱보 줄무늬(심드렁한 눈) 97      catAlley 마른 떠돌이(찢긴 귀, 꺾인 꼬리, 흉터) 146   catFluff 긴 털(부푼 꼬리) 123
//               up 키 165·192·175            up 손끝 71,-73 · 39,-116 · 58,-88
// mouseRound    공 같은 몸, 아주 큰 귀 79        mouseLong 길쭉한 들쥐(앞니, 긴 꼬리) 71         mouseOld 굽은 등, 안경, 긴 수염 70
//               up 키 135·144·140            up 손끝 46,-50 · 37,-87 · 42,-65
// lionKing      온 어깨를 덮은 갈기 196          lionOld 성긴 갈기, 꺼진 등, 흰 눈썹 122           lionYoung 볏처럼 막 돋은 갈기 183
//               up 키 289·246·264            up 손끝 94,-151 · 63,-140 · 63,-148
//
// ■ 까마귀: crowScruff 부스스, 큰 부리 110 · crowSleek 매끈, 긴 꼬리, 구슬 목걸이 112 · crowOld 구부정, 흰 눈썹, 턱 깃 71
//   fly 날기[몸, 두 자세, 폭 약 170~210] · low 쪼기 · walk · open · hd · shut · carry 부리에 문 것 · acc · white · rim · big
// ■ 개구리: frogFat 두꺼비꼴(사마귀, 턱주머니) 94 · frogSlim 가는 다리, 왕눈, 둥근 발가락 105 · frogLeaf 연잎 모자 130(acc: [] 면 없음)
//   jump 뜀 · up 섬(152·172·182, 기본 손끝 64,-88 · 41,-120 · 51,-88) · open · hd · shut · acc · big
// ■ 도깨비(키, 기본 손끝): goblinOne 외뿔 218 [56,-74] · goblinTwo 두 뿔, 떡 벌어진 어깨 255 [86,-87] · goblinEye 외눈 공 몸 154 [92,-52]
//   goblinLeg 외다리, 삿갓 231 [50,-96] · goblinTall 키다리, 처진 코 341 [60,-172] · goblinShort 땅딸보, 왕귀 126 [50,-30]
//   goblinFur 털북숭이 211 [78,-84] · goblinChief 대장: 뿔 셋, 쇠 박힌 큰 방망이 337(뿔 끝 312) [104,-166]
//   옵션: arm·arm2(손끝, null 숨김) · walk · sit 바닥에 앉음 · hop 콩콩 뜀 · dance 춤(두 자세) · stick 방망이(대장은 기본, false 면 빈손) · tilt 방망이 기울기
//         lean · hd · open · shut · acc(머리에 쓰는 것) · white · rim · big
// ■ 거인(같은 옵션): giantBrute 털옷에 통나무 방망이 455(방망이 끝 532) [170,-270] · giantFeast 배불뚝이, 앞치마, 국자 426 [176,-276] · giantStone 바위 몸, 머리에 나무 496(arm·arm2·walk·sit·open·shut·hd)
// ■ 용·이무기: dragonRise[몸] 하늘로 솟는 늙은 용 363×632(pearl 여의주, open:false) · dragonPot 배불뚝이 서양 용 384(open·fire 불·lie 잠 폭 410·arm·arm2)
//   dragonBaby 새끼 용 166(egg 알껍데기, fly 떠 있음, fire, arm) · imugi 뿔 없는 큰 구렁이 292(crawl 기어감 폭 600, up 솟음 402, open) · 모두 hd·shut·big
// ■ shade 하얀 그림자(귀신 대신, 무섭지 않게) 230: kind 'mist'·'sleeve' 긴 소매·'lamp' 등불·'small' 아이만 함, face:false 눈 없음, op, arm. 어두운 하늘(night·late)에서 잘 보임
//
// ■ big 얼굴(위 이름 모두, shade 빼고): 얼굴 가운데가 원점, 폭 260~580, 높이 330~560. G(600, 310, b.tigerSilly({ big: true }), 1.3) 이면 화면 가득
//   mood 'happy' 웃는 눈 · 'mad' 노려봄 · 'sad' · 'wow' 놀람 / look [x, y] 눈동자 쏠림(-1~1) / open · shut · acc(머리 것) · white
export default (k) => {
  const { K, L, RED, A, G, P, cut, at } = k;
  const INK = '#1a100b'; // 흰 동물에서도 뒤집히지 않는 검정

  /* ---------- 도구 ---------- */
  const f = (n) => +n.toFixed(1);
  const smooth = (p, n = 6) => {
    if (p.length < 3) return p;
    const out = [];
    for (let i = 0; i < p.length - 1; i++) {
      const [a, b, c, d] = [p[i - 1] || p[i], p[i], p[i + 1], p[i + 2] || p[i + 1]];
      for (let j = 0; j < n; j++) {
        const t = j / n, u = t * t, v = u * t;
        out.push(b.map((_, m) => 0.5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * u + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * v)));
      }
    }
    out.push(p.at(-1));
    return out;
  };
  // 굵기가 바뀌는 관 [x, y, 반지름]
  const tube = (pts, x = '') => {
    const s = smooth(pts), a = [], b = [];
    s.forEach(([px, py, r], i) => {
      const p = s[i - 1] || s[i], q = s[i + 1] || s[i], w = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
      const nx = ((q[1] - p[1]) / w) * r, ny = (-(q[0] - p[0]) / w) * r;
      a.push(`${f(px + nx)},${f(py + ny)}`);
      b.unshift(`${f(px - nx)},${f(py - ny)}`);
    });
    const r0 = f(Math.max(0.5, s[0][2])), r1 = f(Math.max(0.5, s.at(-1)[2]));
    return P(`M${a.join(' L')} A${r1},${r1} 0 0 1 ${b.join(' L')} A${r0},${r0} 0 0 1 ${a[0]}Z`, x);
  };
  // 점을 부드럽게 이은 닫힌 덩어리 / 왼쪽 오른쪽이 같은 덩어리(오른쪽 점만 위에서 아래로)
  const blob = (p, x = '') => {
    const n = p.length;
    return P(`M${p[0]} ${p.map((_, i) => { const [a, b, c, d] = [p[(i + n - 1) % n], p[i], p[(i + 1) % n], p[(i + 2) % n]]; return `C${f(b[0] + (c[0] - a[0]) / 6)},${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (d[0] - b[0]) / 6)},${f(c[1] - (d[1] - b[1]) / 6)} ${c[0]},${c[1]}`; }).join(' ')}Z`, x);
  };
  const sym = (r, x) => blob([...r, ...r.filter((q) => q[0] > 1).reverse().map((q) => [-q[0], q[1]])], x);
  const halo = `stroke="${L}" stroke-width="6" paint-order="stroke"`;
  const halo4 = `stroke="${L}" stroke-width="4" paint-order="stroke"`;
  const dot = (x, y, r, c) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}"${c ? ` fill="${c}"` : ''}/>`;
  const oval = (x, y, a, b, c, rot = 0) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${a}" ry="${b}"${c ? ` fill="${c}"` : ''}${rot ? ` transform="rotate(${rot},${x},${y})"` : ''}/>`;
  const light = (d) => P(d, `fill="${L}"`);
  const red = (d) => P(d, `fill="${RED}"`);
  const puff = (cx, cy, rx, ry, n, r, x = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" ${x}/>` + Array.from({ length: n }, (_, i) => dot(cx + rx * Math.cos((i / n) * 6.283), cy + ry * Math.sin((i / n) * 6.283), r)).join('');
  const wire = (d, w = 2.6) => P(d, `fill="none" stroke="${INK}" stroke-width="${w}"`);
  const fr = () => at.line % 2; // 문장마다 번갈아 0·1
  const mirror = (s) => `<g transform="scale(-1,1)">${s}</g>`;
  // 등(side 1)이나 배(-1) 가장자리에서 안으로 파고드는 쐐기 무늬. ts 는 몸통 관을 따라간 자리(0~1)
  const along = (sp, t) => {
    const s = smooth(sp, 12), i = Math.min(s.length - 2, Math.max(0, Math.floor(t * (s.length - 1)))), [a, b] = [s[Math.max(0, i - 1)], s[i + 1]], w = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return { p: s[i], T: [(b[0] - a[0]) / w, (b[1] - a[1]) / w] };
  };
  const bands = (sp, ts, { w = 9, d = 1, c = 6, side = 1, line = 0 } = {}) => {
    const s = ts.map((t, i) => {
      const { p: [x, y, r], T: [u, v] } = along(sp, t), n = [v * side, -u * side], dd = Array.isArray(d) ? d[i % d.length] : d;
      const q = (h, m) => `${f(x + n[0] * r * h + u * m)},${f(y + n[1] * r * h + v * m)}`;
      return line ? `M${q(1.05, 0)} Q${q(1 - dd * 0.5, c)} ${q(1 - dd, 0)}` : `M${q(1.08, -w / 2)} Q${q(1 - dd * 0.55, c - w * 0.55)} ${q(1 - dd, c * 0.4)} Q${q(1 - dd * 0.45, c + w * 0.55)} ${q(1.08, w / 2)}Z`;
    }).join(' ');
    return line ? cut(s, line) : light(s);
  };
  // 둥근 몸 가장자리에서 안으로 모이는 쐐기 무늬(각도는 도, -90 이 위)
  const rays = (cx, cy, rx, ry, degs, w = 12, d = 0.4) => light(degs.map((g) => { const a = g * 0.01745, e = (w / rx) * 0.6, q = (t, m) => `${f(cx + Math.cos(t) * rx * m)},${f(cy + Math.sin(t) * ry * m)}`; return `M${q(a - e, 1.06)} Q${q(a - e * 0.1, 1 - d * 0.5)} ${q(a + e * 0.8, 1 - d)} Q${q(a + e * 1.5, 1 - d * 0.5)} ${q(a + e, 1.06)}Z`; }).join(' '));
  // 몸통 관 가장자리에 삐죽한 털. lean 이 크면 뒤로 누움
  const fur = (sp, n, len, { side = 1, lean = -0.8, from = 0, to = 1 } = {}) => P(Array.from({ length: n }, (_, i) => {
    const { p: [x, y, r], T: [u, v] } = along(sp, from + ((to - from) * (i + 0.5)) / n), h = [v * side, -u * side], l = len * (i % 2 ? 1 : 0.7), w = len * 0.42;
    return `M${f(x + h[0] * r * 0.8 - u * w)},${f(y + h[1] * r * 0.8 - v * w)} L${f(x + h[0] * (r + l) + u * l * lean)},${f(y + h[1] * (r + l) + v * l * lean)} L${f(x + h[0] * r * 0.8 + u * w)},${f(y + h[1] * r * 0.8 + v * w)}Z`;
  }).join(' '));
  // 흰 동물(테두리 + 색 뒤집기), 어두운 것 앞에 설 때 흰 테두리(rim)
  const wrap = (s, o = {}) => (o.white
    ? `<g><g fill="${K}" stroke="${K}" stroke-width="7">${s.replaceAll(L, K)}</g><g fill="${L}">${s.replaceAll(L, '#w').replaceAll(K, L).replaceAll('#w', K)}</g></g>`
    : `<g>${o.rim ? `<g fill="${L}" stroke="${L}" stroke-width="12">${s.replaceAll(K, L).replaceAll(RED, L).replaceAll(INK, L)}</g>` : ''}<g fill="${K}">${s}</g></g>`);

  /* ---------- 옆얼굴 눈 ---------- */
  // 눈 꼴: dot 점 · ring 동그란 눈 · mean 매서움 · sly 가늘게 웃음 · sleepy 졸린 눈 · sad 처짐
  const ey = (x, y, r, t, o = {}) => {
    if (o.shut) return cut(`M${x - r * 1.3},${y} q${r * 1.3},${r * 1.2} ${r * 2.6},0`, Math.max(2.8, r * 0.6));
    const s = ({
      ring: () => dot(0, 0, 1.45, L) + dot(0.42, 0.1, 0.72, K),
      mean: () => light('M-1.6,-.9 Q0,-.9 1.7,.5 Q.2,1.2 -.9,.6 Q-1.5,.1 -1.6,-.9Z') + dot(0.35, 0.2, 0.42, K),
      sad: () => light('M-1.6,.7 Q-.6,-.9 1.5,-1 Q1.4,.9 0,1.1 Q-1,1.2 -1.6,.7Z') + dot(0.4, 0.05, 0.5, K),
      sleepy: () => light('M-1.5,-.1 H1.5 Q1.2,1.4 0,1.4 Q-1.2,1.4 -1.5,-.1Z') + dot(0.4, 0.5, 0.55, K),
    })[t];
    if (t === 'sly') return cut(`M${x - r * 1.7},${y + r * 0.5} Q${x},${y - r * 1.5} ${x + r * 1.7},${y + r * 0.2}`, Math.max(3, r * 0.75));
    return s ? `<g transform="translate(${x},${y}) scale(${r})">${s()}</g>` : dot(x, y, r, L);
  };

  /* ---------- 장신구(acc). 머리에 쓰는 것·목에 두는 것 ---------- */
  const headAcc = (a, [x, y, w], [ex, ey0, er]) => {
    const g = (s) => `<g transform="translate(${x},${y}) scale(${w / 20})">${s}</g>`;
    return ({
      gat: () => g(P('M-40,4 Q0,-10 42,4 Q0,14 -40,4Z M-15,0 L-12,-28 H13 L16,0Z', halo4) + cut('M-14,-5 H15', 3)),
      straw: () => g(P('M-40,8 Q0,-34 4,-34 Q10,-30 42,8 Q0,18 -40,8Z', halo4) + cut('M-24,4 L2,-28 M-4,8 L4,-28 M20,6 L6,-28', 2.6)),
      crown: () => g(P('M-17,3 L-22,-24 L-9,-12 L0,-30 L9,-12 L22,-24 L17,3Z', `fill="${RED}" ${halo4}`)),
      leaf: () => g(P('M-34,8 C-34,-16 -14,-24 0,-22 C18,-24 36,-14 36,8 L24,3 L16,9 L6,2 L-4,9 L-14,3 L-24,9Z M-2,-20 q4,-12 12,-14 l3,5 q-6,4 -8,10Z', halo4) + cut('M0,-16 L-22,2 M2,-16 L2,-2 M5,-16 L24,0', 2.4)),
      flower: () => g([0, 1, 2, 3, 4].map((i) => dot(-12 + 8 * Math.cos(i * 1.257), -2 + 8 * Math.sin(i * 1.257), 5.6, RED)).join('') + dot(-12, -2, 4, L)),
      kerchief: () => g(P('M-24,14 C-26,-12 -10,-20 4,-18 C18,-16 22,-6 20,2 L-18,14 L-34,24 L-32,12Z', `fill="${L}" stroke="${INK}" stroke-width="3.5"`)),
      band: () => g(cut('M-20,6 Q0,-4 20,0', 7) + light('M-18,2 L-38,10 L-34,20 L-18,10Z')),
      specs: () => `<circle cx="${ex}" cy="${ey0}" r="${f(er * 2.5)}" fill="none" stroke="${L}" stroke-width="${f(Math.max(2.8, er * 0.6))}"/>${cut(`M${f(ex - er * 2.5)},${ey0} L${f(ex - er * 6)},${f(ey0 - er)}`, 2.8)}`,
      patch: () => cut(`M${f(ex - er * 6)},${f(ey0 - er * 0.6)} L${f(ex + er * 2.4)},${f(ey0 - er * 2.8)}`, 3) + P(`M${f(ex - er * 2)},${f(ey0 - er * 2)} h${f(er * 4)} q0,${f(er * 4)} ${f(-er * 2)},${f(er * 4.4)} q${f(-er * 2)},${f(-er * 0.6)} ${f(-er * 2)},${f(-er * 4.4)}Z`, halo4),
    })[a]?.() || '';
  };
  // 목 가운데(x,y)·목 방향 각도·목 반지름 r
  const neckAcc = (a, x, y, ang, r) => {
    const g = (s) => `<g transform="translate(${f(x)},${f(y)}) rotate(${f(ang)}) scale(${f(r / 10)})">${s}</g>`; // 목을 따라 위가 -y
    return ({
      scarf: () => g(red('M-12,-4 Q0,2 12,-5 L13,4 Q0,10 -13,4Z M-10,0 L-24,14 L-30,30 L-18,28 L-8,8Z')),
      bell: () => g(cut('M-11,-2 Q0,5 11,-3', 3.2) + dot(8, 7, 5.5, L) + dot(8, 9, 1.8, K)),
      ribbon: () => g(red('M4,0 L-10,-10 Q-14,0 -10,11Z M4,0 L18,-11 Q22,0 18,10Z') + dot(4, 0, 3.6, RED)),
      beads: () => g([-9, -3, 3, 9].map((i) => dot(i, 3 - (i * i) / 30, 2.8, L)).join('')),
      collar: () => g(red('M-12,-4 Q0,2 12,-5 L12.500,2 Q0,8 -12.500,3Z')),
    })[a]?.() || '';
  };
  const has = (o, a) => [].concat(o.acc || []).includes(a);
  const accs = (o) => [].concat(o.acc || o.acc0 || []);
  const bundle = (x, y, s) => G(x, y, P('M-26,6 C-34,-18 -16,-34 0,-32 C18,-34 34,-16 26,6 C14,14 -14,14 -26,6Z M-4,-30 L-16,-46 L-2,-38 L12,-46 L6,-30Z', halo) + dot(-8, -8, 3.4, L) + dot(9, -14, 3.4, L) + dot(6, 2, 3.4, L), s);

  /* ---------- 네발 동물 뼈대 ---------- */
  // sp: L 몸 길이 · H 엉덩이 높이 · Hs 어깨 높이 · r [엉덩이, 배, 어깨] · mid 등 가운데 처짐(+)·굽음(-) · belly 늘어진 배 [0~1 자리, 아래로, 반지름]
  //     leg [위, 가운데, 발] · neck [x, y] · nr [아래, 위] · head(o) · top [머리꼭대기 x, y, 폭] · eyeAt [x, y, r] · tail() · deco(등뼈, 자세, o)
  const legTo = (sp, x, y, fx, fy, hind, far) => {
    const [a, b, c] = sp.leg, h = fy - y, w = far ? 0.94 : 1;
    const p = hind
      ? [[x, y, a * 1.15 * w], [x + (fx - x) * 0.3 + a * 0.45, y + h * 0.44, a * 0.8 * w], [fx - a * 0.55, y + h * 0.72, b * w], [fx - a * 0.1, fy - c, c]]
      : [[x, y, a * w], [x + (fx - x) * 0.45, y + h * 0.45, b * 1.35 * w], [fx + (x - fx) * 0.12, y + h * 0.73, b * w], [fx, fy - c, c]];
    const g = hind ? fx - a * 0.1 : fx;
    return tube(p) + tube([[g, fy - c, c], [g + c * 1.6, fy - c * 0.92, c * 0.92]]) + (c > 8 ? cut(`M${f(g + c * 1.1)},${f(fy - 1)} v${f(-c * 0.8)} M${f(g + c * 1.9)},${f(fy - 1)} v${f(-c * 0.8)}`, 2.4) : '');
  };
  const tailAt = (sp, x, y, r = 0) => G(x, y, A(sp.tail(), { r: [-6, 8] }), 1, 1, r);
  const neckOn = (sp, o, x, y, low = 0) => {
    const [nx, ny] = sp.neck, [r0, r1] = sp.nr;
    return `<g transform="translate(${f(x)},${f(y)}) rotate(${(o.low || 0) + low})">${sp.mane?.(o, sp.neck) || ''}${tube([[-r0 * 0.4, r0 * 0.2, r0], [nx * 0.42, ny * 0.5, (r0 + r1) / 2], [nx - 3, ny + 3, r1]])}${sp.neckTop?.(o) || ''}</g>`;
  };
  const headOn = (sp, o, x, y, rot = 0, low = 0) => {
    const [nx, ny] = sp.neck, [r0, r1] = sp.nr, a = Math.atan2(nx, -ny) * 57.3, tp = sp.top || [0, -16, 18], e = sp.eyeAt || [9, -3, 4];
    return `<g transform="translate(${f(x)},${f(y)}) rotate(${(o.low || 0) + low})">${accs(o).map((q) => neckAcc(q, nx * 0.5 + 1, ny * 0.5 + r0 * 0.1, a, (r0 + r1) / 2)).join('')}
<g transform="translate(${f(nx)},${f(ny)}) rotate(${(o.hd || 0) + rot - low - (o.open ? 5 : 0)}) scale(${sp.hs || 1})">${sp.head(o)}${accs(o).map((q) => headAcc(q, tp, e)).join('')}</g></g>`;
  };
  const quad = (sp, o) => {
    const { L: len, H: h, Hs = h, r } = sp, x0 = -len / 2, x1 = len / 2, gap = sp.gap || sp.leg[0] * 1.5, run = o.run, fl = fr();
    const up = run ? (fl ? 10 : 22) : 0, tuck = run && fl ? 0.82 : 1, a = x0 * tuck, b = x1 * tuck, bend = run ? (fl ? -r[1] * 0.35 : r[1] * 0.16) : 0;
    const sp1 = [[a, -h - up, r[0]], [a + len * 0.28 * tuck, -h - up + 1 + (sp.mid || 0) * 0.7 + bend, (r[0] + r[1]) / 2], [(a + b) / 2 + len * 0.1, -(h + Hs) / 2 - up + 2 + (sp.mid || 0) + bend, r[1]], [b, -Hs - up, r[2]]];
    const st = len * 0.13, S = run ? (fl ? [[0.42, 0.1], [0.32, 0.16], [-0.3, 0.16], [-0.44, 0.08]] : [[-0.42, 0.2], [-0.3, 0.1], [0.42, 0.24], [0.3, 0.14]]) : null;
    // 뒷다리 먼 것·가까운 것, 앞다리 먼 것·가까운 것의 발자리
    const hx = [a + gap * 0.55, a - 2], fx = [b - gap * 0.8, b + 2];
    const ft = run
      ? [[hx[0] + S[0][0] * len, -S[0][1] * h * 1.4], [hx[1] + S[1][0] * len, -S[1][1] * h * 1.4], [fx[0] + S[2][0] * len, -S[2][1] * h * 1.4], [fx[1] + S[3][0] * len, -S[3][1] * h * 1.4]]
      : o.walk ? (fl ? [[hx[0] + st, 0], [hx[1] - st, 0], [fx[0] - st, 0], [fx[1] + st, 0]] : [[hx[0] - st, 0], [hx[1] + st, 0], [fx[0] + st * 1.1, 0], [fx[1] - st, 0]])
        : [[hx[0] + gap * 0.3, 0], [hx[1] - gap * 0.3, 0], [fx[0] - gap * 0.3, 0], [fx[1] + gap * 0.3, 0]];
    const bl = sp.belly ? oval(a + (b - a) * sp.belly[0], -h - up + sp.belly[1], sp.belly[2] * 1.25, sp.belly[2]) : '';
    return `${tailAt(sp, a - r[0] * 0.7, -h - up - r[0] * 0.35, run ? (sp.rt ?? 16) : 0)}${legTo(sp, hx[0], -h - up, ...ft[0], 1, 1)}${legTo(sp, fx[0], -Hs - up, ...ft[2], 0, 1)}
${sp.under?.(sp1, 'quad', o) || ''}${tube(sp1)}${bl}${legTo(sp, hx[1], -h - up, ...ft[1], 1)}${legTo(sp, fx[1], -Hs - up, ...ft[3], 0)}${neckOn(sp, o, b, -Hs - up, run ? 14 : 0)}${sp.deco?.(sp1, 'quad', o) || ''}${has(o, 'bag') ? bundle((a + b) / 2, -h - up - r[1] + 4, r[1] / 22 + 0.3) : ''}${headOn(sp, o, b, -Hs - up, run ? -4 : 0, run ? 14 : 0)}`;
  };
  const sit = (sp, o) => {
    const { L: len, r, sitH = 1.12 } = sp, hs = (sp.Hs || sp.H) * sitH, x1 = len * 0.24, x0 = -len * 0.3, [a, b, c] = sp.leg;
    const s = [[x0, -r[0] * 1.02, r[0]], [x0 + len * 0.16, Math.min(-hs * 0.52, -r[1] * 1.08), r[1] * 1.06], [x1, -hs, r[2] * 0.95]];
    const paw = (x, y) => tube([[x, y - c, c], [x + c * 1.7, y - c * 0.92, c * 0.92]]) + (c > 8 ? cut(`M${f(x + c * 1.1)},${y - 1} v${f(-c * 0.8)} M${f(x + c * 1.9)},${y - 1} v${f(-c * 0.8)}`, 2.4) : '');
    const xb = x0 + r[0] * 1.75 + c;
    return `${G(x0 - r[0] * 0.6, -r[0] * 0.8, sp.tail(), 1, 1, sp.st ?? 0)}${tube([[x1 - 2, -hs + 6, a], [x1 + a * 0.2, -hs * 0.5, b * 1.3], [x1 + a * 0.3, -c, c]])}${paw(x1 + a * 0.3, 0)}${tube(s)}${sp.belly ? oval(x0 + len * 0.2, -r[1] * 0.92, r[1] * 1.02, r[1] * 0.92) : ''}
${tube([[x1 + 8, -hs + 6, a], [x1 + a + 6, -hs * 0.5, b * 1.2], [x1 + a * 1.1 + 6, -c, c]])}${paw(x1 + a * 1.1 + 6, 0)}${neckOn(sp, o, x1, -hs)}${sp.deco?.(s, 'sit', o) || ''}${tube([[x0 + 4, -r[0], r[0] * 0.9], [x0 + r[0] * 1.05, -c - 2, c * 1.4], [xb, -c, c]])}${paw(xb - c * 0.5, 0)}
${cut(`M${f(x0 - r[0] * 0.1)},${f(-r[0] * 1.72)} C${f(x0 + r[0] * 1.15)},${f(-r[0] * 1.7)} ${f(x0 + r[0] * 1.35)},${f(-r[0] * 0.8)} ${f(x0 + r[0] * 0.95)},${f(-c * 2)}`, Math.max(2.6, r[0] / 9))}${has(o, 'bag') ? bundle(x0 - r[0] * 0.2, -hs * 0.8, r[1] / 22 + 0.3) : ''}${headOn(sp, o, x1, -hs, 0, -8)}`;
  };
  const lie = (sp0, o) => {
    const { L: len, r } = sp0, x0 = -len / 2, x1 = len / 2, [a, b, c] = sp0.leg, y = -r[1] - 2, rs = r[2] * 0.92, hb = (sp0.hb || 24) * (sp0.hs || 1);
    const sp = { ...sp0, neck: [Math.hypot(...sp0.neck) * 0.9 + 4, rs + 1 - hb] }; // 턱을 바닥에
    const s = [[x0, -r[0] - 1, r[0]], [0, y, r[1] * 1.02], [x1, -rs - 1, rs]], w = { shut: true, ...o };
    return `${G(x0 - r[0] * 0.75, -r[0], sp.tail(), 1, 1, sp.lt ?? sp.st ?? 0)}${tube(s)}${tube([[x0 + 4, y + 2, a], [x0 + a * 2.2, -b * 1.5, b * 1.3], [x0 + a * 0.6, -b, b]])}${tube([[x1 - 4, -rs + 4, a], [x1 + a * 1.1, -b * 1.5, b * 1.2], [x1 + a * 2.8, -c * 0.95, c]])}${neckOn(sp, w, x1, -rs - 1)}${sp.deco?.(s, 'lie', o) || ''}
${cut(`M${f(x0 + a * 0.2)},${f(y - r[0] * 0.5)} q${f(a * 1.8)},${f(r[0] * 0.3)} ${f(a * 1.7)},${f(r[0] * 1.1)}`, Math.max(2.6, r[0] / 9))}${headOn(sp, w, x1, -rs - 1)}`;
  };
  // 두 발로 섬. arm·arm2 는 손끝 [x,y] 또는 [어깨, 팔꿈치, 손], null 이면 숨김
  const up = (sp, o) => {
    const { r } = sp, [a, b, c] = sp.leg, u = sp.u || {};
    const hip = u.hip || sp.H * 0.62, sh = u.sh || hip + sp.L * 0.95, rb = u.rb || r[1] * 1.12, rc = u.rc || r[2] * 0.86, aw = u.aw || Math.max(b * 1.15, 5), n = u.neck || 0.72;
    const st = o.walk ? (fr() ? [rb * 0.75, -rb * 0.75] : [-rb * 0.9, rb * 1.05]) : [-(u.gap || rb * 0.62), u.gap || rb * 0.62];
    const lg = (i) => { const x0 = (i ? 0.5 : -0.5) * rb, x = st[i]; return tube([[x0, -hip, a * 1.05], [(x0 + x) / 2 + 5, -hip * 0.5, b * 1.5], [x, -c, c]]) + tube([[x - 1, -c, c * 1.05], [x + c * 2, -c * 0.95, c]]) + (c > 8 ? cut(`M${f(x + c * 1.4)},-1 v${f(-c * 0.8)} M${f(x + c * 2.2)},-1 v${f(-c * 0.8)}`, 2.4) : ''); };
    const arm = (e, back) => {
      if (!e) return '';
      const s = [back ? -rc * 0.35 : rc * 0.3, -sh + rc * 0.35];
      const p = Array.isArray(e[0]) ? e : [s, [(s[0] + e[0]) / 2 - (e[0] > 0 ? -2 : 2), (s[1] + e[1]) / 2 + Math.abs(e[0] - s[0]) * 0.2], e], h = p.at(-1);
      return tube([[...p[0], aw * 1.35], ...p.slice(1).map((q) => [...q, aw])], back ? '' : halo4) + dot(h[0], h[1], aw * 1.3) + (aw > 7 ? cut(`M${f(h[0] + aw * 0.4)},${f(h[1] - aw * 0.4)} l${f(aw * 0.8)},${f(-aw * 0.3)} M${f(h[0] + aw * 0.4)},${f(h[1] + aw * 0.3)} l${f(aw * 0.9)},${f(aw * 0.1)}`, 2.4) : '');
    };
    const a1 = o.arm === undefined ? [rc + aw * 5, -sh + rc * 0.9] : o.arm, a2 = o.arm2 === undefined ? [-rb - aw * 1.6, -hip - rb * 0.5] : o.arm2;
    const s = [[0, -hip - rb * 0.15, rb], [u.bx ?? -2, -(hip + sh) / 2, ((rb + rc) / 2) * (u.bw ?? 1.02)], [0, -sh, rc]];
    const [nx, ny] = sp.neck, ln = Math.hypot(nx, ny) * n;
    const su = { ...sp, neck: [nx * (u.nx ?? 0.3), -ln], nr: [sp.nr[0] * 0.9, sp.nr[1]], mane: sp.maneUp || sp.mane };
    return `${G(-rb * 0.75, -hip - rb * 0.1, A(sp.tail(), { r: [-6, 8] }), u.ts || 1, 1, u.tr ?? 0)}${lg(0)}${lg(1)}<g transform="rotate(${o.lean || u.lean || 0},0,${f(-hip)})">${arm(a2, 1)}${sp.under?.(s, 'up', o) || ''}${tube(s)}${neckOn(su, o, 0, -sh)}${sp.deco?.(s, 'up', o) || ''}${has(o, 'bag') ? bundle(-rc * 0.9, -sh + rc, r[1] / 22 + 0.3) : ''}
${headOn(su, o, 0, -sh, -(o.lean || u.lean || 0) * 0.7)}
${o.cloth || has(o, 'vest') ? cut(`M${f(rc * 0.2)},${f(-sh - rc * 0.5)} L${f(-rc * 0.5)},${f(-sh + rc * 0.9)} M${f(rc * 0.2)},${f(-sh - rc * 0.5)} L${f(rc * 0.9)},${f(-sh + rc * 0.6)} M${f(-rb)},${f(-hip - rb * 0.5)} H${f(rb)}`, 3) : ''}${arm(a1)}${o.cane ? G((a1 || [0])[0], (a1 || [0, 0])[1], tube([[0, -14, 4.5], [0, -(a1 || [0, 0])[1], 4.5]]), 1) : ''}</g>`;
  };
  // 바닥 아래로 내려온 수염·귀·꼬리는 바닥에서 자름
  const floor = (s) => `<clipPath id="bsFloor"><path d="M-900,-900 H900 V2 H-900Z"/></clipPath><g clip-path="url(#bsFloor)">${s}</g>`;
  const beast = (make, big) => (o = {}) => { if (o.big) return big(o); const sp = make(o); if (sp.collar) o = { acc0: 'collar', ...o }; return wrap(o.run ? quad(sp, o) : floor((o.up ? up : o.lie ? lie : o.sit ? sit : quad)(sp, o)), o); };
  // 머리 하나: 턱은 벌릴 때 돌아감
  const mouthy = (o, jaw, line, { hinge = [2, 8], gape = 24, teeth = '', tongue = '', w = 2.6 } = {}) => (o.open ? `<g transform="rotate(${gape},${hinge})">${jaw}${tongue}</g>${teeth ? light(teeth) : ''}` : jaw + cut(line, w) + tongue);

  /* ---------- 호랑이 여섯 ---------- */
  // 머리: 머리뼈 가운데가 원점, 반지름 약 34
  const tigerHead = (t) => (o) => {
    const { ear = 'round', eye = 'mean', wide = 1, tall = 1 } = t;
    const ears = ({
      round: () => dot(-20, -30, 13) + dot(10, -33, 13) + dot(-21, -31, 5.5, L) + dot(10, -35, 5.5, L),
      small: () => dot(-16, -32, 9) + dot(12, -34, 9),
      big: () => dot(-26, -32, 18) + dot(14, -36, 18) + dot(-27, -34, 8.5, L) + dot(14, -38, 8.5, L),
      torn: () => P('M-32,-20 L-34,-44 L-24,-36 L-20,-46 L-6,-26Z M0,-28 L4,-50 L12,-40 L20,-48 L24,-24Z'),
      droop: () => tube([[-14, -26, 10], [-32, -40, 11], [-46, -26, 6]]),
    })[ear]();
    const ruff = ({
      full: P('M-20,-26 L-44,-24 L-36,-10 L-54,0 L-40,8 L-50,28 L-34,28 L-36,48 L-16,40 L-8,56 L8,38Z'),
      thin: P('M-24,8 L-44,20 L-30,24 L-36,42 L-16,34 L-10,50 L4,34Z'),
      jowl: tube([[-22, 16, 22], [0, 32, 20], [22, 34, 14]]),
    })[t.ruff] || '';
    const jaw = tube([[-4, 20, 20], [22, 31, 13], [42, 33, 9]]);
    return `<g transform="scale(${wide},${tall})">${ears}${ruff}${tube([[-12, 0, 33], [10, 2, 30], [32, 12, 21], [45, 15, 16]])}${mouthy(o, jaw, 'M64,26 C52,36 36,34 22,24', { hinge: [4, 20], gape: 20, w: 4, teeth: t.gap ? 'M46,28 l4,12 l5,-12Z' : 'M34,28 l5,15 l6,-14Z M52,28 l4,13 l5,-14Z', tongue: t.tongue ? P('M40,34 C52,34 60,46 54,60 C46,64 40,56 38,44Z', `fill="${RED}"`) : '' })}
${t.ear === 'droop' ? tube([[14, -30, 9], [4, -46, 11], [-10, -34, 6]], halo4) : ''}${dot(60, 6, 7.5)}${cut('M50,2 q4,14 16,11', 3)}
${t.stripe === 'curl' ? light('M-14,-36 L-3,-14 L-3,-37Z M-48,-8 L-20,-2 L-46,3Z M-48,14 L-18,12 L-42,26Z') : t.stripe === 'thin' ? cut('M-8,-32 l4,14 M6,-30 l3,12 M-40,-4 l16,4 M-40,10 l16,2', 3.5) : light('M-14,-36 L-1,-12 L-3,-37Z M3,-36 L9,-15 L13,-33Z M-48,-8 L-20,-2 L-46,3Z M-48,14 L-18,12 L-42,26Z')}
${ey(24, -5, t.er || 6, eye, o)}${t.brow === 'white' ? light('M8,-14 C16,-26 30,-24 40,-10 C34,-14 26,-14 20,-10 L14,0Z') : ''}${t.scar ? cut('M30,-22 L18,14 M20,-6 l10,4', 3) : ''}
${t.whisk === 'droop' ? cut('M40,20 q-12,10 -14,26 M46,22 q-8,10 -8,26', 3) + wire('M44,38 q-6,18 -16,28 M54,36 q-2,18 -10,30 M60,32 q8,14 6,30', 3.4) : t.whisk === 'none' ? '' : cut('M42,18 L18,14 M42,22 L20,26', 3)}${t.beard ? P('M14,38 C16,58 8,70 16,88 C26,76 34,60 34,42Z') + cut('M20,46 q-2,16 0,26', 2.6) : ''}${t.cheek ? cut('M0,18 q10,10 20,4', 3) : ''}</g>`;
  };
  const TB = { // 몸 무늬: 굵은 쐐기 / 성긴 가는 줄 / 배가 흰 줄 / 촘촘한 줄 / 꼬불 줄 / 점과 줄
    brave: (s, m) => bands(s, [0.08, 0.24, 0.4, 0.56, 0.72, 0.88], { w: 15, d: 1.15, c: 8 }) + (m === 'quad' ? bands(s, [0.32, 0.5, 0.66], { w: 12, d: 0.6, side: -1, c: -4 }) : ''),
    old: (s) => bands(s, [0.1, 0.3, 0.42, 0.68, 0.86], { line: 4, d: [0.9, 0.5, 1.1, 0.6], c: 5 }),
    fat: (s, m) => (m === 'quad' || m === 'lie' ? rays(-4, s[2][1], 104, 67, [-168, -148, -129, -111, -93, -75, -57], 13, 0.42) : bands(s, [0.06, 0.2, 0.34, 0.48, 0.62, 0.76, 0.9], { w: 12, d: 0.62, c: 5 })) + (m === 'up' ? light(`M${s[1][0] + 4},${s[2][1] + 30} C${s[1][0] + 44},${s[1][1] - 34} ${s[1][0] + 56},${s[0][1] - 14} ${s[0][0] + 20},${s[0][1] + 30} C${s[0][0] - 8},${s[0][1]} ${s[1][0] - 12},${s[1][1]} ${s[1][0] + 4},${s[2][1] + 30}Z`) : ''),
    thin: (s) => bands(s, [0.05, 0.14, 0.23, 0.32, 0.41, 0.5, 0.59, 0.68, 0.77, 0.86, 0.95], { line: 4, d: 1.5, c: 5 }),
    silly: (s) => bands(s, [0.1, 0.28, 0.5, 0.7, 0.88], { line: 5.5, d: [1.2, 0.7, 1.35, 0.9], c: 13 }),
    cub: (s) => bands(s, [0.12, 0.34, 0.56, 0.78], { w: 9, d: 0.8, c: 3 }),
  };
  const ring = (pts, ts) => tube(pts) + ts.map((t) => { const { p: [x, y, r], T: [u, v] } = along(pts, t); return cut(`M${f(x + v * r)},${f(y - u * r)} L${f(x - v * r)},${f(y + u * r)}`, 5); }).join('');
  const T = {
    brave: beast(() => ({ L: 168, H: 100, Hs: 120, r: [38, 36, 54], leg: [27, 16, 15], gap: 44, neck: [54, -26], nr: [46, 38], hs: 1.08, top: [-4, -32, 30], hb: 44, eyeAt: [24, -5, 6], head: tigerHead({ ruff: 'full', er: 7 }), deco: TB.brave, tail: () => ring([[6, 0, 12], [-36, 4, 11], [-66, -24, 11], [-58, -70, 11], [-34, -84, 10]], [0.4, 0.58, 0.76, 0.9]), st: 6, u: { hip: 74, sh: 214, rb: 50, rc: 54, aw: 17, gap: 34, neck: 0.95, bw: 0.92, tr: -14 } }), (o) => faces.tigerBrave(o)),
    old: beast(() => ({ L: 156, H: 92, Hs: 92, r: [27, 23, 26], mid: 16, leg: [18, 9, 11], gap: 36, neck: [62, 10], nr: [25, 20], hs: 0.98, top: [-4, -32, 28], hb: 44, eyeAt: [24, -5, 6], head: tigerHead({ ear: 'torn', eye: 'sleepy', ruff: 'thin', brow: 'white', whisk: 'droop', beard: 1, stripe: 'thin', gap: 1, wide: 0.96, tall: 0.94 }), ll: 10, under: (s, m) => (m === 'quad' ? dot(s[3][0] - 12, s[3][1] - 24, 15) + dot(s[0][0] + 6, s[0][1] - 20, 14) : ''), deco: TB.old, tail: () => ring([[6, 0, 8], [-24, 10, 7], [-34, 44, 7], [-52, 60, 7], [-66, 48, 7]], [0.6, 0.8]), st: 40, sitH: 1.25, ll: 10, u: { hip: 66, sh: 172, rb: 34, rc: 30, aw: 9.5, gap: 22, neck: 0.75, nx: 0.55, lean: 12, tr: 0, bx: -12 } }), (o) => faces.tigerOld(o)),
    fat: beast(() => ({ L: 104, H: 82, Hs: 84, r: [56, 66, 52], leg: [24, 16, 15], gap: 40, neck: [52, -22], nr: [46, 38], hs: 0.98, top: [-2, -32, 28], hb: 44, eyeAt: [24, -5, 6], head: tigerHead({ ear: 'small', eye: 'sly', ruff: 'jowl', cheek: 1, wide: 1.06 }), deco: TB.fat, tail: () => ring([[8, 0, 10], [-18, -4, 10], [-30, -26, 10], [-14, -40, 9]], [0.5, 0.75]), st: 0, sitH: 1.42, u: { hip: 70, sh: 178, rb: 66, rc: 50, aw: 14, gap: 34, neck: 0.8, bw: 1.12, tr: 0 } }), (o) => faces.tigerFat(o)),
    thin: beast(() => ({ L: 158, H: 136, Hs: 144, r: [21, 13, 22], mid: -6, leg: [17, 7.5, 9], gap: 34, neck: [48, -48], nr: [16, 14], hs: 0.86, top: [-4, -32, 27], hb: 44, eyeAt: [24, -5, 6], head: tigerHead({ eye: 'ring', er: 5.5, stripe: 'thin', wide: 1.14, tall: 0.78 }), deco: TB.thin, tail: () => ring([[4, 0, 6], [-40, -10, 5.5], [-80, -50, 5.5], [-120, -44, 5.5], [-130, -80, 5]], [0.35, 0.5, 0.65, 0.8, 0.92]), st: 14, ll: 20, u: { hip: 112, sh: 232, rb: 21, rc: 23, aw: 7.5, gap: 18, neck: 0.8, bw: 0.75, tr: 0 } }), (o) => faces.tigerThin(o)),
    silly: beast(() => ({ L: 122, H: 88, Hs: 88, r: [31, 30, 31], leg: [18, 11, 14], gap: 34, neck: [44, -44], nr: [26, 24], hs: 1.28, top: [-2, -32, 28], hb: 44, eyeAt: [24, -5, 8], head: tigerHead({ ear: 'droop', eye: 'ring', er: 8, ruff: 'thin', wide: 0.94, stripe: 'curl', tongue: 1, whisk: 'none' }), deco: TB.silly, tail: () => ring([[4, 0, 8], [-26, -6, 8], [-34, -34, 8], [-54, -30, 8], [-60, -62, 8], [-84, -60, 8]], [0.4, 0.62, 0.84]), st: 10, u: { hip: 56, sh: 146, rb: 38, rc: 32, aw: 11, gap: 25, neck: 0.95, tr: 0 } }), (o) => faces.tigerSilly(o)),
    cub: beast(() => ({ L: 72, H: 46, Hs: 46, r: [23, 22, 22], leg: [13, 9, 11], gap: 22, neck: [28, -32], nr: [20, 20], hs: 0.92, top: [-2, -32, 26], hb: 44, eyeAt: [24, -4, 7], head: tigerHead({ ear: 'big', eye: 'ring', er: 7, wide: 0.92, tall: 1, whisk: 'none' }), deco: TB.cub, tail: () => ring([[4, 0, 7], [-14, -8, 7], [-16, -34, 7]], [0.7]), st: 0, u: { hip: 32, sh: 82, rb: 26, rc: 22, aw: 8, gap: 17, neck: 1, tr: 0 } }), (o) => faces.tigerCub(o)),
  };
  const TG = { tigerBrave: T.brave, tigerOld: T.old, tigerFat: T.fat, tigerThin: T.thin, tigerSilly: T.silly, tigerCub: T.cub };

  /* ---------- 토끼·여우·늑대·곰·개·고양이·쥐·사자: 머리는 반지름 약 17~20 ---------- */
  const inner = (d, w = 3) => cut(d, w);
  const whisk = (x, y, s = 1) => wire(`M${x},${y} l${20 * s},${-8 * s} M${x},${y + 3} l${22 * s},0 M${x - 1},${y + 6} l${19 * s},${8 * s}`);
  const RB = {
    // 늘어진 귀에 통통한 토끼
    lop: () => ({ L: 66, H: 34, Hs: 40, r: [31, 30, 22], leg: [14, 7, 8], neck: [20, -24], nr: [19, 17], hs: 1.12, hb: 32, top: [-2, -17, 19], eyeAt: [9, -3, 4.6], sitH: 1.4, st: 0,
      head: (o) => `${tube([[-10, -10, 7], [-26, 4, 9], [-30, 24, 8], [-26, 34, 4]])}${tube([[-5, 0, 19], [9, 4, 15], [17, 7, 10]])}${mouthy(o, tube([[0, 10, 12], [13, 13, 6]]), 'M25,12 C19,16 15,14 12,12')}${ey(9, -3, 4.6, 'ring', o)}${dot(0, 9, 3.4, L)}${tube([[-3, -14, 7], [-9, 4, 11], [-8, 28, 10], [-4, 40, 5]], halo4)}`,
      tail: () => puff(-8, 0, 9, 9, 7, 5), u: { hip: 34, sh: 96, rb: 34, rc: 20, neck: 1, gap: 18, tr: 0 } }),
    // 껑충한 산토끼: 긴 귀·긴 다리·마른 몸
    hare: () => ({ L: 82, H: 66, Hs: 58, r: [20, 13, 15], leg: [15, 5, 6], neck: [20, -34], nr: [11, 9], hb: 20, top: [-1, -14, 16], eyeAt: [8, -4, 4], sitH: 1.2,
      head: (o) => `${tube([[-6, -10, 5], [-24, -46, 9], [-42, -86, 4]])}${tube([[-4, 0, 14], [10, 4, 11], [23, 8, 7]])}${mouthy(o, tube([[2, 8, 8], [17, 14, 4]]), 'M29,12 C22,15 17,14 13,11')}${ey(8, -4, 4, 'mean', o)}${tube([[0, -10, 5], [-4, -52, 9.5], [-6, -98, 4]], halo4)}${inner('M-3,-28 L-5,-70')}${light('M-13,-84 L2,-84 L-4,-76Z')}${whisk(24, 8, 0.8)}`,
      tail: () => dot(-4, 0, 8), u: { hip: 74, sh: 150, rb: 19, rc: 15, neck: 0.8, gap: 13, tr: 0 } }),
    // 꾀보: 한 귀가 꺾이고 앞니가 나옴, 조끼
    trick: () => ({ L: 66, H: 46, Hs: 48, r: [24, 20, 18], leg: [13, 6, 7], neck: [18, -28], nr: [14, 12], hs: 1.1, hb: 24, top: [-2, -16, 18], eyeAt: [8, -4, 4], sitH: 1.3,
      head: (o) => `${tube([[-4, -10, 6], [-8, -40, 9], [-30, -48, 9], [-42, -34, 5]])}${tube([[-4, 0, 16], [8, 3, 14], [19, 7, 10]])}${mouthy(o, tube([[2, 9, 9], [14, 14, 5]]), 'M26,12 C20,16 15,15 10,9')}${light('M17,13 h9 v12 h-9Z')}${wire('M21.500,14 v10', 2)}${ey(8, -4, 4, 'sly', o)}${tube([[4, -12, 6], [10, -46, 9.5], [16, -78, 4]], halo4)}${inner('M7,-28 L12,-58')}`,
      deco: (s, m) => (m === 'up' ? light(`M${s[2][0] - 2},${s[2][1] - 6} L${s[2][0] - 14},${s[0][1] - 10} L${s[2][0] - 9},${s[0][1] - 10} L${s[2][0] + 5},${s[2][1] + 16} L${s[2][0] + 14},${s[0][1] - 12} L${s[2][0] + 19},${s[0][1] - 14}Z`) : bands(s, [0.86], { line: 4, d: 1.8 })), tail: () => dot(-6, -2, 10), u: { hip: 44, sh: 112, rb: 25, rc: 17, neck: 0.85, gap: 15, tr: 0 } }),
  };
  const FX = {
    // 날씬하고 주둥이가 긴 꾀쟁이: 가는 눈, 아주 큰 꼬리, 흰 양말
    sly: () => ({ L: 92, H: 66, Hs: 68, r: [15, 11, 15], leg: [11, 5, 5.5], neck: [26, -34], nr: [12, 10], hb: 22, top: [-4, -16, 17], eyeAt: [10, -4, 4], st: 8,
      head: (o) => `${P('M-20,-4 L-26,-50 L0,-14Z M-4,-13 L8,-54 L15,-8Z')}${inner('M-18,-18 L-20,-36 M4,-20 L7,-38')}${tube([[-6, 0, 15], [8, 2, 12], [28, 10, 6], [52, 17, 3]])}${mouthy(o, tube([[0, 9, 8], [20, 16, 4.5], [40, 21, 2.2]]), 'M46,20 C32,20 20,18 9,10', { teeth: 'M26,16 l3,7 l3,-6Z' })}${dot(53, 16, 4.5)}${ey(11, -4, 4, 'sly', o)}`,
      tail: () => tube([[4, 2, 6], [-24, 14, 14], [-62, 10, 26], [-98, -24, 24], [-112, -66, 12], [-104, -88, 2]]) + P('M-84,-46 L-100,-34 L-98,-50 L-122,-52 L-114,-72 L-104,-90 L-94,-66Z', `fill="${L}" stroke="${K}" stroke-width="4"`), u: { hip: 58, sh: 144, rb: 18, rc: 15, neck: 0.8, gap: 13, ts: 0.85, tr: 6 } }),
    // 늙은 여우: 해진 귀, 긴 수염과 눈썹, 굽은 등. tails 꼬리 수(9면 구미호)
    old: (o0) => ({ L: 80, H: 54, Hs: 50, mid: -9, r: [18, 15, 16], leg: [11, 5, 5.5], neck: [32, -16], nr: [14, 11], hb: 22, top: [-4, -15, 17], eyeAt: [10, -3, 4], st: 8, sitH: 1.4,
      head: (o) => `${P('M-22,-2 L-24,-28 L-17,-24 L-15,-34 L0,-13Z M-4,-13 L2,-36 L7,-27 L13,-32 L14,-8Z')}${tube([[-6, 0, 16], [8, 2, 13], [24, 9, 7], [42, 14, 3.6]])}${mouthy(o, tube([[0, 10, 9], [18, 15, 5], [32, 18, 2.6]]), 'M37,18 C28,18 19,17 11,12')}${P('M6,16 L4,46 L12,34 L16,52 L24,20Z')}${inner('M12,22 L13,36')}${dot(43, 13, 4.5)}${ey(11, -2, 4, 'sleepy', o)}${light('M2,-7 C8,-17 18,-15 26,-4 C18,-8 10,-6 5,0Z')}`,
      deco: (s) => bands(s, [0.2, 0.4, 0.6], { line: 3, d: 0.7 }), tail: () => { const n = o0.tails || 1, t = tube([[4, 2, 5], [-20, 6, 10], [-46, -2, 14], [-72, -22, 11], [-86, -44, 2]], n > 1 ? halo4 : '') + cut('M-60,-26 l6,9 l-8,4 l7,7', 3); return n > 1 ? Array.from({ length: n }, (_, i) => `<g transform="rotate(${f(-34 + (i * 112) / (n - 1))}) scale(${i % 2 ? 1.25 : 1.05})">${t}</g>`).join('') : t + ''; }, u: { hip: 48, sh: 122, rb: 21, rc: 16, neck: 0.8, lean: 12, nx: 0.6, tr: 6, bx: -8 } }),
    // 통통한 새끼 여우: 귀가 아주 큼, 짧은 다리
    plump: () => ({ L: 52, H: 36, r: [20, 20, 18], leg: [11, 6, 7], neck: [20, -26], nr: [16, 14], hs: 1.05, hb: 20, top: [-3, -17, 19], eyeAt: [9, -2, 5], sitH: 1.3, st: 6,
      head: (o) => `${tube([[-14, -8, 9], [-32, -36, 15], [-40, -60, 3]])}${tube([[-5, 0, 19], [9, 4, 14], [22, 9, 6.5]])}${mouthy(o, tube([[0, 10, 11], [16, 14, 5]]), 'M26,14 C20,17 15,15 11,12')}${dot(27, 8, 4.6)}${tube([[4, -10, 9], [10, -40, 15], [16, -66, 3]], halo4)}${light('M4,-22 L12,-54 L18,-24Z')}${ey(10, -2, 5, 'ring', o)}`,
      tail: () => tube([[4, 0, 6], [-14, 2, 12], [-34, -8, 16], [-48, -28, 11], [-50, -44, 2]]) + P('M-42,-12 L-36,-22 L-48,-22 L-62,-30 L-50,-48 L-40,-34Z', `fill="${L}" stroke="${K}" stroke-width="3.5"`), u: { hip: 30, sh: 78, rb: 24, rc: 17, neck: 0.95, tr: 0 } }),
  };
  const WF = {
    // 굶주려 비쩍 마른 늑대: 갈비뼈, 굽은 등, 처진 꼬리
    gaunt: () => ({ L: 118, H: 90, Hs: 92, mid: -4, r: [15, 10, 21], leg: [14, 5.5, 6.5], neck: [44, -12], nr: [15, 12], hs: 1.18, hb: 24, top: [-6, -16, 18], eyeAt: [11, -3, 4], st: 58, lt: 50, ll: 10,
      head: (o) => `${P('M-22,-4 L-34,-26 L-8,-15Z M-8,-12 L-8,-38 L8,-11Z')}${P('M-20,4 L-34,14 L-20,14 L-26,28 L-8,20Z')}${tube([[-6, 0, 15], [8, 2, 12], [28, 9, 7.5], [52, 13, 5]])}${mouthy(o, tube([[0, 9, 9], [22, 16, 5], [44, 19, 3]]), 'M52,18 C38,19 24,18 12,11', { teeth: 'M24,15 l4,9 l4,-9Z M34,16 l3,8 l4,-8Z M43,16 l3,8 l4,-8Z' })}${o.open ? '' : light('M26,15 l3,7 l3,-6Z M38,17 l3,7 l3,-6Z')}${dot(54, 10, 5)}${ey(11, -3, 4, 'mean', o)}`,
      deco: (s, m) => bands(s, [0.5, 0.58, 0.66, 0.74], { line: 3.4, d: 1.5, c: -4 }) + fur(s, 5, 11, { from: 0.62, to: 0.98 }), mane: () => P('M-20,-8 L-24,-24 L-6,-16 L-2,-30 L14,-18Z'), tail: () => tube([[4, 0, 5], [-14, 14, 6], [-20, 44, 7], [-12, 68, 2]]), u: { hip: 78, sh: 178, rb: 18, rc: 20, lean: 8, neck: 0.75, tr: 10, bw: 0.8 } }),
    // 우람한 우두머리: 목 갈기, 흉터, 꼬리를 세움
    alpha: () => ({ L: 112, H: 84, Hs: 96, r: [24, 22, 36], leg: [17, 9, 9], gap: 28, neck: [44, -32], nr: [32, 24], hs: 1.4, hb: 26, top: [-4, -17, 18], eyeAt: [11, -3, 4], st: 40, lt: 30,
      head: (o) => `${P('M-20,-6 L-22,-36 L-3,-15Z M-6,-12 L6,-40 L13,-10Z')}${tube([[-6, 0, 18], [8, 1, 15], [26, 8, 11], [43, 11, 8]])}${mouthy(o, tube([[0, 11, 12], [22, 19, 8], [38, 21, 5]]), 'M48,19 C36,21 24,20 12,13', { teeth: 'M22,17 l4,10 l4,-10Z M34,18 l4,9 l4,-9Z' })}${dot(47, 6, 5.5)}${ey(11, -3, 4.2, 'mean', o)}${cut('M16,-16 L6,10', 3)}`,
      mane: () => P('M-46,-10 L-62,-34 L-38,-32 L-46,-56 L-22,-48 L-20,-72 L2,-56 L14,-76 L30,-52 L56,-30 L54,4 L62,22 L42,20 L46,42 L26,34 L22,56 L4,42 L-10,56 L-20,34 L-44,38 L-38,14Z') + cut('M-26,-26 l12,8 M-28,-4 l13,4 M-20,18 l12,-2 M-2,-34 l8,12', 3.4), tail: () => tube([[4, 0, 9], [-24, -6, 13], [-50, -28, 16], [-66, -62, 10], [-62, -80, 2]]) + P('M-52,-10 l-16,8 l6,-18 l-18,0 l12,-16Z'), u: { hip: 70, sh: 170, rb: 32, rc: 34, aw: 11, gap: 24, neck: 0.95, tr: 10 } }),
    // 늙고 어리숙한 늑대: 둥근 등, 처진 귀와 눈썹, 기운 자리, 이빨 하나
    shabby: () => ({ L: 92, H: 58, Hs: 58, mid: -8, r: [27, 28, 25], leg: [14, 8, 9], gap: 26, neck: [36, -22], nr: [22, 17], hs: 1.3, hb: 22, top: [-4, -16, 18], eyeAt: [10, -3, 4.4], st: 20, sitH: 1.3,
      head: (o) => `${tube([[-14, -10, 6], [-30, -20, 8], [-36, -6, 3]])}${tube([[-6, 0, 18], [10, 3, 15], [28, 10, 10], [38, 12, 9]])}${mouthy(o, tube([[0, 11, 13], [20, 18, 8], [32, 20, 6]]), 'M46,16 C34,22 22,20 12,14')}${light('M28,18 l4,10 l5,-10Z')}${dot(44, 5, 6)}${ey(11, -2, 4.4, 'sad', o)}${light('M4,-8 L16,-16 L20,-11 L7,-4Z')}${tube([[-4, -14, 6], [-16, -28, 8], [-28, -20, 3]], halo4)}`,
      deco: (s, m) => { const { p: [x, y, r] } = along(s, 0.34); return G(x - 2, y - r * 0.15, P('M-13,-12 L12,-14 L14,11 L-12,13Z', `fill="${L}"`) + P('M-8,-6 L8,6 M8,-7 L-7,7', `stroke="${K}" stroke-width="3" fill="none"`), 1, 1, m === 'up' ? -12 : 0) + fur(s, 7, 9, { from: 0.05, to: 0.9 }); }, tail: () => tube([[4, 0, 7], [-20, 6, 9], [-34, -8, 10], [-54, -4, 9], [-68, -18, 3]]), u: { hip: 48, sh: 134, rb: 34, rc: 25, aw: 9, gap: 20, neck: 0.85, tr: 0 } }),
  };
  const BR = {
    // 반달가슴의 우람한 곰: 어깨가 솟음
    big: () => ({ L: 124, H: 78, Hs: 92, r: [38, 40, 52], leg: [24, 15, 14], gap: 42, neck: [56, -10], nr: [38, 28], hs: 1.3, hb: 28, top: [-4, -20, 22], eyeAt: [12, -4, 3.6], ll: 6,
      head: (o) => `${dot(-14, -20, 8)}${dot(6, -21, 7.5)}${tube([[-4, 0, 22], [12, 4, 17], [30, 10, 11], [38, 11, 10]])}${mouthy(o, tube([[0, 11, 14], [20, 19, 9], [32, 21, 7]]), 'M44,18 C32,22 22,20 14,15', { teeth: 'M26,16 l4,10 l4,-10Z' })}${dot(46, 6, 5.5)}${ey(13, -4, 3.6, 'mean', o)}`,
      deco: (s, m) => (m === 'up' ? light(`M-24,${s[2][1] + 12} Q6,${s[2][1] + 50} 42,${s[2][1] + 8} Q34,${s[2][1] + 72} 6,${s[2][1] + 72} Q-20,${s[2][1] + 66} -24,${s[2][1] + 12}Z`) : m === 'lie' ? '' : light(`M${s.at(-1)[0] + 20},${s.at(-1)[1] + 2} q22,10 18,34 q-6,-18 -28,-20Z`)), tail: () => dot(-2, 2, 10), u: { hip: 62, sh: 184, rb: 52, rc: 46, aw: 16, gap: 32, neck: 1.1 } }),
    // 둥글둥글 순둥이 곰: 작은 귀, 밝은 주둥이, 큰 배
    honey: () => ({ L: 64, H: 48, r: [44, 48, 38], leg: [18, 13, 13], gap: 28, neck: [38, -26], nr: [32, 26], hs: 1.3, hb: 24, top: [-2, -21, 21], eyeAt: [9, -5, 3.6], sitH: 1.6,
      head: (o) => `${dot(-13, -20, 9)}${dot(9, -21, 9)}${dot(-13, -21, 4, L)}${dot(9, -22, 4, L)}${tube([[-3, 0, 23], [8, 5, 19]])}${`<ellipse cx="24" cy="10" rx="13" ry="10.500" fill="${L}" stroke="${K}" stroke-width="3.5"/>`}${o.open ? oval(24, 16, 5, 5, K) : `<path d="M29,10 q-2,7 -10,5" fill="none" stroke="${K}" stroke-width="3"/>`}${dot(31, 4, 5.4)}${ey(9, -5, 3.6, 'dot', o)}`,
      deco: (s, m) => (m === 'up' || m === 'sit' ? oval(s[1][0] + (m === 'up' ? 18 : 24), s[1][1] + 6, 22, 28, L) : ''), tail: () => dot(0, 0, 9), u: { hip: 48, sh: 118, rb: 46, rc: 34, aw: 13, gap: 26, neck: 0.85 } }),
    // 덥수룩한 털보 곰: 털이 눈을 덮음
    shag: () => ({ L: 104, H: 70, Hs: 76, r: [40, 42, 40], leg: [22, 15, 14], gap: 38, neck: [46, -18], nr: [32, 26], hs: 1.35, hb: 28, top: [-4, -22, 22], eyeAt: [12, -4, 3.4],
      under: (s) => fur(s, 11, 18, { to: 0.95 }) + fur(s, 9, 20, { side: -1, lean: -0.5, from: 0.1, to: 0.85 }), deco: (s) => cut([0.12, 0.3, 0.48, 0.66, 0.84].map((t, i) => { const { p: [x, y, r], T: [u, v] } = along(s, t), q = i % 2 ? 0.35 : -0.25; return `M${f(x + v * r * q)},${f(y - u * r * q)} q${f(-6 * u - 7 * v)},${f(7 * u - 6 * v)} ${f(-14 * u)},${f(-14 * v + 5)}`; }).join(' '), 3.4),
      head: (o) => `${dot(-16, -20, 9)}${dot(5, -22, 8)}${P('M-22,-8 L-42,-8 L-28,6 L-44,16 L-26,20 L-32,38 L-12,30 L-6,44 L6,28Z')}${tube([[-4, 0, 22], [12, 5, 17], [30, 11, 11]])}${mouthy(o, tube([[0, 12, 14], [20, 20, 8]]), 'M40,17 C30,22 22,21 14,16', { tongue: '' })}${dot(41, 7, 6)}${o.shut ? '' : dot(17, 0, 3.4, L)}${P('M-10,-24 L4,-36 L4,-26 L16,-32 L14,-22 L26,-20 L18,-14 L26,-4 L14,-8 L14,4 L4,-6 L-2,4 L-8,-8Z', halo4)}`, tail: () => dot(0, 2, 12), u: { hip: 56, sh: 150, rb: 46, rc: 36, aw: 14, gap: 28, neck: 0.95 } }),
  };
  const DG = {
    // 삽살개: 온몸이 긴 털, 눈이 가려짐
    shag: () => ({ L: 74, H: 46, r: [24, 24, 24], leg: [14, 11, 9], gap: 26, neck: [26, -28], nr: [20, 17], hs: 1.2, hb: 26, top: [-2, -18, 19], eyeAt: [11, -2, 3.4],
      under: (s) => fur(s, 8, 12, {}) + fur(s, 9, 20, { side: -1, lean: -0.2 }), deco: (s) => cut([0.15, 0.4, 0.65, 0.88].map((t) => { const { p: [x, y] } = along(s, t); return `M${f(x)},${f(y - 10)} q-8,10 -4,22`; }).join(' '), 3),
      head: (o) => `${tube([[-4, 0, 19], [10, 3, 15], [26, 9, 9]])}${mouthy(o, tube([[0, 11, 12], [20, 17, 6]]), 'M32,16 C24,19 18,18 12,14')}${P('M8,18 L6,36 L14,28 L18,40 L24,28 L31,32 L30,16Z')}${dot(34, 6, 5.6)}${P('M-22,-6 L-18,-22 L-4,-26 L10,-22 L22,-8 L15,-9 L18,4 L9,-4 L8,10 L0,-2 L-4,14 L-12,0Z', halo4)}${P('M-12,-12 C-28,-8 -32,16 -26,36 L-20,26 L-15,38 L-10,24 L-4,30 C-2,10 -4,-6 -12,-12Z', halo4)}${cut('M-17,2 q-4,12 -2,20', 2.6)}`,
      tail: () => P('M8,10 C-6,-30 -34,-36 -52,-22 L-40,-20 L-54,-8 L-38,-8 L-46,8 L-28,0 L-30,14 L-14,6 L-10,16Z'), u: { hip: 40, sh: 104, rb: 28, rc: 22, aw: 9, neck: 0.95 } }),
    // 쫑긋한 귀에 꼬리가 말린 날렵한 개
    spry: () => ({ L: 84, H: 64, Hs: 68, r: [15, 12, 20], leg: [12, 5.5, 6], neck: [24, -36], nr: [16, 12], hb: 22, top: [-3, -17, 17], eyeAt: [11, -3, 4],
      head: (o) => `${P('M-20,-4 L-18,-38 L0,-14Z M-3,-13 L9,-40 L14,-8Z')}${inner('M-14,-16 L-14,-27 M5,-18 L8,-29')}${tube([[-5, 0, 17], [9, 2, 14], [26, 9, 8], [35, 11, 6.6]])}${mouthy(o, tube([[0, 10, 10], [20, 17, 5.5], [30, 18, 4]]), 'M40,16 C30,19 22,18 12,12', { teeth: 'M25,15 l3,7 l3,-7Z' })}${dot(40, 7, 5)}${ey(11, -3, 4, 'dot', o)}`,
      deco: (s, m) => (m === 'up' ? light(`M4,${s[2][1] - 4} q16,20 8,48 q-14,-8 -8,-48Z`) : ''), tail: () => tube([[6, 2, 7], [-10, -14, 9], [-12, -36, 9], [8, -44, 8], [16, -28, 7], [4, -22, 5]]) + cut('M2,-32 q6,-2 4,6', 2.6), u: { hip: 56, sh: 132, rb: 19, rc: 19, neck: 0.8, tr: -14 } }),
    // 허리 길고 다리 짧은 사냥개: 긴 귀, 빨간 목줄, 얼룩
    hound: () => ({ L: 122, H: 34, Hs: 38, mid: 3, r: [18, 16, 20], leg: [12, 7, 8], neck: [28, -30], nr: [16, 13], hs: 1.05, hb: 32, top: [-2, -17, 18], eyeAt: [11, -3, 4.2], sitH: 1.7,
      head: (o) => `${tube([[-4, 0, 18], [10, 2, 14], [30, 10, 9], [44, 13, 8]])}${mouthy(o, tube([[0, 11, 11], [22, 19, 6.5], [38, 21, 4.5]]), 'M50,18 C38,22 24,20 12,14')}${dot(49, 6, 6)}${ey(11, -3, 4.2, 'sad', o)}${tube([[-6, -13, 7], [-15, 6, 11], [-16, 32, 12], [-12, 46, 7]], halo4)}`,
      collar: 1, deco: (s, m) => { const { p: [x, y, r] } = along(s, 0.36); return P(`M${f(x - 16)},${f(y - r * 0.8)} q18,-6 32,2 q4,14 -10,18 q-22,2 -22,-20Z`, `fill="${L}"`); }, tail: () => tube([[4, 0, 6], [-24, -10, 5], [-48, -34, 3.5], [-56, -52, 2]]), u: { hip: 32, sh: 126, rb: 20, rc: 18, aw: 7.5, neck: 0.85, tr: 0 } }),
  };
  const CT = {
    // 넓적한 얼굴의 뚱보 고양이
    fat: () => ({ L: 60, H: 34, r: [32, 36, 28], leg: [13, 8, 9], gap: 24, neck: [26, -24], nr: [24, 20], hs: 1.25, hb: 20, top: [-1, -18, 20], eyeAt: [9, -4, 4.6], sitH: 1.6, st: 10,
      head: (o) => `${P('M-20,-6 L-20,-30 L-4,-17Z M0,-17 L14,-31 L15,-8Z')}${tube([[-4, 0, 21], [8, 4, 18]])}${mouthy(o, tube([[-2, 10, 15], [12, 13, 11]]), 'M25,8 C21,14 16,13 13,10')}${cut('M0,16 q8,6 16,2', 2.8)}${whisk(22, 6)}${ey(9, -4, 4.6, 'sleepy', o)}${light('M-9,-22 l4,13 l3,-14Z M-26,0 l12,3 l-10,5Z')}`,
      deco: (s, m) => (m === 'quad' || m === 'lie' ? rays(-2, s[2][1], 61, 37, [-170, -146, -122, -98, -74], 10, 0.5) : bands(s, [0.1, 0.27, 0.44, 0.61, 0.78], { w: 9, d: 0.7 })) + (m === 'up' ? light(`M10,${s[2][1] + 12} C30,${s[1][1]} 34,${s[0][1]} 14,${s[0][1] + 20} C2,${s[0][1]} 0,${s[1][1]} 10,${s[2][1] + 12}Z`) : ''), tail: () => ring([[4, 0, 8], [-20, 0, 9], [-32, -20, 9], [-24, -38, 8]], [0.45, 0.7]), u: { hip: 40, sh: 96, rb: 38, rc: 26, aw: 9, neck: 0.85, tr: 0 } }),
    // 비쩍 마른 떠돌이: 찢긴 귀, 꺾인 꼬리, 흉터
    alley: () => ({ L: 84, H: 66, Hs: 62, mid: -10, r: [13, 9, 13], leg: [10, 4.6, 5.5], neck: [24, -24], nr: [9, 8], hs: 1.05, hb: 20, top: [-3, -17, 18], eyeAt: [9, -3, 4.4], st: 18,
      head: (o) => `${P('M-20,-4 L-28,-34 L-2,-15Z M-5,-13 L4,-36 L8,-24 L15,-28 L14,-6Z')}${tube([[-4, 0, 17], [8, 4, 12], [18, 8, 7]])}${mouthy(o, tube([[1, 9, 9], [15, 14, 4.5]]), 'M25,11 C19,16 14,14 11,12', { teeth: 'M15,12 l3,8 l3,-8Z' })}${whisk(18, 8, 0.9)}${ey(9, -3, 4.4, 'mean', o)}${cut('M-14,2 l9,8 M-7,1 l-6,10', 2.8)}`,
      deco: (s) => fur(s, 7, 9, { lean: -0.4 }), tail: () => tube([[4, 0, 4.5], [-22, -16, 4.5], [-30, -46, 4.5]]) + tube([[-30, -46, 4.5], [-54, -52, 4.5], [-60, -72, 4]]), u: { hip: 58, sh: 128, rb: 14, rc: 13, neck: 0.75, tr: -10 } }),
    // 긴 털의 새침한 고양이: 부푼 꼬리와 목털, 리본
    fluff: () => ({ L: 66, H: 46, r: [22, 20, 22], leg: [11, 7, 7], neck: [20, -30], nr: [20, 14], hs: 1.05, hb: 20, top: [-2, -17, 18], eyeAt: [9, -3, 4.2], st: 12, sitH: 1.35,
      mane: () => P('M-20,-28 L-32,-14 L-22,-10 L-32,6 L-18,6 L-22,24 L-6,18 L0,34 L10,20 L24,26 L22,10 L34,4 L24,-20Z'), under: (s, m) => (m === 'quad' ? fur(s, 9, 14, { side: -1, lean: -0.3 }) : fur(s, 7, 10, {})),
      head: (o) => `${P('M-19,-6 L-22,-34 L-2,-16Z M-3,-14 L10,-36 L15,-8Z')}${P('M-16,8 L-30,12 L-20,18 L-26,28 L-6,22Z')}${tube([[-3, 0, 18], [8, 4, 14], [15, 7, 10]])}${mouthy(o, tube([[2, 9, 10], [13, 13, 6]]), 'M23,10 C18,14 14,13 11,11')}${ey(10, -3, 4, 'sly', o)}${cut('M15,-1 l6,-3', 2.4)}`,
      neckTop: () => cut('M-10,2 q8,10 20,8 M-14,12 q8,8 16,8', 2.8), tail: () => puff(-40, -34, 14, 26, 11, 9) + tube([[6, 2, 6], [-16, 2, 9], [-34, -14, 12]]) + cut('M-46,-52 q-6,16 2,30 M-32,-50 q-4,14 2,26', 3), u: { hip: 40, sh: 104, rb: 26, rc: 18, neck: 0.9, tr: 0, ts: 0.9 } }),
  };
  const MS = {
    // 공처럼 동글한 쥐: 큰 귀
    round: () => ({ L: 34, H: 24, r: [23, 25, 20], leg: [9, 5, 5.5], neck: [18, -12], nr: [17, 14], hs: 1.1, hb: 19, top: [-2, -16, 17], eyeAt: [9, -1, 4.2], sitH: 1.7,
      head: (o) => `${dot(8, -22, 17)}${tube([[-6, 0, 16], [8, 5, 12], [22, 11, 4]])}${mouthy(o, tube([[0, 10, 10], [14, 13, 4.5]]), 'M22,14 C17,17 13,15 10,12')}${dot(24, 10, 5)}<circle cx="-14" cy="-18" r="19" stroke="${L}" stroke-width="4" paint-order="stroke"/>${dot(-14, -18, 11, L)}${whisk(18, 11, 0.8)}${ey(9, 0, 4.2, 'ring', o)}`,
      tail: () => tube([[4, 6, 3.5], [-18, 14, 3], [-34, 2, 3], [-52, 12, 2.6], [-64, -4, 1.6]]), u: { hip: 26, sh: 66, rb: 28, rc: 18, aw: 5.5, neck: 1.2, gap: 14, tr: -8 } }),
    // 길쭉한 들쥐: 뾰족 주둥이, 앞니, 아주 긴 꼬리
    long: () => ({ L: 74, H: 30, Hs: 32, mid: -7, r: [17, 15, 13], leg: [9, 4.4, 5], neck: [24, -16], nr: [12, 10], hb: 19, top: [-3, -12, 14], eyeAt: [8, -2, 3.6], sitH: 1.9,
      head: (o) => `${dot(-1, -16, 7)}${tube([[-6, 0, 12], [8, 3, 9], [28, 10, 4.5], [38, 13, 3]])}${mouthy(o, tube([[0, 8, 7], [18, 13, 3.6]]), 'M32,16 C24,17 16,15 10,10')}${light('M27,14 l6,1 l-1,11 l-6,-1Z')}${dot(40, 12, 4.2)}${dot(-10, -13, 8, K).replace('/>', ` ${halo4}/>`)}${wire('M32,10 l16,-10 M33,13 l20,-3', 2.4)}${ey(9, -2, 3.6, 'sly', o)}`,
      tail: () => tube([[6, 4, 4], [-24, 12, 3.4], [-56, 0, 3.4], [-84, 14, 3], [-120, 4, 2.6], [-138, -14, 1.6]]), u: { hip: 34, sh: 98, rb: 17, rc: 12, aw: 5, neck: 0.8, gap: 11, tr: -16 } }),
    // 수염 긴 쥐 어른: 굽은 등, 안경
    old: () => ({ L: 50, H: 28, Hs: 28, mid: -9, r: [19, 19, 15], leg: [9, 5, 5.5], neck: [26, -4], nr: [13, 11], hs: 1.05, hb: 19, top: [-3, -14, 15], eyeAt: [10, -1, 3.6], sitH: 1.9, ll: 10,
      head: (o) => `${dot(6, -17, 9)}${tube([[-6, 0, 14], [8, 4, 11], [26, 12, 4]])}${mouthy(o, tube([[0, 9, 8], [16, 14, 4]]), 'M24,16 C18,17 14,15 11,12')}${P('M8,16 L2,44 L10,38 L14,50 L20,20Z')}${dot(27, 11, 4.6)}<circle cx="-13" cy="-14" r="11" ${halo4}/>${cut('M-17,-10 q-1,-9 7,-10', 2.6)}<circle cx="11" cy="-1" r="8" fill="none" stroke="${L}" stroke-width="2.8"/>${cut('M3,-2 L-6,-5', 2.6)}${o.shut ? '' : dot(12, 0, 2.6, L)}${wire('M20,15 q12,6 14,20 M22,13 q16,2 22,14', 2.6)}`,
      tail: () => tube([[4, 4, 3.4], [-16, 14, 3], [-38, 14, 2.8], [-50, 2, 2]]), u: { hip: 28, sh: 78, rb: 22, rc: 14, aw: 5.5, lean: 14, neck: 0.8, nx: 0.6, gap: 13, bx: -7, tr: -8 } }),
  };
  const LN = {
    // 갈기가 온 어깨를 덮은 임금 사자
    king: () => ({ L: 128, H: 88, Hs: 98, r: [26, 22, 34], leg: [18, 10, 11], gap: 32, neck: [42, -32], nr: [30, 26], hs: 1.55, hb: 26, top: [-2, -18, 20], eyeAt: [12, -4, 4], st: 40, ll: 4,
      mane: (o, [nx, ny]) => G(nx - 14, ny + 10, Array.from({ length: 15 }, (_, i) => { const a = 0.5 + i * 0.42, q = (t, m) => `${f(Math.cos(t) * m)},${f(Math.sin(t) * m)}`; return P(`M${q(a - 0.55, 38)} L${q(a, i % 2 ? 70 : 60)} L${q(a + 0.55, 38)}Z`); }).join('') + dot(0, 0, 50) + cut('M-36,-22 q14,8 20,0 M-44,4 q16,4 22,-6 M-34,30 q16,-2 20,-12 M-10,44 q8,-12 4,-22 M-16,-40 q4,12 14,14', 4)),
      head: (o) => `${dot(-10, -16, 7)}${tube([[-2, 0, 17], [12, 3, 14], [28, 8, 11]])}${mouthy(o, tube([[4, 12, 10], [23, 18, 7]]), 'M37,15 C29,19 22,18 14,13', { teeth: 'M23,15 l4,9 l4,-9Z' })}${P('M6,22 L10,38 L16,30 L22,40 L26,22Z')}${dot(36, 3, 5)}${ey(13, -4, 4, 'mean', o)}${cut('M-4,-20 C-14,-12 -16,2 -10,14 C-6,22 0,26 6,28', 3)}`,
      tail: () => tube([[4, 0, 6], [-34, -4, 5], [-58, -34, 5], [-50, -66, 5]]) + P('M-50,-60 L-66,-82 L-52,-80 L-50,-98 L-40,-82 L-28,-86 L-40,-62Z'), u: { hip: 74, sh: 182, rb: 31, rc: 34, aw: 12, gap: 24, neck: 1, tr: 0 } }),
    // 갈기 성긴 늙은 사자: 처진 눈, 빠진 이
    old: () => ({ L: 118, H: 78, Hs: 76, mid: 13, r: [20, 16, 21], leg: [14, 7, 8.5], gap: 28, neck: [44, -4], nr: [18, 15], hs: 1.4, hb: 26, top: [-2, -18, 20], eyeAt: [12, -4, 4], st: 44, ll: 6, sitH: 1.2,
      under: (s, m) => (m === 'quad' ? dot(s[3][0] - 10, s[3][1] - 18, 11) : ''), mane: () => P('M-12,-14 L-24,-32 L-10,-26 L-6,-44 L6,-28 L24,-20Z M-8,12 L-22,34 L-6,28 L0,50 L12,28 L26,40 L30,16Z'),
      head: (o) => `${P('M-14,-14 L-30,-20 L-20,-8 L-36,0 L-20,4 L-32,20 L-12,16 L-14,36 L2,22Z M-8,-16 L-8,-30 L4,-20 L14,-28 L14,-14Z')}${dot(-8, -16, 7)}${dot(-8, -16, 3, L)}${tube([[-2, 0, 16], [12, 3, 13], [29, 9, 11]])}${mouthy(o, tube([[4, 12, 10], [24, 19, 7]]), 'M38,14 C30,23 22,20 14,14')}${o.open ? light('M28,16 l4,8 l4,-8Z') : ''}${dot(37, 3, 5)}${ey(13, -3, 4, 'sleepy', o)}${light('M4,-10 C10,-18 18,-16 25,-6 C18,-10 12,-9 7,-4Z')}${cut('M18,8 q-4,6 -2,12', 2.6)}`,
      tail: () => tube([[4, 0, 5], [-16, 16, 4], [-24, 46, 4], [-38, 58, 4]]) + P('M-34,52 L-54,50 L-48,60 L-58,70 L-42,70 L-30,64Z'), u: { hip: 66, sh: 158, rb: 24, rc: 20, aw: 8.5, lean: 10, neck: 0.75, nx: 0.55, tr: 10 } }),
    // 갈기가 막 돋은 젊은 사자: 볏처럼 선 머리털, 날씬한 몸
    young: () => ({ L: 112, H: 88, Hs: 88, r: [19, 15, 20], leg: [14, 7, 9], gap: 26, neck: [32, -40], nr: [19, 15], hs: 1.3, hb: 26, top: [0, -18, 18], eyeAt: [12, -4, 4.4], st: 44,
      mane: () => P('M-20,-4 L-34,-20 L-16,-22 L-22,-42 L-2,-38 L0,-58 L16,-46Z'), head: (o) => `${P('M-22,2 L-36,-10 L-20,-12 L-28,-30 L-10,-24 L-6,-42 L4,-28 L14,-38 L18,-16Z')}${dot(-9, -13, 8.5)}${dot(-9, -13, 4, L)}${tube([[-2, 0, 17], [12, 3, 14], [27, 8, 11]])}${mouthy(o, tube([[4, 12, 10], [22, 17, 7]]), 'M36,14 C28,19 22,18 13,11')}${dot(35, 3, 5)}${ey(13, -4, 4.4, 'ring', o)}`,
      tail: () => tube([[4, 0, 5.5], [-28, 4, 4.4], [-48, -20, 4.4], [-72, -22, 4.4], [-84, -44, 4.4]]) + dot(-86, -52, 11), u: { hip: 74, sh: 166, rb: 21, rc: 20, aw: 8.5, neck: 0.85, tr: 0 } }),
  };
  const Q = { ...TG };
  for (const [nm, set, seat] of [['rabbit', RB, 1], ['fox', FX], ['wolf', WF], ['bear', BR], ['dog', DG], ['cat', CT], ['mouse', MS], ['lion', LN]]) {
    for (const [v, make] of Object.entries(set)) {
      const id = nm + v[0].toUpperCase() + v.slice(1), fn = beast(make, (o) => faces[id](o));
      Q[id] = seat ? (o = {}) => fn(o.walk || o.run || o.up || o.lie || o.stand || o.big ? o : { ...o, sit: true }) : fn;
    }
  }

  /* ---------- 까마귀 셋: 서 있으면 발끝, fly 면 몸 가운데가 원점 ---------- */
  const feathers = (n, len, a0, a1, w, hal) => Array.from({ length: n }, (_, i) => { const a = (a0 + ((a1 - a0) * i) / (n - 1)) * 0.01745, l = len * (1 - 0.42 * (i / (n - 1))); return tube([[0, 0, w * 0.9], [Math.cos(a) * l * 0.55, Math.sin(a) * l * 0.55, w], [Math.cos(a) * l, Math.sin(a) * l, w * 0.25]], hal); }).join('');
  const bird = (t, big) => (o = {}) => {
    if (o.big) return big(o);
    const hd = (o2) => { const [hr, bl, bt] = t.hd; return `${t.back?.(o2) || ''}${dot(0, 0, hr)}<g transform="${o.open ? 'rotate(-8)' : ''}">${P(`M${hr * 0.3},${-bt} Q${hr + bl * 0.6},${-bt * 1.1} ${hr + bl},${bt * 0.7} L${hr * 0.4},${bt * 0.25}Z`)}</g><g transform="${o.open ? `rotate(20,${hr * 0.5},0)` : ''}">${P(`M${hr * 0.4},${bt * 0.1} L${hr + bl * 0.86},${bt * 0.75} L${hr * 0.2},${bt * 1.1}Z`)}</g>${o.open ? '' : cut(`M${f(hr * 0.75)},${bt * 0.2} L${f(hr + bl * 0.8)},${bt * 0.62}`, 2.4)}${ey(hr * 0.28, -hr * 0.2, t.er || 3.6, t.eye, o)}${t.face?.(o2) || ''}${accs(o).map((q) => headAcc(q, [0, -hr + 1, hr * 1.15], [hr * 0.28, -hr * 0.2, 3.6])).join('')}`; };
    const head = (x, y, r = 0) => `<g transform="translate(${x},${y}) rotate(${(o.hd || 0) + r})">${hd(o)}${o.carry ? G(t.hd[0] + t.hd[1] - 2, t.hd[2], o.carry) : ''}</g>`;
    if (o.fly) {
      const d = fr(), W = t.wing;
      return wrap(`${G(4, -6, feathers(W[0], W[1] * 0.92, d ? 96 : -66, d ? 172 : -160, W[2]))}${G(-34, 4, feathers(4, t.tl * 1.25, 160, 196, W[2] * 0.8))}${tube([[-40, 2, 7], [-14, 2, 17], [14, -2, 16], [32, -8, 11]])}${t.body2?.('fly') || ''}${head(44, -14)}${G(6, -4, feathers(W[0], W[1], d ? 80 : -84, d ? 160 : -174, W[2], d ? halo4 : ''))}${accs(o).map((q) => neckAcc(q, 32, -8, 60, 11)).join('')}`, o);
    }
    const [bx, by] = t.body.at(-1), low = o.low ? 34 : 0, wk = o.walk && fr() ? 9 : 0;
    return wrap(`${tube([[-6 + wk, -t.leg - 8, 4], [-4 + wk * 1.5, 0 - 2, 3.2]])}${tube([[8 - wk, -t.leg - 8, 4], [10 - wk * 1.5, 0 - 2, 3.2]])}${P(`M${-10 + wk * 1.5},0 l6,-6 l16,6Z M${4 - wk * 1.5},0 l6,-6 l16,6Z`)}<g transform="rotate(${low},0,${-t.leg - 14})">${G(t.body[0][0] + 6, t.body[0][1], feathers(3, t.tl, t.ta - 8, t.ta + 9, t.wing[2] * 0.75))}${tube(t.body)}${t.body2?.('stand') || ''}${tube([[bx, by, t.body.at(-1)[2]], [t.at[0], t.at[1], t.hd[0] * 0.85]])}${cut(t.fold, 3)}${accs(o).map((q) => neckAcc(q, (bx + t.at[0]) / 2, (by + t.at[1]) / 2, 25, t.hd[0] * 0.95)).join('')}${head(...t.at, low * 0.5)}</g>`, o);
  };
  const crows = {
    // 깃이 부스스하고 부리가 큰 까마귀
    crowScruff: { body: [[-34, -26, 6], [-14, -38, 20], [8, -48, 24], [18, -60, 18]], at: [28, -80], hd: [16, 34, 11], leg: 20, tl: 34, ta: 160, wing: [7, 100, 9], eye: 'ring', er: 3.8, fold: 'M20,-52 C4,-34 -14,-28 -36,-22 M8,-36 l-6,10 M-8,-30 l-8,8', back: () => P('M-10,10 L-26,6 L-16,-2 L-28,-10 L-13,-10 L-18,-24 L-6,-16 L-2,-30 L6,-14 L14,-24 L14,-6Z'), body2: (m) => (m === 'fly' ? '' : P('M22,-34 l14,4 l-10,6 l8,8 l-16,-2Z M-28,-44 l-14,-8 l8,14 l-14,2 l16,6Z M28,-50 l12,8 l-16,4Z')) },
    // 매끈하고 꼬리가 긴 멋쟁이 까마귀: 구슬 목걸이
    crowSleek: { body: [[-34, -34, 5], [-12, -46, 13], [10, -62, 16], [18, -78, 11]], at: [24, -100], hd: [12, 24, 6.5], leg: 28, tl: 78, ta: 152, wing: [8, 124, 7.5], eye: 'sly', er: 3, fold: 'M22,-66 C8,-46 -14,-36 -44,-24 M-2,-46 L-30,-30', body2: (m) => (m === 'fly' ? '' : [[14, -84], [20, -80], [27, -79], [33, -82]].map(([x, y]) => dot(x, y, 3, L)).join('')) },
    // 구부정한 늙은 까마귀: 벗어진 머리, 흰 눈썹, 턱 깃
    crowOld: { body: [[-36, -20, 5], [-20, -38, 17], [2, -50, 21], [20, -50, 16]], at: [40, -56], hd: [14, 28, 8], leg: 16, tl: 38, ta: 165, wing: [6, 104, 10], eye: 'sleepy', er: 3.6, fold: 'M14,-54 C0,-34 -20,-24 -40,-18 M-6,-34 L-24,-22', back: () => P('M-8,8 L-22,16 L-12,18 L-16,32 L-2,24 L4,38 L10,20 L8,8Z M-10,-6 L-22,-14 L-6,-13Z'), face: () => light('M-4,-8 C0,-16 9,-15 13,-7 C9,-10 3,-10 0,-5Z') + cut('M-10,2 q4,5 9,5', 2.4) },
  };
  for (const [n, t] of Object.entries(crows)) Q[n] = bird(t, (o) => faces[n](o));

  /* ---------- 개구리 셋: 앉음 · jump 뜀 · up 섬 ---------- */
  const frogs = {
    // 넓적한 두꺼비꼴: 사마귀, 턱주머니
    frogFat: { hs: 1.15, body: [[-34, -30, 28], [0, -36, 38], [22, -46, 32]], at: [30, -62], arm: 9, thigh: 17, toe: 0, eye: 'sleepy', deco: () => [[-34, -48, 5], [-14, -62, 6], [-22, -34, 5], [-46, -28, 4], [4, -52, 4.5]].map(([x, y, r]) => dot(x, y, r, L)).join(''), pouch: 1, hr: [30, 22], u: [46, 100, 38, 30] },
    // 다리가 가늘고 긴 청개구리: 둥근 발가락, 왕눈
    frogSlim: { hs: 0.95, body: [[-32, -22, 11], [-6, -40, 14], [14, -62, 14]], at: [22, -78], arm: 5, thigh: 9, toe: 1, eye: 'ring', er: 8, deco: () => cut('M-36,-26 C-20,-36 -4,-46 8,-66', 3.4), hr: [23, 15], u: [74, 132, 15, 13] },
    // 연잎 모자를 쓴 장난꾸러기
    frogLeaf: { hs: 1.1, body: [[-30, -26, 20], [-4, -36, 24], [14, -50, 22]], at: [22, -64], arm: 7, thigh: 13, toe: 0, eye: 'ring', er: 6, deco: () => light('M-40,-40 L-26,-30 L-32,-46Z M-24,-52 L-12,-38 L-14,-58Z M-6,-62 L2,-46 L6,-62Z'), hat: 'leaf', hr: [26, 18], u: [52, 100, 25, 20] },
  };
  const frog = (t, big) => (o = {}) => {
    if (o.big) return big(o);
    const [hw, hh] = t.hr, ac = o.acc || t.hat, e = t.er || 5;
    const paw = (x, y, r = 1) => (t.toe ? tube([[x, y - 3, 3.4], [x + 14 * r, y - 4, 3]]) + dot(x + 16 * r, y - 5, 5) + dot(x + 7 * r, y - 12, 4.6) + dot(x - 5 * r, y - 5, 5) : P(`M${x - 8 * r},${y} L${x},${y - 11} L${x + 24 * r},${y - 3} L${x + 24 * r},${y}Z`));
    const head = (x, y, r = 0) => `<g transform="translate(${x},${y}) rotate(${(o.hd || 0) + r}) scale(${t.hs})">${dot(-6, -hh * 0.75, e * 1.9)}${oval(0, 0, hw, hh)}${o.open ? P(`M${-hw * 0.2},${hh * 0.4} L${hw * 0.92},${-hh * 0.1} L${hw * 1.05},${hh * 0.9} Q${hw * 0.4},${hh * 1.6} ${-hw * 0.3},${hh * 0.9}Z`) + light(`M${hw * 0.1},${hh * 0.42} L${hw * 0.95},${hh * 0.02} L${hw * 0.88},${hh * 0.72} Q${hw * 0.4},${hh * 1} ${hw * 0.1},${hh * 0.42}Z`) : cut(`M${-hw * 0.25},${hh * 0.42} Q${hw * 0.4},${hh * 0.82} ${hw * 0.97},${hh * 0.02}`, 3.4)}${dot(10, -hh * 0.8, e * 2)}${ey(11, -hh * 0.8, e, t.eye, o)}${t.pouch ? P(`M${-hw * 0.3},${hh * 0.6} Q${hw * 0.5},${hh * 2.1} ${hw * 0.9},${hh * 0.4}Z`) + cut(`M${-hw * 0.25},${hh * 0.42} Q${hw * 0.4},${hh * 0.82} ${hw * 0.97},${hh * 0.02}`, 3.4) + cut(`M${hw * 0.05},${hh * 1.05} q${hw * 0.3},${hh * 0.3} ${hw * 0.6},-2`, 2.6) : ''}${[].concat(ac || []).map((q) => headAcc(q, [0, -hh * 0.8 - e * 1.3, hw * 0.85], [11, -hh * 0.8, e * 0.8])).join('')}</g>`;
    const T1 = t.thigh, a = t.arm;
    if (o.up) {
      const [h, s, rb, rc] = t.u, hand = (p) => tube([[rc * 0.2, -s + rc * 0.5, a * 1.2], [(rc * 0.2 + p[0]) / 2, (-s + p[1]) / 2 + 12, a], [...p, a * 0.9]], halo4) + dot(p[0], p[1], a * 1.2) + tube([[p[0], p[1], a * 0.5], [p[0] + 10, p[1] - 6, t.toe ? 3.6 : 2.4]]) + tube([[p[0], p[1], a * 0.5], [p[0] + 12, p[1] + 4, t.toe ? 3.6 : 2.4]]), w = o.walk ? (fr() ? 10 : -10) : 0;
      return wrap(`${tube([[-rb * 0.5, -h, T1], [-rb * 0.8 - 14, -h * 0.55, T1 * 0.7], [-rb * 0.5 - w, -4, a]])}${paw(-rb * 0.5 - w, 0)}${tube([[rb * 0.5, -h, T1], [rb * 0.8 + 12, -h * 0.55, T1 * 0.7], [rb * 0.5 + w, -4, a]])}${paw(rb * 0.5 + w, 0)}${o.arm2 === null ? '' : hand(o.arm2 || [-rb - 14, -h - 4])}${tube([[0, -h - rb * 0.3, rb], [0, -s, rc]])}${light(`M${rb * 0.3},${-s + 4} Q${rb * 1.05},${-(h + s) / 2} ${rb * 0.4},${-h}Z`)}${head(4, -s - hh * 0.9)}${o.arm === null ? '' : hand(o.arm || [rb + 26, -s + 12])}${accs(o).map((q) => neckAcc(q, 2, -s, 0, rc)).join('')}`, o);
    }
    if (o.jump) return wrap(`${tube([[-24, -52, T1], [-58, -34, T1 * 0.75], [-84, -10, a]])}${tube([[-84, -10, a], [-112, -8, 4]])}${paw(-112, -2, -0.8)}${tube([[-20, -60, T1], [-62, -52, T1 * 0.7], [-94, -34, a]])}${paw(-96, -28, -0.9)}${G(0, -22, tube(t.body), 1, 1, 4)}${G(0, -22, t.deco(), 1, 1, 4)}${tube([[24, -66, a * 1.3], [52, -64, a], [74, -76, a * 0.8]])}${paw(74, -70, 0.7)}${tube([[16, -56, a * 1.3], [46, -44, a], [68, -48, a * 0.8]], halo4)}${head(t.at[0] + 4, t.at[1] - 24, -8)}`, o);
    return wrap(`${tube([[t.at[0] - 12, t.at[1] + 24, a * 1.4], [t.at[0] + 6, -22, a], [t.at[0] + 2, -4, a * 0.9]])}${paw(t.at[0] + 4, 0)}${tube(t.body)}${t.deco()}${tube([[-26, -16, T1 * 0.9], [t.toe ? -10 : 2, -T1 * 2.6, T1], [-22, -6, a]], halo)}${tube([[-24, -5, a * 0.9], [4, -5, a * 0.9]])}${paw(4, 0)}${head(...t.at)}${accs(o).map((q) => neckAcc(q, t.at[0] - 8, t.at[1] + hh, 30, hw * 0.7)).join('')}`, o);
  };
  for (const [n, t] of Object.entries(frogs)) Q[n] = frog(t, (o) => faces[n](o));

  /* ---------- 도깨비 여덟·거인 셋: 발끝 원점, 오른쪽을 봄 ---------- */
  // t: hip 엉덩이 높이 · sh 어깨 높이 · r [엉덩이, 배, 어깨] · lw 다리 · ft 발 · aw 팔 · hs 머리 크기 · head(o) · garb(o) 옷 · prop 드는 것
  const horn = (x, y, len, w, bend, rot = 0) => G(x, y, tube([[0, 0, w], [bend * 0.4, -len * 0.5, w * 0.72], [bend, -len, 1.5]]) + cut(`M${-w * 0.7 + bend * 0.12},${-len * 0.3} q${w * 0.8},4 ${w * 1.5},0 M${-w * 0.4 + bend * 0.34},${-len * 0.55} q${w * 0.6},3 ${w},0`, 2.6), 1, 1, rot);
  const teeth = (d, n, x0, x1, y0, y1) => light(d) + P(Array.from({ length: n }, (_, i) => `M${f(x0 + ((x1 - x0) * (i + 1)) / (n + 1))},${y0} V${y1}`).join(' '), `fill="none" stroke="${K}" stroke-width="2.6"`);
  const claw = (x, y, s, r = 0) => G(x, y, P('M-14,0 C-16,-14 -4,-18 6,-14 C20,-14 30,-8 32,0Z') + cut('M14,-1 v-7 M22,-1 v-6', 2.6), s, 1, r);
  const folk = (t, big) => (o = {}) => {
    if (o.big) return big(o);
    const [rb, rm, rc] = t.r, { hip, sh, lw, aw } = t, fl = fr(), ft = t.ft || 1, dn = o.sit ? hip - rb * 0.72 : 0;
    const hop = (o.hop || o.dance) ? (fl ? -Math.max(16, hip * 0.45) : 0) : 0, drop = dn + hop;
    const leg = (x0, x, y, k2 = 1) => tube([[x0, -hip + hop, lw * 1.25], [(x0 + x) / 2 + (x0 < 0 ? -1 : 1) * lw * (t.bow ?? 0.5), (-hip + y) / 2 + hop * 0.4, lw], [x, y - 8 * ft, lw * 0.82]]) + claw(x, y, ft * k2);
    let legs;
    if (o.sit) legs = t.one ? tube([[rb * 0.3, -rb * 0.5, lw * 1.2], [rb * 1.5, -lw * 1.6, lw], [rb * 2, -lw * 1.1, lw * 0.9]]) + claw(rb * 2.1, 0, ft) : tube([[rb * 0.2, -rb * 0.6, lw * 1.2], [rb * 1.3, -lw * 2.6, lw], [rb * 1.7, -lw, lw * 0.9]]) + claw(rb * 1.75, 0, ft) + tube([[-rb * 0.2, -rb * 0.4, lw * 1.2], [rb * 0.9, -lw * 1.2, lw], [rb * 1.1, -lw * 0.9, lw * 0.9]], halo4) + claw(rb * 1.15, 0, ft);
    else if (t.one) legs = `${tube([[0, -hip + hop, lw * 1.4], [lw * 0.5, (-hip + hop) * 0.55, lw * 1.05], [0, hop * 0.8 - 9 * ft, lw]])}${claw(0, hop * 0.8, ft * 1.35)}`;
    else if (o.dance) legs = fl ? leg(-rb * 0.4, -rb * 0.5, hop * 0.3) + leg(rb * 0.4, rb * 1.4, -hip * 0.62) : leg(-rb * 0.4, -rb * 1.4, -hip * 0.45) + leg(rb * 0.4, rb * 0.4, 0);
    else { const s = o.walk ? (fl ? [rb * 0.95, -rb * 1.05] : [-rb * 1.1, rb * 1.1]) : [-(t.gap || rb * 0.75), t.gap || rb * 0.75]; legs = leg(-rb * 0.45, s[0], hop) + leg(rb * 0.45, s[1], hop); }
    const arm = (e, back) => {
      if (!e) return '';
      const s0 = t.s1 ? [back ? -t.s1[0] : t.s1[0], t.s1[1]] : [back ? -rc * 0.6 : rc * 0.45, -sh + rc * 0.35], p = Array.isArray(e[0]) ? e : [s0, [(s0[0] + e[0]) / 2 + (e[0] > 0 ? 3 : -5), (s0[1] + e[1]) / 2 + Math.abs(e[0] - s0[0]) * 0.22], e], h = p.at(-1);
      return tube([[...p[0], aw * 1.25], ...p.slice(1).map((q) => [...q, aw])], back ? '' : halo) + dot(h[0], h[1], aw * 1.35) + cut(`M${f(h[0] + aw * 0.5)},${f(h[1] - aw * 0.5)} l${f(aw * 0.9)},${f(-aw * 0.2)} M${f(h[0] + aw * 0.5)},${f(h[1] + aw * 0.3)} l${f(aw * 0.9)},${f(aw * 0.2)}`, 2.8);
    };
    const d1 = o.dance ? (fl ? [rc + aw * 4, -sh - rc * 0.9] : [rc + aw * 4.5, -sh + rc * 0.8])   : (o.stick && t.armS) || t.arm || [rc + aw * 3.4, -sh + rc * 1.5];
    const d2 = o.dance ? (fl ? [-rc - aw * 4, -sh + rc * 0.6] : [-rc - aw * 3, -sh - rc]) : t.arm2 || [-rm - aw * 1.6, -hip - rb * 0.3];
    const a1 = o.arm === undefined ? d1 : o.arm, a2 = o.arm2 === undefined ? d2 : o.arm2, h1 = a1 && (Array.isArray(a1[0]) ? a1.at(-1) : a1);
    const stick = o.stick ?? t.stick0, s = [[0, -hip - rb * 0.1, rb], [t.bx || 0, -(hip + sh) / 2, rm], [0, -sh, rc]];
    return wrap((o.sit ? floor : (q) => q)(`${legs}<g transform="translate(0,${f(drop)}) rotate(${o.lean || t.lean || 0},0,${-hip})">${arm(a2, 1)}${t.back?.(s, o) || ''}${tube(s)}${t.garb?.(s, o) || ''}
<g transform="translate(${t.hx || 0},${f(-sh - rc * 0.7 - (t.hy || 0))}) rotate(${(o.hd || 0) - (o.lean || t.lean || 0) * 0.6}) scale(${t.hs})">${t.head(o)}${accs(o).map((q) => headAcc(q, t.top || [0, -28, 28], [12, -6, 5])).join('')}</g>
${stick && h1 ? G(h1[0], h1[1], `<g ${halo4}>${t.prop || bat}</g>`, t.ps || 1, 1, o.tilt ?? t.tilt ?? 24) : ''}${arm(a1)}</g>`), o);
  };
  // 드는 것: 잡는 곳이 원점, 위로 뻗음
  const bat = P('M-6,14 L-7,-10 C-18,-50 -20,-96 0,-104 C20,-96 18,-50 7,-10 L6,14Z M-14,-44 l-12,-5 l11,-8Z M-16,-74 l-13,-4 l12,-9Z M14,-40 l12,-5 l-11,-8Z M16,-68 l13,-4 l-12,-9Z') + light('M-5,-34 h5 v5 h-5Z M2,-54 h5 v5 h-5Z M-7,-74 h5 v5 h-5Z M2,-88 h5 v5 h-5Z');
  const batBig = P('M-8,20 L-9,-14 L-26,-60 L-30,-128 L-12,-150 H12 L30,-128 L26,-60 L9,-14 L8,20Z') + P('M-28,-70 l-16,-8 l15,-9Z M-30,-104 l-16,-8 l16,-9Z M28,-70 l16,-8 l-15,-9Z M30,-104 l16,-8 l-16,-9Z M-8,-148 l8,-17 l8,17Z') + cut('M-25,-58 L25,-52 M-30,-92 L30,-88 M-28,-126 L28,-124', 4.5) + [[-12, -74], [10, -70], [-14, -108], [12, -106], [0, -138]].map(([x, y]) => dot(x, y, 4, L)).join('');
  const logClub = P('M-9,24 L-10,-20 C-24,-70 -34,-130 -22,-190 L-6,-204 L14,-196 L26,-188 C34,-130 20,-70 10,-20 L9,24Z M-22,-110 L-48,-134 L-42,-142 L-20,-126Z M24,-140 L48,-168 L40,-174 L22,-156Z') + cut('M-10,-60 q6,-40 -4,-80 M6,-50 q8,-50 4,-110 M-16,-176 q14,8 32,0', 3.4);
  const ladle = P('M-5,20 V-110 C-30,-112 -34,-150 0,-152 C34,-150 30,-112 5,-110 V20Z') + oval(0, -134, 17, 10, L);

  const GB = {
    // 외뿔: 배 나온 장난꾸러기, 물방울 가죽치마
    goblinOne: { hip: 46, sh: 112, r: [28, 34, 25], lw: 11, aw: 9, hs: 1.05, hy: 10, head: (o) => `${tube([[-20, -4, 5], [-36, -18, 7], [-48, -36, 2]])}${blob([[-26, -10], [-12, -30], [14, -30], [28, -12], [28, 10], [12, 26], [-14, 26], [-28, 10]])}${dot(31, 0, 10)}${cut('M25,8 q8,4 13,-2', 2.8)}${horn(0, -24, 50, 9, 12)}${P('M-24,-14 L-38,-26 L-20,-30 L-24,-44 L-8,-34 L-4,-24Z')}${ey(10, -8, 6.5, 'ring', o)}${o.open ? teeth('M2,10 Q16,12 28,8 Q26,28 12,28 Q0,26 2,10Z', 3, 2, 28, 9, 17) : teeth('M0,10 Q14,18 28,9 Q26,22 12,22 Q2,20 0,10Z', 3, 0, 28, 10, 22)}`,
      garb: (s) => P(`M-30,-58 L-40,-34 L-26,-42 L-20,-26 L-8,-40 L2,-24 L12,-40 L22,-26 L28,-42 L40,-34 L30,-58Z`, halo4) + light('M-34,-60 Q0,-50 34,-60 L33,-54 Q0,-44 -34,-54Z') + dot(-10, -78, 5, L) + dot(-20, -92, 4.4, L) + dot(-22, -72, 4, L) },
    // 두 뿔: 어깨가 떡 벌어진 싸움꾼, 세모꼴 상체, 송곳니
    goblinTwo: { hip: 62, sh: 150, r: [22, 30, 42], lw: 12, aw: 13, ft: 1.1, hs: 1.15, hy: 0, hx: 8, head: (o) => `${horn(-10, -20, 44, 8, -20, -8)}${blob([[-24, -16], [0, -26], [24, -16], [30, 6], [24, 28], [-8, 30], [-26, 12]])}${horn(14, -20, 44, 8, 18, 10)}${P('M-26,-8 L-34,4 L-24,6 L-32,20 L-16,20Z')}${P('M26,-6 L42,-4 L38,8 L26,8Z')}${cut('M28,8 l9,-1', 3)}${ey(12, -6, 5.6, 'mean', o)}${cut('M0,-15 L22,-7', 4)}${o.open ? light('M4,14 L30,12 L26,28 L6,28Z') : cut('M2,16 H28', 3.6)}${P('M8,18 L11,4 L16,18Z M20,18 L24,5 L28,18Z', `fill="${L}" stroke="${K}" stroke-width="2.4"`)}`,
      garb: (s) => bands([s[0], s[1], s[2]], [0.2, 0.45, 0.7], { line: 4.5, d: 0.7, c: 4 }) + P('M-24,-84 L-32,-46 L-16,-56 L-8,-40 L4,-56 L14,-40 L22,-56 L34,-48 L26,-84Z', halo4) + cut('M-24,-78 H26 M-14,-74 l-4,14 M2,-74 v14 M16,-74 l4,14', 3.6) },
    // 외눈: 큰 눈 하나, 몸이 머리 하나로 된 둥근 도깨비
    goblinEye: { hip: 34, sh: 78, r: [40, 58, 54], lw: 10, aw: 9, ft: 1, hs: 1.5, hy: -34, hx: 6, gap: 26, s1: [48, -72], arm: [92, -52], armS: [98, -92], arm2: [-86, -86], top: [0, -26, 26], head: (o) => `${P('M-16,-20 L-20,-42 L-8,-30 L0,-48 L8,-30 L20,-42 L16,-20Z')}${o.shut ? cut('M-10,0 q14,14 28,0', 5) : dot(6, -3, 16.5, L) + dot(10, -2, 7.5, K) + dot(12.5, -5, 2.4, L)}${cut('M-14,-21 Q6,-30 24,-19', 4)}${o.open ? P('M-14,20 Q8,26 28,18 Q26,40 8,42 Q-12,40 -14,20Z', `fill="${L}"`) + P('M-2,42 Q8,28 18,40 Q8,46 -2,42Z', `fill="${RED}"`) : teeth('M-14,20 Q8,28 28,18 Q24,34 8,34 Q-8,34 -14,20Z', 5, -14, 28, 20, 35)}`,
      garb: () => light('M-48,-50 Q0,-24 52,-50 L49,-43 Q0,-16 -45,-43Z') },
    // 외다리: 한 다리로 콩콩, 길쭉한 몸, 삿갓에 수염
    goblinLeg: { one: 1, hip: 70, sh: 132, r: [22, 21, 19], lw: 11, aw: 8, ft: 1.15, hs: 1.05, hy: 16, arm: [50, -96], armS: [56, -112], arm2: [-48, -92], tilt: 36, head: (o) => `${blob([[-20, -8], [-6, -24], [14, -22], [22, -6], [20, 14], [8, 28], [-10, 26], [-22, 10]])}${tube([[18, -4, 6], [34, 2, 6.5], [46, 14, 6]])}${P('M-14,20 L-22,44 L-8,36 L0,58 L8,36 L20,46 L16,18Z')}${cut('M-6,30 v10 M4,30 v14', 2.6)}${ey(6, -5, 5, 'sly', o)}${o.open ? oval(12, 18, 7, 6, L) : cut('M2,16 q8,5 16,0', 3)}${G(-3, -20, P('M-46,8 Q0,-46 4,-46 Q8,-46 48,8 Q0,20 -46,8Z', halo4) + cut('M-26,6 L2,-40 M-2,10 L5,-40 M24,6 L8,-40', 2.8))}`,
      garb: () => cut('M-20,-116 L18,-100 M-22,-100 L18,-84', 3.6) + P('M-26,-74 L-32,-44 L-14,-56 L0,-42 L14,-56 L32,-44 L26,-74Z', halo4) + light('M-26,-80 h52 v7 h-52Z') },
    // 키다리: 장대 같은 몸, 구부정한 목, 처진 코
    goblinTall: { hip: 150, sh: 256, r: [18, 16, 20], lw: 7.5, aw: 7, ft: 1.05, hs: 1, hx: 26, hy: 12, bow: 0.8, gap: 15, lean: 5, armS: [78, -200], tilt: 34, arm: [60, -172], arm2: [-34, -130], back: () => tube([[0, -256, 14], [14, -276, 9], [26, -282, 10]]), head: (o) => `${horn(-6, -22, 30, 6, -8)}${blob([[-18, -12], [-2, -26], [16, -20], [22, 0], [18, 30], [6, 40], [-8, 32], [-16, 10]])}${tube([[16, -6, 6], [34, 4, 7], [40, 22, 9]])}${tube([[-14, -2, 5], [-30, -4, 9], [-40, -14, 2]])}${ey(6, -8, 5.5, 'sad', o)}${cut('M-2,-18 l14,-4', 3.4)}${o.open ? oval(10, 26, 7, 7, L) : cut('M2,26 q8,-5 14,0', 3.2)}${[-12, -4, 4].map((x) => tube([[x, -20, 2.6], [x - 6, -34, 2.4], [x - 16, -38, 1.6]])).join('')}`,
      garb: () => cut('M-18,-176 H19', 4) + cut('M-16,-200 H16 M-16,-214 H16 M-17,-228 H17 M-18,-242 H18', 3.6) + P('M-19,-172 L-26,-128 L-8,-138 L2,-124 L12,-138 L26,-128 L19,-172Z', halo4) },
    // 땅딸보: 머리가 몸보다 큰 꼬마, 왕귀
    goblinShort: { hip: 22, sh: 44, r: [24, 25, 20], lw: 9, aw: 7, ft: 0.85, hs: 1.05, hy: 12, gap: 15, tilt: 34, arm: [50, -30], armS: [54, -40], arm2: [-42, -30], head: (o) => `${tube([[-26, -4, 6], [-48, -14, 12], [-64, -30, 3]])}${blob([[-34, -8], [-20, -32], [12, -34], [34, -14], [36, 10], [18, 28], [-16, 28], [-34, 12]])}${horn(-4, -30, 22, 7, 6)}${dot(-16, -34, 5)}${dot(10, -36, 5)}${P('M-14,-30 q-10,-14 -4,-22 q8,4 8,20Z M8,-32 q2,-16 12,-18 q4,12 -2,20Z')}${ey(6, -4, 7, 'ring', o)}${ey(24, -4, 5.4, 'ring', o)}${dot(36, 4, 6)}${o.open ? light('M0,14 Q16,16 28,12 Q26,26 14,26 Q2,26 0,14Z') : cut('M-2,14 Q14,24 28,13', 3.4)}${light('M8,17 h7 v7 h-7Z')}`,
      garb: () => light('M-24,-38 L22,-26 L21,-20 L-25,-32Z') + dot(-6, -18, 3.6, L) + dot(8, -14, 3.6, L) },
    // 털북숭이: 온몸이 털, 얼굴만 빼꼼
    goblinFur: { hip: 44, sh: 120, r: [48, 52, 42], lw: 13, aw: 14, ft: 1.25, hs: 1.05, hy: -4, hx: 10, arm: [78, -84], back: (s) => fur(s, 7, 26, { lean: -0.9 }) + fur(s, 7, 26, { side: -1, lean: -0.9 }) + P('M-48,-50 L-58,-14 L-40,-28 L-34,-8 L-18,-26 L-6,-4 L8,-26 L22,-6 L32,-26 L48,-10 L48,-50Z'), head: (o) => `${P('M-34,20 L-50,22 L-38,6 L-52,-8 L-34,-12 L-40,-32 L-22,-28 L-18,-50 L-4,-34 L8,-54 L14,-34 L32,-42 L30,-22 L48,-18 L36,-4 L50,12 L34,14 L40,32 L18,28 L8,44 L-6,30 L-22,40Z')}${P('M-8,-14 C4,-24 26,-20 28,-4 C32,12 24,22 8,22 C-10,22 -18,-4 -8,-14Z', `fill="${L}"`)}${o.shut ? P('M-2,-4 q6,5 11,0 M13,-4 q5,5 10,0', `fill="none" stroke="${K}" stroke-width="3"`) : dot(4, -4, 4.2, K) + dot(18, -4, 4.2, K)}${dot(14, 4, 5, K)}${o.open ? oval(12, 14, 7, 5, K) : P('M2,12 q10,7 20,0', `fill="none" stroke="${K}" stroke-width="3"`)}${horn(-6, -36, 24, 6, -10, -12)}${horn(18, -36, 24, 6, 8, 12)}`,
      garb: (s) => cut('M-28,-128 l-6,12 M-8,-104 l-5,13 M-34,-92 l-6,12 M20,-86 l-3,13 M-14,-72 l-6,12 M26,-60 l-2,12 M-36,-58 l-6,11 M4,-50 l-4,12', 3.8) },
    // 대장: 쇠 박힌 큰 방망이, 호피 어깨띠, 덥수룩한 수염, 뿔 셋
    goblinChief: { hip: 74, sh: 184, r: [44, 56, 54], lw: 17, aw: 15, ft: 1.45, hs: 1.4, hy: -4, hx: 8, stick0: 1, prop: batBig, ps: 1, tilt: 14, arm: [104, -166], arm2: [-78, -96], head: (o) => `${horn(-20, -18, 32, 8, -18, -14)}${horn(22, -18, 32, 8, 16, 14)}${blob([[-28, -10], [-16, -28], [14, -28], [28, -12], [30, 10], [16, 28], [-14, 28], [-30, 10]])}${horn(2, -26, 40, 8, 2)}${P('M-30,2 L-40,16 L-30,18 L-38,34 L-22,34 L-20,52 L-4,40 L6,58 L16,40 L32,48 L32,26 L36,12 L22,8 L4,16 L-18,14Z')}${cut('M-20,26 l-4,10 M-4,30 v12 M10,30 l2,12 M24,24 l4,10', 3)}${dot(32, 2, 10)}${cut('M26,10 q8,3 13,-3', 3)}${ey(13, -8, 5.6, 'mean', o)}${cut('M-2,-20 L24,-12', 5)}${o.open ? light('M4,16 Q18,20 28,14 Q28,30 14,30 Q4,28 4,16Z') : teeth('M2,16 Q16,22 28,14 Q26,26 14,26 Q4,24 2,16Z', 3, 2, 28, 15, 26)}`,
      garb: (s) => light('M-50,-196 L-28,-214 L54,-104 L48,-82 L38,-84Z') + P('M-38,-192 l10,-2 l4,10Z M-22,-172 l11,-1 l3,10Z M-4,-148 l11,-1 l3,10Z M14,-124 l11,-1 l3,10Z M32,-100 l10,0 l2,9Z', `fill="${K}"`) + P('M-46,-104 L-58,-52 L-36,-64 L-22,-44 L-4,-62 L14,-42 L28,-62 L42,-46 L58,-56 L50,-104Z', halo) + light('M-52,-104 Q0,-90 54,-104 L53,-94 Q0,-80 -52,-94Z') + dot(2, -92, 10, K).replace('/>', ` stroke="${L}" stroke-width="4"/>`) },
  };
  const GI = {
    // 산적 같은 떡대 거인: 통나무 방망이, 덥수룩한 머리, 털가죽 옷
    giantBrute: { hip: 150, sh: 330, r: [66, 84, 92], lw: 30, aw: 27, ft: 2.3, hs: 1.75, hy: -16, hx: 20, gap: 46, stick0: 1, prop: logClub, ps: 1.25, tilt: 16, arm: [170, -270], arm2: [-130, -170], head: (o) => `${P('M-30,14 L-42,4 L-30,-6 L-40,-22 L-24,-22 L-22,-40 L-8,-30 L2,-44 L10,-30 L26,-36 L26,-14Z')}${blob([[-26, -10], [-8, -26], [18, -24], [28, -10], [30, 14], [18, 32], [-12, 32], [-28, 12]])}${P('M24,-8 q16,0 16,12 q-6,8 -16,4Z')}${P('M-24,8 L-32,30 L-20,30 L-18,48 L-4,40 L6,54 L16,40 L32,42 L32,18 L16,20 L0,16Z', halo4)}${ey(12, -6, 4.2, 'mean', o)}${cut('M-2,-14 H24', 5)}${o.open ? light('M4,16 L30,14 L26,32 L8,32Z') : cut('M4,20 Q18,14 30,18', 3.4)}${light('M10,20 l4,-9 l5,8Z')}`,
      garb: () => P('M-78,-196 L-96,-96 L-66,-120 L-46,-86 L-20,-116 L6,-84 L30,-116 L56,-86 L74,-118 L96,-98 L84,-196Z', halo) + light('M-82,-202 Q0,-180 86,-202 L84,-186 Q0,-164 -82,-186Z') + cut('M-40,-160 l-6,24 M0,-154 v24 M40,-160 l6,24', 5) + cut('M-70,-376 C-30,-330 20,-290 76,-210', 7) + [0.2, 0.4, 0.6, 0.8].map((q) => cut(`M${-70 + 146 * q - 12},${-376 + 160 * q + 12} l22,-18`, 5)).join('') },
    // 바위 거인: 돌덩이를 쌓은 몸, 이끼와 나무 한 그루
    giantStone: { stone: 1 },
    // 먹보 거인: 산만 한 배, 앞치마, 국자, 작은 머리
    giantFeast: { hip: 122, sh: 306, r: [104, 134, 86], bx: 18, lw: 26, aw: 22, ft: 2, hs: 1.6, hy: -14, hx: 18, gap: 60, stick0: 1, prop: ladle, ps: 1.1, tilt: 10, arm: [176, -276], arm2: [-150, -176], head: (o) => `${tube([[-22, 0, 6], [-32, 0, 9]])}${blob([[-20, -14], [-4, -28], [14, -26], [24, -10], [34, 12], [26, 32], [-12, 34], [-30, 16]])}${dot(30, -2, 9)}${cut('M24,6 q8,3 12,-3', 3)}${tube([[2, -28, 4], [6, -42, 3.4], [16, -44, 1.6]])}${ey(10, -8, 4.6, 'dot', o)}${o.open ? P('M-6,12 Q14,16 32,10 Q30,34 12,34 Q-4,32 -6,12Z', `fill="${L}"`) + red('M2,30 Q14,18 24,28 Q14,36 2,30Z') : teeth('M-6,12 Q14,22 32,10 Q30,26 12,26 Q-2,26 -6,12Z', 1, 4, 24, 14, 26)}${cut('M-16,28 Q6,44 28,30', 3)}`,
      garb: () => P('M40,-322 C120,-296 172,-216 150,-136 C138,-92 100,-72 40,-76 C-10,-82 -20,-132 -8,-192 C2,-252 10,-306 40,-322Z', `fill="${L}" stroke="${K}" stroke-width="4"`) + P('M20,-172 q50,20 116,4', `fill="none" stroke="${K}" stroke-width="5"`) + P('M34,-168 h64 v44 q-32,16 -64,0Z', `fill="none" stroke="${K}" stroke-width="5"`) + cut('M36,-322 L-30,-370 M-12,-172 L-112,-190', 7) },
  };
  for (const set of [GB, GI]) for (const [n, t] of Object.entries(set)) if (!t.stone) Q[n] = folk(t, (o) => faces[n](o));
  // 바위 거인
  const rock = (x, y, a, b, r = 0, m = '') => G(x, y, P(`M${-a},${f(b * 0.2)} L${f(-a * 0.72)},${f(-b * 0.8)} L${f(-a * 0.1)},${-b} L${f(a * 0.7)},${f(-b * 0.82)} L${a},${f(-b * 0.05)} L${f(a * 0.74)},${f(b * 0.84)} L${f(-a * 0.3)},${b} L${f(-a * 0.85)},${f(b * 0.76)}Z`, halo) + cut(m || `M${f(-a * 0.4)},${f(-b * 0.5)} l${f(a * 0.3)},${f(b * 0.4)} l${f(-a * 0.1)},${f(b * 0.4)}`, 3), 1, 1, r);
  Q.giantStone = (o = {}) => {
    if (o.big) return faces.giantStone(o);
    const w = o.walk ? (fr() ? 24 : -24) : 0, a1 = o.arm || [146, -204], a2 = o.arm2 === undefined ? [-140, -182] : o.arm2, dn = o.sit ? 110 : 0;
    const arm = ([x, y], s) => rock(s * 104 + (x - s * 104) * 0.42, -322 + (y + 322) * 0.5, 36, 50, -(x - s * 104) * 0.22) + rock(x, y, 44, 40, s * 10, 'M-10,10 v18 M8,10 v18 M24,4 v16');
    const legs = o.sit ? rock(44, -40, 62, 34) + rock(120, -30, 32, 40) + rock(-10, -34, 50, 34) : rock(-46 + w, -34, 48, 34) + rock(-44 + w * 0.6, -92, 34, 36) + rock(52 - w, -34, 50, 34) + rock(48 - w * 0.6, -92, 34, 36);
    return wrap(`${legs}<g transform="translate(0,${dn})">${a2 ? arm(a2, -1) : ''}${rock(0, -154, 78, 46, 4)}${rock(4, -258, 112, 78, -3, 'M-60,-30 l24,26 l-10,26 M30,20 l24,-14 l18,10')}${rock(-86, -318, 42, 34, -10)}${rock(92, -318, 44, 34, 12)}<g transform="translate(18,-366) rotate(${o.hd || 0})">${rock(0, 0, 60, 48, 0, 'M-40,-20 l16,6')}${o.shut ? cut('M0,-8 h16 M28,-8 h14', 5) : light('M-4,-16 L20,-10 L18,2 L-2,0Z M30,-10 L48,-14 L46,0 L32,2Z') + dot(12, -5, 3.6, K) + dot(41, -6, 3.6, K)}${o.open ? light('M2,14 L46,12 L40,34 L10,36Z') : cut('M2,22 L14,18 L26,24 L44,18', 4.5)}${G(-30, -40, P('M-4,4 C-6,-20 2,-30 -2,-50 L6,-50 C8,-30 4,-18 6,4Z') + puff(0, -60, 22, 16, 8, 9), 1, 1, -12)}</g>${arm(a1, 1)}</div>`.replace('</div>', '</g>'), o);
  };

  /* ---------- 용 셋·이무기·하얀 그림자 ---------- */
  const clawFoot = (x, y, r, s = 1) => G(x, y, tube([[-26, -34, 11], [-8, -22, 8], [0, 0, 6]]) + P('M-6,-4 L18,-12 L8,0 L24,2 L8,8 L18,16 L-2,8Z'), s, 1, r);
  const wavy = (d, w) => P(d, `fill="none" stroke="${INK}" stroke-width="${w}"`);
  Q.dragonRise = (o = {}) => { // 하늘로 솟는 늙은 용[몸]: 큰 사슴뿔, 긴 수염
    if (o.big) return faces.dragonRise(o);
    const b = [[-96, 236, 3], [-44, 228, 9], [22, 206, 17], [66, 156, 24], [40, 100, 28], [-28, 62, 31], [-66, 6, 33], [-34, -48, 33], [34, -82, 30], [58, -134, 25], [30, -176, 21]];
    return wrap(`${P('M-90,236 L-136,214 L-122,236 L-150,246 L-120,250 L-126,272 L-86,246Z')}${clawFoot(-78, 60, 150)}${clawFoot(84, -52, 20)}${fur(b, 22, 17, { side: -1, lean: -0.5, from: 0.08, to: 0.95 })}${tube(b)}${bands(b, Array.from({ length: 26 }, (_, i) => 0.1 + i * 0.032), { line: 3.4, d: 0.72, side: 1, c: 6 })}${clawFoot(92, 118, 60)}${clawFoot(-78, -70, -160)}
<g transform="translate(24,-196) rotate(${(o.hd || 0) - 14}) scale(1.35)">${tube([[-8, -14, 5], [-24, -40, 5.4], [-50, -56, 4.4], [-60, -80, 2]])}${tube([[-28, -44, 4.4], [-32, -70, 2]])}${tube([[4, -16, 5], [2, -46, 5.4], [-12, -72, 4], [-8, -92, 2]])}${tube([[0, -54, 4], [16, -74, 2]])}${P('M-10,-16 L-44,-22 L-28,-6 L-58,2 L-32,10 L-50,30 L-24,26 L-28,48 L-4,24Z')}${tube([[-4, 0, 20], [16, -1, 15], [38, 3, 10], [56, -3, 10]])}${o.open === false ? tube([[2, 14, 10], [42, 17, 6]]) + cut('M62,9 C44,14 28,13 14,9', 3) : `<g transform="rotate(20,4,12)">${tube([[2, 14, 10], [24, 18, 7], [44, 16, 5]])}${P('M8,20 L10,50 L18,32 L26,54 L30,30 L42,40 L40,18Z')}</g>${light('M26,12 l4,11 l5,-10Z M44,11 l4,11 l5,-10Z')}`}${dot(60, -10, 6.5)}${light('M4,-16 C14,-28 28,-24 32,-12 C24,-17 14,-15 8,-9Z')}${ey(17, -4, 5, 'mean', o)}${wavy('M56,2 C86,8 84,40 112,30 C126,26 130,40 124,50 M50,8 C70,30 62,56 84,70', 4)}</g>`, o) + (o.pearl ? dot(118, -150, 20, RED) + dot(112, -156, 5, L) : '');
  };
  Q.dragonPot = (o = {}) => { // 배불뚝이 서양 용: 앉아 있음, 작은 날개, 배 비늘. lie 는 몸을 말고 잠
    if (o.big) return faces.dragonPot(o);
    const head = (x, y, r) => `<g transform="translate(${x},${y}) rotate(${(o.hd || 0) + r}) scale(1.5)">${horn(-10, -16, 34, 7, -22, -20)}${horn(4, -18, 30, 6, -12, -10)}${P('M-18,-6 L-40,-10 L-26,4 L-40,16 L-14,16Z')}${tube([[-6, 0, 20], [14, 4, 18], [36, 6, 16], [46, 6, 14]])}${mouthy(o, tube([[0, 16, 13], [28, 22, 10], [42, 22, 8]]), 'M58,16 C44,24 28,22 14,16', { hinge: [4, 14], gape: 20, w: 3.4, teeth: 'M28,18 l4,8 l5,-8Z M42,17 l4,8 l5,-8Z' })}${dot(50, -6, 6.5)}${dot(51, -6, 2.6, L)}${ey(14, -7, 6, o.shut ? 'dot' : 'sleepy', o)}${cut('M4,-18 q10,-5 18,2', 3)}${o.fire ? A(P('M64,14 C90,-6 100,10 124,-10 C122,8 140,8 148,24 C130,24 126,40 108,34 C92,42 78,34 64,24Z', `fill="${RED}"`), { o: [64, 18], r: [-4, 6] }) : ''}</g>`;
    if (o.lie) return wrap(`${tube([[-20, -52, 52], [60, -56, 54], [130, -40, 38]])}${tube([[-64, -58, 40], [-126, -46, 24], [-152, -22, 16], [-104, -13, 12], [-10, -13, 11], [76, -12, 6]], halo4)}${P('M72,-24 L104,-12 L72,0Z', halo4)}${P('M-60,-92 l10,-24 l12,20 l12,-26 l14,22 l12,-26 l14,24 l14,-22 l10,24 l14,-18 l6,24Z')}${G(30, -100, P('M0,0 C-10,-34 -40,-50 -70,-50 C-60,-34 -66,-24 -52,-14 C-44,-20 -36,-10 -30,2Z', halo))}${head(138, -52, 10).replace('rotate(', 'rotate(')}`, { ...o, white: o.white });
    const bd = [[-6, -76, 78], [2, -150, 72], [16, -226, 40], [34, -276, 27]];
    return wrap(`${tube([[-50, -40, 40], [-120, -22, 24], [-176, -34, 14], [-190, -76, 9]])}${P('M-190,-70 L-216,-92 L-190,-118 L-166,-92Z')}${G(-34, -214, A(P('M0,0 C-20,-50 -60,-78 -104,-80 C-92,-60 -104,-48 -100,-32 C-84,-38 -74,-24 -72,-8 C-56,-16 -44,-2 -40,14Z', halo) + cut('M-8,-10 L-88,-68 M-12,-4 L-86,-34 M-18,4 L-64,-8', 3), { r: [-8, 12] }))}${fur(bd, 8, 26, { lean: -0.7, from: 0.05 })}${tube(bd)}
${P('M40,-250 C70,-220 92,-150 70,-70 C60,-30 20,-20 0,-40 C-10,-100 0,-200 40,-250Z', `fill="${L}"`)}${P('M34,-226 Q56,-222 66,-206 M20,-196 Q50,-186 76,-172 M10,-162 Q44,-150 80,-134 M4,-124 Q40,-110 78,-96 M4,-84 Q36,-68 70,-60', `fill="none" stroke="${K}" stroke-width="5"`)}
${tube([[-10, -60, 40], [40, -30, 26], [70, -14, 14]])}${claw(76, 0, 1.6)}${cut('M-46,-84 C-6,-96 34,-70 42,-36', 5)}${tube([[-40, -40, 20], [-10, -16, 14]])}${claw(0, 0, 1.4)}
${o.arm2 === null ? '' : tube([[10, -196, 14], [...(o.arm2 || [96, -176]), 9]], halo) + clawFoot(...(o.arm2 || [98, -176]), 30, 0.7)}${tube([[0, -186, 16], [(o.arm || [92, -140])[0] / 2, (-186 + (o.arm || [92, -140])[1]) / 2 + 14, 13], [...(o.arm || [92, -140]), 10]], halo)}${clawFoot((o.arm || [92, -140])[0] + 6, (o.arm || [92, -140])[1], 30, 0.8)}${head(48, -306, 0)}`, o);
  };
  Q.dragonBaby = (o = {}) => { // 새끼 용: 큰 머리, 돋다 만 날개. egg 알껍데기, fly 떠 있음
    if (o.big) return faces.dragonBaby(o);
    const lift = o.fly ? (fr() ? -26 : -16) : 0;
    return wrap(`<g transform="translate(0,${lift})">${o.egg ? '' : tube([[-10, -26, 18], [-44, -14, 11], [-66, -28, 6], [-64, -48, 3]]) + P('M-64,-42 L-80,-58 L-62,-68 L-48,-54Z')}${G(-18, -72, A(P('M4,4 C-8,-28 -34,-36 -54,-30 C-44,-22 -48,-12 -40,-6 C-30,-10 -22,0 -14,10Z', halo4), { r: [-14, 18] }))}${tube([[0, -34, 30], [2, -72, 22]])}${oval(12, -44, 16, 24, L)}${P('M0,-52 h25 M-1,-40 h28 M4,-28 h20', `stroke="${K}" stroke-width="3" fill="none"`)}${tube([[-12, -14, 12], [-10, -7, 7]])}${claw(-10, 0, 0.8)}${tube([[14, -14, 12], [16, -7, 7]])}${claw(18, 0, 0.8)}${o.arm === null ? '' : tube([[10, -68, 7], [...(o.arm || [44, -58]), 5]], halo4) + dot(...(o.arm || [44, -58]), 6.5)}
<g transform="translate(6,-112) rotate(${o.hd || 0}) scale(1.25)">${tube([[-12, -20, 5], [-20, -36, 3]])}${tube([[6, -22, 5], [4, -40, 3]])}${P('M-20,-10 L-38,-20 L-30,-2 L-42,10 L-20,12Z')}${tube([[-4, 0, 23], [12, 5, 18], [26, 9, 13]])}${mouthy(o, tube([[0, 14, 14], [20, 20, 8]]), 'M36,16 C28,24 18,22 12,17', { w: 3.2, teeth: 'M22,18 l3,7 l4,-7Z' })}${dot(34, 1, 4.6)}${ey(9, -4, 6.6, 'ring', o)}${o.fire ? red('M42,14 C56,2 62,12 78,4 C76,18 64,28 44,22Z') : ''}</g></g>${o.egg ? P('M-46,-46 L-32,-32 L-18,-48 L-4,-32 L12,-48 L26,-32 L42,-46 C52,-20 32,2 -2,2 C-36,2 -56,-20 -46,-46Z', `fill="${L}" stroke="${K}" stroke-width="5"`) + dot(-22, -16, 5, K) + dot(16, -12, 5, K) : ''}`, o);
  };
  Q.imugi = (o = {}) => { // 이무기: 뿔 없는 큰 구렁이. 똬리 틀고 고개 듦 · crawl 기어감 · up 꼿꼿이 솟음
    if (o.big) return faces.imugi(o);
    const c = o.crawl, b = c ? [[-270, -8, 4], [-206, -20, 14], [-140, -52, 23], [-70, -30, 28], [0, -66, 32], [80, -34, 32], [146, -66, 28], [190, -110, 24]]
      : o.up ? [[-150, -10, 5], [-90, -24, 20], [0, -34, 32], [44, -84, 34], [0, -150, 33], [-24, -230, 31], [10, -310, 27], [40, -350, 24]] : [[-20, -118, 24], [-34, -160, 26], [-14, -210, 26], [26, -240, 24]];
    const dia = (s, n, a = 0.12, z = 0.95) => Array.from({ length: n }, (_, i) => { const { p: [x, y, r], T: [u, v] } = along(s, a + ((z - a) * i) / (n - 1)); return G(x + v * r * 0.35, y - u * r * 0.35, P('M0,-8 L11,0 L0,8 L-11,0Z', `fill="${L}"`), r / 28, 1, Math.atan2(v, u) * 57.3); }).join('');
    const coil = c || o.up ? '' : tube([[-128, -26, 26], [0, -34, 34], [128, -26, 26]]) + tube([[128, -26, 14], [176, -10, 8], [206, -18, 3]]) + tube([[-104, -74, 24], [0, -80, 30], [102, -74, 24]], halo) + tube([[-74, -116, 20], [-10, -120, 26], [66, -114, 20]], halo) + [-90, -45, 0, 45, 90].map((x) => G(x, -34, light('M0,-9 L13,0 L0,9 L-13,0Z'))).join('') + [-66, -22, 22, 66].map((x) => G(x, -80, light('M0,-8 L12,0 L0,8 L-12,0Z'))).join('') + [36].map((x) => G(x, -118, light('M0,-7 L11,0 L0,7 L-11,0Z'))).join('');
    const [hx, hy] = b.at(-1);
    return wrap(`${coil}${tube(b)}${c || o.up ? '' : cut('M-46,-124 Q-20,-112 8,-126', 3.4)}${dia(b, c ? 9 : o.up ? 9 : 4)}<g transform="translate(${hx + 10},${hy - 10}) rotate(${(o.hd || 0) + (o.open ? -8 : 0)}) scale(1.5)">${P('M-20,0 L-34,-12 L-20,-12 L-28,-28 L-8,-20Z')}${tube([[-6, 0, 20], [14, 0, 17], [36, 6, 12], [44, 7, 11]])}${mouthy(o, tube([[0, 12, 12], [24, 18, 8], [38, 18, 6]]), 'M54,14 C40,20 26,18 12,13', { hinge: [2, 12], gape: 26, w: 3.2, teeth: 'M30,16 l3,10 l5,-10Z M42,15 l3,9 l4,-9Z' })}${dot(48, -1, 5)}${ey(16, -5, 5.4, 'mean', o)}${wavy('M50,8 q20,0 22,18 M46,12 q14,6 12,22', 3.4)}${o.open ? '' : P('M54,14 L76,14 L86,8 M76,14 L86,20', `fill="none" stroke="${RED}" stroke-width="3.4"`)}</g>`, o);
  };
  // 하얀 그림자: 얼굴 없는 흐릿한 모습(무섭지 않게). kind 'mist' 안개 · 'sleeve' 긴 소매 · 'small' 아이만 한 것 · 'lamp' 등불을 듦
  Q.shade = ({ kind = 'mist', op = 0.92, face = true, arm = [70, -170] } = {}) => {
    const s = kind === 'small' ? 0.55 : 1, body = kind === 'sleeve' || kind === 'lamp'
      ? 'M0,-262 C26,-262 38,-240 34,-214 C32,-200 42,-192 48,-176 C58,-120 56,-70 70,-24 C56,-36 50,-14 38,-10 C30,-28 18,-6 8,-4 C-2,-26 -14,-4 -26,-8 C-34,-28 -46,-14 -62,-22 C-46,-70 -56,-120 -46,-176 C-42,-192 -32,-200 -34,-214 C-38,-240 -26,-262 0,-262Z'
      : 'M4,-230 C44,-232 58,-190 54,-150 C50,-104 66,-70 40,-40 C20,-18 -20,-22 -50,-6 C-74,4 -110,-6 -122,-26 C-92,-22 -76,-40 -66,-66 C-54,-98 -54,-120 -52,-150 C-50,-196 -36,-228 4,-230Z';
    const sl = kind === 'sleeve' || kind === 'lamp' ? `M20,-190 C44,-196 ${arm[0] - 10},${arm[1] - 26} ${arm[0]},${arm[1] - 12} L${arm[0] + 8},${arm[1] + 60} C${arm[0] - 20},${arm[1] + 40} 40,-130 22,-150Z` : '';
    const eyes = face ? (kind === 'sleeve' || kind === 'lamp' ? [[4, -226], [22, -226]] : [[14, -186], [36, -186]]).map(([x, y]) => oval(x, y, 4.5, 7, K)).join('') : '';
    const g = (x) => A(P(body, x) + (sl ? P(sl, x) : ''), { t: [[-5, 0], [6, -8]] });
    return `<g transform="scale(${s})" opacity="${op}">${g(`fill="none" stroke="${K}" stroke-width="16" opacity=".28"`)}${g(`fill="${L}" stroke="${K}" stroke-width="3.5" stroke-opacity=".5"`)}${A(eyes, { t: [[-5, 0], [6, -8]] })}${kind === 'lamp' ? G(arm[0], arm[1], `<g fill="${K}">${tube([[0, -10, 2.5], [0, 14, 2.5]])}${P('M-16,14 h32 l-4,38 h-24Z')}<rect x="-9" y="20" width="18" height="24" fill="${RED}"/></g>`) : ''}</g>`;
  };

  /* ---------- 앞에서 본 큰 얼굴(big): 얼굴 가운데가 원점, 크기 약 460×480 ---------- */
  // 옵션: mood happy 웃는 눈 · mad 노려봄 · sad · wow 놀람 · open 입 벌림 · shut 눈 감음 · look [x, y] 눈동자 쏠림(-1~1) · acc 안경·안대·갓·삿갓·관·꽃·연잎·머릿수건
  const face = (t) => (o = {}) => {
    const lk = o.look || t.look || [0, 0], mood = o.shut ? 'shut' : ({ happy: 'arc', mad: 'mean', sad: 'sad', wow: 'ring' })[o.mood] || t.eye[3], ink = t.muz && !o.white ? K : L;
    const eyeOne = (s) => {
      const [ex, ey1, r0, kind] = t.eye, r = r0 * (o.mood === 'wow' ? 1.25 : 1), m = s < 0 && t.eyeL && !o.mood && !o.shut ? t.eyeL : mood, dark = t.eyeInk;
      const A1 = dark ? K : L, B1 = dark ? L : K, at2 = (d, x = '') => `<g transform="translate(${s * ex},${ey1}) scale(${s * r},${r})">${P(d, `fill="${A1}" ${x}`)}</g>`, pup = (q, dy = 0) => dot(s * ex + lk[0] * r * 0.4 + (t.cross ? -s * r * 0.35 : 0), ey1 + lk[1] * r * 0.4 + dy * r, r * q, B1);
      if (m === 'shut') return P(`M${s * ex - r},${ey1} q${r},${r * 0.9} ${r * 2},0`, `fill="none" stroke="${A1}" stroke-width="${r * 0.3}"`);
      if (m === 'arc') return P(`M${s * ex - r},${ey1 + r * 0.4} q${r},${-r * 1.6} ${r * 2},0`, `fill="none" stroke="${A1}" stroke-width="${r * 0.32}"`);
      if (m === 'mean') return at2('M-1.2,.35 Q-.2,-.35 1.25,-.75 Q1.1,.75 0,.8 Q-.9,.8 -1.2,.35Z') + pup(0.42, 0.1);
      if (m === 'sad') return at2('M-1.2,-.55 Q0,-.6 1.25,.35 Q.9,.95 -.1,.9 Q-1.1,.6 -1.2,-.55Z') + pup(0.42, 0.2);
      if (m === 'sleepy') return at2('M-1.15,-.05 H1.15 Q1,1 0,1 Q-1,1 -1.15,-.05Z') + pup(0.42, 0.42);
      if (m === 'sly') return at2('M-1.35,.4 Q-.2,-.75 1.4,-.55 Q.6,.5 -1.35,.4Z') + pup(0.34, -0.05);
      if (m === 'dot') return dot(s * ex, ey1, r * 0.55, A1);
      return dot(s * ex, ey1, r, A1) + pup(0.56) + dot(s * ex + lk[0] * r * 0.4 - r * 0.2 + (t.cross ? -s * r * 0.35 : 0), ey1 + lk[1] * r * 0.4 - r * 0.22, r * 0.16, A1);
    };
    const both = (s) => (s ? s + mirror(s) : ''), [ny, nw, nk] = t.nose || [0, 0], [my, mw, mk] = t.mouth, st = (d, w = 9) => P(d, `fill="none" stroke="${ink}" stroke-width="${w}"`);
    const tooth = (x, y, w, h) => P(`M${x - w / 2},${y} L${x},${y + h} L${x + w / 2},${y}Z`, `fill="${o.white ? K : L}" stroke="${o.white ? L : K}" stroke-width="4"`), ow = Math.max(mw, 44);
    const mouth = o.open
      ? t.beak ? '' : sym([[0, my - 6], [ow * 0.7, my - 14], [ow, my + 4], [ow * 0.72, my + 62], [0, my + 84]], `fill="${K}" stroke="${ink}" stroke-width="8"`) + oval(0, my + 62, ow * 0.42, 20, RED) + (mk === 'none' ? '' : [-1, 1].map((s) => tooth(s * mw * 0.45, my - 2, 26, 32)).join(''))
      : ({
        w: () => st(`M0,${ny + 14} V${my} M${-mw},${my - 14} Q${-mw * 0.6},${my + 30} 0,${my} Q${mw * 0.6},${my + 30} ${mw},${my - 14}`),
        fang: () => st(`M0,${ny + 14} V${my} M${-mw},${my - 6} Q${-mw * 0.5},${my + 18} 0,${my} Q${mw * 0.5},${my + 18} ${mw},${my - 6}`) + tooth(-mw * 0.52, my + 6, 24, 34) + tooth(mw * 0.52, my + 6, 24, 34),
        one: () => st(`M0,${ny + 14} V${my} M${-mw},${my + 14} Q0,${my - 18} ${mw},${my + 14}`) + tooth(mw * 0.35, my + 4, 26, 32),
        buck: () => st(`M0,${ny + 12} V${my} M${-mw},${my - 14} Q${-mw * 0.6},${my + 22} 0,${my} Q${mw * 0.6},${my + 22} ${mw},${my - 14}`) + P(`M-20,${my + 2} H20 V${my + 48} H-20Z M0,${my + 2} V${my + 48}`, `fill="${L}" stroke="${K}" stroke-width="5"`),
        flat: () => st(`M${-mw},${my + 8} Q0,${my - 10} ${mw},${my + 8}`),
        smile: () => st(`M${-mw},${my - 16} Q0,${my + 44} ${mw},${my - 16}`),
        grin: () => P(`M${-mw},${my - 14} Q0,${my + 26} ${mw},${my - 14} Q${mw * 0.8},${my + 58} 0,${my + 62} Q${-mw * 0.8},${my + 58} ${-mw},${my - 14}Z`, `fill="${L}" ${t.muz ? `stroke="${K}" stroke-width="7"` : ''}`) + P([-0.6, -0.3, 0, 0.3, 0.6].map((q) => `M${f(q * mw)},${f(my + 10 - Math.abs(q) * 16)} V${f(my + 58 - Math.abs(q) * 14)}`).join(' '), `fill="none" stroke="${K}" stroke-width="5"`),
        side: () => st(`M${-mw * 0.6},${my + 6} Q${mw * 0.3},${my + 26} ${mw},${my - 20}`),
        none: () => '',
      })[mk || 'w']();
    const nose = nw ? ({
      tri: () => P(`M${-nw},${ny - nw * 0.5} Q0,${ny - nw * 0.95} ${nw},${ny - nw * 0.5} Q${nw * 0.5},${ny + nw * 0.6} 0,${ny + nw * 0.7} Q${-nw * 0.5},${ny + nw * 0.6} ${-nw},${ny - nw * 0.5}Z`, `fill="${ink}"`),
      big: () => oval(0, ny, nw, nw * 0.72, ink) + oval(-nw * 0.3, ny - nw * 0.28, nw * 0.2, nw * 0.12, t.muz ? L : K),
      holes: () => oval(-nw, ny, nw * 0.32, nw * 0.42, ink) + oval(nw, ny, nw * 0.32, nw * 0.42, ink),
      ball: () => `<circle cx="0" cy="${ny}" r="${nw}" fill="${K}" stroke="${L}" stroke-width="8"/>` + oval(-nw * 0.35, ny - nw * 0.35, nw * 0.2, nw * 0.14, L),
    })[nk || 'tri']() : '';
    const wh = t.wh ? both([-1, 0, 1].map((i) => { const [x0, x1, x2, y, dr] = t.wh, a = i * 18; return cut(`M${x0},${y + a * 0.6} L${x1},${f(y + a + dr * ((x1 - x0) / (x2 - x0)))}`, 6) + P(`M${x1},${f(y + a + dr * ((x1 - x0) / (x2 - x0)))} Q${(x1 + x2) / 2},${y + a * 1.2 + dr * 0.6} ${x2},${y + a * 1.5 + dr}`, `fill="none" stroke="${K}" stroke-width="6"`); }).join('')) : '';
    const er = [t.eye[0], t.eye[1], t.eye[2]], top = -(t.top || 150);
    const acc = accs(o).map((q) => (q === 'specs' ? P(`M${er[0] - er[2] * 1.5},${er[1]} a${er[2] * 1.5},${er[2] * 1.5} 0 1 0 ${er[2] * 3},0 a${er[2] * 1.5},${er[2] * 1.5} 0 1 0 ${-er[2] * 3},0 M${-er[0] - er[2] * 1.5},${er[1]} a${er[2] * 1.5},${er[2] * 1.5} 0 1 0 ${er[2] * 3},0 a${er[2] * 1.5},${er[2] * 1.5} 0 1 0 ${-er[2] * 3},0 M${-er[0] + er[2] * 1.5},${er[1]} H${er[0] - er[2] * 1.5}`, `fill="none" stroke="${L}" stroke-width="9"`) : q === 'patch' ? cut(`M${er[0] + er[2] * 2},${er[1] - er[2] * 2} L-180,${er[1] + 70}`, 9) + dot(er[0], er[1], er[2] * 1.5, K).replace('/>', ` stroke="${L}" stroke-width="8"/>`) : G(0, 0, headAcc(q, [0, top + 14, 150], [0, 0, 1])))).join('');
    return wrap(`${t.back || ''}${both(t.ear)}${t.earL ? mirror(t.earL) : ''}${t.earR || ''}${sym(t.head)}${both(t.mark)}${t.mid || ''}${t.muz && !o.white ? sym(t.muz, `fill="${L}"`) : ''}${t.over || ''}${eyeOne(1)}${t.single ? '' : eyeOne(-1)}${wh}${mouth}${nose}${both(t.sideF)}${t.beak ? (o.open ? P('M-52,70 Q0,44 52,70 L0,236Z', `stroke="${L}" stroke-width="9"`) + red('M-30,84 Q0,70 30,84 L0,190Z') + `<g transform="translate(0,-20) scale(1.1,.62)">${t.beak}</g>` : t.beak) : ''}${t.front || ''}${acc}`, o);
  };
  const HT = [[0, -150], [96, -144], [172, -84], [192, 6], [164, 98], [94, 166], [0, 188]]; // 넓적한 고양잇과 머리
  const stretch = (p, a, b) => p.map(([x, y]) => [f(x * a), f(y * b)]);
  const zig = (n, r0, r1, a0, a1, cx = 0, cy = 0, sy = 1) => P(Array.from({ length: n }, (_, i) => { const w = (a1 - a0) / n, a = a0 + w * (i + 0.5), q = (t, m) => `${f(cx + Math.cos(t * 0.01745) * m)},${f(cy + Math.sin(t * 0.01745) * m * sy)}`; return `M${q(a - w * 0.62, r0)} L${q(a, i % 2 ? r1 : r1 * 0.92)} L${q(a + w * 0.62, r0)}Z`; }).join(' '));
  const roundEar = (x, y, r) => dot(x, y, r) + dot(x + 2, y + 2, r * 0.5, L);
  const TM = { // 이마·볼 줄무늬(오른쪽만)
    bold: light('M26,-152 L18,-88 L50,-146Z M72,-146 L42,-92 L98,-134Z M194,-30 L122,-22 L196,0Z M194,32 L126,28 L186,62Z M176,86 L118,72 L156,112Z'),
    thin: cut('M28,-146 L20,-100 M66,-142 L46,-104 M100,-128 L74,-98 M186,-28 L134,-20 M190,6 L136,8 M184,40 L134,36 M170,72 L128,62', 9),
    few: light('M50,-150 L36,-104 L76,-142Z M192,-6 L132,2 L188,26Z'),
    swirl: cut('M40,-146 q22,20 4,44 M184,-20 q-30,-4 -46,14 M182,40 q-26,-10 -44,6', 11),
  };
  const mark3 = light('M-13,-152 L0,-84 L13,-152Z') + cut('M-34,-74 Q0,-60 34,-74', 10);
  const faces = {
    tigerBrave: face({ back: zig(17, 150, 238, -20, 200, 0, 30, 0.96), ear: roundEar(134, -136, 48), head: stretch(HT, 1.04, 1), mark: TM.bold, mid: mark3, muz: [[0, 26], [58, 22], [98, 60], [92, 118], [48, 148], [0, 152]], eye: [76, -26, 34, 'mean'], nose: [40, 34], mouth: [92, 74, 'fang'], wh: [104, 186, 262, 78, 6], sideF: cut('M40,-64 L118,-84', 13) + dot(56, 82, 5, K) + dot(74, 66, 5, K) }),
    tigerOld: face({ back: zig(9, 140, 222, 25, 155, 0, 30), ear: P('M92,-110 L104,-196 L126,-166 L150,-188 L176,-90Z') + light('M122,-124 L132,-152 L154,-108Z'), head: [[0, -138], [90, -134], [154, -84], [168, 0], [142, 90], [82, 158], [0, 176]], mark: TM.thin, mid: cut('M0,-140 V-96', 9), muz: [[0, 34], [52, 30], [86, 62], [80, 108], [40, 130], [0, 134]], eye: [70, -16, 28, 'sleepy'], nose: [46, 28], mouth: [92, 58, 'one'], top: 140,
      sideF: light('M30,-46 C54,-96 116,-96 146,-34 C150,0 160,20 166,36 C142,20 128,-12 112,-28 C88,-48 56,-46 38,-30Z') + cut('M52,34 Q74,46 100,28', 6) + P('M60,92 C96,110 116,160 108,226 M70,84 C120,100 152,140 158,200 M50,102 C70,140 74,180 62,230', `fill="none" stroke="${K}" stroke-width="9"`) + cut('M62,94 C90,110 104,134 108,158 M72,86 C100,96 124,112 138,132', 6), front: P('M-26,132 L-34,216 L-12,190 L0,240 L12,190 L34,216 L26,132Z', halo) }),
    tigerFat: face({ ear: roundEar(108, -142, 32), head: [[0, -146], [96, -140], [176, -76], [226, 34], [214, 120], [120, 176], [0, 186]], mark: light('M34,-148 L28,-104 L58,-144Z M82,-142 L62,-104 L108,-130Z M224,20 L158,22 L228,50Z M228,72 L164,64 L218,104Z'), mid: light('M-10,-148 L0,-98 L10,-148Z'), muz: [[0, 20], [60, 14], [116, 52], [112, 112], [58, 146], [0, 148]], eye: [78, -28, 27, 'arc'], nose: [34, 30], mouth: [82, 84, 'smile'], wh: [122, 212, 268, 70, 0], sideF: oval(148, 34, 24, 15, RED) + dot(62, 72, 5, K) + dot(82, 58, 5, K), front: cut('M-88,160 Q0,214 88,160', 8) }),
    tigerThin: face({ ear: roundEar(98, -190, 40), head: [[0, -206], [70, -198], [118, -130], [122, -20], [96, 90], [62, 178], [0, 206]], mark: cut('M20,-198 L14,-152 M48,-194 L34,-150 M74,-180 L54,-144 M122,-70 L82,-60 M122,-36 L84,-30 M120,0 L82,2 M112,34 L78,32 M102,66 L74,60', 9), muz: [[0, 60], [42, 56], [68, 96], [58, 150], [30, 178], [0, 182]], eye: [56, -66, 33, 'ring'], nose: [76, 26], mouth: [128, 46, 'flat'], wh: [70, 96, 220, 110, 50], top: 200, sideF: cut('M34,-112 L80,-122', 9) }),
    tigerSilly: face({ ear: P('M112,-132 C160,-196 236,-176 226,-112 C222,-74 196,-70 178,-92 C168,-104 150,-104 140,-88Z') + cut('M150,-134 Q190,-150 200,-116', 9), head: stretch(HT, 1.02, 1.02), mark: TM.few, mid: cut('M-14,-150 q22,18 4,40 q-14,18 8,30', 11), muz: [[0, 34], [66, 30], [112, 70], [100, 124], [52, 152], [0, 156]], eye: [70, -34, 47, 'ring'], cross: 1, nose: [44, 38, 'big'], mouth: [100, 78, 'smile'], front: P('M8,122 C40,120 56,124 60,122 C74,160 70,206 42,210 C14,210 6,166 8,122Z', `fill="${RED}"`) + P('M36,132 L40,178', `fill="none" stroke="${K}" stroke-width="5"`) }),
    tigerCub: face({ ear: roundEar(140, -128, 66), head: stretch(HT, 0.98, 0.92), mark: light('M24,-140 L20,-104 L44,-136Z M178,6 L136,10 L176,30Z'), mid: light('M-10,-140 L0,-104 L10,-140Z'), muz: [[0, 48], [44, 44], [74, 72], [66, 112], [34, 130], [0, 132]], eye: [74, 6, 42, 'ring'], nose: [58, 22], mouth: [92, 44, 'w'], top: 136, sideF: oval(132, 62, 20, 12, RED) }),
    rabbitLop: face({ sideF: tube([[66, -128, 24], [148, -140, 48], [196, -20, 54], [190, 110, 46], [180, 170, 20]], `stroke="${L}" stroke-width="10" paint-order="stroke"`) + cut('M168,-60 Q180,30 172,110', 11) + oval(94, 66, 18, 11, RED), head: [[0, -146], [90, -138], [146, -70], [160, 30], [136, 120], [74, 168], [0, 180]], muz: [[0, 44], [40, 36], [74, 66], [66, 114], [30, 136], [0, 138]], eye: [66, -20, 36, 'ring'], nose: [48, 20], mouth: [84, 42, 'w'], top: 140 }),
    rabbitHare: face({ ear: tube([[34, -110, 18], [62, -200, 30], [78, -286, 12]]) + cut('M50,-150 L70,-246', 10), head: [[0, -128], [64, -120], [98, -50], [92, 50], [64, 136], [34, 186], [0, 198]], muz: [[0, 78], [32, 72], [54, 104], [46, 148], [22, 170], [0, 172]], eye: [66, -34, 24, 'mean'], nose: [86, 18], mouth: [124, 32, 'w'], wh: [50, 82, 200, 120, -10], top: 118 }),
    rabbitTrick: face({ earR: tube([[46, -120, 20], [92, -220, 34], [112, -300, 12]]) + cut('M72,-160 L100,-256', 11), earL: tube([[46, -116, 20], [96, -210, 32], [168, -226, 30], [212, -160, 14]]) + cut('M92,-190 Q130,-216 172,-206', 9), head: [[0, -140], [86, -130], [128, -60], [134, 30], [108, 120], [60, 166], [0, 176]], muz: [[0, 36], [46, 30], [78, 62], [70, 108], [34, 128], [0, 130]], eye: [60, -30, 32, 'sly'], look: [0.6, 0], nose: [42, 20], mouth: [76, 48, 'buck'], wh: [84, 118, 214, 72, 0], top: 132, sideF: cut('M36,-78 L88,-90', 9) }),
    foxSly: face({ ear: P('M44,-112 L132,-252 L172,-40Z') + light('M92,-128 L128,-206 L146,-92Z'), head: [[0, -118], [80, -122], [158, -56], [176, 6], [112, 66], [48, 166], [0, 206]], mark: light('M178,-4 C140,10 100,50 70,104 C62,128 40,160 20,180 C40,110 40,60 84,34 C118,14 150,4 178,-4Z'), eye: [82, -30, 38, 'sly'], look: [0.7, 0], nose: [190, 26, 'big'], mouth: [150, 34, 'none'], front: dot(0, 196, 24, K).replace('/>', ` stroke="${L}" stroke-width="8"/>`), top: 112, sideF: cut('M40,-76 L126,-104', 9) }),
    foxOld: face({ ear: P('M50,-96 L96,-186 L112,-158 L136,-190 L160,-30Z') + light('M96,-100 L112,-138 L134,-72Z'), head: [[0, -112], [80, -112], [150, -50], [160, 14], [106, 80], [50, 150], [0, 176]], mark: cut('M154,24 L108,34 M140,52 L98,56', 8), eye: [74, -20, 28, 'sleepy'], nose: [150, 24, 'big'], mouth: [130, 40, 'none'], top: 104, front: P('M-60,120 L-76,196 L-44,184 L-28,246 L0,200 L28,246 L44,184 L76,196 L60,120 L0,176Z', halo) + dot(0, 158, 22, K).replace('/>', ` stroke="${L}" stroke-width="7"/>`) + cut('M-34,190 v24 M34,190 v24', 6), sideF: light('M30,-44 C54,-88 108,-86 134,-34 C108,-54 62,-54 38,-28Z') }),
    foxPlump: face({ ear: blob([[48, -84], [120, -216], [196, -264], [214, -150], [166, -44]]) + light('M106,-108 L174,-214 L176,-104 L150,-68Z'), head: [[0, -112], [84, -110], [154, -44], [164, 34], [118, 108], [54, 150], [0, 164]], mark: light('M166,24 C120,24 88,58 68,98 C56,122 40,136 22,146 C70,146 112,126 134,92 C152,64 160,46 166,24Z'), eye: [72, 4, 40, 'ring'], nose: [92, 20, 'big'], mouth: [120, 30, 'w'], muz: [[0, 66], [30, 66], [46, 96], [34, 134], [0, 148]], top: 104 }),
    wolfGaunt: face({ ear: P('M40,-120 L96,-250 L148,-60Z'), back: zig(5, 110, 196, 20, 75, 0, 20) + mirror(zig(5, 110, 196, 20, 75, 0, 20)), head: [[0, -128], [72, -122], [124, -56], [112, 30], [66, 90], [52, 176], [0, 208]], mark: cut('M118,-10 L84,6 M108,20 L78,30', 8) + cut('M54,70 Q46,120 48,160', 7), mid: cut('M0,-80 V60', 7), eye: [66, -36, 28, 'mean'], nose: [172, 30, 'big'], mouth: [180, 10, 'none'], front: dot(0, 160, 28, K).replace('/>', ` stroke="${L}" stroke-width="7"/>`) + light('M-40,190 l8,26 l10,-20Z M40,190 l-8,26 l-10,-20Z M-14,202 l6,22 l8,-20Z M14,202 l-4,22 l-8,-20Z'), top: 118, sideF: cut('M34,-78 L96,-104', 10) }),
    wolfAlpha: face({ back: zig(20, 150, 252, -70, 250, 0, 10, 0.98), ear: P('M52,-130 L110,-250 L160,-70Z') + light('M98,-150 L112,-194 L132,-112Z'), head: [[0, -146], [92, -138], [150, -64], [146, 30], [104, 96], [84, 160], [0, 194]], mark: light('M150,-6 L96,24 L150,30Z M146,40 L98,56 L130,76Z'), eye: [72, -34, 32, 'mean'], muz: [[0, 34], [44, 40], [76, 84], [70, 140], [34, 168], [0, 172]], nose: [70, 34, 'big'], mouth: [124, 60, 'fang'], sideF: cut('M34,-76 L112,-100', 13), front: cut('M106,-104 L58,40 M66,-10 l30,12 M76,-44 l28,10', 9), top: 140 }),
    wolfShabby: face({ ear: P('M56,-116 C110,-206 200,-190 204,-110 C204,-80 180,-74 160,-92 C140,-108 120,-90 116,-66Z') + cut('M112,-132 Q160,-164 178,-118', 8), head: [[0, -132], [90, -124], [156, -50], [160, 40], [118, 120], [70, 168], [0, 180]], muz: [[0, 26], [50, 22], [92, 64], [88, 124], [44, 156], [0, 158]], eye: [74, -26, 32, 'sad'], nose: [46, 40, 'big'], mouth: [104, 62, 'one'], sideF: light('M38,-62 L44,-82 L112,-56 L108,-36Z'), front: G(-96, -84, P('M-26,-24 H24 L28,22 H-24Z', `fill="${L}"`) + P('M-14,-14 L14,14 M14,-14 L-14,14', `stroke="${K}" stroke-width="6"`), 1, 1, -14), top: 126 }),
    bearBig: face({ ear: roundEar(134, -136, 46), head: [[0, -148], [104, -140], [174, -66], [190, 40], [158, 130], [84, 178], [0, 188]], muz: [[0, 10], [56, 12], [94, 58], [92, 118], [46, 152], [0, 156]], eye: [78, -38, 24, 'mean'], nose: [36, 46, 'big'], mouth: [104, 60, 'fang'], sideF: cut('M42,-72 L108,-84', 12) }),
    bearHoney: face({ ear: roundEar(136, -128, 56), head: [[0, -150], [110, -140], [186, -56], [204, 42], [164, 134], [86, 176], [0, 184]], muz: [[0, 18], [70, 14], [116, 58], [106, 118], [56, 148], [0, 152]], eye: [78, -36, 32, 'dot'], nose: [42, 40, 'big'], mouth: [94, 58, 'w'], sideF: oval(144, 34, 24, 15, RED) + cut('M58,-72 q18,-14 36,0', 9) }),
    bearShag: face({ back: zig(22, 160, 256, -80, 260, 0, 10, 0.95), ear: dot(132, -148, 44), head: [[0, -150], [104, -140], [174, -56], [180, 50], [140, 140], [76, 182], [0, 190]], muz: [[0, 34], [50, 32], [84, 72], [80, 122], [40, 148], [0, 150]], eye: [68, -8, 24, 'dot'], nose: [50, 36, 'big'], mouth: [104, 52, 'flat'], front: P('M-140,-120 L-110,-20 L-86,-50 L-64,14 L-40,-40 L-14,20 L6,-40 L34,2 L52,-48 L88,0 L98,-56 L130,-16 L144,-116 C80,-180 -80,-180 -140,-120Z', halo) + cut('M-86,-124 L-78,-84 M-30,-138 L-26,-80 M28,-138 L30,-88 M82,-126 L80,-82', 9), sideF: cut('M140,30 l-14,24 M150,70 l-18,22 M124,96 l-14,22', 9) }),
    dogShag: face({ back: zig(15, 150, 236, 0, 180, 0, 20), ear: P('M120,-128 C180,-120 214,-30 206,90 L184,64 L172,118 L152,70 L132,96 L120,20Z', halo) + cut('M160,-80 Q186,-10 180,50', 9), head: [[0, -150], [96, -140], [150, -60], [156, 40], [124, 130], [70, 176], [0, 184]], muz: [[0, 24], [56, 22], [90, 66], [84, 120], [44, 150], [0, 152]], eye: [58, 6, 20, 'dot'], nose: [50, 42, 'big'], mouth: [104, 54, 'smile'], front: P('M-128,-116 C-110,-190 100,-196 130,-112 L142,-10 L118,-32 L104,28 L84,-18 L70,-34 L58,30 L36,-20 L20,36 L-2,-14 L-24,40 L-42,-16 L-66,34 L-84,-22 L-108,26 L-118,-28 L-142,-6Z', halo) + cut('M-86,-134 L-94,-46 M-48,-152 L-54,-50 M-6,-158 L-8,-44 M38,-154 L42,-46 M82,-138 L92,-44', 9), top: 170 }),
    dogSpry: face({ ear: P('M50,-116 L102,-248 L156,-60Z') + light('M94,-136 L108,-188 L130,-96Z'), head: [[0, -126], [82, -122], [144, -56], [154, 18], [104, 86], [62, 150], [0, 170]], mark: light('M156,10 C116,12 86,44 62,96 C54,118 40,134 24,142 C80,142 112,104 130,70 C146,44 154,30 156,10Z'), muz: [[0, 40], [36, 42], [60, 84], [48, 132], [0, 150]], eye: [68, -26, 30, 'ring'], nose: [70, 30, 'big'], mouth: [112, 38, 'smile'], mid: light('M-10,-110 L0,-20 L10,-110Z'), top: 118 }),
    dogHound: face({ head: [[0, -138], [74, -130], [112, -60], [110, 30], [96, 110], [66, 170], [0, 186]], muz: [[0, 40], [50, 40], [86, 88], [84, 146], [44, 172], [0, 174]], eye: [58, -34, 28, 'sad'], nose: [64, 42, 'big'], mouth: [124, 60, 'w'], sideF: tube([[70, -120, 26], [140, -90, 48], [168, 30, 54], [164, 130, 50], [150, 180, 24]], `stroke="${L}" stroke-width="10" paint-order="stroke"`) + cut('M150,-30 Q160,50 154,120', 10) + cut('M34,-76 L74,-64', 9), top: 130 }),
    catFat: face({ ear: P('M56,-110 L132,-208 L184,-60Z') + light('M108,-122 L136,-162 L154,-96Z'), head: [[0, -128], [100, -124], [190, -50], [212, 40], [176, 126], [92, 162], [0, 168]], mark: light('M34,-130 L30,-82 L62,-126Z M208,14 L144,20 L212,44Z M208,62 L146,54 L194,96Z'), mid: light('M-10,-128 L0,-76 L10,-128Z'), eye: [82, -14, 42, 'sleepy'], muz: [[0, 38], [54, 32], [88, 62], [76, 104], [38, 122], [0, 122]], nose: [48, 24], mouth: [82, 52, 'flat'], wh: [94, 200, 280, 74, 0], top: 122 }),
    catAlley: face({ earR: P('M40,-108 L112,-232 L146,-46Z') + light('M86,-130 L112,-182 L124,-88Z'), earL: P('M40,-108 L96,-214 L104,-170 L124,-190 L146,-46Z'), head: [[0, -118], [76, -114], [136, -50], [140, 20], [96, 90], [48, 138], [0, 150]], eye: [66, -20, 34, 'mean'], nose: [48, 20], mouth: [82, 40, 'fang'], muz: [[0, 36], [36, 34], [60, 62], [52, 96], [26, 112], [0, 114]], wh: [66, 126, 240, 70, -20], front: cut('M-112,10 L-60,54 M-100,48 L-72,14', 9), top: 108 }),
    catFluff: face({ back: zig(20, 140, 248, -30, 210, 0, 20, 0.92), ear: P('M44,-110 L118,-224 L158,-52Z') + light('M94,-124 L118,-172 L136,-90Z') + P('M92,-150 L60,-196 L104,-176Z'), head: [[0, -122], [84, -118], [148, -54], [160, 26], [120, 104], [60, 140], [0, 148]], eye: [70, -16, 38, 'sly'], look: [-0.5, 0], nose: [44, 20], muz: [[0, 34], [42, 28], [70, 58], [60, 94], [30, 108], [0, 110]], mouth: [74, 38, 'w'], wh: [76, 150, 248, 60, -24], sideF: cut('M118,-34 L140,-48 M112,-46 L130,-64', 8), front: '', top: 112 }),
    mouseRound: face({ ear: dot(158, -120, 104) + dot(158, -120, 66, L), head: [[0, -116], [80, -108], [136, -40], [138, 40], [96, 110], [42, 156], [0, 166]], eye: [62, -10, 34, 'ring'], nose: [120, 24, 'ball'], mouth: [152, 10, 'none'], front: cut('M-26,146 Q0,164 26,146', 8), wh: [40, 100, 214, 116, 0], top: 108, sideF: oval(92, 60, 18, 11, RED) }),
    mouseLong: face({ ear: dot(112, -148, 50) + dot(114, -146, 28, L), head: [[0, -150], [70, -140], [102, -70], [92, 30], [56, 120], [26, 176], [0, 188]], eye: [48, -48, 24, 'sly'], look: [0.7, 0], nose: [152, 22, 'ball'], mouth: [180, 10, 'none'], front: P('M-18,176 H18 V232 H-18Z M0,176 V232', `fill="${L}" stroke="${K}" stroke-width="6"`), wh: [28, 60, 220, 136, -16], top: 144, sideF: cut('M28,-86 L70,-98', 8) }),
    mouseOld: face({ ear: dot(140, -114, 68) + cut('M112,-90 q-4,-52 44,-58', 9), head: [[0, -120], [76, -112], [124, -46], [124, 30], [86, 104], [40, 146], [0, 156]], eye: [56, -10, 24, 'sleepy'], nose: [108, 22, 'ball'], mouth: [150, 10, 'none'], front: P('M-52,122 C-64,170 -60,206 -40,244 L-20,206 L0,256 L20,206 L40,244 C60,206 64,170 52,122 C30,146 -30,146 -52,122Z', halo) + cut('M-26,156 v28 M0,158 v38 M26,156 v28', 7), over: `<circle cx="56" cy="-10" r="42" fill="none" stroke="${L}" stroke-width="9"/><circle cx="-56" cy="-10" r="42" fill="none" stroke="${L}" stroke-width="9"/>${cut('M-14,-10 H14', 9)}`, sideF: light('M36,-60 C52,-84 84,-80 100,-52 C80,-64 56,-62 44,-50Z') + P('M40,110 C80,116 116,134 150,170', `fill="none" stroke="${K}" stroke-width="7"`), top: 112 }),
    lionKing: face({ back: zig(20, 190, 292, 0, 360, 0, 6, 0.92) + zig(20, 160, 236, 9, 369, 0, 6, 0.95), head: [[0, -186], [130, -170], [200, -80], [210, 30], [170, 140], [90, 200], [0, 214]], mid: P('M0,-112 C70,-116 128,-70 134,0 C138,80 90,150 0,156 C-90,150 -138,80 -134,0 C-128,-70 -70,-116 0,-112Z', `fill="none" stroke="${L}" stroke-width="10"`), mark: cut('M60,-130 L78,-168 M118,-88 L156,-112 M150,-24 L196,-30 M150,46 L194,62 M118,110 L150,148 M60,152 L74,192', 10), eye: [62, -26, 28, 'mean'], muz: [[0, 22], [44, 20], [78, 54], [74, 104], [36, 130], [0, 134]], nose: [34, 32], mouth: [82, 54, 'fang'], sideF: cut('M30,-60 L92,-78', 11), front: P('M-34,132 L-26,204 L-8,170 L0,216 L8,170 L26,204 L34,132Z', halo4), top: 170 }),
    lionOld: face({ back: zig(11, 140, 250, 10, 170, 0, 10) + zig(5, 130, 220, 200, 340, 0, 10), ear: roundEar(124, -96, 34), head: [[0, -126], [84, -120], [138, -50], [146, 40], [114, 126], [64, 172], [0, 182]], eye: [62, -22, 28, 'sleepy'], muz: [[0, 28], [46, 26], [80, 64], [76, 116], [38, 142], [0, 144]], nose: [42, 32], mouth: [96, 54, 'one'], sideF: light('M28,-46 C48,-82 98,-82 122,-30 C96,-52 58,-52 38,-32Z') + cut('M112,20 q-14,14 -10,34 M124,40 q-12,16 -8,36', 8), top: 120 }),
    lionYoung: face({ back: zig(9, 110, 244, 215, 325, 0, 10), ear: roundEar(134, -94, 46), head: [[0, -126], [88, -118], [146, -46], [150, 40], [112, 122], [62, 162], [0, 172]], eye: [68, -16, 36, 'ring'], muz: [[0, 30], [46, 28], [80, 62], [72, 108], [36, 130], [0, 132]], nose: [44, 28], mouth: [90, 50, 'smile'], mark: cut('M96,86 l12,20 M112,70 l14,16', 8), front: P('M-60,-116 L-70,-170 L-34,-142 L-24,-196 L4,-148 L34,-190 L38,-140 L74,-158 L58,-112Z', halo4), top: 140 }),
    crowScruff: face({ back: zig(20, 130, 236, -80, 260, 0, -10), head: [[0, -146], [90, -132], [140, -60], [136, 30], [92, 104], [40, 140], [0, 150]], eye: [70, -40, 36, 'ring'], mouth: [100, 10, 'none'], beak: P('M0,-20 C44,-10 62,24 52,56 C40,120 16,176 0,214 C-16,176 -40,120 -52,56 C-62,24 -44,-10 0,-20Z', `stroke="${L}" stroke-width="10"`) + cut('M-46,64 Q0,90 46,64', 8), top: 140 }),
    crowSleek: face({ head: [[0, -150], [84, -140], [128, -70], [120, 10], [84, 70], [70, 130], [96, 220], [0, 236]], eye: [66, -50, 32, 'sly'], look: [0.6, 0], mouth: [100, 10, 'none'], beak: P('M0,-40 C34,-28 44,-6 36,20 C28,74 12,110 0,150 C-12,110 -28,74 -36,20 C-44,-6 -34,-28 0,-40Z', `stroke="${L}" stroke-width="9"`), front: [-72, -48, -24, 0, 24, 48, 72].map((x) => dot(x, 208 - (x * x) / 160, 12, L)).join('') + P('M-14,-144 C-30,-200 -70,-214 -96,-206 C-70,-196 -54,-176 -46,-142Z M10,-146 C6,-190 -14,-222 -40,-232 C-24,-206 -20,-180 -20,-144Z'), top: 140 }),
    crowOld: face({ back: zig(11, 120, 224, 15, 165, 0, 10), head: [[0, -132], [84, -122], [130, -54], [128, 34], [90, 110], [40, 146], [0, 152]], mark: cut('M48,-110 q22,8 28,24', 8), eye: [66, -20, 28, 'sleepy'], mouth: [100, 10, 'none'], beak: P('M0,-6 C36,2 50,30 42,58 C40,110 30,160 6,196 C-6,150 -34,110 -42,58 C-50,30 -36,2 0,-6Z', `stroke="${L}" stroke-width="9"`) + cut('M-36,66 Q0,88 38,66', 7), sideF: light('M30,-52 C52,-96 108,-92 134,-34 C104,-58 62,-58 38,-34Z'), top: 124 }),
    frogFat: face({ back: dot(104, -110, 62) + dot(-104, -110, 62), head: [[0, -86], [110, -92], [206, -20], [226, 60], [170, 134], [84, 160], [0, 166]], eye: [104, -112, 42, 'sleepy'], nose: [-14, 24, 'holes'], mouth: [62, 176, 'flat'], front: dot(-150, 6, 12, L) + dot(-176, 34, 9, L) + dot(150, -2, 10, L) + dot(178, 28, 13, L) + dot(20, -58, 9, L) + cut('M-110,112 Q0,176 110,112', 8), top: 120 }),
    frogSlim: face({ back: dot(100, -96, 86) + dot(-100, -96, 86), head: [[0, -70], [90, -84], [162, 0], [168, 60], [116, 124], [54, 146], [0, 150]], eye: [100, -98, 66, 'ring'], nose: [8, 16, 'holes'], mouth: [62, 128, 'smile'], top: 170 }),
    frogLeaf: face({ back: dot(96, -92, 60) + dot(-96, -92, 60), head: [[0, -76], [100, -84], [180, -10], [190, 60], [140, 130], [66, 154], [0, 158]], mark: light('M184,14 L130,24 L188,44Z'), eye: [96, -84, 44, 'ring'], look: [-0.5, 0.2], nose: [4, 18, 'holes'], mouth: [66, 126, 'side'], front: G(0, -128, headAcc('leaf', [0, 0, 128], [0, 0, 1])), sideF: oval(140, 74, 20, 12, RED), top: 220 }),
    goblinOne: face({ back: P('M-150,-60 L-206,-120 L-140,-116 L-160,-186 L-96,-140 L-70,-190Z M150,-60 L206,-120 L140,-116 L160,-186 L96,-140 L70,-190Z'), ear: P('M130,-30 C190,-80 236,-70 250,-120 C262,-40 210,30 140,40Z'), head: [[0, -146], [104, -134], [160, -50], [168, 50], [130, 134], [70, 176], [0, 184]], eye: [66, -30, 42, 'ring'], look: [0.4, 0.2], nose: [38, 44, 'ball'], mouth: [104, 104, 'grin'], front: G(0, -132, horn(0, 0, 128, 28, 12)), top: 150 }),
    goblinTwo: face({ ear: horn(96, -116, 130, 26, 44, 8) + P('M140,-40 L226,-76 L176,-14 L210,24 L140,20Z'), head: [[0, -130], [110, -132], [158, -60], [150, 40], [150, 130], [84, 182], [0, 188]], eye: [70, -34, 34, 'mean'], nose: [24, 44, 'ball'], mouth: [100, 96, 'flat'], front: light('M-72,104 L-56,42 L-38,102Z M72,104 L56,42 L38,102Z').replace('/>', ` stroke="${K}" stroke-width="5"/>`) + cut('M-124,-84 L-26,-52 M124,-84 L26,-52', 14), mark: cut('M118,40 l22,-8 M116,60 l24,0', 8) }),
    goblinEye: face({ single: 1, back: zig(9, 150, 248, 212, 328, 0, 20), head: [[0, -152], [120, -138], [200, -40], [208, 60], [160, 150], [80, 188], [0, 194]], eye: [0, -40, 86, 'ring'], mouth: [92, 130, 'grin'], front: cut('M-90,-138 Q0,-176 90,-138', 14), top: 150 }),
    goblinLeg: face({ head: [[0, -120], [84, -112], [126, -40], [130, 40], [100, 110], [50, 150], [0, 160]], back: zig(9, 110, 256, 40, 140, 0, 10), eye: [58, -14, 30, 'sly'], look: [-0.6, 0], nose: [50, 0], mouth: [110, 50, 'side'], front: tube([[0, 10, 16], [10, 44, 18], [30, 66, 22]], halo) + G(0, -84, P('M-190,40 Q0,-170 10,-170 Q20,-170 192,40 Q0,84 -190,40Z', halo) + cut('M-110,40 L4,-150 M-36,54 L8,-150 M44,54 L14,-150 M118,38 L20,-150', 9)), top: 170 }),
    goblinTall: face({ head: [[0, -210], [60, -196], [92, -120], [88, 0], [96, 100], [64, 196], [0, 216]], ear: P('M76,-60 C130,-120 196,-110 206,-60 C196,-10 130,20 80,10Z') + cut('M110,-48 Q150,-76 178,-58', 8), back: G(-20, -196, horn(0, 0, 80, 17, -16)) + P('M30,-200 q14,-40 50,-44 M50,-190 q20,-24 54,-18 M10,-204 q4,-40 28,-56', `fill="none" stroke="${K}" stroke-width="10"`), eye: [44, -96, 28, 'sad'], mouth: [152, 42, 'flat'], front: tube([[0, -70, 16], [6, 10, 22], [18, 84, 32]], halo) + cut('M8,96 q10,8 20,0', 7), top: 196 }),
    goblinShort: face({ ear: blob([[130, -40], [214, -140], [276, -190], [266, -70], [156, 50]]) + light('M176,-50 L246,-146 L236,-66 L176,8Z') + horn(66, -122, 60, 18, 12, 8), head: [[0, -134], [106, -126], [172, -50], [184, 40], [140, 128], [70, 160], [0, 168]], eye: [68, -20, 46, 'ring'], nose: [44, 28, 'ball'], mouth: [96, 74, 'smile'], front: P('M8,112 h28 v30 h-28Z', `fill="${L}"`), mark: oval(128, 56, 20, 12, RED), top: 132 }),
    goblinFur: face({ back: zig(24, 170, 268, 0, 360, 0, 0, 0.95) + zig(24, 160, 230, 7, 367, 0, 0, 0.98) + G(-110, -160, horn(0, 0, 70, 18, -20, -12)) + G(110, -160, horn(0, 0, 70, 18, 20, 12)), head: [[0, -176], [120, -160], [184, -60], [188, 60], [130, 160], [60, 190], [0, 196]], mid: sym([[0, -84], [70, -92], [116, -30], [100, 60], [50, 112], [0, 120]], `fill="${L}"`), eyeInk: 1, eye: [50, -24, 24, 'ring'], nose: [18, 26, 'big'], muz: [[0, 0], [2, 0], [2, 2], [0, 2]], mouth: [58, 44, 'smile'], sideF: cut('M70,-128 l14,-30 M128,-84 l28,-20 M146,-10 l32,-4 M140,60 l30,14 M100,112 l20,28 M40,144 l8,32', 10), top: 170 }),
    goblinChief: face({ back: zig(13, 150, 268, 8, 172, 0, 20) + horn(-104, -120, 96, 24, -50, -14) + horn(104, -120, 96, 24, 50, 14), head: [[0, -146], [108, -136], [170, -56], [176, 40], [150, 130], [80, 190], [0, 200]], eye: [72, -36, 34, 'mean'], nose: [30, 50, 'ball'], mouth: [106, 98, 'grin'], front: G(0, -132, horn(0, 0, 120, 26, 0)) + cut('M-132,-88 L-26,-54 M132,-88 L26,-54', 17), sideF: cut('M124,60 l22,30 M96,150 l14,34 M52,180 l6,34 M140,110 l24,22', 9), top: 150 }),
    giantBrute: face({ back: zig(11, 140, 240, 195, 345, 0, 0) + zig(13, 150, 262, 10, 170, 0, 20), head: [[0, -156], [100, -152], [160, -90], [166, 20], [160, 130], [80, 196], [0, 206]], ear: dot(172, 0, 30) + cut('M170,-12 q14,10 2,22', 7), eye: [64, -34, 24, 'mean'], nose: [28, 52, 'ball'], mouth: [104, 74, 'flat'], front: cut('M-116,-72 H116', 20) + light('M-34,100 l12,-32 l14,32Z M30,100 l-10,-30 l-14,30Z'), sideF: cut('M110,90 l18,30 M80,140 l14,34 M36,150 l4,40', 10), top: 150 }),
    giantStone: (o = {}) => { const mad = o.mood === 'mad' ? 16 : 0; return wrap(`${rock(-190, 60, 60, 80, 6)}${rock(190, 60, 60, 80, -8)}${rock(0, 10, 200, 200, 0, 'M-150,-110 l60,30 l-16,40 M60,-170 l-14,50 l34,24 M150,60 l-50,20 M-150,90 l44,-8 l10,40')}${G(-60, -176, P('M-8,10 C-14,-30 6,-50 -4,-90 L10,-90 C14,-50 6,-30 10,10Z') + puff(0, -108, 44, 30, 9, 18))}${o.shut ? cut('M-96,-20 h64 M32,-20 h64', 12) : light(`M-104,${-50 - mad} L-26,${-40 + mad} L-34,0 L-96,-4Z M104,${-50 - mad} L26,${-40 + mad} L34,0 L96,-4Z`) + dot(-60 + (o.look?.[0] || 0) * 14, -20, 14, K) + dot(60 + (o.look?.[0] || 0) * 14, -20, 14, K)}${cut('M-14,6 L-24,56 L22,56 L12,8', 9)}${o.open ? light('M-80,96 L76,92 L60,160 L-56,164Z') + P('M-30,96 v24 h28 v-26 M34,94 v22 h20', `fill="none" stroke="${K}" stroke-width="7"`) : cut('M-84,112 L-40,98 L-6,116 L40,100 L84,112', 11)}`, o); },
    giantFeast: face({ ear: dot(196, 10, 40) + cut('M194,-6 q18,14 2,32', 8), back: P('M-12,-150 q-8,-60 30,-80 q24,-4 26,16', `fill="none" stroke="${K}" stroke-width="14"`), head: [[0, -156], [86, -146], [146, -80], [196, 30], [214, 120], [130, 190], [0, 204]], eye: [58, -44, 26, 'arc'], nose: [14, 48, 'ball'], mouth: [78, 128, 'smile'], front: P('M-124,72 Q0,150 128,70 Q116,170 0,176 Q-112,170 -124,72Z', `fill="${L}"`) + P('M20,118 v34 h34 v-42', `fill="none" stroke="${K}" stroke-width="7"`) + oval(-20, 160, 50, 15, RED) + cut('M-90,192 Q0,232 90,192', 9), mark: oval(140, 40, 24, 15, RED), top: 150 }),
    dragonRise: face({ back: zig(17, 140, 256, -10, 190, 0, 0), ear: tube([[60, -120, 14], [104, -200, 13], [180, -232, 9], [220, -286, 4]]) + tube([[128, -212, 10], [120, -276, 4]]) + tube([[170, -230, 9], [230, -226, 4]]), head: [[0, -138], [96, -130], [138, -60], [112, 20], [104, 100], [92, 166], [0, 188]], mark: cut('M120,-20 q-14,10 -10,28 M112,16 q-14,10 -8,28', 8), mid: cut('M-30,-100 Q0,-84 30,-100 M-34,-72 Q0,-54 34,-72 M-28,40 Q0,54 28,40 M-26,14 Q0,28 26,14', 8), eye: [76, -40, 32, 'mean'], nose: [92, 46, 'holes'], mouth: [132, 78, 'fang'], sideF: light('M30,-74 C60,-124 124,-114 142,-56 C116,-84 66,-86 40,-58Z') + P('M86,116 C150,96 170,150 220,120 C250,104 262,140 240,160', `fill="none" stroke="${K}" stroke-width="13"`), front: P('M-50,170 L-60,240 L-28,212 L0,268 L28,212 L60,240 L50,170Z', halo), top: 130 }),
    dragonPot: face({ ear: horn(86, -120, 110, 26, 60, 10) + P('M134,-40 L216,-70 L180,-10 L220,30 L136,40Z'), head: [[0, -140], [96, -132], [144, -60], [132, 10], [168, 80], [140, 160], [0, 188]], eye: [70, -48, 36, 'sleepy'], nose: [72, 60, 'holes'], mouth: [124, 122, 'fang'], mid: cut('M-26,-104 Q0,-92 26,-104 M-30,-76 Q0,-62 30,-76', 8), mark: cut('M124,-6 q-12,8 -8,24', 8), top: 130 }),
    dragonBaby: face({ ear: tube([[70, -120, 18], [92, -186, 12]]) + P('M134,-60 L222,-110 L190,-40 L232,-6 L140,10Z'), back: P('M-22,-130 L-34,-186 L0,-160 L32,-190 L24,-130Z'), head: [[0, -138], [100, -126], [156, -40], [158, 50], [126, 128], [66, 164], [0, 172]], eye: [68, -26, 48, 'ring'], nose: [58, 28, 'holes'], mouth: [96, 74, 'smile'], front: light('M-44,102 l10,22 l12,-18Z M44,102 l-10,22 l-12,-18Z'), sideF: oval(116, 60, 20, 12, RED), top: 130 }),
    imugi: face({ ear: P('M110,-80 L196,-150 L170,-70 L222,-40 L140,0Z'), head: [[0, -146], [90, -134], [146, -50], [150, 40], [104, 120], [50, 168], [0, 180]], eye: [80, -30, 36, 'mean'], nose: [70, 26, 'holes'], mouth: [112, 96, 'fang'], mid: light('M0,-126 L22,-98 L0,-70 L-22,-98Z M0,-52 L16,-30 L0,-8 L-16,-30Z'), mark: light('M66,-108 L84,-92 L70,-74 L52,-90Z'), sideF: P('M56,96 C120,90 130,150 170,150', `fill="none" stroke="${K}" stroke-width="10"`), front: P('M0,150 V206 M0,206 L-22,236 M0,206 L22,236', `fill="none" stroke="${RED}" stroke-width="10"`), top: 140 }),
  };
  return { ...Q };
};
