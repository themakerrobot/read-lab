// 영문 모드 원고 검사: node tools/check-en.mjs [stories/en/파일.js ...]  (인자 없으면 stories/en/ 전체)
import { readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { STORIES } from '../stories.js';

// --ko 파일: 아직 stories/files.js 에 넣지 않은 새 한국어 파일도 기준으로 씀(예: --ko stories/aesop2.js)
const args = process.argv.slice(2);
const extraKo = [];
for (let i = args.indexOf('--ko'); i >= 0; i = args.indexOf('--ko')) { extraKo.push(args[i + 1]); args.splice(i, 2); }
const ko = Object.fromEntries(STORIES.map((s) => [s.id, s]));
for (const f of extraKo) for (const s of (await import(pathToFileURL(path.resolve(f)).href)).default) ko[s.id] = s;
const files = args.length
  ? args
  : readdirSync('stories/en').filter((f) => f.endsWith('.js')).map((f) => `stories/en/${f}`);
const seen = new Map();
const errs = [];
let count = 0;
for (const f of files) {
  const en = (await import(pathToFileURL(path.resolve(f)).href)).default;
  for (const [id, s] of Object.entries(en)) {
    const E = (m) => errs.push(`[${f} ${id}] ${m}`);
    count++;
    if (seen.has(id)) E(`중복 (${seen.get(id)})`); seen.set(id, f);
    const k = ko[id];
    if (!k) { E('한국어 이야기에 없는 id'); continue; }
    // 청소년(age: 'teen') 원고는 중학생 이상 수준: 줄 수·문장 길이를 넉넉하게
    const teen = k.age === 'teen';
    const R = teen ? { title: 40, min: 16, max: 34, line: 20, outro: 25 } : { title: 32, min: 18, max: 24, line: 12, outro: 14 };
    // 시(poem): 소개 + 자체 번역 + 맺음. 빈 줄('')은 연 구분, 행 끝 문장부호는 자유, 줄 수 8~60
    if (k.poem) Object.assign(R, { min: 8, max: 60 });
    const body = (s.lines || []).filter((l) => !(k.poem && l[1] === ''));
    if (!s.title || s.title.length > R.title) E(`title 없음 또는 ${R.title}자 초과`);
    const on = s.outro?.length || 0;
    if (teen && k.prose ? on < 1 || on > 3 : on !== 3) E(`outro 줄 수 ${on}`);
    // 4지선다 문제: 한글 이야기에 있으면 영어도 있어야 함(같은 꼴)
    if (!!k.quiz !== !!s.quiz) E(k.quiz ? 'quiz 없음(한글에는 있음)' : 'quiz 있음(한글에는 없음)');
    if (s.quiz) {
      if (!Array.isArray(s.quiz) || s.quiz.length !== 2) E('quiz 2문제');
      else s.quiz.forEach((x, j) => {
        if (typeof x?.q !== 'string' || !/\?$/.test(x.q.trim())) E(`quiz ${j + 1} 문제 끝은 물음표: ${x?.q}`);
        if (!Array.isArray(x?.c) || x.c.length !== 4 || new Set(x.c).size !== 4) E(`quiz ${j + 1} 보기 4개(서로 다름)`);
        if (!Number.isInteger(x?.a) || x.a < 0 || x.a > 3) E(`quiz ${j + 1} 정답 번호 0~3`);
        for (const t of [x?.q, ...(x?.c || [])]) if (typeof t === 'string' && (/["<>]/.test(t) || /[가-힣]/.test(t))) E(`quiz 쓸 수 없는 문자: ${t}`);
      });
    }
    const n = body.length;
    if (n < R.min || n > R.max) E(`줄 수 ${n} (${R.min}~${R.max})`);
    if (s.lines?.[0]?.[0] !== '해설') E('첫 줄은 해설');
    if (k.poem && (!s.lines?.[0]?.[1] || !s.lines?.at(-1)?.[1])) E('처음·끝에 빈 줄');
    // 문장 길이(단어 수): 어린이 본문 12·질문 14, 청소년 본문 20·질문 25
    const texts = [...(s.outro || []).map((t) => [t, R.outro, true]), ...body.map((l) => [l[1], R.line, !k.poem])];
    for (const [t, max, end] of texts) {
      if (typeof t !== 'string' || !t.trim()) { E('빈 줄'); continue; }
      if (end && !/[.!?]$/.test(t)) E(`끝 문장부호: ${t}`);
      if (/["<>]/.test(t)) E(`쓸 수 없는 문자: ${t}`);
      if (/[가-힣]/.test(t)) E(`한글 섞임: ${t}`);
      for (const sen of t.split(/(?<=[.!?])\s+/)) if (sen.split(/\s+/).length > max) E(`${max}단어 초과: ${sen}`);
    }
    for (const [sp] of s.lines || []) {
      if (!(sp in k.cast)) E(`cast에 없는 인물: ${sp}`);
      if (!(sp in (s.names || {}))) E(`names에 없는 인물: ${sp}`);
    }
  }
}
console.log(`영어 원고 ${count}편 / 한국어 ${Object.keys(ko).length}편`);
if (errs.length) { console.log(errs.join('\n')); process.exit(1); }
console.log('통과');
