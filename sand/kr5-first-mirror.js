// 거울을 처음 본 날. ko·en: 단계마다 시작하는 본문 줄 번호
// 남편 — 껑충하고 등이 굽음, 긴 얼굴에 까치집 같은 수염, 옆으로 쓰러진 상투, 무릎에 기운 헝겊
// 아내 — 작고 동글동글, 볼이 빵빵, 주먹만 한 쪽머리에 긴 붉은 비녀, 흰 앞치마
// 원님 — 배불뚝이에 목이 없음, 매부리코, 두 갈래로 늘어진 콧수염, 뒤로 젖혀진 사모
// 꼬마 — 큰 머리에 봉긋한 앞머리, 양 갈래로 땋은 짧은 머리에 붉은 댕기, 빠진 앞니
import korea from './kit-korea.js';
export default (k) => {
  const { K, L, RED, A, when, N, G, P, cut, house, hills, ground, star, cloud, pine } = k;
  const q = korea(k, { view: 'front' });
  const ln = (d, w = 6, c = K) => P(d, `fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
  const dot = (x, y, r, c = K) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const wh = (d, w = 3, c = K) => P(d, `fill="${L}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"`);
  const g = (s) => `<g fill="${K}">${s}</g>`;
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  // 앞얼굴(살짝 오른쪽을 봄, 밝은 살). f 얼굴 윤곽, ey 눈·눈썹, mo 입, fo 그 밖의 kit.head 옵션
  const FR = { base: 'round', fat: 'wide', hook: 'hollow', long: 'egg', jaw: 'wide', pug: 'round', old: 'round', kid: 'kid' };
  const EY = { dot: ['dot', 'soft'], happy: ['happy', 'soft'], shut: ['shut', 'soft'], wide: ['wide', 'up'], angry: ['dot', 'angry'], sad: ['dot', 'sad'], old: ['happy', 'white'] };
  const MO = { smile: 'smile', talk: 'open', sad: 'sad', big: 'laugh', flat: 'flat', oh: 'oh' };
  const faceOf = ({ f = 'base', ey = 'dot', mo = 'smile', fo = {}, back = '', chin = '', hat = '' } = {}) => k.head({ view: 'front', face: FR[f], eyes: EY[ey][0], brow: EY[ey][1], mouth: MO[mo], ...fo }, { back, front: chin, hat });
  // 사람: 발끝이 원점. L1 다리 길이, T 몸통 길이, sh 어깨·be 배 너비, bf 앞으로 나온 배, 팔(arm, arm2)은 어깨에서 손까지 [가로, 세로]
  const fig = (o = {}) => {
    const { fs = 1.2, sx = 1, hd = 0, T = 98, sh = 26, be = 34, bf = 0, nk = 6, wear = 'pants', sk = 62, aw = 16, al = 92, bend = 1, arm = [44, 30], arm2, sl = 0, hold = '', hr = 0, hold2 = '', lean = 0, sit, walk, pat = '', low = '', hx = 2, foot = 1 } = o;
    const L1 = sit ? 34 : o.L1 || 96, w = wear === 'pants' ? be : be * 0.9;
    const armOf = (a, s, it, r) => {
      const h = [s[0] + a[0], s[1] + a[1]], d = Math.min(Math.hypot(...a), al - 1) || 1, m = Math.sqrt(Math.max(0, (al * al - d * d) / 4)), e = [s[0] + a[0] / 2 - (a[1] / d) * m * bend, s[1] + a[1] / 2 + (a[0] / d) * m * bend].map((v) => +v.toFixed(1));
      const d1 = `M${s} L${e} L${h}`;
      return `${sl ? P(`M${e[0]},${e[1] - aw / 2} L${h[0]},${h[1] - aw / 2} L${h[0] - 3},${h[1] + sl} Q${(e[0] + h[0]) / 2},${Math.max(e[1], h[1]) + sl * 1.15} ${e[0] - 4},${e[1] + aw / 2}Z`, `stroke="${L}" stroke-width="2.5"`) : ''}${ln(d1, aw + 5, L)}${it ? G(h[0], h[1], it, 1, 1, r) : ''}${ln(d1, aw)}${k.fist(h[0], h[1], aw * 0.66)}`;
    };
    const S = [6, -T + 14], S2 = [-10, -T + 14];
    const up = `${arm2 ? armOf(arm2, S2, hold2, 0) : ''}${k.lit(P(`M-9,${-T - nk - 6} h20 v${nk + 14} h-20Z`))}${P(`M${-sh * 0.95},${-T + 6} C${-be * 1.2},${-T * 0.7} ${-w * 1.12},${-T * 0.25} ${-w},8 L${w},8 C${w * 1.12 + bf},${-T * 0.2} ${w * 1.05 + bf},${-T * 0.7} ${sh * 0.75},${-T + 6} Q0,${-T - 8} ${-sh * 0.95},${-T + 6}Z`)}${cut(`M5,${-T + 2} L-7,${-T + 32} M5,${-T + 2} L19,${-T + 28}`, 3)}${pat}`;
    // 손이 얼굴 위에 올 때만 팔을 얼굴 앞에 그림
    const hed = `<g transform="translate(${hx},${-T - nk - 18 * fs}) rotate(${hd}) scale(${fs * sx},${fs})">${faceOf(o)}</g>`, ar = armOf(arm, S, hold, hr), top = Math.hypot(S[0] + arm[0] - hx, S[1] + arm[1] + T + nk + 18 * fs) < 30 * fs ? hed + ar : ar + hed;
    const toe = (x, n = 1) => P(`M${x - 10},-13 h20 v3 q12,3 9,10 h-29Z`);
    let dn;
    if (sit) dn = wear === 'skirt' ? P(`M${-w},-40 C${-sk},-34 ${-sk - 24},-8 ${-sk - 18},0 H${sk + 18} C${sk + 22},-10 ${sk},-34 ${w},-40Z`) : P(`M${-w},-42 C${-w - 34},-32 ${-w - 34},-4 ${-w - 20},0 H${w + 34} C${w + 48},-8 ${w + 38},-32 ${w + 14},-34 L${w},-42Z`) + cut(`M${-w},-10 C0,-28 20,-24 ${w + 14},-8`, 3);
    else if (wear === 'pants') {
      const v = Math.max(w, 30), leg = (x) => P(`M${x * 0.8 - w * 0.6},${-L1 - 4} C${x - v * 0.7},${-L1 * 0.5} ${x - v * 0.62},-26 ${x - 11},-14 H${x + 11} C${x + v * 0.62},-26 ${x + v * 0.7},${-L1 * 0.5} ${x * 0.8 + w * 0.6},${-L1 - 4}Z`) + toe(x) + cut(`M${x - 12},-15 h24`, 3);
      dn = walk ? A(leg(0), { o: [0, -L1], r: [17, -15] }) + A(leg(0), { o: [0, -L1], r: [-17, 15] }) : leg(-v * 0.62) + leg(v * 0.62);
    } else { const hem = wear === 'skirt' ? 3 : 14; dn = (foot ? (walk ? A(toe(-sk * 0.4), { t: [[-10, 0], [16, 0]] }) + A(toe(sk * 0.3), { t: [[14, 0], [-10, 0]] }) : toe(-sk * 0.35) + toe(sk * 0.35)) : '') + P(`M${-w},${-L1 - 4} C${-w - 14},${-L1 * 0.7} ${-sk},${-L1 * 0.4} ${-sk},${-hem} Q0,${-hem + 8} ${sk},${-hem} C${sk},${-L1 * 0.4} ${w + 14},${-L1 * 0.7} ${w},${-L1 - 4}Z`); }
    return g(`${dn}${low}<g transform="translate(0,${-L1}) rotate(${lean})">${up}${top}${cut(`M${-w},4 H${w}`, 3)}</g>`);
  };
  const skinLn = (d, w) => ln(d, w + 9) + ln(d, w, L); // 밝은 손가락(굵은 선에 짙은 테)
  // 얼굴(전신과 거울 속이 같은 얼굴)
  const HE = { f: 'long', fo: { nose: 'big', brow: 'thick', stache: 'M6,10 q-6,-4 -12,3 M10,10 q6,-4 12,3' }, hat: P('M0,-27 C-8,-48 -24,-56 -36,-50 C-36,-38 -22,-32 -6,-24Z') + cut('M-12,-32 L4,-31', 3), chin: P('M-19,0 L-29,10 L-19,14 L-29,27 L-16,29 L-18,45 L-4,37 L3,52 L11,38 L24,46 L22,31 L35,30 L25,15 L34,10 L25,0 C24,12 20,24 8,25 C-6,25 -16,14 -19,0Z') };
  const SHE = { f: 'fat', fo: { hair: 'plain', blush: true, nose: 'snub' }, back: dot(-27, 13, 14) + P('M-48,0 l42,20 l-3,6 l-42,-20Z', `fill="${RED}"`) };
  const LORD = { f: 'hook', fo: { face: 'wide', nose: 'hook', brow: 'thick', cheek: true, stache: 'M7,10 C0,8 -7,16 -11,36 M9,10 C16,8 22,16 26,36' }, hat: `<g transform="rotate(-6)">${P('M-26,-8 C-31,-32 -28,-68 -4,-69 C14,-70 18,-54 18,-44 C30,-40 34,-24 31,-9 Q3,-18 -26,-8Z') + cut('M-26,-15 Q3,-25 31,-16 M-22,-40 Q0,-50 18,-43', 2.6) + ln('M-24,-34 L-42,-40 M26,-34 L46,-40', 4) + '<ellipse cx="-55" cy="-40" rx="17" ry="8.5" transform="rotate(-6,-55,-40)"/><ellipse cx="59" cy="-40" rx="17" ry="8.5" transform="rotate(6,59,-40)"/>'}</g>` };
  const KID = { f: 'kid', fo: { hair: 'kid', blush: true, nose: 'snub' }, back: [-1, 1].map((s) => G(3, 0, ln('M20,4 C36,8 40,20 35,32', 10) + P('M30,30 l14,-2 l4,16 l-20,4Z', `fill="${RED}"`), 1, s)).join('') };
  const gap = (o) => (!o.mo || o.mo === 'big' || o.mo === 'smile' ? { fo: { ...KID.fo, mouth: 'laugh', onFace: P('M2,12 h4 v4 h-4Z M10,12 h4 v4 h-4Z', `fill="${L}"`) } } : {});
  const he = (o = {}) => fig({ ...HE, fs: 1.15, L1: 112, T: 104, sh: 21, be: 24, lean: 9, nk: 10, aw: 14, al: 104, hd: -6, low: wh('M14,-66 h18 v18 h-18Z', 2.5), ...o });
  const she = (o = {}) => fig({ ...SHE, fs: 1.42, L1: 108, T: 56, sh: 30, be: 34, nk: 0, wear: 'skirt', sk: 76, aw: 17, al: 76, low: wh('M-20,-104 H34 C46,-70 50,-44 48,-26 Q14,-16 -28,-26 C-30,-60 -26,-84 -20,-104Z', 3) + ln('M-10,-62 h22 v18 h-22Z', 3), ...o });
  const lord = (o = {}) => fig({ ...LORD, fs: 1.3, L1: 104, T: 104, sh: 38, be: 56, bf: 22, nk: -14, wear: 'coat', sk: 66, aw: 20, al: 88, sl: 34, pat: cut('M-20,-70 h42 v38 h-42Z M-10,-42 q10,-20 22,-18', 3) + cut('M-54,-18 Q10,-4 74,-20', 6), ...o });
  const kid = (o = {}) => fig({ ...KID, fs: 1.7, L1: 46, T: 54, sh: 20, be: 22, nk: 0, aw: 13, al: 60, ...gap(o), ...o });
  // 거울 속 얼굴: 좌우가 뒤집힘
  const FM = { happy: ['happy', 'big'], wide: ['wide', 'oh'], angry: ['angry', 'sad'], dot: ['dot', 'flat'] };
  const FF = (X, m, s) => G(3 * s, 0, faceOf({ ...X, ey: FM[m][0], mo: FM[m][1], ...(X === KID ? gap({ mo: FM[m][1] }) : {}) }), s, -1);
  // 둥근 거울: 테두리·속·비친 얼굴
  const mir = (x, y, r, who) => G(x, y, `${dot(0, 0, r + 26, L)}${dot(0, 0, r + 18)}${`<circle r="${r + 9}" fill="none" stroke="${L}" stroke-width="3" stroke-dasharray="3 14"/>`}${dot(0, 0, r, L)}<clipPath id="mc${x}-${r}"><circle r="${r - 2}"/></clipPath><g clip-path="url(#mc${x}-${r})">${who}</g>${ln(`M${-r * 0.8},${-r * 0.34} Q${-r * 0.7},${-r * 0.62} ${-r * 0.44},${-r * 0.76}`, 5, '#b9a48c')}`);
  // 거울을 쥔 두 손(가까이)
  const hands = (y, d) => [-1, 1].map((s) => G(600 + s * d, y, `${P('M44,70 C70,100 130,160 160,330 H-30 C-40,220 -40,150 -14,84Z', `fill="${K}" stroke="${L}" stroke-width="4"`)}${k.lit(P('M-8,-44 C20,-52 42,-20 44,20 C46,60 48,80 40,96 L-12,92 C-22,60 -20,0 -8,-44Z'), 5)}${rep(4, (i) => skinLn(`M${6 - i * 2},${-32 + i * 22} L${-42},${-38 + i * 22}`, 17))}`, 1, s)).join('');
  const comb = (x, y, s, rot = 0) => G(x, y, `${g(P('M-80,14 C-80,-70 80,-70 80,14Z') + rep(14, (i) => P(`M${-78 + i * 11.5},8 h7 v${24 + Math.round(Math.sin((i + 0.5) / 4.46) * 14)} h-7Z`)))}${cut('M-60,0 C-52,-38 52,-38 60,0', 4)}${dot(0, -18, 7, RED)}`, s, 1, rot);
  const rays = (x, y, r, n = 10, l = 34, w = 7) => ln(rep(n, (i) => { const a = (i / n) * 6.283 + 0.2; return `M${(x + Math.cos(a) * r).toFixed(0)},${(y + Math.sin(a) * r).toFixed(0)} L${(x + Math.cos(a) * (r + l)).toFixed(0)},${(y + Math.sin(a) * (r + l)).toFixed(0)} `; }), w);
  const half = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r * 1.5}" fill="#fff3c8" opacity=".25"/>${G(x, y, P(`M${-r},0 A${r},${r} 0 0 1 ${r},0Z`, 'fill="#fffae4"'), 1, 1, -24)}`;
  // 마루에 앉은 부부의 뒷모습
  const heBack = (hd = 0) => g(`${P('M-58,0 C-70,-80 -50,-150 -22,-166 H22 C50,-150 70,-80 58,0Z')}${P('M-9,-186 h18 v28 h-18Z')}<g transform="rotate(${hd},0,-190)">${dot(0, -212, 30)}${P('M0,-238 C-4,-262 -30,-272 -40,-262 C-36,-248 -22,-238 -4,-234Z')}${P('M-30,-206 L-42,-190 L-28,-188 L-30,-170 L-8,-182 L8,-172 L14,-184 L30,-172 L28,-190 L42,-192 L30,-206Z')}${cut('M-14,-236 L8,-238', 3)}</g>${cut('M-18,-160 Q0,-148 18,-160 M0,-130 V-10 M-56,-40 H56', 3)}`);
  const sheBack = (up) => g(`${P('M-92,0 C-90,-60 -50,-84 -36,-92 H36 C50,-84 90,-60 92,0Z')}${P('M-38,-88 C-46,-120 -36,-138 -24,-144 H24 C36,-138 46,-120 38,-88Z')}${cut('M-38,-90 H38 M-20,-82 C-34,-50 -40,-26 -42,-4 M20,-82 C34,-50 40,-26 42,-4 M0,-82 V-4', 3)}${dot(0, -172, 36)}${P('M-34,-160 h68 v5 h-68Z', `fill="${RED}"`)}<circle cx="0" cy="-156" r="17" fill="${K}" stroke="${L}" stroke-width="3"/>${cut('M0,-206 V-176', 3)}${up ? ln('M30,-132 L70,-176 L96,-226', 22, L) + ln('M30,-132 L70,-176 L96,-226', 16) + k.fist(98, -232, 12) : ''}`);
  return [
    // 깊은 산골, 손톱만 한 집
    { ko: [0], en: [0], sky: 'day', light: [0.5, 0.3], draw: () => `${dot(860, 120, 44, L)}${q.peaks(0.24, 640)}${P('M-40,300 C80,230 180,330 300,470 C380,560 460,600 560,620 V715 H-40Z M1240,240 C1100,210 1000,340 900,460 C820,560 740,600 640,620 V715 H1240Z', `fill="${K}" opacity=".62"`)}${P('M-40,560 C200,580 380,600 560,604 C760,604 1000,580 1240,540 V715 H-40Z', `fill="${K}"`)}${rep(7, (i) => pine(40 + i * 62, 590 + i * 3, 1.25 - i * 0.12))}${rep(6, (i) => pine(1170 - i * 70, 570 + i * 6, 1.4 - i * 0.14))}
${G(610, 606, q.hut(), 0.72)}${A(ln('M640,482 C626,450 660,430 640,392 C628,366 650,350 644,326', 9, '#7d6a58'), { t: [[0, 0], [6, -6]] })}${G(724, 608, he(), 0.3)}${G(752, 608, she(), 0.3, -1)}` },
    // 마루에 앉아 보름달을 봄(뒷모습)
    { ko: [1, 3], en: [2, 3], sky: 'night', light: [0.68, 0.28], draw: () => `<circle cx="830" cy="220" r="220" fill="#fff3c8" opacity=".25"/>${dot(830, 220, 142, '#fffae4')}${star(480, 110)}${star(590, 210, 0.7)}${star(1110, 190)}${star(330, 180, 0.6)}${hills(0.16, 0.34)}${P('M-40,-20 H1240 V46 C900,64 300,64 -40,46Z', `fill="${K}"`)}${cut(rep(16, (i) => `M${20 + i * 78},0 v44 `), 4)}<g fill="${K}">${P('M70,40 h44 v560 h-44Z M1100,40 h44 v560 h-44Z')}</g>${ground('M-40,560 H1240 V715 H-40Z')}${cut('M-40,574 H1240 M160,574 V715 M420,574 V715 M680,574 V715 M940,574 V715', 4)}
${G(360, 566, heBack(when(1, '1') ? 10 : -6), 1.3)}${G(270, 566, q.bundle(), 0)}${N('남편', 360, 210)}${G(570, 566, sheBack(when(1, '1')), 1.3)}${N('아내', 566, 292)}${G(180, 566, q.bundle(), 1)}` },
    // 서울 기와지붕 너머 반달(멀리)
    { ko: [5, 7], en: [5, 5], sky: 'night', light: [0.66, 0.28], draw: () => `${star(180, 90)}${star(420, 60, 0.7)}${star(1080, 90, 0.8)}${when(1, half(790, 170, 96)) || cloud(790, 180, 2.1, 0.6) + cloud(700, 130, 1.3, 0.5)}<g opacity=".3">${G(600, 420, q.palace(), 0.62)}${G(180, 430, q.giwa(), 0.55)}${G(1040, 430, q.giwa(), 0.6)}</g><g opacity=".62">${G(120, 500, q.giwa({ lit: true }), 0.75)}${G(520, 500, q.giwa(), 0.7)}${G(1130, 500, q.giwa(), 0.85)}</g>
${G(940, 604, q.gate({ wall: true }), 1.15)}${ground('M-40,596 H1240 V715 H-40Z')}${G(330, 640, q.halo(he({ hd: -26, back: '', arm: [30, -40], pat: G(-34, -34, q.bundle(), 0.8) })), 1.05)}${N('남편', 336, 316)}` },
    // 반달과 똑 닮은 머리빗(얼굴 가까이)
    { ko: [8], en: [6], sky: 'night', light: [0.7, 0.35], draw: () => `${half(1010, 200, 130)}${star(640, 90)}${star(1130, 420, 0.8)}${star(560, 330, 0.6)}${rays(700, 230, 150, 9, 30)}${G(230, 960, he({ lean: 0, hd: -8, ey: 'happy', mo: 'smile', arm: [142, -22], al: 152, hold: comb(10, -10, 0.52, -24) }), 3.1)}${N('남편', 300, 120)}` },
    // 발을 동동 구르는 아내
    { ko: [9, 10], en: [7, 8], sky: 'dawn', light: [0.42, 0.42], draw: () => `${q.giwaRoom(40, 1160, 120)}${ground('M-40,580 H1240 V715 H-40Z')}${G(1010, 582, he({ lean: 20, hd: 16, ey: 'sad', mo: 'sad', arm: [10, -70], pat: '' }), 1.05, -1)}${N('남편', 960, 262)}
${G(440, 582, A(she({ ey: 'angry', mo: when(1, '1') ? 'big' : 'sad', hd: -8, arm: when(1, '1') ? [52, -62] : [50, 14], arm2: when(1, '1') ? [-46, -62] : [-50, 14] }), { t: [[0, 0], [0, -20]] }), 1.75)}${N('아내', 440, 146)}${ln('M296,566 l-40,-10 M300,538 l-32,-24 M584,566 l40,-10 M580,538 l32,-24', 9)}${when(1, `<circle cx="650" cy="250" r="84" fill="none" stroke="${K}" stroke-width="8" stroke-dasharray="18 13"/>`)}${comb(740, 546, 0.72, 14)}` },
    // 다시 고개를 넘어, 등에 진 거울이 달처럼 반짝
    { ko: [11], en: [9], sky: 'dusk', light: [0.5, 0.35], draw: () => `${q.peaks(0.18, 560)}${P('M-40,650 C160,640 380,560 600,470 C760,406 960,440 1240,610 V715 H-40Z', `fill="${K}"`)}${cut('M-40,700 C240,690 440,600 660,530 C820,490 1000,540 1200,670', 5)}${pine(1040, 560, 1.7)}${pine(210, 640, 1.2)}${G(395, 596, q.cairn(), 0.7)}
${rays(585, 268, 112, 13, 36)}${G(660, 452, he({ walk: true, lean: 16, hd: -10, ey: 'happy', arm: [40, 30] }), 1.0)}${dot(585, 268, 92, L)}${dot(585, 268, 86)}${dot(585, 268, 68, L)}${ln('M555,290 L600,232 M580,306 L622,256', 7)}${ln('M640,220 L676,300', 8)}` },
    // 거울 속에서 노려보는 여자(아내 눈으로)
    { ko: [12, 13], en: [10, 10], sky: 'day', light: [0.5, 0.42], draw: () => `${ground('M-40,630 H1240 V715 H-40Z')}${mir(600, 316, 236, G(-14, 10, FF(SHE, when(1, '1') ? 'angry' : 'wide', 6.2)))}${hands(420, 262)}${N('아내', 600, 60)}` },
    // 웬 시커먼 사내 / 코를 맞댄 말다툼
    { ko: [14, 15], en: [11, 11], sky: 'day', light: [0.5, 0.42], draw: () => `${when(0, `${ground('M-40,630 H1240 V715 H-40Z')}${mir(600, 316, 236, G(0, 12, FF(HE, 'wide', 4.2)))}${hands(420, 262)}${N('남편', 600, 60)}`, 1)}
${when(1, `${G(270, 800, A(she({ ey: 'angry', mo: 'big', lean: 8, hd: -4, arm: [70, -14] }), { r: [-1.5, 1.5] }), 2.6)}${G(930, 960, A(he({ ey: 'angry', mo: 'big', lean: 10, hd: 0, arm: [86, 10] }), { r: [1.5, -1.5] }), 2.5, -1)}${mir(560, 470, 84, ln('M-34,26 L12,-40 M-4,42 L38,-14', 8))}${ln('M600,90 l0,54 M556,106 l18,44 M644,106 l-18,44', 10)}${N('아내', 290, 226)}${N('남편', 850, 120)}`)}` },
    // 관아: 높다란 마루 위 원님(아래에서 올려다봄)
    { ko: [17, 18, 19], en: [12, 12, 13], sky: 'day', light: [0.5, 0.35], draw: () => `${G(640, 610, q.office(), 2.05)}${G(640, 476, q.halo(lord({ sit: true, wear: 'pants', mo: when(2, '1') ? 'talk' : 'flat', arm: when(2, '1') ? [84, 6] : [40, 40] })), 1.35, -1)}${N('원님', 630, 172)}${ground('M-40,606 H1240 V715 H-40Z')}
${G(230, 640, q.halo(she({ ey: 'angry', mo: 'talk', hd: -12, arm: [66, -34] })), 1.25)}${N('아내', 236, 322)}${G(95, 640, q.halo(he({ ey: 'angry', mo: 'sad', arm: [24, -30] })), 0.95)}${N('남편', 90, 324)}${G(350, 440, `${dot(0, 0, 46, L)}${dot(0, 0, 40)}${dot(0, 0, 30, L)}${ln('M-12,10 L8,-16', 5)}`)}` },
    // 거울 속 점잖은 사람
    { ko: [20], en: [14], sky: 'day', light: [0.5, 0.42], draw: () => `${ground('M-40,630 H1240 V715 H-40Z')}${mir(600, 316, 236, G(0, 60, FF(LORD, 'dot', 3.4)))}${hands(430, 262)}${N('원님', 600, 60)}` },
    // 새 원님께 인사: 거울 속 사람도 꾸벅
    { ko: [21, 22], en: [15, 16], sky: 'day', light: [0.6, 0.4], draw: () => { const bow = when(1, '1'), o = bow ? { lean: 62, hd: -24, arm: [40, 60], arm2: [30, 60], ey: 'shut', mo: 'flat' } : { lean: 4, ey: 'wide', mo: 'big', arm: [50, -50], arm2: [-50, -50] }; return `${ground('M-40,592 H1240 V715 H-40Z')}${P('M800,596 L830,552 H1010 L1040,596Z', `fill="${K}"`)}<clipPath id="fm"><circle cx="920" cy="316" r="222"/></clipPath>${mir(920, 316, 224, '')}<g clip-path="url(#fm)">${G(1000, 600, lord(o), 1.65, -1)}</g>${G(330, 596, lord(o), 1.75)}${N('원님', bow ? 560 : 330, bow ? 300 : 110)}`; } },
    // 꼬마: 제가 웃으면 얘도 웃는걸요
    { ko: [23, 24], en: [17, 18], sky: 'day', light: [0.5, 0.4], draw: () => `${ground('M-40,640 H1240 V715 H-40Z')}${mir(590, 320, 196, when(0, G(0, 10, FF(KID, 'happy', 3.9)), 1) || G(-84, 78, FF(KID, 'happy', 2.8)) + G(74, 6, FF(LORD, 'wide', 2.4)))}
${G(190, 740, A(kid({ ey: 'happy', mo: 'big', hd: -6, arm: [50, -26] }), { t: [[0, 0], [0, -5]] }), 2.9)}${N('꼬마', 190, 200)}${G(1010, 850, lord({ ey: 'wide', mo: when(1, '1') ? 'big' : 'flat', hd: when(1, '1') ? 6 : 0, arm: when(1, '1') ? [48, -44] : [40, 40] }), 2.2, -1)}${N('원님', 960, 150)}` },
    // 화난 여자가 나였네요
    { ko: [25, 26], en: [18, 19], sky: 'day', light: [0.5, 0.35], draw: () => `${ground('M-40,592 H1240 V715 H-40Z')}${G(200, 588, q.gate(), 1.05)}${G(520, 600, A(she({ ey: 'happy', mo: 'big', lean: when(1, '1') ? 6 : -4, hd: -10, arm: when(1, '1') ? [44, 20] : [20, -26], arm2: when(1, '1') ? null : [-40, 10] }), { t: [[0, 0], [0, -6]] }), 1.65)}${N('아내', 520, 170)}
${G(860, 600, A(he({ ey: 'happy', mo: 'big', lean: when(1, '1') ? -14 : 8, hd: when(1, '1') ? -16 : 0, arm: when(1, '1') ? [26, 56] : [40, 30], arm2: when(1, '1') ? [-40, -70] : null }), { r: [-1.5, 1.5], o: [0, 0] }), 1.5, -1)}${N('남편', when(1, '1') ? 900 : 830, 144)}${mir(690, 540, 40, ln('M-14,12 L8,-16', 5))}` },
    // 거울 속에서 활짝 웃는 네 얼굴
    { ko: [27], en: [20], sky: 'dawn', light: [0.5, 0.42], draw: () => `${ground('M-40,650 H1240 V715 H-40Z')}${rays(600, 322, 298, 20, 40, 9)}${mir(600, 322, 262, G(-112, -96, FF(HE, 'happy', 2.7)) + G(84, -46, FF(LORD, 'happy', 2.2)) + G(-98, 116, FF(SHE, 'happy', 2.9)) + G(96, 124, FF(KID, 'happy', 2.8)))}` },
    // 달 같은 거울을 기둥에 걸고
    { ko: [28], en: [21], sky: 'late', light: [0.7, 0.3], draw: () => `${dot(980, 200, 96, '#fffae4')}${star(560, 120, 0.7)}${star(760, 90)}${hills(0.16, 0.34)}${P('M-40,-20 H1240 V46 C900,64 300,64 -40,46Z', `fill="${K}"`)}${cut(rep(16, (i) => `M${20 + i * 78},0 v44 `), 4)}${P('M250,40 h48 v560 h-48Z', `fill="${K}"`)}${ground('M-40,560 H1240 V715 H-40Z')}${cut('M-40,574 H1240 M160,574 V715 M420,574 V715 M680,574 V715 M940,574 V715', 4)}${mir(274, 240, 84, ln('M-34,26 L12,-40 M-4,42 L38,-14', 8))}${G(600, 566, heBack(9), 1.3)}${G(770, 566, sheBack(), 1.3)}` },
  ];
};
