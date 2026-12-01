#!/usr/bin/env python3
"""Summarise a balance-harness results directory as Markdown.

    python3 playtest/balance/summarize.py playtest/balance/results/<tag> [--econ]

Win rates come with 95% Wilson intervals. Armies are reported as supply and as gold and wood
cost separately: the two resources are not worth the same when one of them is the bottleneck.
"""
import collections
import glob
import json
import math
import os
import statistics as st
import sys

d = sys.argv[1]
econ = '--econ' in sys.argv
meta = json.load(open(os.path.join(d, 'meta.json'))) if os.path.exists(os.path.join(d, 'meta.json')) else {}


def wilson(k, n, z=1.96):
    if n == 0:
        return (float('nan'), float('nan'))
    p = k / n
    den = 1 + z * z / n
    c = (p + z * z / (2 * n)) / den
    h = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / den
    return (100 * (c - h), 100 * (c + h))


def tally(gs, a, b):
    wa = sum(g['winner'] == a for g in gs)
    wb = sum(g['winner'] == b for g in gs)
    return wa, wb, len(gs) - wa - wb


def row(label, gs, a, b):
    wa, wb, t = tally(gs, a, b)
    n = len(gs)
    lo, hi = wilson(wa, wa + wb) if wa + wb else (float('nan'), float('nan'))
    share = f"{100 * wa / (wa + wb):.0f}% ({lo:.0f}-{hi:.0f})" if wa + wb else '-'
    mins = st.median(g['min'] for g in gs) if gs else float('nan')
    return f"| {label} | {n} | {wa} | {wb} | {t} | {share} | {mins:.1f} |"


def pl(g, fac):
    return g['players'][g['f'].index(fac)]


def at(curve, m):
    for r in curve:
        if r['m'] == m:
            return r
    return None


out = []
if meta:
    out.append(f"# Balance run `{meta.get('tag')}`\n")
    out.append(f"- Tested commit: `{meta.get('commit')}` ({meta.get('date')})")
    out.append(f"- AI: difficulty `{meta.get('difficulty')}` for both sides, styles `{meta.get('styles')}`, no income bonuses")
    out.append(f"- Maps `{meta.get('maps')}`, seeds `{meta.get('seeds')}`, seats: {meta.get('seats')}")
    out.append(f"- Timeout after {meta.get('maxMinutes')} minutes (counted as a draw)")
    if meta.get('patch') or meta.get('mappatch'):
        out.append(f"- **Experiment patches**: CONFIG `{meta.get('patch')}`, maps `{meta.get('mappatch')}`")
    out.append('')

files = sorted(glob.glob(os.path.join(d, '*.jsonl')))
overall = []
for fn in files:
    G = [json.loads(l) for l in open(fn) if l.startswith('{')]
    if not G:
        continue
    a, b = os.path.basename(fn)[:-6].split('-')
    overall.append(row(f"{a} vs {b}", G, a, b))
    out.append(f"## {a} vs {b}\n")
    out.append(f"Columns: games, {a} wins, {b} wins, timeouts, {a} share of decided games (95% interval), median minutes.\n")
    out.append(f"| split | n | {a} | {b} | timeouts | {a} share | median min |")
    out.append("|---|---|---|---|---|---|---|")
    out.append(row('all', G, a, b))
    for key, lab in (('map', 'map'), ('style', 'style')):
        for k in sorted({g[key] for g in G}):
            out.append(row(f"{lab} {k}", [g for g in G if g[key] == k], a, b))
    # Swapped starts: which faction sat in seat 0 (the south-west start).
    for s in (0, 1):
        out.append(row(f"{a} in seat {s}", [g for g in G if g['f'][s] == a], a, b))
    for lo, hi, lab in ((0, 14, '< 14 min'), (14, 20, '14-20 min'), (20, 999, '>= 20 min')):
        gs = [g for g in G if lo <= g['min'] < hi]
        if gs:
            out.append(row(lab, gs, a, b))
    out.append('')
    if econ:
        out.append(f"Economy and armies by map (means; army cost split into gold and wood).\n")
        out.append("| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |")
        out.append("|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|")
        for m in sorted({g['map'] for g in G}):
            for fac in (a, b):
                gs = [g for g in G if g['map'] == m]
                ps = [pl(g, fac) for g in gs]
                r6 = [at(p['curve'], 6) for p in ps]
                r10 = [at(p['curve'], 10) for p in ps]
                r6 = [r for r in r6 if r]
                r10 = [r for r in r10 if r]
                mean = lambda xs: st.mean(xs) if xs else float('nan')
                f10 = lambda k: mean([r[k] for r in r10])
                first = [p['keeps'][0] for p in ps if p['keeps']]
                ks = [k for p in ps for k in p['keeps']]
                fin = 100 * mean([k['done'] >= 0 for k in ks]) if ks else float('nan')
                lost = sum(k['done'] < 0 and k['died'] >= 0 for k in ks)
                out.append(
                    f"| {m} | {fac} | {mean([r['gold'] for r in r6]):.0f} | {f10('gold'):.0f} | {f10('wood'):.0f} | {f10('workers'):.1f} | {f10('goldWorkers'):.1f}/{f10('woodWorkers'):.1f} | {f10('minesWorked'):.1f} | {f10('bankGold'):.0f}/{f10('bankWood'):.0f} | {f10('supply'):.1f} | {f10('armyGold'):.0f}/{f10('armyWood'):.0f} | {mean([k['t0'] for k in first]):.1f} | {mean([k['dHome'] for k in first]):.0f} | {fin:.0f}% | {lost}/{len(ks)} |"
                )
        out.append('')

head = out[:out.index('') + 1] if meta else []
body = out[len(head):]
ov = ['## Overview\n', '| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |', '|---|---|---|---|---|---|---|', *overall, '']
print('\n'.join(head + ov + body))
