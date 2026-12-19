#!/usr/bin/env python3
"""Corrects what three's GLSL-to-TSL transpiler gets wrong, so the result behaves like the GLSL it came from.

  1. Every local declaration becomes a real variable (.toVar()), set where it is declared. Without that a value is
     worked out where it is first used, which is wrong when something it was made from has changed in between.
  3. smoothstep( a, b, x ) with constant a > b (a falling edge) is written as smoothstep( b, a, x ).oneMinus(): the
     same curve, but WGSL refuses the first form.
  2. A negative number followed by an operator ("- 1.0.add( x )") is written as float( - 1.0 ).add( x ).
Usage: fixtsl.py in.js out.js
"""
import re, sys

def split_top(s):
    out, depth, cur = [], 0, ''
    for ch in s:
        if ch in '([{': depth += 1
        elif ch in ')]}': depth -= 1
        if ch == ',' and depth == 0: out.append(cur); cur = ''
        else: cur += ch
    out.append(cur)
    return out

src = open(sys.argv[1]).read().split('\n')
res = []
for line in src:
    m = re.match(r'^(\t+)const (.*);$', line)
    if m and ' = ' in m.group(2) and '=>' not in m.group(2):
        parts = []
        for d in split_top(m.group(2)):
            name, expr = d.split(' = ', 1)
            expr = expr.strip()
            if not expr.endswith('.toVar()'): expr += '.toVar()'
            parts.append(name.strip() + ' = ' + expr)
        line = m.group(1) + 'const ' + ', '.join(parts) + ';'
    line = re.sub(r'- (\d+\.\d+(?:e-?\d+)?)\.(\w+)\(', r'float( - \1 ).\2(', line)
    res.append(line)
out = '\n'.join(res)

def flip_smoothsteps(t):
    num = r'(-? ?\d+(?:\.\d+)?(?:e-?\d+)?)'
    pat = re.compile(r'smoothstep\( ' + num + ', ' + num + ', ')
    pos, n = 0, 0
    while True:
        m = pat.search(t, pos)
        if not m: break
        a, b = float(m.group(1).replace(' ', '')), float(m.group(2).replace(' ', ''))
        if a > b:
            depth, i = 1, m.start() + len('smoothstep(')
            while depth:
                ch = t[i]
                if ch == '(': depth += 1
                elif ch == ')': depth -= 1
                i += 1
            t = t[:m.start()] + 'smoothstep( ' + m.group(2) + ', ' + m.group(1) + ', ' + t[m.end():i] + '.oneMinus()' + t[i:]
            n += 1
        pos = m.start() + 10
    return t, n
out, flipped = flip_smoothsteps(out)
bad = re.search(r'(^|[^A-Za-z0-9_.)\]])\d+\.\d+\.[a-zA-Z]', out, re.M)
if bad: sys.stderr.write('warning: a bare number is still used as a node near: ' + out[max(0, bad.start() - 60):bad.end() + 40].replace('\n', ' ') + '\n')
open(sys.argv[2], 'w').write(out)
