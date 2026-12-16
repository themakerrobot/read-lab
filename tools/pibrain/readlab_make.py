#!/usr/bin/env python3
"""Read Lab 이야기 목소리 만들기 (PiBrain)

script.json 의 인물 목소리(cast)대로 문장마다 음성(wav)을 만들어 <이야기 폴더>/voice/ 에 저장합니다.
이미 만든 문장은 건너뜁니다. 목소리를 바꾸면 바뀐 인물의 문장만 새로 만듭니다.

  sudo /home/pi/.pyenv/bin/python3 readlab_make.py <이야기 폴더>
  sudo /home/pi/.pyenv/bin/python3 readlab_make.py <이야기 폴더> --voice 토끼=f1 --speed 토끼=1.1
  sudo /home/pi/.pyenv/bin/python3 readlab_make.py <이야기 폴더> --en      영어 대본(script.en.json)

목소리: f1~f5(여성), m1~m5(남성). 빠르기: 1.0 이 보통(클수록 빠름).
모델: 32비트(품질 좋음, 처음 한 번 약 400MB 받음). --int8 을 주면 PiBrain에 깔린 8비트 모델을 씁니다(빠름).
"""
import argparse
import hashlib
import json
import os
import sys
import time
import urllib.error
import urllib.request

MODEL_DIR = os.environ.get('READLAB_TTS_DIR', '/home/pi/.readlab/tts32')
HF = 'https://huggingface.co/leeyunjai/edge-lab/resolve/main/tts'
ONNX_FILES = ['duration_predictor.onnx', 'text_encoder.onnx', 'vector_estimator.onnx', 'vocoder.onnx',
              'tts.json', 'unicode_indexer.json']
VOICES = ['f1', 'f2', 'f3', 'f4', 'f5', 'm1', 'm2', 'm3', 'm4', 'm5']
STEPS_GOOD = 12  # 웹 앱 품질 "좋게"와 같은 값
STEPS_INT8 = 5   # PiBrain 기본 값


def download_model():
  """32비트 모델을 처음 한 번 받습니다(이어받기 없음, 실패하면 다시 실행)."""
  jobs = [(f'{HF}/onnx/{f}', f'{MODEL_DIR}/onnx/{f}') for f in ONNX_FILES]
  jobs += [(f'{HF}/voice_styles/{v.upper()}.json', f'{MODEL_DIR}/voice_styles/{v.upper()}.json') for v in VOICES]
  for url, dst in jobs:
    if os.path.isfile(dst) and os.path.getsize(dst) > 0:
      continue
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    print(f'모델 받는 중: {os.path.basename(dst)}', flush=True)
    tmp = dst + '.part'
    for wait in (0, 15, 60, 180):  # 요청이 몰리면(429) 기다렸다가 다시
      time.sleep(wait)
      try:
        fetch(url, tmp)
        break
      except urllib.error.HTTPError as e:
        if e.code not in (429, 500, 502, 503, 504) or wait == 180:
          raise
        print(f'  잠시 뒤 다시 받기({e.code})', flush=True)
    os.replace(tmp, dst)


def fetch(url, tmp):
  with urllib.request.urlopen(url, timeout=60) as r, open(tmp, 'wb') as f:
    total = int(r.headers.get('Content-Length') or 0)
    got = 0
    while True:
      b = r.read(1 << 20)
      if not b:
        break
      f.write(b)
      got += len(b)
      if total > 1 << 24:
        print(f'\r  {got >> 20}/{total >> 20}MB', end='', flush=True)
    if total > 1 << 24:
      print()


def key_of(model, voice, speed, steps, lang, text):
  return hashlib.sha1(f'{model}|{voice}|{speed}|{steps}|{lang}|{text}'.encode('utf-8')).hexdigest()[:16]


class Screen:
  """LCD에 진행 상황 표시(화면이 없거나 다른 프로그램이 쓰면 글로만 출력)."""

  def __init__(self, title):
    self.oled = None
    self.title = title
    try:
      from openpibo.oled import OledByPiBrain
      self.oled = OledByPiBrain()
    except Exception as e:
      print(f'(화면 없이 진행: {e})')

  def show(self, done, total, line):
    if not self.oled:
      return
    from PIL import Image, ImageDraw, ImageFont
    img = Image.new('RGB', (240, 320), (255, 250, 240))
    g = ImageDraw.Draw(img)
    big = ImageFont.truetype(self.oled.font_path, 18)
    small = ImageFont.truetype(self.oled.font_path, 14)
    g.text((12, 20), '목소리 만드는 중', font=big, fill=(40, 40, 40))
    g.text((12, 52), self.title[:14], font=small, fill=(90, 90, 90))
    g.rectangle((12, 100, 228, 120), outline=(120, 120, 120))
    if total:
      g.rectangle((13, 101, 13 + int(214 * done / total), 119), fill=(46, 111, 216))
    g.text((12, 130), f'{done} / {total} 문장', font=big, fill=(40, 40, 40))
    g.text((12, 170), line[:15], font=small, fill=(110, 110, 110))
    self.oled.image = img
    self.oled.show()


def main():
  ap = argparse.ArgumentParser(description='Read Lab 이야기 목소리 만들기')
  ap.add_argument('dir', help='이야기 폴더(script.json 이 있는 곳)')
  ap.add_argument('--voice', action='append', default=[], help='인물=목소리 (예: 토끼=f1)')
  ap.add_argument('--speed', action='append', default=[], help='인물=빠르기 (예: 토끼=1.1)')
  ap.add_argument('--en', action='store_true', help='영어 대본(script.en.json)으로 만들기')
  ap.add_argument('--int8', action='store_true', help='PiBrain에 깔린 8비트 모델 사용(빠름, 품질 낮음)')
  ap.add_argument('--no-screen', action='store_true', help='LCD에 진행 상황을 그리지 않음')
  a = ap.parse_args()

  suffix = '.en' if a.en else ''
  path = os.path.join(a.dir, f'script{suffix}.json')
  if not os.path.isfile(path):
    sys.exit(f'대본이 없어요: {path}')
  with open(path, encoding='utf-8') as f:
    script = json.load(f)
  cast = script['cast']

  # 명령줄로 바꾼 목소리·빠르기는 script.json 에도 적어 둠(다음 재생·만들기에 그대로 쓰임)
  changed = False
  for kind, items in (('voice', a.voice), ('speed', a.speed)):
    for item in items:
      who, _, val = item.partition('=')
      who = who.strip()
      hit = next((k for k, c in cast.items() if k == who or c.get('name') == who), None)
      if not hit:
        sys.exit(f'인물을 찾지 못했어요: {who} (있는 인물: {", ".join(c["name"] for c in cast.values())})')
      if kind == 'voice':
        val = val.strip().lower()
        if val not in VOICES:
          sys.exit(f'목소리는 f1~f5, m1~m5 중 하나: {val}')
        cast[hit]['voice'] = val
      else:
        cast[hit]['speed'] = round(float(val), 2)
      changed = True
  for who, c in cast.items():
    if c.get('voice') not in VOICES:
      sys.exit(f'{who} 목소리가 잘못됐어요: {c.get("voice")} (f1~f5, m1~m5)')
  if changed:
    with open(path, 'w', encoding='utf-8') as f:
      json.dump(script, f, ensure_ascii=False, indent=2)
      f.write('\n')

  lang = script.get('lang', 'ko')
  model = 'int8' if a.int8 else 'fp32'
  steps = STEPS_INT8 if a.int8 else STEPS_GOOD
  vdir = os.path.join(a.dir, 'voice')
  os.makedirs(vdir, exist_ok=True)

  todo, keep = [], set()
  for i, line in enumerate(script['lines']):
    c = cast[line['who']]
    text = line.get('say') or line['text']
    k = key_of(model, c['voice'], c['speed'], steps, lang, text)
    line['wav'] = f'voice/{k}.wav'
    keep.add(f'{k}.wav')
    if not os.path.isfile(os.path.join(vdir, f'{k}.wav')):
      todo.append((i, c, text, k))

  # 재생 스크립트가 쓰도록 문장마다 음성 파일 이름을 적은 목록
  with open(os.path.join(a.dir, f'voice{suffix}.json'), 'w', encoding='utf-8') as f:
    json.dump({'model': model, 'steps': steps, 'wav': [l['wav'] for l in script['lines']]}, f, ensure_ascii=False)

  # 지금 대본에 안 쓰는 옛 음성은 지움(다른 언어 대본이 쓰는 음성은 남김)
  other = os.path.join(a.dir, 'voice.json' if a.en else 'voice.en.json')
  if os.path.isfile(other):
    with open(other, encoding='utf-8') as f:
      keep |= {os.path.basename(w) for w in json.load(f)['wav']}
  for name in os.listdir(vdir):
    if name.endswith('.wav') and name not in keep:
      os.remove(os.path.join(vdir, name))

  total = len(script['lines'])
  if not todo:
    print(f'모두 만들어져 있어요 ({total}문장). 재생: readlab_play.py {a.dir}{" --en" if a.en else ""}')
    return

  print(f'{script["title"]}: {len(todo)}/{total}문장 만들기 ({model}, steps {steps})', flush=True)
  if not a.int8:
    download_model()

  from openpibo.speech import SpeechOnDevice
  t0 = time.time()
  if a.int8:
    sod = SpeechOnDevice(total_step=steps)
  else:
    sod = SpeechOnDevice(onnx_dir=f'{MODEL_DIR}/onnx', voice_dir=f'{MODEL_DIR}/voice_styles', total_step=steps)
  print(f'모델 올림 {time.time() - t0:.1f}초', flush=True)

  screen = None if a.no_screen else Screen(script['title'])
  done0 = total - len(todo)
  for n, (i, c, text, k) in enumerate(todo, 1):
    if screen:
      screen.show(done0 + n - 1, total, text)
    t1 = time.time()
    sod.speed = c['speed']
    dst = os.path.join(vdir, f'{k}.wav')
    sod.tts(text, dst + '.tmp.wav', voice=c['voice'], lang=lang)
    os.replace(dst + '.tmp.wav', dst)
    print(f'[{done0 + n}/{total}] {time.time() - t1:.1f}초  {c["name"]}: {text[:30]}', flush=True)
  if screen:
    screen.show(total, total, '다 만들었어요!')
  print(f'끝: {len(todo)}문장, {time.time() - t0:.0f}초. 재생: readlab_play.py {a.dir}{" --en" if a.en else ""}')


if __name__ == '__main__':
  main()
