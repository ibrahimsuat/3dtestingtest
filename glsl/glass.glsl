
float sH3(vec3 p_in){ vec3 p = fract(p_in * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float sN3(vec3 p){ return 0.0; }
      float rb(vec2 p, vec2 c, vec2 h, float r){ vec2 q = abs(p - c) - h + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
      // What stands in a room, seen side on: p is in metres from the room's left corner on the floor. Gives colour and
      // cover, and the light of any lamp that is on.
      mat3 furnish(vec2 p, float W, float kind, vec3 rnd, float lampOn){
        vec3 glow = vec3(0.0); vec3 col = vec3(0.0); float a = 0.0;
        float x0 = 0.25 + rnd.x * max(W - 2.85, 0.1);
        if (kind < 0.28) {
          // a sofa with cushions and a floor lamp beside it
          vec3 fab = mix(mix(vec3(0.46, 0.44, 0.41), vec3(0.2, 0.26, 0.33), step(0.45, rnd.y)), vec3(0.5, 0.33, 0.24), step(0.8, rnd.y));
          float seat = rb(p, vec2(x0 + 1.05, 0.3), vec2(1.05, 0.2), 0.08), back = rb(p, vec2(x0 + 1.05, 0.6), vec2(0.98, 0.22), 0.1);
          if (min(seat, back) < 0.0) { a = 1.0; col = fab * (seat < 0.0 ? 1.0 : 0.8); }
          if (min(rb(p, vec2(x0 + 0.45, 0.62), vec2(0.2, 0.17), 0.07), rb(p, vec2(x0 + 1.6, 0.62), vec2(0.2, 0.17), 0.07)) < 0.0) { a = 1.0; col = mix(vec3(0.78, 0.72, 0.6), vec3(0.62, 0.42, 0.28), rnd.z); }
          float lx = x0 + 2.42;
          if (abs(p.x - lx) < 0.014 && p.y < 1.42) { a = 1.0; col = vec3(0.1); }
          if (rb(p, vec2(lx, 1.54), vec2(0.17, 0.13), 0.02) < 0.0) { a = 1.0; col = vec3(0.8, 0.74, 0.62); glow = vec3(1.0, 0.72, 0.42) * lampOn * 1.8; }
        } else if (kind < 0.52) {
          // a dining table with chairs, and a pendant lamp over it
          vec3 wood = mix(vec3(0.4, 0.28, 0.18), vec3(0.64, 0.53, 0.4), rnd.y);
          float cx = x0 + 1.25;
          if (rb(p, vec2(cx, 0.74), vec2(0.85, 0.028), 0.0) < 0.0 || (abs(abs(p.x - cx) - 0.74) < 0.03 && p.y < 0.74)) { a = 1.0; col = wood; }
          float sx = abs(p.x - cx);
          if (rb(vec2(sx, p.y), vec2(1.1, 0.7), vec2(0.025, 0.27), 0.0) < 0.0 || rb(vec2(sx, p.y), vec2(0.9, 0.45), vec2(0.21, 0.025), 0.0) < 0.0 || (abs(sx - 0.72) < 0.018 && p.y < 0.45) || (abs(sx - 1.1) < 0.018 && p.y < 0.45)) { a = 1.0; col = mix(vec3(0.16, 0.16, 0.17), wood * 0.8, step(0.5, rnd.z)); }
          if (abs(p.x - cx) < 0.007 && p.y > 1.8) { a = 1.0; col = vec3(0.08); }
          if (rb(p, vec2(cx, 1.72), vec2(0.2, 0.1), 0.09) < 0.0) { a = 1.0; col = mix(vec3(0.14), vec3(0.75, 0.6, 0.35), step(0.5, rnd.x)); glow = vec3(1.0, 0.74, 0.44) * lampOn * 1.5; }
        } else if (kind < 0.74) {
          // a bed: headboard, linen, pillows, and a lamp on the bedside table
          vec3 linen = mix(vec3(0.82, 0.8, 0.76), vec3(0.62, 0.68, 0.72), step(0.6, rnd.y));
          if (rb(p, vec2(x0 + 1.1, 0.18), vec2(1.02, 0.1), 0.02) < 0.0) { a = 1.0; col = vec3(0.3, 0.22, 0.16); }
          if (rb(p, vec2(x0 + 1.1, 0.4), vec2(1.0, 0.14), 0.06) < 0.0) { a = 1.0; col = p.x > x0 + 1.5 ? mix(vec3(0.45, 0.33, 0.3), vec3(0.3, 0.36, 0.42), rnd.z) : linen; }
          if (rb(p, vec2(x0 + 0.07, 0.62), vec2(0.06, 0.5), 0.03) < 0.0) { a = 1.0; col = mix(vec3(0.38, 0.36, 0.36), vec3(0.42, 0.3, 0.2), rnd.z); }
          if (rb(p, vec2(x0 + 0.42, 0.61), vec2(0.24, 0.09), 0.07) < 0.0) { a = 1.0; col = vec3(0.9, 0.89, 0.86); }
          if (rb(p, vec2(x0 + 2.45, 0.25), vec2(0.2, 0.25), 0.02) < 0.0) { a = 1.0; col = vec3(0.36, 0.26, 0.18); }
          if (rb(p, vec2(x0 + 2.45, 0.74), vec2(0.12, 0.1), 0.02) < 0.0 || (abs(p.x - x0 - 2.45) < 0.012 && p.y > 0.5 && p.y < 0.66)) { a = 1.0; col = vec3(0.82, 0.76, 0.64); glow = vec3(1.0, 0.72, 0.42) * lampOn * 1.6; }
        } else {
          // a big plant in a pot, and a sideboard with a screen on it
          if (rb(p, vec2(x0 + 0.35, 0.22), vec2(0.17, 0.22), 0.04) < 0.0) { a = 1.0; col = mix(vec3(0.6, 0.36, 0.25), vec3(0.8, 0.79, 0.76), step(0.5, rnd.y)); }
          if (abs(p.x - x0 - 0.35) < 0.02 && p.y > 0.4 && p.y < 1.0) { a = 1.0; col = vec3(0.2, 0.16, 0.1); }
          float leaf = length((p - vec2(x0 + 0.35, 1.2)) * vec2(1.0, 0.8)) - (0.34 + 0.16 * sN3(vec3(p * 7.0, rnd.x * 9.0)));
          if (leaf < 0.0) { a = 1.0; col = mix(vec3(0.1, 0.24, 0.1), vec3(0.24, 0.4, 0.16), sN3(vec3(p * 13.0, 2.0))); }
          if (rb(p, vec2(x0 + 1.8, 0.3), vec2(0.72, 0.28), 0.02) < 0.0) { a = 1.0; col = mix(vec3(0.44, 0.32, 0.22), vec3(0.8, 0.78, 0.74), step(0.6, rnd.z)); }
          if (rb(p, vec2(x0 + 1.8, 1.0), vec2(0.58, 0.33), 0.02) < 0.0) { a = 1.0; col = vec3(0.02, 0.025, 0.035); glow = vec3(0.25, 0.4, 0.6) * lampOn * 0.5 * (0.6 + 0.4 * sN3(vec3(p * 3.0, rnd.y * 7.0))); }
        }
        return mat3(col, vec3(a, 0.0, 0.0), glow);
      }

mat3 glassRoom(vec3 vGp, vec3 vGv, vec3 vGn, float uDusk, float uLate){
        vec3 gn = normalize(vGn);
        vec3 gt = abs(gn.x) > 0.5 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
        float face = abs(gn.x) > 0.5 ? (gn.x > 0.0 ? 1.0 : 2.0) : (gn.z > 0.0 ? 3.0 : 4.0);
        vec3 rd = normalize(vGv);
        vec3 d3 = vec3(dot(rd, gt), rd.y, max(-dot(rd, gn), 0.04));
        float W = 3.4; float D = 4.4;
        float u = dot(vGp, gt) + 40.0;
        float fy = (vGp.y - 4.60) / 3.15;
        float fl = floor(fy), ry = fract(fy) * 3.15, Hc = 2.72;
        if (vGp.y < 4.60) { fl = -1.0; ry = vGp.y; Hc = 4.10; }
        float cell = floor(u / W);
        vec3 rp = vec3(u - cell * W, min(ry, Hc - 0.02), 0.0), size = vec3(W, Hc, D);
        vec3 seed = vec3(cell, fl, face * 7.0);
        float r1 = sH3(seed), r2 = sH3(seed + 3.1), r3 = sH3(seed + 9.7);
        vec3 dd = d3 + vec3(1e-4);
        vec3 tt = (step(vec3(0.0), dd) * size - rp) / dd;
        float t = min(tt.x, min(tt.y, tt.z));
        vec3 hp = rp + dd * t;
        vec3 wall = mix(vec3(0.66, 0.62, 0.56), vec3(0.78, 0.77, 0.74), r1); vec3 rc = vec3(0.0);
        float roomLamp = 0.0;
        if (t == tt.z) {
          vec2 q = hp.xy / size.xy;
          rc = wall * 0.86;
          float door = step(0.6, q.x) * step(q.x, 0.84) * step(q.y, 0.78);
          rc = mix(rc, vec3(0.30, 0.22, 0.16), door * step(0.45, r2));
          if (r3 > 0.5 && r3 < 0.78) {
            // shelves of books
            float inS = step(0.07, q.x) * step(q.x, 0.5) * step(0.04, q.y) * step(q.y, 0.82);
            vec2 bk = vec2(floor(hp.x / 0.055), floor(hp.y / 0.34));
            vec3 book = mix(vec3(0.5, 0.2, 0.16), mix(vec3(0.82, 0.78, 0.68), vec3(0.16, 0.26, 0.36), sH3(vec3(bk, 5.0))), sH3(vec3(bk, 1.0))) * step(fract(hp.y / 0.34), 0.62 + 0.2 * sH3(vec3(bk, 9.0)));
            rc = mix(rc, mix(book + vec3(0.03), vec3(0.3, 0.22, 0.15), step(0.9, fract(hp.y / 0.34))), inS);
          } else {
            float pic = step(0.16, q.x) * step(q.x, 0.42) * step(0.42, q.y) * step(q.y, 0.7);
            vec3 art = mix(vec3(0.2, 0.3, 0.38), vec3(0.7, 0.5, 0.3), sN3(vec3(hp.xy * 4.0, r3 * 20.0))) * (0.5 + r3);
            float frame = step(0.175, q.x) * step(q.x, 0.405) * step(0.44, q.y) * step(q.y, 0.68);
            rc = mix(rc, mix(vec3(0.12), art, frame), pic * step(r2, 0.75));
          }
          // a kitchen run in some: worktop, cupboards above
          float kit = step(0.9, r1) * step(q.x, 0.56);
          rc = mix(rc, mix(vec3(0.82, 0.81, 0.78), vec3(0.24, 0.26, 0.28), r3), kit * (step(q.y, 0.33) + step(0.52, q.y) * step(q.y, 0.8)));
        } else if (t == tt.y) {
          if (dd.y > 0.0) {
            // ceiling, with downlights
            vec2 sp = fract(hp.xz / 1.13) - 0.5;
            float spot = step(length(sp), 0.07);
            rc = vec3(0.8); roomLamp = spot * 3.0;
          } else {
            rc = mix(vec3(0.4, 0.29, 0.2), vec3(0.5, 0.47, 0.42), step(0.5, r3)) * (0.92 + 0.08 * step(0.5, fract(hp.x / 0.28)));
            float rug = step(0.45, hp.x) * step(hp.x, W - 0.45) * step(0.7, hp.z) * step(hp.z, 3.1) * step(0.35, r1);
            vec3 rugC = mix(vec3(0.62, 0.57, 0.5), mix(vec3(0.45, 0.24, 0.2), vec3(0.24, 0.3, 0.38), step(0.5, r3)), step(0.5, r2)) * (0.9 + 0.1 * step(0.5, fract(hp.z / 0.22)));
            rc = mix(rc, rugC, rug);
          }
        } else rc = wall * 0.74;
        // furniture on two planes at different depths, so it slides against the walls as the view moves, and now and
        // then somebody standing in the room
        float hz = hp.z; vec3 lampGlow = vec3(0.0);
        float lamp = step(mix(mix(0.66, 0.24, uDusk), 0.82, uLate), r2);   // a third have the lamps on by day, most by dusk, few in the small hours
          float zf = 2.5 + r1;
          if (zf < hp.z) {
            vec3 pf = rp + dd * (zf / dd.z);
            mat3 fu = furnish(pf.xy, W, fract(r2 * 7.31), vec3(fract(r1 * 5.7), r3, r2), lamp);
            if (fu[1].x > 0.5) { rc = fu[0]; hz = zf; lampGlow = fu[2]; roomLamp = 0.0; }
          }
          if (r1 > 0.84 && 1.75 < hp.z) {
            vec3 pp = rp + dd * (1.75 / dd.z); float px = 0.6 + r2 * (W - 1.2);
            if (min(rb(pp.xy, vec2(px, 0.74), vec2(0.17, 0.74), 0.15), length(pp.xy - vec2(px, 1.61)) - 0.105) < 0.0) {
              rc = pp.y > 1.49 ? vec3(0.56, 0.42, 0.34) : pp.y < 0.82 ? vec3(0.1, 0.11, 0.15) : mix(vec3(0.16, 0.2, 0.28), vec3(0.6, 0.56, 0.5), r3);
              hz = 1.75; lampGlow = vec3(0.0); roomLamp = 0.0;
            }
          }
          float zf2 = 0.8 + r3 * 0.8;
          if (zf2 < hp.z) {
            vec3 pf2 = rp + dd * (zf2 / dd.z);
            mat3 fu2 = furnish(pf2.xy, W, fract(r3 * 9.17 + 0.37), vec3(fract(r2 * 3.3 + 0.5), r1, r3), lamp);
            if (fu2[1].x > 0.5) { rc = fu2[0]; hz = zf2; lampGlow = fu2[2]; roomLamp = 0.0; }
          }
        
        // daylight falls off into the room; a third of them have the lamps on
        float fall = mix(1.0, 0.26, smoothstep(0.0, D, hz));
        vec3 roomGlow = rc * fall * (0.15 + 0.07 * r1) * (1.0 - 0.75 * uDusk) + (rc * vec3(1.0, 0.74, 0.46) * lamp * 0.34 + lampGlow + vec3(1.0, 0.8, 0.55) * roomLamp * lamp) * (1.0 + 0.35 * uDusk);
        // seen through body-tinted glass
        roomGlow *= vec3(0.8, 0.95, 0.93);
        // curtains at the sides, or a blind right down
        float x01 = rp.x / W, cur = 0.0; vec3 cc = vec3(0.62, 0.61, 0.58);
        if (r3 < 0.26) cur = max(step(x01, 0.08 + r1 * 0.16), step(1.0 - 0.06 - r2 * 0.18, x01)) * 0.82;
        else if (r3 > 0.94) { cur = step(ry, 2.72) * step(0.3 + r1 * 1.4, ry) * 0.96; cc = vec3(0.6, 0.59, 0.57) * (0.9 + 0.1 * step(0.5, fract(ry * 9.0))); }
        cc *= 0.82 + 0.18 * sin(u * 34.0 + r1 * 6.0);
        vec3 diffuse = cc * cur * 0.7;
        roomGlow *= 1.0 - cur;

  return mat3(diffuse, roomGlow, vec3(0.0));
}
