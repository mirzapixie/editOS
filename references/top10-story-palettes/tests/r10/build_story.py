#!/usr/bin/env python3
"""Builds story.json + timeline.js for the r10 test ("Two Birds") from palette r10 timing rules.
Rules used (palette.json / PALETTE.md): narrator typed 10-17 c/s (we use 14), dialogue 21-34 c/s (we use 28),
title flip 7 f, header/moral flip 10 f (+14 % overshoot, settle +19 f), Shorts hold 1.8-2.7 s after last char,
one card per shot (title+setup share the opening plate as in the reference), 9:16 Shorts target 55-70 s."""
import json, os
FPS = 30
NARR_CPS, DIAL_CPS = 15.0, 28.0
HOLD = 1.8          # Shorts: palette says trim holds to ~1.8 s (ref avg 2.7); we use 2.0
LEAD = 0.3          # pause after cut before typing starts
# shot list: plate, beat, cards (role, text), events
SHOTS = [
 dict(plate="strata", beat="hook", cards=[("title","Two Birds")], fixed=4.0, ev=["title_flip","title_slide_out@3.67"]),
 dict(plate="strata", beat="setup", same_plate=True, cards=[("narrator","Two little birds lived side by side in the tall meadow grass.")]),
 dict(plate="strata_punch", beat="rising_action_path_A", cards=[("header","The first bird said,"),("dialogue","“Winter is coming! I want to fly! I want to fly every single day…”")], ev=["punch_in_A","B_slide_off_14f"]),
 dict(plate="warm", beat="rising_action_path_A", cards=[("dialogue","“I want to fly like the wild geese, to follow the sun far to the south…”"),("dialogue","\u201cEven if I fall, I want to feel the wind under my wings!\u201d")], ev=["A_hops_and_falls_loop","1f_clear_between_cards"]),
 dict(plate="warm", beat="turning_point_path_A_payoff", jump=True, cards=[("narrator","And so she flew…")], ev=["A_fade_12f","A_pop_flying_1f"]),
 dict(plate="strata", beat="conflict_path_B_fears", cards=[("header","On the other hand…"),("dialogue","The second bird said, “Hmmm… If I jump, I don't know where I will land.”")], ev=["plate_callback_start"]),
 dict(plate="storm", beat="conflict_path_B_fears", cards=[("dialogue","“If I fly today, the storm may catch me… what if the wind breaks my wings?”")], ev=["darken_27pct_1f@0.6","lightning_2f@1.0"]),
 dict(plate="soil", beat="conflict_path_B_fears", cards=[("dialogue","“And if I fall, the cat may find me.”"),("dialogue","“No, it is much better for me to wait until a perfect calm day.”")], ev=["ground_drop_4f_between_cards"]),
 dict(plate="strata_alone", beat="resolution_path_B_fate", cards=[("narrator","So she waited…")], ev=["plate_callback_start"]),
 dict(plate="forest", beat="resolution_path_B_fate", cards=[("narrator","Then, one day… the flock flew south without her.")], ev=["flock_leaves"]),
 dict(plate="card", beat="ending_moral", cards=[("moral_title","The Moral of the Story")], ev=["moral_flip_overshoot14"]),
 dict(plate="warm_fly", beat="ending_moral", cards=[("narrator","Those of us who practise will learn to fly…")], ev=["plate_callback_warm"]),
 dict(plate="forest_alone", beat="ending_moral", cards=[("narrator","Those of us who refuse to try will be left behind…")], ev=["plate_callback_fate"]),
]
def card_time(role, text):
    if role == "title": return 7/FPS, 0
    if role in ("header", "moral_title"): return 19/FPS, 0   # flip 10 f + settle
    cps = NARR_CPS if role == "narrator" else DIAL_CPS
    return len(text)/cps, len(text)/cps
t = 0.0; shots = []; cards = []
for i, s in enumerate(SHOTS):
    st = t; c_t = st + (0 if i == 0 else LEAD)
    for k, (role, text) in enumerate(s["cards"]):
        dur, typ = card_time(role, text)
        card = dict(shot=i, role=role, text=text, start_s=round(c_t, 3), type_s=round(typ, 3), cps=(round(len(text)/typ, 1) if typ else None))
        nxt = s["cards"][k+1][0] if k+1 < len(s["cards"]) else None
        if role == "header":            # header stays, dialogue types under it
            c_t += dur + 0.15; card["persist"] = True
        elif role == "title":
            c_t = st + s["fixed"]
        else:
            c_t += dur + (HOLD if nxt != "dialogue" or role != "dialogue" else HOLD)
        card["end_s"] = round(c_t, 3); cards.append(card)
    if role == "moral_title": c_t += 2.2           # flip card holds like a title
    end = max(c_t, st + s.get("fixed", 0))
    shots.append(dict(i=i, plate=s["plate"], beat=s["beat"], start_s=round(st, 3), end_s=round(end, 3),
                      events=s.get("ev", []), jump=s.get("jump", False), same_plate=s.get("same_plate", False)))
    t = end
for c in cards:   # header persists to shot end
    if c.get("persist"): c["end_s"] = shots[c["shot"]]["end_s"]
    if c["role"] == "moral_title": c["end_s"] = shots[c["shot"]]["end_s"]
DUR = round(t, 3)
beats = []
for s in shots:
    if beats and beats[-1]["beat"] == s["beat"]: beats[-1]["end_s"] = s["end_s"]
    else: beats.append(dict(beat=s["beat"], start_s=s["start_s"], end_s=s["end_s"]))
words = sum(len(c["text"].split()) for c in cards)
tp = next(s["start_s"] for s in shots if s["beat"].startswith("turning"))
# transitions: every cut except the hook->setup continuation (same plate, no cut) + the in-shot ground drop
cuts = [s["start_s"] for s in shots[1:] if not s["same_plate"]]
story = dict(topic="Two Birds: one practises flying daily despite falling; the other waits for a perfect calm day and is left behind when the flock migrates.",
    palette="r10 typed_flat_fable (9:16 adaptation)", duration_s=DUR, beats=beats,
    shots=[s["start_s"] for s in shots if not s["same_plate"]], shot_list=shots, cards=cards,
    turning_point_s=tp, hook_text_s=0.0, words=words, wpm_effective=round(words/DUR*60, 1),
    sentences_note="sentences split on . ! ? and ellipsis", transitions=len(cuts)+1,
    transitions_per_min=round((len(cuts)+1)/DUR*60, 2))
here = os.path.dirname(os.path.abspath(__file__))
json.dump(story, open(os.path.join(here, "story.json"), "w"), indent=1, ensure_ascii=False)
open(os.path.join(here, "timeline.js"), "w").write("window.STORY=" + json.dumps(story, ensure_ascii=False) + ";\n")
print("dur", DUR, "words", words, "wpm", story["wpm_effective"], "shots", len(story["shots"]), "trans/min", story["transitions_per_min"], "tp%", round(100*tp/DUR,1))
for b in beats: print(b["beat"], b["start_s"], b["end_s"], round(100*(b["end_s"]-b["start_s"])/DUR,1))
for s in shots: print(s["i"], s["plate"], s["start_s"], round(s["end_s"]-s["start_s"],2))
