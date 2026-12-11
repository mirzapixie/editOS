#!/usr/bin/env bash
# Keep every video edit on GitHub so any account (any admin, any Claude session) can continue it.
#
#   tools/wip.sh start <job> "<request in the person's words>" [style/palette]   new branch edit/<job> + jobs/<job>/STATE.md + draft PR
#   tools/wip.sh save  "<what just happened>"                                    commit jobs/<job> and push (run after every step)
#   tools/wip.sh list                                                            open edit/* branches with their status line
#   tools/wip.sh resume <job>                                                    check out edit/<job>, rejoin big files, print STATE.md
#   tools/wip.sh finish                                                          mark done, save, PR ready for review (merge it as a squash)
#   tools/wip.sh drop <job>                                                      failed job: close its PR and delete edit/<job> (ask first)
#   tools/wip.sh accept <file>                                                   the person accepted this file: it is never deleted
#   tools/wip.sh pause "<why / where it stopped>"                                stop for now: status paused, saved, shown in PENDING.md
#   tools/wip.sh autosave                                                        save only if something changed (the Claude hooks run it)
#   tools/wip.sh pending                                                         print the PENDING.md board from GitHub
#
# PENDING.md on main is the live board of every unfinished edit (in progress or paused): job, status, style, next
# step, last save, branch, PR and the resume command. start / save / pause / finish / drop keep it current through the
# GitHub API, so it changes without touching the engine files and any account sees it on the repo's front page.
#
# Only the newest version is kept: on every save, files named <name>_v<N>.<ext> (also -v<N>, _v<N>_1080p ...) lose every
# older <N> of the same name. A finished job is squash-merged, so old versions never reach main and vanish with the branch.
# Never deleted, by any command: a file listed in jobs/<job>/ACCEPTED.txt (tools/wip.sh accept), a file with "accepted"
# in its name, anything outside jobs/<job>/, anything already on main. A job with accepted files cannot be dropped.
# Files over 95 MB (footage, long renders) are split into 90 MB parts (<file>.part-aa, -ab, ...) so they fit GitHub;
# `resume` joins them back. Nothing in jobs/ is ignored, media included.
set -euo pipefail
SELF="$(cd "$(dirname "$0")" && pwd)/$(basename "$0")"
ROOT=$(git rev-parse --show-toplevel); cd "$ROOT"
REPO=${EDITOS_REPO:-mirzapixie/editOS}
cmd=${1:-help}; shift || true

job_of_branch() { git rev-parse --abbrev-ref HEAD | sed -n 's#^edit/##p'; }
push() { git -c push.negotiate=true push -q -u origin "$(git rev-parse --abbrev-ref HEAD)" 2>&1 | grep -v -i negotiat || true; }
split_big() {   # parts are committed; the whole file is kept out by jobs/<job>/.gitignore (beats the repo's rules)
  local gi="jobs/$1/.gitignore"
  find "jobs/$1" -type f -size +95M ! -name '*.part-*' -print0 | while IFS= read -r -d '' f; do
    if [ ! -e "$f.part-aa" ] || [ "$f" -nt "$f.part-aa" ]; then rm -f "$f".part-*; split -b 90M "$f" "$f.part-"; fi
    rel="/${f#jobs/$1/}"; grep -qxF "$rel" "$gi" 2>/dev/null || echo "$rel" >> "$gi"
  done
}
prune_versions() {   # keep the highest _v<N> of each name, delete the rest (and their split parts)
  python3 - "jobs/$1" <<'PY'
import os, re, sys, subprocess
job = sys.argv[1]; acc = os.path.join(job, 'ACCEPTED.txt')
keep = {l.strip() for l in open(acc)} if os.path.exists(acc) else set()
on_main = set(subprocess.run(['git', 'ls-tree', '-r', '--name-only', 'origin/main', '--', job], capture_output=True, text=True).stdout.split())
R = re.compile(r'^(?P<a>.*?)[_-]v(?P<n>\d+)(?P<b>(?:[_-][^.]*)?)(?P<e>\.[^.]+)$')
for d, _, fs in os.walk(sys.argv[1]):
    best = {}
    for f in fs:
        m = R.match(f.split('.part-')[0])
        if not m: continue
        k = (m['a'], m['b'], m['e']); best.setdefault(k, []).append((int(m['n']), f))
    for k, v in best.items():
        top = max(n for n, _ in v)
        for n, f in v:
            p = os.path.join(d, f); base = p.split('.part-')[0]
            if base in keep or 'accepted' in f.lower() or p in on_main: print('  kept (accepted)', p); continue
            if n < top: os.remove(os.path.join(d, f)); print('  removed older version', os.path.join(d, f))
PY
}
board() {   # board <job> <status|remove>: update this job's row in PENDING.md on main (GitHub contents API)
  command -v gh >/dev/null 2>&1 || { echo "  (gh not found: PENDING.md not updated)"; return 0; }
  local job=$1 st=$2 f="jobs/$1/STATE.md" style="" nx="" pr=""
  if [ "$st" != remove ] && [ -f "$f" ]; then
    style=$(awk '/^## Style/{f=1;next}/^## /{f=0}f&&NF' "$f" | head -1)
    nx=$(awk '/^## Next step/{f=1;next}/^## /{f=0}f&&NF' "$f" | head -1 | sed 's/^- *//')
  fi
  pr=$(gh api "repos/$REPO/pulls?head=${REPO%%/*}:edit/$job&state=all" --jq '.[0].html_url // ""' 2>/dev/null || true)
  for i in 1 2 3 4; do
    python3 - "$REPO" "$job" "$st" "$style" "$nx" "$pr" "$(gh api user --jq .login 2>/dev/null || echo ?)" <<'PY2' && return 0
import base64, json, subprocess, sys, datetime
repo, job, st, style, nx, pr, who = sys.argv[1:8]
def api(*a, inp=None):
    r = subprocess.run(['gh', 'api', *a], input=inp, capture_output=True, text=True)
    return r.returncode, r.stdout, r.stderr
code, out, _ = api(f'repos/{repo}/contents/PENDING.md?ref=main')
sha, rows = None, {}
if code == 0:
    d = json.loads(out); sha = d['sha']
    for l in base64.b64decode(d['content']).decode().splitlines():
        if l.startswith('| `') and '|' in l[3:]:
            rows[l.split('`')[1]] = l
cell = lambda t: (t or '-').replace('|', '/').replace('\n', ' ')[:120]
if st == 'remove': rows.pop(job, None)
else:
    now = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d %H:%M UTC')
    prl = f'[PR]({pr})' if pr else '-'
    rows[job] = f"| `{job}` | **{st}** | {cell(style)} | {cell(nx)} | {now} by {who} | `edit/{job}` {prl} | `tools/wip.sh resume {job}` |"
order = sorted(rows.values(), key=lambda l: (0 if '**paused**' in l else 1, l))
body = ['# Pending edits', '',
        'Every edit that is not finished yet, live from `tools/wip.sh`. To continue one from any Claude account: connect',
        'GitHub with access to this repo, add the repo to the project, then say "continue <job>" (Claude runs the resume command).', '',
        '| Job | Status | Style / palette | Next step | Last save | Branch | Continue |', '|---|---|---|---|---|---|---|', *order]
if not order: body.append('| - | no pending edits | | | | | |')
msg = f'Pending board: {job} {st}'
args = [f'repos/{repo}/contents/PENDING.md', '-X', 'PUT', '-f', f'message={msg}', '-f', 'branch=main',
        '-f', 'content=' + base64.b64encode(('\n'.join(body) + '\n').encode()).decode()]
if sha: args += ['-f', f'sha={sha}']
code, out, err = api(*args)
if code != 0: print(err.strip()[-300:], file=sys.stderr); sys.exit(1)
print(f'  PENDING.md: {job} {st}')
PY2
    sleep $((i * 2))
  done
  echo "  (PENDING.md update failed; the job itself is saved on edit/$job)"
}
join_big() {
  find "jobs/$1" -name '*.part-aa' -print0 | while IFS= read -r -d '' a; do f=${a%.part-aa}; [ -e "$f" ] || cat "$f".part-* > "$f"; done
}

case $cmd in
start)
  job=$1; req=${2:-}; style=${3:-}
  [[ $job =~ ^[a-z0-9][a-z0-9-]{1,60}$ ]] || { echo "job name: lower-case letters, digits, dashes"; exit 1; }
  git fetch -q origin main --depth=20
  if git ls-remote --exit-code --heads origin "edit/$job" >/dev/null; then echo "edit/$job already exists: use  tools/wip.sh resume $job"; exit 1; fi
  git checkout -q -b "edit/$job" origin/main
  mkdir -p "jobs/$job"
  cat > "jobs/$job/STATE.md" <<EOF
# Edit job: $job

Status: in progress
Branch: edit/$job (draft PR on GitHub)
Started: $(date -u +%Y-%m-%dT%H:%MZ) by $(gh api user --jq .login 2>/dev/null || echo unknown)

## The request (person's own words)
$req

## Style / palette
$style

## Inputs (all inside this folder unless a link is given)
-

## Decisions so far
-

## Done
-

## Next step
-

## How to continue
\`tools/wip.sh resume $job\`, read this file, carry on from "Next step". Commands that were used are in "Log".

## Log
- $(date -u +%H:%MZ) started
EOF
  git add "jobs/$job"; git commit -q -m "Start edit job $job"; push
  gh api "repos/$REPO/pulls" -f title="Edit: $job" -f head="edit/$job" -f base=main -F draft=true \
     -f body="Work-in-progress video edit. State, inputs and next step: \`jobs/$job/STATE.md\`. Continue from any account with \`tools/wip.sh resume $job\`." --jq .html_url || true
  board "$job" "in progress"
  ;;
save)
  job=$(job_of_branch); [ -n "$job" ] || { echo "not on an edit/<job> branch"; exit 1; }
  msg=${1:-checkpoint}
  printf -- '- %s %s\n' "$(date -u +%H:%MZ)" "$msg" >> "jobs/$job/STATE.md"
  prune_versions "$job"; split_big "$job"
  git add -A "jobs/$job"; git commit -q -m "$job: $msg" || true; push
  echo "saved edit/$job: $msg"
  [ "${WIP_NO_BOARD:-}" = 1 ] || board "$job" "$(sed -n 's/^Status: //p' "jobs/$job/STATE.md" | head -1)"
  ;;
pause)
  job=$(job_of_branch); [ -n "$job" ] || { echo "not on an edit/<job> branch"; exit 1; }
  sed -i.bak 's/^Status: .*/Status: paused/' "jobs/$job/STATE.md" && rm -f "jobs/$job/STATE.md.bak"
  "$SELF" save "paused: ${1:-stopped for now}"
  ;;
autosave)
  job=$(job_of_branch 2>/dev/null || true); [ -n "$job" ] && [ -d "jobs/$job" ] || exit 0
  [ -n "$(git status --porcelain -- "jobs/$job")" ] || exit 0
  "$SELF" save "auto-save"
  ;;
pending)
  gh api "repos/$REPO/contents/PENDING.md?ref=main" -H 'Accept: application/vnd.github.raw' 2>/dev/null || cat PENDING.md 2>/dev/null || echo "no PENDING.md yet"
  ;;
list)
  git fetch -q origin '+refs/heads/edit/*:refs/remotes/origin/edit/*' --depth=1 2>/dev/null || true
  for b in $(git for-each-ref --format='%(refname:short)' refs/remotes/origin/edit/); do
    j=${b#origin/edit/}; st=$(git show "$b:jobs/$j/STATE.md" 2>/dev/null | sed -n 's/^Status: //p' | head -1)
    nx=$(git show "$b:jobs/$j/STATE.md" 2>/dev/null | awk '/^## Next step/{f=1;next}/^## /{f=0}f&&NF' | head -1)
    echo "$j | ${st:-?} | next: ${nx:-?} | $(git log -1 --format=%cr "$b")"
  done
  ;;
resume)
  job=$1; git fetch -q origin "edit/$job" --depth=50
  git checkout -q -B "edit/$job" "origin/edit/$job"; git branch -q --set-upstream-to="origin/edit/$job"
  join_big "$job"
  if grep -q '^Status: paused' "jobs/$job/STATE.md"; then
    sed -i.bak 's/^Status: .*/Status: in progress/' "jobs/$job/STATE.md" && rm -f "jobs/$job/STATE.md.bak"
    "$SELF" save "resumed by $(gh api user --jq .login 2>/dev/null || echo ?)" >/dev/null
  fi
  cat "jobs/$job/STATE.md"
  ;;
finish)
  job=$(job_of_branch); [ -n "$job" ] || { echo "not on an edit/<job> branch"; exit 1; }
  sed -i.bak 's/^Status: .*/Status: done/' "jobs/$job/STATE.md" && rm -f "jobs/$job/STATE.md.bak"; WIP_NO_BOARD=1 "$SELF" save "finished"
  board "$job" remove
  n=$(gh api "repos/$REPO/pulls?head=mirzapixie:edit/$job&state=open" --jq '.[0].number' 2>/dev/null || true)
  [ -n "$n" ] && gh api -X POST "repos/$REPO/pulls/$n/ccr/ready_for_review" >/dev/null 2>&1 || true
  ;;
accept)
  f=$1; job=$(job_of_branch); [ -n "$job" ] || { echo "not on an edit/<job> branch"; exit 1; }
  case $f in jobs/$job/*) ;; *) f="jobs/$job/$f";; esac; [ -e "$f" ] || { echo "no file $f"; exit 1; }
  grep -qxF "$f" "jobs/$job/ACCEPTED.txt" 2>/dev/null || echo "$f" >> "jobs/$job/ACCEPTED.txt"
  "$SELF" save "accepted by the person: ${f#jobs/$job/}"
  ;;
drop)
  job=$1
  if git show "origin/edit/$job:jobs/$job/ACCEPTED.txt" >/dev/null 2>&1; then
    echo "edit/$job has accepted files (jobs/$job/ACCEPTED.txt): not dropping. Move them out or finish the job."; exit 1; fi
  n=$(gh api "repos/$REPO/pulls?head=mirzapixie:edit/$job&state=open" --jq '.[0].number' 2>/dev/null || true)
  [ -n "$n" ] && gh api -X PATCH "repos/$REPO/pulls/$n" -f state=closed --jq '"closed PR #" + (.number|tostring)'
  git checkout -q main 2>/dev/null || git checkout -q -B main origin/main
  git branch -q -D "edit/$job" 2>/dev/null || true
  git push -q origin --delete "edit/$job" && echo "deleted edit/$job"
  board "$job" remove
  ;;
*) sed -n '2,28p' "$SELF" ;;
esac
