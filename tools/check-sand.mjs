// 모래그림 장면 검사: node tools/check-sand.mjs
// - 장면마다 한국어·영어 시작 줄이 차례대로이고 본문 범위 안인지, 단계 수가 같은지
// - 그림 조각에 undefined·NaN 이 없고 XML 짝이 맞는지, 말풍선 이름이 등장인물 표에 있는지
import { INDEX } from '../stories/index.js';
import { SAND } from '../sand/list.js';
import { existsSync } from 'node:fs';
import { createKit } from '../sand/kit.js';

let bad = 0;
const fail = (id, msg) => { bad++; console.log(`${id}: ${msg}`); };
for (const id of SAND) {
  const meta = INDEX.find((s) => s.id === id);
  if (!meta) { fail(id, '색인에 없는 이야기'); continue; }
  const ko = (await import(`../stories/${meta.f}`)).default.find((s) => s.id === id);
  const en = meta.en ? (await import(`../stories/${meta.en.f}`)).default[id] : null;
  const kit = createKit();
  let scenes;
  try { scenes = (await import(`../sand/${id}.js`)).default(kit); } catch (e) { fail(id, e.message); continue; }
  for (const [lang, st] of [['ko', ko], ['en', en]]) {
    if (!st) continue;
    let prev = 0;
    if (scenes.find((s) => s[lang].length)?.[lang][0] !== 0) fail(id, `${lang}: 첫 장면이 0번 줄에서 시작하지 않음`);
    for (const [k, s] of scenes.entries()) for (const n of s[lang]) {
      if (n < prev || n >= st.lines.length) fail(id, `${lang} 장면 ${k + 1}: 줄 번호 ${n}`);
      prev = n;
    }
  }
  const names = new Set(Object.keys(ko.cast));
  // 말하는 인물은 그 장면에 말풍선 자리(N)가 있어야 함
  for (const [lang, st] of [['ko', ko], ['en', en]]) {
    if (!st) continue;
    const list = scenes.filter((s) => s[lang].length);
    st.lines.forEach(([who], line) => {
      if (who === '해설') return;
      const s = list.filter((x) => x[lang][0] <= line).at(-1);
      Object.assign(kit.at, { line, step: s[lang].filter((n) => n <= line).length - 1, names: {} });
      kit.spots(s.draw());
      if (!kit.at.names[who]) fail(id, `${lang} ${line}번 줄: ${who} 말풍선 자리 없음(장면 ${scenes.indexOf(s) + 1})`);
    });
  }
  for (const [k, s] of scenes.entries()) {
    if (s.en.length && s.en.length !== s.ko.length) fail(id, `장면 ${k + 1}: 한·영 단계 수가 다름`);
    s.ko.forEach((line, step) => {
      Object.assign(kit.at, { line, step, names: {} });
      const d = s.draw();
      kit.spots(d);
      if (/<[a-z][^<>]*<!--n:/i.test(d)) fail(id, `장면 ${k + 1}: N() 이 태그 속성 안에 있음`);
      if (/undefined|NaN/.test(d)) fail(id, `장면 ${k + 1}-${step + 1}: 빠진 값`);
      // 속성이 겹치거나 깨지면 그림이 통째로 비어 나옴
      for (const [tag, attrs] of d.matchAll(/<[a-z]+ ([^<>]*)>/gi)) {
        const names = [...attrs.matchAll(/([\w:-]+)="[^"]*"/g)].map((x) => x[1]);
        if (attrs.replace(/[\w:-]+="[^"]*"/g, '').replace('/', '').trim() || new Set(names).size !== names.length) { fail(id, `장면 ${k + 1}-${step + 1}: 깨진 태그 ${tag.slice(0, 80)}`); break; }
      }
      const stack = [];
      for (const [, close, tag, self] of d.matchAll(/<(\/?)([a-z]+)[^>]*?(\/?)>/gi)) {
        if (close) { if (stack.pop() !== tag) { fail(id, `장면 ${k + 1}-${step + 1}: </${tag}> 짝이 안 맞음`); break; } } else if (!self) stack.push(tag);
      }
      if (stack.length) fail(id, `장면 ${k + 1}-${step + 1}: <${stack.at(-1)}> 가 닫히지 않음`);
      for (const n of Object.keys(kit.at.names)) if (!names.has(n)) fail(id, `장면 ${k + 1}: 등장인물 표에 없는 이름 ${n}`);
    });
  }
}
for (const id of SAND) if (!existsSync(new URL(`../sand/thumb/${id}.webp`, import.meta.url))) fail(id, '첫 화면 카드 그림 없음(sand/thumb)');
console.log(bad ? `문제 ${bad}개` : `모래그림 ${SAND.size}편 통과`);
process.exitCode = bad ? 1 : 0;
