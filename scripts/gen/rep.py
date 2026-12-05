"""Thay câu trong file sinh: python3 rep.py file.py <<< 'cũ>>mới' (mỗi dòng một cặp). Báo cặp không khớp."""
import sys
p = sys.argv[1]; s = open(p).read()
for line in sys.stdin.read().strip().split('\n'):
    a, b = line.split('>>')
    if a not in s: print('KHÔNG THẤY', a); continue
    s = s.replace(a, b)
open(p, 'w').write(s)
