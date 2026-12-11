#!/usr/bin/env python3
"""editOS: local, token-light video editor pipeline (rough cut -> Preview Studio -> graphics/SFX -> render).

Run through the wrapper:  <editOS>/bin/edos <command> ...

  doctor                                check tools
  refs <file1> <file2> <file3>          step 1: measure 3 reference videos -> brand/references/analysis.json + sheets
  new <project>                         make projects/<project>/{raw,work,renders,exports,assets}
  ingest <project> <files...>           copy raw footage into raw/ (sources c1, c2, ...)
  roughcut <project> [--lang ml]        step 2: transcribe (word times), cut pauses/fillers/retakes -> work/timeline.json
  level <project>                       step 2: measure + level voice per source, make leveled preview proxies
  studio <project> [--port 8765]        step 3: Preview Studio in the browser (plays the timeline, no render)
  notes <project> [--all]               list Studio notes (open ones by default), compact
  seg <project> <id> [--in S] [--out S] [--drop] [--restore] [--text T] [--caption T]   patch ONE segment
  resolve <project> <note-id> "<what changed>"   close a note
  captions <project>                    print the caption groups (timeline times)
  render <project> [--check SEG|--range A,B] [--final]   step 5 (--final) or a small check clip
  status <project>                      one-screen summary

Every edit is a small JSON patch on work/timeline.json. Nothing heavy is rendered until `render --final`.
"""
import argparse, json, os, re, shutil, subprocess, sys, time, unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.environ["PATH"] = os.path.join(ROOT, "bin") + os.pathsep + os.environ.get("PATH", "")
VIDEO_EXT = (".mp4", ".mov", ".m4v", ".mkv", ".webm", ".avi", ".mts")


# ---------------------------------------------------------------- helpers
def sh(cmd, capture=False, quiet=True):
    if capture:
        r = subprocess.run(cmd, capture_output=True, text=True)
        if r.returncode != 0:
            raise SystemExit(f"command failed: {' '.join(cmd[:6])} ...\n{r.stderr[-1500:]}")
        return r.stdout + r.stderr
    r = subprocess.run(cmd, stdout=subprocess.DEVNULL if quiet else None, stderr=subprocess.PIPE, text=True)
    if r.returncode != 0:
        raise SystemExit(f"command failed: {' '.join(cmd[:6])} ...\n{r.stderr[-1500:]}")


def probe(path):
    out = sh(["ffprobe", "-v", "error", "-show_entries",
              "stream=codec_type,width,height,r_frame_rate,nb_frames:format=duration", "-of", "json", path], capture=True)
    d = json.loads(out)
    v = next((s for s in d.get("streams", []) if s.get("codec_type") == "video"), {})
    a = any(s.get("codec_type") == "audio" for s in d.get("streams", []))
    fps = 30.0
    if v.get("r_frame_rate") and v["r_frame_rate"] != "0/0":
        n, dd = v["r_frame_rate"].split("/"); fps = float(n) / float(dd)
    return {"duration": float(d["format"]["duration"]), "w": v.get("width"), "h": v.get("height"),
            "fps": round(fps, 3), "audio": a}


def project_path(project):
    """Edit jobs live in jobs/<job>/ (synced to GitHub by tools/wip.sh); projects/<job>/ only for local-only tests."""
    j = os.path.join(ROOT, "jobs", project)
    return j if os.path.isdir(j) or not os.path.isdir(os.path.join(ROOT, "projects", project)) else os.path.join(ROOT, "projects", project)


def wip_autosave(why):
    """Push the job to its edit/<job> branch right after a step, so another account can continue (no-op off a job branch)."""
    w = os.path.join(ROOT, "tools", "wip.sh")
    if os.path.exists(w):
        subprocess.run(["bash", w, "save", why], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def pdir(project):
    p = project_path(project)
    if not os.path.isdir(p):
        raise SystemExit(f"no project '{project}' (make it with: edos new {project})")
    return p


def load_json(path, default=None):
    if not os.path.exists(path):
        return default
    with open(path) as f:
        return json.load(f)


def save_json(path, data):
    tmp = path + ".tmp"
    with open(tmp, "w") as f:
        json.dump(data, f, indent=1, ensure_ascii=False)
    os.replace(tmp, path)


def rulebook():
    rb = load_json(os.path.join(ROOT, "brand", "rulebook.json"))
    if rb is None:
        rb = load_json(os.path.join(ROOT, "brand", "rulebook.default.json"))
    return rb


def tl_path(project):
    return os.path.join(pdir(project), "work", "timeline.json")


def load_tl(project):
    tl = load_json(tl_path(project))
    if tl is None:
        raise SystemExit("no timeline yet: run `edos roughcut <project>` first")
    return tl


def save_tl(project, tl, why):
    tl["version"] = tl.get("version", 0) + 1
    tl.setdefault("history", []).append({"v": tl["version"], "at": time.strftime("%Y-%m-%d %H:%M:%S"), "why": why})
    tl["history"] = tl["history"][-50:]
    save_json(tl_path(project), tl)


def norm_word(w):
    w = unicodedata.normalize("NFC", w).lower().strip()
    return re.sub(r"[^\wഀ-ൿ']+", "", w)


def fmt_t(t):
    m, s = divmod(max(0.0, t), 60)
    return f"{int(m)}:{s:05.2f}"


# ---------------------------------------------------------------- derived timeline (shared with the Studio)
def derive(tl, rb=None):
    """Timeline positions for every kept segment + caption groups, all in timeline seconds."""
    rb = rb or rulebook()
    t = 0.0; segs = []
    for s in tl["segments"]:
        if s.get("dropped"):
            continue
        d = max(0.0, s["out"] - s["in"])
        segs.append({**s, "t0": round(t, 3), "t1": round(t + d, 3)})
        t += d
    n = int(rb.get("captions", {}).get("words_per_group", 3)) or 3
    caps = []
    for s in segs:
        if s.get("caption") is not None:            # manual caption text for this segment
            txt = s["caption"].strip()
            if txt:
                caps.append({"seg": s["id"], "t0": s["t0"], "t1": s["t1"], "text": txt})
            continue
        words = [w for w in s.get("words", []) if s["in"] - 0.02 <= w[1] <= s["out"] + 0.02 and not w[3:4] == ["cut"]]
        for i in range(0, len(words), n):
            g = words[i:i + n]
            a = s["t0"] + max(0.0, g[0][1] - s["in"])
            b = s["t0"] + min(s["out"], (words[i + n][1] if i + n < len(words) else s["out"])) - s["in"]
            caps.append({"seg": s["id"], "t0": round(a, 3), "t1": round(max(b, a + 0.2), 3),
                         "text": " ".join(w[0] for w in g).strip()})
    return {"segments": segs, "captions": caps, "duration": round(t, 3)}


# ---------------------------------------------------------------- commands
def cmd_doctor(a):
    ok = True
    for tool in ("ffmpeg", "ffprobe"):
        p = shutil.which(tool)
        print(f"{tool:10s} {p or 'MISSING'}"); ok &= bool(p)
    if shutil.which("ffmpeg"):
        f = sh(["ffmpeg", "-hide_banner", "-filters"], capture=True)
        for flt in ("loudnorm", "silencedetect", "ass", "sidechaincompress", "xfade"):
            print(f"  filter {flt:18s} {'ok' if (' ' + flt + ' ') in f else 'MISSING'}")
    for mod in ("faster_whisper", "pydub", "cv2", "numpy", "PIL", "pyloudnorm", "soundfile"):
        try:
            __import__(mod); print(f"python    {mod:16s} ok")
        except Exception as e:
            print(f"python    {mod:16s} MISSING ({e.__class__.__name__})"); ok = False
    print(f"node      {shutil.which('node') or 'MISSING'}")
    es = shutil.which("earshot") or (os.path.expanduser("~/.local/bin/earshot") if os.path.exists(os.path.expanduser("~/.local/bin/earshot")) else None)
    print(f"earshot   {es or 'not found (SFX from library/sfx only)'}")
    print(f"rulebook  {'brand/rulebook.json (approved=' + str(rulebook().get('approved')) + ')' if os.path.exists(os.path.join(ROOT, 'brand', 'rulebook.json')) else 'not made yet (step 1)'}")
    print("ALL OK" if ok else "SOMETHING MISSING")


def cmd_new(a):
    if not os.path.isdir(os.path.join(ROOT, "jobs", a.project)):
        print(f"note: start the job first so it syncs to GitHub:  tools/wip.sh start {a.project} \"<request>\" \"<style>\"")
    p = os.path.join(ROOT, "jobs", a.project)
    for sub in ("raw", "work", "work/proxy", "work/notes", "renders", "exports", "assets"):
        os.makedirs(os.path.join(p, sub), exist_ok=True)
    print(p)


def cmd_ingest(a):
    p = pdir(a.project)
    srcs = load_json(os.path.join(p, "work", "sources.json"), {})
    for f in a.files:
        if not os.path.exists(f):
            raise SystemExit(f"not found: {f}")
        cid = f"c{len(srcs) + 1}"
        dst = os.path.join(p, "raw", f"{cid}_{os.path.basename(f)}")
        shutil.copy2(f, dst)
        info = probe(dst)
        srcs[cid] = {"file": os.path.relpath(dst, p), **info}
        print(f"{cid}  {os.path.basename(f)}  {info['duration']:.1f}s  {info['w']}x{info['h']} @{info['fps']}")
    save_json(os.path.join(p, "work", "sources.json"), srcs)


def transcribe(wav, model_name, lang):
    from faster_whisper import WhisperModel
    m = WhisperModel(model_name, device="cpu", compute_type="int8",
                     download_root=os.path.join(ROOT, ".models"))
    segs, info = m.transcribe(wav, language=lang, word_timestamps=True, vad_filter=False,
                              condition_on_previous_text=False, beam_size=5)
    words = []
    for s in segs:
        for w in s.words or []:
            words.append([w.word.strip(), round(w.start, 3), round(w.end, 3), round(w.probability, 2)])
    return words, info.language


def find_retakes(words, k, gap=0.6, skip=()):
    """Phrases split at long gaps / sentence ends. A phrase whose first k words are repeated by one of the next two
    phrases is a bad take -> its word indexes are returned."""
    phrases, cur = [], []
    for i, w in enumerate(words):
        if i in skip:
            continue
        if cur and (w[1] - words[cur[-1]][2] > gap):
            phrases.append(cur); cur = []
        cur.append(i)
        if re.search(r"[.?!।]$", w[0]):
            phrases.append(cur); cur = []
    if cur:
        phrases.append(cur)
    bad = set()
    for pi, ph in enumerate(phrases):
        head = [norm_word(words[i][0]) for i in ph[:k]]
        if len(head) < min(k, 2):
            continue
        for nxt in phrases[pi + 1:pi + 3]:
            if [norm_word(words[i][0]) for i in nxt[:k]] == head:
                bad.update(ph); break
    return bad


def cmd_roughcut(a):
    p = pdir(a.project); rb = rulebook(); pc, cu = rb["pacing"], rb["cuts"]
    srcs = load_json(os.path.join(p, "work", "sources.json"), {})
    if not srcs:
        raise SystemExit("no footage: edos ingest <project> <files...>")
    fillers = {norm_word(x) for x in cu.get("fillers", []) + cu.get("fillers_ml", []) if " " not in x}
    lang = a.lang or cu.get("whisper_language")
    tl = load_json(tl_path(a.project)) or {"project": a.project, "version": 0, "stage": "roughcut",
                                           "overlays": [], "sfx": [], "music": None}
    tl["sources"] = srcs; tl["segments"] = []; tl["removed"] = []
    sid = 0
    for cid, src in srcs.items():
        wav = os.path.join(p, "work", f"{cid}_16k.wav")
        sh(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(p, src["file"]), "-vn", "-ac", "1", "-ar", "16000", wav])
        t0 = time.time()
        words, det = transcribe(wav, a.model or cu.get("whisper_model", "small"), lang)
        save_json(os.path.join(p, "work", f"{cid}_words.json"), {"language": det, "words": words})
        print(f"{cid}: {len(words)} words, language {det}, {time.time() - t0:.0f}s")
        drop = {}
        if cu.get("remove_fillers", True):
            for i, w in enumerate(words):
                if norm_word(w[0]) in fillers:
                    drop[i] = "filler"
        if cu.get("retake_detection", True):
            for i in find_retakes(words, int(cu.get("retake_match_words", 3)), skip=set(drop)):
                drop.setdefault(i, "retake")
        keep = [i for i in range(len(words)) if i not in drop]
        # group kept words into segments: a new segment wherever the gap (incl. dropped words) > max_pause
        groups, cur = [], []
        for i in keep:
            if cur and (words[i][1] - words[cur[-1]][2] > pc["max_pause_s"] or any(j in drop for j in range(cur[-1] + 1, i))):
                groups.append(cur); cur = []
            cur.append(i)
        if cur:
            groups.append(cur)
        prev_out = 0.0
        for g in groups:
            a_ = max(prev_out, words[g[0]][1] - pc["lead_in_s"]); b_ = min(src["duration"], words[g[-1]][2] + pc["tail_s"])
            if b_ - a_ < pc["min_segment_s"]:
                b_ = min(src["duration"], a_ + pc["min_segment_s"])
            if a_ - prev_out > 0.01:
                why = sorted({drop[j] for j in drop if prev_out <= words[j][1] < a_}) or ["pause"]
                txt = " ".join(words[j][0] for j in sorted(drop) if prev_out <= words[j][1] < a_)
                tl["removed"].append({"src": cid, "in": round(prev_out, 3), "out": round(a_, 3), "reason": "+".join(why), "text": txt})
            sid += 1
            tl["segments"].append({"id": f"s{sid:03d}", "src": cid, "in": round(a_, 3), "out": round(b_, 3),
                                   "text": " ".join(words[j][0] for j in g),
                                   "words": [words[j][:3] for j in g]})
            prev_out = b_
        if src["duration"] - prev_out > 0.05:
            tl["removed"].append({"src": cid, "in": round(prev_out, 3), "out": round(src["duration"], 3), "reason": "tail", "text": ""})
    save_tl(a.project, tl, "roughcut")
    d = derive(tl, rb); raw = sum(s["duration"] for s in srcs.values())
    print(f"rough cut: {len(d['segments'])} segments, {raw:.1f}s raw -> {d['duration']:.1f}s "
          f"(removed {len(tl['removed'])} ranges: " + ", ".join(f"{r}={sum(1 for x in tl['removed'] if r in x['reason'])}"
                                                                 for r in ("pause", "filler", "retake")) + ")")
    print("next: edos level", a.project)


def loudnorm_measure(path, chain, target, tp):
    out = sh(["ffmpeg", "-hide_banner", "-i", path, "-vn", "-af",
              f"{chain},loudnorm=I={target}:TP={tp}:LRA=11:print_format=json", "-f", "null", "-"], capture=True)
    j = json.loads(out[out.rindex("{"):out.rindex("}") + 1])
    return {k: j[k] for k in ("input_i", "input_tp", "input_lra", "input_thresh", "target_offset")}


def loudnorm_filter(m, chain, target, tp):
    return (f"{chain},loudnorm=I={target}:TP={tp}:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
            f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")


def cmd_level(a):
    p = pdir(a.project); rb = rulebook(); au = rb["audio"]; fm = rb["format"]
    tl = load_tl(a.project)
    for cid, src in tl["sources"].items():
        f = os.path.join(p, src["file"])
        if src.get("audio"):
            m = loudnorm_measure(f, au["voice_chain"], au["voice_lufs"], au["voice_true_peak"])
            src["loudness"] = m
            af = loudnorm_filter(m, au["voice_chain"], au["voice_lufs"], au["voice_true_peak"])
            print(f"{cid}: voice {m['input_i']} LUFS -> {au['voice_lufs']} LUFS")
        else:
            af = None
        prox = os.path.join(p, "work", "proxy", f"{cid}.mp4")
        cmd = ["ffmpeg", "-v", "error", "-y", "-i", f, "-vf", f"scale=-2:{fm.get('proxy_height', 640)}",
               "-c:v", "libx264", "-preset", "veryfast", "-crf", "27", "-g", "12", "-pix_fmt", "yuv420p"]
        cmd += (["-af", af + ",aresample=48000", "-c:a", "aac", "-b:a", "128k"] if af else ["-an"])
        cmd += ["-movflags", "+faststart", prox]
        sh(cmd)
        src["proxy"] = os.path.relpath(prox, p)
        print(f"{cid}: proxy {os.path.getsize(prox) / 1e6:.1f} MB")
    save_tl(a.project, tl, "level + proxies")
    print("next: edos studio", a.project)


def cmd_studio(a):
    pdir(a.project)
    srv = os.path.join(ROOT, "studio", "server.py")
    os.execv(sys.executable, [sys.executable, srv, a.project, "--port", str(a.port)] + (["--no-open"] if a.no_open else []))


def notes_path(project):
    return os.path.join(pdir(project), "work", "notes.json")


def cmd_notes(a):
    notes = load_json(notes_path(a.project), [])
    rows = [n for n in notes if a.all or n.get("status", "open") == "open"]
    if not rows:
        print("no open notes"); return
    for n in rows:
        box = n.get("box")
        b = f" box[{','.join(f'{v:.2f}' for v in box)}]" if box else ""
        img = f" img={n['image']}" if n.get("image") else ""
        print(f"{n['id']} [{n.get('status', 'open')}] t={fmt_t(n['t'])} seg={n.get('seg')} src={n.get('src')}@{n.get('src_t', 0):.2f}"
              f"{b}{img}\n    {n['text']}" + (f"\n    -> {n['resolution']}" if n.get("resolution") else ""))


def cmd_resolve(a):
    notes = load_json(notes_path(a.project), [])
    for n in notes:
        if n["id"] == a.note:
            n["status"] = "done"; n["resolution"] = a.what; n["resolved_at"] = time.strftime("%Y-%m-%d %H:%M:%S")
            save_json(notes_path(a.project), notes); print(f"{a.note} done"); return
    raise SystemExit(f"no note {a.note}")


def cmd_seg(a):
    tl = load_tl(a.project)
    s = next((x for x in tl["segments"] if x["id"] == a.id), None)
    if s is None:
        raise SystemExit(f"no segment {a.id}")
    before = (s["in"], s["out"], s.get("dropped", False))
    dur = tl["sources"][s["src"]]["duration"]
    if a.in_ is not None: s["in"] = round(max(0.0, a.in_), 3)
    if a.out is not None: s["out"] = round(min(dur, a.out), 3)
    if a.trim_start is not None: s["in"] = round(max(0.0, s["in"] + a.trim_start), 3)
    if a.trim_end is not None: s["out"] = round(min(dur, s["out"] - a.trim_end), 3)
    if a.drop: s["dropped"] = True
    if a.restore: s.pop("dropped", None)
    if a.caption is not None: s["caption"] = a.caption
    if a.text is not None: s["text"] = a.text
    if s["out"] <= s["in"]:
        raise SystemExit("out must be after in")
    save_tl(a.project, tl, f"seg {a.id}: {before} -> ({s['in']}, {s['out']}, {s.get('dropped', False)})")
    print(f"{a.id}: {s['src']} {s['in']:.3f}-{s['out']:.3f}{' DROPPED' if s.get('dropped') else ''}  \"{s.get('caption', s['text'])[:70]}\"")


def cmd_captions(a):
    d = derive(load_tl(a.project))
    for c in d["captions"]:
        print(f"{fmt_t(c['t0'])}-{fmt_t(c['t1'])} {c['seg']}  {c['text']}")


def cmd_status(a):
    p = pdir(a.project); tl = load_json(tl_path(a.project))
    if not tl:
        print("no timeline yet"); return
    d = derive(tl); notes = load_json(notes_path(a.project), [])
    print(f"{a.project}  v{tl.get('version')}  stage={tl.get('stage')}  {d['duration']:.1f}s  "
          f"{len(d['segments'])} segments  {len(tl.get('overlays', []))} overlays  {len(tl.get('sfx', []))} sfx  "
          f"music={'yes' if tl.get('music') else 'no'}  open notes={sum(1 for n in notes if n.get('status', 'open') == 'open')}")
    for h in tl.get("history", [])[-5:]:
        print(f"  v{h['v']} {h['at']}  {h['why']}")


# ---------------------------------------------------------------- refs (step 1)
def cmd_refs(a):
    import numpy as np, cv2
    from PIL import Image, ImageDraw
    out_dir = os.path.join(ROOT, "brand", "references"); os.makedirs(out_dir, exist_ok=True)
    report = []
    for k, f in enumerate(a.files, 1):
        if not os.path.exists(f):
            raise SystemExit(f"not found: {f}")
        rid = f"ref{k}"; dst = os.path.join(out_dir, f"{rid}{os.path.splitext(f)[1].lower()}")
        if os.path.abspath(f) != os.path.abspath(dst):
            shutil.copy2(f, dst)
        info = probe(dst)
        # luma-jump cut list at 54x96 gray
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", dst, "-vf", "scale=54:96,format=gray", "-f", "rawvideo", "-"],
                             capture_output=True).stdout
        g = np.frombuffer(raw, np.uint8).reshape(-1, 96, 54).astype(float)
        dd = np.abs(np.diff(g, axis=0)).mean(axis=(1, 2))
        thr = max(18.0, float(np.percentile(dd, 98)) * 0.9)
        cuts = [i + 1 for i, v in enumerate(dd) if v > thr]
        merged = [c for j, c in enumerate(cuts) if j == 0 or c - cuts[j - 1] > 2]
        fps = info["fps"] or 30
        shots = np.diff([0] + merged + [len(g)]) / fps
        # palette: k-means over sampled frames
        cap = cv2.VideoCapture(dst); n = int(cap.get(cv2.CAP_PROP_FRAME_COUNT)) or len(g); px = []
        for fi in np.linspace(0, max(0, n - 1), 24).astype(int):
            cap.set(cv2.CAP_PROP_POS_FRAMES, int(fi)); ok, fr = cap.read()
            if ok:
                px.append(cv2.resize(fr, (48, 85)).reshape(-1, 3))
        cap.release()
        pal = []
        if px:
            X = np.float32(np.concatenate(px))
            _, lab, cen = cv2.kmeans(X, 6, None, (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 20, 1.0), 3, cv2.KMEANS_PP_CENTERS)
            cnt = np.bincount(lab.ravel(), minlength=6)
            for ci in np.argsort(-cnt):
                b, gg, r = cen[ci]; pal.append({"hex": f"#{int(r):02X}{int(gg):02X}{int(b):02X}", "share": round(float(cnt[ci] / cnt.sum()), 3)})
        # loudness
        loud = None
        if info["audio"]:
            o = sh(["ffmpeg", "-hide_banner", "-i", dst, "-vn", "-af", "loudnorm=print_format=json", "-f", "null", "-"], capture=True)
            j = json.loads(o[o.rindex("{"):o.rindex("}") + 1]); loud = {"lufs": float(j["input_i"]), "true_peak": float(j["input_tp"]), "lra": float(j["input_lra"])}
        # transcript (speech rate)
        wpm = None; words = []
        if info["audio"] and not a.no_transcribe:
            wav = os.path.join(out_dir, f"{rid}_16k.wav")
            sh(["ffmpeg", "-v", "error", "-y", "-i", dst, "-vn", "-ac", "1", "-ar", "16000", wav])
            words, lang = transcribe(wav, a.model, None); os.remove(wav)
            if words:
                speak = words[-1][2] - words[0][1]; wpm = round(len(words) / max(speak, 1) * 60)
            save_json(os.path.join(out_dir, f"{rid}_words.json"), {"language": lang, "words": words})
        # labelled contact sheet (every 0.5 s) for Claude/the person to read typography, captions, transitions
        tiles = os.path.join(out_dir, f"_{rid}_tiles"); os.makedirs(tiles, exist_ok=True)
        for t in os.listdir(tiles): os.remove(os.path.join(tiles, t))
        sh(["ffmpeg", "-v", "error", "-i", dst, "-vf", "fps=2,scale=180:-2", os.path.join(tiles, "t_%04d.png")])
        tf = sorted(os.listdir(tiles)); cols, rows = 8, 4; sheets = []
        for s0 in range(0, len(tf), cols * rows):
            w, h = Image.open(os.path.join(tiles, tf[0])).size
            sheet = Image.new("RGB", (cols * w, rows * h), "black"); dr = ImageDraw.Draw(sheet)
            for i, name in enumerate(tf[s0:s0 + cols * rows]):
                x, y = (i % cols) * w, (i // cols) * h; sheet.paste(Image.open(os.path.join(tiles, name)), (x, y))
                tt = (s0 + i) * 0.5; dr.rectangle([x, y, x + 46, y + 14], fill="black"); dr.text((x + 3, y + 2), f"{tt:.1f}s", fill="yellow")
            sp = os.path.join(out_dir, f"{rid}_sheet_{s0 // (cols * rows):02d}.jpg"); sheet.save(sp, quality=82); sheets.append(os.path.relpath(sp, ROOT))
        shutil.rmtree(tiles)
        r = {"id": rid, "file": os.path.relpath(dst, ROOT), **info,
             "cuts": len(merged), "cut_times": [round(c / fps, 2) for c in merged],
             "avg_shot_s": round(float(shots.mean()), 2), "median_shot_s": round(float(np.median(shots)), 2),
             "cuts_per_min": round(len(merged) / info["duration"] * 60, 1),
             "palette": pal, "loudness": loud, "words_per_min": wpm, "sheets": sheets}
        report.append(r)
        print(f"{rid}: {info['duration']:.1f}s {info['w']}x{info['h']}@{fps:g}  cuts {len(merged)} "
              f"(avg shot {r['avg_shot_s']}s, {r['cuts_per_min']}/min)  "
              f"{'%.1f LUFS' % loud['lufs'] if loud else 'no audio'}  wpm {wpm}  palette {' '.join(c['hex'] for c in pal[:4])}  sheets {len(sheets)}")
    save_json(os.path.join(out_dir, "analysis.json"), {"made": time.strftime("%Y-%m-%d %H:%M"), "refs": report})
    print("-> brand/references/analysis.json (+ *_sheet_NN.jpg). Next: read the sheets, interview, write brand_sheet.md + rulebook.json")


# ---------------------------------------------------------------- render (check clips + final)
def ass_time(t):
    h, r = divmod(max(0.0, t), 3600); m, s = divmod(r, 60)
    return f"{int(h)}:{int(m):02d}:{s:05.2f}"


def ass_color(hexs, alpha=0):
    h = (hexs or "#FFFFFF").lstrip("#")
    return f"&H{alpha:02X}{h[4:6]}{h[2:4]}{h[0:2]}"


def write_ass(path, tl, d, rb, W, H, t_off=0.0, t_end=None):
    c = rb.get("captions", {}); fs = int(c.get("size_px", 60)); y = int(H * (1 - c.get("y_pct", 72) / 100))
    font = c.get("font", "Inter")
    lines = ["[Script Info]", "ScriptType: v4.00+", f"PlayResX: {W}", f"PlayResY: {H}", "WrapStyle: 0", "",
             "[V4+ Styles]",
             "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
             f"Style: Cap,{font},{fs},{ass_color(c.get('color'))},&H000000FF,&H00000000,&H96000000,{-1 if int(c.get('weight', 600)) >= 600 else 0},0,0,0,100,100,0,0,1,{c.get('stroke_px', 0)},2,2,60,60,{y},1",
             f"Style: Callout,{rb.get('typography', {}).get('headline') or font},{int(fs * 1.1)},&H00FFFFFF,&H000000FF,&H00000000,&H80000000,-1,0,0,0,100,100,0,0,3,14,0,8,60,60,200,1",
             "", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]
    if c.get("on", True):
        for cp in d["captions"]:
            if t_end is not None and (cp["t1"] <= t_off or cp["t0"] >= t_end):
                continue
            txt = cp["text"] if c.get("case") != "upper" else cp["text"].upper()
            lines.append(f"Dialogue: 0,{ass_time(cp['t0'] - t_off)},{ass_time(cp['t1'] - t_off)},Cap,,0,0,0,,{txt.replace(chr(10), ' ')}")
    for o in tl.get("overlays", []):
        if o.get("type") in ("text", "callout"):
            if t_end is not None and (o["t1"] <= t_off or o["t0"] >= t_end):
                continue
            pos = f"{{\\pos({int(o.get('x', 0.5) * W)},{int(o.get('y', 0.15) * H)})}}" if "x" in o else ""
            lines.append(f"Dialogue: 1,{ass_time(o['t0'] - t_off)},{ass_time(o['t1'] - t_off)},Callout,,0,0,0,,{pos}{o.get('text', '')}")
    with open(path, "w") as f:
        f.write("\n".join(lines) + "\n")


def cmd_render(a):
    p = pdir(a.project); rb = rulebook(); fm, au, ex = rb["format"], rb["audio"], rb["export"]
    tl = load_tl(a.project); d = derive(tl, rb)
    segs = d["segments"]; t_off, t_end = 0.0, d["duration"]
    if a.check:
        s = next((x for x in segs if x["id"] == a.check), None)
        if s is None: raise SystemExit(f"no kept segment {a.check}")
        t_off, t_end = max(0.0, s["t0"] - 1.0), min(d["duration"], s["t1"] + 1.0)
    elif a.range:
        t_off, t_end = [float(x) for x in a.range.split(",")]
    final = a.final and not (a.check or a.range)
    W, H = (fm["width"], fm["height"]) if final else (int(fm["width"] / fm["height"] * fm.get("proxy_height", 640)) // 2 * 2, fm.get("proxy_height", 640))
    use = [s for s in segs if s["t1"] > t_off and s["t0"] < t_end]
    srcs = sorted({s["src"] for s in use}); idx = {c: i for i, c in enumerate(srcs)}
    inputs = []
    for c in srcs:
        inputs += ["-i", os.path.join(p, tl["sources"][c]["file"] if final else tl["sources"][c].get("proxy", tl["sources"][c]["file"]))]
    fc = []; cat = []
    for k, s in enumerate(use):
        a0 = s["in"] + max(0.0, t_off - s["t0"]); b0 = s["out"] - max(0.0, s["t1"] - t_end)
        i = idx[s["src"]]
        fc.append(f"[{i}:v]trim={a0:.3f}:{b0:.3f},setpts=PTS-STARTPTS,scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},fps={fm['fps']},setsar=1[v{k}]")
        if tl["sources"][s["src"]].get("audio"):
            fc.append(f"[{i}:a]atrim={a0:.3f}:{b0:.3f},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo[a{k}]")
        else:
            fc.append(f"anullsrc=r=48000:cl=stereo,atrim=0:{b0 - a0:.3f}[a{k}]")
        cat.append(f"[v{k}][a{k}]")
    fc.append(f"{''.join(cat)}concat=n={len(use)}:v=1:a=1[vc][ac]")
    # overlays (image / video files), placed in timeline time
    vlast = "vc"; extra = []; n_in = [len(srcs)]

    def add_input(args):
        extra.extend(args); n_in[0] += 1; return n_in[0] - 1
    for o in tl.get("overlays", []):
        if o.get("type") not in ("image", "video") or o["t1"] <= t_off or o["t0"] >= t_end:
            continue
        f = os.path.join(p, o["file"]); j = add_input(["-loop", "1", "-i", f] if o["type"] == "image" else ["-i", f])
        ow = int(o.get("w", 1.0) * W) // 2 * 2; st = max(0.0, o["t0"] - t_off)
        fc.append(f"[{j}:v]scale={ow}:-2,format=rgba,setpts=PTS-STARTPTS+{st:.3f}/TB[o{j}]")
        x = int(o.get("x", 0.5) * W - ow / 2); y = f"{int(o.get('y', 0.5) * H)}-overlay_h/2"
        fc.append(f"[{vlast}][o{j}]overlay=x={x}:y={y}:enable='between(t,{st:.3f},{o['t1'] - t_off:.3f})':eof_action=pass[ov{j}]"); vlast = f"ov{j}"
    ass = os.path.join(p, "work", "_render.ass"); write_ass(ass, tl, d, rb, W, H, t_off, t_end)
    fc.append(f"[{vlast}]ass='{ass}'[vout]")
    # voice: chain + loudnorm (measured on the same cut for the final)
    voice_chain = au["voice_chain"]
    fc.append(f"[ac]{voice_chain},loudnorm=I={au['voice_lufs']}:TP={au['voice_true_peak']}:LRA=11[voice]")
    alast = "voice"; fx = []
    # master: back to the voice target after the effects, then a true-peak-safe limiter (no auto level)
    master = (f"loudnorm=I={au['voice_lufs']}:TP={au['voice_true_peak']}:LRA=11,aresample=48000,"
              f"alimiter=limit={10 ** ((au['voice_true_peak'] - 0.5) / 20):.3f}:level=disabled")
    for s in tl.get("sfx", []):
        if not (t_off <= s["t"] < t_end): continue
        j = add_input(["-i", os.path.join(p, s["file"])])
        ms = int((s["t"] - t_off) * 1000)
        fc.append(f"[{j}:a]aresample=48000,aformat=channel_layouts=stereo,volume={s.get('gain_db', -8)}dB,adelay={ms}|{ms}[fx{len(fx)}]"); fx.append(f"[fx{len(fx)}]")
    m = tl.get("music")
    if m:
        j = add_input(["-stream_loop", "-1", "-i", os.path.join(p, m["file"])])
        fc.append(f"[{j}:a]aresample=48000,aformat=channel_layouts=stereo,volume={m.get('gain_db', au['music_db'])}dB[mus]")
        fc.append("[voice]asplit=2[voice][vkey]")
        fc.append(f"[mus][vkey]sidechaincompress=threshold=0.05:ratio=4:attack=20:release=300:makeup=1[musd]"); fx.append("[musd]")
    if fx:
        fc.append(f"[{alast}]{''.join(fx)}amix=inputs={1 + len(fx)}:normalize=0:duration=first,{master}[aout]")
    else:
        fc.append(f"[{alast}]{master}[aout]")
    os.makedirs(os.path.join(p, "renders"), exist_ok=True); os.makedirs(os.path.join(p, "exports"), exist_ok=True)
    if final:
        vn = 1
        while os.path.exists(os.path.join(p, "exports", f"{a.project}_v{vn}.mp4")): vn += 1
        out = os.path.join(p, "exports", f"{a.project}_v{vn}.mp4")
        venc = ["-c:v", ex.get("codec", "libx264"), "-preset", ex.get("preset", "slow"), "-crf", str(ex.get("crf", 18)), "-pix_fmt", "yuv420p"]
    else:
        tag = a.check or f"{t_off:.1f}-{t_end:.1f}"
        out = os.path.join(p, "renders", f"check_{tag}.mp4")
        venc = ["-c:v", "libx264", "-preset", "veryfast", "-crf", "26", "-pix_fmt", "yuv420p"]
    cmd = ["ffmpeg", "-v", "error", "-y"] + inputs + extra + ["-filter_complex", ";".join(fc), "-map", "[vout]", "-map", "[aout]"] + venc + \
          ["-c:a", "aac", "-b:a", ex.get("audio_bitrate", "192k"), "-movflags", "+faststart", "-t", f"{t_end - t_off:.3f}", out]
    t0 = time.time(); sh(cmd)
    print(f"{'FINAL' if final else 'check'} {out}  {t_end - t_off:.1f}s  {W}x{H}  {time.time() - t0:.0f}s")
    if final:
        o = sh(["ffmpeg", "-hide_banner", "-i", out, "-vn", "-af", "loudnorm=print_format=json", "-f", "null", "-"], capture=True)
        j = json.loads(o[o.rindex("{"):o.rindex("}") + 1]); print(f"measured: {j['input_i']} LUFS, true peak {j['input_tp']} dBTP")
        tl["stage"] = "final"; tl.setdefault("exports", []).append(os.path.relpath(out, p)); save_tl(a.project, tl, f"final render {os.path.basename(out)}")


# ---------------------------------------------------------------- cli
def main():
    ap = argparse.ArgumentParser(prog="edos", description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sp = ap.add_subparsers(dest="cmd", required=True)
    sp.add_parser("doctor").set_defaults(fn=cmd_doctor)
    x = sp.add_parser("refs"); x.add_argument("files", nargs="+"); x.add_argument("--model", default="small"); x.add_argument("--no-transcribe", action="store_true"); x.set_defaults(fn=cmd_refs)
    x = sp.add_parser("new"); x.add_argument("project"); x.set_defaults(fn=cmd_new)
    x = sp.add_parser("ingest"); x.add_argument("project"); x.add_argument("files", nargs="+"); x.set_defaults(fn=cmd_ingest)
    x = sp.add_parser("roughcut"); x.add_argument("project"); x.add_argument("--lang"); x.add_argument("--model"); x.set_defaults(fn=cmd_roughcut)
    x = sp.add_parser("level"); x.add_argument("project"); x.set_defaults(fn=cmd_level)
    x = sp.add_parser("studio"); x.add_argument("project"); x.add_argument("--port", type=int, default=8765); x.add_argument("--no-open", action="store_true"); x.set_defaults(fn=cmd_studio)
    x = sp.add_parser("notes"); x.add_argument("project"); x.add_argument("--all", action="store_true"); x.set_defaults(fn=cmd_notes)
    x = sp.add_parser("resolve"); x.add_argument("project"); x.add_argument("note"); x.add_argument("what"); x.set_defaults(fn=cmd_resolve)
    x = sp.add_parser("seg"); x.add_argument("project"); x.add_argument("id")
    x.add_argument("--in", dest="in_", type=float); x.add_argument("--out", type=float)
    x.add_argument("--trim-start", type=float, help="seconds to cut off the start (negative = extend)")
    x.add_argument("--trim-end", type=float, help="seconds to cut off the end (negative = extend)")
    x.add_argument("--drop", action="store_true"); x.add_argument("--restore", action="store_true")
    x.add_argument("--text"); x.add_argument("--caption", help="manual caption text for this segment ('' = no caption)")
    x.set_defaults(fn=cmd_seg)
    x = sp.add_parser("captions"); x.add_argument("project"); x.set_defaults(fn=cmd_captions)
    x = sp.add_parser("status"); x.add_argument("project"); x.set_defaults(fn=cmd_status)
    x = sp.add_parser("render"); x.add_argument("project"); x.add_argument("--check"); x.add_argument("--range"); x.add_argument("--final", action="store_true"); x.set_defaults(fn=cmd_render)
    a = ap.parse_args(); a.fn(a)
    if a.cmd in ("new", "ingest", "roughcut", "level", "seg", "resolve", "render") and getattr(a, "project", None):
        wip_autosave(f"edos {a.cmd} " + " ".join(sys.argv[3:])[:80])


if __name__ == "__main__":
    main()
