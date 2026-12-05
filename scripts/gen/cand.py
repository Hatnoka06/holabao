"""In ra những từ ứng viên CHƯA có trong nội dung TBN. Dùng: python3 cand.py "a, b; c, d" (mỗi chủ đề cách nhau bằng ;)."""
import glob, json, sys
taken = {w['word'].lower() for f in glob.glob('../../content/es/*/*.json') for w in json.load(open(f))['words']}
for i, group in enumerate(sys.argv[1].split(';'), 1):
    new = list(dict.fromkeys(w.strip() for w in group.split(',') if w.strip() and w.strip().lower() not in taken))
    print(i, len(new), ', '.join(new))
