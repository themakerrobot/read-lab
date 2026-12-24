// 미리 만든 목소리: 이야기 한 편을 읽은 MP3 하나와 문장 위치표(JSON)를 받아, 문장마다 잘라 줌.
// 위치표의 k 는 문장마다의 지문(목소리|빠르기|읽는 글). 지금 고른 목소리·글과 지문이 같을 때만 쓰고,
// 다르면 null 을 돌려줘서 그 문장만 기기에서 합성하게 함(목소리를 바꾼 인물의 대사, 고친 문장).
export const VOICE_BASE = 'https://huggingface.co/datasets/leeyunjai/read-lab-voice/resolve/main/voice';
export const VOICE_RATE = 44100; // 음성 엔진(tts.js)의 소리와 같은 표본화율로 풀어 둠
const CACHE = 'read-lab-voice-1';
const KEEP = 60; // 기기에 보관할 편 수(오래된 것부터 지움)
const HEAD = 0.02; // 문장 앞뒤 여유(초). 문장 사이가 0.25초 비어 있어 옆 문장이 섞이지 않음
const TAIL = 0.08; // MP3를 푸는 방식에 따라 소리가 0.05초쯤 늦게 놓이는 브라우저가 있음

// FNV-1a 32비트
export function voiceKey(voice, speed, text) {
  let h = 0x811c9dc5;
  for (const b of new TextEncoder().encode(`${voice}|${speed.toFixed(5)}|${text}`)) h = Math.imul(h ^ b, 0x01000193) >>> 0;
  return h.toString(36);
}

const openCache = () => (self.caches ? caches.open(CACHE).catch(() => null) : Promise.resolve(null));

// 잠깐 끊긴 것 때문에 큰 음성 모델을 받지 않도록 몇 번 다시 받아 봄. 파일이 없으면(404) 바로 돌려줌
async function get(url) {
  for (const ms of [500, 1500, 4000, 0]) {
    try {
      const r = await fetch(url);
      if (r.ok || r.status === 404) return r;
      if (!ms) return r;
    } catch (e) { if (!ms || navigator.onLine === false) throw e; }
    await new Promise((f) => setTimeout(f, ms));
  }
  return null;
}

async function getTable(url) {
  const cache = await openCache();
  try {
    const r = await get(url);
    if (r.status === 404) return null;
    if (!r.ok) throw new Error(`${r.status}`);
    cache?.put(url, r.clone()).catch(() => {});
    return await r.json();
  } catch (_) { // 인터넷이 없으면 보관본
    const hit = await cache?.match(url);
    return hit ? hit.json() : null;
  }
}

async function getAudio(url, h) {
  const cache = await openCache();
  const key = `${url}?h=${h}`;
  const hit = await cache?.match(key);
  if (hit) return hit.arrayBuffer();
  const r = await get(url);
  if (!r.ok) throw new Error(`목소리 파일 ${r.status}`);
  const buf = await r.arrayBuffer();
  if (cache) {
    try {
      await cache.put(key, new Response(buf.slice(0), { headers: { 'content-type': 'audio/mpeg' } }));
      const old = (await cache.keys()).filter((q) => q.url.includes('.mp3'));
      for (const q of old.slice(0, Math.max(0, old.length - KEEP))) await cache.delete(q);
    } catch (_) { /* 저장 공간이 모자라면 보관하지 않음 */ }
  }
  return buf;
}

export function createVoices() {
  let cur = null; // { key, table, pcm } 지금 이야기 한 편만 들고 있음(한 편이 수십 MB)
  function open(id, lang) {
    const key = `${lang}/${id}`;
    if (cur?.key === key) return cur;
    const me = { key, pcm: null };
    me.table = getTable(`${VOICE_BASE}/${key}.json`).catch(() => null);
    cur = me;
    return me;
  }
  function audio(me, h) {
    me.pcm ??= getAudio(`${VOICE_BASE}/${me.key}.mp3`, h)
      .then((buf) => new OfflineAudioContext(1, 1, VOICE_RATE).decodeAudioData(buf))
      .then((a) => a.getChannelData(0))
      .catch((e) => { me.pcm = null; throw e; });
    return me.pcm;
  }
  return {
    // 모든 문장을 받은 소리로 읽을 수 있는지. 맞으면 소리 파일까지 받아 둠
    async covers(id, lang, keys) {
      const me = open(id, lang);
      const tb = await me.table;
      if (!tb || !keys.every((k, i) => tb.k?.[i] === k)) return false;
      try { await audio(me, tb.h); return true; } catch (e) { console.warn('[voice] 받지 못함', e); return false; }
    },
    // i번째 문장의 소리(Float32Array). 쓸 수 없으면 null
    async line(id, lang, i, key) {
      const me = open(id, lang);
      const tb = await me.table;
      if (!tb || tb.k?.[i] !== key) return null;
      try {
        const pcm = await audio(me, tb.h);
        const [s, d] = tb.at[i];
        return pcm.subarray(Math.max(0, Math.floor((s - HEAD) * VOICE_RATE)), Math.ceil((s + d + TAIL) * VOICE_RATE));
      } catch (e) { console.warn('[voice] 받지 못함', e); return null; }
    },
  };
}
