"""In từ HSK cấp N (chuẩn 2026) chưa dạy: python3 zhleft.py 5"""
import sys, json, glob, os
from zhlib2 import _D, ROOT
have = set()
for f in glob.glob(os.path.join(ROOT, 'content/zh/*/*.json')):
    have |= {w['hanzi'] for w in json.load(open(f))['words']}
left = [w for w, d in _D.items() if f'newest-{sys.argv[1]}' in d['level'] and w not in have]
print(len(left))
print(' '.join(sorted(left, key=lambda w: _D[w]['forms'][0]['transcriptions']['numeric'].lower())))
