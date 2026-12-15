// 3D 장면: 배경을 코드로 실시간 생성(three.js, WebGL)하고 인물 3D 그림을 땅 위에 세움
// three.js는 3D를 켤 때만 받음(jsDelivr 먼저, 안 되면 vendor/three 사본). 모델 파일 없음
// 지금은 들판(field)만. 다른 배경은 2D 그림 그대로
const THREE_VERSION = '0.187.0';
const THREE_CDN = `https://cdn.jsdelivr.net/npm/three@${THREE_VERSION}/build/three.module.js`;
const THREE_LOCAL = new URL('./vendor/three/three.module.js', import.meta.url).href;
const SUPPORTED = new Set(['field']);
// 배경마다 돌아다니는 작은 생물: [이모지, 수, 움직임]
const CRITTERS = {
  field: [['🦋', 3, 'flutter'], ['🐝', 1, 'flutter'], ['🐦', 2, 'fly']],
};
const SLOW = /🐢|🐌|🐛|🦥/u; // 느릿느릿 걷는 인물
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
  return loading;
}

// 씨앗이 같으면 같은 장면
function rng(seed) {
  let s = (seed % 2147483646) + 1;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
function noiseOf(rnd) {
  const P = Array.from({ length: 512 }, rnd);
  const hash = (x, y) => P[((x * 73856093) ^ (y * 19349663)) & 511];
  const sm = (t) => t * t * (3 - 2 * t);
  const noise = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    return a + (b - a) * sm(xf) + (c - a) * sm(yf) + (a - b - c + d) * sm(xf) * sm(yf);
  };
  return (x, y) => noise(x, y) * 0.6 + noise(x * 2.1, y * 2.1) * 0.3 + noise(x * 4.3, y * 4.3) * 0.1;
}

// 들판: 앞은 평평(인물이 서는 곳), 멀수록 언덕. 굽은 흙길, 양옆 나무·덤불·꽃·풀, 구름, 해
function buildField(T, scene, seed) {
  const rnd = rng(seed);
  const fbm = noiseOf(rnd);
  const phase = rnd() * 6;
  const pathX = (z) => Math.sin(z * 0.06 + phase) * 4.5 * Math.min(1, Math.max(0, (14 - z) / 40));
  const heightAt = (x, z) => {
    const far = Math.min(1, Math.max(0, (4 - z) / 40));
    return fbm(x * 0.045 + 3, z * 0.045 + 7) * 9 * far * far + fbm(x * 0.2, z * 0.2) * 0.3 * far;
  };
  const C = (c) => new T.Color(c);

  // 하늘·안개
  const sky = document.createElement('canvas');
  sky.width = 4; sky.height = 256;
  const g = sky.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, '#7fbdf0'); gr.addColorStop(0.55, '#bfe0f8'); gr.addColorStop(1, '#eef7fc');
  g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
  const skyTex = new T.CanvasTexture(sky);
  skyTex.colorSpace = T.SRGBColorSpace;
  scene.background = skyTex;
  scene.fog = new T.Fog(C('#dcecf6'), 30, 120);

  // 빛: 하늘빛 + 왼쪽 위 햇빛(그림자)
  scene.add(new T.HemisphereLight('#e4f3ff', '#5d8a45', 1.35));
  const sun = new T.DirectionalLight('#fff1d2', 2.6);
  sun.position.set(-18, 26, 14);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 90 });
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);

  // 땅(꼭짓점 색으로 풀빛 얼룩)
  const geo = new T.PlaneGeometry(240, 200, 150, 125);
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, 0, -70);
  const pos = geo.attributes.position;
  const col = new Float32Array(pos.count * 3);
  const c1 = C('#8cc85e'), c2 = C('#5fa448'), c3 = C('#b9dc7a'), tmp = new T.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    pos.setY(i, heightAt(x, z));
    tmp.copy(c2).lerp(c1, fbm(x * 0.08 + 11, z * 0.08)).lerp(c3, Math.max(0, fbm(x * 0.03, z * 0.03 + 5) - 0.45));
    col.set([tmp.r, tmp.g, tmp.b], i * 3);
  }
  geo.setAttribute('color', new T.BufferAttribute(col, 3));
  geo.computeVertexNormals();
  const ground = new T.Mesh(geo, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }));
  ground.receiveShadow = true;
  scene.add(ground);

  // 흙길: 땅 위에 띠를 얹음
  const pv = [], pi = [];
  let n = 0;
  for (let z = 15; z >= -48; z -= 0.6) {
    const w = 1.25 + Math.max(0, z) * 0.025;
    const x = pathX(z);
    pv.push(x - w, heightAt(x - w, z) + 0.03, z, x + w, heightAt(x + w, z) + 0.03, z);
    if (n) pi.push(n * 2 - 2, n * 2 - 1, n * 2, n * 2 - 1, n * 2 + 1, n * 2);
    n++;
  }
  const pg = new T.BufferGeometry();
  pg.setAttribute('position', new T.Float32BufferAttribute(pv, 3));
  pg.setIndex(pi);
  pg.computeVertexNormals();
  const path = new T.Mesh(pg, new T.MeshStandardMaterial({ color: '#e6d3a0', roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 }));
  path.receiveShadow = true;
  scene.add(path);

  const offPath = (x, z, gap) => Math.abs(x - pathX(z)) > gap;
  const m4 = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), v = new T.Vector3(), s3 = new T.Vector3();
  const place = (mesh, k, x, y, z, sx = 1, sy = sx, sz = sx, ry = 0, rx = 0, rz = 0) => {
    q.setFromEuler(e.set(rx, ry, rz));
    mesh.setMatrixAt(k, m4.compose(v.set(x, y, z), q, s3.set(sx, sy, sz)));
  };
  const instanced = (geom, mat, count, shadow = true) => {
    const m = new T.InstancedMesh(geom, mat, count);
    m.castShadow = shadow; m.receiveShadow = true;
    scene.add(m);
    return m;
  };

  // 나무: 둥근 나무(공 3개)와 바늘잎나무(원뿔 3개). 가운데 앞은 비움
  const trees = [[-13.5, 4, 1.5], [13, 2, 1.4], [-9.5, -6, 1.1], [10.5, -9, 1.2]];
  for (let k = 0; k < 70; k++) {
    const z = -18 - rnd() * 50, x = (rnd() - 0.5) * 110;
    if (offPath(x, z, 3)) trees.push([x, z, 0.9 + rnd() * 0.7]);
  }
  const kinds = trees.map(() => (rnd() < 0.7 ? 'round' : 'pine'));
  const leaf = ['#4f9a43', '#5fae4c', '#3f8a3c', '#6dbb55'].map(C);
  const trunks = instanced(new T.CylinderGeometry(0.16, 0.24, 1.6, 8), new T.MeshStandardMaterial({ color: '#8a5a3c', roughness: 0.9 }), trees.length);
  const nRound = kinds.filter((k) => k === 'round').length;
  const balls = instanced(new T.IcosahedronGeometry(1, 1), new T.MeshStandardMaterial({ roughness: 0.8, flatShading: true }), nRound * 3);
  const cones = instanced(new T.ConeGeometry(1, 1.5, 8), new T.MeshStandardMaterial({ roughness: 0.8, flatShading: true }), (trees.length - nRound) * 3);
  let bi = 0, ci = 0;
  trees.forEach(([x, z, s], k) => {
    const y = heightAt(x, z) - 0.05;
    place(trunks, k, x, y + 0.8 * s, z, s);
    const lc = leaf[Math.floor(rnd() * leaf.length)];
    if (kinds[k] === 'round') {
      for (let j = 0; j < 3; j++) {
        const r = (0.9 + rnd() * 0.4) * s;
        place(balls, bi, x + (rnd() - 0.5) * 0.9 * s, y + (2 + rnd() * 0.7) * s, z + (rnd() - 0.5) * 0.6 * s, r, r, r, rnd() * 6);
        balls.setColorAt(bi++, lc);
      }
    } else {
      for (let j = 0; j < 3; j++) {
        const r = (1.15 - j * 0.3) * s;
        place(cones, ci, x, y + (1.6 + j * 0.85) * s, z, r, s, r);
        cones.setColorAt(ci++, lc);
      }
    }
  });

  // 덤불
  const bushes = instanced(new T.IcosahedronGeometry(1, 1), new T.MeshStandardMaterial({ color: '#5aa64a', roughness: 0.85, flatShading: true }), 18);
  for (let k = 0; k < 18; k++) {
    const side = rnd() < 0.5 ? -1 : 1, x = side * (6 + rnd() * 12), z = 6 - rnd() * 26, r = 0.5 + rnd() * 0.5;
    place(bushes, k, x, heightAt(x, z) + 0.2, z, r, r * 0.7, r, rnd() * 6);
  }

  // 꽃: 줄기 + 꽃잎 5장 + 가운데. 앞쪽 양옆에만
  const NF = 140;
  const stems = instanced(new T.CylinderGeometry(0.018, 0.022, 0.4, 5), new T.MeshStandardMaterial({ color: '#4c8f3a', roughness: 0.9 }), NF, false);
  const petals = instanced(new T.SphereGeometry(0.11, 8, 6), new T.MeshStandardMaterial({ roughness: 0.55 }), NF * 5);
  const cores = instanced(new T.SphereGeometry(0.075, 8, 6), new T.MeshStandardMaterial({ color: '#ffcf3a', roughness: 0.6 }), NF, false);
  const pcol = ['#ff8fb1', '#ffd34d', '#ffffff', '#c39bff', '#ff9d5c'].map(C);
  for (let k = 0; k < NF; k++) {
    const side = rnd() < 0.5 ? -1 : 1, x = side * (4.5 + rnd() * 14), z = 10 - rnd() * 22;
    const s = 0.8 + rnd() * 0.6, y = heightAt(x, z), c = pcol[Math.floor(rnd() * pcol.length)];
    place(stems, k, x, y + 0.2 * s, z, s);
    place(cores, k, x, y + 0.42 * s, z, s);
    for (let j = 0; j < 5; j++) {
      const a = (j / 5) * Math.PI * 2;
      place(petals, k * 5 + j, x + Math.cos(a) * 0.11 * s, y + 0.42 * s, z + Math.sin(a) * 0.11 * s, s, s * 0.45, s);
      petals.setColorAt(k * 5 + j, c);
    }
  }

  // 풀 포기: 가는 원뿔 5개씩
  const NG = 110;
  const blades = instanced(new T.ConeGeometry(0.05, 0.5, 4), new T.MeshStandardMaterial({ color: '#4f9640', roughness: 0.9 }), NG * 5, false);
  for (let k = 0; k < NG; k++) {
    let x = (rnd() - 0.5) * 36, z = 12 - rnd() * 24;
    if (!offPath(x, z, 2.2)) x += 4.5 * Math.sign(x || 1);
    for (let j = 0; j < 5; j++) place(blades, k * 5 + j, x + (rnd() - 0.5) * 0.25, heightAt(x, z) + 0.22, z + (rnd() - 0.5) * 0.25, 1, 1, 1, 0, (rnd() - 0.5) * 0.6, (rnd() - 0.5) * 0.6);
  }

  // 구름(공을 뭉침, 천천히 흐름)
  const clouds = new T.Group();
  const cloudMat = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 1, emissive: '#dfeaf5', emissiveIntensity: 0.55 });
  const cgeo = new T.SphereGeometry(1, 16, 12);
  for (const [x, y, z, s] of [[-22, 17, -60, 2.2], [8, 20, -70, 2.6], [30, 15, -55, 1.8], [-45, 22, -80, 2.4]]) {
    const cl = new T.Group();
    for (let k = 0; k < 6; k++) {
      const b = new T.Mesh(cgeo, cloudMat);
      const r = (0.8 + rnd() * 0.9) * s;
      b.scale.set(r, r * 0.75, r);
      b.position.set((k - 2.5) * 0.9 * s, (rnd() * 0.6 - (k === 0 || k === 5 ? 0.3 : 0)) * s, rnd() * 0.5 * s);
      cl.add(b);
    }
    cl.position.set(x, y, z);
    clouds.add(cl);
  }
  scene.add(clouds);

  // 해: 빛 번짐
  const glow = document.createElement('canvas');
  glow.width = glow.height = 128;
  const gg = glow.getContext('2d');
  const rg = gg.createRadialGradient(64, 64, 0, 64, 64, 64);
  rg.addColorStop(0, 'rgba(255,248,214,1)'); rg.addColorStop(0.28, 'rgba(255,236,160,0.95)');
  rg.addColorStop(0.32, 'rgba(255,240,190,0.45)'); rg.addColorStop(1, 'rgba(255,240,200,0)');
  gg.fillStyle = rg; gg.fillRect(0, 0, 128, 128);
  const sunTex = new T.CanvasTexture(glow);
  sunTex.colorSpace = T.SRGBColorSpace;
  const sp = new T.Sprite(new T.SpriteMaterial({ map: sunTex, fog: false, depthWrite: false, toneMapped: false }));
  sp.position.set(34, 30, -90);
  sp.scale.set(26, 26, 1);
  scene.add(sp);

  return { heightAt, tick: (t) => { clouds.position.x = Math.sin(t * 0.02) * 6; } };
}

export function createScene3D() {
  let cur = null; // { host, renderer, scene, camera, world, figs, ro, raf, ... }
  let token = 0;

  function dispose() {
    if (!cur) return;
    cancelAnimationFrame(cur.raf);
    cur.ro.disconnect();
    cur.scene.traverse((o) => {
      o.geometry?.dispose();
      for (const m of [].concat(o.material || [])) { m.map?.dispose(); m.dispose(); }
    });
    cur.scene.background?.dispose?.();
    cur.renderer.dispose();
    cur.renderer.forceContextLoss();
    cur.renderer.domElement.remove();
    cur.host.classList.remove('is3d');
    for (const f of cur.figs) { f.el.style.removeProperty('font-size'); f.el.style.removeProperty('bottom'); }
    cur = null;
  }

  // 인물: 그림의 윤곽(투명도)에서 가장자리까지 거리를 재어 가운데를 부풀린 입체(앞·뒤 두 겹)로 세움
  // 카메라가 움직이면 두께와 그늘이 보이고, 실제 그림자를 드리움. 그림을 못 받으면 글자 이모지를 그려 씀
  const GRID = 72;
  function inflated(T, img) {
    const N = GRID;
    const c = document.createElement('canvas');
    c.width = c.height = N;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(img, 0, 0, N, N);
    const a = g.getImageData(0, 0, N, N).data;
    const D = new Float32Array(N * N);
    for (let i = 0; i < N * N; i++) D[i] = a[i * 4 + 3] > 100 ? 1e9 : 0;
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
    return geo;
  }
  function figure(T, el, emoji, src) {
    // 그림 색은 살리고(emissive) 부푼 면에만 빛·그늘이 살짝 지게
    const mat = new T.MeshStandardMaterial({ alphaTest: 0.5, side: T.DoubleSide, roughness: 0.55, color: '#9a9a9a', emissive: '#ffffff', emissiveIntensity: 0.62, toneMapped: false });
    const group = new T.Group();
    const front = new T.Mesh(new T.PlaneGeometry(1, 1), mat);
    const back = new T.Mesh(front.geometry, mat);
    back.scale.z = -1;
    for (const m of [front, back]) { m.castShadow = true; group.add(m); }
    const useTex = (tex) => {
      tex.colorSpace = T.SRGBColorSpace;
      tex.anisotropy = 4;
      mat.map = tex; mat.emissiveMap = tex; mat.needsUpdate = true;
      try {
        const geo = inflated(T, tex.image);
        front.geometry.dispose();
        front.geometry = back.geometry = geo;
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
    return { el, mesh: group, h: 2.3, x: 0, amp: 0, ph: Math.random() * 6 };
  }

  // 원근 배치: 앞줄(z=7, 크게) 주인공, 뒷줄(z=1) 조연, 가장 뒤(z=-3, 작게) 나무·집 같은 물건
  // 줄마다 화면에서 다른 인물과 가장 덜 겹치는 자리를 골라 세우고, 인물마다 그 자리 둘레(겹치지 않는 만큼)에서만 왔다 갔다 함
  const FRONT_Z = 7, BACK_Z = 1, DEEP_Z = -3, TALK_STEP = 1.4;
  const ROW_Z = { front: FRONT_Z, back: BACK_Z, deep: DEEP_Z };
  const FRONT_Q = { 1: [0.5], 2: [0.2, 0.8], 3: [0.16, 0.5, 0.84] };
  const halfAt = (z) => Math.tan((cur.camera.fov * Math.PI) / 360) * (cur.base.z - z) * cur.camera.aspect * 0.86;
  const xAt = (q, z) => (q * 2 - 1) * halfAt(z); // 자리(0~1) → 그 깊이의 x
  const halfQ = (f, z) => (f.h * 0.92) / (4 * halfAt(z)); // 인물 몸 반쪽 너비(자리 단위)
  function rows(figs) {
    const byPct = [...figs].sort((p, q) => p.pct - q.pct);
    const front = byPct.filter((f) => f.walks && !f.extra).slice(0, 3);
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
    // 조연(걷는 것) 먼저, 물건은 나중에. 뒷줄에 자리가 없으면 가장 뒤로
    for (const f of [...rest.filter((x) => x.walks), ...rest.filter((x) => !x.walks)]) {
      let row = f.walks ? 'back' : 'deep';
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
  function layout() {
    const { renderer, camera, host, figs } = cur;
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    const portrait = w / h < 1.3;
    camera.aspect = w / h;
    camera.fov = portrait ? 58 : w / h > 3 ? 24 : 36;
    camera.updateProjectionMatrix();
    cur.base = portrait ? { y: 3.2, z: 17 } : { y: 2.6, z: 16 };
    rows(figs);
    for (const f of figs) {
      const z = ROW_Z[f.row];
      // 자리: 가운데 x와 왔다 갔다 할 수 있는 폭
      f.cell = { x: xAt(f.q, z), z, rx: f.qw * 2 * halfAt(z), rz: f.row === 'front' ? 0.6 : 0.8 };
      if (f.x == null) { f.x = f.tx = f.cell.x; f.z = f.tz = z; }
    }
    cur.dirty = 2;
  }

  // 걷기: 쉬었다가 자기 칸 안의 다른 곳으로 걸어감. 말하는 인물은 멈춰 카메라 쪽으로 한 걸음 나옴
  function walk(f, dt, talking) {
    const c = f.cell;
    if (talking) { f.tz = c.z + TALK_STEP; f.tx = f.x; f.wait = 1.5; }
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

  function frame(now) {
    if (!cur) return;
    cur.raf = requestAnimationFrame(frame);
    const live = cur.isPlaying() || now - cur.poke < 4000;
    if (!live && !cur.dirty) { cur.lastT = now; return; }
    if (now - cur.last < 33 && !cur.dirty) return; // 30fps
    const dt = Math.min(0.1, (now - (cur.lastT || now)) / 1000);
    cur.last = cur.lastT = now;
    cur.dirty = Math.max(0, cur.dirty - 1);
    const { camera, figs, T } = cur;
    const t = now / 1000;
    const calm = cur.calm();
    const talk = figs.find((f) => f.el.classList.contains('talk'));
    for (const f of figs) if (!calm && (f.walks || f === talk)) walk(f, dt, f === talk);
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
    cur.world.tick(t);
    for (const c of cur.critters) c.tick(t, camera);
    const rect = cur.host.getBoundingClientRect();
    const v = new T.Vector3();
    for (const f of figs) {
      const amp = calm ? 0 : Number(f.el.style.getPropertyValue('--amp') || 0);
      f.amp += (amp - f.amp) * 0.5;
      const s = f.h * (1 + f.amp * 0.12);
      const breathe = calm ? 0 : Math.sin(t * 2.2 + f.ph) * 0.012;
      const hop = f.moving ? Math.abs(Math.sin(t * f.hopRate + f.ph)) * 0.16 : 0;
      const y = cur.world.heightAt(f.x, f.z) + s / 2 + f.amp * 0.35 + hop;
      f.mesh.scale.set(s * f.flip, s * (1 + breathe), s);
      f.mesh.position.set(f.x, y - 0.06, f.z);
      // 카메라를 반쯤만 따라 돌아 옆면(두께)이 보임. 걸을 때 뒤뚱, 말할 때 갸웃
      f.mesh.rotation.y = Math.atan2(camera.position.x - f.x, camera.position.z - f.z) * 0.5;
      f.mesh.rotation.z = calm ? 0 : (f.moving ? Math.sin(t * f.hopRate * 0.5 + f.ph) * 0.07 : 0) + f.amp * 0.08 * Math.sin(t * 9 + f.ph);
      // 숨긴 글자 인물(.item)을 3D 인물 자리에 겹쳐 둠: 말하는 인물 찾기·말풍선 자리에 씀
      v.set(f.x, y - s / 2, f.z).project(camera);
      const sx = (v.x + 1) / 2, sb = (v.y + 1) / 2;
      v.set(f.x, y + s / 2, f.z).project(camera);
      const top = (v.y + 1) / 2;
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
  }

  // 배경 생물: 꽃 둘레를 나풀대는 나비·벌, 먼 하늘을 가로지르는 새
  function critters(T, scene, bg) {
    const out = [];
    for (const [emoji, count, kind] of CRITTERS[bg] || []) {
      const tex = new T.TextureLoader().load(`art/emoji/${[...emoji].map((c) => c.codePointAt(0).toString(16)).filter((h) => h !== 'fe0f').join('-')}.webp`, (x) => { x.colorSpace = T.SRGBColorSpace; if (cur) cur.dirty = 1; });
      const mat = new T.MeshBasicMaterial({ map: tex, alphaTest: 0.5, side: T.DoubleSide, toneMapped: false });
      for (let k = 0; k < count; k++) {
        const m = new T.Mesh(new T.PlaneGeometry(1, 1), mat);
        const ph = Math.random() * 100;
        if (kind === 'flutter') {
          const cx = (Math.random() < 0.5 ? -1 : 1) * (4 + Math.random() * 7), cz = 2 + Math.random() * 8, sz = 0.42;
          m.castShadow = true;
          out.push({ tick(t, cam) {
            const x = cx + Math.sin(t * 0.35 + ph) * 2.2, z = cz + Math.sin(t * 0.27 + ph * 2) * 1.6;
            m.position.set(x, 1 + Math.sin(t * 1.3 + ph) * 0.4 + Math.abs(Math.sin(t * 7 + ph)) * 0.15, z);
            m.scale.set(sz * (0.55 + 0.45 * Math.abs(Math.cos(t * 14 + ph))) * (Math.cos(t * 0.35 + ph) > 0 ? -1 : 1), sz, 1);
            m.rotation.y = Math.atan2(cam.position.x - x, cam.position.z - z);
          } });
        } else {
          const y = 9 + Math.random() * 4, z = -12 - Math.random() * 20, sp = 2.5 + Math.random() * 1.5, sz = 0.9;
          out.push({ tick(t, cam) {
            const span = 90, x = (((t * sp + ph * 9) % span) + span) % span - span / 2;
            m.position.set(x, y + Math.sin(t * 0.8 + ph) * 0.6, z);
            m.scale.set(-sz, sz * (0.75 + 0.25 * Math.sin(t * 8 + ph)), 1);
            m.rotation.y = Math.atan2(cam.position.x - x, cam.position.z - z);
          } });
        }
        scene.add(m);
      }
    }
    return out;
  }

  return {
    supports: (bg) => SUPPORTED.has(bg),
    get active() { return !!cur; },
    // host: #scene, figs: [{ el, emoji, pct, src }]
    async mount(host, { bg, seed, figs, isPlaying, calm }) {
      const my = ++token;
      dispose();
      if (!SUPPORTED.has(bg)) return false;
      let T;
      try { T = await loadThree(); } catch (_) { return false; }
      if (my !== token || !host.isConnected) return false;
      const renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = T.PCFSoftShadowMap;
      renderer.toneMapping = T.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.outputColorSpace = T.SRGBColorSpace;
      renderer.domElement.className = 'scene3d';
      renderer.domElement.setAttribute('aria-hidden', 'true');
      const scene = new T.Scene();
      const camera = new T.PerspectiveCamera(36, 2, 0.1, 400);
      cur = { T, host, renderer, scene, camera, figs: [], raf: 0, last: 0, poke: performance.now(), dirty: 2, snap: true, look: { x: 0 }, isPlaying, calm, base: { y: 2.6, z: 16 } };
      cur.world = buildField(T, scene, seed);
      cur.figs = figs.map((f) => Object.assign(figure(T, f.el, f.emoji, f.src), {
        pct: f.pct, extra: !!f.extra, walks: !!f.walks, x: null, wait: 1 + Math.random() * 3, face: 1, flip: 1, moving: false,
        speed: SLOW.test(f.emoji) ? 0.35 : 0.9 + Math.random() * 0.4, hopRate: SLOW.test(f.emoji) ? 5 : 9 + Math.random() * 3,
      }));
      cur.critters = critters(T, scene, bg);
      for (const f of cur.figs) scene.add(f.mesh);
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
    // 재생 상태가 바뀌거나 마우스가 움직이면 잠시 움직임을 이어 감
    poke() { if (cur) cur.poke = performance.now(); },
  };
}
