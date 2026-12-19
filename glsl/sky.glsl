
float airPhase(float c){ return 0.12 + 0.064 / pow(1.36 - 1.2 * c, 1.5); }
vec3 airCol(float c, vec3 amb, vec3 sunC){ return amb + sunC * airPhase(c); }
float h2(vec2 p_in){ vec2 p = fract(p_in * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n2(vec2 p){ vec2 i = floor(p); vec2 f0 = fract(p); vec2 f = f0 * f0 * (3.0 - 2.0 * f0); return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), f.x), mix(h2(i + vec2(0.0, 1.0)), h2(i + vec2(1.0, 1.0)), f.x), f.y); }
float fbm6(vec2 p_in){ vec2 p = p_in; float a = 0.5; float s = 0.0; for (int i = 0; i < 6; i++) { s += a * n2(p); p = p * 2.03 + vec2(17.1, 3.7); a *= 0.5; } return s; }
// ph is the photographed sky in this direction (rgb) and how much of it to use (a): see makeSky in src/site.js
vec3 skyCol(vec3 d, vec3 sun, float soft, vec3 amb, vec3 sunC, vec2 wx, vec2 tod, vec4 nt, vec4 ph){
        vec3 n = normalize(d), sn = normalize(sun);
        float h = max(n.y, 0.0), s = dot(n, sn), sp = max(s, 0.0);
        float day = tod.x, gold = tod.y * (1.0 - wx.x);
        vec3 sunTint = mix(vec3(1.0, 0.97, 0.91), vec3(1.0, 0.66, 0.38), gold);
        // a clear day: deep blue overhead, paler towards the horizon, whiter round the sun
        vec3 c = mix(vec3(0.42, 0.6, 0.92), vec3(0.08, 0.22, 0.62), smoothstep(0.0, 0.75, h));
        // The photographed sky takes the place of the painted blue and of the painted clouds: it is turned so that
        // its sun stands where ours does, and everything below (the gold hour, night, overcast, the air at the
        // horizon) is laid over it as it is over the painted sky. white: how much this spot of it is cloud, not blue.
        // (clear blue has red at a fifth of its blue or less; even the blue-grey bases of the clouds have more)
        float white = ph.a * smoothstep(0.22, 0.45, ph.r / max(ph.b, 0.001));
        // after dark the photographed clouds only catch what little the moon and the town give them
        c = mix(c, ph.rgb * (0.3 + 0.7 * smoothstep(0.1, 0.6, day)), ph.a);
        // towards sunrise and sunset the high sky deepens and the low sky turns gold and rose, most on the sun's side
        c = mix(c, c * vec3(0.5, 0.6, 0.92), gold * smoothstep(0.1, 0.8, h));
        c = mix(c, mix(vec3(0.9, 0.56, 0.46), vec3(1.0, 0.76, 0.48), sp) * (0.55 + 0.75 * sp), gold * exp(-h * 3.6) * (0.35 + 0.65 * sp * sp));
        c = mix(c, vec3(0.75, 0.84, 1.0), pow(sp, 6.0) * 0.35 * (1.0 - gold));
        c += sunTint * (pow(sp, 32.0) * 0.3 + pow(sp, 600.0) * 2.0) * (1.0 + gold);
        c = c * day + vec3(0.004, 0.007, 0.016);
        // after dark the clouds are only just there: a faint warm grey from the lights of the town under them
        c += vec3(0.012, 0.0095, 0.0085) * white * nt.w * (1.0 - 0.6 * h);
        // night: stars, each a pixel or two across, and the moon with the glow the air gives it
        if (nt.w > 0.0) {
          vec3 sq = n * 190.0, si = floor(sq);
          vec3 so = vec3(h2(si.xy + si.z * 1.31 + 1.3), h2(si.yz + si.x * 2.17 + 4.1), h2(si.zx + si.y * 0.73 + 7.7)) - 0.5;
          float sb = smoothstep(0.975, 1.0, h2(si.xy * 1.7 + si.z * 3.3));
          float star = smoothstep(0.3, 0.06, length(fract(sq) - 0.5 - so * 0.4)) * sb;
          c += vec3(0.8, 0.88, 1.0) * star * (0.35 + 1.4 * sb) * nt.w * (1.0 - soft) * smoothstep(0.0, 0.22, n.y) * (1.0 - white);
          float md = dot(n, normalize(nt.xyz)), mp = max(md, 0.0);
          c += vec3(0.42, 0.52, 0.78) * (pow(mp, 30.0) * 0.012 + pow(mp, 420.0) * 0.07) * nt.w;
          c += vec3(0.95, 0.97, 1.0) * smoothstep(0.99975, 0.99985, md) * (2.4 * nt.w * (1.0 - soft)) * smoothstep(-0.01, 0.03, n.y);
        }
        // fair-weather cloud: scattered white heaps with grey-blue bases and clear sky between them
        vec2 uv = n.xz / (h + 0.12) * vec2(0.62, 0.7) + vec2(3.1, 1.7);
        float f = fbm6(uv), f2 = fbm6(uv * 2.9 + 9.0);
        float cover = smoothstep(0.54, 0.7, f * 0.78 + f2 * 0.22) * smoothstep(0.02, 0.14, n.y) * (1.0 - ph.a);
        vec2 toSun = normalize(sn.xz + 1e-4) * 0.1;
        float lit = clamp((f - fbm6(uv + toSun)) * 5.0 + 0.6, 0.0, 1.0);
        vec3 cloud = mix(vec3(0.5, 0.56, 0.68), vec3(1.34, 1.34, 1.34) * mix(vec3(1.0), vec3(1.08, 0.8, 0.64), gold), lit);
        // seen against the sun a cloud is darker in the body, with a bright silver edge
        cloud = mix(cloud, mix(vec3(2.4, 2.3, 2.1) * sunTint, vec3(0.6, 0.64, 0.74), smoothstep(0.1, 0.7, cover)), smoothstep(0.55, 0.97, sp));
        c = mix(c, cloud * day, cover * 0.95);
        // overcast: one grey deck from edge to edge, with slow folds in it, a little brighter overhead and where the sun is
        if (wx.x > 0.0) {
          float f3 = fbm6(uv * 0.42 + 4.0), f4 = fbm6(uv * 1.7 + 11.0);
          vec3 deck = mix(vec3(0.6, 0.64, 0.7), vec3(1.2, 1.22, 1.25), smoothstep(0.3, 0.75, f3 * 0.7 + f4 * 0.3)) * (0.72 + 0.4 * h);
          deck += vec3(0.4, 0.38, 0.34) * pow(sp, 6.0);
          deck *= (1.0 - 0.5 * wx.y) * day;
          c = mix(c, deck, wx.x * smoothstep(-0.02, 0.06, n.y));
        }
        // the sky sinks into the air towards the horizon, and the ground side of the dome is air too
        vec3 air = airCol(s, amb, sunC);
        c = mix(c, air, exp(-h * 9.0));
        if (n.y < 0.0) c = mix(air, air * vec3(0.62, 0.6, 0.56), smoothstep(0.0, -0.35, n.y));
        // the sun's own disc: only in the picture, the light it gives comes from the sun lamp
        c += sunTint * (smoothstep(0.99962, 0.9998, s) * 60.0 + pow(sp, 3000.0) * 5.0 + pow(sp, 260.0) * 0.5) * (1.0 - soft) * (1.0 - wx.x) * smoothstep(-0.01, 0.03, n.y);
        // for lighting: a little less blue, so shade is cool without going ink blue
        c = mix(c, vec3(dot(c, vec3(0.3, 0.5, 0.2))), soft * 0.06);
        return c;
}
