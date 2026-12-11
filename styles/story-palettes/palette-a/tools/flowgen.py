#!/usr/bin/env python3
"""Nano Banana generator (Flow model via Gemini API). usage: flowgen.py jobs.json [--workers 4] [--model gemini-3-pro-image]
jobs.json = [{"id","prompt","out_dir","n":2,"aspect":"9:16","ref": optional png path}]  key: ~/.secrets/gemini_key"""
import json, sys, os, base64, time, argparse, urllib.request, concurrent.futures as cf
ap = argparse.ArgumentParser(); ap.add_argument('jobs'); ap.add_argument('--workers', type=int, default=4)
ap.add_argument('--model', default='gemini-3-pro-image'); ap.add_argument('--size', default='2K'); a = ap.parse_args()
KEY = open(os.path.expanduser('~/.secrets/gemini_key')).read().strip()
URL = f'https://generativelanguage.googleapis.com/v1beta/models/{a.model}:generateContent'
def one(job, k):
    out = os.path.join(job['out_dir'], f"{job['id']}_opt{k+1}.png")
    if os.path.exists(out): return out, 'skip'
    parts = [{'text': job['prompt']}]
    if job.get('ref'): parts.insert(0, {'inline_data': {'mime_type': 'image/png', 'data': base64.b64encode(open(job['ref'], 'rb').read()).decode()}})
    body = {'contents': [{'parts': parts}], 'generationConfig': {'responseModalities': ['IMAGE'], 'imageConfig': {'aspectRatio': job.get('aspect', '9:16'), 'imageSize': a.size}}}
    for attempt in range(4):
        try:
            req = urllib.request.Request(URL, json.dumps(body).encode(), {'Content-Type': 'application/json', 'x-goog-api-key': KEY})
            d = json.load(urllib.request.urlopen(req, timeout=240))
            for p in d['candidates'][0]['content']['parts']:
                b = p.get('inline_data') or p.get('inlineData')
                if b: os.makedirs(job['out_dir'], exist_ok=True); open(out, 'wb').write(base64.b64decode(b['data'])); return out, 'ok'
            return out, 'noimage ' + json.dumps(d)[:300]
        except urllib.error.HTTPError as e:
            msg = e.read().decode()[:300]
            if e.code in (429, 500, 503): time.sleep(10 * (attempt + 1)); continue
            return out, f'HTTP {e.code} {msg}'
        except Exception as e: time.sleep(5); err = str(e)
    return out, 'failed ' + err if 'err' in dir() else 'failed'
jobs = json.load(open(a.jobs)); tasks = [(j, k) for j in jobs for k in range(j.get('n', 2))]
with cf.ThreadPoolExecutor(a.workers) as ex:
    for (j, k), (o, s) in zip(tasks, ex.map(lambda jk: one(*jk), tasks)): print(s, o, flush=True)
