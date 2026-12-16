// PiBrain용 묶음 일괄 만들기: 이야기마다 <out>/<id>.zip — script.json(한글) + img/NNNN.jpg(한글 문장마다 한 장, 240x180) + script.en.json(영어, 문장마다 img 로 한글 그림을 가리킴)
// 그림은 앱 화면(3D 장면)을 Playwright로 열어 찍음. 앱 코드는 고치지 않음.
//
// 쓰는 법(저장소 루트에서, 다른 창에서 python3 -m http.server 8765 를 켜 둔 상태):
//   node tools/pibrain/export-all.mjs                 전체(이미 있는 zip은 건너뜀)
//   node tools/pibrain/export-all.mjs --only id1,id2  고른 이야기만
//   node tools/pibrain/export-all.mjs --limit 5 --jobs 2 --out /tmp/pb --force
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
const has = (k) => process.argv.includes(`--${k}`);
const URL0 = arg('url', 'http://localhost:8765/');
const OUT = path.resolve(arg('out', path.join(ROOT, 'pibrain')));
const JOBS = Number(arg('jobs', 3));
const LIMIT = Number(arg('limit', 0));
const ONLY = arg('only', '') ? new Set(arg('only').split(',')) : null;
const FORCE = has('force');
const SETTLE = Number(arg('settle', 2000)); // 문장이 바뀐 뒤 말하는 인물이 앞으로 나오고 카메라가 다가가는 시간(ms)

const W = 240, H = 320, PIC_H = 180;

/* ---------- 앱과 같은 규칙(app.js에서 그대로 읽어 옴) ---------- */
const APP = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');
const pick = (re) => { const m = re.exec(APP); if (!m) throw new Error(`app.js에서 못 찾음: ${re}`); return m[1]; };
const evalJS = (src) => Function(`"use strict"; return (${src});`)();
const COLORS = evalJS(pick(/const COLORS = (\[[^\]]+\]);/));
const NARRATOR = evalJS(pick(/const NARRATOR = ('[^']+');/));
const CHILD_RE = evalJS(pick(/const CHILD_RE = (\/.+\/);/));
const OLD_RE = evalJS(pick(/const OLD_RE = (\/.+\/);/));
const BASE_SPEED = Number(pick(/const BASE_SPEED = ([\d.]+);/));
const AGES = evalJS(pick(/const AGES = (\{[\s\S]+?\n\});/));
const DEFAULT_OUTRO = evalJS(pick(/const DEFAULT_OUTRO = (\[[^\]]+\]);/));
const DEFAULT_OUTRO_EN = evalJS(pick(/const DEFAULT_OUTRO_EN = (\[[^\]]+\]);/));
const EN_SPEED = Number(pick(/const EN_SPEED = ([\d.]+);/));
const EN_SPEED_TEEN = Number(pick(/const EN_SPEED_TEEN = ([\d.]+);/));
const TAG_RE = /<\s*[a-z]+\s*>/gi;
const VOICES = ['F1', 'F2', 'F3', 'F4', 'F5', 'M1', 'M2', 'M3', 'M4', 'M5'];
const NARRATOR_COLOR = '#6b5b45';
const shown = (t) => t.replace(TAG_RE, ' ').replace(/\s+/g, ' ').trim();
const guessAge = (n) => (n === NARRATOR ? 'normal' : CHILD_RE.test(n) ? 'child' : OLD_RE.test(n) ? 'old' : 'normal');

const files = new Map();
async function fileOf(f) {
  if (!files.has(f)) files.set(f, (await import(pathToFileURL(path.join(ROOT, 'stories', f)))).default);
  return files.get(f);
}
async function storyOf(meta) {
  return (await fileOf(meta.f)).find((s) => s.id === meta.id);
}
// 영어 원고: 제목·대사·질문·이름만 영어, 인물(cast)은 한국어 이야기 것 그대로(앱과 같음)
async function storyEnOf(meta, ko) {
  if (!meta.en) return null;
  const en = (await fileOf(meta.en.f))[meta.id];
  return en ? { ...ko, ...en, cast: ko.cast, lang: 'en' } : null;
}

// 대본: 인물마다 목소리·빠르기·색(앱이 쓰는 값 그대로), 문장마다 보일 글(text)·읽을 글(say)
// 그림: 한글 대본은 문장 번호로(lines[i] → img/NNNN.jpg), 영어 대본은 문장마다 img 로 한글 그림을 가리킴
function scriptOf(story, meta) {
  const en = story.lang === 'en';
  const langSpeed = en ? (meta.age === 'teen' ? EN_SPEED_TEEN : EN_SPEED) : 1;
  const cast = structuredClone(story.cast || {});
  const lines = [{ who: NARRATOR, text: story.title, kind: 'title' }];
  for (const [who, text] of story.lines) if (text) lines.push({ who, text });
  for (const text of story.outro?.length ? story.outro : en ? DEFAULT_OUTRO_EN : DEFAULT_OUTRO) lines.push({ who: NARRATOR, text, kind: 'outro' });
  for (const l of lines) {
    if (cast[l.who]) continue;
    const used = new Set(Object.values(cast).map((c) => c.voice));
    const voice = VOICES.find((v) => !used.has(v)) || VOICES[Object.keys(cast).length % VOICES.length];
    cast[l.who] = { voice, speed: l.who === NARRATOR ? 0.95 : 1.0 };
  }
  const people = Object.keys(cast).filter((n) => n !== NARRATOR);
  const speakers = [...new Set(lines.map((l) => l.who))];
  const out = {};
  for (const who of speakers) {
    const c = cast[who];
    const age = AGES[c.age] ? c.age : guessAge(who);
    out[who] = {
      name: story.names?.[who] || who,
      voice: c.voice.toLowerCase(),
      speed: Math.round(BASE_SPEED * c.speed * AGES[age].speed * langSpeed * 100) / 100,
      color: who === NARRATOR ? NARRATOR_COLOR : COLORS[people.indexOf(who) % COLORS.length],
    };
  }
  // 인물 표(cast)를 맨 앞에: 수업에서 목소리(voice)·빠르기(speed)만 고치기 쉽게
  return {
    cast: out,
    format: 'readlab-script/1',
    id: story.id,
    title: story.title,
    source: story.source || '',
    ...(story.author ? { author: story.author } : {}),
    lang: en ? 'en' : 'ko',
    age: meta.age === 'teen' ? 'teen' : 'kid',
    screen: { w: W, h: H, img: [W, PIC_H] },
    lines: lines.map((l) => {
      const text = shown(l.text);
      return { who: l.who, text, ...(text !== l.text.trim() ? { say: l.text.trim() } : {}), ...(l.kind ? { kind: l.kind } : {}) };
    }),
  };
}

/* ---------- zip(압축 없이 저장, 이름은 UTF-8) ---------- */
function zip(entries) {
  const parts = [], central = [];
  let offset = 0;
  for (const { name, data } of entries) {
    const n = Buffer.from(name, 'utf8');
    const crc = zlib.crc32(data) >>> 0;
    const h = Buffer.alloc(30);
    h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(0x0800, 6); h.writeUInt16LE(0, 8);
    h.writeUInt16LE(0, 10); h.writeUInt16LE(0x21, 12); // 1980-01-01 고정(같은 내용이면 같은 파일)
    h.writeUInt32LE(crc, 14); h.writeUInt32LE(data.length, 18); h.writeUInt32LE(data.length, 22);
    h.writeUInt16LE(n.length, 26); h.writeUInt16LE(0, 28);
    parts.push(h, n, data);
    const c = Buffer.alloc(46);
    c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6); c.writeUInt16LE(0x0800, 8);
    c.writeUInt16LE(0, 10); c.writeUInt16LE(0, 12); c.writeUInt16LE(0x21, 14);
    c.writeUInt32LE(crc, 16); c.writeUInt32LE(data.length, 20); c.writeUInt32LE(data.length, 24);
    c.writeUInt16LE(n.length, 28); c.writeUInt32LE(offset, 42);
    central.push(c, n);
    offset += 30 + n.length + data.length;
  }
  const cs = central.reduce((a, b) => a + b.length, 0);
  const e = Buffer.alloc(22);
  e.writeUInt32LE(0x06054b50, 0); e.writeUInt16LE(entries.length, 8); e.writeUInt16LE(entries.length, 10);
  e.writeUInt32LE(cs, 12); e.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, ...central, e]);
}

/* ---------- 화면 찍기 ---------- */
const ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];

async function openStory(p, meta) {
  const teen = meta.age === 'teen';
  await p.evaluate(({ id, teen }) => {
    localStorage.setItem('story-player:age', teen ? 'teen' : 'kid');
    localStorage.setItem('story-player:lang', 'ko');
    localStorage.setItem('story-player:3d', '1');
    localStorage.setItem('story-player:sfx', '0');
    localStorage.setItem(teen ? 'story-player:last:teen' : 'story-player:last', JSON.stringify({ id, idx: 1 }));
  }, { id: meta.id, teen });
  await p.goto(URL0, { waitUntil: 'load' });
  await p.waitForSelector('#coverResume:not([hidden])', { timeout: 20000 });
  await p.click('#coverResume');
  await p.waitForFunction((t) => document.getElementById('storyTitle')?.textContent === t, meta.title, { timeout: 20000 });
  // 3D 장면이 뜰 때까지(못 만드는 배경이면 2D 그대로)
  await p.waitForFunction(() => document.getElementById('scene').classList.contains('is3d'), null, { timeout: 8000 }).catch(() => {});
  await p.evaluate(({ w, h }) => {
    const s = document.getElementById('scene');
    Object.assign(s.style, { width: `${w}px`, height: `${h}px`, minHeight: '0', flex: 'none', maxWidth: 'none', maxHeight: 'none', aspectRatio: 'auto', borderRadius: '0', boxShadow: 'none', margin: '0' });
    for (const n of document.querySelectorAll('.say, .wx, .flip-ghost')) n.remove();
  }, { w: W, h: PIC_H });
}

async function shoot(p, who) {
  await p.evaluate((who) => {
    for (const n of document.querySelectorAll('#scene .item')) n.classList.toggle('talk', !!who && n.dataset.name === who);
  }, who);
  for (let t = 0; t < SETTLE; t += 300) {
    await p.evaluate(() => document.getElementById('scene').dispatchEvent(new PointerEvent('pointermove')));
    await p.waitForTimeout(300);
  }
  return p.locator('#scene').screenshot({ type: 'jpeg', quality: 50 });
}
// 빈 그림(하늘·땅 색만, JPEG q50에서 2KB 아래)이면 장면을 다시 열어 한 번 더 찍음
const BLANK = 2000;
async function shootOk(p, meta, who) {
  let img = await shoot(p, who);
  if (img.length < BLANK) {
    await openStory(p, meta);
    img = await shoot(p, who);
  }
  if (img.length < BLANK) throw new Error(`빈 그림: ${who || '장면'}`);
  return img;
}

const imgName = (i) => `img/${String(i).padStart(4, '0')}.jpg`;
// 영어 문장 → 한글 문장 번호: 제목은 제목, 마무리 질문은 k번째 질문, 그 밖에는 같은 인물의 k번째 문장
// (한글에 그만큼 없으면 그 인물의 마지막 문장, 그 인물이 한글에 없으면 첫 해설 문장)
function imgPicker(koLines) {
  const at = new Map();
  for (const [i, l] of koLines.entries()) {
    const k = l.kind || l.who;
    if (!at.has(k)) at.set(k, []);
    at.get(k).push(i);
  }
  const seen = new Map();
  return (l) => {
    const k = l.kind || l.who;
    const n = seen.get(k) || 0;
    seen.set(k, n + 1);
    const list = at.get(k) || at.get(NARRATOR) || [0];
    return list[Math.min(n, list.length - 1)];
  };
}

async function make(p, meta) {
  const story = await storyOf(meta);
  if (!story) throw new Error('이야기 파일에 없음');
  await openStory(p, meta);
  // 문장마다 한 장: 그 문장이 나오는 순간의 장면(말하는 인물이 앞으로 나온 모습, 해설·제목·질문은 아무도 안 나옴)
  // 그림은 한글 대본 기준으로만 찍음: script.json 의 lines[i] → img/NNNN.jpg
  // 영어 대본은 문장 수가 달라 문장마다 쓸 한글 그림을 img 로 적음(같은 인물의 같은 차례 대사 그림)
  const json = (o) => Buffer.from(`${JSON.stringify(o, null, 2)}\n`);
  const ko = scriptOf(story, meta);
  const entries = [{ name: `${story.id}/script.json`, data: json(ko) }];
  for (const [i, l] of ko.lines.entries()) {
    const who = l.kind || l.who === NARRATOR ? null : l.who;
    entries.push({ name: `${story.id}/${imgName(i)}`, data: await shootOk(p, meta, who) });
  }
  const en = await storyEnOf(meta, story);
  if (en) {
    const script = scriptOf(en, meta);
    const pick = imgPicker(ko.lines);
    script.lines = script.lines.map((l) => {
      const { kind, ...rest } = l;
      return { ...rest, img: imgName(pick(l)), ...(kind ? { kind } : {}) };
    });
    entries.splice(1, 0, { name: `${story.id}/script.en.json`, data: json(script) });
  }
  const file = path.join(OUT, `${story.id}.zip`);
  fs.writeFileSync(`${file}.part`, zip(entries));
  fs.renameSync(`${file}.part`, file);
  return entries.filter((e) => e.name.endsWith('.jpg')).length;
}

/* ---------- 실행 ---------- */
const { INDEX } = await import(pathToFileURL(path.join(ROOT, 'stories/index.js')));
fs.mkdirSync(OUT, { recursive: true });
let todo = INDEX.filter((m) => !ONLY || ONLY.has(m.id));
if (!FORCE) todo = todo.filter((m) => !fs.existsSync(path.join(OUT, `${m.id}.zip`)));
if (LIMIT) todo = todo.slice(0, LIMIT);
console.log(`만들 이야기 ${todo.length}편 → ${OUT}`);

const browser = await chromium.launch({ args: ARGS });
const t0 = Date.now();
let done = 0;
const fails = [];
async function worker() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
  await ctx.route(/huggingface\.co/, (r) => r.abort()); // 음성 모델은 받지 않음
  const p = await ctx.newPage();
  // 첫 방문은 서비스 워커가 한 번 새로고침함 → 교차 출처 격리가 켜질 때까지 기다림
  await p.goto(URL0);
  await p.waitForFunction(() => window.crossOriginIsolated === true, null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(1500);
  while (todo.length) {
    const meta = todo.shift();
    try {
      const n = await make(p, meta);
      done++;
      const sec = (Date.now() - t0) / 1000;
      console.log(`[${done}] ${meta.id} ${meta.title} — 그림 ${n}장 (${(sec / done).toFixed(1)}초/편, 남은 ${todo.length})`);
    } catch (e) {
      fails.push(meta.id);
      console.log(`실패 ${meta.id}: ${e.message.split('\n')[0]}`);
    }
  }
  await ctx.close();
}
await Promise.all(Array.from({ length: Math.max(1, JOBS) }, worker));
await browser.close();

// 목록(PiBrain에서 고를 때 씀)
const list = INDEX.filter((m) => fs.existsSync(path.join(OUT, `${m.id}.zip`)))
  .map((m) => ({
    id: m.id, title: m.title, source: m.source, age: m.age === 'teen' ? 'teen' : 'kid',
    kb: Math.round(fs.statSync(path.join(OUT, `${m.id}.zip`)).size / 1024),
    ...(m.en ? { en: m.en.title } : {}),
  }));
fs.writeFileSync(path.join(OUT, 'list.json'), `${JSON.stringify(list)}\n`);
console.log(`끝: ${done}편, 실패 ${fails.length}편${fails.length ? ` (${fails.join(', ')})` : ''}, 목록 ${list.length}편`);
