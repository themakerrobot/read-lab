// 모래그림: 빛나는 판 위에 모래를 뿌리고 쓸어 가며 그린 것처럼 보여 줌(WebGL 한 장, 라이브러리 없음).
// 장면을 그려 둔 이야기(sand/list.js)만 됨: sand/<id>.js 의 장면을 모래로 그림.
// 문장이 바뀔 때만 그리고(1~2.6초) 다 그려지면 멈춤 → 3D보다 기기가 덜 뜨거워짐.
import { SAND } from './sand/list.js';

const W = 1200, H = 675;
const POUR = 1100, SWEEP = 2600, TRACE = 4200; // 같은 장면에서 다시 뿌리기 / 장면을 쓸고 새로 그리기 / 첫 장면을 훑어 가며 그리기(ms)
const TONE = { dusk: [0.13, 0.36], late: [0.17, 0.44], night: [0.24, 0.6], day: [0.03, 0.22], dawn: [0.03, 0.26], winter: [0.2, 0.42] };

const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS = `precision highp float;uniform sampler2D A,B;uniform float t,mode,cell;uniform vec2 res,dir;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+17.;a*=.5;}return v;}
// 모래 두께(어두움)와 색모래(빨강)
vec2 den(sampler2D s,vec2 u){vec2 e=vec2(1.3)/vec2(1200.,675.);vec3 c=texture2D(s,u).rgb*2.+texture2D(s,u+e).rgb+texture2D(s,u-e).rgb+texture2D(s,u+vec2(e.x,-e.y)).rgb+texture2D(s,u+vec2(-e.x,e.y)).rgb;c/=6.;
float red=clamp((c.r-max(c.g,c.b))*2.2-.12,0.,1.);return vec2(1.-dot(c,vec3(.34,.4,.26)),red);}
void main(){vec2 u=gl_FragCoord.xy/res;u.y=1.-u.y;vec2 q=u*vec2(16.,9.);
vec2 w=(vec2(n(q*3.),n(q*3.+31.))-.5)*.0052+(vec2(n(q*11.),n(q*11.+7.))-.5)*.0026;
vec2 a=den(A,u+w),b=den(B,u+w);float m=1.,ridge=0.;
float g=h(floor(gl_FragCoord.xy/cell)+.5),g2=h(floor(gl_FragCoord.xy/(cell*2.2))+9.);
if(t<1.){if(mode>1.5){
float cx=u.x*8.+(n(q*1.1)-.5)*.9,row=floor(cx),up=mod(row,2.);float f=(row+(up>.5?1.-u.y:u.y))/8.;float e=t*1.12-.05;m=smoothstep(f-.02,f+.03,e+(g-.5)*.035);ridge=.5*exp(-pow((f-e)/.02,2.))*(.4+.6*n(q*9.));}
else if(mode>.5){
float f=dot(u-.5,dir)+.5+(fbm(q*.55)-.5)*.42+.09*sin(dot(q,vec2(-dir.y,dir.x))*.9);float e=t*1.5-.25;m=smoothstep(f-.05,f+.05,e+(g-.5)*.06);
float band=exp(-pow((f-e-.05)/.075,2.));float st=n(vec2(dot(q,dir)*1.2,dot(q,vec2(-dir.y,dir.x))*7.+fbm(q)*2.));ridge=band*(.35+.75*st);float tr=smoothstep(.36,0.,e-f)*step(f,e);m*=1.-tr*.5*st;}
else{float k=fbm(q*1.3)*.45+g*.55;m=smoothstep(k-.12,k+.12,t*1.24-.12);}
float col=floor(u.x*620.),fy=u.y*1.4-t*(1.3+h(vec2(col,3.))*1.4)+h(vec2(col,7.))*9.;ridge+=step(.972,h(vec2(col,floor(fy*190.))))*.5*sin(3.14159*min(1.,t*1.05));}
vec2 d2=mix(a,b,m);float d=clamp(d2.x+ridge,0.,1.);
float sw=fbm(vec2(q.x*.5+fbm(q*.35)*2.6,q.y*2.4));d+=(1.-d)*(.17*smoothstep(.42,.72,sw)+.03);d-=d*.1*smoothstep(.5,.75,fbm(q*2.4));
float k=.12+.95*sqrt(max(d*(1.-d),0.));float c=clamp(d+(g-.5)*k+(g2-.5)*k*.55,0.,1.);c=smoothstep(.04,.93,c);
float v=distance(u,vec2(.5,.46));vec3 light=mix(vec3(1.,.957,.84),vec3(.98,.79,.5),smoothstep(.05,.62,v));light*=1.-.34*smoothstep(.42,.8,v);
vec3 sand=mix(vec3(.62,.38,.18),vec3(.17,.09,.045),smoothstep(.15,.85,d));sand*=.82+.42*g;sand=mix(sand,vec3(.72,.16,.09)*(.75+.45*g),d2.y*(1.-ridge));
gl_FragColor=vec4(mix(light,sand,c),1.);}`;

const img = (src) => new Promise((ok) => {
  const i = new Image();
  i.decoding = 'async';
  i.onload = () => ok(i);
  i.onerror = () => ok(null);
  i.src = src;
});
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

/* ---------- 장면 그리기 ---------- */
let kitP = null;
async function drawnPic(src, st) {
  kitP ||= import('./sand/kit.js').then((m) => m.createKit());
  const [kit, mod] = await Promise.all([kitP, import(`./sand/${src.id}.js`)]);
  src.scenes ||= mod.default(kit).filter((s) => s[src.lang].length);
  const line = Math.max(0, Math.min(src.last, st.line));
  let k = 0;
  while (k + 1 < src.scenes.length && src.scenes[k + 1][src.lang][0] <= line) k++;
  const sc = src.scenes[k], from = sc[src.lang];
  kit.at.line = line;
  kit.at.step = Math.max(0, from.filter((n) => n <= line).length - 1);
  kit.at.names = {};
  const body = sc.draw();
  const names = kit.spots(body);
  const [a, b] = TONE[sc.sky] || TONE.day;
  const [cx, cy] = sc.light || [0.5, 0.35];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" stroke-linecap="round" stroke-linejoin="round"><defs><radialGradient id="sky" cx="${cx}" cy="${cy}" r=".95"><stop offset="0" stop-color="#000" stop-opacity="${a}"/><stop offset="1" stop-color="#000" stop-opacity="${b}"/></radialGradient><linearGradient id="half"><stop offset=".45" stop-opacity="0"/><stop offset=".75" stop-opacity=".42"/></linearGradient></defs><rect width="${W}" height="${H}" fill="#fff"/><rect width="${W}" height="${H}" fill="url(#sky)"/>${body}</svg>`;
  const im = await img(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`);
  const cv = canvas(W, H);
  const g = cv.getContext('2d');
  g.fillStyle = '#fff';
  g.fillRect(0, 0, W, H);
  if (im) g.drawImage(im, 0, 0, W, H);
  return { cv, names, key: `s${k}` };
}

// 어두운 모래판 무늬(전체 화면의 글자 자리와 영상 바탕): 그림의 땅과 같은 색에 알갱이를 뿌린 타일
let tile = null;
export function sandTile() {
  if (tile) return tile;
  tile = canvas(256, 256);
  const g = tile.getContext('2d');
  const d = g.createImageData(256, 256);
  let s = 7;
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < d.data.length; i += 4) {
    const v = r(), k = v > 0.985 ? 1.75 : v > 0.9 ? 1.3 : 0.86 + v * 0.26;
    d.data[i] = 43 * k; d.data[i + 1] = 25 * k; d.data[i + 2] = 14 * k; d.data[i + 3] = 255;
  }
  g.putImageData(d, 0, 0);
  return tile;
}

export function createSand() {
  let ok = null; // WebGL 되는지
  let gl = null, el = null, U = null, tex = null;
  let cur = null; // { host, src, names, key, ro, rec }
  let on = 0; // 지금 그림이 든 텍스처 번호
  let anim = { t0: 0, dur: 1, mode: 0, dir: [1, 0] };
  let drawing = Promise.resolve(); // 마지막으로 시킨 장면이 화면에 올라올 때까지
  let raf = 0, job = 0;

  function init() {
    if (ok !== null) return ok;
    ok = false;
    try {
      el = document.createElement('canvas');
      el.className = 'sandcv';
      el.setAttribute('aria-hidden', 'true');
      gl = el.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: 'low-power' });
      if (!gl) return false;
      setup();
      el.addEventListener('webglcontextlost', (e) => e.preventDefault());
      el.addEventListener('webglcontextrestored', () => { setup(); if (cur) { size(); cur.key = null; show(cur.st, true); } });
      ok = true;
    } catch (e) { console.warn('모래그림을 만들지 못했습니다', e); }
    return ok;
  }
  function setup() {
    const sh = (type, code) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, code);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s));
      return s;
    };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
    gl.bindAttribLocation(pr, 0, 'p');
    gl.linkProgram(pr);
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    U = Object.fromEntries(['A', 'B', 't', 'mode', 'cell', 'res', 'dir'].map((n) => [n, gl.getUniformLocation(pr, n)]));
    gl.uniform1i(U.A, 0);
    gl.uniform1i(U.B, 1);
    tex = [0, 1].map(() => {
      const x = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, x);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([200, 200, 200, 255]));
      return x;
    });
  }
  function size() {
    if (!cur) return;
    let w, h;
    if (cur.rec) [w, h] = cur.rec;
    else {
      const q = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(2, Math.min(1600, Math.round(cur.host.clientWidth * q)));
      h = Math.max(2, Math.round((w * cur.host.clientHeight) / Math.max(1, cur.host.clientWidth)));
    }
    if (el.width !== w || el.height !== h) { el.width = w; el.height = h; }
    gl.viewport(0, 0, w, h);
  }
  function draw(t) {
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex[1 - on]);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, tex[on]);
    gl.uniform1f(U.t, t);
    gl.uniform1f(U.mode, anim.mode);
    gl.uniform1f(U.cell, Math.max(1, el.width / 1000));
    gl.uniform2f(U.res, el.width, el.height);
    gl.uniform2f(U.dir, anim.dir[0], anim.dir[1]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  // 앞 그림을 빈 모래판으로
  function blank() {
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex[1 - on]);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([225, 225, 225, 255]));
  }
  const at = (ms) => Math.max(0, Math.min(1, (ms - anim.t0) / anim.dur));
  function tick() {
    raf = 0;
    if (!cur || cur.rec) return;
    const t = at(performance.now());
    draw(t);
    if (t < 1) raf = requestAnimationFrame(tick);
  }
  const same = (a, b) => a && a.line === b.line;
  // st 장면을 그려 올리고 뿌리기/쓸기를 시작. now: 시작 시각(ms), snap: 바로 다 그린 상태로
  async function show(st, snap, now) {
    const my = ++job;
    const c = cur;
    c.st = st;
    let pic;
    try { pic = await drawnPic(c.src, st); }
    catch (e) { console.warn('모래 장면을 그리지 못했습니다', e); return; }
    if (my !== job || cur !== c) return;
    const fresh = c.key == null;
    const trace = fresh && !snap;
    const sweep = !fresh && pic.key !== c.key;
    c.names = pic.names;
    c.key = pic.key;
    c.src.ready?.(); // 말풍선을 새 자리로
    on = 1 - on;
    gl.activeTexture(gl.TEXTURE0 + on);
    gl.bindTexture(gl.TEXTURE_2D, tex[on]);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pic.cv);
    c.turn = (c.turn || 0) + (sweep ? 1 : 0);
    const a = [0.35, 2.8, 0.05, 3.5][c.turn % 4]; // 쓸어 가는 방향
    anim = { t0: now ?? performance.now(), dur: snap || c.src.calm?.() ? 1 : trace ? TRACE : sweep ? SWEEP : POUR, mode: trace ? 2 : sweep ? 1 : 0, dir: [Math.cos(a), Math.sin(a)] };
    if (trace) blank();
    if (!snap) c.src.sound?.(trace ? 'trace' : sweep ? 'sweep' : 'pour');
    if (c.rec) return;
    c.host.classList.add('sand-ready');
    if (!raf) raf = requestAnimationFrame(tick);
  }

  const api = {
    available: () => init(),
    drawn: (id) => SAND.has(id),
    get active() { return !!cur; },
    // host: #scene, src: { id, lang('ko'|'en'), last(마지막 본문 줄), state(문장 번호)→{ line }, calm(), sound(방식), ready(그림이 올라옴) }
    mount(host, src) {
      api.unmount();
      if (!SAND.has(src.id) || !init()) return false;
      cur = { host, src: { ...src }, names: {}, key: null, st: null };
      host.prepend(el);
      cur.ro = new ResizeObserver(() => { if (!cur || cur.rec) return; size(); if (cur.key != null) draw(at(performance.now())); });
      cur.ro.observe(host);
      size();
      return true;
    },
    unmount() {
      job++;
      cancelAnimationFrame(raf);
      raf = 0;
      if (!cur) return;
      cur.ro.disconnect();
      cur.host.classList.remove('sand-ready');
      el.remove();
      cur = null;
    },
    // 지금 문장: { line(본문 줄 번호) }
    show(st) { if (cur && !cur.rec && !same(cur.st, st)) drawing = show(st, false); },
    // 장면을 쓸고 새로 그리는 데 걸리는 시간(ms)
    sweepMs: SWEEP,
    // 새 장면이 올라오기를 기다린 뒤, 쓸기가 끝날 때까지 남은 시간(ms). 장면이 그대로면 0
    async left() { await drawing; return cur && anim.mode === 1 ? Math.max(0, anim.t0 + anim.dur - performance.now()) : 0; },
    // 첫 장면부터 다시 그림(표지를 열 때)
    redraw() { if (cur?.st && !cur.rec) { cur.key = null; show(cur.st, false); } },
    // 본문 줄마다 새로 그리는 방식: 'sweep'(장면이 바뀜) 또는 null
    kind(line) { return cur?.src.scenes?.some((s, k) => k && s[cur.src.lang][0] === line) ? 'sweep' : null; },
    // 말풍선 자리(0~1): [x, 머리 위 y]. 그 문장의 그림이 아직 안 올라왔으면 옛 자리
    spot: (name) => cur?.names[name] || null,

    /* 영상 만들기: scene3d 와 같은 쓰임. step 은 그 문장의 그림을 올릴 때까지 기다림 */
    record(w, h) {
      if (!cur) return null;
      cancelAnimationFrame(raf);
      raf = 0;
      cur.back = cur.st;
      cur.rec = [w, h];
      cur.key = null;
      cur.st = null;
      size();
      return el;
    },
    async step(ms, i) {
      if (!cur?.rec) return null;
      const st = cur.src.state(i);
      if (!same(cur.st, st)) await show(st, false, ms);
      draw(at(ms));
      return Object.entries(cur.names).map(([name, [x, y]]) => ({ name, x, top: 1 - y }));
    },
    stopRecord() {
      if (!cur?.rec) return;
      cur.rec = null;
      size();
      const st = cur.back;
      cur.key = null;
      cur.st = null;
      if (st) show(st, true);
    },
  };
  return api;
}
