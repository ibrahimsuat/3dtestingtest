



vec3 S(float r, float g, float b){ return pow(vec3(r, g, b) / 255.0, vec3(2.2)); }
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 h22(vec2 p){ vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
// value noise that wraps every per cells
float vn(vec2 x, vec2 per){ vec2 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); vec2 a = mod(i, per), b = mod(i + 1.0, per);
  return mix(mix(h21(a), h21(vec2(b.x, a.y)), f.x), mix(h21(vec2(a.x, b.y)), h21(b), f.x), f.y); }
float fbm(vec2 x, vec2 per){ float a = 0.5, s = 0.0; for (int k = 0; k < 5; k++) { s += a * vn(x, per); x = x * 2.0 + 13.0; per *= 2.0; a *= 0.5; } return s / 0.96875; }
// cells: distance to the nearest point, to the second nearest, and a random number for the nearest
vec3 worley(vec2 x, vec2 per){ vec2 i = floor(x), f = fract(x); float d1 = 8.0, d2 = 8.0, id = 0.0;
  for (int b = -1; b <= 1; b++) { for (int a = -1; a <= 1; a++) { vec2 g = vec2(float(a), float(b)); vec2 c = mod(i + g, per); vec2 r = g + h22(c) - f; float d = dot(r, r);
    if (d < d1) { d2 = d1; d1 = d; id = h21(c + 7.7); } else if (d < d2) { d2 = d; } } }
  return vec3(sqrt(d1), sqrt(d2), id); }
// a row cut into pieces of uneven length: which piece, and how far to its left and right ends (in pieces)
vec3 cut1(float x, float per, float seed, float amt){ float k = floor(x), f = x - k;
  float lo = (h21(vec2(mod(k, per), seed)) - 0.5) * amt, hi = 1.0 + (h21(vec2(mod(k + 1.0, per), seed)) - 0.5) * amt;
  if (f < lo) { hi = lo; lo = -1.0 + (h21(vec2(mod(k - 1.0, per), seed)) - 0.5) * amt; k -= 1.0; }
  else if (f > hi) { lo = hi; hi = 2.0 + (h21(vec2(mod(k + 2.0, per), seed)) - 0.5) * amt; k += 1.0; }
  return vec3(mod(k, per), f - lo, hi - f); }


vec4 grass(vec2 uv, float k){
  float b1 = fbm(uv * vec2(512.0, 96.0) * k, vec2(512.0, 96.0) * k);
  float b2 = fbm(uv * vec2(160.0, 48.0) * k + 9.0, vec2(160.0, 48.0) * k);
  vec3 w = worley(uv * 220.0 * k, vec2(220.0 * k));
  float v = 0.5 * b1 + 0.3 * b2 + 0.2 * (1.0 - smoothstep(0.0, 0.7, w.x));
  vec3 c = mix(S(42.0, 66.0, 34.0), S(98.0, 122.0, 68.0), smoothstep(0.22, 0.8, v));
  return vec4(c, v);
}
    mat3 surf_stone(vec2 uv){ vec3 col = vec3(0.0); float h = 0.0; float r = 0.0;
      vec2 p = uv * vec2(3.0, 4.0); float row = floor(p.y); p.x += 0.5 * mod(row, 2.0);
      vec2 id = vec2(mod(floor(p.x), 3.0), mod(row, 4.0)), f = fract(p);
      vec2 e = min(f, 1.0 - f) * vec2(1.4, 0.7875); float d = min(e.x, e.y);
      float joint = smoothstep(0.0025, 0.0065, d);
      float a = h21(id + 3.0), b = h21(id + 17.0); vec2 tl = h22(id + 29.0) - 0.5;
      vec2 own = vec2(id.x * 3.0 + id.y * 5.0, id.y * 7.0 + id.x);
      float grain = fbm(uv * vec2(256.0, 192.0) + own, vec2(256.0, 192.0));
      float cloud = fbm(uv * vec2(8.0, 6.0) + own, vec2(8.0, 6.0));
      float bed = fbm(uv * vec2(4.0, 96.0) + own, vec2(4.0, 96.0));
      vec3 w = worley(uv * vec2(128.0, 96.0) + own, vec2(128.0, 96.0));
      float fleck = smoothstep(0.2, 0.06, w.x) * step(0.7, w.z);
      float pit = smoothstep(0.1, 0.03, w.x) * step(w.z, 0.12);
      col = S(221.0, 210.0, 193.0) * (0.935 + 0.12 * a) * mix(vec3(0.99, 1.0, 1.02), vec3(1.035, 1.0, 0.95), b);
      col *= (0.95 + 0.1 * cloud) * (0.97 + 0.06 * bed) * (0.97 + 0.06 * grain);
      col = mix(col, col * vec3(0.88, 0.85, 0.8), fleck * 0.32);
      col *= 1.0 - 0.3 * pit;
      col *= 0.93 + 0.07 * smoothstep(0.0, 0.03, d);
      col = mix(S(128.0, 119.0, 107.0), col, joint);
      h = joint * 0.004 + grain * 0.0005 - pit * 0.0012 + joint * (dot(f - 0.5, tl) * 0.0025 + (a - 0.5) * 0.0012);
      r = mix(0.95, 0.66 + 0.12 * grain - 0.08 * fleck, joint);
      return mat3(col, vec3(h, r, 0.0), vec3(0.0));
    }
    mat3 surf_paving(vec2 uv){ vec3 col = vec3(0.0); float h = 0.0; float r = 0.0;
      float y = uv.y * 6.0, row = mod(floor(y), 6.0), fy = fract(y);
      vec3 c = cut1(uv.x * 3.0 + h21(vec2(row, 5.0)) * 3.0, 3.0, row + 11.0, 0.55);
      vec2 id = vec2(c.x, row);
      float d = min(min(c.y, c.z) * 0.8, min(fy, 1.0 - fy) * 0.4);
      float joint = smoothstep(0.002, 0.005, d);
      float a = h21(id + 1.3), b = h21(id + 8.1);
      vec2 own = id * vec2(3.0, 5.0);
      float grain = fbm(uv * 192.0 + own, vec2(192.0));
      float cloud = fbm(uv * 6.0 + own, vec2(6.0));
      float stain = smoothstep(0.55, 0.8, fbm(uv * 3.0 + 40.0, vec2(3.0)));
      vec3 w = worley(uv * 96.0, vec2(96.0));
      col = S(214.0, 205.0, 190.0) * (0.9 + 0.14 * a) * mix(vec3(1.0), vec3(1.03, 1.0, 0.95), b);
      col *= (0.92 + 0.16 * cloud) * (0.95 + 0.1 * grain);
      col *= 1.0 - 0.12 * stain;
      col = mix(col, col * 0.8, smoothstep(0.16, 0.05, w.x) * step(0.8, w.z) * 0.5);
      col *= 0.9 + 0.1 * smoothstep(0.0, 0.02, d);
      col = mix(S(120.0, 112.0, 100.0), col, joint);
      h = joint * 0.005 + grain * 0.0006 + joint * (a - 0.5) * 0.002;
      r = mix(0.95, 0.8 + 0.12 * grain, joint);
      return mat3(col, vec3(h, r, 0.0), vec3(0.0));
    }
    mat3 surf_setts(vec2 uv){ vec3 col = vec3(0.0); float h = 0.0; float r = 0.0;
      float y = uv.y * 24.0, row = mod(floor(y), 24.0), fy = fract(y);
      vec3 c = cut1(uv.x * 16.0 + 0.5 * mod(row, 2.0), 16.0, row + 3.0, 0.5);
      vec2 id = vec2(c.x, row);
      float d = min(min(c.y, c.z) * 0.2, min(fy, 1.0 - fy) * 0.1333);
      float joint = smoothstep(0.003, 0.008, d), top = smoothstep(0.004, 0.024, d);
      float a = h21(id + 2.0), b = h21(id + 19.0), pink = step(0.72, h21(id + 5.0));
      float grain = fbm(uv * 256.0, vec2(256.0));
      vec3 w = worley(uv * 400.0, vec2(400.0));
      col = mix(S(146.0, 140.0, 136.0), S(190.0, 180.0, 170.0), a) * (0.84 + 0.26 * b);
      col = mix(col, col * vec3(1.1, 0.95, 0.9), pink * 0.6);
      col *= 0.86 + 0.28 * grain;
      col = mix(col, col * mix(0.55, 1.3, step(0.5, w.z)), smoothstep(0.4, 0.1, w.x) * 0.45);
      col *= 0.8 + 0.2 * top;
      col = mix(S(84.0, 78.0, 70.0) * (0.75 + 0.5 * grain), col, joint);
      h = top * 0.012 + joint * 0.004 + grain * 0.0015 + (a - 0.5) * 0.004 * joint;
      r = mix(0.96, 0.6 + 0.28 * grain, joint);
      return mat3(col, vec3(h, r, 0.0), vec3(0.0));
    }
    mat3 surf_lawn(vec2 uv){ vec3 col = vec3(0.0); float h = 0.0; float r = 0.0;
      float t = fract(uv.x * 4.0), s = mod(floor(uv.x * 4.0), 2.0);
      s = mix(0.5, s, smoothstep(0.0, 0.04, t) * smoothstep(1.0, 0.96, t));
      vec4 g = grass(uv, 1.0);
      col = g.rgb * mix(0.86, 1.1, s) * (0.88 + 0.24 * fbm(uv * 5.0, vec2(5.0)));
      col = mix(col, S(150.0, 150.0, 90.0), smoothstep(0.72, 0.9, fbm(uv * 9.0 + 5.0, vec2(9.0))) * 0.22);
      h = g.a * 0.014;
      r = 0.92;
      return mat3(col, vec3(h, r, 0.0), vec3(0.0));
    }
    mat3 surf_yard(vec2 uv){ vec3 col = vec3(0.0); float h = 0.0; float r = 0.0;
      vec4 g = grass(uv, 0.5);
      float patchy = fbm(uv * 6.0, vec2(6.0)), bare = smoothstep(0.66, 0.84, fbm(uv * 4.0 + 20.0, vec2(4.0)));
      col = g.rgb * vec3(0.92, 0.9, 0.86) * (0.72 + 0.5 * patchy);
      col = mix(col, S(112.0, 100.0, 74.0) * (0.8 + 0.4 * g.a), bare * 0.7);
      h = g.a * 0.02 * (1.0 - bare * 0.7);
      r = 0.95;
      return mat3(col, vec3(h, r, 0.0), vec3(0.0));
    }
    mat3 surf_asphalt(vec2 uv){ vec3 col = vec3(0.0); float h = 0.0; float r = 0.0;
      vec3 w = worley(uv * 200.0, vec2(200.0));
      float agg = smoothstep(0.5, 0.15, w.x);
      float grain = fbm(uv * 256.0, vec2(256.0));
      float patchy = fbm(uv * 4.0, vec2(4.0)), p2 = fbm(uv * 10.0 + 3.0, vec2(10.0));
      vec3 base = S(64.0, 66.0, 71.0);
      col = base * (0.82 + 0.3 * grain) * (0.86 + 0.28 * patchy);
      col = mix(col, col * mix(1.55, 0.7, w.z), agg * 0.5);
      vec3 w2 = worley(uv * 3.0 + 0.5 * fbm(uv * 8.0, vec2(8.0)), vec2(3.0));
      float crack = smoothstep(0.03, 0.0, w2.y - w2.x) * step(0.45, p2);
      col = mix(col, base * 0.42, crack * 0.8);
      h = agg * 0.002 + grain * 0.0012 - crack * 0.004;
      r = clamp(0.9 + 0.08 * grain - 0.25 * crack - 0.12 * smoothstep(0.6, 0.8, p2), 0.5, 1.0);
      return mat3(col, vec3(h, r, 0.0), vec3(0.0));
    }
    mat3 surf_flags(vec2 uv){ vec3 col = vec3(0.0); float h = 0.0; float r = 0.0;
      float y = uv.y * 8.0, row = mod(floor(y), 8.0), fy = fract(y);
      float x = uv.x * 8.0 + 0.5 * mod(row, 2.0), fx = fract(x); vec2 id = vec2(mod(floor(x), 8.0), row);
      float d = min(min(fx, 1.0 - fx), min(fy, 1.0 - fy)) * 0.6;
      float joint = smoothstep(0.003, 0.007, d);
      float a = h21(id + 6.0), grain = fbm(uv * 256.0, vec2(256.0));
      vec3 w = worley(uv * 300.0, vec2(300.0));
      float stain = smoothstep(0.5, 0.85, fbm(uv * 5.0 + 11.0, vec2(5.0)));
      col = S(163.0, 159.0, 150.0) * (0.9 + 0.16 * a) * (0.9 + 0.2 * grain) * (1.0 - 0.14 * stain);
      col = mix(col, col * mix(0.7, 1.25, step(0.5, w.z)), smoothstep(0.35, 0.1, w.x) * 0.3);
      col = mix(S(92.0, 90.0, 84.0), col, joint);
      h = joint * 0.004 + grain * 0.0008 + (a - 0.5) * 0.003 * joint;
      r = mix(0.96, 0.86 + 0.1 * grain, joint);
      return mat3(col, vec3(h, r, 0.0), vec3(0.0));
    }
    mat3 surf_pavers(vec2 uv){ vec3 col = vec3(0.0); float h = 0.0; float r = 0.0;
      float y = uv.y * 16.0, row = mod(floor(y), 16.0), fy = fract(y);
      float x = uv.x * 8.0 + 0.5 * mod(row, 2.0), fx = fract(x); vec2 id = vec2(mod(floor(x), 8.0), row);
      float d = min(min(fx, 1.0 - fx) * 0.2, min(fy, 1.0 - fy) * 0.1);
      float joint = smoothstep(0.002, 0.005, d), top = smoothstep(0.002, 0.012, d);
      float a = h21(id + 4.0), b = h21(id + 21.0), grain = fbm(uv * 192.0, vec2(192.0));
      col = S(176.0, 112.0, 84.0) * (0.76 + 0.36 * a);
      col = mix(col, S(124.0, 82.0, 72.0), step(0.8, b) * 0.6);
      col *= 0.88 + 0.24 * grain;
      col = mix(S(150.0, 130.0, 104.0) * (0.8 + 0.3 * grain), col, joint);
      h = top * 0.004 + joint * 0.003 + grain * 0.0008;
      r = mix(0.97, 0.82 + 0.12 * grain, joint);
      return mat3(col, vec3(h, r, 0.0), vec3(0.0));
    }
    mat3 surf_gravel(vec2 uv){ vec3 col = vec3(0.0); float h = 0.0; float r = 0.0;
      vec3 w = worley(uv * 110.0, vec2(110.0)), w2 = worley(uv * 300.0 + 5.0, vec2(300.0));
      float peb = smoothstep(0.02, 0.22, w.y - w.x);
      vec3 tint = mix(S(172.0, 164.0, 150.0), S(222.0, 214.0, 198.0), w.z);
      tint = mix(tint, S(120.0, 116.0, 112.0), step(0.82, fract(w.z * 91.7)));
      vec3 grit = mix(S(134.0, 127.0, 114.0), S(180.0, 171.0, 156.0), w2.z) * (0.7 + 0.4 * (1.0 - w2.x));
      col = mix(grit * 0.8, tint * (0.86 + 0.22 * (1.0 - w.x)), peb);
      h = peb * 0.012 * (1.0 - w.x * w.x) + (1.0 - w2.x) * 0.002;
      r = 0.8 + 0.15 * w.z;
      return mat3(col, vec3(h, r, 0.0), vec3(0.0));
    }
    mat3 surf_soil(vec2 uv){ vec3 col = vec3(0.0); float h = 0.0; float r = 0.0;
      vec3 w = worley(uv * 60.0, vec2(60.0)), w2 = worley(uv * 150.0 + 3.0, vec2(150.0));
      float n = fbm(uv * 8.0, vec2(8.0));
      vec3 leafc = mix(S(46.0, 66.0, 32.0), S(100.0, 126.0, 60.0), w.z);
      vec3 mulch = mix(S(66.0, 52.0, 38.0), S(104.0, 86.0, 60.0), w2.z);
      float cover = smoothstep(0.38, 0.58, n + (w.z - 0.5) * 0.3);
      col = mix(mulch * (0.65 + 0.5 * (1.0 - w2.x)), leafc * (0.55 + 0.65 * (1.0 - w.x)), cover);
      h = mix((1.0 - w2.x) * 0.01, (1.0 - w.x) * 0.03, cover);
      r = 0.95;
      return mat3(col, vec3(h, r, 0.0), vec3(0.0));
    }
    mat3 surf_timber(vec2 uv){ vec3 col = vec3(0.0); float h = 0.0; float r = 0.0;
      float y = uv.y * 8.0, bi = mod(floor(y), 8.0), fy = fract(y);
      float a = h21(vec2(bi, 3.0)), b = h21(vec2(bi, 9.0));
      float warp = fbm(vec2(uv.x * 3.0 + bi * 5.0, uv.y * 16.0), vec2(3.0, 16.0));
      float rings = fbm(vec2(uv.x * 4.0 + bi * 3.0, uv.y * 192.0 + warp * 8.0), vec2(4.0, 192.0));
      float fine = fbm(vec2(uv.x * 16.0 + bi * 7.0, uv.y * 512.0), vec2(16.0, 512.0));
      col = S(164.0, 116.0, 76.0) * (0.8 + 0.32 * a) * mix(vec3(1.0), vec3(1.05, 0.98, 0.9), b);
      col *= (0.78 + 0.44 * rings) * (0.92 + 0.16 * fine);
      float gap = smoothstep(0.0, 0.035, min(fy, 1.0 - fy));
      col = mix(vec3(0.02, 0.014, 0.01), col, gap);
      h = gap * 0.01 + rings * 0.0006 + fine * 0.0004 + smoothstep(0.0, 0.12, min(fy, 1.0 - fy)) * 0.0015;
      r = mix(0.9, 0.6 + 0.22 * fine, gap);
      return mat3(col, vec3(h, r, 0.0), vec3(0.0));
    }
    mat3 surf_oak(vec2 uv){ vec3 col = vec3(0.0); float h = 0.0; float r = 0.0;
      float y = uv.y * 12.0, row = mod(floor(y), 12.0), fy = fract(y);
      vec3 c = cut1(uv.x * 2.0 + h21(vec2(row, 1.0)) * 2.0, 2.0, row + 5.0, 0.6); vec2 id = vec2(c.x, row);
      float a = h21(id + 2.0), b = h21(id + 13.0);
      float warp = fbm(vec2(uv.x * 4.0 + id.x * 3.0 + id.y * 5.0, uv.y * 24.0), vec2(4.0, 24.0));
      float rings = fbm(vec2(uv.x * 3.0 + id.y * 7.0 + id.x * 11.0, uv.y * 288.0 + warp * 9.0), vec2(3.0, 288.0));
      float fine = fbm(vec2(uv.x * 24.0 + id.y * 3.0, uv.y * 768.0), vec2(24.0, 768.0));
      col = S(206.0, 184.0, 152.0) * (0.86 + 0.22 * a) * mix(vec3(1.0), vec3(1.04, 0.99, 0.92), b);
      col *= (0.84 + 0.3 * rings) * (0.94 + 0.12 * fine);
      float d = min(min(c.y, c.z) * 1.2, min(fy, 1.0 - fy) * 0.2);
      float edge = smoothstep(0.0006, 0.002, d);
      col = mix(S(92.0, 68.0, 44.0), col, 0.55 + 0.45 * edge);
      h = edge * 0.0012 + rings * 0.00015;
      r = mix(0.7, 0.42 + 0.16 * fine + 0.1 * rings, edge);
      return mat3(col, vec3(h, r, 0.0), vec3(0.0));
    }
    mat3 surf_brickwork(vec2 uv){ vec3 col = vec3(0.0); float h = 0.0; float r = 0.0;
      float y = uv.y * 36.0, row = mod(floor(y), 36.0), fy = fract(y);
      float x = uv.x * 12.0 + 0.5 * mod(row, 2.0), fx = fract(x); vec2 id = vec2(mod(floor(x), 12.0), row);
      float d = min(min(fx, 1.0 - fx) * 0.225, min(fy, 1.0 - fy) * 0.075);
      float brick = smoothstep(0.004, 0.007, d);
      float a = h21(id + 2.0), b = h21(id + 31.0);
      float grain = fbm(uv * 256.0, vec2(256.0)), cloud = fbm(uv * 5.0, vec2(5.0));
      float tone = 0.5 + (a - 0.5) * 0.6 + (grain - 0.5) * 0.25 + (cloud - 0.5) * 0.3 - step(0.9, b) * 0.24;
      col = vec3(clamp(tone, 0.0, 1.0), 1.0 - brick, smoothstep(0.5, 0.8, fbm(uv * 3.0 + 7.0, vec2(3.0))));
      h = brick * 0.004 + grain * 0.0008 * brick + (a - 0.5) * 0.001 * brick;
      r = mix(0.97, 0.88, brick);
      return mat3(col, vec3(h, r, 0.0), vec3(0.0));
    }
    mat3 surf_rooftile(vec2 uv){ vec3 col = vec3(0.0); float h = 0.0; float r = 0.0;
      float y = uv.y * 8.0, row = mod(floor(y), 8.0), fy = fract(y);
      float x = uv.x * 12.0 + 0.5 * mod(row, 2.0), fx = fract(x); vec2 id = vec2(mod(floor(x), 12.0), row);
      float a = h21(id + 4.0);
      float gap = 1.0 - smoothstep(0.0, 0.05, min(fx, 1.0 - fx));
      float line = smoothstep(0.88, 1.0, fy);
      float grain = fbm(uv * 128.0, vec2(128.0)), cloud = fbm(uv * 4.0, vec2(4.0));
      float tone = 0.5 + (a - 0.5) * 0.55 + (grain - 0.5) * 0.2 + (cloud - 0.5) * 0.3;
      col = vec3(clamp(tone, 0.0, 1.0), max(gap * 0.7, line), smoothstep(0.58, 0.85, fbm(uv * 6.0 + 3.0, vec2(6.0))));
      h = (1.0 - fy) * 0.016 - gap * 0.004 + grain * 0.001 + (a - 0.5) * 0.002;
      r = 0.84 + 0.12 * grain;
      return mat3(col, vec3(h, r, 0.0), vec3(0.0));
    }