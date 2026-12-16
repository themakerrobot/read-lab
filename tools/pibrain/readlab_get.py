#!/usr/bin/env python3
"""Read Lab 이야기 받기 (PiBrain)

Read Lab 페이지에서 PiBrain용 이야기 묶음(대본 + 인물 그림)을 받아 풉니다.

  python3 readlab_get.py 여우              제목·모음에 '여우'가 들어간 이야기 목록
  python3 readlab_get.py --id three-friends  그 이야기를 받아 /home/pi/readlab/three-friends 에 풂
  python3 readlab_get.py --id three-friends --to ./stories

받은 뒤: readlab_make.py <폴더> 로 목소리 만들기 → readlab_play.py <폴더> 로 재생
"""
import argparse
import io
import json
import os
import sys
import urllib.request
import zipfile

BASE = os.environ.get('READLAB_URL', 'https://themakerrobot.github.io/read-lab/pibrain')
DEST = '/home/pi/readlab'


def get(url):
  with urllib.request.urlopen(url, timeout=60) as r:
    return r.read()


def main():
  ap = argparse.ArgumentParser(description='Read Lab 이야기 받기')
  ap.add_argument('query', nargs='?', default='', help='찾을 말(제목·영어 제목·모음·id)')
  ap.add_argument('--id', help='받을 이야기 id')
  ap.add_argument('--to', default=DEST, help=f'풀 곳 (기본 {DEST})')
  a = ap.parse_args()

  items = json.loads(get(f'{BASE}/list.json'))
  if not a.id:
    q = a.query.strip().lower()
    hits = [s for s in items if not q or q in s['title'].lower() or q in s.get('en', '').lower()
            or q in s['source'].lower() or q in s['id']]
    for s in hits[:60]:
      print(f"{s['id']:<28} {s['title']}  [{s['source']}{' · 청소년' if s['age'] == 'teen' else ''}]  {s.get('en', '')}")
    print(f'{len(hits)}편' + (' (앞 60편만 보임, 더 좁혀 찾아 주세요)' if len(hits) > 60 else ''))
    return

  meta = next((s for s in items if s['id'] == a.id), None)
  if not meta:
    sys.exit(f'그런 id가 없어요: {a.id} (찾기: readlab_get.py <찾을 말>)')
  data = get(f'{BASE}/{a.id}.zip')
  os.makedirs(a.to, exist_ok=True)
  root = os.path.realpath(a.to)
  with zipfile.ZipFile(io.BytesIO(data)) as z:
    for name in z.namelist():
      dst = os.path.realpath(os.path.join(root, name))
      if not dst.startswith(root + os.sep):  # 묶음 밖으로 풀리는 이름은 거부
        sys.exit(f'잘못된 파일 이름: {name}')
    z.extractall(root)
  folder = os.path.join(a.to, a.id)
  print(f"받음: {meta['title']} → {folder} ({len(data) // 1024}KB)")
  print(f'다음: sudo /home/pi/.pyenv/bin/python3 readlab_make.py {folder}')


if __name__ == '__main__':
  main()
