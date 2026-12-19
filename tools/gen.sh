#!/bin/sh
# Turns glsl/<name>.glsl into src/gen/<name>.tsl.js. Usage: tools/gen.sh <name> ["fnA fnB" functions to leave out] ["import line"]
set -e
name=$1; drop=$2; imp=$3
node tools/glsl2tsl.mjs glsl/$name.glsl > /tmp/gen_$name.js
python3 tools/fixtsl.py /tmp/gen_$name.js /tmp/gen_$name.fixed.js
python3 - "$name" "$drop" "$imp" <<'PY'
import re, sys
name, drop, imp = sys.argv[1], sys.argv[2].split(), sys.argv[3]
s = open('/tmp/gen_%s.fixed.js' % name).read()
for fn in drop:
    s, n = re.subn(r'export const %s = /\*@__PURE__\*/ Fn\(.*?\n\}(?:, \{[^\n]*\})? \);\n' % re.escape(fn), '', s, flags=re.S)
    if n != 1: sys.exit('could not drop ' + fn)
s = s.replace('// Three.js Transpiler r187', '// Made from glsl/%s.glsl by tools/gen.sh (three.js transpiler r187). Change the GLSL, not this file.' % name)
def uni(m):
    kind = m.group(2); init = {'float': '0', 'vec2': 'new Vector2()', 'vec3': 'new Vector3()', 'vec4': 'new Vector4()', 'mat4': 'new Matrix4()'}[kind]
    return 'export const %s = uniform( %s );' % (m.group(1), init)
s, nu = re.subn(r"^const (\w+) = uniform\( '(\w+)' \);", uni, s, flags=re.M)
if nu: imp = (imp + "\n" if imp else '') + "import { Vector2, Vector3, Vector4, Matrix4 } from 'three/webgpu';"
if imp: s = s.replace("from 'three/tsl';", "from 'three/tsl';\n" + imp, 1)
open('src/gen/%s.tsl.js' % name, 'w').write(s)
PY
echo "src/gen/$name.tsl.js"
