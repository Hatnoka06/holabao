"""Chèn thêm dòng từ vào Unit thứ k (đếm từ 1) trong file sinh. Dùng: python3 ins.py es_b2_1.py extra.txt
extra.txt: các khối bắt đầu bằng dòng '@k'."""
import sys
path, extra = sys.argv[1], sys.argv[2]
parts = open(path).read().split('\n""", [')
block = None
for line in open(extra).read().splitlines():
    if line.startswith('@'):
        block = int(line[1:]) - 1
    elif line.strip():
        parts[block] += '\n' + line
open(path, 'w').write('\n""", ['.join(parts))
