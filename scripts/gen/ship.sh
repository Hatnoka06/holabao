#!/bin/zsh
# ship.sh <file.py> "<commit title>" "<dòng CONTENT_STATUS>": sinh Unit, kiểm tra, commit, push
set -e
root="$(cd "$(dirname "$0")/../.." && pwd)"
cd "$root/scripts/gen" && python3 "$1"
cd "$root"
out=$(npm run validate:content 2>&1); echo "$out" | grep -E "LỖI|file,"
echo "$out" | grep -q " 0 lỗi" || { echo STOP; exit 1; }
t=$(npm test 2>&1); echo "$t" | grep -E "Tests "; echo "$t" | grep -q "failed" && { echo TESTFAIL; exit 1; }
npm run build 2>&1 | grep -E "error|built in"
printf -- "- %s\n" "$3" >> CONTENT_STATUS.md
git add content CONTENT_STATUS.md scripts/gen && git commit -qm "$2

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>" && git push -q origin main && git log --oneline -1
