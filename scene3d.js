// 3D 장면: 배경을 코드로 실시간 생성(three.js, WebGL)하고 인물 3D 그림을 땅 위에 세움
// three.js(jsDelivr 먼저, 안 되면 vendor/three 사본)와 배경 9종(scene3d-worlds.js)은 3D를 켤 때만 받음. 모델 파일 없음
const THREE_VERSION = '0.187.0';
const THREE_CDN = `https://cdn.jsdelivr.net/npm/three@${THREE_VERSION}/build/three.module.js`;
const THREE_LOCAL = new URL('./vendor/three/three.module.js', import.meta.url).href;
const SUPPORTED = new Set(['field', 'forest', 'sky', 'river', 'house', 'village', 'palace', 'night', 'city']);
// 배경마다 돌아다니는 작은 생물: [이모지, 수, 움직임]
// flutter 나풀나풀(꽃 둘레), fly 먼 하늘을 가로지름, roam 땅을 종종 걸으며 쪼음, float 물에 떠다님, jump 물 위로 뛰어오름
const CRITTERS = {
  field: [['🦋', 3, 'flutter'], ['🐝', 1, 'flutter'], ['🐦', 2, 'fly']],
  forest: [['🦋', 2, 'flutter'], ['🐦', 2, 'fly'], ['🐿️', 1, 'roam']],
  sky: [['🕊️', 2, 'fly'], ['🐦', 2, 'fly']],
  river: [['🦆', 2, 'float'], ['🐟', 2, 'jump'], ['🦋', 1, 'flutter'], ['🐦', 1, 'fly']],
  village: [['🐓', 1, 'roam'], ['🦋', 2, 'flutter'], ['🐦', 1, 'fly']],
  palace: [['🕊️', 2, 'fly'], ['🦋', 1, 'flutter']],
  night: [['🦉', 1, 'fly'], ['🦇', 2, 'fly']],
};
const SLOW = /🐢|🐌|🐛|🦥/u; // 느릿느릿 걷는 인물
// 하늘에 뜨는 것(해·달·별·구름·비·눈·무지개): 땅에 세우지 않고 먼 하늘에 띄움
const SKY = /[☀🌞🌙🌛🌜🌝🌚🌕🌖🌗🌘🌑🌒🌓🌔⭐🌟✨💫🌠☄🪐☁⛅🌤🌥🌦🌧⛈🌩🌨❄🌈]/u;
const AQUA = /🐟|🐠|🐡|🐳|🐋|🦈|🐬|🐙|🦑|🦀|🦞|🦐|🦭/u; // 물속 인물: 강에서는 물에 떠서 헤엄, 땅에서는 살짝 떠 있음
// 그리기 품질: 0 보통, 1 해상도 낮춤, 2 그림자도 끔. 느린 기기에서 저절로 내려가고 이번 방문 동안 기억
const PIXELS = [1.5, 1, 0.75];
let quality = 0;
// WebGL이 없는 기기는 3D를 건너뛰고 2D 그림 그대로
let webgl = null;
const hasWebGL = () => {
  if (webgl == null) { try { const c = document.createElement('canvas'); webgl = !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (_) { webgl = false; } }
  return webgl;
};

// 몸: 인물 그림은 머리만(👦👵), 상반신만(👨‍🌾🤴🧙), 온몸(🧚🐅)으로 나뉨
// 동물 얼굴은 온몸 그림이 있으면 그것으로 바꾸고, 없으면(🦊🐻🐸) 두 발로 서는 몸을 붙임
const WHOLE = { '🐯': '🐅', '🐰': '🐇', '🐭': '🐁', '🐱': '🐈', '🐶': '🐕', '🐷': '🐖', '🐮': '🐄', '🐵': '🐒', '🐴': '🐎', '🐲': '🐉' };
const HEADS = new Set([0x1f476, 0x1f9d2, 0x1f466, 0x1f467, 0x1f9d1, 0x1f471, 0x1f468, 0x1f9d4, 0x1f469, 0x1f9d3, 0x1f474, 0x1f475, 0x1f47c, 0x1f385, 0x1f936]);
const HAIR = new Set([0x1f9b0, 0x1f9b1, 0x1f9b2, 0x1f9b3, 0x2640, 0x2642]); // 머리색·성별만 바꾼 얼굴
const BEASTS = new Set([0x1f98a, 0x1f43b, 0x1f438, 0x1f981, 0x1f43a, 0x1f43c, 0x1f428, 0x1f439, 0x1f417, 0x1f479, 0x1f99d, 0x1f984]); // 👹🦝🦄도 얼굴 그림
const BUSTS = new Set([0x1f46e, 0x1f477, 0x1f482, 0x1f575, 0x1f473, 0x1f472, 0x1f9d5, 0x1f935, 0x1f470, 0x1f9d9, 0x1f9db, 0x1f9de, 0x1f934, 0x1f478,
  0x1f64b, 0x1f481, 0x1f645, 0x1f646, 0x1f64d, 0x1f64e, 0x1f926, 0x1f937, 0x1f46a, 0x1fac5, 0x1f9dd]); // 🫅 왕관 쓴 사람, 🧝 요정
const SHE = new Set([0x1f467, 0x1f469, 0x1f475, 0x1f478, 0x1f470, 0x1f9d5, 0x1f936]);
const CLOTHES = {
  0x1f474: '#8a6e52', 0x1f475: '#9b7bc4', 0x1f466: '#4d8fe0', 0x1f467: '#ef6f9a', 0x1f476: '#ffd25a', 0x1f468: '#4fa36b', 0x1f469: '#f08a4b',
  0x1f9d1: '#45a7b8', 0x1f9d4: '#a0603a', 0x1f471: '#6c7fd8', 0x1f9d3: '#8a8fa0', 0x1f9d2: '#f2b33d', 0x1f47c: '#ffffff', 0x1f385: '#d63a3a', 0x1f936: '#d63a3a',
};
function bodyOf(emoji) {
  const c = [...emoji].map((x) => x.codePointAt(0)).filter((x) => x !== 0xfe0f && !(x >= 0x1f3fb && x <= 0x1f3ff));
  const plain = c.length === 1 || (c.length === 3 && c[1] === 0x200d && HAIR.has(c[2]));
  const she = SHE.has(c[0]) || c.includes(0x2640);
  if (plain && HEADS.has(c[0])) return { kind: 'person', she, clothes: CLOTHES[c[0]] || '#5b8fd6' };
  if (BEASTS.has(c[0]) && c.length <= 3) return { kind: 'beast', she: false };
  if (BUSTS.has(c[0]) || ((c[0] === 0x1f468 || c[0] === 0x1f469 || c[0] === 0x1f9d1) && c[1] === 0x200d)) return { kind: 'bust', she };
  return null;
}
// 몸 붙일 때 머리 그림 크기와 턱 높이(발=0, 키=1 기준)
const FRAME = { person: [0.56, 0.49, 2.6], beast: [0.6, 0.47, 2.55], bust: [0.78, 0.3, 2.6] };

let THREE = null;
let loading = null;
function loadThree() {
  if (THREE) return Promise.resolve(THREE);
  loading ||= (async () => {
    const timeout = new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 10000));
    try { THREE = await Promise.race([import(THREE_CDN), timeout]); }
    catch (_) { THREE = await import(THREE_LOCAL); }
    return THREE;
  })();
  loading.catch(() => { loading = null; });
  return loading;
}
let worldsMod = null;
const loadWorlds = () => (worldsMod ||= import('./scene3d-worlds.js').catch((e) => { worldsMod = null; throw e; }));
const emojiPath = (emoji) => `art/emoji/${[...emoji].map((c) => c.codePointAt(0).toString(16)).filter((h) => h !== 'fe0f').join('-')}.webp`;

export function createScene3D() {
  let cur = null; // { host, renderer, scene, camera, world, figs, ro, raf, ... }
  let token = 0;

  function dispose() {
    if (!cur) return;
    cancelAnimationFrame(cur.raf);
    cur.ro.disconnect();
    cur.scene.traverse((o) => {
      o.geometry?.dispose();
      for (const m of [].concat(o.material || [])) { m.map?.dispose(); m.bumpMap?.dispose(); m.dispose(); }
    });
    cur.scene.background?.dispose?.();
    cur.renderer.dispose();
    cur.renderer.forceContextLoss();
    cur.renderer.domElement.remove();
    cur.host.classList.remove('is3d');
    for (const f of cur.figs) { f.el.style.removeProperty('font-size'); f.el.style.removeProperty('bottom'); }
    cur = null;
  }

  // 그림 읽기: 윤곽(투명도)에서 가장자리까지 거리를 재어 가운데를 부풀린 입체 모양,
  // 그려진 범위(위·아래·좌·우), 가장 많은 색(피부·털), 맨 아래 줄 색과 너비(상반신 그림의 옷)
  const GRID = 72;
  function readArt(T, img) {
    const N = GRID;
    const c = document.createElement('canvas');
    c.width = c.height = N;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(img, 0, 0, N, N);
    const a = g.getImageData(0, 0, N, N).data;
    const D = new Float32Array(N * N);
    let top = N, bot = -1;
    for (let i = 0; i < N * N; i++) {
      if (a[i * 4 + 3] > 100) { D[i] = 1e9; const y = Math.floor(i / N); top = Math.min(top, y); bot = Math.max(bot, y); }
    }
    const at = (x, y) => (x < 0 || y < 0 || x >= N || y >= N ? 0 : D[y * N + x]);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const i = y * N + x;
      if (D[i]) D[i] = Math.min(D[i], at(x - 1, y) + 1, at(x, y - 1) + 1, at(x - 1, y - 1) + 1.414, at(x + 1, y - 1) + 1.414);
    }
    for (let y = N - 1; y >= 0; y--) for (let x = N - 1; x >= 0; x--) {
      const i = y * N + x;
      if (D[i]) D[i] = Math.min(D[i], at(x + 1, y) + 1, at(x, y + 1) + 1, at(x + 1, y + 1) + 1.414, at(x - 1, y + 1) + 1.414);
    }
    let max = 1;
    for (const d of D) if (d > max) max = d;
    const geo = new T.PlaneGeometry(1, 1, N - 1, N - 1); // 꼭짓점이 위쪽 줄부터 N×N: 그림 픽셀과 맞음
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sqrt(D[i] / max) * 0.16);
    geo.computeVertexNormals();
    // 가장 많은 색: 8단계로 묶어 세고 그 묶음의 평균
    const bins = new Map(), furBins = new Map();
    const lowRGB = [0, 0, 0];
    const furTop = top + (bot - top) * 0.22, furBot = top + (bot - top) * 0.55;
    let lowN = 0, lowW = 0;
    for (let i = 0; i < N * N; i++) {
      if (a[i * 4 + 3] < 200) continue;
      const r = a[i * 4], gg = a[i * 4 + 1], b = a[i * 4 + 2];
      const key = (r >> 5) * 64 + (gg >> 5) * 8 + (b >> 5);
      const e = bins.get(key) || [0, 0, 0, 0];
      e[0] += r; e[1] += gg; e[2] += b; e[3]++;
      bins.set(key, e);
      const y = Math.floor(i / N);
      // 털빛: 얼굴 가운데 띠에서 흰색·검은색(눈·주둥이)을 뺀 색
      const hi = Math.max(r, gg, b), lo = Math.min(r, gg, b);
      if (y >= furTop && y <= furBot && hi > 60 && !(lo > 200)) {
        const fe = furBins.get(key) || [0, 0, 0, 0];
        fe[0] += r; fe[1] += gg; fe[2] += b; fe[3]++;
        furBins.set(key, fe);
      }
      if (y >= bot - 3) { lowRGB[0] += r; lowRGB[1] += gg; lowRGB[2] += b; lowN++; if (y === bot - 2) lowW++; }
    }
    let best = [255, 204, 77, 1];
    for (const e of bins.values()) if (e[3] > best[3]) best = e;
    let fur = best;
    for (const e of furBins.values()) if (e[3] > (fur === best ? 0 : fur[3])) fur = e;
    const rgb = (v, n) => new T.Color(v[0] / n / 255, v[1] / n / 255, v[2] / n / 255).convertSRGBToLinear();
    return {
      geo, top: top / N, bottom: (bot + 1) / N,
      main: rgb(best, best[3]), fur: rgb(fur, fur[3]), low: lowN ? rgb(lowRGB, lowN) : null, lowWidth: lowW / N,
    };
  }

  // 몸통·팔·다리(머리만 있는 그림), 허리·다리(상반신 그림). 키 1 기준, 발이 0
  // dress.stripes: 윗옷 줄무늬 색(위에서 아래로)
  function buildBody(T, spec, look, dress) {
    const tint = new T.Color(look.tint);
    const mats = [];
    const M = (c) => {
      const m = new T.MeshStandardMaterial({ color: c, roughness: 0.6, emissive: c, emissiveIntensity: look.glow * 0.45, toneMapped: false });
      m.color.multiply(tint);
      mats.push(m);
      return m;
    };
    const setC = (m, c) => { m.color.copy(c).multiply(tint); m.emissive.copy(c); };
    const beast = spec.kind === 'beast';
    const skin = M('#ffcc4d');
    const cloth = M(beast ? '#d88a3c' : spec.clothes || '#5b8fd6');
    if (dress?.stripes && !beast) {
      const c = document.createElement('canvas');
      c.width = 4; c.height = 96;
      const g2 = c.getContext('2d'), n = dress.stripes.length;
      dress.stripes.forEach((col, i) => { g2.fillStyle = col; g2.fillRect(0, (i * 96) / n, 4, 96 / n + 1); });
      const tex = new T.CanvasTexture(c);
      tex.colorSpace = T.SRGBColorSpace;
      // 캡슐 무늬는 아래(v=0)에서 위로: 그림 위쪽이 목 쪽에 오게 뒤집음
      tex.wrapT = T.RepeatWrapping; tex.repeat.set(1, -1);
      cloth.map = tex; cloth.emissiveMap = tex;
      cloth.color.set('#ffffff').multiply(tint); cloth.emissive.set('#ffffff');
    }
    const legs = M(spec.she ? '#f4efe6' : beast ? '#d88a3c' : '#3d4a6b');
    const shoe = M(beast ? '#8a5a34' : '#5a3e2e');
    const belly = beast ? M('#f6e6cc') : null;
    const g = new T.Group();
    const cap = (r, len) => new T.CapsuleGeometry(r, len, 4, 12);
    const mesh = (geo, mat, x, y, z, sx = 1, sy = 1, sz = 1, parent = g) => {
      const m = new T.Mesh(geo, mat);
      m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true;
      parent.add(m);
      return m;
    };
    const pivot = (x, y) => { const p = new T.Group(); p.position.set(x, y, 0); g.add(p); return p; };
    const rig = {};
    if (spec.kind === 'bust') {
      // 상반신 아래: 허리(그림 맨 아래 옷 색), 치마 또는 바지
      if (spec.she) mesh(new T.CylinderGeometry(0.13, 0.22, 0.24, 18), cloth, 0, 0.2, 0);
      else mesh(new T.CylinderGeometry(0.15, 0.13, 0.14, 18), cloth, 0, 0.27, 0, 1, 1, 0.75);
    } else {
      mesh(cap(0.12, 0.12), cloth, 0, 0.32, 0, 1.15, 1, 0.85);
      if (spec.she) mesh(new T.CylinderGeometry(0.11, 0.21, 0.2, 18), cloth, 0, 0.21, 0);
      if (beast) {
        mesh(new T.SphereGeometry(0.1, 14, 10), belly, 0, 0.3, 0.075, 1, 1.3, 0.5);
        const tail = mesh(cap(0.05, 0.14), cloth, 0, 0.2, -0.13, 1, 1, 1);
        tail.rotation.x = -0.9;
      }
      for (const side of [-1, 1]) {
        const arm = pivot(side * 0.155, 0.46);
        mesh(cap(0.042, 0.13), cloth, 0, -0.1, 0, 1, 1, 1, arm);
        mesh(new T.SphereGeometry(0.048, 12, 8), beast ? shoe : skin, 0, -0.2, 0, 1, 1, 1, arm);
        arm.rotation.z = side * 0.12;
        rig[side < 0 ? 'armL' : 'armR'] = arm;
      }
    }
    for (const side of [-1, 1]) {
      const leg = pivot(side * 0.065, spec.kind === 'bust' ? 0.21 : 0.19);
      mesh(cap(0.048, 0.1), legs, 0, -0.08, 0, 1, 1, 1, leg);
      mesh(new T.SphereGeometry(0.06, 12, 8), shoe, 0, -0.17, 0.025, 1, 0.65, 1.35, leg);
      rig[side < 0 ? 'legL' : 'legR'] = leg;
    }
    // 그림을 읽은 뒤 색 맞춤: 사람은 손=피부, 동물은 털빛, 상반신은 아래 옷 색
    const paint = (art) => {
      if (spec.kind === 'person') setC(skin, art.main);
      else if (beast) {
        const fur = art.fur.clone();
        setC(cloth, fur); setC(legs, fur);
        setC(shoe, fur.clone().multiplyScalar(0.6));
        setC(belly, fur.clone().lerp(new T.Color(1, 1, 1), 0.65));
      } else if (art.low) {
        setC(cloth, art.low);
        if (!spec.she) setC(legs, art.low.clone().multiplyScalar(0.55));
        const w = Math.min(1.25, Math.max(0.8, art.lowWidth * 0.78 / 0.3));
        g.children[0].scale.x = w;
      }
    };
    return { g, rig, paint };
  }

  // 인물: look은 배경마다 인물 밝기(glow)와 빛깔(tint). 밤이면 어둡고 푸르스름하게
  function figure(T, el, emoji, src, look, dress) {
    const spec = bodyOf(emoji);
    const [unit, chin, h] = spec ? FRAME[spec.kind] : [1, 0, 2.3];
    // 그림 색은 살리고(emissive) 부푼 면에만 빛·그늘이 살짝 지게
    const mat = new T.MeshStandardMaterial({ alphaTest: 0.5, side: T.DoubleSide, roughness: 0.55, color: '#9a9a9a', emissive: look.tint, emissiveIntensity: look.glow, toneMapped: false });
    const group = new T.Group();
    const head = new T.Group();
    const front = new T.Mesh(new T.PlaneGeometry(1, 1), mat);
    const back = new T.Mesh(front.geometry, mat);
    back.scale.z = -1;
    for (const m of [front, back]) { m.castShadow = true; head.add(m); }
    head.scale.setScalar(unit);
    head.position.y = chin + unit * 0.45;
    group.add(head);
    const body = spec ? buildBody(T, spec, look, dress) : null;
    if (body) group.add(body.g);
    const f = { el, mesh: group, head, rig: body?.rig || null, h, top: chin + unit * 0.9, x: 0, amp: 0, ph: Math.random() * 6 };
    const useTex = (tex) => {
      tex.colorSpace = T.SRGBColorSpace;
      tex.anisotropy = 4;
      mat.map = tex; mat.emissiveMap = tex; mat.needsUpdate = true;
      try {
        const art = readArt(T, tex.image);
        front.geometry.dispose();
        front.geometry = back.geometry = art.geo;
        // 그림 맨 아래(발·턱·옷자락)가 땅·목에 닿게 내리고, 그림 꼭대기를 말풍선 자리로
        head.position.y = chin + unit * (art.bottom - 0.5);
        f.top = chin + unit * (art.bottom - art.top);
        // 몸 없는 그림이 납작하면(옆으로 긴 동물) 조금 키움
        if (!spec) { f.h = 2.3 * Math.min(1.35, Math.max(1, 0.82 / Math.max(0.3, art.bottom - art.top))); if (cur) cur.relayout = true; }
        body?.paint(art);
      } catch (_) { /* 판 그대로 */ }
      if (cur) cur.dirty = 1;
    };
    new T.TextureLoader().load(src, useTex, undefined, () => {
      const c = document.createElement('canvas');
      c.width = c.height = 256;
      const g = c.getContext('2d');
      g.font = '200px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(emoji, 128, 140);
      useTex(new T.CanvasTexture(c));
    });
    return f;
  }

  // 원근 배치: 앞줄(z=7, 크게) 주인공, 뒷줄(z=1) 조연, 가장 뒤(z=-3, 작게) 나무·집 같은 물건
  // 줄마다 화면에서 다른 인물과 가장 덜 겹치는 자리를 골라 세우고, 인물마다 그 자리 둘레(겹치지 않는 만큼)에서만 왔다 갔다 함
  const FRONT_Z = 7, BACK_Z = 1, DEEP_Z = -3, WATER_Z = -6.5, SKY_Z = -12, TALK_STEP = 1.4;
  const ROW_Z = { front: FRONT_Z, back: BACK_Z, deep: DEEP_Z, water: WATER_Z, sky: SKY_Z };
  const FRONT_Q = { 1: [0.5], 2: [0.2, 0.8], 3: [0.16, 0.5, 0.84] };
  const halfAt = (z) => Math.tan((cur.camera.fov * Math.PI) / 360) * (cur.base.z - z) * cur.camera.aspect * 0.86;
  const xAt = (q, z) => (q * 2 - 1) * halfAt(z); // 자리(0~1) → 그 깊이의 x
  const halfQ = (f, z) => (f.h * 0.92) / (4 * halfAt(z)); // 인물 몸 반쪽 너비(자리 단위)
  function rows(all) {
    // 하늘 것은 땅 인물과 겹침을 따지지 않고 하늘에 고르게 벌려 둠(가운데는 비워 말풍선 자리)
    const sky = all.filter((f) => f.sky).sort((p, q) => p.pct - q.pct);
    sky.forEach((f, i) => { f.row = 'sky'; f.q = sky.length === 1 ? (f.pct < 50 ? 0.22 : 0.78) : 0.12 + (0.76 * i) / (sky.length - 1); f.qw = 0; });
    const figs = all.filter((f) => !f.sky);
    const byPct = [...figs].sort((p, q) => p.pct - q.pct);
    const wet = (f) => f.swim && !!cur.world.water; // 강 배경의 물속 인물은 물에 세움
    // 앞줄: 그림 속 인물 먼저, 모자라면 등장인물 표에서 데려온 인물을 말 많은 차례로 채움
    const front = [...byPct.filter((f) => f.walks && !f.extra && !wet(f)), ...figs.filter((f) => f.walks && f.extra && !wet(f))].slice(0, 3).sort((p, q) => p.pct - q.pct);
    const rest = byPct.filter((f) => !front.includes(f));
    const placed = [];
    front.forEach((f, i) => { f.row = 'front'; f.q = FRONT_Q[front.length][i]; placed.push(f); });
    const clear = (f, q, z, list) => Math.min(1, ...list.map((o) => Math.abs(q - o.q) - halfQ(f, z) - halfQ(o, ROW_Z[o.row])));
    const best = (f, z) => {
      let top = { q: 0.5, score: -9 };
      for (let q = 0.06; q <= 0.941; q += 0.01) {
        const score = clear(f, q, z, placed) - Math.abs(q - f.pct / 100) * 0.02;
        if (score > top.score) top = { q, score };
      }
      return top;
    };
    // 물속 인물 먼저(물 줄), 조연(걷는 것), 물건 차례. 뒷줄에 자리가 없으면 가장 뒤로
    for (const f of [...rest.filter(wet), ...rest.filter((x) => x.walks && !wet(x)), ...rest.filter((x) => !x.walks && !wet(x))]) {
      let row = wet(f) ? 'water' : f.walks ? 'back' : 'deep';
      let pick = best(f, ROW_Z[row]);
      if (row === 'back' && pick.score < 0.01) { row = 'deep'; pick = best(f, DEEP_Z); }
      f.row = row; f.q = pick.q; placed.push(f);
    }
    // 왔다 갔다 할 폭: 이웃과 남은 틈의 반, 화면 가장자리 안쪽
    for (const f of figs) {
      const z = ROW_Z[f.row], hq = halfQ(f, z);
      const room = Math.min(clear(f, f.q, z, figs.filter((o) => o !== f)) / 2, f.q - hq + 0.07, 1.07 - f.q - hq);
      f.qw = Math.max(0, room);
    }
  }
  // 하늘 그림 자리: 배경의 해·달·떠 있는 섬과 서로를 피해, 화면에서 가장 덜 겹치는 곳(처음 고른 자리에 가까울수록 조금 더)
  function skyPlace(figs, aspect) {
    const sky = figs.filter((f) => f.sky);
    if (!sky.length) return;
    const { T, camera } = cur;
    const cam = camera.clone();
    cam.position.set(0, cur.base.y, cur.base.z);
    cam.lookAt(0, 1.8, -8);
    cam.updateMatrixWorld();
    const v = new T.Vector3();
    // 화면 위 동그라미(가로는 화면 비율만큼 늘려 실제 거리로)
    const disc = (x, y, z, r) => {
      v.set(x, y, z).project(cam);
      const cx = v.x * aspect, cy = v.y;
      v.set(x + r, y, z).project(cam);
      return { cx, cy, r: Math.abs(v.x * aspect - cx), back: v.z > 1 };
    };
    const busy = (cur.world.skyObjs || []).map((o) => disc(o.x, o.y, o.z, o.r)).filter((d) => !d.back);
    for (const f of sky) {
      const size = f.h * 1.5;
      let top = { q: f.q, score: -9 };
      for (let q = 0.08; q <= 0.921; q += 0.01) {
        const d = disc(xAt(q, SKY_Z), cur.skyY + size * 0.45, SKY_Z, size * 0.42);
        const gap = Math.min(9, ...busy.map((b) => Math.hypot(d.cx - b.cx, d.cy - b.cy) - d.r - b.r));
        const score = Math.min(gap, 0.12) - Math.abs(q - f.q) * 0.05;
        if (score > top.score) top = { q, score, d };
      }
      f.q = top.q;
      if (top.d) busy.push(top.d);
    }
  }
  function layout() {
    const { renderer, camera, host, figs } = cur;
    // 영상 만들기 중이면 화면 크기 대신 영상 크기로
    const w = cur.rec ? cur.rec.w : host.clientWidth, h = cur.rec ? cur.rec.h : host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    const portrait = w / h < 1.3;
    camera.aspect = w / h;
    cur.base = portrait ? { y: 3.2, z: 17 } : { y: 2.6, z: 16 };
    // 가로 화면: 그림이 4:3처럼 좁아져도 앞줄 너비(2:1 화면과 같은 만큼)가 다 들어오게 시야를 넓힘
    const fit = (2 * Math.atan(5.85 / ((w / h) * (cur.base.z - FRONT_Z))) * 180) / Math.PI;
    camera.fov = portrait ? 58 : w / h > 3 ? 32 : Math.min(56, Math.max(36, fit));
    // 하늘 것 높이: 보이는 하늘의 위쪽 4분의 1쯤에 오게(그림이 낮은 띠여도 잘리지 않게)
    cur.skyY = 1.8 + Math.tan((camera.fov * Math.PI) / 360) * (cur.base.z - SKY_Z) * 0.78 - 3.6;
    camera.updateProjectionMatrix();
    rows(figs);
    skyPlace(figs, w / h);
    for (const f of figs) {
      const z = ROW_Z[f.row];
      // 자리: 가운데 x와 왔다 갔다 할 수 있는 폭
      f.cell = { x: xAt(f.q, z), z, rx: f.qw * 2 * halfAt(z), rz: f.row === 'front' ? 0.6 : 0.8 };
      if (f.row === 'water') { const wv = cur.world.water; f.cell.z = wv.z(f.cell.x) + wv.w(f.cell.x) * 0.4; f.cell.rz = 0.5; }
      // 처음이거나 제자리 물건이면 바로 그 자리에. 걷는 인물은 화면 크기가 바뀌어 칸 밖에 있으면 칸 가운데로 걸어 들어옴
      if (f.x == null || !f.walks) { f.x = f.tx = f.cell.x; f.z = f.tz = f.cell.z; }
      else if (Math.abs(f.x - f.cell.x) > f.cell.rx + 0.05) { f.tx = f.cell.x; f.tz = f.cell.z; f.wait = 0; }
    }
    cur.dirty = 2;
  }

  // 걷기: 쉬었다가 자기 칸 안의 다른 곳으로 걸어감. 말하는 인물은 멈춰 카메라 쪽으로 한 걸음 나옴
  function walk(f, dt, talking) {
    const c = f.cell;
    if (talking) { f.tz = c.z + (f.row === 'water' ? 0.6 : TALK_STEP); f.tx = f.x; f.wait = 1.5; }
    else if (f.wait > 0) f.wait -= dt;
    else if (Math.hypot(f.tx - f.x, f.tz - f.z) < 0.08) {
      f.wait = 1.2 + Math.random() * 3.5;
      f.tx = c.x + (Math.random() * 2 - 1) * c.rx;
      f.tz = c.z + (Math.random() * 2 - 1) * c.rz;
    }
    const dx = f.tx - f.x, dz = f.tz - f.z, dist = Math.hypot(dx, dz);
    const step = Math.min(dist, f.speed * dt);
    f.moving = step > 0.002 && dist > 0.05;
    if (dist > 0) { f.x += (dx / dist) * step; f.z += (dz / dist) * step; }
    if (Math.abs(dx) > 0.05) f.face = dx > 0 ? -1 : 1; // 그림은 대개 왼쪽을 봄: 오른쪽으로 갈 때 뒤집음
    f.flip += (f.face - f.flip) * Math.min(1, dt * 6);
  }

  // 팔다리: 걸을 때 번갈아 흔들고, 말할 때 목소리 크기만큼 손짓하고 고개를 갸웃
  function pose(f, t, calm) {
    const r = f.rig;
    if (!r) return;
    const sw = f.moving && !calm ? Math.sin(t * f.hopRate * 0.5 + f.ph) : 0;
    r.legL.rotation.x = sw * 0.75;
    r.legR.rotation.x = -sw * 0.75;
    if (r.armL) {
      const gest = calm ? 0 : f.amp;
      r.armL.rotation.x = -sw * 0.6;
      r.armR.rotation.x = sw * 0.6 - gest * 0.5;
      r.armR.rotation.z = 0.12 + gest * (1.3 + 0.5 * Math.sin(t * 7 + f.ph));
      r.armL.rotation.z = -0.12 - gest * 0.45 * (1 + Math.sin(t * 5 + f.ph));
    }
    f.head.rotation.z = calm ? 0 : f.amp * 0.12 * Math.sin(t * 9 + f.ph);
  }

  function applyQuality() {
    const { renderer, scene } = cur;
    renderer.setPixelRatio(cur.rec ? 1 : Math.min(window.devicePixelRatio || 1, PIXELS[quality]));
    const shadows = quality < 2;
    if (renderer.shadowMap.enabled !== shadows) {
      renderer.shadowMap.enabled = shadows;
      scene.traverse((o) => { for (const m of [].concat(o.material || [])) m.needsUpdate = true; });
    }
    cur.samples = 0; cur.slow = null;
    layout();
  }

  function frame(now) {
    if (!cur || cur.rec) return;
    cur.raf = requestAnimationFrame(frame);
    draw(now, false);
  }
  // 한 장면 그리기. rec: 영상 만들기(받은 시각대로, 건너뛰지 않고 그림)
  function draw(now, rec) {
    if (cur.relayout) { cur.relayout = false; layout(); }
    const live = rec || cur.isPlaying() || now - cur.poke < 4000;
    // 쉴 때도 몸 돌리기(좌우 뒤집기)는 끝까지 마침: 도중에 멈추면 종잇장처럼 얇게 남음
    const turning = cur.figs.some((f) => Math.abs(f.face - f.flip) > 0.01 || f.moving);
    if (!rec) {
      if (!live && !cur.dirty && !turning) { cur.lastT = now; return; }
      if (now - cur.last < 33 && !cur.dirty) return; // 30fps
    }
    const dt = Math.min(0.1, (now - (cur.lastT || now)) / 1000);
    cur.last = cur.lastT = now;
    cur.dirty = Math.max(0, cur.dirty - 1);
    const { camera, figs, T } = cur;
    const t = now / 1000;
    const calm = cur.calm();
    const talk = figs.find((f) => f.el.classList.contains('talk'));
    for (const f of figs) {
      if (live && !calm && (f.walks || f === talk)) walk(f, dt, f === talk);
      else { f.moving = false; f.flip += (f.face - f.flip) * Math.min(1, dt * 6); if (Math.abs(f.face - f.flip) <= 0.01) f.flip = f.face; }
    }
    // 카메라: 천천히 흔들리고, 말하는 인물 쪽으로 조금 다가감
    const drift = calm ? 0 : Math.sin(t * 0.13) * 0.9;
    const tx = (talk ? talk.x * 0.45 : 0) + drift;
    const tz = cur.base.z - (talk && !calm ? 1.8 : 0);
    const ty = cur.base.y - (talk && !calm ? 0.35 : 0) + (calm ? 0 : Math.sin(t * 0.21) * 0.12);
    const k = cur.snap ? 1 : 0.035;
    cur.snap = false;
    camera.position.x += (tx - camera.position.x) * k;
    camera.position.y += (ty - camera.position.y) * k;
    camera.position.z += (tz - camera.position.z) * k;
    cur.look.x += ((talk ? talk.x * 0.6 : 0) - cur.look.x) * k;
    camera.lookAt(cur.look.x, 1.8, -8);
    if (!calm) cur.world.tick?.(t);
    for (const c of cur.critters) c.tick(t, camera, calm);
    const rect = cur.rec ? { height: cur.rec.h } : cur.host.getBoundingClientRect();
    const v = new T.Vector3();
    for (const f of figs) {
      const amp = calm ? 0 : Number(f.el.style.getPropertyValue('--amp') || 0);
      f.amp += (amp - f.amp) * 0.5;
      const body = !!f.rig;
      // 물속 인물: 콩콩 뛰지 않고 둥실둥실, 꼬리 흔들듯 갸웃
      const swim = f.swim && !calm ? Math.sin(t * 1.6 + f.ph) : 0;
      const s = f.h * (f.sky ? 1.5 : 1) * (1 + f.amp * (body ? 0.04 : 0.12));
      const breathe = calm ? 0 : Math.sin(t * 2.2 + f.ph) * 0.012;
      const hop = f.moving && !f.swim ? Math.abs(Math.sin(t * f.hopRate + f.ph)) * (body ? 0.06 : 0.16) : 0;
      const base = f.row === 'sky' ? cur.skyY + (calm ? 0 : Math.sin(t * 0.7 + f.ph) * 0.18)
        : f.row === 'water' ? cur.world.water.y - f.h * 0.22 : cur.world.heightAt(f.x, f.z) + (f.swim ? 0.35 : 0);
      const y = base + f.amp * (body ? 0.1 : 0.35) + hop + swim * (f.row === 'water' ? 0.05 : 0.12);
      f.mesh.scale.set(s * f.flip, s * (1 + breathe), s);
      f.mesh.position.set(f.x, y - 0.03, f.z);
      // 카메라를 반쯤만 따라 돌아 옆면(두께)이 보임. 걸을 때 뒤뚱, 말할 때 갸웃
      f.mesh.rotation.y = Math.atan2(camera.position.x - f.x, camera.position.z - f.z) * (f.sky ? 1 : 0.5);
      f.mesh.rotation.z = calm ? 0 : f.swim ? Math.sin(t * 3 + f.ph) * 0.08 + f.amp * 0.08 * Math.sin(t * 9 + f.ph)
        : (f.moving ? Math.sin(t * f.hopRate * 0.5 + f.ph) * (body ? 0.035 : 0.07) : 0) + (body ? 0 : f.amp * 0.08 * Math.sin(t * 9 + f.ph));
      pose(f, t, calm);
      // 숨긴 글자 인물(.item)을 3D 인물 자리에 겹쳐 둠: 말하는 인물 찾기·말풍선 자리에 씀
      v.set(f.x, y, f.z).project(camera);
      const sx = (v.x + 1) / 2, sb = (v.y + 1) / 2;
      v.set(f.x, y + s * f.top, f.z).project(camera);
      const top = (v.y + 1) / 2;
      f.scr = { x: sx, b: sb, top };
      const hpx = (top - sb) * rect.height;
      f.el.style.left = `${(sx * 100).toFixed(2)}%`;
      f.el.style.bottom = `${(sb * 100).toFixed(2)}%`;
      f.el.style.fontSize = `${Math.max(8, hpx / 1.4).toFixed(1)}px`;
      if (f === talk) {
        const say = cur.host.querySelector('.say:not(.free)');
        if (say) {
          say.style.left = `${(sx * 100).toFixed(2)}%`;
          say.style.top = `${Math.max(2, (1 - top) * rect.height - say.offsetHeight - 6).toFixed(1)}px`;
        }
      }
    }
    cur.renderer.render(cur.scene, camera);
    // 느린 기기: 이어서 그린 간격이 1.5초 넘게 평균 55ms(약 18fps)보다 길면 품질을 한 단계 내림
    if (!rec && live && !document.hidden && cur.prevDraw && now - cur.prevDraw < 500) {
      cur.slow = cur.slow == null ? now - cur.prevDraw : cur.slow * 0.93 + (now - cur.prevDraw) * 0.07;
      if (++cur.samples > 45 && cur.slow > 55 && quality < PIXELS.length - 1) { quality++; applyQuality(); }
    }
    cur.prevDraw = now;
  }

  // 배경 생물. 이야기 인물과 같은 이모지는 빼서 헷갈리지 않게 함
  function critters(T, scene, bg, world, skip) {
    const out = [];
    const tint = new T.Color(world.fig.tint).multiplyScalar(Math.min(1, world.fig.glow / 0.62 + 0.15));
    const face = (m, cam, x, z) => { m.rotation.y = Math.atan2(cam.position.x - x, cam.position.z - z); };
    for (const [emoji, count, kind] of world.critters || CRITTERS[bg] || []) {
      if (skip.has(emoji)) continue;
      if ((kind === 'float' || kind === 'jump') && !world.water) continue;
      const tex = new T.TextureLoader().load(emojiPath(emoji), (x) => { x.colorSpace = T.SRGBColorSpace; if (cur) cur.dirty = 1; });
      const mat = new T.MeshBasicMaterial({ map: tex, alphaTest: 0.5, side: T.DoubleSide, toneMapped: false, color: tint });
      for (let k = 0; k < count; k++) {
        const m = new T.Mesh(new T.PlaneGeometry(1, 1), mat);
        const ph = Math.random() * 100;
        const R = Math.random;
        if (kind === 'flutter') {
          const cx = (R() < 0.5 ? -1 : 1) * (4 + R() * 7), cz = 2 + R() * 8, sz = 0.42;
          m.castShadow = true;
          out.push({ tick(t, cam) {
            const x = cx + Math.sin(t * 0.35 + ph) * 2.2, z = cz + Math.sin(t * 0.27 + ph * 2) * 1.6;
            m.position.set(x, world.heightAt(x, z) + 1 + Math.sin(t * 1.3 + ph) * 0.4 + Math.abs(Math.sin(t * 7 + ph)) * 0.15, z);
            m.scale.set(sz * (0.55 + 0.45 * Math.abs(Math.cos(t * 14 + ph))) * (Math.cos(t * 0.35 + ph) > 0 ? -1 : 1), sz, 1);
            face(m, cam, x, z);
          } });
        } else if (kind === 'fly') {
          const y = 9 + R() * 4, z = -12 - R() * 20, sp = 2.5 + R() * 1.5, sz = 0.9;
          out.push({ tick(t, cam) {
            const span = 90, x = (((t * sp + ph * 9) % span) + span) % span - span / 2;
            m.position.set(x, y + Math.sin(t * 0.8 + ph) * 0.6, z);
            m.scale.set(-sz, sz * (0.75 + 0.25 * Math.sin(t * 8 + ph)), 1);
            face(m, cam, x, z);
          } });
        } else if (kind === 'roam') {
          // 무대 뒤 옆쪽에서 종종걸음, 멈추면 고개를 숙여 쪼음
          const cx = (R() < 0.5 ? -1 : 1) * (7 + R() * 4), cz = -6 - R() * 3, sz = 0.75;
          let x = cx, z = cz, tx = x, tz = z, wait = R() * 2, dir = 1, last = 0;
          m.castShadow = true;
          out.push({ tick(t, cam, calm) {
            const dt = Math.min(0.1, Math.max(0, t - last)); last = t;
            let moving = false;
            if (!calm) {
              if (wait > 0) wait -= dt;
              else {
                const dx = tx - x, dz = tz - z, d = Math.hypot(dx, dz);
                if (d < 0.05) { wait = 1 + R() * 3; tx = cx + (R() - 0.5) * 6; tz = cz + (R() - 0.5) * 3; }
                else { const st = Math.min(d, 1.1 * dt); x += (dx / d) * st; z += (dz / d) * st; moving = true; if (Math.abs(dx) > 0.05) dir = dx > 0 ? -1 : 1; }
              }
            }
            const hop = moving ? Math.abs(Math.sin(t * 14 + ph)) * 0.12 : 0;
            m.position.set(x, world.heightAt(x, z) + sz / 2 - 0.03 + hop, z);
            m.scale.set(sz * dir, sz, 1);
            face(m, cam, x, z);
            m.rotation.z = !moving && !calm && Math.sin(t * 1.7 + ph) > 0.4 ? dir * 0.35 * Math.abs(Math.sin(t * 9)) : 0;
          } });
        } else if (kind === 'float') {
          const w = world.water, x0 = (R() - 0.5) * 22, sz = 0.85;
          out.push({ tick(t, cam) {
            const x = x0 + Math.sin(t * 0.06 + ph) * 7, z = w.z(x) + Math.sin(t * 0.2 + ph) * w.w(x) * 0.35;
            m.position.set(x, w.y + sz * 0.32 + Math.sin(t * 1.5 + ph) * 0.03, z);
            m.scale.set(sz * (Math.cos(t * 0.06 + ph) > 0 ? -1 : 1), sz, 1);
            face(m, cam, x, z);
            m.rotation.z = Math.sin(t * 1.2 + ph) * 0.05;
          } });
        } else if (kind === 'jump') {
          // 물고기: 몇 초마다 물 위로 둥글게 뛰어오름
          const w = world.water, P = 5 + R() * 4, sz = 0.6;
          out.push({ tick(t, cam) {
            const n = Math.floor((t + ph) / P), u = ((t + ph) % P) / 0.9;
            if (u > 1) { m.visible = false; return; }
            const r = Math.abs(Math.sin(n * 12.9898 + ph) * 43758.5453) % 1, dir = r < 0.5 ? 1 : -1;
            const x = (r - 0.5) * 24 + u * 1.6 * dir, z = w.z(x) + (r - 0.5) * w.w(x);
            m.visible = true;
            m.position.set(x, w.y + Math.sin(Math.PI * u) * 1.2, z);
            m.scale.set(sz * -dir, sz, 1);
            face(m, cam, x, z);
            m.rotation.z = dir * (0.5 - u) * 1.6;
          } });
        }
        scene.add(m);
      }
    }
    return out;
  }

  return {
    supports: (bg) => SUPPORTED.has(bg) && hasWebGL(),
    available: () => hasWebGL(),
    // 미리 받기: 이야기를 고르기 전에 three.js·배경 코드를 받아 둬 첫 3D 화면을 빨리 띄움
    warm() { if (hasWebGL()) Promise.all([loadThree(), loadWorlds()]).catch(() => {}); },
    get active() { return !!cur; },
    // host: #scene, figs: [{ el, emoji, pct, src, extra, walks, dress? }], east: 한국·동아시아 이야기, mode: 도시의 모습(street·market·plaza·water·night)
    async mount(host, { bg, seed, figs, east, mode, isPlaying, calm }) {
      const my = ++token;
      dispose();
      if (!SUPPORTED.has(bg) || !hasWebGL()) return false;
      let T, W;
      try { [T, W] = await Promise.all([loadThree(), loadWorlds()]); } catch (_) { return false; }
      if (my !== token || !host.isConnected) return false;
      let renderer;
      try { renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'low-power' }); } catch (_) { webgl = false; return false; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, PIXELS[quality]));
      renderer.shadowMap.enabled = quality < 2;
      renderer.shadowMap.type = T.PCFShadowMap;
      renderer.toneMapping = T.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.outputColorSpace = T.SRGBColorSpace;
      renderer.domElement.className = 'scene3d';
      renderer.domElement.setAttribute('aria-hidden', 'true');
      const scene = new T.Scene();
      const camera = new T.PerspectiveCamera(36, 2, 0.1, 400);
      cur = { T, host, renderer, scene, camera, figs: [], critters: [], samples: 0, slow: null, prevDraw: 0, raf: 0, last: 0, poke: performance.now(), dirty: 2, snap: true, look: { x: 0 }, isPlaying, calm, base: { y: 2.6, z: 16 } };
      try { cur.world = W.buildWorld(T, scene, bg, seed, { east: !!east, mode }); }
      catch (e) { console.warn('3D 장면을 만들지 못했습니다', e); cur.ro = { disconnect() {} }; dispose(); return false; }
      cur.figs = figs.map((f) => {
        // 온몸 그림이 있는 동물 얼굴은 온몸 그림으로
        const whole = WHOLE[f.emoji];
        return Object.assign(figure(T, f.el, whole || f.emoji, whole ? emojiPath(whole) : f.src, cur.world.fig, f.dress), {
          pct: f.pct, extra: !!f.extra, walks: !!f.walks, x: null, wait: 1 + Math.random() * 3, face: 1, flip: 1, moving: false,
          swim: AQUA.test(f.emoji), sky: SKY.test(f.emoji) && !f.extra,
          speed: SLOW.test(f.emoji) ? 0.35 : 0.9 + Math.random() * 0.4, hopRate: SLOW.test(f.emoji) ? 5 : 9 + Math.random() * 3,
        });
      });
      cur.critters = critters(T, scene, bg, cur.world, new Set(figs.flatMap((f) => [f.emoji, WHOLE[f.emoji]])));
      for (const f of cur.figs) {
        if (f.sky) { f.walks = false; f.mesh.traverse((o) => { o.castShadow = false; }); }
        scene.add(f.mesh);
      }
      host.prepend(renderer.domElement);
      host.classList.add('is3d');
      cur.ro = new ResizeObserver(() => cur && layout());
      cur.ro.observe(host);
      layout();
      camera.position.set(0, cur.base.y, cur.base.z);
      cur.raf = requestAnimationFrame(frame);
      return true;
    },
    unmount() { token++; dispose(); },
    // 영상 만들기: 화면 크기와 상관없이 w×h로, 실제 시계 대신 받은 시각(ms)으로 한 장면씩 그림
    record(w, h) {
      if (!cur) return null;
      cancelAnimationFrame(cur.raf);
      cur.rec = { w, h };
      cur.renderer.setPixelRatio(1);
      cur.lastT = null;
      cur.snap = true;
      layout();
      return cur.renderer.domElement;
    },
    // 한 장면을 그리고 인물마다 화면 자리(0~1, 아래에서부터)를 돌려줌
    step(ms) {
      if (!cur?.rec) return null;
      draw(ms, true);
      return cur.figs.map((f) => ({ el: f.el, x: f.scr?.x ?? 0.5, b: f.scr?.b ?? 0, top: f.scr?.top ?? 0.5 }));
    },
    stopRecord() {
      if (!cur?.rec) return;
      cur.rec = null;
      applyQuality();
      cur.snap = true;
      cur.lastT = null;
      cur.poke = performance.now();
      cur.raf = requestAnimationFrame(frame);
    },
    // 재생 상태가 바뀌거나 마우스가 움직이면 잠시 움직임을 이어 감
    poke() { if (cur) cur.poke = performance.now(); },
  };
}
