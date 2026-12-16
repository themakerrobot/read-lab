#!/usr/bin/env python3
"""Read Lab 이야기 재생 (PiBrain)

화면(240x320) 위쪽에 말하는 인물 그림, 아래쪽에 이름과 문장을 보여 주고 목소리를 들려줍니다.
LED는 말하는 인물 색으로 켭니다. 먼저 readlab_make.py 로 목소리를 만들어 두어야 합니다.

  sudo /home/pi/.pyenv/bin/python3 readlab_play.py <이야기 폴더> [--volume 60] [--en]

버튼: 1 멈춤/이어서, 2 앞 문장, 3 다음 문장, 4 끝내기
"""
import argparse
import json
import os
import subprocess
import sys
import time

import soundfile as sf
from PIL import Image, ImageDraw, ImageFont

W, H, PIC_H = 240, 320, 180
PAPER = (255, 250, 240)
INK = (34, 34, 34)
GAP = 0.5        # 문장 사이 쉼(초)
THINK = 5.0      # 마무리 질문 뒤 생각할 시간(초)


def rgb(hexstr):
  return tuple(int(hexstr[i:i + 2], 16) for i in (1, 3, 5))


def wrap(draw, text, font, width):
  """띄어쓰기 단위로 줄을 나누고, 너무 긴 낱말은 글자 단위로 자름."""
  lines, cur = [], ''
  for word in text.split():
    nxt = f'{cur} {word}' if cur else word
    if draw.textlength(nxt, font=font) <= width:
      cur = nxt
      continue
    if cur:
      lines.append(cur)
    cur = ''
    for ch in word:
      if draw.textlength(cur + ch, font=font) > width and cur:
        lines.append(cur)
        cur = ''
      cur += ch
  if cur:
    lines.append(cur)
  return lines


class Frames:
  """문장마다 화면 한 장(그림 + 이름 + 문장)을 만듦. 그림·글꼴은 한 번만 읽음."""

  def __init__(self, root, script, font_path):
    self.root, self.script, self.font_path = root, script, font_path
    self.pics, self.fonts = {}, {}

  def font(self, size):
    if size not in self.fonts:
      self.fonts[size] = ImageFont.truetype(self.font_path, size)
    return self.fonts[size]

  def pic(self, rel):
    if rel not in self.pics:
      p = os.path.join(self.root, rel)
      self.pics[rel] = Image.open(p).convert('RGB').resize((W, PIC_H)) if os.path.isfile(p) else None
    return self.pics[rel]

  def make(self, i):
    line = self.script['lines'][i]
    c = self.script['cast'][line['who']]
    kind = line.get('kind')
    img = Image.new('RGB', (W, H), PAPER)
    pic = self.pic(c.get('img') or 'img/scene.jpg') or self.pic('img/scene.jpg')
    if pic:
      img.paste(pic, (0, 0))
    g = ImageDraw.Draw(img)
    color = rgb(c['color'])
    g.rectangle((0, PIC_H, W, PIC_H + 3), fill=color)
    text = line['text']
    if kind == 'title':
      for size in (24, 22, 20, 18, 16):
        f = self.font(size)
        lines = wrap(g, text, f, W - 24)
        if len(lines) <= 3:
          break
      lh = int(size * 1.35)
      y = PIC_H + (H - PIC_H) // 2 - (len(lines) * lh) // 2
      for ln in lines:
        g.text(((W - g.textlength(ln, font=f)) // 2, y), ln, font=f, fill=INK)
        y += lh
      return img
    head = '생각해 볼까요?' if kind == 'outro' and self.script.get('lang') != 'en' else (
      'Let’s think!' if kind == 'outro' else c['name'])
    g.ellipse((10, PIC_H + 14, 20, PIC_H + 24), fill=color)
    g.text((26, PIC_H + 9), head, font=self.font(16), fill=color)
    top, room = PIC_H + 38, H - (PIC_H + 38) - 6
    for size in (17, 16, 15, 14, 13, 12):
      f = self.font(size)
      lh = int(size * 1.45)
      lines = wrap(g, text, f, W - 20)
      if len(lines) * lh <= room:
        break
    fit = max(1, room // lh)
    if len(lines) > fit:
      lines = lines[:fit]
      lines[-1] = lines[-1][:-1] + '…'
    for k, ln in enumerate(lines):
      g.text((10, top + k * lh), ln, font=f, fill=INK)
    return img


def playing():
  return subprocess.run(['pgrep', '-x', 'play'], stdout=subprocess.DEVNULL).returncode == 0


def main():
  ap = argparse.ArgumentParser(description='Read Lab 이야기 재생')
  ap.add_argument('dir', help='이야기 폴더(script.json 이 있는 곳)')
  ap.add_argument('--volume', type=int, default=60, help='음량 0~100 (기본 60)')
  ap.add_argument('--en', action='store_true', help='영어 대본(script.en.json)으로 재생')
  ap.add_argument('--start', type=int, default=0, help='시작할 문장 번호(0 = 제목)')
  a = ap.parse_args()

  suffix = '.en' if a.en else ''
  make = f'readlab_make.py {a.dir}{" --en" if a.en else ""}'
  with open(os.path.join(a.dir, f'script{suffix}.json'), encoding='utf-8') as f:
    script = json.load(f)
  vpath = os.path.join(a.dir, f'voice{suffix}.json')
  if not os.path.isfile(vpath):
    sys.exit(f'목소리가 아직 없어요. 먼저 만들어 주세요: {make}')
  with open(vpath, encoding='utf-8') as f:
    wavs = json.load(f)['wav']
  if len(wavs) != len(script['lines']):
    sys.exit(f'대본이 바뀌었어요. 목소리를 다시 만들어 주세요: {make}')
  missing = [w for w in wavs if not os.path.isfile(os.path.join(a.dir, w))]
  if missing:
    sys.exit(f'목소리 {len(missing)}개가 없어요. 다시 만들어 주세요: {make}')

  from openpibo.audio import Audio
  from openpibo.device import DeviceByPiBrain
  from openpibo.oled import OledByPiBrain
  audio, dev, oled = Audio(), DeviceByPiBrain(), OledByPiBrain()
  frames = Frames(a.dir, script, oled.font_path)

  def pressed():
    for n in (1, 2, 3, 4):
      if dev.get_button(n) == 'on':
        while dev.get_button(n) == 'on':  # 손을 뗄 때까지
          time.sleep(0.02)
        return n
    return 0

  n = len(script['lines'])
  i = max(0, min(n - 1, a.start))
  print(f'{script["title"]} ({n}문장) — 버튼 1 멈춤, 2 앞, 3 다음, 4 끝')
  try:
    while 0 <= i < n:
      line = script['lines'][i]
      c = script['cast'][line['who']]
      oled.image = frames.make(i)
      oled.show()
      dev.led_on_s(c['color'])
      wav = os.path.join(a.dir, wavs[i])
      audio.play(wav, volume=a.volume, background=True)
      print(f'[{i}] {c["name"]}: {line["text"]}', flush=True)
      wait = sf.info(wav).duration + (THINK if line.get('kind') == 'outro' else GAP)
      t0, step = time.time(), 1
      time.sleep(0.2)
      while time.time() - t0 < wait or playing():
        b = pressed()
        if b == 1:      # 멈춤 → 다시 누르면 그 문장부터
          audio.stop()
          dev.led_on_s('#404040')
          while pressed() != 1:
            time.sleep(0.05)
          step = 0
          break
        if b in (2, 3):
          audio.stop()
          step = -1 if b == 2 else 1
          break
        if b == 4:
          audio.stop()
          i = n
          break
        time.sleep(0.03)
      if i < n:
        i = max(0, i + step)
  finally:
    dev.led_off()
    oled.clear()


if __name__ == '__main__':
  main()
