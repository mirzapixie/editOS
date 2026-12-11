#!/usr/bin/env python3
"""Measure a rendered palette test video against its palette.json.
usage: python3 -I measure.py test.mp4 palette.json story.json out.json
story.json = {"topic","beats":[{"beat","start_s","end_s",...}],"shots":[start times s], "turning_point_s", "hook_text_s"}
Reports: duration, aspect, measured cuts (luma jumps) vs declared shots, avg shot length vs palette, beat shares vs palette,
mean luma + saturation per beat (colour arc: is the turn the darkest?), dominant colours vs palette hexes (deltaE-ish distance).
"""
import json,subprocess,sys,numpy as np
from PIL import Image
vid,pal,sto,out=sys.argv[1:5]; P=json.load(open(pal)); S=json.load(open(sto))
pr=subprocess.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height,r_frame_rate,nb_frames:format=duration','-of','json',vid]); pr=json.loads(pr)
w,h=pr['streams'][0]['width'],pr['streams'][0]['height']; dur=float(pr['format']['duration']); n,d=pr['streams'][0]['r_frame_rate'].split('/'); fps=float(n)/float(d)
raw=subprocess.check_output(['ffmpeg','-v','error','-i',vid,'-vf','scale=54:96','-f','rawvideo','-pix_fmt','rgb24','-']); F=np.frombuffer(raw,np.uint8).reshape(-1,96,54,3).astype(float)
g=F.mean(axis=3); dd=np.abs(np.diff(g,axis=0)).mean(axis=(1,2)); cuts=[(i+1)/fps for i,v in enumerate(dd) if v>18]
merged=[]
for c in cuts:
    if not merged or c-merged[-1]>0.25: merged.append(c)
shots=[0]+merged+[dur]; lens=np.diff(shots)
def hsv_sat(a):
    mx=a.max(-1); mn=a.min(-1); return np.where(mx>0,(mx-mn)/np.maximum(mx,1),0)
beats=[]
for b in S['beats']:
    a=int(b['start_s']*fps); z=max(a+1,int(b['end_s']*fps)); seg=F[a:z]
    beats.append(dict(beat=b['beat'],luma=round(float(seg.mean()),1),sat=round(float(hsv_sat(seg).mean()),3),share_pct=round(100*(b['end_s']-b['start_s'])/S['beats'][-1]['end_s'],1)))
pb={b['beat']:b for b in P['story_structure']}; T=P['story_structure'][-1]['end_s']
def hx(s): s=s.lstrip('#'); return np.array([int(s[i:i+2],16) for i in (0,2,4)],float)
import re
hexes={k:v for k,v in P['colors'].items() if isinstance(v,str) and re.fullmatch(r'#[0-9A-Fa-f]{6}',v.strip())}
allpix=F.reshape(-1,3)[::7]
cov={k:round(float((np.linalg.norm(allpix-hx(v),axis=1)<40).mean()*100),2) for k,v in hexes.items()}
turn=[b for b in beats if 'turn' in b['beat']]
res=dict(file=vid,size=[w,h],fps=fps,duration_s=round(dur,2),ideal_length_s=P['format']['ideal_length_s'],
  length_ok=bool(P['format']['ideal_length_s'][0]-0.5<=dur<=P["format"]["ideal_length_s"][1]+0.5),
  measured_cuts=len(merged),declared_shots=len(S.get('shots',[])),avg_shot_s=round(float(lens.mean()),2),palette_avg_shot_s=P['scene_rhythm']['avg_scene_s'],
  shot_len_ok=bool(abs(lens.mean()-P['scene_rhythm']['avg_scene_s'])<=0.25*P['scene_rhythm']['avg_scene_s']),
  min_shot_s=round(float(lens.min()),2),max_shot_s=round(float(lens.max()),2),beats=beats,
  palette_beat_share_pct={k:round(100*(v['end_s']-v['start_s'])/T,1) for k,v in pb.items()},
  turn_is_darkest=bool(turn and turn[0]['luma']<=min(b['luma'] for b in beats)+3),
  color_coverage_pct_within_40=cov,first_cut_s=round(merged[0],2) if merged else None,
  turning_point_pct=round(100*S.get('turning_point_s',0)/dur,1) if S.get('turning_point_s') else None)
json.dump(res,open(out,'w'),indent=1,default=lambda o: o.item() if hasattr(o,'item') else str(o)); print(json.dumps({k:res[k] for k in ('duration_s','length_ok','measured_cuts','avg_shot_s','palette_avg_shot_s','shot_len_ok','turn_is_darkest','first_cut_s','turning_point_pct')}))
