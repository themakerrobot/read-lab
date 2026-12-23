// 그림 장면의 인물 이모지를 3D 그림(Fluent Emoji 3D, webp)으로: 이야기에 쓰인 것만 art/emoji/ 로 복사
//   npm pack @lobehub/fluent-emoji-3d && tar xzf lobehub-fluent-emoji-3d-*.tgz
//   node tools/build-emoji.mjs package/assets
// 파일 이름은 코드포인트(소문자 16진수, '-'로 이음, FE0F는 뺌). app.js emojiFile()과 같은 규칙
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const emojiFile = (e) => [...e].map((c) => c.codePointAt(0).toString(16)).filter((h) => h !== 'fe0f').join('-');

const src = process.argv[2];
if (!src || !fs.existsSync(src)) { console.log('사용법: node tools/build-emoji.mjs <fluent-emoji-3d assets 폴더>'); process.exit(1); }
const have = new Map(); // FE0F 뺀 이름 → 원본 파일
for (const f of fs.readdirSync(src)) if (f.endsWith('.webp')) have.set(f.slice(0, -5).split('-').filter((h) => h !== 'fe0f').join('-'), f);

const { STORIES } = await import(pathToFileURL(path.resolve('stories.js')).href);
const used = new Set(['📖']);
// 3D 장면에서 쓰는 것: 말하는 인물 표(app.js FIGURES)의 이모지, 배경 생물(scene3d.js CRITTERS)
const emojiRe = /\p{Extended_Pictographic}\uFE0F?(\u200D\p{Extended_Pictographic}\uFE0F?)*/gu;
for (const [file, from, to] of [['app.js', 'const FIGURES', '];'], ['scene3d.js', 'const CRITTERS', '};']]) {
  const src = fs.readFileSync(path.resolve(file), 'utf8');
  const a = src.indexOf(from);
  if (a >= 0) for (const m of src.slice(a, src.indexOf(to, a)).matchAll(emojiRe)) used.add(m[0]);
}
for (const s of STORIES) {
  for (const e of s.scene?.items || []) used.add(e);
  if (s.emoji) used.add(s.emoji);
  for (const c of Object.values(s.cast || {})) if (c.e) used.add(c.e);
}
const out = path.resolve('art/emoji');
fs.mkdirSync(out, { recursive: true });
const miss = [];
let n = 0;
for (const e of used) {
  const name = emojiFile(e);
  const f = have.get(name);
  if (!f) { miss.push(e); continue; }
  fs.copyFileSync(path.join(src, f), path.join(out, `${name}.webp`));
  n++;
}
console.log(`복사 ${n}개, 그림 없음 ${miss.length}개${miss.length ? ': ' + miss.join(' ') : ''}`);
