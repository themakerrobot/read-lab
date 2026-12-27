// 아이반호 6화. ko·en: 단계마다 시작하는 본문 줄 번호(두 언어가 같음). 토르킬스톤 성 안, 저마다 갇힌 사람들
// 프롱 드 뵈프 — 황소처럼 굵은 목, 붙은 눈썹, 황소 머리 무늬 / 나머지는 1~5화와 같은 모습 / 수도사로 꾸민 왐바는 마지막 칸에만
import shake from './kit-shake.js';
export default (k) => {
  const S = shake(k), T = S, { K, L, RED, G, P, TAN, MID, PALE, line, box, cap, rect, dot, list, dim, SC, dr, round, alt, tube, bust, aura, gloom, HT, man, lady, friar, archG, blocksS, crenel } = S;
  const S1 = (n, sky, light, f) => SC([n], [n], sky, light, f);
  const f1 = (v) => +v.toFixed(1);
  const clipU = { n: 0 };
  const clip = (d, g) => { const id = `iv${clipU.n++}`; return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${g}</g>`; };
  const wash = (c, o = 1, y = 760) => P(`M-40,-20 H1240 V${y} H-40Z`, `fill="${c}" opacity="${o}"`);
  const cobb = (y, c = PALE, o = 1) => `${box(`M-40,${y} H1240 V900 H-40Z`, c, 5)}${dim(line(list(28, (i) => `M${((i * 197) % 1220) - 20},${y + 20 + ((i * 43) % 190)} q14,-9 28,0 `), 3, c === MID || c === K ? TAN : MID), o)}`;
  const stoneR = (y = 590, c = TAN, f = MID) => `${blocksS(c, y, MID, 0.7)}${cobb(y, f, 0.8)}`;
  const gwin = (x, y, w, h, night = 0, g = '') => `${archG(x, y, w + 26, h + 24, PALE, 5)}${archG(x, y, w, h, night ? K : L, 5)}${g ? clip(`M${x - w / 2},${y} V${f1(y - h * 0.62)} Q${x - w / 2},${f1(y - h * 0.88)} ${x},${y - h} Q${x + w / 2},${f1(y - h * 0.88)} ${x + w / 2},${f1(y - h * 0.62)} V${y}Z`, g) : ''}${rect(x - w / 2 - 22, y - 4, w + 44, 15, PALE, 4.4)}`;
  const wav = (x, y, s = 1, r = 0, c = L) => G(x, y, line('M0,-18 Q14,0 0,18 M18,-32 Q42,0 18,32 M38,-46 Q70,0 38,46', 6, c), s, 1, r);
  const cndS = (x, y, s = 1, on = 1) => `${on ? aura(x, y - 70 * s, 150 * s, 0.85) : ''}${G(x, y, `${box('M-26,0 Q0,-10 26,0 L20,7 H-20Z', TAN, 3.4)}${rect(-6, -46, 12, 46, L, 3)}${on ? S.flameS(0, -48, 0.6) : line('M0,-46 v-7 M0,-60 q10,-14 0,-26 q-8,-12 2,-24', 3, MID)}`, s)}`;
  // 갑옷: 사슬 갑옷(짧은 튜닉) 위에 저마다 다른 겉옷과 무늬. 투구는 앞뒤가 다른 원통 투구
  const BRD = (c = PALE, ln = 1, h = 29) => { const m = f1((h - 27) * 0.5 + 14); return `<path d="M-20,3 C-18,12 -9,${m - 5} -4,${m - 5} Q6,${m - 9} 16,${m - 5} C20,${m - 5} 25,11 27,3 C29,20 24,${h + 3} 17,${h + 8} ${ln ? `L13,${h + 28} L6,${h + 11} L0,${h + 28} L-4,${h + 8}` : `Q6,${h + 14} -4,${h + 8}`} C-15,${h + 3} -22,20 -20,3Z M-4,${m} Q6,${m + 7} 16,${m} Q6,${m - 3} -4,${m}Z" fill="${c}" stroke="${K}" stroke-width="3" stroke-linejoin="round" fill-rule="evenodd"/>${line(`M-12,18 q2,9 8,14 M24,18 q-2,9 -7,14`, 2, c === MID || c === K ? L : MID)}`; };
  const hb = (d, h) => { const fx = (o = {}) => (o.view === 'back' && !('hat' in o) ? { ...o, hat: h } : o), fn = (x, y, s = 1, o = {}, f = 1) => d(x, y, s, fx(o), f); fn.at = (o, f) => d.at(fx(o), f); fn.v = d.v; fn.who = d.who; fn.with = (m) => hb(d.with(m), h); return fn; };
  const MAILC = (c = TAN) => box('M-19,-101 Q3,-88 21,-101 C31,-96 33,-84 26,-76 Q3,-64 -23,-76 C-31,-84 -29,-96 -19,-101Z', c, 3.2) + line('M-18,-88 q5,5 10,0 q5,5 10,0 q5,5 10,0 q5,4 9,-1', 2, c === K || c === MID ? L : K);
  const SURC = (w, c, g = '', len = 46) => `${box(`M${-w + 3},-93 Q3,-80 ${w - 1},-93 L${w + 8},${len} Q0,${len + 12} ${-w - 6},${len}Z`, c, 3.6)}${line(`M-10,2 L-14,${len - 4} M12,2 L17,${len - 4}`, 2, c === K || c === MID || c === RED ? L : K)}${line(`M${-w - 2},-10 H${w + 4}`, 6.4)}${line(`M${-w},-10 H${w + 2}`, 2, TAN)}${G(3, -48, g)}`;
  const kn = (name, v = {}) => { const { coat = PALE, dev = '', mail = TAN, helm = '', helmB = '', slen = 46, ...r } = v, w = r.bw || 27, a = man(name, { fit: 'tunic', c: mail, c2: MID, belt: K, collar: 'none', foot: K, leg: 68, tor: 98, ...r, bw: w, hat: helm || r.hat || '', more: SURC(w, coat, dev, slen) + MAILC(mail) + (r.more || ''), overB: SURC(w, coat, dev, slen) }), fx = (o = {}) => (o.view === 'back' && (helmB || r.hatB) ? { ...o, hat: helmB || r.hatB } : o), fn = (x, y, s = 1, o = {}, f = 1) => a(x, y, s, fx(o), f); fn.at = (o, f) => a.at(fx(o), f); fn.v = a.v; fn.who = name; fn.with = (m) => kn(name, { ...v, ...m }); return fn; };
  const TCR = (c = MID, s = 1) => G(0, 0, box('M-5,-5 L-9,-22 H9 L5,-5 L22,-9 V9 L5,5 L9,22 H-9 L-5,5 L-22,9 V-9Z', c, 1.6), s);
  const BULL = (c = L, s = 1) => G(0, 0, `${line('M-10,-8 C-24,-8 -28,-18 -24,-28 M10,-8 C24,-8 28,-18 24,-28', 6, c)}${box('M-12,-12 Q0,-18 12,-12 L9,8 L6,20 H-6 L-9,8Z', c, 1)}${line('M-6,-3 h1 M5,-3 h1', 4, c === L ? K : L)}`, s);
  const CHEV = (c = MID, s = 1) => G(0, 0, line('M-18,-6 L0,-20 L18,-6 M-18,10 L0,-4 L18,10 M-18,26 L0,12 L18,26', 6, c), s);
  const SHL = (x, y, s = 1, c = PALE, dev = '', r = 0) => G(x, y, `${box('M-30,-38 Q0,-46 30,-38 V4 C28,28 12,44 0,52 C-12,44 -28,28 -30,4Z', c, 5)}${dev}`, s, 1, r);
  const BOW = (s = 1, dr = 0) => G(0, 0, `${line(`M0,-92 C34,-50 34,50 0,92`, 8)}${line(`M0,-92 C34,-50 34,50 0,92`, 3, TAN)}${line(`M0,-92 L${-dr},0 L0,92`, 2.6)}${dr ? `${line(`M${-dr},0 H64`, 4.4)}${cap('M62,-7 L82,0 L62,7Z')}` : ''}`, s);
  const STAF = (h = 190, dn = 90, top = '') => `${line(`M0,${dn} V${-(h - dn)}`, 9)}${line(`M0,${dn} V${-(h - dn)}`, 3.6, TAN)}${G(0, -(h - dn), top)}`;
  const ivB = man('아이반호', { fit: 'shirt', c: L, c2: PALE, hair: 'shag', hc: MID, bcol: K, w: 20.5, ch: 28, jaw: 0.5, bw: 26, leg: 71, belt: L });
  // 브리앙: 그을고 마른 매부리코 얼굴, 짧은 검은 머리와 수염, 눈썹을 가른 흉터, 짙은 십자를 단 흰 망토
  const SCARB = line('M14,-22 L20,-6 M13,-13 l7,-3', 2.2);
  const brV = { coat: L, dev: TCR(MID), mail: MID, hair: 'crop', hc: K, beard: 'full', thin: 1, brow2: 1, nose: 'hook', w: 21, ch: 32, jaw: 0.6, bw: 27, leg: 74, tor: 100 };
  const bri = kn('브리앙', { ...brV, cloak: L, cloakL: 185, hat: SCARB, hatB: ' ' });
  // 프롱 드 뵈프: 황소처럼 굵은 목과 넓은 턱, 붙은 눈썹, 검은 수염, 황소 머리 무늬 / 드브라시: 말아 올린 콧수염, 어깨까지 오는 곱슬머리, 겹 갈매기 무늬
  const fdV = { coat: K, dev: BULL(L), mail: MID, hair: 'shag', hc: K, beard: 'full', brow2: 1, nose: 'big', w: 28, ch: 31, jaw: 1, bw: 37, fat: 0.4, leg: 66, tor: 102, al: 44 };
  const fdb = kn('프롱드뵈프', fdV);
  const dbV = { coat: PALE, dev: CHEV(MID), mail: TAN, hair: 'part', hc: TAN, bcol: MID, beard: 'jebi goat', bc: MID, w: 20, ch: 28, jaw: 0.3, bw: 25, leg: 72, tor: 96 };
  const dbr = kn('드브라시', dbV);
  // 세드릭: 짙은 눈썹, 바랜 금빛 수염과 어깨까지 오는 머리, 떡 벌어진 어깨, 털 깃과 꼰 목걸이
  const FURC = (c = L) => `${box('M-21,-101 Q3,-86 23,-101 C38,-94 40,-78 32,-68 Q3,-54 -29,-68 C-37,-78 -35,-94 -21,-101Z', c, 3.4)}${line('M-26,-84 l5,7 M-16,-78 l4,8 M-3,-74 l1,8 M10,-75 l-1,8 M22,-79 l-4,8 M30,-85 l-5,7', 2.4, MID)}`;
  const cedV = { fit: 'tunic', c: TAN, c2: MID, belt: K, collar: 'none', hair: 'long', hc: PALE, bcol: MID, brow2: 1, hat: BRD(PALE, 1), old: 1, nose: 'big', w: 25, ch: 29, jaw: 0.8, bw: 32, fat: 0.35, leg: 62, tor: 98, foot: K, cloak: MID, cloakL: 140, more: FURC() + line('M-12,-98 Q3,-82 18,-98', 7) + line('M-12,-98 Q3,-82 18,-98', 3, PALE) };
  const ced = hb(man('세드릭', cedV), ' ');
  // 로웨나: 허리까지 오는 옅은 금빛 머리, 이마 고리의 붉은 돌, 흰 드레스와 황토 망토
  const row = lady('로웨나', { c: L, c2: L, hair: 'long', hc: PALE, bcol: MID, w: 19.5, ch: 27, bw: 21, leg: 66, neck: 'round', sash: TAN, flare: 40, foot: TAN, cloak: TAN, cloakL: 178, hat: HT.circlet(RED), more: line('M-14,-20 V-60 M20,-20 V-60', 2, TAN) });
  // 레베카: 검은 긴 머리와 뒤로 넘긴 옅은 머릿수건, 또렷한 눈썹, 밤색 드레스에 옅은 허리띠, 허리춤의 약주머니
  const RSCF = (c = PALE) => `${box('M-26,-2 C-34,-44 26,-50 27,-18 Q8,-31 -12,-14 C-17,16 -18,52 -30,86 C-44,86 -54,80 -58,74 C-46,42 -38,20 -26,-2Z', c, 3.4)}${line('M-24,-14 Q-2,-38 25,-22 M-28,20 C-30,44 -36,62 -43,78', 2, MID)}`;
  const HERBB = G(17, 0, box('M-8,0 C-14,10 -12,24 0,25 C12,24 14,10 8,0Z', TAN, 2.8) + line('M-8,1 H8', 3, L));
  const rebV = { c: MID, c2: MID, hair: 'long', hc: K, brow2: 1, w: 20, ch: 28, bw: 21, leg: 67, neck: 'round', sash: PALE, flare: 32, foot: K, hat: RSCF(), more: `${line('M-12,-84 Q3,-66 18,-84', 3, L)}${dot(3, -73, 4, PALE, 2)}${HERBB}` };
  const reb = lady('레베카', rebV);
  // 아이작: 길고 차분한 얼굴, 가슴까지 오는 흰 수염, 털 단 둥근 모자, 황토 긴 겉옷에 밤색 덧옷
  const isV = { fit: 'robe', c: TAN, lap: PALE, belt: K, collar: 'none', hair: 'bob', hc: L, bcol: MID, beard: 'tash long', bc: L, old: 1, w: 20.5, ch: 29, leg: 67, tor: 94, bw: 24, foot: K, cloak: MID, cloakL: 165, hat: `${box('M-22,-22 C-24,-50 28,-50 26,-22Z', MID, 3.4)}${box('M-29,-10 C-34,-26 -26,-30 -20,-28 Q2,-38 26,-28 C34,-28 36,-18 31,-10 Q2,-24 -29,-10Z', PALE, 3.4)}` };
  const isa = man('아이작', isV);
  // 왐바: 볏 달린 두 빛깔 모자와 방울, 큰 웃음, 짝짝이 바지, 은 팔찌
  const COCK = `${box('M-27,12 C-34,-30 -14,-40 4,-38 C22,-38 32,-24 29,-10 Q6,-24 -12,-8 C-14,0 -15,8 -16,14Z', PALE, 3.4)}${box('M2,-38 C22,-38 32,-24 29,-10 Q16,-18 2,-19Z', MID, 3)}${box('M-24,-14 L-42,-22 L-28,-30 L-40,-48 L-18,-42 L-16,-64 L2,-46 L16,-60 L18,-38 Q-6,-44 -24,-14Z', RED, 3)}${[[-42, -22], [-40, -49], [-16, -65], [17, -61]].map(([x, y]) => dot(x, y, 4.4, PALE, 2)).join('')}`;
  const wamF = friar('왐바', { c: MID, hair: 'crop', hc: MID, w: 21, ch: 26, nose: 'big', leg: 64, tor: 88, bw: 22, hat: HT.hood(MID) });
  // 거스: 뻗친 밤색 머리, 넓적한 얼굴, 털가죽 조끼, 목의 쇠고리, 물푸레 막대기
  const FLEE = `${box('M-26,-92 L-6,-97 L-2,-6 L-28,2Z M29,-92 L11,-97 L10,-6 L31,2Z', PALE, 3.2)}${line('M-20,-80 q4,6 8,0 M-22,-60 q5,6 10,0 M-22,-40 q5,6 10,0 M-22,-20 q5,6 10,0 M15,-80 q4,6 8,0 M15,-60 q5,6 10,0 M15,-40 q5,6 10,0 M15,-20 q5,6 10,0', 2.2, MID)}`;
  const RINGN = line('M-13,-98 Q3,-86 19,-98', 9) + line('M-12,-98 Q3,-87 18,-98', 4, L);
  const guV = { fit: 'tunic', c: MID, c2: TAN, belt: K, collar: 'none', hair: 'shag', hc: K, bcol: K, nose: 'big', w: 25, ch: 27, jaw: 0.9, bw: 29, leg: 59, tor: 94, foot: TAN, more: FLEE + RINGN };
  const gur = man('거스', guV);
  // 록슬리: 끝이 뒤로 늘어진 두건, 햇볕에 그은 눈가, 짧은 턱수염, 어깨의 화살통 / 두목은 얼굴이 그늘에 묻힌 모습
  const LHOOD = (c = MID) => `${box('M-26,-24 C-48,-32 -66,-20 -74,4 L-62,6 C-56,-6 -44,-10 -28,-4Z', c, 3.2)}${HT.hood(c)}`;
  const QUIV = G(-26, 10, `${line('M-6,-40 V-58 M4,-42 V-62 M14,-40 V-58', 3.4)}${[[-6, -58], [4, -62], [14, -58]].map(([x, y]) => box(`M${x},${y} l-6,-14 l6,4 l6,-4Z`, L, 2)).join('')}${box('M-14,-42 H20 L14,60 H-8Z', K, 3)}`, 1, 1, -16);
  const loV = { fit: 'tunic', c: TAN, c2: MID, belt: K, collar: 'none', hair: 'crop', hc: MID, bcol: MID, beard: 'tash goat', bc: MID, w: 21, ch: 29, jaw: 0.6, bw: 27, leg: 73, tor: 96, foot: K, back: QUIV, hat: LHOOD(), more: `${line('M-22,-92 L24,-12', 6)}${line('M-22,-92 L24,-12', 2.4, PALE)}` };
  const loc = man('록슬리', loV);
  const swine = (x, y, s = 1, f = 1, c = MID, hd = 0) => G(x, y, `${[-46, -30, 34, 50].map((a, i) => tube(`M${a},-34 L${a + (i % 2 ? alt(5, -5) : alt(-5, 5))},-5`, 8, c, 3.4)).join('')}${line('M-70,-62 q-16,-2 -12,-14 q8,-6 12,4', 4.4)}${box('M-72,-52 C-78,-88 -30,-98 10,-92 C34,-90 52,-86 62,-78 C70,-56 60,-34 34,-28 C0,-20 -62,-24 -72,-52Z', c, 5)}${line('M-58,-88 l-4,-10 M-44,-92 l-3,-11 M-28,-94 l-2,-11 M-12,-95 l0,-11 M4,-94 l2,-11 M20,-91 l3,-10', 3.6)}<g transform="rotate(${hd},48,-62)">${box('M44,-82 L52,-102 L68,-84 C82,-80 90,-68 104,-64 L108,-46 L94,-42 C78,-32 54,-32 46,-44Z', c, 4.4)}${dot(76, -68, 3.4, L)}${line('M103,-60 l3,12 M88,-46 q-4,-8 2,-12', 2.8, L)}</g>`, s, f);
  const gr = (y = 540, c = TAN, w = 20) => box(`M-40,${y} C260,${y - w} 620,${y + w} 1240,${y - w * 0.5} V900 H-40Z`, c, 5);
  const board = (y = 520, x0 = 60, x1 = 1140, c = TAN) => `${rect(x0, y, x1 - x0, 24, c, 6)}${cap(`M${x0 + 30},${y + 24} H${x1 - 30} V900 H${x0 + 30}Z`, MID)}${line(`M${x0 + 30},${y + 24} V900 M${x1 - 30},${y + 24} V900`, 6)}`;
  const horn = (x, y, s = 1, r = 0) => G(x, y, `${box('M0,-9 C40,-10 78,2 98,34 L126,20 C108,-26 60,-42 2,-22Z', PALE, 4.6)}${line('M34,-12 l-2,-16 M70,2 l12,-18', 5, MID)}${rect(-10, -24, 14, 17, TAN, 3.4)}`, s, 1, r);
  // 토르킬스톤 성: 둥근 탑과 큰 네모 아성, 해자와 다리(문 앞 바닥 가운데가 원점)
  const rtow = (x, y, w, h, c = MID, lit = 0) => { const lc = c === K || c === MID ? TAN : MID; return `${rect(x - w / 2, y - h, w, h, c, 5)}${rect(x - w / 2 - 9, y - h - 18, w + 18, 26, c, 5)}${list(4, (i) => rect(f1(x - w / 2 - 9 + i * ((w + 18 - w * 0.17) / 3)), y - h - 38, f1(w * 0.17), 22, c, 4))}${list(Math.max(1, Math.floor(h / 120)), (i) => rect(x - 5, y - h + 40 + i * 100, 10, 40, lit ? L : c === K ? TAN : K, 2.6))}${line(list(Math.floor(h / 50), (i) => `M${f1(x - w / 2 + 8 + ((i * 31) % (w * 0.4)))},${y - 24 - i * 50} h${f1(w * 0.26)} `), 2.6, lc)}`; };
  const arrw = (x, y, r = 0, s = 1) => G(x, y, `${line('M-46,0 H34', 4.6)}${cap('M32,-6 L50,0 L32,6Z')}${box('M-46,0 l-12,-8 h12 l8,8 l-8,8 h-12Z', L, 2.4)}`, s, 1, r);
  const barw = (x, y, w, h, nt = 0) => `${rect(x - w / 2 - 16, y - h - 16, w + 32, h + 32, PALE, 5)}${rect(x - w / 2, y - h, w, h, nt ? K : L, 5)}${line(list(3, (i) => `M${f1(x - w / 2 + ((i + 1) * w) / 4)},${y - h} V${y} `) + `M${x - w / 2},${y - h / 2} H${x + w / 2}`, 8, nt ? TAN : K)}`;
  const bedI = (x, y, s = 1, who = '') => G(x, y, `${rect(-240, -150, 26, 200, MID, 5)}${rect(230, -90, 24, 140, MID, 5)}${rect(-216, -60, 450, 50, L, 5)}${rect(-226, -20, 470, 30, MID, 5)}${box('M-206,-60 C-216,-96 -186,-104 -150,-100 C-116,-102 -92,-92 -100,-60Z', L, 4.4)}${who}${box('M-110,-84 C-30,-116 130,-116 228,-82 V-8 H-116Z', PALE, 5)}${line('M-70,-70 C-60,-50 -70,-30 -64,-12 M20,-86 C32,-60 22,-36 30,-12 M120,-84 C130,-58 122,-36 128,-12', 2.8, MID)}`, s);
  const bigH = (x, y, s = 1, c = MID, f = 1, r = 0) => G(x, y, `${box('M-300,-44 L-60,-40 L-56,40 L-300,50Z', c, 6)}${box('M-66,-34 C-30,-44 14,-42 40,-34 C62,-30 66,-20 58,-12 L60,-2 C62,8 56,14 48,14 C46,26 36,30 26,28 C-4,36 -40,38 -62,32Z', L, 6)}${line('M4,-20 C24,-22 46,-18 58,-12 M8,2 C26,-2 46,0 58,0 M6,20 C20,18 36,18 46,16 M-34,-36 C-10,-62 22,-66 44,-56 C38,-46 14,-44 2,-34', 5)}`, s, f, r);
  return [
    // 1 성 안에 흩어진 방들
    S1(0, 'late', [0.5, 0.35], () => `${gloom(0.1)}${rect(220, 90, 760, 540, MID, 7)}${list(8, (i) => rect(212 + i * 105, 56, 50, 38, MID, 5))}${[[270, 130, 210, 190, 0], [510, 130, 210, 190, 1], [750, 130, 190, 190, 2], [270, 370, 300, 210, 3], [620, 370, 320, 210, 4]].map(([x, y, w, h, i]) => `${rect(x, y, w, h, i === 4 ? K : TAN, 5)}${i === 4 ? aura(x + w / 2, y + h * 0.6, 120, 0.8) : aura(x + w / 2, y + h / 2, 130, 0.9)}`).join('')}${ced(375, 318, 0.55, { mood: 'angry' })}${row(615, 318, 0.55, { mood: 'sad' })}${reb(845, 318, 0.55, { mood: 'calm' })}${bedI(430, 556, 0.5, S.lie(ivB, 118, -76, 0.95, {}))}${isa(780, 576, 0.6, { mood: 'sad' })}${line('M700,380 q10,60 -6,120', 5, TAN)}${gr(640, K)}`),
    // 2 지하 감옥의 요구
    S1(2, 'night', [0.4, 0.4], () => `${S.crypt(MID)}${aura(400, 400, 360, 0.85)}${isa(340, 650, 1.65, { mood: 'worry', pose: 'stool', hip: [-10, -64], hat: isV.hat, arm: [30, 40], arm2: [36, 46] })}${rect(230, 548, 170, 18, TAN, 5)}${fdb(860, 660, 1.95, { n: 1, mood: 'shout', arm: [84, 0], arm2: [14, 74], hold: line('M0,34 V-30', 14) + line('M0,34 V-30', 6, TAN) + S.flameS(0, -30, 1.1) }, -1)}`),
    // 3 딸을 두고는 한 푼도
    S1(5, 'night', [0.4, 0.4], () => `${wash(MID)}${aura(400, 330, 460, 0.95)}${bust(isa, 370, 420, 4, { n: 1, mood: 'calm', brow: 'sad', mouth: 'open', hd: -5 })}${bust(fdb, 920, 440, 3.5, { n: 1, mood: 'glare', mouth: 'open' }, -1)}`),
    // 4 성문 밖의 나팔 소리
    S1(8, 'dusk', [0.35, 0.35], () => `${aura(300, 270, 380, 1)}${rtow(980, 700, 300, 640, MID)}${rect(700, 330, 560, 400, MID, 6)}${line('M700,410 H1240 M700,490 H1240 M700,570 H1240', 3, K)}${S.archR(1000, 640, 150, 230, K, 6)}${gr(600, PALE)}${gur(330, 650, 1.65, { mood: 'shout', mouth: 'none', arm: [44, -28], hold: horn(-6, 10, 0.85), arm2: [30, 0] })}${wav(560, 340, 1.8, -6, MID)}${loc(130, 640, 1.5, { mood: 'calm', brow: 'mad', arm: [36, 20], hold: BOW(0.95) })}`),
    // 5 다른 방의 청혼
    S1(9, 'late', [0.5, 0.4], () => `${stoneR(600, TAN, MID)}${S.arras(80, 560, 260, 430, { c: MID })}${gwin(960, 340, 120, 240, 1)}${aura(600, 330, 420, 0.95)}${dbr(400, 655, 1.8, { n: 1, mood: 'smile', mouth: 'open', arm: [78, 14], arm2: [16, 30] })}${row(820, 655, 1.8, { n: 1, mood: 'wow', mouth: 'open', arm: [16, 20], arm2: [30, 50] }, -1)}`),
    // 6 창가의 눈물, 돌아서는 발걸음
    S1(12, 'late', [0.3, 0.35], () => `${wash(MID)}${gwin(300, 560, 300, 500, 0)}${aura(300, 330, 300, 0.6)}${row(330, 670, 1.85, { mood: 'cry', eyes: 'shut', mouth: 'sad', hd: 16, tear: 1, arm: [14, -20], arm2: [22, -10] })}${rect(860, 120, 240, 520, TAN, 7)}${rect(886, 146, 188, 494, K, 5)}${dbr(900, 660, 1.6, { view: 'back', pose: 'walk', hd: 10 })}${rect(-40, 640, 1280, 200, K, 5)}`),
    // 7 탑 꼭대기 방
    S1(14, 'dusk', [0.6, 0.4], () => `${stoneR(590, MID, K)}${gwin(980, 520, 240, 430)}${aura(960, 330, 320, 0.7)}${bri(330, 660, 1.85, { n: 1, mood: 'calm', mouth: 'open', brow: 'up', arm: [80, 20], arm2: [20, 70] })}${reb(800, 655, 1.8, { n: 1, mood: 'glare', mouth: 'open', arm: [20, 40], arm2: [30, 50] }, -1)}`),
    // 8 높은 난간 위에 선 레베카
    S1(17, 'dusk', [0.35, 0.3], () => `${aura(330, 230, 420, 1)}${T.ridge(610, K, 0.6)}${list(3, (i) => T.bird(130 + i * 110, 470 - (i % 2) * 40, 0.6))}${rect(520, -20, 760, 800, MID, 7)}${line(list(9, (j) => `M520,${50 + j * 80} H1240 ${list(5, (i) => `M${600 + i * 150 + (j % 2) * 70},${50 + j * 80} v80 `)}`), 3, K)}${archG(700, 520, 330, 520, PALE, 6)}${archG(700, 520, 280, 480, K, 5)}${aura(800, 340, 200, 0.7)}${rect(470, 516, 420, 40, PALE, 6)}${line('M500,556 V610 M860,556 V610', 14, MID)}${reb(650, 518, 1.4, { n: 1, view: 'q', mood: 'glare', brow: 'mad', mouth: 'open', arm: [58, -20], arm2: [-54, -30] })}`),
    // 9 한 걸음 물러선 맹세
    S1(19, 'dusk', [0.5, 0.4], () => `${wash(MID)}${aura(560, 320, 520, 1)}${bust(reb, 300, 390, 3.7, { mood: 'calm', brow: 'mad' })}${bust(bri, 860, 420, 3.4, { n: 1, mood: 'sad', mouth: 'open', brow: 'up', hd: 12, arm: [34, -10] }, -1)}`),
    // 10 돌계단을 뛰어 내려가는 망토
    S1(21, 'late', [0.45, 0.4], () => `${wash(MID)}${line(list(8, (j) => `M-40,${40 + j * 84} H1240 ${list(8, (i) => `M${i * 170 + (j % 2) * 85 - 30},${40 + j * 84} v84 `)}`), 3, K)}${aura(480, 280, 400, 0.95)}${barw(250, 240, 110, 160)}${wav(360, 170, 1.2, 0, L)}${box(`M1240,240 H1100 ${list(9, () => 'v52 h-124 ')} V900 H1240Z`, PALE, 6)}${bri(690, 456, 1.22, { pose: 'run', mood: 'calm', brow: 'mad', lean: 4 }, -1)}`),
    // 11 네 이름이 적힌 경고장
    S1(22, 'day', [0.5, 0.45], () => `${wash(MID)}${aura(600, 320, 520, 0.9)}${box('M230,30 L960,50 L930,590 L260,600Z', L, 8)}${T.scrib(320, 100, 540, 4, 46, MID, 7)}${G(340, 420, `${STAF(110, 50)}${swine(56, 34, 0.55)}`)}${G(560, 410, COCK, 1.3)}${G(700, 420, `${BOW(0.62)}${arrw(20, 0, 0, 0.9)}`)}${SHL(850, 414, 1.35, K, '')}${line('M300,500 H420 M500,500 H620 M670,500 H770 M800,500 H900', 5, MID)}${bigH(140, 560, 1, K)}`),
    // 12 성벽 위의 웃음과 걱정
    S1(24, 'day', [0.5, 0.3], () => `${aura(600, 170, 420, 0.95)}${T.ridge(420, MID, 0.35)}${list(14, (i) => S.oak(20 + i * 92, 520 + (i % 2) * 20, 0.6, [MID, TAN][i % 2]))}${fdb(380, 640, 1.8, { n: 1, mood: 'laugh', arm: [54, 34], hold: G(6, 0, `${rect(-34, -40, 68, 82, L, 4)}${line('M-22,-22 h44 M-22,-6 h44 M-22,10 h30', 4, MID)}`), arm2: [-26, 60] })}${dbr(820, 640, 1.75, { n: 1, mood: 'worry', mouth: 'open', arm: [-44, 0], arm2: [30, 50] }, -1)}${crenel(-40, 1240, 760, 180, { c: PALE, m: 80 })}`),
    // 13 도움을 청할 편지를 어떻게 내보낼까
    S1(26, 'night', [0.5, 0.45], () => `${stoneR(600, MID, K)}${aura(600, 360, 420, 0.95)}${fdb(270, 700, 1.8, { mood: 'calm', brow: 'mad', arm: [30, -14] })}${dbr(930, 700, 1.7, { mood: 'worry', arm: [40, 30] }, -1)}${bri(700, 690, 1.65, { mood: 'calm', look: [0, 1], arm: [20, 40] }, -1)}${board(550, 60, 1140)}${G(520, 546, box('M-110,-2 L-86,-34 H90 L112,-2Z', L, 5) + T.scrib(-64, -22, 130, 2, 9, MID, 4))}${cndS(390, 552, 1.3)}`),
    // 14 성문 앞에 선 수도사
    S1(27, 'day', [0.45, 0.35], () => `${aura(420, 250, 420, 1)}${rect(640, -20, 620, 700, MID, 7)}${line(list(8, (j) => `M640,${50 + j * 80} H1240 ${list(4, (i) => `M${720 + i * 150 + (j % 2) * 70},${50 + j * 80} v80 `)}`), 3, K)}${S.archR(960, 640, 330, 520, K, 7)}${line('M850,630 V190 M905,630 V150 M960,630 V130 M1015,630 V150 M1070,630 V190 M800,280 H1120 M800,400 H1120 M800,520 H1120', 13, TAN)}${gr(610, PALE)}${wamF(440, 660, 1.9, { mood: 'smile', brow: 'up', look: [0.6, 0], arm: [40, 16], hold: STAF(190, 80, line('M0,6 V-22 M-10,-10 H10', 5)), arm2: [30, 50] })}`),
  ];
};
