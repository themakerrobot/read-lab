// 20년 후. ko·en: 단계마다 시작하는 본문 줄 번호. 1900년대 초 뉴욕, 비바람 부는 밤 열 시 무렵의 상점 거리
// 순경 — 듬직한 어깨, 둥근 순경 모자, 두 줄 단추 외투, 도톰한 콧수염, 곤봉 / 밥 — 각진 턱에 매부리코, 검은 중절모, 옅은 정장, 다이아몬드 넥타이핀, 오른쪽 눈썹 옆의 작은 흰 흉터
// 형사 — 껑충한 키, 귀까지 세운 외투 깃과 눌러쓴 모자에 가린 얼굴, 끝이 들린 짧은 코(약국 불빛에서야 드러남)
import teen from './kit-teen.js';
export default (k) => {
  const T = teen(k), { K, L, RED, G, SC, TAN, MID, PALE, line, box, cap, rect, dot, oval, list, dim, doll, bust, cam, aura, shade, gloom, sil, drizzle, splashT, room, house, lamp, scrib, frame, alt, steamT, tome } = T;
  const HELM = `${box('M-27,-12 C-32,-52 -14,-64 0,-64 C14,-64 32,-52 27,-12 Q0,-24 -27,-12Z', TAN, 4)}${box('M-36,-8 Q0,-28 38,-8 Q18,-6 0,-12 Q-18,-6 -36,-8Z', TAN, 4)}${line('M-28,-22 Q0,-34 28,-22', 4.4)}${box('M4,-52 l4,7 l8,1 l-6,6 l2,8 l-8,-4 l-8,4 l2,-8 l-6,-6 l8,-1Z', L, 2)}`;
  const cop = doll('순경', { top: 'coat', c: MID, c2: K, bottom: 'slim', hair: 'crop', hat: HELM, beard: 'tash', jaw: 0.7, w: 24, bw: 30, foot: K, over: list(4, (i) => dot(-10, -48 + i * 19, 3, PALE) + dot(16, -48 + i * 19, 3, PALE)) + box('M19,-80 l3,5 l6,1 l-4,5 l1,6 l-6,-3 l-6,3 l1,-6 l-4,-5 l6,-1Z', L, 2) });
  const FED = (c, y = 0) => G(0, y, `${box('M-24,-18 C-25,-48 -14,-52 -4,-46 C6,-54 25,-48 24,-18Z', c, 4)}${line('M-24,-22 Q0,-31 24,-22', 5.4, c === K ? TAN : K)}${box('M-42,-14 Q-24,-24 0,-23 Q26,-24 44,-12 Q20,-10 0,-14 Q-22,-10 -42,-14Z', c, 4)}`);
  const scar = (f) => (f > 0 ? line('M-5,-14 l-3,10', 5) + line('M-5,-14 l-3,10', 2.4, L) : line('M17,-14 l2,10', 5) + line('M17,-14 l2,10', 2.4, L));
  const PIN = G(4, -66, box('M0,-6 L5,0 L0,6 L-5,0Z', L, 2));
  const CIG = G(18, 14, line('M0,0 L20,4', 7) + line('M2,0 L18,3', 3, TAN));
  const CIGL = CIG + dot(39, 18, 4.4, RED);
  const B0 = { top: 'suit', c: PALE, c2: PALE, bottom: 'slim', nose: 'hook', jaw: 1, w: 23, ch: 28, hair: 'part', foot: K, over: PIN };
  const bob = (x, y, s, o = {}, f = 1) => doll('밥', { ...B0, hat: scar(f) + FED(K) + (o.cig || '') })(x, y, s, o, f);
  const bobB = (x, y, s, o = {}, f = 1) => bust(doll('밥', { ...B0, hat: scar(f) + FED(K) + (o.cig || '') }), x, y, s, o, f);
  const COL = `${box('M-26,34 L-34,2 Q-16,14 4,30 Q18,14 32,2 L28,34Z', K, 3)}${line('M-31,6 Q-12,20 4,32 Q18,18 29,6', 3, TAN)}`; // 세운 깃
  const D0 = { top: 'coat', c: K, c2: K, bottom: 'slim', hair: 'crop', leg: 74, bw: 27, w: 22, ch: 27, foot: K, hold: ' ', hold2: ' ', holdF: 1 };
  const deH = doll('사나이', { ...D0, hat: cap('M-24,-16 H26 V6 Q0,16 -24,6Z', MID) + COL + FED(MID, 6) }); // 얼굴이 그늘에 가림
  const PUG = dot(8, 5, 6.6, L) + line('M7,0 Q16,0 15,6 Q11,10 5,8.4', 2.4) + dot(9.6, 6.8, 1.3);
  const de = doll('사나이', { ...D0, hat: PUG + COL.replace('M-26,34', 'M-26,40').replace('L28,34', 'L28,40').replace(/^/, '') + FED(MID) });
  // 젊은 두 친구(지난날)
  const yb = doll('밥', { top: 'suit', c: PALE, c2: PALE, bottom: 'slim', nose: 'hook', jaw: 0.8, w: 22, hair: 'part', foot: K });
  const yj = doll('', { top: 'vest', c: L, cv: MID, c2: MID, bottom: 'slim', hair: 'crop', jaw: 0.6, w: 23, bw: 28, foot: K });
  const bat = line('M0,14 V-62', 12) + line('M0,10 V-58', 5, TAN);
  const watch = (x, y, s = 1) => G(x, y, `${dot(0, 0, 46, PALE, 6)}${dot(0, 0, 34, L, 3)}${list(12, (i) => { const a = i * 30 * Math.PI / 180; return G(+(40 * Math.sin(a)).toFixed(1), +(-40 * Math.cos(a)).toFixed(1), box('M0,-5 L4,0 L0,5 L-4,0Z', L, 1.8)); })}${line('M0,0 L-17,-15 M0,0 L0,-26', 5)}${rect(-7, -62, 14, 15, TAN, 4)}<circle cx="0" cy="-70" r="11" fill="none" stroke="${K}" stroke-width="5"/>`, s);
  // 벽돌 상점: 불 꺼진 진열창과 움푹한 문간
  const shop = (x, w, { lit = 0, door = 0.5, sign = 1, c = MID, h = 460, y = 590, g = '' } = {}) => `${rect(x, y - h, w, h, c, 6)}${rect(x - 8, y - h - 18, w + 16, 22, PALE, 5)}${list(Math.floor(w / 90), (i) => rect(x + (w / Math.floor(w / 90)) * (i + 0.5) - 18, y - h + 26, 36, 60, (i + x) % 7 === 3 ? L : K, 4))}${rect(x + 12, y - h + 112, w - 24, 44, TAN, 5)}${sign ? scrib(x + 34, y - h + 138, w - 80, 1, 0, K, 6) : ''}${lit ? aura(x + w / 2, y - 140, w * 0.75, 0.95) : ''}${rect(x + 16, y - 270, w * door - 40, 210, lit ? L : K, 6)}${rect(x + w * door + 40, y - 270, w * (1 - door) - 56, 210, lit ? L : K, 6)}${rect(x + w * door - 34, y - 280, 68, 280, lit ? L : K, 6)}${lit ? '' : rect(x + w * door - 24, y - 268, 48, 262, MID, 3)}${g}`;
  const pave = (y = 590) => `${box(`M-40,${y} H1240 V730 H-40Z`, MID, 5)}${line(`M-40,${y + 50} H1240`, 4)}${line(list(8, (i) => `M${60 + i * 160},${y + 4} l-20,44 `), 2.6, TAN)}`;
  const shine = (x, y, w = 90) => dim(line(`M${x - w},${y} h${w * 1.6} M${x - w * 0.6},${y + 14} h${w * 1.3} M${x - w * 0.8},${y + 28} h${w}`, 6, L), 0.6);
  const wet = (n = 50) => drizzle(n, { sl: -20, len: 34, sw: 4, y1: 660 });
  const tools = (x, y, s = 1, c = TAN) => G(x, y, line('M0,0 V60 M-16,0 H16 M50,-4 L74,56 M44,-4 q-8,-14 8,-18 M110,0 V60 M98,0 h26 v-12 h-26Z M160,-10 V60 M150,-10 h20', 6, c), s); // 철물점 창의 연장
  // 불 꺼진 철물점 문간을 가까이
  const porch = () => `${rect(-40, -20, 1280, 740, MID, 5)}${rect(420, 40, 380, 570, K, 8)}${rect(470, 70, 280, 540, MID, 5)}${rect(500, 110, 220, 230, K, 5)}${rect(-60, 130, 400, 330, K, 7)}${rect(880, 130, 400, 330, K, 7)}${tools(20, 240, 1.4)}${tools(930, 240, 1.4)}${rect(-60, 456, 420, 24, PALE, 5)}${rect(860, 456, 420, 24, PALE, 5)}${rect(-60, 30, 1320, 46, TAN, 5)}${pave(600)}`;
  const memo = (g) => `${rect(-40, -20, 1280, 740, MID, 0.1)}${gloom(0.35)}<ellipse cx="640" cy="320" rx="540" ry="310" fill="${PALE}"/>${aura(640, 300, 520, 0.7)}${g}`;
  const hand = (x, y, s, c, f = 1) => T.palm(x, y, s, c, f);
  return [
    // 1 비 오는 밤의 순찰
    SC([0], [0], 'night', [0.35, 0.3], () => `${gloom(0.3)}${shop(-60, 330, { door: 0.5, h: 420 })}${shop(280, 360, { c: TAN, h: 480 })}${shop(650, 340, { h: 430 })}${shop(1000, 300, { c: TAN, h: 500 })}${pave()}${lamp(420, 640, 1.35)}${shine(420, 655, 130)}${cop(640, 645, 1.35, { pose: 'walk', arm: [48, 34], hold: G(0, 0, bat, 1, 1, alt(30, 120)), arm2: [-20, 78] })}${wet(60)}`),
    // 2 철물점 문간의 남자
    SC([2], [2], 'night', [0.5, 0.4], () => `${porch()}${aura(260, 200, 300, 0.5)}${bob(650, 625, 1.65, { n: 1, cig: CIG, mood: 'smile', mouth: 'open', lean: -5, arm: [48, 30], arm2: [-10, 60], feet: [[-10, 0], [34, 0]] }, -1)}${cop(330, 645, 1.7, { view: 'q', arm: [30, 70], hold: G(0, 0, bat, 1, 1, 150), arm2: [-16, 84] })}${wet(26)}`),
    // 3 이십 년 전 빅 조의 식당
    SC([4], [4], 'dusk', [0.55, 0.35], () => memo(`${rect(330, 90, 260, 170, L, 6)}${line('M460,90 V260 M330,175 H590', 5)}${rect(720, 70, 200, 60, TAN, 5)}${scrib(745, 104, 150, 1, 0, K, 6)}${line('M640,-20 V90', 5)}${aura(640, 120, 170, 1)}${box('M600,122 L618,88 H662 L680,122Z', MID, 4)}${yb(480, 590, 1.5, { n: 1, pose: 'stool', hip: [-14, -84], mood: 'laugh', arm: [58, 26], arm2: [50, 34], hold: line('M0,8 V-20 M-5,-20 v-10 M0,-20 v-10 M5,-20 v-10', 3.4) })}${yj(810, 590, 1.5, { pose: 'stool', hip: [-14, -84], view: 'side', mood: 'smile', eyes: 'arc', arm: [56, 26], arm2: [50, 34] }, -1)}${box('M520,430 H770 L784,480 H506Z', L, 5)}${line('M560,480 V592 M730,480 V592', 14)}${oval(595, 432, 40, 9, L, 4)}${oval(695, 432, 40, 9, L, 4)}${steamT(595, 420, 0.7, 2, MID)}${steamT(695, 420, 0.7, 2, MID)}${cap('M575,430 q18,-20 40,0Z M676,430 q18,-20 40,0Z', MID)}`)),
    // 4 서부로 떠나며 한 약속
    SC([5], [5], 'dusk', [0.7, 0.3], () => memo(`${G(850, 470, `${rect(-40, -150, 330, 110, MID, 6)}${list(4, (i) => rect(-20 + i * 78, -130, 50, 46, L, 4))}${line('M-40,-150 H290', 12)}${[0, 60, 190, 250].map((a) => dot(a, -22, 20, K) + dot(a, -22, 8, TAN)).join('')}`)}${line('M640,472 H1170', 7)}${T.ridge(300, TAN, 0).replace(/opacity="[^"]*"/, 'opacity="0"')}${yb(560, 620, 1.55, { n: 1, mood: 'smile', mouth: 'open', arm: [62, 16], arm2: [-20, 86], hold2: G(0, 18, rect(-30, -4, 60, 42, TAN, 4) + line('M-12,-4 q12,-18 24,0', 4)) })}${yj(790, 620, 1.55, { view: 'side', mood: 'faint', arm: [66, 14], arm2: [10, 86], hat: 'flat' }, -1)}`)),
    // 5 성냥불에 드러난 얼굴
    SC([7], [7], 'night', [0.5, 0.55], () => `${rect(-40, -20, 1280, 740, K, 0.1)}${aura(640, 420, 420, 1, TAN)}${aura(660, 440, 230, 0.8)}${bobB(520, 480, 4.6, { cig: CIG, mood: 'calm', eyes: 'low', arm: [46, 4], arm2: [12, 84], look: [0.4, 1], armU: 1 })}${G(745, 395, `${aura(0, -30, 130, 1)}${line('M4,84 L0,-4', 8)}${line('M4,82 L0,-2', 3.4, PALE)}${T.A(box('M0,-2 C-16,-14 -10,-34 0,-56 C10,-34 16,-14 0,-2Z', RED, 3), { s: [1, 0.85], o: [0, 0] })}`, 1.2)}`),
    // 6 다이아몬드 핀과 시계
    SC([8], [8], 'night', [0.6, 0.5], () => `${rect(-40, -20, 1280, 740, MID, 0.1)}${gloom(0.45)}${aura(760, 380, 400, 0.9)}${bobB(980, 440, 3.2, { cig: CIG, mood: 'smile', arm: [34, 62], arm2: [40, 70] }, -1)}${T.A(line('M958,508 v-34 M941,491 h34', 5, L), { op: [1, 0.6] })}${hand(560, 560, 1.05, PALE, -1)}${watch(540, 480, 1.75)}${line('M552,356 C620,300 720,420 880,600', 6)}${bust(cop, 200, 430, 3, { n: 1, mood: 'calm', mouth: 'open', look: [1, 0.6], arm: [30, 60], arm2: [36, 66] })}`),
    // 7 꼭 올 겁니다
    SC([10], [10], 'night', [0.55, 0.35], () => cam(1.05, 600, 350, `${porch()}${aura(760, 300, 260, 0.45)}${bob(640, 628, 1.65, { n: 1, cig: CIGL, mood: 'smile', mouth: 'open', arm: [30, 44], arm2: [52, 10], look: [0.8, 0] }, -1)}${cop(270, 650, 1.7, { n: 1, mood: 'calm', eyes: 'low', hd: 6, arm: [20, 60], arm2: [28, 56], hold: G(0, 0, bat, 1, 1, 100) })}${wet(22)}`)),
    // 8 길을 건너오는 키 큰 남자
    SC([13], [13], 'night', [0.6, 0.35], () => `${gloom(0.3)}${dim(`${shop(420, 300, { c: MID, h: 330, y: 470 })}${shop(730, 320, { c: TAN, h: 370, y: 470 })}${shop(1060, 240, { c: MID, h: 320, y: 470 })}${shop(100, 310, { c: TAN, h: 350, y: 470 })}`, 0.65)}${box('M-40,470 H1240 V730 H-40Z', MID, 5)}${lamp(930, 500, 1.1)}${shine(930, 520, 120)}${deH(720, 600, 1.25, { pose: 'walk', arm: [22, 66], arm2: [30, 66] }, -1)}${wet(46)}${cap('M-40,-20 H330 V730 H-40Z')}${rect(326, -20, 26, 740, TAN, 5)}${G(300, 1080, doll('밥', { ...B0, over: '', hat: FED(K) }).at({ view: 'back', arm2: [-12, 84] }).g, 2.7)}`),
    // 9 정말 왔구나
    SC([14], [14], 'night', [0.5, 0.35], () => `${porch()}${aura(620, 330, 330, 0.6)}${aura(775, 190, 170, 0.75, PALE)}${bob(470, 640, 1.7, { n: 1, cig: '', mood: 'laugh', arm: [70, 14], arm2: [66, -6] })}${deH(790, 645, 1.65, { n: 1, arm: [58, 20], arm2: [50, 30], hd: 6 }, -1)}${wet(24)}`),
    // 10 팔짱을 끼고 걷다
    SC([16], [16], 'night', [0.75, 0.35], () => `${gloom(0.35)}${dim(`${house(-30, 420, 220, 330, { c: MID, roof: K })}${house(230, 420, 170, 260, { c: TAN, roof: K, lit: 1 })}${house(780, 420, 180, 260, { c: TAN, roof: K })}${house(1000, 420, 240, 340, { c: MID, roof: K })}`, 0.7)}${box('M-40,420 H1240 V730 H-40Z', MID, 5)}${line('M470,420 L200,720 M740,420 L1010,720', 5)}${lamp(300, 560, 1.4)}${lamp(890, 500, 1)}${lamp(560, 440, 0.5)}${aura(690, 330, 150, 0.9)}${shine(300, 580, 120)}${G(530, 650, doll('밥', { ...B0, over: '', hat: FED(K) }).at({ view: 'back', pose: 'walk', arm: [48, 40], arm2: [-30, 86] }).g, 1.5)}${deH(630, 655, 1.5, { view: 'back', pose: 'walk', hat: FED(MID, 4), arm: [30, 80], arm2: [-28, 40] })}${wet(56)}`),
    // 11 환한 약국 앞, 멈춘 걸음
    SC([17], [17], 'night', [0.5, 0.4], () => `${gloom(0.3)}${shop(180, 860, { lit: 1, h: 590, y: 600, door: 0.5, sign: 1 })}${[270, 380, 490, 720, 830, 940].map((x, i) => G(x, 536, i % 3 === 1 ? box('M-20,0 C-46,-30 -34,-66 -12,-76 V-110 H12 V-76 C34,-66 46,-30 20,0Z', [TAN, MID, PALE][i % 3], 4) + box('M-14,-110 H14 L8,-134 H-8Z', L, 4) : rect(-22, -76, 44, 76, [TAN, MID, PALE][(i + 1) % 3], 4) + rect(-13, -96, 26, 20, L, 4))).join('')}${pave(600)}${shine(600, 640, 300)}${bob(420, 650, 1.75, { n: 1, cig: '', mood: 'wow', brow: 'mad', mouth: 'open', lean: -8, arm: [44, -20], arm2: [30, 40], feet: [[-34, 0], [16, 0]] })}${de(790, 655, 1.7, { n: 1, mood: 'calm', arm: [50, 30], arm2: [20, 80] }, -1)}`),
    // 12 순경 웰스가 보낸 쪽지
    SC([19], [19], 'night', [0.45, 0.4], () => `${rect(-40, -20, 1280, 740, PALE, 0.1)}${aura(600, 300, 520, 0.9)}${rect(60, 60, 260, 430, L, 6)}${rect(900, 60, 260, 430, L, 6)}${line('M60,280 H320 M900,280 H1160', 6)}${bobB(870, 470, 3, { cig: '', mood: 'worry', eyes: 'low', look: [0.6, 0.8], arm: [30, 60], arm2: [40, 60] }, -1)}${bust(de, 340, 420, 3.3, { n: 1, mood: 'calm', mouth: 'open', brow: 'mad', arm: [82, 34], arm2: [30, 60], look: [1, 0] })}${G(640, 520, rect(-50, -34, 100, 68, L, 5) + line('M-50,0 H50', 3, MID), 1, 1, -12)}${dot(612, 548, 25, L, 11)}`),
    // 13 가늘게 떨리는 손
    SC([22], [22], 'night', [0.5, 0.45], () => `${gloom(0.4)}${aura(600, 320, 430, 1)}${T.A(`${G(600, 300, `${rect(-190, -170, 380, 330, L, 7)}${line('M-190,-6 H190', 3, TAN)}${scrib(-150, -124, 300, 9, 31, MID, 6)}`, 1, 1, -3)}${T.pinch(420, 420, 0.75, PALE, -34, -1)}${T.pinch(780, 410, 0.75, PALE, 34)}`, { t: ['0,0', '5,-3'] })}${line('M330,250 q-14,16 0,32 M306,240 q-20,26 0,52 M870,240 q14,16 0,32 M894,230 q20,26 0,52', 6, L)}`),
    // 14 길 건너에서 본 성냥불
    SC([23], [23], 'night', [0.75, 0.4], () => `${gloom(0.4)}${dim(`${shop(560, 330, { c: MID, h: 330, y: 480 })}${shop(900, 340, { c: TAN, h: 370, y: 480 })}${shop(230, 320, { c: TAN, h: 350, y: 480 })}`, 0.75)}${box('M-40,480 H1240 V730 H-40Z', MID, 5)}${aura(735, 395, 170, 1)}${bob(715, 484, 0.7, { cig: CIG, arm: [22, -8], arm2: [28, -4] })}${G(738, 372, box('M0,8 C-6,2 -4,-8 0,-16 C4,-8 6,2 0,8Z', RED, 2))}${shine(735, 510, 90)}${wet(54)}${aura(310, 330, 260, 0.45)}${bust(cop, 310, 480, 3.5, { n: 1, mood: 'sad', eyes: 'low', look: [1, 0.2], hd: 6, arm: [30, 62], arm2: [36, 66] })}`),
  ];
};
