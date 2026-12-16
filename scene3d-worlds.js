// 3D 장면의 배경 9종: 들판·숲·하늘·강·집 안·마을·궁궐·밤·도시. 모두 코드로 만듦(모델·그림 파일 없음)
// 3D를 켤 때만 받음(scene3d.js가 불러옴)
// 배경마다 { heightAt(x, z), tick(t), fig: { glow, tint }, water?, critters? }를 돌려줌
// east: 한국·동아시아 이야기면 집 안·마을·궁궐을 한옥·초가·전각으로, 아니면 서양식으로
// 인물이 서는 곳(x -15~15, z -6~10)은 언제나 평평하게 비워 둠

export function rng(seed) {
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
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ss = (a, b, v) => { const t = cl((v - a) / (b - a)); return t * t * (3 - 2 * t); };
// 집 둘레 좌표: 집 가운데(hx, hz)에서 ry만큼 돈 지역 좌표(lx, lz) → 세계 좌표
const rot = (hx, hz, ry) => (lx, lz) => [hx + Math.cos(ry) * lx + Math.sin(ry) * lz, hz - Math.sin(ry) * lx + Math.cos(ry) * lz];

// 처마 끝이 들린 우진각 지붕(한옥·전각). 가로 w, 세로 d, 높이 h, curl = 추녀 끝 들림
function hipRoof(T, w, d, h, curl) {
  const g = new T.CylinderGeometry(1, 1, 1, 32, 6, false);
  const p = g.attributes.position;
  const ridge = Math.max(0.05, (w - d) / 2);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const f = y + 0.5; // 0 처마 ~ 1 용마루
    const r = Math.hypot(x, z);
    let u = 0, v = 0;
    if (r > 1e-6) { const cx = x / r, cz = z / r, m = Math.max(Math.abs(cx), Math.abs(cz)); u = (cx / m) * r; v = (cz / m) * r; }
    const corner = Math.min(Math.abs(u), Math.abs(v)) ** 2;
    const flare = 1 + 0.06 * corner * (1 - f);
    const hx = (w / 2) * (1 - f) + ridge * f, hz = (d / 2) * (1 - f) + 0.03 * f;
    p.setXYZ(i, u * hx * flare, h * (0.3 * f + 0.7 * f ** 1.8) + curl * corner * (1 - f) ** 3, v * hz * flare);
  }
  g.computeVertexNormals();
  return g;
}

function kit(T, scene, seed) {
  const rnd = rng(seed);
  const fbm = noiseOf(rnd);
  const C = (c) => new T.Color(c);
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const std = (color, o = {}) => new T.MeshStandardMaterial({ color, roughness: 0.85, ...o });

  const canvasTex = (w, h, draw, rx = 1, ry = 1) => {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(rx, ry);
    t.anisotropy = 4;
    return t;
  };
  const roofTex = canvasTex(32, 4, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, 0);
    gr.addColorStop(0, '#9a9a9a'); gr.addColorStop(0.5, '#ffffff'); gr.addColorStop(1, '#9a9a9a');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }, 140, 1);

  const gable = (() => {
    const sh = new T.Shape();
    sh.moveTo(-0.5, 0); sh.lineTo(0.5, 0); sh.lineTo(0, 1); sh.closePath();
    const g = new T.ExtrudeGeometry(sh, { depth: 1, bevelEnabled: false });
    g.translate(0, 0, -0.5);
    g.rotateY(Math.PI / 2); // 용마루가 x 방향
    return g;
  })();
  const G = {
    box: new T.BoxGeometry(1, 1, 1),
    cyl: new T.CylinderGeometry(0.5, 0.5, 1, 12),
    ball: new T.IcosahedronGeometry(1, 1),
    smooth: new T.IcosahedronGeometry(1, 3),
    cone: new T.ConeGeometry(1, 1.5, 8),
    peak: new T.ConeGeometry(1, 1, 16),
    dome: new T.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2),
    trunk: new T.CylinderGeometry(0.16, 0.24, 1.6, 8),
    blade: new T.ConeGeometry(0.05, 0.5, 4),
    petal: new T.SphereGeometry(0.11, 8, 6),
    hip: hipRoof(T, 1, 0.62, 0.45, 0.12),
    gable,
  };
  const M = {
    tint: std('#ffffff'),
    rough: std('#ffffff', { roughness: 0.95, flatShading: true }),
    leaf: std('#ffffff', { roughness: 0.8, flatShading: true }),
    gloss: std('#ffffff', { roughness: 0.3 }),
    trunk: std('#8a5a3c', { roughness: 0.9 }),
    straw: std('#ffffff', { roughness: 1 }),
    roof: std('#ffffff', { roughness: 0.75, map: roofTex }),
    lit: new T.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }),
    cloud: std('#ffffff', { roughness: 1, emissive: '#dfeaf5', emissiveIntensity: 0.55 }),
  };

  // 같은 모양·재질은 한 번에 그림(InstancedMesh). 색은 하나하나 따로
  const groups = new Map();
  const m4 = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), p3 = new T.Vector3(), s3 = new T.Vector3();
  const add = (geo, mat, x, y, z, sx = 1, sy = sx, sz = sx, ry = 0, rx = 0, rz = 0, color = null, shadow = true) => {
    const key = geo.uuid + mat.uuid + (shadow ? 's' : '');
    let g = groups.get(key);
    if (!g) groups.set(key, (g = { geo, mat, items: [], shadow }));
    q.setFromEuler(e.set(rx, ry, rz, 'YXZ'));
    g.items.push([m4.compose(p3.set(x, y, z), q, s3.set(sx, sy, sz)).clone(), color == null ? null : C(color)]);
  };
  const box = (x, y, z, sx, sy, sz, color, ry = 0, mat = M.tint) => add(G.box, mat, x, y, z, sx, sy, sz, ry, 0, 0, color);
  const flush = () => {
    const white = C('#ffffff');
    for (const g of groups.values()) {
      const im = new T.InstancedMesh(g.geo, g.mat, g.items.length);
      const tinted = g.items.some(([, c]) => c);
      g.items.forEach(([m, c], i) => { im.setMatrixAt(i, m); if (tinted) im.setColorAt(i, c || white); });
      im.castShadow = g.shadow; im.receiveShadow = true;
      scene.add(im);
    }
    groups.clear();
  };

  const sky = (stops, fog, near, far) => {
    const tex = canvasTex(4, 256, (g) => {
      const gr = g.createLinearGradient(0, 0, 0, 256);
      stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c));
      g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
    });
    tex.wrapS = tex.wrapT = T.ClampToEdgeWrapping;
    scene.background = tex;
    scene.fog = fog ? new T.Fog(C(fog), near, far) : null;
  };
  const lights = ({ hemi, sun, span = 36 }) => {
    scene.add(new T.HemisphereLight(hemi[0], hemi[1], hemi[2]));
    const l = new T.DirectionalLight(sun[0], sun[1]);
    l.position.set(...sun[2]);
    l.target.position.set(0, 0, -6);
    l.castShadow = true;
    l.shadow.mapSize.set(2048, 2048);
    Object.assign(l.shadow.camera, { left: -span, right: span, top: span, bottom: -span, near: 1, far: 140 });
    l.shadow.bias = -0.0005;
    l.shadow.normalBias = 0.02;
    scene.add(l, l.target);
    return l;
  };
  const ground = (heightAt, colorAt, { w = 240, d = 200, sx = 150, sz = 125, cz = -70, mat = {} } = {}) => {
    const geo = new T.PlaneGeometry(w, d, sx, sz);
    geo.rotateX(-Math.PI / 2);
    geo.translate(0, 0, cz);
    const pos = geo.attributes.position;
    const col = new Float32Array(pos.count * 3), c = new T.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      pos.setY(i, heightAt(x, z));
      colorAt(x, z, c);
      col.set([c.r, c.g, c.b], i * 3);
    }
    geo.setAttribute('color', new T.BufferAttribute(col, 3));
    geo.computeVertexNormals();
    const m = new T.Mesh(geo, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, ...mat }));
    m.receiveShadow = true;
    scene.add(m);
    return m;
  };
  // 흙길: 땅 위에 띠를 얹음
  const path = (pathX, heightAt, color, z0 = 15, z1 = -48, width = (z) => 1.25 + Math.max(0, z) * 0.025) => {
    const pv = [], pi = [];
    let n = 0;
    for (let z = z0; z >= z1; z -= 0.6) {
      const w = width(z), x = pathX(z);
      pv.push(x - w, heightAt(x - w, z) + 0.03, z, x + w, heightAt(x + w, z) + 0.03, z);
      if (n) pi.push(n * 2 - 2, n * 2 - 1, n * 2, n * 2 - 1, n * 2 + 1, n * 2);
      n++;
    }
    const pg = new T.BufferGeometry();
    pg.setAttribute('position', new T.Float32BufferAttribute(pv, 3));
    pg.setIndex(pi);
    pg.computeVertexNormals();
    const m = new T.Mesh(pg, std(color, { roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 }));
    m.receiveShadow = true;
    scene.add(m);
  };
  // 나무: 둥근 나무(공 3개)와 바늘잎나무(원뿔 3개). tall은 줄기 길이 배수
  const tree = (x, y, z, s, kind, color, tall = 1) => {
    add(G.trunk, M.trunk, x, y + 0.8 * s * tall, z, s, s * tall, s);
    const up = (tall - 1) * 1.6 * s;
    if (kind === 'round') {
      for (let j = 0; j < 3; j++) {
        const r = (0.9 + rnd() * 0.4) * s;
        add(G.ball, M.leaf, x + (rnd() - 0.5) * 0.9 * s, y + up + (2 + rnd() * 0.7) * s, z + (rnd() - 0.5) * 0.6 * s, r, r, r, rnd() * 6, 0, 0, color);
      }
    } else {
      for (let j = 0; j < 3; j++) {
        const r = (1.15 - j * 0.3) * s;
        add(G.cone, M.leaf, x, y + up + (1.6 + j * 0.85) * s, z, r, s, r, 0, 0, 0, color);
      }
    }
  };
  const woods = (n, { xs = 110, z0 = -18, z1 = -68, skip = () => false, heightAt, leaf, pine = 0.3, s0 = 0.9, s1 = 1.6, tall = 1 }) => {
    for (let k = 0; k < n; k++) {
      const z = z0 + (z1 - z0) * rnd(), x = (rnd() - 0.5) * xs;
      if (skip(x, z)) continue;
      tree(x, heightAt(x, z) - 0.05, z, s0 + rnd() * (s1 - s0), rnd() < pine ? 'pine' : 'round', pick(leaf), tall);
    }
  };
  const bushes = (n, spot, heightAt, colors = ['#5aa64a', '#4f9a43', '#66b052']) => {
    for (let k = 0; k < n; k++) {
      const at = spot(); if (!at) continue;
      const [x, z] = at, r = 0.5 + rnd() * 0.5;
      add(G.ball, M.leaf, x, heightAt(x, z) + 0.2, z, r, r * 0.7, r, rnd() * 6, 0, 0, pick(colors));
    }
  };
  const flowers = (n, spot, heightAt, colors = ['#ff8fb1', '#ffd34d', '#ffffff', '#c39bff', '#ff9d5c']) => {
    for (let k = 0; k < n; k++) {
      const at = spot(); if (!at) continue;
      const [x, z] = at, s = 0.8 + rnd() * 0.6, y = heightAt(x, z), c = pick(colors);
      add(G.cyl, M.tint, x, y + 0.2 * s, z, 0.04 * s, 0.4 * s, 0.04 * s, 0, 0, 0, '#4c8f3a', false);
      add(G.petal, M.tint, x, y + 0.42 * s, z, s * 0.7, s * 0.7, s * 0.7, 0, 0, 0, '#ffcf3a', false);
      for (let j = 0; j < 5; j++) {
        const a = (j / 5) * Math.PI * 2;
        add(G.petal, M.tint, x + Math.cos(a) * 0.11 * s, y + 0.42 * s, z + Math.sin(a) * 0.11 * s, s, s * 0.45, s, 0, 0, 0, c);
      }
    }
  };
  const grass = (n, spot, heightAt, color = '#4f9640') => {
    for (let k = 0; k < n; k++) {
      const at = spot(); if (!at) continue;
      const [x, z] = at, y = heightAt(x, z) + 0.22;
      for (let j = 0; j < 5; j++) add(G.blade, M.tint, x + (rnd() - 0.5) * 0.25, y, z + (rnd() - 0.5) * 0.25, 1, 1, 1, 0, (rnd() - 0.5) * 0.6, (rnd() - 0.5) * 0.6, color, false);
    }
  };
  // 구름(공을 뭉침). 무리를 돌려줘 천천히 흘려 보냄
  const clouds = (list) => {
    const group = new T.Group();
    for (const [x, y, z, s] of list) {
      const cl = new T.Group();
      for (let k = 0; k < 6; k++) {
        const b = new T.Mesh(G.smooth, M.cloud);
        const r = (0.8 + rnd() * 0.9) * s;
        b.scale.set(r, r * 0.75, r);
        b.position.set((k - 2.5) * 0.9 * s, (rnd() * 0.6 - (k === 0 || k === 5 ? 0.3 : 0)) * s, rnd() * 0.5 * s);
        cl.add(b);
      }
      cl.position.set(x, y, z);
      group.add(cl);
    }
    scene.add(group);
    return group;
  };
  // 하늘에 그린 큰 것(해·달·떠 있는 섬): 이야기의 하늘 그림(☀️🌙)이 겹치지 않게 피해 갈 자리
  const skyObjs = [];
  // 빛 번짐(해·달)
  const glow = (stops, pos, size) => {
    skyObjs.push({ x: pos[0], y: pos[1], z: pos[2], r: size * 0.2 });
    const tex = canvasTex(128, 128, (g) => {
      const rg = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      for (const [at, c] of stops) rg.addColorStop(at, c);
      g.fillStyle = rg; g.fillRect(0, 0, 128, 128);
    });
    const sp = new T.Sprite(new T.SpriteMaterial({ map: tex, fog: false, depthWrite: false, toneMapped: false }));
    sp.position.set(...pos);
    sp.scale.set(size, size, 1);
    scene.add(sp);
    return sp;
  };
  const dotTex = () => canvasTex(64, 64, (g) => {
    const rg = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(0.3, 'rgba(255,255,255,0.8)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = rg; g.fillRect(0, 0, 64, 64);
  });
  // 떠다니는 작은 빛(반딧불이·먼지). 돌려준 tick으로 움직임
  const motes = (n, { box: [x0, x1, y0, y1, z0, z1], color, size, opacity = 1, blink = false, speed = 0.3 }) => {
    const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), seedP = [];
    const c = C(color);
    for (let i = 0; i < n; i++) {
      const b = [x0 + rnd() * (x1 - x0), y0 + rnd() * (y1 - y0), z0 + rnd() * (z1 - z0)];
      seedP.push([...b, rnd() * 100, 0.5 + rnd()]);
      pos.set(b, i * 3);
      col.set([c.r, c.g, c.b], i * 3);
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    geo.setAttribute('color', new T.BufferAttribute(col, 3));
    const pts = new T.Points(geo, new T.PointsMaterial({
      size, map: dotTex(), vertexColors: true, transparent: true, opacity, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false,
    }));
    scene.add(pts);
    return (t) => {
      for (let i = 0; i < n; i++) {
        const [bx, by, bz, ph, sp] = seedP[i];
        pos[i * 3] = bx + Math.sin(t * speed * sp + ph) * 1.2;
        pos[i * 3 + 1] = by + Math.sin(t * speed * 1.3 * sp + ph * 2) * 0.5;
        pos[i * 3 + 2] = bz + Math.cos(t * speed * 0.8 * sp + ph) * 1.2;
        if (blink) {
          const b = Math.max(0, Math.sin(t * 1.6 * sp + ph)) ** 2;
          col.set([c.r * b, c.g * b, c.b * b], i * 3);
        }
      }
      geo.attributes.position.needsUpdate = true;
      if (blink) geo.attributes.color.needsUpdate = true;
    };
  };

  // 한옥: 기단·벽·기둥·창호지 문과 창·툇마루. giwa면 기와지붕, 아니면 초가지붕
  const hanok = (x, z, ry, { s = 1, giwa = false, night = false, y = 0, fence = false } = {}) => {
    const at = rot(x, z, ry);
    const P = (lx, ly, lz, sx, sy, sz, color, mat = M.tint, geo = G.box) => { const [px, pz] = at(lx, lz); add(geo, mat, px, y + ly, pz, sx, sy, sz, ry, 0, 0, color); };
    const w = 4.4 * s, d = 2.8 * s, wh = 1.6 * s, base = 0.35 * s, wood = '#6b4a30';
    P(0, base / 2, 0, w + 0.8 * s, base, d + 0.8 * s, '#b8b0a2');
    P(0, base + wh / 2, 0, w, wh, d, giwa ? '#f4efe6' : '#eadcb8');
    for (const lx of [-w / 2, -w / 6, w / 6, w / 2]) P(lx, base + wh / 2, d / 2 + 0.05, 0.2 * s, wh, 0.2 * s, wood);
    P(0, base + wh - 0.08 * s, d / 2 + 0.06, w + 0.1, 0.16 * s, 0.2 * s, wood);
    const paper = night ? '#ffc96e' : '#f8f1df', pm = night ? M.lit : M.tint;
    P(-w / 3, base + 0.72 * s, d / 2 + 0.04, 0.95 * s, 1.15 * s, 0.05, paper, pm);
    P(w / 3, base + 0.95 * s, d / 2 + 0.04, 0.8 * s, 0.55 * s, 0.05, paper, pm);
    for (const k of [-1, 0, 1]) P(-w / 3 + k * 0.3 * s, base + 0.72 * s, d / 2 + 0.08, 0.04 * s, 1.15 * s, 0.03, wood);
    P(-w / 3, base + 0.72 * s, d / 2 + 0.08, 0.95 * s, 0.04 * s, 0.03, wood);
    P(w / 3, base + 0.95 * s, d / 2 + 0.08, 0.04 * s, 0.55 * s, 0.03, wood);
    P(0, base + 0.12 * s, d / 2 + 0.45 * s, w * 0.72, 0.1 * s, 0.75 * s, '#b08355');
    if (giwa) {
      const W = w + 1.7 * s;
      P(0, base + wh - 0.1 * s, 0, W, W * 0.6, W, '#4f5765', M.roof, G.hip);
      P(0, base + wh - 0.1 * s + 0.45 * W * 0.6, 0, W * 0.38 + 0.4 * s, 0.24 * s, 0.32 * s, '#d9d4c8');
    } else {
      P(0, base + wh - 0.1 * s, 0, w / 2 + 0.8 * s, 1.2 * s, d / 2 + 0.85 * s, '#c9a25a', M.straw, G.dome);
      P(0, base + wh - 0.1 * s + 1.12 * s, 0, w * 0.5, 0.16 * s, 0.34 * s, '#a8843f', M.straw);
    }
    if (fence) {
      // 돌담: 집 둘레, 앞은 드나드는 틈
      const fw = w / 2 + 1.8 * s, fd = d / 2 + 1.8 * s;
      const seg = (ax, az, bx, bz) => {
        const len = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(len / 0.8));
        for (let i = 0; i < n; i++) {
          const u = (i + 0.5) / n, lx = ax + (bx - ax) * u, lz = az + (bz - az) * u;
          const [px, pz] = at(lx, lz);
          add(G.ball, M.rough, px, y + 0.35 * s, pz, 0.5 * s, 0.42 * s, 0.45 * s, rnd() * 6, 0, 0, pick(['#a39d92', '#b3ada2', '#948e84']));
          add(G.ball, M.rough, px, y + 0.78 * s, pz, 0.42 * s, 0.32 * s, 0.4 * s, rnd() * 6, 0, 0, pick(['#a39d92', '#b3ada2']));
        }
      };
      seg(-fw, -fd, fw, -fd); seg(-fw, -fd, -fw, fd); seg(fw, -fd, fw, fd);
      seg(-fw, fd, -1.2 * s, fd); seg(1.2 * s, fd, fw, fd);
    }
  };
  // 서양 집: 벽·박공지붕·굴뚝·문·창문·꽃상자
  const westHouse = (x, z, ry, { s = 1, night = false, y = 0 } = {}) => {
    const at = rot(x, z, ry);
    const P = (lx, ly, lz, sx, sy, sz, color, mat = M.tint, geo = G.box) => { const [px, pz] = at(lx, lz); add(geo, mat, px, y + ly, pz, sx, sy, sz, ry, 0, 0, color); };
    const w = 4 * s, d = 3.2 * s, wh = 2.6 * s;
    P(0, wh / 2, 0, w, wh, d, pick(['#f4e6c6', '#f1d2b6', '#e6ecef', '#f6efe2', '#efdcef', '#e3efd9']));
    P(0, wh, 0, w + 0.7 * s, 1.7 * s, d + 0.7 * s, pick(['#c4553d', '#a5482f', '#5d6d86', '#7d5a44', '#b8613f']), M.tint, G.gable);
    P(w * 0.28, wh + 1.1 * s, -d * 0.15, 0.5 * s, 1.5 * s, 0.5 * s, '#9c5a45');
    P(0, 0.65 * s, d / 2 + 0.03, 0.8 * s, 1.3 * s, 0.06, '#6a4a34');
    for (const lx of [-w * 0.3, w * 0.3]) {
      P(lx, 1.55 * s, d / 2 + 0.03, 0.85 * s, 0.85 * s, 0.05, '#ffffff');
      P(lx, 1.55 * s, d / 2 + 0.06, 0.65 * s, 0.65 * s, 0.04, night ? '#ffd27a' : '#a9d3f0', night ? M.lit : M.gloss);
      P(lx, 1.02 * s, d / 2 + 0.16, 0.85 * s, 0.2 * s, 0.25 * s, '#7a4f32');
      for (let j = 0; j < 3; j++) P(lx + (j - 1) * 0.25 * s, 1.18 * s, d / 2 + 0.16, 0.12 * s, 0.12 * s, 0.12 * s, pick(['#ff7a9a', '#ffd34d', '#ff9d5c', '#ffffff']), M.leaf, G.ball);
    }
  };

  return { T, scene, rnd, fbm, C, pick, std, canvasTex, G, M, add, box, flush, sky, lights, ground, path, tree, woods, bushes, flowers, grass, clouds, glow, motes, hanok, westHouse, skyObjs };
}

// 들판 생김새(언덕·흙길): 들판·마을·밤이 같이 씀
function meadow(k, { flatTo = 4, hills = 9 } = {}) {
  const { rnd, fbm } = k;
  const phase = rnd() * 6;
  const pathX = (z) => Math.sin(z * 0.06 + phase) * 4.5 * cl((14 - z) / 40);
  const heightAt = (x, z) => {
    const far = cl((flatTo - z) / 40);
    return fbm(x * 0.045 + 3, z * 0.045 + 7) * hills * far * far + fbm(x * 0.2, z * 0.2) * 0.3 * far;
  };
  return { pathX, heightAt, offPath: (x, z, gap) => Math.abs(x - pathX(z)) > gap };
}
const SUN = [[0, 'rgba(255,248,214,1)'], [0.28, 'rgba(255,236,160,0.95)'], [0.32, 'rgba(255,240,190,0.45)'], [1, 'rgba(255,240,200,0)']];
const DAY_CLOUDS = [[-22, 17, -60, 2.2], [8, 20, -70, 2.6], [30, 15, -55, 1.8], [-45, 22, -80, 2.4]];
const side = (k, a, b) => (k.rnd() < 0.5 ? -1 : 1) * (a + k.rnd() * (b - a));

// ── 들판: 앞은 평평, 멀수록 언덕. 굽은 흙길, 양옆 나무·덤불·꽃·풀, 구름, 해
function field(k) {
  const { C, fbm, rnd } = k;
  const { pathX, heightAt, offPath } = meadow(k);
  k.sky(['#7fbdf0', '#bfe0f8', '#eef7fc'], '#dcecf6', 30, 120);
  k.lights({ hemi: ['#e4f3ff', '#5d8a45', 1.35], sun: ['#fff1d2', 2.6, [-18, 26, 14]] });
  const c1 = C('#8cc85e'), c2 = C('#5fa448'), c3 = C('#b9dc7a');
  k.ground(heightAt, (x, z, c) => c.copy(c2).lerp(c1, fbm(x * 0.08 + 11, z * 0.08)).lerp(c3, Math.max(0, fbm(x * 0.03, z * 0.03 + 5) - 0.45)));
  k.path(pathX, heightAt, '#e6d3a0');
  const leaf = ['#4f9a43', '#5fae4c', '#3f8a3c', '#6dbb55'];
  for (const [x, z, s] of [[-13.5, 4, 1.5], [13, 2, 1.4], [-9.5, -6, 1.1], [10.5, -9, 1.2]]) k.tree(x, heightAt(x, z) - 0.05, z, s, 'round', k.pick(leaf));
  k.woods(70, { heightAt, leaf, skip: (x, z) => !offPath(x, z, 3) });
  k.bushes(18, () => [side(k, 6, 18), 6 - rnd() * 26], heightAt);
  k.flowers(140, () => [side(k, 4.5, 18.5), 10 - rnd() * 22], heightAt);
  k.grass(110, () => { const x = (rnd() - 0.5) * 36, z = 12 - rnd() * 24; return [offPath(x, z, 2.2) ? x : x + 4.5 * Math.sign(x || 1), z]; }, heightAt);
  const clouds = k.clouds(DAY_CLOUDS);
  k.glow(SUN, [34, 30, -90], 26);
  k.flush();
  return { heightAt, tick: (t) => { clouds.position.x = Math.sin(t * 0.02) * 6; } };
}

// ── 숲: 키 큰 나무가 둘레를 감싸고 햇살이 비스듬히 내림. 고사리·버섯·바위·쓰러진 통나무
// 동아시아 이야기면 반쯤은 대나무 숲
function forest(k, { east }) {
  const { T, C, fbm, rnd, add, G, M, pick } = k;
  const bamboo = east && rnd() < 0.5;
  const phase = rnd() * 6, trail = rnd() < 0.6;
  const pathX = (z) => Math.sin(z * 0.08 + phase) * 3 * cl((12 - z) / 30);
  const heightAt = (x, z) => { const far = cl((2 - z) / 30); return fbm(x * 0.06 + 1, z * 0.06 + 4) * 4 * far * far + fbm(x * 0.25, z * 0.25) * 0.25 * far; };
  k.sky(bamboo ? ['#bfe3d0', '#dcefdc', '#f1f8ea'] : ['#a8d6e6', '#cfe8d6', '#eef6e2'], bamboo ? '#d8ebd2' : '#cfe3c6', 14, 75);
  k.lights({ hemi: ['#effbe6', '#3d6a35', 1.25], sun: ['#fff0c8', 2.3, [-8, 30, 8]] });
  const c1 = C('#6aa84f'), c2 = C('#4b8a3a'), c3 = C('#8b7a4a');
  k.ground(heightAt, (x, z, c) => c.copy(c2).lerp(c1, fbm(x * 0.09 + 5, z * 0.09)).lerp(c3, cl((fbm(x * 0.05 + 9, z * 0.05) - 0.5) * 2.5) * 0.6));
  if (trail) k.path(pathX, heightAt, '#c9b07c', 14, -40, (z) => 0.9 + Math.max(0, z) * 0.02);
  const stage = (x, z) => Math.abs(x) < 6.5 && z > -9;
  const onTrail = (x, z) => trail && Math.abs(x - pathX(z)) < 2;
  if (bamboo) {
    const stalk = new T.CylinderGeometry(0.11, 0.13, 1, 7);
    const greens = ['#7fae4b', '#8fbd57', '#6e9c40', '#9cc463'];
    for (let i = 0; i < 320; i++) {
      const x = (rnd() - 0.5) * 90, z = 12 - rnd() * 70;
      if (stage(x, z) || onTrail(x, z)) continue;
      const h = 9 + rnd() * 7, y = heightAt(x, z), r = 0.8 + rnd() * 0.5, tilt = (rnd() - 0.5) * 0.08, col = pick(greens);
      add(stalk, M.gloss, x, y + h / 2, z, r, h, r, 0, tilt, tilt * 0.7, col);
      const rz = tilt * 0.7, ux = -Math.sin(rz), uy = Math.cos(tilt) * Math.cos(rz), uz = Math.sin(tilt) * Math.cos(rz);
      for (let n = 1.4; n < h; n += 1.5) add(G.cyl, M.tint, x + ux * (n - h / 2), y + h / 2 + uy * (n - h / 2), z + uz * (n - h / 2), 0.29 * r, 0.06, 0.29 * r, 0, tilt, rz, '#5f8a38', false);
      for (let j = 0; j < 4; j++) add(G.ball, M.leaf, x + (rnd() - 0.5) * 1.6, y + h * (0.62 + j * 0.1), z + (rnd() - 0.5) * 1.6, 0.9 + rnd() * 0.7, 0.22, 0.45 + rnd() * 0.3, rnd() * 6, 0, (rnd() - 0.5) * 0.6, pick(['#5f9a3c', '#79b04c', '#8cc25a']));
    }
  } else {
    const leaf = ['#3f8a3c', '#4f9a43', '#2f7a3a', '#5fae4c', '#367f45'];
    for (const [x, z, s] of [[-10.5, 5, 1.9], [10, 3, 2], [-8, -4, 1.6], [8.5, -7, 1.7], [-13, -1, 1.5], [13, -2, 1.6]]) k.tree(x, heightAt(x, z) - 0.05, z, s, rnd() < 0.75 ? 'round' : 'pine', pick(leaf), 1.6);
    k.woods(180, { xs: 140, z0: 6, z1: -65, heightAt, leaf, pine: 0.35, s0: 1.1, s1: 2, tall: 1.5, skip: (x, z) => stage(x, z) || onTrail(x, z) });
  }
  // 덤불·고사리·버섯·바위·통나무: 무대 양옆과 뒤
  const aside = () => [side(k, 6, 16), 8 - rnd() * 20];
  k.bushes(22, aside, heightAt, ['#3f8a3c', '#4f9a43', '#5aa64a']);
  for (let i = 0; i < 34; i++) {
    const [x, z] = aside(), y = heightAt(x, z);
    for (let j = 0; j < 7; j++) {
      const a = (j / 7) * Math.PI * 2 + rnd();
      add(G.cone, M.leaf, x + Math.cos(a) * 0.35, y + 0.3, z + Math.sin(a) * 0.35, 0.16, 0.55, 0.05, -a + Math.PI / 2, 0, 1.0, pick(['#4f9a43', '#5fae4c', '#3f8a3c']), false);
    }
  }
  for (let i = 0; i < 18; i++) {
    const [x, z] = aside(), y = heightAt(x, z), s = 0.6 + rnd() * 0.6;
    add(G.cyl, M.tint, x, y + 0.18 * s, z, 0.14 * s, 0.36 * s, 0.14 * s, 0, 0, 0, '#f3ead8');
    add(G.dome, M.gloss, x, y + 0.33 * s, z, 0.32 * s, 0.24 * s, 0.32 * s, 0, 0, 0, pick(['#e2493b', '#d9602f', '#c9a06a']));
  }
  for (let i = 0; i < 12; i++) {
    const [x, z] = aside(), r = 0.4 + rnd() * 0.7;
    add(G.ball, M.rough, x, heightAt(x, z) + r * 0.3, z, r, r * 0.7, r * 0.9, rnd() * 6, 0, 0, pick(['#8e9690', '#7f8a7e', '#9aa39a']));
  }
  for (let i = 0; i < 2; i++) {
    const x = side(k, 7, 11), z = -1 - rnd() * 6, len = 3 + rnd() * 2;
    add(G.cyl, M.trunk, x, heightAt(x, z) + 0.32, z, 0.64, len, 0.64, rnd() * 3, 0, Math.PI / 2);
  }
  // 햇살: 나뭇잎 사이로 비스듬히 내리는 빛줄기
  const beamTex = k.canvasTex(32, 256, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(0.7, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 32, 256);
    const ed = g.createLinearGradient(0, 0, 32, 0);
    ed.addColorStop(0, 'rgba(0,0,0,1)'); ed.addColorStop(0.5, 'rgba(0,0,0,0)'); ed.addColorStop(1, 'rgba(0,0,0,1)');
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = ed; g.fillRect(0, 0, 32, 256);
  });
  const beams = [];
  for (let i = 0; i < 6; i++) {
    const m = new T.Mesh(new T.PlaneGeometry(2.2 + rnd() * 2, 28), new T.MeshBasicMaterial({
      map: beamTex, color: '#fff2c0', transparent: true, opacity: 0.16, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, toneMapped: false,
    }));
    m.position.set((rnd() - 0.5) * 30, 12, -6 - rnd() * 22);
    m.rotation.z = -0.38;
    k.scene.add(m);
    beams.push([m, rnd() * 6]);
  }
  k.flush();
  return {
    heightAt, fig: { glow: 0.58 },
    tick: (t) => { for (const [m, ph] of beams) m.material.opacity = 0.16 * (0.7 + 0.3 * Math.sin(t * 0.35 + ph)); },
  };
}
// ── 하늘: 구름 바다 위. 인물은 구름 바닥에 서고, 멀리 떠 있는 섬과 무지개
function skyland(k) {
  const { T, C, fbm, rnd, add, G, M, pick } = k;
  const heightAt = (x, z) => {
    const far = cl((-6 - z) / 30), wide = cl((Math.abs(x) - 10) / 12);
    return (fbm(x * 0.13 + 2, z * 0.13 + 3) - 0.5) * 0.7 + Math.max(far, wide) * fbm(x * 0.05, z * 0.05 + 9) * 3;
  };
  k.sky(['#4f9fe6', '#9fd0f5', '#e8f4fd'], '#eaf3fb', 40, 160);
  k.lights({ hemi: ['#ffffff', '#c9d8ea', 1.5], sun: ['#fff6e0', 2.3, [-16, 26, 12]] });
  const a = C('#ffffff'), b = C('#c9d9ec'), h = C('#f6e9f3');
  k.ground(heightAt, (x, z, c) => c.copy(b).lerp(a, ss(0.3, 0.7, fbm(x * 0.12 + 4, z * 0.12))).lerp(h, cl(fbm(x * 0.03, z * 0.03 + 2) - 0.55) * 0.8), { w: 320, d: 260, cz: -90, mat: { emissive: '#dfe8f2', emissiveIntensity: 0.12 } });
  // 구름 덩이: 무대 양옆, 뒤, 아주 멀리(구름 바다)
  const puff = (x, z, r, lift = 0) => add(G.smooth, M.cloud, x, heightAt(x, z) - r * 0.25 + lift, z, r, r * 0.7, r);
  for (let i = 0; i < 70; i++) puff(side(k, 9, 30), 10 - rnd() * 24, 1 + rnd() * 1.8);
  for (let i = 0; i < 40; i++) puff((rnd() - 0.5) * 70, -14 - rnd() * 26, 2 + rnd() * 2.5);
  for (let i = 0; i < 70; i++) puff((rnd() - 0.5) * 260, -45 - rnd() * 100, 4 + rnd() * 6, -1);
  // 떠 있는 섬
  for (let i = 0; i < 3; i++) {
    const x = side(k, 14, 45), y = 6 + rnd() * 8, z = -45 - rnd() * 35, r = 2.5 + rnd() * 2;
    k.skyObjs.push({ x, y: y - r * 0.4, z, r: r * 1.6 });
    add(G.peak, M.rough, x, y - r * 0.8, z, r, r * 1.6, r, rnd() * 6, Math.PI, 0, pick(['#a87a52', '#9a6e48']));
    add(G.cyl, M.tint, x, y + 0.1, z, r * 2, 0.4, r * 2, 0, 0, 0, '#79c25a');
    k.tree(x + (rnd() - 0.5) * r, y + 0.25, z + (rnd() - 0.5) * r * 0.5, 0.7 + rnd() * 0.4, rnd() < 0.7 ? 'round' : 'pine', pick(['#5fae4c', '#4f9a43']));
  }
  // 무지개(반쯤)
  if (rnd() < 0.6) {
    const cx = (rnd() - 0.5) * 50, R = 42;
    ['#ff6b6b', '#ffa94d', '#ffe066', '#69db7c', '#4dabf7', '#748ffc', '#b197fc'].forEach((c, i) => {
      const m = new T.Mesh(new T.TorusGeometry(R - i * 1.3, 0.65, 6, 96, Math.PI), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.32, fog: false, depthWrite: false, toneMapped: false }));
      m.position.set(cx, -8, -110);
      k.scene.add(m);
    });
  }
  const clouds = k.clouds([[-26, 20, -50, 2], [12, 24, -62, 2.4], [36, 18, -48, 1.8], [-48, 26, -76, 2.6]]);
  k.glow(SUN, [30, 34, -110], 30);
  k.flush();
  return { heightAt, fig: { glow: 0.64 }, tick: (t) => { clouds.position.x = Math.sin(t * 0.03) * 8; } };
}

// ── 강: 무대 뒤로 굽이쳐 흐르는 강. 모래 둑·갈대·바위·연잎, 때로 나무다리. 멀리 산
function river(k) {
  const { T, C, fbm, rnd, add, G, M, pick } = k;
  const ph = rnd() * 6;
  const rz = (x) => -9 + Math.sin(x * 0.045 + ph) * 1.6;
  const rw = (x) => 4.3 + Math.sin(x * 0.11 + ph * 2) * 0.5;
  const WY = -0.42;
  const base = (x, z) => { const far = cl((-16 - z) / 35); return fbm(x * 0.045 + 3, z * 0.045 + 7) * 10 * far * far + fbm(x * 0.2, z * 0.2) * 0.25 * cl((4 - z) / 40); };
  const heightAt = (x, z) => { const d = Math.abs(z - rz(x)), w = rw(x), bank = ss(w + 1.8, w - 0.3, d); return base(x, z) * (1 - bank) - 0.95 * bank; };
  k.sky(['#7fbdf0', '#bfe0f8', '#eef7fc'], '#dcecf6', 30, 130);
  k.lights({ hemi: ['#e4f3ff', '#5d8a45', 1.35], sun: ['#fff1d2', 2.6, [-18, 26, 14]] });
  const c1 = C('#8cc85e'), c2 = C('#5fa448'), sand = C('#e3d3a2');
  k.ground(heightAt, (x, z, c) => {
    c.copy(c2).lerp(c1, fbm(x * 0.08 + 11, z * 0.08));
    const d = Math.abs(z - rz(x)) - rw(x);
    if (d < 1.4) c.lerp(sand, ss(1.4, 0.3, d));
  }, { sx: 240, sz: 200 });
  // 물: 잔물결(울퉁불퉁 무늬)이 흘러감
  const ripple = k.canvasTex(128, 128, (g) => {
    g.fillStyle = '#808080'; g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 260; i++) {
      g.fillStyle = `rgba(${rnd() < 0.5 ? '255,255,255' : '0,0,0'},${0.08 + rnd() * 0.12})`;
      g.beginPath(); g.ellipse(rnd() * 128, rnd() * 128, 4 + rnd() * 10, 1 + rnd() * 2, 0, 0, Math.PI * 2); g.fill();
    }
  }, 30, 4);
  ripple.colorSpace = T.NoColorSpace;
  const water = new T.Mesh(new T.PlaneGeometry(320, 40), new T.MeshStandardMaterial({ color: '#58b4e0', roughness: 0.18, metalness: 0.05, transparent: true, opacity: 0.9, bumpMap: ripple, bumpScale: 0.6, emissive: '#2a6f9a', emissiveIntensity: 0.18 }));
  water.rotation.x = -Math.PI / 2;
  water.position.set(0, WY, -10);
  water.receiveShadow = true;
  k.scene.add(water);
  // 갈대
  for (let i = 0; i < 70; i++) {
    const x = (rnd() - 0.5) * 80, near = rnd() < 0.5 ? 1 : -1;
    if (near > 0 && Math.abs(x) < 6) continue;
    const z = rz(x) + near * (rw(x) + 0.2 + rnd() * 1.2), y = heightAt(x, z);
    for (let j = 0; j < 5; j++) {
      const h = 1 + rnd() * 0.9, bx = x + (rnd() - 0.5) * 0.5, bz = z + (rnd() - 0.5) * 0.5, tx = (rnd() - 0.5) * 0.25;
      add(G.cyl, M.tint, bx, y + h / 2, bz, 0.035, h, 0.035, 0, tx, tx, pick(['#7a9a48', '#8aa955', '#6c8c3f']), false);
      if (rnd() < 0.4) add(G.cyl, M.tint, bx + Math.sin(tx) * -h / 2, y + h + 0.1, bz + Math.sin(tx) * h / 2, 0.08, 0.3, 0.08, 0, tx, tx, '#7a4f2e', false);
    }
  }
  // 바위·연잎
  for (let i = 0; i < 16; i++) {
    const x = (rnd() - 0.5) * 60, z = rz(x) + (rnd() - 0.5) * 2 * (rw(x) + 1), r = 0.4 + rnd() * 0.8;
    add(G.ball, M.rough, x, Math.max(heightAt(x, z), WY - 0.2) + r * 0.2, z, r, r * 0.6, r * 0.9, rnd() * 6, 0, 0, pick(['#9aa3a8', '#8a9398', '#b0b6b8']));
  }
  for (let i = 0; i < 18; i++) {
    const x = (rnd() - 0.5) * 50, z = rz(x) + (rnd() - 0.5) * rw(x) * 1.4, r = 0.35 + rnd() * 0.3;
    add(G.cyl, M.tint, x, WY + 0.03, z, r * 2, 0.03, r * 2, rnd() * 6, 0, 0, pick(['#4f9a43', '#5fae4c']), false);
    if (rnd() < 0.35) add(G.cone, M.tint, x, WY + 0.18, z, 0.16, 0.18, 0.16, 0, 0, 0, '#ff9fc0', false);
  }
  // 나무다리(반쯤): 강을 가로질러 둥글게 휜 다리
  if (rnd() < 0.55) {
    const x0 = side(k, 7, 12), z0 = rz(x0), half = rw(x0) + 1.6, wood = '#a0704a';
    const n = Math.round((half * 2) / 0.42);
    for (let i = 0; i <= n; i++) {
      const u = i / n, z = z0 + half - u * half * 2, y = -0.05 + 1.1 * Math.sin(Math.PI * u), slope = Math.cos(Math.PI * u) * 1.1 * Math.PI / (half * 2);
      add(G.box, M.tint, x0, y, z, 2.2, 0.12, 0.4, 0, slope, 0, i % 2 ? wood : '#93653f');
      if (i % 4 === 0) for (const sx of [-1.05, 1.05]) add(G.box, M.tint, x0 + sx, y + 0.45, z, 0.12, 0.9, 0.12, 0, 0, 0, '#7d5636');
    }
    for (const sx of [-1.05, 1.05]) for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n, z = z0 + half - u * half * 2, y = -0.05 + 1.1 * Math.sin(Math.PI * u) + 0.88;
      const slope = Math.cos(Math.PI * u) * 1.1 * Math.PI / (half * 2);
      add(G.box, M.tint, x0 + sx, y, z, 0.09, 0.08, half * 2 / n + 0.02, 0, slope, 0, '#7d5636', false);
    }
  }
  // 건너편 숲·먼 산
  const leaf = ['#4f9a43', '#5fae4c', '#3f8a3c', '#6dbb55'];
  k.woods(80, { z0: -16, z1: -70, heightAt, leaf, skip: (x, z) => Math.abs(z - rz(x)) < rw(x) + 2 });
  for (const [x, z, s] of [[-14, 3, 1.5], [14, 1, 1.4]]) k.tree(x, heightAt(x, z) - 0.05, z, s, 'round', pick(leaf));
  for (let i = 0; i < 8; i++) {
    const x = (i - 3.5) * 32 + (rnd() - 0.5) * 16, z = -100 - rnd() * 25, r = 16 + rnd() * 12, h = 14 + rnd() * 10;
    add(G.peak, M.rough, x, h / 2 - 3, z, r, h, r, rnd() * 6, 0, 0, pick(['#a9b9cc', '#98abc2', '#b4c2d2']), false);
    add(G.peak, M.rough, x, h - 3 - h * 0.14, z, r * 0.3, h * 0.28, r * 0.3, 0, 0, 0, '#f4f7fb', false);
  }
  k.flowers(70, () => [side(k, 5, 18), 10 - rnd() * 12], heightAt);
  k.grass(80, () => [(rnd() - 0.5) * 36, 12 - rnd() * 16], heightAt);
  const clouds = k.clouds(DAY_CLOUDS);
  k.glow(SUN, [34, 30, -95], 26);
  k.flush();
  return {
    heightAt, water: { y: WY, z: rz, w: rw },
    tick: (t) => { ripple.offset.set(t * 0.03, t * 0.008); clouds.position.x = Math.sin(t * 0.02) * 6; },
  };
}

// ── 집 안: 동아시아는 장판·창호지 미닫이·이불장·항아리·병풍, 서양은 나무 마루·벽난로·창문·책장·양탄자
function house(k, { east }) {
  const { T, C, rnd, add, box, G, M, pick, canvasTex } = k;
  const W = 14, B = -8, F = 22, H = 6.6;
  const heightAt = () => 0;
  k.scene.background = C(east ? '#efe4cc' : '#e2cda6');
  k.scene.fog = null;
  k.lights({ hemi: east ? ['#fff3df', '#a9814f', 1.15] : ['#fff0da', '#7c5a3c', 1.05], sun: ['#fff0d6', east ? 2.0 : 1.7, [-9, 14, 20]], span: 22 });
  const plane = (w, h, mat, x, y, z, ry = 0, rx = 0) => {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z); m.rotation.set(rx, ry, 0, 'YXZ');
    m.receiveShadow = true;
    k.scene.add(m);
    return m;
  };
  const tick = [];
  if (east) {
    const floorTex = canvasTex(256, 256, (g) => {
      g.fillStyle = '#e8bf72'; g.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(180,120,50,${0.04 + rnd() * 0.05})`; g.beginPath(); g.arc(rnd() * 256, rnd() * 256, 10 + rnd() * 30, 0, 7); g.fill(); }
      g.strokeStyle = 'rgba(160,105,45,0.45)'; g.lineWidth = 3; g.strokeRect(0, 0, 256, 256);
    }, W, (F - B) / 2);
    plane(2 * W, F - B, k.std('#ffffff', { map: floorTex, roughness: 0.42 }), 0, 0, (B + F) / 2, 0, -Math.PI / 2);
    const plaster = k.std('#f4ead6', { roughness: 0.95 });
    plane(2 * W, H, plaster, 0, H / 2, B);
    plane(F - B, H, plaster, -W, H / 2, (B + F) / 2, Math.PI / 2);
    plane(F - B, H, plaster, W, H / 2, (B + F) / 2, -Math.PI / 2);
    plane(2 * W, F - B, k.std('#efe3cb', { roughness: 1 }), 0, H, (B + F) / 2, 0, Math.PI / 2);
    const wood = '#6e4a30';
    // 기둥·인방·서까래
    for (let x = -W; x <= W; x += 3.5) box(x, H / 2, B + 0.16, 0.32, H, 0.32, wood);
    for (const z of [B + 3.5, 4, 12]) for (const sx of [-1, 1]) box(sx * (W - 0.16), H / 2, z, 0.32, H, 0.32, wood);
    for (const y of [0.25, 4.5, H - 0.25]) {
      box(0, y, B + 0.1, 2 * W, y < 1 ? 0.5 : 0.28, 0.2, wood);
      for (const sx of [-1, 1]) box(sx * (W - 0.1), y, (B + F) / 2, 0.2, y < 1 ? 0.5 : 0.28, F - B, wood);
    }
    for (let x = -W + 0.8; x < W; x += 1.1) add(G.cyl, M.tint, x, H - 0.12, (B + F) / 2, 0.2, F - B, 0.2, 0, Math.PI / 2, 0, '#7a5236', false);
    for (const z of [-2, 8]) box(0, H - 0.4, z, 2 * W, 0.55, 0.5, '#5e3d27');
    // 창호지 미닫이: 뒷벽 가운데 네 짝, 옆벽 창 두 짝씩
    const paper = k.std('#fbf3df', { emissive: '#fff2d6', emissiveIntensity: 0.55, roughness: 1 });
    const door = (cx, cy, cz, pw, ph, ry) => {
      const at = rot(cx, cz, ry);
      const [px, pz] = at(0, 0.03);
      plane(pw, ph, paper, px, cy, pz, ry);
      const P = (lx, ly, sx, sy) => { const [x, z] = at(lx, 0.07); add(G.box, M.tint, x, cy + ly, z, sx, sy, 0.06, ry, 0, 0, wood); };
      P(0, ph / 2, pw + 0.1, 0.1); P(0, -ph / 2, pw + 0.1, 0.1); P(-pw / 2, 0, 0.1, ph); P(pw / 2, 0, 0.1, ph);
      for (let lx = -pw / 2 + 0.28; lx < pw / 2 - 0.1; lx += 0.28) P(lx, 0, 0.035, ph);
      for (let ly = -ph / 2 + 0.36; ly < ph / 2 - 0.1; ly += 0.36) P(0, ly, pw, 0.035);
    };
    for (let i = 0; i < 4; i++) door(-2.6 + i * 1.75, 2.35, B + 0.02, 1.7, 3.5, 0);
    for (const sx of [-1, 1]) for (const dz of [-0.85, 0.85]) door(sx * (W - 0.02), 2.6, 1 + dz, 1.65, 2, -sx * Math.PI / 2);
    // 이불장(반닫이 위 이불), 항아리, 병풍, 소반
    const bx = -W + 2.6, bz = B + 1.3;
    box(bx, 0.7, bz, 3, 1.4, 1.5, '#8a5a3a');
    for (const dx of [-0.7, 0.7]) box(bx + dx, 0.95, bz + 0.76, 0.4, 0.12, 0.04, '#d9b25a');
    ['#e98aa6', '#7fb6e6', '#f2d26b', '#9fd18a', '#f4f0e6'].forEach((c, i) => box(bx, 1.58 + i * 0.36, bz, 2.6, 0.34, 1.3, c, 0, M.straw));
    for (let i = 0; i < 3; i++) {
      const x = W - 1.6 - i * 1.25, z = B + 1.2 + (i % 2) * 0.5, s = 0.62 - i * 0.08;
      add(G.smooth, M.gloss, x, s * 0.88, z, s, s * 0.9, s, 0, 0, 0, '#5e3a22');
      add(G.cyl, M.gloss, x, s * 1.75, z, s * 0.9, 0.12, s * 0.9, 0, 0, 0, '#4a2c18');
    }
    const screen = canvasTex(128, 320, (g) => {
      g.fillStyle = '#f3e6c8'; g.fillRect(0, 0, 128, 320);
      g.fillStyle = 'rgba(70,90,80,0.55)';
      g.beginPath(); g.moveTo(0, 230); g.quadraticCurveTo(40, 120 + rnd() * 40, 70, 190); g.quadraticCurveTo(100, 140, 128, 210); g.lineTo(128, 320); g.lineTo(0, 320); g.fill();
      g.fillStyle = 'rgba(200,70,60,0.8)'; g.beginPath(); g.arc(30 + rnd() * 60, 70, 12, 0, 7); g.fill();
      g.strokeStyle = '#7a5236'; g.lineWidth = 8; g.strokeRect(0, 0, 128, 320);
    });
    const smat = k.std('#ffffff', { map: screen, roughness: 0.9, side: T.DoubleSide });
    for (let i = 0; i < 6; i++) {
      const m = plane(1.1, 2.7, smat, W - 0.9 + (i % 2 ? 0.22 : -0.22), 1.35, -6 + i * 1.02, -Math.PI / 2 + (i % 2 ? 0.45 : -0.45));
      m.castShadow = true;
    }
    add(G.cyl, M.tint, -8.5, 0.62, -1.5, 2.2, 0.12, 2.2, 0, 0, 0, '#a5673e');
    for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + 0.6; box(-8.5 + Math.cos(a) * 0.8, 0.3, -1.5 + Math.sin(a) * 0.8, 0.1, 0.6, 0.1, '#8a5233'); }
  } else {
    const planks = canvasTex(256, 256, (g) => {
      for (let r = 0; r < 8; r++) {
        let x = -rnd() * 200;
        while (x < 256) {
          const w = 120 + rnd() * 140;
          const l = 52 + rnd() * 14;
          g.fillStyle = `hsl(28, ${42 + rnd() * 10}%, ${l * 0.7}%)`;
          g.fillRect(x, r * 32, w, 32);
          g.fillStyle = 'rgba(60,35,20,0.5)'; g.fillRect(x, r * 32, 2, 32);
          x += w;
        }
        g.fillStyle = 'rgba(60,35,20,0.55)'; g.fillRect(0, r * 32, 256, 2);
      }
    }, W / 2, (F - B) / 4);
    plane(2 * W, F - B, k.std('#ffffff', { map: planks, roughness: 0.55 }), 0, 0, (B + F) / 2, 0, -Math.PI / 2);
    const paperTex = canvasTex(64, 64, (g) => {
      g.fillStyle = '#efe0bf'; g.fillRect(0, 0, 64, 64);
      g.fillStyle = '#e4d0a4'; g.fillRect(0, 0, 14, 64);
      g.fillStyle = 'rgba(200,120,110,0.35)'; g.beginPath(); g.arc(40, 20, 4, 0, 7); g.arc(40, 50, 4, 0, 7); g.fill();
    }, 14, 3);
    const wall = k.std('#ffffff', { map: paperTex, roughness: 0.95 });
    plane(2 * W, H, wall, 0, H / 2, B);
    plane(F - B, H, wall, -W, H / 2, (B + F) / 2, Math.PI / 2);
    plane(F - B, H, wall, W, H / 2, (B + F) / 2, -Math.PI / 2);
    plane(2 * W, F - B, k.std('#f2e8d6', { roughness: 1 }), 0, H, (B + F) / 2, 0, Math.PI / 2);
    const wood = '#8f5e3a';
    box(0, 0.6, B + 0.08, 2 * W, 1.2, 0.16, '#a06c45');
    for (const sx of [-1, 1]) box(sx * (W - 0.08), 0.6, (B + F) / 2, 0.16, 1.2, F - B, '#a06c45');
    box(0, 1.22, B + 0.14, 2 * W, 0.1, 0.2, wood);
    for (let z = B + 2; z < F; z += 4) box(0, H - 0.3, z, 2 * W, 0.45, 0.5, '#6e4428');
    // 벽난로와 불
    const stone = canvasTex(128, 128, (g) => {
      g.fillStyle = '#7d766d'; g.fillRect(0, 0, 128, 128);
      for (let r = 0; r < 6; r++) for (let x = -(r % 2) * 16; x < 128; x += 32) {
        const l = 50 + rnd() * 18; g.fillStyle = `hsl(30, 8%, ${l}%)`; g.fillRect(x + 2, r * 21.3 + 2, 28, 18);
      }
    }, 2, 2);
    const sm = k.std('#ffffff', { map: stone, roughness: 0.95 });
    const fp = new T.Mesh(new T.BoxGeometry(4.4, 3.6, 0.9), sm);
    fp.position.set(0, 1.8, B + 0.45); fp.castShadow = fp.receiveShadow = true;
    k.scene.add(fp);
    box(0, 1.0, B + 0.92, 2.3, 1.7, 0.1, '#2a1d17');
    box(0, 0.1, B + 1.3, 5, 0.2, 1.3, '#8c857b');
    box(0, 3.7, B + 0.75, 5, 0.26, 1.3, '#6e4428');
    box(0, (H + 3.6) / 2, B + 0.35, 3.2, H - 3.6, 0.7, '#e8dcc0');
    for (let i = 0; i < 3; i++) add(G.cyl, M.trunk, -0.5 + i * 0.5, 0.32, B + 1.05, 0.22, 1.5, 0.22, 0.4 + i * 0.3, 0, Math.PI / 2);
    const flames = ['#ff6a1a', '#ffa22e', '#ffd76a'].map((c, i) => {
      const m = new T.Mesh(new T.ConeGeometry(0.42 - i * 0.1, 1.1 - i * 0.2, 8), new T.MeshBasicMaterial({ color: c, toneMapped: false, transparent: true, opacity: 0.92 }));
      m.position.set((i - 1) * 0.28, 0.9, B + 1.1 + i * 0.02);
      k.scene.add(m);
      return m;
    });
    const fire = new T.PointLight('#ff8a3a', 14, 16, 1.6);
    fire.position.set(0, 1.2, B + 1.8);
    k.scene.add(fire);
    tick.push((t) => {
      flames.forEach((m, i) => { m.scale.y = 1 + Math.sin(t * (9 + i * 3) + i) * 0.18; m.scale.x = 1 + Math.sin(t * 7 + i * 2) * 0.08; });
      fire.intensity = 14 * (0.85 + 0.15 * Math.sin(t * 11) * Math.sin(t * 5.3));
    });
    // 벽난로 위 그림
    const painting = canvasTex(160, 110, (g) => {
      const gr = g.createLinearGradient(0, 0, 0, 110); gr.addColorStop(0, '#9fd0f0'); gr.addColorStop(1, '#e6f2f8');
      g.fillStyle = gr; g.fillRect(0, 0, 160, 110);
      g.fillStyle = '#7cb35a'; g.beginPath(); g.moveTo(0, 80); g.quadraticCurveTo(60, 50, 160, 75); g.lineTo(160, 110); g.lineTo(0, 110); g.fill();
      g.fillStyle = '#5a9a45'; g.beginPath(); g.arc(40, 70, 12, 0, 7); g.arc(120, 66, 9, 0, 7); g.fill();
    });
    box(0, 4.9, B + 0.74, 2.5, 1.8, 0.08, '#7a4f2e');
    plane(2.2, 1.5, new T.MeshBasicMaterial({ map: painting, toneMapped: false }), 0, 4.9, B + 0.8);
    // 창문 둘: 바깥 하늘·들판이 보임
    const view = canvasTex(128, 160, (g) => {
      const gr = g.createLinearGradient(0, 0, 0, 160); gr.addColorStop(0, '#8cc4ef'); gr.addColorStop(0.65, '#d8eefb'); gr.addColorStop(1, '#a6d27a');
      g.fillStyle = gr; g.fillRect(0, 0, 128, 160);
      g.fillStyle = '#7cb35a'; g.beginPath(); g.moveTo(0, 120); g.quadraticCurveTo(64, 95, 128, 118); g.lineTo(128, 160); g.lineTo(0, 160); g.fill();
      g.fillStyle = '#ffffff'; g.beginPath(); g.arc(30, 40, 10, 0, 7); g.arc(44, 36, 13, 0, 7); g.arc(58, 42, 9, 0, 7); g.fill();
    });
    for (const sx of [-1, 1]) {
      const x = sx * 7;
      plane(2.4, 2.8, new T.MeshBasicMaterial({ map: view, toneMapped: false }), x, 3.2, B + 0.02);
      box(x, 3.2, B + 0.08, 0.1, 2.9, 0.1, '#ffffff'); box(x, 3.2, B + 0.08, 2.5, 0.1, 0.1, '#ffffff');
      box(x, 4.65, B + 0.1, 2.7, 0.16, 0.2, '#ffffff'); box(x, 1.75, B + 0.18, 2.8, 0.14, 0.36, '#ffffff');
      box(x - 1.15, 3.2, B + 0.1, 0.12, 2.9, 0.14, '#ffffff'); box(x + 1.15, 3.2, B + 0.1, 0.12, 2.9, 0.14, '#ffffff');
      for (const cx of [-1.6, 1.6]) box(x + cx, 3.05, B + 0.3, 0.7, 3.4, 0.14, '#b5473a', 0, M.straw);
      box(x, 4.82, B + 0.3, 4.2, 0.08, 0.08, '#6e4428');
    }
    // 책장(오른쪽 벽)
    const sx = W - 0.35, sz0 = -6.5;
    box(sx, 2, sz0 + 1.5, 0.7, 4, 3.2, '#7a4f2e');
    for (let r = 0; r < 4; r++) {
      let z = sz0 + 0.05;
      while (z < sz0 + 2.9) {
        const t = 0.12 + rnd() * 0.12, h = 0.55 + rnd() * 0.3;
        box(sx - 0.42, 0.35 + r * 0.95 + h / 2, z + t / 2, 0.5, h, t, pick(['#b5473a', '#3f6fa8', '#d9a441', '#5a8f4e', '#8a5aa8', '#e8dcc0']));
        z += t + 0.01;
      }
    }
    // 양탄자(무대 아래), 식탁과 의자, 화분
    const rug = canvasTex(256, 256, (g) => {
      ['#8e2f28', '#e9d3a7', '#3f5f8a', '#b5473a', '#e9d3a7', '#a8443a'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(128, 128, 128 - i * 18, 0, 7); g.fill(); });
    });
    const rm = new T.Mesh(new T.CylinderGeometry(1, 1, 0.02, 48), k.std('#ffffff', { map: rug, roughness: 1 }));
    rm.scale.set(7.5, 1, 4.6); rm.position.set(0, 0.01, 3.5); rm.receiveShadow = true;
    k.scene.add(rm);
    box(-9, 1.1, -2.2, 2.6, 0.12, 1.5, '#8f5e3a');
    for (const [dx, dz] of [[-1.1, -0.6], [1.1, -0.6], [-1.1, 0.6], [1.1, 0.6]]) box(-9 + dx, 0.55, -2.2 + dz, 0.12, 1.1, 0.12, '#7a4f2e');
    for (const dx of [-0.7, 0.7]) { box(-9 + dx, 0.6, -3.4, 0.7, 0.1, 0.7, '#8f5e3a'); box(-9 + dx, 1.05, -3.72, 0.7, 0.9, 0.08, '#8f5e3a'); }
    add(G.cyl, M.tint, 11, 0.35, 2, 0.7, 0.7, 0.7, 0, 0, 0, '#c26a3d');
    for (let j = 0; j < 4; j++) add(G.ball, M.leaf, 11 + (rnd() - 0.5) * 0.5, 1 + j * 0.25, 2 + (rnd() - 0.5) * 0.5, 0.45, 0.45, 0.45, rnd() * 6, 0, 0, pick(['#4f9a43', '#5fae4c']));
  }
  // 햇살에 떠다니는 먼지
  tick.push(k.motes(90, { box: [-12, 12, 0.5, 5.5, -7, 10], color: '#fff1cf', size: 0.07, opacity: 0.55, speed: 0.12 }));
  k.flush();
  return { heightAt, fig: { glow: 0.58 }, tick: (t) => tick.forEach((f) => f(t)) };
}

// ── 마을: 들판 흙길을 따라 늘어선 집들. 동아시아는 초가·기와집·돌담·장독대·감나무, 서양은 박공집·풍차·울타리·우물
function village(k, { east }) {
  const { T, C, fbm, rnd, add, G, M, pick } = k;
  const { pathX, heightAt, offPath } = meadow(k, { flatTo: 2, hills: 7 });
  let mill = null;
  k.sky(['#7fbdf0', '#bfe0f8', '#eef7fc'], '#dcecf6', 32, 125);
  k.lights({ hemi: ['#e4f3ff', '#5d8a45', 1.35], sun: ['#fff1d2', 2.6, [-18, 26, 14]] });
  const c1 = C('#93c865'), c2 = C('#69a84e'), c3 = C('#c8d98a');
  k.ground(heightAt, (x, z, c) => c.copy(c2).lerp(c1, fbm(x * 0.08 + 11, z * 0.08)).lerp(c3, Math.max(0, fbm(x * 0.03, z * 0.03 + 5) - 0.45)));
  k.path(pathX, heightAt, '#e3cf9c', 15, -48, (z) => 1.5 + Math.max(0, z) * 0.03);
  // 집 자리: 길 양옆으로 멀리까지, 서로 떨어지게
  const spots = [];
  for (let tries = 0; spots.length < 16 && tries < 400; tries++) {
    const z = -8 - rnd() * 40, x = pathX(z) + side(k, 5.5, 18);
    if (spots.some(([a, b]) => Math.hypot(a - x, b - z) < 7)) continue;
    spots.push([x, z]);
  }
  for (const [i, [x, z]] of spots.entries()) {
    const ry = Math.atan2(pathX(z) - x, 14) * 0.6 + (rnd() - 0.5) * 0.3, y = heightAt(x, z) - 0.05;
    if (east) k.hanok(x, z, ry, { y, giwa: rnd() < 0.3, fence: i < 6 && rnd() < 0.7 });
    else k.westHouse(x, z, ry, { y, s: 0.9 + rnd() * 0.25 });
  }
  const leaf = ['#4f9a43', '#5fae4c', '#3f8a3c', '#6dbb55'];
  if (east) {
    // 마을 어귀 큰 느티나무, 감나무, 장독대, 짚가리
    const bx = side(k, 10, 13), bz = -4 - rnd() * 3;
    k.tree(bx, heightAt(bx, bz) - 0.05, bz, 2.4, 'round', '#4f9a43', 1.2);
    for (let i = 0; i < 4; i++) {
      const [hx, hz] = pick(spots), x = hx + side(k, 3, 4), z = hz - 1.5, y = heightAt(x, z);
      k.tree(x, y, z, 1, 'round', '#5a9a3f');
      for (let j = 0; j < 9; j++) add(G.ball, M.gloss, x + (rnd() - 0.5) * 2, y + 2 + rnd() * 1.4, z + (rnd() - 0.5) * 1.6 + 0.5, 0.13, 0.13, 0.13, 0, 0, 0, '#f28a2e');
    }
    for (let i = 0; i < 3; i++) {
      const [hx, hz] = pick(spots), x = hx + 3.2, z = hz + 1.2, y = heightAt(x, z);
      for (let j = 0; j < 5; j++) {
        const s = 0.34 + rnd() * 0.18, jx = x + (j % 3) * 0.7, jz = z + Math.floor(j / 3) * 0.7;
        add(G.smooth, M.gloss, jx, y + s * 0.9, jz, s, s * 0.95, s, 0, 0, 0, '#5e3a22');
        add(G.cyl, M.gloss, jx, y + s * 1.8, jz, s * 0.9, 0.1, s * 0.9, 0, 0, 0, '#4a2c18');
      }
    }
    for (let i = 0; i < 5; i++) {
      const x = side(k, 16, 30), z = -10 - rnd() * 24;
      add(G.peak, M.straw, x, heightAt(x, z) + 0.8, z, 0.9, 1.6, 0.9, rnd() * 6, 0, 0, '#d5b15f');
    }
  } else {
    // 풍차, 우물, 길가 울타리
    if (rnd() < 0.7) {
      const x = side(k, 14, 24), z = -26 - rnd() * 10, y = heightAt(x, z);
      add(new T.CylinderGeometry(1.1, 1.7, 1, 8), M.tint, x, y + 3, z, 1, 6, 1, 0, 0, 0, '#f1ece1');
      add(G.peak, M.tint, x, y + 6.7, z, 1.5, 1.6, 1.5, 0, 0, 0, '#b5473a');
      const hub = new T.Group();
      for (let i = 0; i < 4; i++) {
        const b = new T.Mesh(G.box, k.std('#f6f1e6'));
        b.scale.set(0.5, 4.2, 0.06); b.position.y = 2.1; b.castShadow = true;
        const arm = new T.Group(); arm.rotation.z = (i * Math.PI) / 2; arm.add(b);
        hub.add(arm);
      }
      hub.position.set(x, y + 5.6, z + 1.45);
      k.scene.add(hub);
      mill = hub;
    }
    const wx = side(k, 9, 11), wz = -5 - rnd() * 2, wy = heightAt(wx, wz);
    add(G.cyl, M.rough, wx, wy + 0.45, wz, 1.6, 0.9, 1.6, 0, 0, 0, '#a19a8f');
    for (const dx of [-0.7, 0.7]) k.box(wx + dx, wy + 1.4, wz, 0.12, 1.9, 0.12, '#7a4f2e');
    add(G.gable, M.tint, wx, wy + 2.3, wz, 2, 0.8, 1.4, 0, 0, 0, '#a5482f');
    for (const sx of [-1, 1]) for (let z = -8; z > -30; z -= 1.6) {
      const x = pathX(z) + sx * 2.4, y = heightAt(x, z);
      k.box(x, y + 0.45, z, 0.12, 0.9, 0.12, '#f1ece1');
      k.box(x, y + 0.6, z - 0.8, 0.06, 0.1, 1.6, '#f1ece1');
    }
  }
  for (const [x, z, s] of [[-15, 3, 1.4], [15, 1, 1.3]]) k.tree(x, heightAt(x, z) - 0.05, z, s, 'round', pick(leaf));
  k.woods(45, { z0: -30, z1: -75, heightAt, leaf, skip: (x, z) => !offPath(x, z, 3) || spots.some(([a, b]) => Math.hypot(a - x, b - z) < 4) });
  k.bushes(14, () => [side(k, 7, 18), 6 - rnd() * 16], heightAt);
  k.flowers(80, () => [side(k, 4.5, 16), 10 - rnd() * 16], heightAt);
  k.grass(80, () => { const x = (rnd() - 0.5) * 36, z = 12 - rnd() * 18; return [offPath(x, z, 2.6) ? x : x + 5 * Math.sign(x || 1), z]; }, heightAt);
  const clouds = k.clouds(DAY_CLOUDS);
  k.glow(SUN, [34, 30, -90], 26);
  k.flush();
  return { heightAt, tick: (t) => { clouds.position.x = Math.sin(t * 0.02) * 6; if (mill) mill.rotation.z = t * 0.5; } };
}

// ── 궁궐: 동아시아는 박석 마당·어도·품계석·월대 위 겹처마 전각·행각·뒷산, 서양은 성벽·둥근 탑·성채·깃발·산울타리
function palace(k, { east }) {
  const { T, C, fbm, rnd, add, box, G, M, pick, canvasTex } = k;
  const heightAt = (x, z) => { const far = cl((-46 - z) / 30); return fbm(x * 0.04 + 3, z * 0.04 + 7) * 14 * far * far; };
  k.sky(['#7fbdf0', '#bfe0f8', '#eef7fc'], '#dcecf6', 40, 150);
  k.lights({ hemi: ['#e4f3ff', '#7d8a6a', 1.35], sun: ['#fff1d2', 2.6, [-18, 30, 16]], span: 42 });
  const c1 = C('#8cc85e'), c2 = C('#5fa448');
  k.ground(heightAt, (x, z, c) => c.copy(c2).lerp(c1, fbm(x * 0.08 + 11, z * 0.08)));
  const flags = [];
  if (east) {
    const paving = canvasTex(256, 256, (g) => {
      g.fillStyle = '#9d978c'; g.fillRect(0, 0, 256, 256);
      for (let r = 0; r < 6; r++) for (let x = -rnd() * 40; x < 256; x += 30 + rnd() * 30) {
        const l = 70 + rnd() * 12; g.fillStyle = `hsl(36, 9%, ${l}%)`;
        g.fillRect(x + 2, r * 42.7 + 2, 26 + rnd() * 20, 38);
      }
    }, 12, 10);
    const yard = new T.Mesh(new T.PlaneGeometry(56, 48), k.std('#ffffff', { map: paving, roughness: 0.9 }));
    yard.rotation.x = -Math.PI / 2; yard.position.set(0, 0.02, -10); yard.receiveShadow = true;
    k.scene.add(yard);
    box(0, 0.03, -10, 2.6, 0.04, 48, '#d6d0c4');
    for (let z = -7; z > -27; z -= 2.6) for (const sx of [-1, 1]) {
      box(sx * 3.8, 0.3, z, 0.38, 0.6, 0.24, '#b6ada0');
      box(sx * 3.8, 0.64, z, 0.3, 0.1, 0.18, '#a59c8f');
    }
    // 정전: 2단 월대, 붉은 기둥, 창호 벽, 단청, 겹처마
    const hz = -38;
    box(0, 0.45, hz, 30, 0.9, 16, '#c9c1b2');
    box(0, 1.3, hz - 0.5, 25, 0.8, 12.5, '#d3ccbd');
    for (let i = 0; i < 5; i++) box(0, 0.18 + i * 0.34, hz + 8.4 - i * 0.55, 4, 0.36, 0.6, '#bfb7a8');
    const doorTex = canvasTex(256, 128, (g) => {
      g.fillStyle = '#8f2f26'; g.fillRect(0, 0, 256, 128);
      for (let x = 6; x < 256; x += 32) {
        g.fillStyle = '#e9dcc0'; g.fillRect(x, 10, 24, 80);
        g.strokeStyle = '#8f2f26'; g.lineWidth = 2;
        for (let y = 16; y < 90; y += 7) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 24, y); g.stroke(); }
        for (let xx = x + 6; xx < x + 24; xx += 6) { g.beginPath(); g.moveTo(xx, 10); g.lineTo(xx, 90); g.stroke(); }
      }
    }, 2, 1);
    const dan = canvasTex(256, 64, (g) => {
      g.fillStyle = '#2f8a74'; g.fillRect(0, 0, 256, 64);
      g.fillStyle = '#b23a2e'; g.fillRect(0, 0, 256, 8); g.fillRect(0, 56, 256, 8);
      g.fillStyle = '#2b4b8a'; g.fillRect(0, 46, 256, 10);
      for (let x = 16; x < 256; x += 32) {
        g.fillStyle = '#f4efe2'; g.beginPath(); g.arc(x, 27, 11, 0, 7); g.fill();
        g.fillStyle = '#d6443a'; g.beginPath(); g.arc(x, 27, 6, 0, 7); g.fill();
        g.fillStyle = '#f2c94c'; g.beginPath(); g.arc(x, 27, 2.5, 0, 7); g.fill();
      }
    }, 6, 1);
    const body = (w, h, d, y, z) => {
      const m = new T.Mesh(new T.BoxGeometry(w, h, d), k.std('#ffffff', { map: doorTex, roughness: 0.8 }));
      m.position.set(0, y, z); m.castShadow = m.receiveShadow = true; k.scene.add(m);
    };
    const band = (w, h, d, y, z) => {
      const m = new T.Mesh(new T.BoxGeometry(w, h, d), k.std('#ffffff', { map: dan, roughness: 0.8 }));
      m.position.set(0, y, z); m.castShadow = true; k.scene.add(m);
    };
    const top = 1.7;
    body(19, 3.8, 7.5, top + 1.9, hz - 0.5);
    for (let x = -9; x <= 9.01; x += 3) for (const z of [hz + 3.6, hz - 4.6]) add(G.cyl, M.tint, x, top + 2.1, z, 0.62, 4.2, 0.62, 0, 0, 0, '#a8342b');
    band(20.5, 0.95, 9.6, top + 4.65, hz - 0.5);
    add(G.hip, M.roof, 0, top + 4.9, hz - 0.5, 27, 8, 20.5, 0, 0, 0, '#4a505c');
    band(13, 1.4, 5.4, top + 8.4, hz - 0.5);
    add(G.hip, M.roof, 0, top + 8.9, hz - 0.5, 19, 7, 14, 0, 0, 0, '#4a505c');
    box(0, top + 8.9 + 0.45 * 7 + 0.15, hz - 0.5, 19 * 0.38 + 1, 0.4, 0.5, '#d9d4c8');
    for (const sx of [-1, 1]) add(G.box, M.tint, sx * (19 * 0.19 + 0.5), top + 8.9 + 0.45 * 7 + 0.5, hz - 0.5, 0.4, 0.9, 0.5, 0, 0, 0, '#d9d4c8');
    // 행각: 마당 양옆 긴 건물
    for (const sx of [-1, 1]) {
      const x = sx * 27;
      for (let z = 12; z > -32; z -= 3) add(G.cyl, M.tint, x - sx * 1.4, 1.4, z, 0.4, 2.8, 0.4, 0, 0, 0, '#a8342b');
      box(x + sx * 0.8, 1.4, -10, 1, 2.8, 46, '#efe6d6');
      add(G.hip, M.roof, x, 2.75, -10, 48, 4, 6.5, Math.PI / 2, 0, 0, '#4a505c');
    }
    box(0, 1.5, -48, 80, 3, 0.9, '#c9b8a0');
    add(G.hip, M.roof, 0, 2.95, -48, 82, 2.5, 2.4, 0, 0, 0, '#4a505c');
    // 뒷산(북악)과 솔숲
    for (let i = 0; i < 6; i++) {
      const x = (i - 2.5) * 40 + (rnd() - 0.5) * 20, z = -95 - rnd() * 25, r = 22 + rnd() * 14, h = 18 + rnd() * 14;
      add(G.ball, M.rough, x, -2, z, r, h, r * 0.7, rnd() * 6, 0, 0, pick(['#6f8f6e', '#5c7f66', '#7b9a78']), false);
    }
    k.woods(60, { xs: 150, z0: -50, z1: -80, heightAt, leaf: ['#3f7a45', '#4f8a4a', '#2f6a3a'], pine: 0.8, s0: 1, s1: 1.8 });
    for (const [x, z] of [[-17, 4], [17, 2]]) k.tree(x, 0, z, 1.5, 'pine', '#3f7a45');
  } else {
    // 자갈길·산울타리·원뿔 나무
    box(0, 0.03, -10, 4.2, 0.04, 48, '#d9cdb2');
    for (const sx of [-1, 1]) {
      for (let z = -8; z > -28; z -= 1) box(sx * 4.6, 0.45, z, 0.9, 0.9, 1.02, '#3f7f3a', 0, M.leaf);
      for (let z = -8; z > -29; z -= 5) add(G.peak, M.leaf, sx * 6.2, 1.2, z, 0.7, 2.2, 0.7, 0, 0, 0, '#3f7f3a');
    }
    const stoneTex = canvasTex(128, 128, (g) => {
      g.fillStyle = '#b9b0a2'; g.fillRect(0, 0, 128, 128);
      for (let r = 0; r < 8; r++) for (let x = -(r % 2) * 12; x < 128; x += 24) {
        g.fillStyle = `hsl(36, 12%, ${74 + rnd() * 10}%)`; g.fillRect(x + 1, r * 16 + 1, 22, 14);
      }
    }, 3, 3);
    const sm = k.std('#ffffff', { map: stoneTex, roughness: 0.95 });
    const roofC = pick(['#4f6fb3', '#b5473a', '#3f6f8f']);
    const solid = (geo, x, y, z, sx, sy, sz) => { const m = new T.Mesh(geo, sm); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = m.receiveShadow = true; k.scene.add(m); };
    const crenel = (x0, z0, x1, z1, y) => {
      const len = Math.hypot(x1 - x0, z1 - z0), n = Math.floor(len / 1.2);
      for (let i = 0; i < n; i++) { const u = (i + 0.5) / n; box(x0 + (x1 - x0) * u, y + 0.35, z0 + (z1 - z0) * u, 0.7, 0.7, 0.7, '#d8d0c2'); }
    };
    const tower = (x, z, r, h, roofH = r * 1.8) => {
      solid(G.cyl, x, h / 2, z, r * 2, h, r * 2);
      add(G.peak, M.tint, x, h + roofH / 2, z, r * 1.25, roofH, r * 1.25, 0, 0, 0, roofC);
      add(G.cyl, M.tint, x, h + roofH + 0.7, z, 0.06, 1.4, 0.06, 0, 0, 0, '#5a5a5a', false);
      const f = new T.Mesh(new T.PlaneGeometry(1.1, 0.6), k.std(pick(['#d64040', '#f2c94c']), { side: T.DoubleSide, roughness: 0.8 }));
      f.geometry.translate(0.55, 0, 0);
      f.position.set(x, h + roofH + 1.1, z);
      k.scene.add(f);
      flags.push([f, rnd() * 6]);
      for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; box(x + Math.cos(a) * r * 0.92, h + 0.3, z + Math.sin(a) * r * 0.92, 0.6, 0.6, 0.6, '#d8d0c2'); }
    };
    // 성채
    const kz = -36;
    solid(G.box, 0, 4.5, kz, 18, 9, 8);
    crenel(-9, kz + 4, 9, kz + 4, 9);
    box(0, 2.1, kz + 4.02, 3, 4.2, 0.2, '#3a2a1e');
    add(G.cyl, M.tint, 0, 4.2, kz + 4.02, 3, 0.2, 3, 0, Math.PI / 2, 0, '#3a2a1e');
    for (const x of [-6, -3, 3, 6]) for (const y of [3.2, 6.6]) box(x, y, kz + 4.03, 0.8, 1.3, 0.1, '#2b3550');
    for (const x of [-9.5, 9.5]) tower(x, kz + 4, 2.3, 12);
    tower(0, kz - 4, 2.8, 17, 5.5);
    // 성벽과 모퉁이 탑
    for (const sx of [-1, 1]) {
      solid(G.box, sx * 26, 3, -14, 1.6, 6, 44);
      crenel(sx * 26, 8, sx * 26, -36, 6);
      tower(sx * 26, 8, 2.6, 9);
      tower(sx * 26, -36, 2.6, 9);
    }
    solid(G.box, 0, 3, -44, 54, 6, 1.6);
    for (let i = 0; i < 6; i++) {
      const x = (i - 2.5) * 40 + (rnd() - 0.5) * 20, z = -100 - rnd() * 25, r = 16 + rnd() * 12, h = 14 + rnd() * 10;
      add(G.peak, M.rough, x, h / 2 - 3, z, r, h, r, rnd() * 6, 0, 0, pick(['#a9b9cc', '#98abc2']), false);
    }
    k.woods(50, { xs: 150, z0: -48, z1: -80, heightAt, leaf: ['#4f9a43', '#3f8a3c'], pine: 0.4 });
    for (const [x, z] of [[-17, 4], [17, 2]]) k.tree(x, 0, z, 1.4, 'round', '#4f9a43');
  }
  const clouds = k.clouds(DAY_CLOUDS.map(([x, y, z, s]) => [x, y + 6, z - 20, s * 1.2]));
  k.glow(SUN, [36, 34, -100], 28);
  k.flush();
  return {
    heightAt,
    tick: (t) => {
      clouds.position.x = Math.sin(t * 0.02) * 6;
      for (const [f, ph] of flags) { f.rotation.y = Math.sin(t * 1.3 + ph) * 0.4; f.scale.y = 1 + Math.sin(t * 3 + ph) * 0.06; }
    },
  };
}

// ── 밤: 달빛 들판. 별, 달, 불 켜진 집 몇 채, 반딧불이
function night(k, { east }) {
  const { T, C, fbm, rnd, pick } = k;
  const { pathX, heightAt, offPath } = meadow(k);
  k.sky(['#08102b', '#16224d', '#33467a'], '#1c2748', 26, 110);
  k.lights({ hemi: ['#6278bd', '#25363a', 1.05], sun: ['#c6d4ff', 1.5, [-14, 24, 16]] });
  const c1 = C('#3e6450'), c2 = C('#2c4a3c'), c3 = C('#4c6e58');
  k.ground(heightAt, (x, z, c) => c.copy(c2).lerp(c1, fbm(x * 0.08 + 11, z * 0.08)).lerp(c3, Math.max(0, fbm(x * 0.03, z * 0.03 + 5) - 0.45)));
  k.path(pathX, heightAt, '#7d7a68');
  // 별: 하늘 둥근 지붕에 점
  const n = 700, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const a = rnd() * Math.PI * 2, el = 0.06 + rnd() ** 0.7 * 1.4;
    pos.set([Math.cos(a) * Math.cos(el) * 180, Math.sin(el) * 180 - 10, Math.sin(a) * Math.cos(el) * 180 - 30], i * 3);
  }
  const sg = new T.BufferGeometry();
  sg.setAttribute('position', new T.BufferAttribute(pos, 3));
  const stars = new T.Points(sg, new T.PointsMaterial({ color: '#fff8e0', size: 1.8, sizeAttenuation: false, fog: false, transparent: true, depthWrite: false, toneMapped: false }));
  k.scene.add(stars);
  k.glow([[0, 'rgba(255,252,236,1)'], [0.22, 'rgba(255,248,220,1)'], [0.25, 'rgba(220,230,255,0.35)'], [1, 'rgba(160,180,255,0)']], [-30, 22, -100], 26);
  // 불 켜진 집 몇 채
  const spots = [];
  for (let tries = 0; spots.length < 5 && tries < 200; tries++) {
    const z = -14 - rnd() * 28, x = pathX(z) + side(k, 6, 20);
    if (spots.some(([a, b]) => Math.hypot(a - x, b - z) < 8)) continue;
    spots.push([x, z]);
    const ry = Math.atan2(pathX(z) - x, 14) * 0.6, y = heightAt(x, z) - 0.05;
    if (east) k.hanok(x, z, ry, { y, night: true, giwa: rnd() < 0.3 });
    else k.westHouse(x, z, ry, { y, night: true });
  }
  const leaf = ['#2f5a3e', '#386a46', '#2a4f38'];
  for (const [x, z, s] of [[-13.5, 4, 1.5], [13, 2, 1.4]]) k.tree(x, heightAt(x, z) - 0.05, z, s, rnd() < 0.5 ? 'round' : 'pine', pick(leaf));
  k.woods(70, { heightAt, leaf, pine: 0.55, skip: (x, z) => !offPath(x, z, 3) || spots.some(([a, b]) => Math.hypot(a - x, b - z) < 4) });
  k.bushes(16, () => [side(k, 6, 18), 6 - rnd() * 24], heightAt, ['#2f5a3e', '#386a46']);
  k.grass(90, () => { const x = (rnd() - 0.5) * 36, z = 12 - rnd() * 24; return [offPath(x, z, 2.2) ? x : x + 4.5 * Math.sign(x || 1), z]; }, heightAt, '#2f5a3e');
  const flies = k.motes(46, { box: [-16, 16, 0.4, 3.2, -10, 10], color: '#d8ff7a', size: 0.26, blink: true, speed: 0.25 });
  k.flush();
  return {
    heightAt, fig: { glow: 0.42, tint: '#cfd8ff' },
    tick: (t) => { flies(t); stars.material.opacity = 0.85 + Math.sin(t * 0.7) * 0.15; },
  };
}

// ── 도시: 돌 포장 광장·차도(건널목·달리는 차)·가게 거리·빌딩 줄·먼 고층 빌딩
// mode: street 거리, market 시장(노점·차양·먹거리), plaza 광장(분수·꽃밭·낮은 돌 건물), water 강변(난간·강·다리·배), night 밤거리(불 켜진 창·가로등·간판)
function city(k, { east, mode = 'street' }) {
  const { T, C, fbm, rnd, add, box, G, M, pick, canvasTex } = k;
  const night = mode === 'night', water = mode === 'water', market = mode === 'market', plaza = mode === 'plaza';
  const RZ0 = -9, RZ1 = -16; // 차도(물가 모드에서는 강둑부터 물)
  const SHORE = -52; // 강 건너편
  const heightAt = (x, z) => (water && z < -9.2 && z > SHORE + 3 ? -3 : 0);
  if (night) {
    k.sky(['#070d26', '#18264f', '#3a4878'], '#1d2647', 40, 170);
    k.lights({ hemi: ['#7488cc', '#2b2b38', 1.05], sun: ['#c6d4ff', 1.2, [-14, 26, 16]], span: 40 });
  } else {
    k.sky(['#6fb2ee', '#b8dbf5', '#eaf3f9'], '#d9e7f1', 45, 175);
    k.lights({ hemi: ['#eaf4ff', '#8f8a80', 1.3], sun: ['#fff1d2', 2.5, [-18, 30, 14]], span: 40 });
  }
  // 바닥: 보도블록(엇갈려 쌓은 네모 돌)
  const tile = canvasTex(128, 128, (g) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 128);
    for (let r = 0; r < 4; r++) for (let c = -1; c < 3; c++) {
      const x = c * 64 + (r % 2) * 32, l = 86 + rnd() * 10;
      g.fillStyle = `hsl(35, 8%, ${l}%)`; g.fillRect(x + 2, r * 32 + 2, 60, 28);
    }
  }, 60, 50);
  const paveA = C(night ? '#8d8a86' : '#dcd5c8'), paveB = C(night ? '#7d7a78' : '#cfc4b2');
  k.ground(heightAt, (x, z, c) => c.copy(paveA).lerp(paveB, fbm(x * 0.05 + 3, z * 0.05)), { mat: { map: tile } });

  // 빌딩 벽: 창문 무늬(4칸×4층)를 크기에 맞춰 이어 붙임. 여러 빌딩을 한 덩어리로 그림
  const CW = 2.2, CH = 3.2;
  const lit = [];
  const facade = (glass) => canvasTex(256, 256, (g) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const x = c * 64, y = r * 64;
      g.fillStyle = '#d9d9d9'; g.fillRect(x + 10, y + 10, 44, 42);
      if (glass) {
        const gr = g.createLinearGradient(x, y + 12, x + 40, y + 50);
        if (night) { gr.addColorStop(0, '#2c3656'); gr.addColorStop(1, '#1a2036'); } else { gr.addColorStop(0, '#9ec3df'); gr.addColorStop(0.55, '#6d8eab'); gr.addColorStop(1, '#5a7790'); }
        g.fillStyle = gr; g.fillRect(x + 13, y + 13, 38, 36);
        g.fillStyle = '#d9d9d9'; g.fillRect(x + 31, y + 13, 2, 36);
      }
      g.fillStyle = '#bdbdbd'; g.fillRect(x + 8, y + 52, 48, 4);
    }
  });
  const facadeLit = () => canvasTex(256, 256, (g) => {
    g.fillStyle = '#000000'; g.fillRect(0, 0, 256, 256);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      if (rnd() < 0.45) continue;
      g.fillStyle = pick(['#ffd88a', '#ffe7b0', '#ffcf7a', '#fff1d0', '#bfe3ff']);
      g.fillRect(c * 64 + 13, r * 64 + 13, 38, 36);
    }
  });
  const tower = (glass) => canvasTex(128, 256, (g) => {
    const gr = g.createLinearGradient(0, 0, 128, 256);
    if (night) { gr.addColorStop(0, '#26304e'); gr.addColorStop(1, '#141a2e'); } else { gr.addColorStop(0, '#b7d4ea'); gr.addColorStop(0.5, '#7fa2c2'); gr.addColorStop(1, '#a9c6de'); }
    g.fillStyle = gr; g.fillRect(0, 0, 128, 256);
    g.fillStyle = glass ? 'rgba(235,240,245,0.9)' : '#ffffff';
    for (let c = 0; c <= 4; c++) g.fillRect(c * 32 - 1, 0, 3, 256);
    for (let r = 0; r <= 8; r++) g.fillRect(0, r * 32 - 2, 128, 4);
  });
  const towerLit = () => canvasTex(128, 256, (g) => {
    g.fillStyle = '#000000'; g.fillRect(0, 0, 128, 256);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 4; c++) if (rnd() < 0.4) { g.fillStyle = pick(['#ffe2a0', '#dff0ff', '#ffd27a']); g.fillRect(c * 32 + 3, r * 32 + 3, 27, 26); }
  });
  const wallMat = k.std('#ffffff', { map: facade(true), vertexColors: true, roughness: 0.8, ...(night ? { emissive: '#ffffff', emissiveMap: facadeLit(), emissiveIntensity: 1 } : {}) });
  const towerMat = k.std('#ffffff', { map: tower(true), vertexColors: true, roughness: 0.3, metalness: 0.25, ...(night ? { emissive: '#ffffff', emissiveMap: towerLit(), emissiveIntensity: 1 } : {}) });
  const blocks = new Map([[wallMat, []], [towerMat, []]]);
  // x, z(앞면), 폭 칸 수, 층 수, 깊이, 색
  const building = (mat, x, front, cols, floors, d, color, cw = CW, ch = CH) => {
    const w = cols * cw, h = floors * ch;
    blocks.get(mat).push({ x, y: h / 2, z: front - d / 2, w, h, d, color, cw: cw * 4, ch: ch * (mat === towerMat ? 8 : 4), uo: Math.floor(rnd() * 4) / 4, vo: Math.floor(rnd() * 4) / 4 });
    return { w, h };
  };
  const solid = (mat, list) => {
    if (!list.length) return;
    const pos = [], nor = [], uv = [], col = [], idx = [], c = new T.Color();
    for (const b of list) {
      const g = new T.BoxGeometry(b.w, b.h, b.d);
      const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, base = pos.length / 3;
      c.set(b.color);
      for (let i = 0; i < p.count; i++) {
        const nx = n.getX(i), ny = n.getY(i);
        pos.push(p.getX(i) + b.x, p.getY(i) + b.y, p.getZ(i) + b.z);
        nor.push(nx, ny, n.getZ(i));
        if (ny !== 0) uv.push(0.01, 0.01); // 지붕은 벽 색
        else uv.push(u.getX(i) * (nx !== 0 ? b.d : b.w) / b.cw + b.uo, u.getY(i) * b.h / b.ch + b.vo);
        col.push(c.r, c.g, c.b);
      }
      for (const i of g.index.array) idx.push(base + i);
      g.dispose();
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    geo.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    geo.setIndex(idx);
    const m = new T.Mesh(geo, mat);
    m.castShadow = m.receiveShadow = true;
    k.scene.add(m);
  };
  const WALLS = plaza ? ['#e8dcc4', '#ddd0b6', '#efe6d4', '#d7c7a8', '#e3d8c2'] : ['#ece5da', '#dccdb9', '#c9d3dc', '#efe7dc', '#d8b9a0', '#bcc8cd', '#e5d6c2', '#c9b39b', '#f1e2c9', '#d6dde3'];
  const SIGNS = ['#e8524a', '#f2a93b', '#3aa1d8', '#4cb36d', '#8e6bd8', '#f06ea0', '#2fbfb0'];
  const lightPost = [];
  let ripple = null;

  // 길가 빌딩 줄: 1층은 가게(유리 진열창·차양·간판), 위층은 창문
  const row = (front, x0, x1, { f0, f1, shops, d = 10, skip = 0 }) => {
    for (let x = x0; x < x1;) {
      const cols = 3 + Math.floor(rnd() * 4), floors = f0 + Math.floor(rnd() * (f1 - f0 + 1)), w = cols * CW;
      if (rnd() < skip) { x += w; continue; } // 빈터: 뒤 빌딩·하늘이 보이게
      const cx = x + w / 2, color = pick(WALLS);
      const { h } = building(wallMat, cx, front, cols, floors, d, color);
      box(cx, h + 0.15, front - d / 2, w + 0.3, 0.3, d + 0.3, plaza ? '#cbbd9f' : '#a9a49b'); // 처마 돌림띠
      if (!plaza && rnd() < 0.5) box(cx + (rnd() - 0.5) * w * 0.5, h + 0.75, front - d / 2 - 1, 1.6, 1.2, 1.4, '#c8c8c4'); // 옥상 실외기·물탱크
      if (plaza) for (let j = 0; j < cols * 2; j++) add(G.cyl, M.tint, cx - w / 2 + (j + 0.5) * w / (cols * 2), 1.6, front + 0.25, 0.42, 3.2, 0.42, 0, 0, 0, '#efe6d2'); // 기둥
      if (shops) {
        const sw = w - 0.7;
        box(cx, 1.45, front + 0.07, sw, 2.5, 0.14, night ? '#ffe0a0' : '#5b7286', 0, night ? M.lit : M.gloss);
        box(cx, 2.82, front + 0.1, sw + 0.2, 0.28, 0.2, '#6b625a');
        const awn = pick(SIGNS);
        add(G.box, M.tint, cx, 3.05, front + 0.75, sw, 0.07, 1.5, 0, 0.32, 0, market || rnd() < 0.5 ? awn : '#5d6670');
        box(cx, 3.75, front + 0.08, Math.min(sw - 0.6, 3.2), 0.62, 0.12, pick(SIGNS), 0, night ? M.lit : M.tint);
      }
      x += w + 0.15 + rnd() * 0.5;
    }
  };

  if (!water) {
    // 차도: 아스팔트, 가운데 점선, 양쪽 연석, 건널목
    const asphalt = canvasTex(256, 64, (g) => {
      g.fillStyle = night ? '#3a3d44' : '#5b5e64'; g.fillRect(0, 0, 256, 64);
      for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '255,255,255' : '0,0,0'},0.08)`; g.fillRect(rnd() * 256, rnd() * 64, 2, 2); }
      g.fillStyle = '#f0c94a'; g.fillRect(0, 30, 256, 2); g.fillRect(0, 34, 256, 2);
      g.fillStyle = '#eeeeee'; for (let x = 0; x < 256; x += 64) { g.fillRect(x, 15, 34, 2); g.fillRect(x, 48, 34, 2); }
    }, 24, 1);
    const road = new T.Mesh(new T.PlaneGeometry(240, RZ0 - RZ1), k.std('#ffffff', { map: asphalt, roughness: 0.92, polygonOffset: true, polygonOffsetFactor: -2 }));
    road.rotation.x = -Math.PI / 2; road.position.set(0, 0.02, (RZ0 + RZ1) / 2); road.receiveShadow = true;
    k.scene.add(road);
    for (const z of [RZ0, RZ1]) box(0, 0.08, z, 240, 0.16, 0.3, '#bdb7ab');
    const cx = side(k, 3, 7);
    for (let i = -3; i <= 3; i++) add(G.box, M.tint, cx + i * 0.95, 0.04, (RZ0 + RZ1) / 2, 0.5, 0.02, RZ0 - RZ1 - 0.8, 0, 0, 0, '#f2f2f2', false);
    row(-20, -90, 90, { f0: 2, f1: plaza ? 3 : 5, shops: !plaza });
    row(-34, -100, 100, { f0: 3, f1: 6, shops: false, skip: 0.35 });
  } else {
    // 강변: 돌 강둑과 난간, 넓은 강물, 건너편 빌딩, 강을 건너는 다리
    box(0, -1.3, -9.1, 260, 2.6, 0.8, '#a9a294', 0, M.rough);
    box(0, 0.05, -8.6, 260, 0.1, 0.5, '#c9c2b3');
    for (let x = -60; x <= 60; x += 1.6) box(x, 0.55, -8.55, 0.1, 1, 0.1, '#55606a');
    for (const y of [1.02, 0.55]) box(0, y, -8.55, 120, 0.07, 0.07, '#55606a');
    box(0, -1.3, SHORE + 2.6, 260, 2.6, 0.8, '#a9a294', 0, M.rough);
    ripple = canvasTex(128, 128, (g) => {
      g.fillStyle = '#808080'; g.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 260; i++) {
        g.fillStyle = `rgba(${rnd() < 0.5 ? '255,255,255' : '0,0,0'},${0.08 + rnd() * 0.12})`;
        g.beginPath(); g.ellipse(rnd() * 128, rnd() * 128, 4 + rnd() * 10, 1 + rnd() * 2, 0, 0, Math.PI * 2); g.fill();
      }
    }, 30, 6);
    ripple.colorSpace = T.NoColorSpace;
    const sea = new T.Mesh(new T.PlaneGeometry(320, 44), k.std('#4c93c4', { roughness: 0.15, metalness: 0.1, bumpMap: ripple, bumpScale: 0.6, emissive: '#22608a', emissiveIntensity: 0.2 }));
    sea.rotation.x = -Math.PI / 2; sea.position.set(0, -1.2, (-9.4 + SHORE + 2.2) / 2); sea.receiveShadow = true;
    k.scene.add(sea);
    // 다리: 상판·난간·교각·주탑과 케이블
    const BZ = -30, by = 3.4;
    box(0, by, BZ, 300, 0.7, 3.2, '#c7c2b8');
    for (const s of [-1, 1]) box(0, by + 0.55, BZ + s * 1.5, 300, 0.4, 0.12, '#8a8f96');
    for (let x = -120; x <= 120; x += 24) add(G.cyl, M.tint, x, (by - 1.2) / 2 - 0.6, BZ, 1.4, by + 1.2, 1.4, 0, 0, 0, '#b4aea2');
    for (const tx of [-26, 26]) {
      for (const s of [-1, 1]) box(tx, by + 6, BZ + s * 1.2, 0.8, 12, 0.8, '#d8d2c6');
      box(tx, by + 11.5, BZ, 0.8, 0.8, 3.2, '#d8d2c6');
      for (let j = 1; j <= 6; j++) for (const d of [-1, 1]) {
        const len = j * 3.6, a = Math.atan2(len, 11 - j * 0.6);
        add(G.box, M.tint, tx + d * len / 2, by + 0.4 + (11 - j * 0.6) / 2, BZ, 0.05, Math.hypot(len, 11 - j * 0.6), 0.05, 0, 0, -d * a, '#eceae4', false);
      }
    }
    row(SHORE, -110, 110, { f0: 3, f1: 8, shops: false, d: 12, skip: 0.15 });
  }
  // 먼 고층 빌딩: 유리벽
  for (let i = 0; i < 16; i++) {
    const x = (rnd() - 0.5) * 220, z = (water ? -78 : -58) - rnd() * 50, cols = 3 + Math.floor(rnd() * 4), floors = 8 + Math.floor(rnd() * 15);
    const { h } = building(towerMat, x, z, cols, floors, 8 + rnd() * 6, pick(['#ffffff', '#e8f1f8', '#f4f0ea', '#dfe9e6']), 2, 3.2);
    if (rnd() < 0.3) add(G.cyl, M.tint, x, h + 2, z - 4, 0.15, 4, 0.15, 0, 0, 0, '#bfc4c8', false);
  }
  if (east && !water && !plaza) {
    // 동아시아 도시: 먼 산
    for (let i = 0; i < 6; i++) {
      const x = (i - 2.5) * 45 + (rnd() - 0.5) * 20, z = -130 - rnd() * 20, r = 22 + rnd() * 12, h = 26 + rnd() * 12;
      add(G.peak, M.rough, x, h / 2 - 4, z, r, h, r, rnd() * 6, 0, 0, pick(['#9fb2c6', '#93a8be']), false);
    }
  }

  // 광장 앞쪽 거리 살림: 가로등, 화분 속 가로수, 긴 의자, 볼라드
  const lampHead = night ? M.lit : M.tint;
  const lamp = (x, z) => {
    add(G.cyl, M.tint, x, 2.25, z, 0.16, 4.5, 0.16, 0, 0, 0, '#3d454e');
    box(x + 0.45, 4.45, z, 0.9, 0.08, 0.1, '#3d454e');
    add(G.ball, lampHead, x + 0.85, 4.3, z, 0.24, 0.2, 0.24, 0, 0, 0, night ? '#ffe2a6' : '#f3f1e8', false);
    lightPost.push([x + 0.85, 4.3, z]);
  };
  const edge = water ? -7.6 : RZ0 + 1;
  for (const x of [-21, -9.5, 9.5, 21]) lamp(x, edge);
  for (const [x, z] of [[-13, 3.5], [13, 2.5], [-16, -3], [16, -4]]) {
    add(G.cyl, M.tint, x, 0.3, z, 1.6, 0.6, 1.6, 0, 0, 0, '#b9b2a6');
    add(G.cyl, M.tint, x, 0.62, z, 1.45, 0.04, 1.45, 0, 0, 0, '#6b4f38', false);
    k.tree(x, 0.55, z, 1.15, 'round', pick(['#4f9a43', '#5fae4c', '#3f8a3c']), 1.25);
  }
  for (const [x, z, ry] of [[-11, 6.5, 0.3], [11, 6, -0.3]]) {
    const at = (lx, lz) => [x + Math.cos(ry) * lx + Math.sin(ry) * lz, z - Math.sin(ry) * lx + Math.cos(ry) * lz];
    for (const lx of [-0.8, 0.8]) { const [px, pz] = at(lx, 0); box(px, 0.22, pz, 0.12, 0.44, 0.5, '#3d454e', ry); }
    let [px, pz] = at(0, 0); box(px, 0.46, pz, 2, 0.08, 0.55, '#a8774f', ry);
    [px, pz] = at(0, -0.25); add(G.box, M.tint, px, 0.75, pz, 2, 0.5, 0.06, ry, -0.15, 0, '#a8774f');
  }
  if (plaza) {
    // 분수와 꽃밭
    const fx = side(k, 11, 14), fz = -4;
    add(G.cyl, M.rough, fx, 0.3, fz, 4.6, 0.6, 4.6, 0, 0, 0, '#d6cdbd');
    add(G.cyl, M.gloss, fx, 0.55, fz, 4.2, 0.06, 4.2, 0, 0, 0, '#7cc0e6', false);
    add(G.cyl, M.tint, fx, 1.1, fz, 0.5, 1.4, 0.5, 0, 0, 0, '#d6cdbd');
    add(G.cyl, M.tint, fx, 1.85, fz, 1.7, 0.2, 1.7, 0, 0, 0, '#d6cdbd');
    add(G.peak, k.std('#dff2ff', { transparent: true, opacity: 0.6, roughness: 0.1 }), fx, 2.6, fz, 0.6, 1.4, 0.6, 0, 0, 0, null, false);
    k.flowers(70, () => [side(k, 8, 18), 9 - rnd() * 4], heightAt);
  }
  if (market) {
    // 노점: 기둥 넷·줄무늬 지붕·좌판 위 먹거리(알록달록)
    for (const [x, z] of [[-12.5, -5], [-18, -2.5], [12.5, -5.5], [18.5, -2]]) {
      const c = pick(SIGNS);
      for (const [dx, dz] of [[-1.1, -0.8], [1.1, -0.8], [-1.1, 0.8], [1.1, 0.8]]) box(x + dx, 1.1, z + dz, 0.08, 2.2, 0.08, '#6b5a4a');
      add(G.gable, M.tint, x, 2.2, z, 2.6, 0.7, 2.1, 0, 0, 0, c);
      box(x, 0.85, z + 0.4, 2.3, 0.12, 0.9, '#a8774f');
      box(x, 0.45, z + 0.4, 2.2, 0.8, 0.8, '#8a6243');
      for (let j = 0; j < 12; j++) add(G.ball, M.gloss, x - 0.95 + (j % 6) * 0.38, 1.02, z + 0.15 + Math.floor(j / 6) * 0.4, 0.16, 0.14, 0.16, 0, 0, 0, pick(['#e8473c', '#f2a93b', '#f4d35e', '#7cbf4a', '#b35fd1', '#f08a5d']));
    }
    if (east) {
      // 등불 줄
      for (const sx of [-1, 1]) {
        const x0 = sx * 9.5, x1 = sx * 21, z = -7;
        box((x0 + x1) / 2 + 0.85, 4.35, z, Math.abs(x1 - x0), 0.03, 0.03, '#3d454e');
        for (let i = 1; i < 8; i++) add(G.smooth, night ? M.lit : M.gloss, x0 + 0.85 + (x1 - x0) * i / 8, 4.05, z, 0.2, 0.26, 0.2, 0, 0, 0, '#e8402f', false);
      }
    }
  }
  // 움직이는 것: 차(물가는 배)
  const movers = [];
  const shared = { body: new T.BoxGeometry(1, 1, 1), wheel: new T.CylinderGeometry(0.34, 0.34, 0.28, 12) };
  const glassMat = k.std('#2f3e4e', { roughness: 0.2, metalness: 0.3 });
  const tyre = k.std('#222222', { roughness: 0.9 });
  const headMat = night ? new T.MeshBasicMaterial({ color: '#fff2c4', toneMapped: false }) : k.std('#f4f4f0');
  const tailMat = new T.MeshBasicMaterial({ color: night ? '#ff3a2a' : '#c43a2a', toneMapped: false });
  const part = (grp, geo, mat, x, y, z, sx, sy, sz, rx = 0) => {
    const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.rotation.x = rx; m.castShadow = true; grp.add(m); return m;
  };
  if (!water) {
    const lanes = [[RZ0 - 1.8, 1], [RZ1 + 1.8, -1]];
    for (let i = 0; i < 7; i++) {
      const [z, dir] = lanes[i % 2], bus = rnd() < 0.2, L = bus ? 9 : 3.9 + rnd() * 0.6, g = new T.Group();
      const paint = k.std(bus ? pick(['#3a8fd8', '#4cb36d', '#e8a33a']) : pick(['#e8473c', '#f4f1ea', '#2f5f9e', '#3a3d44', '#f2c94c', '#8fb7c9', '#b0b5ba']), { roughness: 0.35, metalness: 0.2 });
      const H = bus ? 2.6 : 0.85;
      part(g, shared.body, paint, 0, 0.35 + H / 2, 0, L, H, 1.8);
      if (bus) part(g, shared.body, glassMat, 0, 1.95, 0, L - 0.6, 0.9, 1.84);
      else part(g, shared.body, glassMat, -0.2, 1.42, 0, 2.1, 0.66, 1.6);
      if (!bus) part(g, shared.body, paint, -0.2, 1.78, 0, 2, 0.08, 1.62);
      for (const [wx, wz] of [[L * 0.32, 0.8], [L * 0.32, -0.8], [-L * 0.32, 0.8], [-L * 0.32, -0.8]]) part(g, shared.wheel, tyre, wx, 0.34, wz, 1, 1, 1, Math.PI / 2);
      for (const wz of [-0.6, 0.6]) { part(g, shared.body, headMat, L / 2 + 0.01, 0.75, wz, 0.04, 0.2, 0.35); part(g, shared.body, tailMat, -L / 2 - 0.01, 0.75, wz, 0.04, 0.18, 0.3); }
      g.rotation.y = dir > 0 ? 0 : Math.PI;
      k.scene.add(g);
      movers.push({ g, z, dir, x0: rnd() * 200, v: bus ? 4.5 : 6 + rnd() * 4, span: 200 });
    }
  } else {
    for (let i = 0; i < 4; i++) {
      const g = new T.Group(), L = 5 + rnd() * 6, dir = rnd() < 0.5 ? 1 : -1;
      const hull = k.std(pick(['#f4f1ea', '#e8473c', '#2f5f9e', '#3a3d44']), { roughness: 0.5 });
      part(g, shared.body, hull, 0, 0.3, 0, L, 1, 2.2);
      part(g, shared.body, k.std('#f7f7f4'), -L * 0.1, 1.2, 0, L * 0.5, 0.9, 1.8);
      part(g, shared.body, glassMat, -L * 0.1, 1.25, 0, L * 0.52, 0.35, 1.84);
      g.rotation.y = dir > 0 ? 0 : Math.PI;
      k.scene.add(g);
      movers.push({ g, z: -14 - i * 4 - rnd(), dir, x0: rnd() * 220, v: 1.4 + rnd() * 1.4, span: 220, boat: true, ph: rnd() * 6 });
    }
  }
  // 밤: 가로등 빛 번짐과 따뜻한 빛, 달
  const glows = [];
  if (night) {
    const tex = canvasTex(64, 64, (g) => {
      const rg = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      rg.addColorStop(0, 'rgba(255,226,160,0.9)'); rg.addColorStop(0.4, 'rgba(255,210,130,0.3)'); rg.addColorStop(1, 'rgba(255,200,120,0)');
      g.fillStyle = rg; g.fillRect(0, 0, 64, 64);
    });
    const sm = new T.SpriteMaterial({ map: tex, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false });
    for (const [x, y, z] of lightPost) { const s = new T.Sprite(sm); s.position.set(x, y, z); s.scale.set(3.2, 3.2, 1); k.scene.add(s); glows.push(s); }
    for (const [x, y, z] of lightPost.slice(1, 3)) { const p = new T.PointLight('#ffd39a', 40, 26, 1.6); p.position.set(x, y - 0.4, z + 0.5); k.scene.add(p); }
    k.glow([[0, 'rgba(255,252,236,1)'], [0.22, 'rgba(255,248,220,1)'], [0.25, 'rgba(220,230,255,0.35)'], [1, 'rgba(160,180,255,0)']], [34, 40, -150], 30);
  }
  solid(wallMat, blocks.get(wallMat));
  solid(towerMat, blocks.get(towerMat));
  const clouds = night ? null : k.clouds([[-40, 30, -120, 3], [10, 36, -140, 3.4], [50, 28, -110, 2.6]]);
  if (!night) k.glow(SUN, [40, 44, -150], 30);
  k.flush();
  return {
    heightAt,
    fig: night ? { glow: 0.5, tint: '#dfe2ff' } : { glow: 0.62 },
    water: water ? { y: -1.2, z: () => -15, w: () => 5 } : null,
    critters: night ? [['🦇', 1, 'fly']] : water ? [['🕊️', 2, 'fly'], ['🐦', 1, 'fly']] : [['🕊️', 3, 'fly'], ['🐦', 1, 'fly']],
    tick: (t) => {
      for (const m of movers) {
        const x = ((m.x0 + t * m.v) % m.span) - m.span / 2;
        m.g.position.set(x * m.dir, m.boat ? -1.25 + Math.sin(t * 1.3 + m.ph) * 0.06 : 0, m.z);
        if (m.boat) m.g.rotation.z = Math.sin(t * 0.9 + m.ph) * 0.03;
      }
      if (ripple) ripple.offset.set(t * 0.03, t * 0.008);
      if (clouds) clouds.position.x = Math.sin(t * 0.02) * 8;
    },
  };
}

const BUILD = { field, forest, sky: skyland, river, house, village, palace, night, city };
export const WORLDS = new Set(Object.keys(BUILD));

export function buildWorld(T, scene, bg, seed, opts = {}) {
  const k = kit(T, scene, seed);
  const w = BUILD[bg](k, opts);
  return { water: null, skyObjs: k.skyObjs, ...w, fig: { glow: 0.62, tint: '#ffffff', ...(w.fig || {}) } };
}
