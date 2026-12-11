# Script template — retro-collage (copy, rewrite the words, keep the {cue} tags on the matching words)

Rules: ~40 s at a calm documentary pace, 15 lines, each line keeps the role and roughly the word count (±2) of the
template line. A `{cue}` tag goes right before the word that should trigger that moment (no space). `{cue+0.2}`
shifts a hit by seconds. Lines starting with # are comments. Subject is always our twin ("he"), never a real person.

```
{s1}This editor has
{s2}<NUMBER first word> ... {s2_slam}<last part of number> {s2_write}<unit words> ... {s3}<noun>.
That's more {s3_slide}<noun> {s3_stack}than a whole <comparison> {s3_card}<place/thing> <verb>.
{s4}But he's not {s4_hero}<verb>ing it.
{s4_count1}For {s4_count2}nearly {s4_count3}<N> {s4_years}years, {s5}he's been {s5_word}<action>,
{s5_board}even as {s5_boardA}<metric> {s5_lens}went <up/down> {s5_num}<percent words> percent.
{s6}So {s6_grab}while everyone else is <crowd verb>, he's {s6_rest}<calm verb>.
{s6_why}Why? {s6_because}Because he's <done/seen> {s6_before}this before.
{s7}In {s7_year1}<year one> {s7_and}and {s7_year2}<year two>, he {s7_hero}<calm verb past>,
{s8}then {s8_word2}<payoff verb> {s8_word3}<big word> {s8_when}when the {s8_line2}<thing> {s8_hot}<exploded/crashed/flipped>.
{s8_now}And now, {s8_topic}<topic> is at {s8_digits}<first digit words> {s8_flip}<rest> {s8_percent}percent of <baseline>.
{s9}That's {s9_w2}very {s9_w3}high.
{s9_sit1}So he's {s9_sit2}sitting {s9_sit3}on <his stash>, {s9_wait}<calm verb>.
{s9_q}The real question is: {s9_hands}does the <risk> first, {s9_card}or does he {s9_card2}start {s9_card3}<action>?
{s10}Editors, {s10_line}edit it all on {s10_phone-0.18}{s10_logo}edit O S.
```

If N = 2 years, drop `{s4_count3}` (it is interpolated) and set `"s4_n": 2`.
Numbers: `s2_number` and `s8_num` are 3 digits (S2 shows the first digit + "00", then slams the last two;
S8 drops first-digit + "00" then flips to the real number).

## Worked example: "The hook collector" (the kit test, films/hooks/)
See `films/hooks/script.txt` + `films/hooks/idea.json`.
