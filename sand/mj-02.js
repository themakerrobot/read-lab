// 무정 2화. ko·en: 단계마다 시작하는 본문 줄 번호. 경성 기생집, 청량리, 평양 대동강. 수모를 당한 대목은 벗겨진 신과 꺼진 등으로만
import teen from './kit-teen.js';
export default (k) => {
  const T = teen(k), { K, L, RED, A, G, N, SC, TAN, MID, PALE, line, box, cap, rect, dot, oval, list, dim, doll, bust, cam, sil, alt, ridge, aura, shade, gloom, tree } = T;
  // ── 인물(1~5화 모두 같은 코드) ──
  // 이형식 — 갸름한 얼굴, 가르마, 둥근 안경, 수염 없음, 옅은 여름 양복에 검은 넥타이(바깥 hsH 밀짚모자, 방 안 hsI 흰 바지저고리, 어릴 때 hsK 더벅머리에 기운 옷)
  const hs0 = { hair: 'part', specs: 1, w: 21, ch: 28, jaw: 0.35 };
  const hs = doll('형식', { ...hs0, top: 'suit', bottom: 'slim', c: PALE, c2: PALE, foot: K }), hsH = hs.with({ hat: 'straw' });
  const hsI = doll('형식', { ...hs0, c: L, c2: L, foot: L }), hsK = doll('', { kid: 1, hair: 'shag', c: TAN, c2: PALE, patch: 1 });
  // 김 장로 — 희끗한 가르마 머리, 잘 다듬은 흰 구레나룻과 콧수염, 넉넉한 몸, 흰 두루마기에 밤색 조끼 깃
  const jl = doll('김장로', { top: 'turu', c: L, c2: L, hair: 'part', hc: TAN, beard: 'full', bc: TAN, w: 24, ch: 29, fat: 0.5, bw: 27, old: 1, foot: K });
  // 김선형 — 둥근 얼굴, 뒤로 풀어 내린 검은 머리에 옅은 리본, 흰 저고리, 무릎 아래 검은 통치마, 구두
  const bow = G(-17, -21, box('M0,0 C-20,-20 -32,-10 -30,8 C-24,16 -10,10 0,3Z M0,0 C6,-22 24,-24 24,-10 C22,2 8,6 0,3Z', PALE, 3) + dot(0, 1, 5, PALE, 3));
  const sh = doll('선형', { fem: 1, hair: 'long', hat: bow, c: L, c2: K, bottom: 'skirt', w: 22, ch: 24, tie2: K, foot: K }), shS = sh.with({ bottom: 'chima' }); // shS 앉을 때
  // 박영채 — 갸름한 얼굴, 낮은 쪽머리에 비녀, 옅은 저고리에 붉은 고름, 밤색 긴 치마(어릴 때 ycK 댕기머리)
  const yc = doll('영채', { fem: 1, hair: 'jjok', c: PALE, c2: MID, tie2: RED, w: 20.5, ch: 26 });
  const ycK = doll('', { kid: 1, fem: 1, hair: 'braid', c: L, c2: MID, bottom: 'chima' });
  // 김병욱 — 부풀려 올린 신식 머리, 짙은 눈썹, 흰 블라우스에 누런 긴 치마와 검은 허리띠
  const bw = doll('병욱', { fem: 1, hair: 'wave', top: 'blouse', bottom: 'chima', c: L, c2: TAN, w: 21.5, ch: 26, jaw: 0.45, brow2: 1, foot: K, leg: 63, over: box('M-21,-46 H21 L25,3 H-25Z', TAN, 5) + line('M-19,-46 H19', 9) });
  // 신우선 — 모난 턱, 짧은 콧수염, 중절모, 밤색 양복, 주머니에 꽂은 수첩
  const us = doll('우선', { top: 'suit', bottom: 'slim', c: MID, c2: MID, hat: 'fedora', hatc: TAN, beard: 'tash', w: 23, ch: 28, jaw: 0.85, bw: 27, foot: K, over: rect(-20, -72, 13, 17, L, 2.6) });
  // 노파 — 흰 쪽머리, 굽은 등, 누런 저고리에 검은 치마 / 박 진사 — 갓, 긴 수염, 옅은 도포
  const nopa = doll('노파', { fem: 1, hair: 'jjok', hc: PALE, c: TAN, c2: K, old: 1, thin: 1, leg: 54, tor: 84 });
  const jin = doll('', { top: 'turu', c: L, c2: L, hat: 'gat', beard: 'tash long', old: 1 });
  // 배 학감·김현수 — 높은 옷깃과 지팡이, 그림자로만
  const bae = doll('', { top: 'suit', bottom: 'slim', c: K, c2: K, hat: 'fedora', beard: 'jebi', bw: 26 }), kimh = doll('', { top: 'suit', bottom: 'slim', c: K, c2: K, hat: 'straw', fat: 0.6, w: 24 });
  const stu = (i) => doll('', { top: 'uni', bottom: 'slim', c: K, c2: K, hat: i % 2 ? 'cap' : '', hair: 'crop', w: 21 + (i % 3), ch: 25 + (i % 2) * 2, foot: K });
  const cit = (i) => (i % 2 ? doll('', { fem: 1, hair: 'jjok', c: [L, PALE][i % 2], c2: [MID, K, TAN][i % 3] }) : doll('', { top: 'turu', c: [L, PALE, TAN][i % 3], c2: L, hat: ['gat', '', 'straw'][i % 3] }));
  // ── 집과 거리 ──
  const yard = (y = 480, c = PALE) => box(`M-40,${y} H1240 V900 H-40Z`, c, 5);
  const giwa = (x, y, s = 1, { w = 200, n = 4, lit = 0, open = -1 } = {}) => G(x, y, `${rect(-w - 24, -18, 2 * w + 48, 18, PALE, 4)}${rect(-w, -120, 2 * w, 102, L, 5)}${list(n, (i) => (i === open ? rect(-w + ((2 * w) / n) * i + 14, -104, (2 * w) / n - 28, 84, K, 4) : T.hanji(-w + ((2 * w) / n) * i + 14, -104, (2 * w) / n - 28, 84, { lit, n: 3, m: 4, c: lit ? L : PALE })))}${line(list(n + 1, (i) => `M${-w + ((2 * w) / n) * i},-18 v-102 `), 10)}${T.roof(w + 56, -112, 84, w * 0.74, 18, MID, PALE)}`, s);
  const namdae = (x, y, s = 1) => G(x, y, `${box('M-210,0 L-196,-130 H196 L210,0Z', PALE, 5)}${line('M-204,-44 H204 M-200,-88 H200 M-150,0 V-44 M-90,-44 V-88 M100,-44 V-88 M150,0 V-44 M-140,-88 V-130 M130,-88 V-130', 3, MID)}${box('M-44,0 V-60 Q0,-112 44,-60 V0Z', K, 5)}${rect(-160, -186, 320, 56, L, 5)}${line(list(7, (i) => `M${-160 + i * 53},-130 v-56 `), 8)}${T.roof(210, -182, 54, 150, 16)}${rect(-124, -274, 248, 40, L, 5)}${line(list(6, (i) => `M${-124 + i * 49.6},-234 v-40 `), 7)}${T.roof(180, -270, 62, 104, 16)}`, s);
  const lan = (x, y, s = 1, c = L) => G(x, y, `${aura(0, 36, 110, 0.8)}${line('M0,-40 V0', 5)}${box('M-26,6 C-40,28 -40,48 -26,70 H26 C40,48 40,28 26,6Z', c, 5)}${rect(-18, -4, 36, 12, K, 2)}${rect(-18, 68, 36, 10, K, 2)}${line('M0,78 v24', 5, MID)}`, s); // 청사초롱
  const lampO = (x, y, s = 1) => `${aura(x, y - 92 * s, 200 * s, 0.95)}${T.oil(x, y, s, 0)}${T.flame(x, y - 62 * s, 0.9 * s)}`; // 남포등
  const room = (y = 480, c = TAN) => `${dim(rect(-40, -20, 1280, y + 20, c, 0), 0.5)}${T.matT(y, TAN)}`;
  const dk = (x, y, w = 260, g = '', s = 1) => G(x, y, `${line(`M${-w / 2 + 20},-66 V0 M${w / 2 - 20},-66 V0`, 14)}${line(`M${-w / 2 + 20},-66 V0 M${w / 2 - 20},-66 V0`, 6, MID)}${rect(-w / 2, -80, w, 18, MID, 5)}${G(0, -80, g)}`, s); // 앉은뱅이책상
  const openB = `${box('M0,-4 C-24,-18 -54,-16 -72,-8 V-34 C-54,-44 -24,-44 0,-30 C24,-44 54,-44 72,-34 V-8 C54,-16 24,-18 0,-4Z', L, 4)}${line('M0,-30 V-4 M-58,-26 q22,-6 44,2 M14,-24 q22,-8 44,-2', 3, MID)}`;
  const vign = (x, y, rx, ry, g) => { const id = `mj${T.uidT()}`; return `<clipPath id="${id}"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/></clipPath><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${L}" opacity=".75"/><g clip-path="url(#${id})">${g}</g><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${MID}" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round"/>`; }; // 떠올린 얼굴
  const river = (y) => `${box(`M-40,${y} H1240 V900 H-40Z`, PALE, 5)}${line(list(14, (i) => `M${(i * 173) % 1160},${y + 26 + ((i * 53) % 210)} q20,-8 40,0 t40,0 `), 4, MID)}`;
  const letter = (x, y, s = 1, r = 0) => G(x, y, `${rect(-120, -150, 240, 300, L, 6)}${line(list(6, (i) => `M${84 - i * 34},-120 V${108 - ((i * 37) % 60)} `).replace(/M([-\d]+),-120 V([-\d]+)/g, (m, a, b) => `M${a},-120 ${list(Math.floor((+b + 120) / 24), () => 'q7,6 0,12 t0,12 ')}`), 5, MID)}`, s, 1, r); // 세로로 쓴 편지
  // 기차(찻간과 밖에서 본 모습)·바이올린
  const clip = (d, g) => { const id = `gh${T.uidT()}`; return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${g}</g>`; };
  const field = (x, y, w, h, dark = 0) => clip(`M${x},${y} h${w} v${h} h${-w}Z`, `${rect(x, y, w, h, dark ? MID : L, 0)}${box(`M${x - 20},${y + h * 0.5} Q${x + w * 0.2},${y + h * 0.18} ${x + w * 0.45},${y + h * 0.46} T${x + w + 20},${y + h * 0.36} V${y + h + 10} H${x - 20}Z`, dark ? K : TAN, 0)}${box(`M${x - 20},${y + h * 0.62} H${x + w + 20} V${y + h + 10} H${x - 20}Z`, dark ? MID : PALE, 3)}${line(`M${x - 20},${y + h * 0.76} H${x + w + 20} M${x - 20},${y + h * 0.9} H${x + w + 20} M${x + w * 0.3},${y + h * 0.62} L${x + w * 0.1},${y + h} M${x + w * 0.6},${y + h * 0.62} L${x + w * 0.7},${y + h}`, 2.6, dark ? TAN : MID)}${[0, 1, 2].map((i) => { const X = x + ((i * w * 0.42 + alt(30, w * 0.18)) % w); return line(`M${X},${y + h * 0.8} V${y + h * 0.14} M${X - 16},${y + h * 0.2} h32`, 6); }).join('')}${line(`M${x - 20},${y + h * 0.2} Q${x + w * 0.25},${y + h * 0.3} ${x + w * 0.5},${y + h * 0.2} T${x + w + 20},${y + h * 0.2}`, 2.4)}`);
  const pane = (x, y, w, h, d = 0) => `${field(x, y, w, h, d)}${rect(x, y, w, h, 'none', 9)}${line(`M${x},${y + h * 0.5} h${w}`, 5)}${rect(x - 12, y + h, w + 24, 16, MID, 5)}`;
  const wagon = (g, { d = 0, w = [[400, 90, 400, 250]] } = {}) => `${dim(rect(-40, -20, 1280, 640, d ? MID : TAN, 0), 0.5)}${line('M-40,46 H1240', 8, MID)}${line(list(12, (i) => `M${i * 110},46 v18 `), 5, MID)}${w.map((q) => pane(...q, d)).join('')}${line('M-40,400 H1240', 4, MID)}${box('M-40,600 H1240 V900 H-40Z', MID, 5)}${line('M-40,640 H1240', 3)}${g}`;
  const train = (x, y, s = 1, n = 3) => G(x, y, `${list(n, (i) => G(-250 - i * 250, 0, `${rect(-116, -112, 232, 84, MID, 5)}${box('M-122,-110 Q0,-134 122,-110Z', K, 4)}${list(6, (j) => rect(-104 + j * 35, -98, 25, 32, L, 3))}${dot(-76, -16, 16, K)}${dot(-44, -16, 16, K)}${dot(44, -16, 16, K)}${dot(76, -16, 16, K)}${line('M116,-36 H134', 8)}`))}${rect(-116, -128, 74, 104, K, 4)}${rect(-100, -114, 40, 34, L, 3)}${box('M-124,-126 H-34 L-40,-140 H-118Z', K, 3)}${box('M-46,-96 H92 Q108,-70 92,-34 H-46Z', K, 4)}${box('M52,-94 L46,-140 H82 L76,-94Z', K, 3)}${box('M4,-94 Q16,-120 28,-94Z', K, 3)}${line('M-20,-96 V-36 M34,-96 V-36', 3, TAN)}${dot(-72, -22, 24, K, 3)}${dot(-16, -22, 24, K, 3)}${dot(36, -22, 24, K, 3)}${dot(80, -14, 15, K, 3)}${line('M-72,-22 H36', 5, TAN)}${line('M100,-34 L122,-4 H92', 8)}${line('M-860,2 H140', 5)}`, s);
  const violin = (x, y, s = 1, r = 0) => G(x, y, `${line('M0,-74 V-170', 13)}${line('M0,-170 q-14,-14 2,-20', 8)}${box('M0,-80 C-34,-84 -40,-48 -24,-36 C-14,-28 -16,-14 -26,-8 C-54,8 -44,58 0,58 C44,58 54,8 26,-8 C16,-14 14,-28 24,-36 C40,-48 34,-84 0,-80Z', RED, 5)}${line('M-6,-160 V34 M6,-160 V34', 2.4, L)}${rect(-14, 6, 28, 7, K)}${line('M-24,-4 q-6,14 0,26 M24,-4 q6,14 0,26', 4)}`, s, 1, r);
  return [
    // 1 등불 켠 골목으로 형식을 찾아왔던 영채
    SC([0], [0], 'night', [0.4, 0.4], () => `${gloom(0.2)}${T.wallT(-40, 700, 480, 230, TAN)}${T.wallT(820, 1240, 470, 200, TAN)}${yard(480, MID)}${T.moonT(930, 110, 34)}${yc(470, 645, 1.55, { view: 'side', pose: 'walk', mood: 'sad', eyes: 'low', arm: [48, 20], hold: lan(0, 30, 0.7) })}`),
    // 2 기생집 문 앞의 두 친구
    SC([1], [1], 'dusk', [0.5, 0.35], () => `${T.wallT(-40, 1240, 470, 230, TAN)}${G(270, 300, T.roof(300, 0, 100, 220, 16, K))}${yard(480)}${T.gateT(270, 500, 1.7, { open: 1 })}${lan(100, 210, 1)}${lan(440, 210, 1)}${us(640, 645, 1.65, { n: 1, view: 'q', mood: 'smile', mouth: 'open', arm: [60, 14], arm2: [10, 80] }, -1)}${hsH(910, 645, 1.6, { n: 1, view: 'q', mood: 'sad', hd: 8, arm: [14, 40], arm2: [22, 46] }, -1)}`),
    // 3 노파에게서 들은 뜻밖의 말
    SC([5], [5], 'dusk', [0.35, 0.4], () => `${rect(-40, -20, 1280, 920, PALE, 0)}${rect(80, 60, 420, 520, K, 9)}${T.hanji(500, 60, 190, 520, { n: 4, m: 9 })}${box('M-40,580 H1240 V900 H-40Z', TAN, 6)}${nopa(320, 600, 1.65, { n: 1, view: 'q', mood: 'calm', mouth: 'open', arm: [58, 10] })}${bust(hs, 930, 500, 3, { n: 1, view: 'q', mood: 'worry', mouth: 'oh' }, -1)}`),
    // 4 돈과 힘을 믿는 두 사람(그림자)
    SC([8], [8], 'dusk', [0.5, 0.35], () => `${T.brick(560, 480, 380, 380, { n: 5, r: 3, c: TAN, top: 'dome' })}${rect(-40, 480, 1280, 420, PALE, 5)}${dim(box('M380,640 L1240,560 V700 L560,690Z', K, 0), 0.25).replace(/stroke="[^"]*" /g, '')}${sil(K, `${bae(330, 650, 1.8, { view: 'side', hd: -8, arm: [44, 50], hold: line('M0,-10 V70', 8) })}${kimh(540, 650, 1.7, { view: 'side', hd: -8, arm: [40, 0], hold: line('M0,0 L34,-10', 7) })}`)}${G(960, 590, `${T.coin(0, 0, 30)}${T.coin(70, 18, 30)}${T.bill(20, 50, 1, -6)}`)}`),
    // 5 청량리로 달리는 인력거 두 대
    SC([9], [9], 'dusk', [0.7, 0.3], () => `${ridge(330, MID, 0.45)}${box('M-40,440 H1240 V900 H-40Z', TAN, 5)}${list(6, (i) => tree(60 + i * 220, 470, 0.9))}${[[330, 620, 1.35, hsH], [850, 590, 1.05, us]].map(([x, y, s, w]) => T.rick(x, y, s, { hood: 0, who: w.at({ view: 'side', hip: [0, -4], feet: [[44, 20], [50, 20]], arm: [40, 40], arm2: [44, 44], mood: 'worry' }).g.replace(/^/, '<g transform="scale(.82)">') + '</g>' }) + sil(K, doll('', { hat: 'satgat', c: K, c2: K })(x + 178 * s, y, s * 0.95, { view: 'side', pose: 'run', arm: [-22, 54], arm2: [-16, 56] }))).join('')}${line('M60,560 h90 M30,600 h110 M620,530 h70', 5, PALE)}`),
    // 6 늦게 닿은 절, 꺼진 등과 벗겨진 신, 달아나는 두 그림자
    SC([10], [10], 'night', [0.35, 0.4], () => `${gloom(0.25)}${sil(K, `${tree(1090, 440, 1.6)}${tree(120, 430, 1.3)}`)}${giwa(420, 470, 1.35, { n: 5, open: 2 })}${yard(476, MID)}${sil(K, `${bae(1010, 560, 0.95, { view: 'side', pose: 'run' })}${kimh(1120, 566, 0.9, { view: 'side', pose: 'run' })}`)}${us(640, 650, 1.65, { n: 1, view: 'q', mood: 'shout', arm: [66, -30], arm2: [20, 60] })}${G(330, 600, `${box('M-36,0 C-42,-20 -20,-26 -10,-18 H14 C28,-20 48,-12 48,0Z', L, 5)}${G(76, 20, box('M-36,0 C-42,-20 -20,-26 -10,-18 H14 C28,-20 48,-12 48,0Z', L, 5), 1, 1, 100)}`)}${G(190, 590, `${box('M-6,-26 C-28,-40 -48,-40 -70,-26 V26 C-48,40 -28,40 -6,26Z', PALE, 5)}${rect(-8, -18, 12, 36, K, 2)}${rect(-80, -18, 12, 36, K, 2)}`)}`),
    // 7 저를 보지 마세요
    SC([13], [13], 'night', [0.5, 0.4], () => `${gloom(0.25)}${T.moonT(610, 120, 40)}${ridge(380, K, 0.5)}${yard(450, MID)}${yc(330, 645, 1.7, { n: 1, view: 'back', hd: 14 })}${hs(890, 645, 1.6, { n: 1, view: 'q', mood: 'sad', mouth: 'open', arm: [44, 34], arm2: [30, 50] }, -1)}`),
    // 8 이튿날 아침, 빈 방과 노파의 편지
    SC([16], [16], 'dawn', [0.5, 0.35], () => `${rect(-40, -20, 1280, 920, TAN, 0)}${rect(330, 60, 500, 480, L, 9)}${T.matT(440, PALE).replace(/^/, '<g clip-path="url(#mrm)">')}</g><clipPath id="mrm"><path d="M330,60 h500 v480 h-500Z"/></clipPath>${rect(330, 60, 500, 480, 'none', 9)}${T.beam(560, 64, 90, 470, -120, 0.7)}${G(690, 520, `${rect(-90, -40, 180, 40, MID, 5)}${rect(-90, -76, 180, 36, PALE, 5)}`, 0.9)}${T.hanji(130, 60, 200, 480, { n: 4, m: 9 })}${box('M-40,560 H1240 V900 H-40Z', MID, 6)}${nopa(970, 640, 1.65, { n: 1, view: 'q', mood: 'sad', mouth: 'open', arm: [62, 20], hold: rect(-34, -46, 44, 60, L, 4) }, -1)}`),
    // 9 편지와 대동강
    SC([18], [18], 'dusk', [0.5, 0.4], () => `${ridge(230, MID, 0.45)}${river(300)}${letter(560, 370, 1.35, -7)}`),
    // 10 수업도 내버려 두고 정거장으로
    SC([19], [19], 'day', [0.45, 0.35], () => `${T.station(820, 460, 1.05)}${yard(460)}${T.rails(500)}${hsH(360, 645, 1.7, { n: 1, view: 'q', pose: 'run', mood: 'worry', mouth: 'oh' })}${G(180, 630, `${openB}`, 1, 1, -12)}${rect(560, 610, 40, 50, L, 4)}`),
    // 11 평양행 기차 안
    SC([21], [21], 'day', [0.6, 0.35], () => `${wagon(`${rect(60, 330, 60, 330, MID, 6)}${rect(60, 540, 330, 40, MID, 6)}${hs(270, 660, 1.75, { n: 1, view: 'q', pose: 'stool', mood: 'sad', look: [1, -0.3], arm: [44, 50], arm2: [36, 56] })}${dim(letter(760, 220, 0.62, 6), 0.55)}`, { w: [[480, 90, 620, 260]] })}`),
    // 12 대동강 가를 헤맴
    SC([23], [23], 'dusk', [0.6, 0.35], () => `${ridge(250, MID, 0.45)}${G(960, 330, `${line('M-90,0 V-60 M-30,0 V-60 M30,0 V-60 M90,0 V-60', 10)}${T.roof(130, -56, 50, 84, 12)}`)}${box('M760,340 C840,310 1060,310 1240,330 V400 H760Z', MID, 5)}${river(370)}${box('M-40,520 C260,480 520,560 760,640 C820,660 860,690 880,900 H-40Z', TAN, 5)}${line('M640,560 q-8,-40 -26,-64 M654,566 V486 M668,570 q8,-40 26,-60 M90,520 q-8,-40 -26,-64 M104,524 V446', 6)}${hsH(350, 630, 1.15, { view: 'back' })}`),
    // 13 학교에 퍼진 소문
    SC([25], [25], 'day', [0.5, 0.35], () => `${rect(-40, -20, 1280, 560, PALE, 0)}${[70, 330, 740, 1000].map((x) => T.win(x, 90, 150, 200)).join('')}${box('M-40,540 H1240 V900 H-40Z', MID, 6)}${sil(MID, `${stu(1)(60, 600, 1.35, { view: 'side' })}${stu(2)(220, 604, 1.35, { view: 'side', arm: [30, -30] }, -1)}${stu(3)(970, 600, 1.35, { view: 'side', arm: [30, -30] })}${stu(4)(1135, 604, 1.35, { view: 'side' }, -1)}`)}${hs(600, 645, 1.75, { n: 1, view: 'front', mood: 'sad', eyes: 'low', hd: 6, hold: G(0, 10, rect(-30, 0, 60, 44, K, 4)) })}`),
    // 14 사표를 두고 떠나는 형식
    SC([27], [27], 'dusk', [0.6, 0.35], () => `${T.brick(120, 420, 560, 300, { n: 7, r: 3, top: 'gable' })}${yard(420, TAN)}${box('M760,900 C740,700 640,520 560,424 H640 C760,520 960,700 1100,900Z', PALE, 4)}${T.wallT(-40, 330, 520, 120)}${T.wallT(900, 1240, 520, 120)}${rect(330, 330, 40, 200, MID, 5)}${rect(870, 330, 40, 200, MID, 5)}${hsH(700, 600, 1.35, { view: 'q', pose: 'walk', mood: 'sad', eyes: 'low', hd: 12, arm: [20, 80], hold: G(0, 8, rect(-26, 0, 56, 42, K, 4)) })}${G(230, 610, `${rect(-90, -56, 180, 112, L, 6)}${line('M0,-36 V36', 5, MID)}${line('M-90,-56 L0,4 L90,-56', 4, MID)}`, 1, 1, -5)}`),
  ];
};
