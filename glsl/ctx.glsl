float sH3(vec3 p){ return 0.0; }
float sN3(vec3 p){ return 0.0; }
// The neighbours' walls: brick coursing (or plain render on the pale ones), a window in every bay, felt on flat
// roofs. wallC is the colour the box was given; tW runs along the wall; bk is the brickwork texture there (red =
// tone of each brick, green = mortar, blue = weather stains). Gives three columns: the colour, the light of lit
// windows, and (how much window, how much brick, 0).
mat3 ctxWall(vec3 wallC, vec3 tW, vec3 vWp, float vUp, vec4 bk, float uDusk, float uLate){
  float along = dot(vWp, tW);
  float lumC = dot(wallC, vec3(0.2126, 0.7152, 0.0722));
  float brickness = (1.0 - smoothstep(0.28, 0.34, lumC)) * smoothstep(0.03, 0.07, wallC.r - wallC.b) * (1.0 - vUp);
  vec3 brickC = mix(wallC * (0.6 + 0.8 * bk.r), mix(wallC, vec3(0.5, 0.47, 0.42), 0.7), bk.g);
  vec3 plainC = wallC * (0.93 + 0.14 * bk.r) * (1.0 - 0.1 * bk.b);
  vec3 col = mix(plainC, brickC, brickness) * (0.9 + 0.16 * sN3(vWp * 0.3));
  // rain streaks below the roof line and soot near the ground
  col *= 1.0 - 0.16 * bk.b * sN3(vec3(along * 1.7, vWp.y * 0.12, 3.0)) * (1.0 - vUp);
  // windows: two to a bay in brick houses, one wide one in the pale blocks
  float bays = mix(1.0, 2.0, step(0.5, brickness));
  // blue-grey walls are curtain walling: glass from floor to ceiling with a thin spandrel at each floor
  float curtain = smoothstep(0.015, 0.04, wallC.b - wallC.r);
  float fy = fract(vWp.y / 3.1); float fu = fract(along / 3.4 * bays); float winHalf = mix(mix(0.37, 0.27, step(0.5, brickness)), 0.485, curtain);
  float win = smoothstep(mix(0.3, 0.1, curtain), mix(0.34, 0.13, curtain), fy) * (1.0 - smoothstep(mix(0.74, 0.93, curtain), mix(0.78, 0.96, curtain), fy)) * smoothstep(0.5 - winHalf, 0.5 - winHalf + 0.035, fu) * (1.0 - smoothstep(0.5 + winHalf - 0.035, 0.5 + winHalf, fu)) * (1.0 - vUp) * step(0.4, vWp.y);
  vec3 wid = vec3(floor(vWp.y / 3.1), floor(along / 3.4 * bays), dot(tW, vec3(1.0, 0.0, 2.0)));
  float wr = sH3(wid); float wr2 = sH3(wid + 5.3);
  vec3 glassC = mix(vec3(0.07, 0.09, 0.11), vec3(0.2, 0.24, 0.27), wr2);
  glassC = mix(glassC, vec3(0.5, 0.5, 0.48), step(mix(0.8, 0.93, curtain), wr));    // a blind down
  glassC = mix(glassC, glassC * vec3(0.8, 1.0, 1.25) + vec3(0.01, 0.025, 0.04), curtain);
  glassC *= mix(0.55, 1.0, smoothstep(0.74, 0.6, fy));                               // shade under the lintel
  col = mix(col, glassC, win * 0.9);
  // after dark some of the windows are lit, warm in the houses and whiter in the offices; fewer late at night
  float litW = step(1.0 - mix(mix(0.5, 0.34, curtain), 0.1, uLate), sH3(wid + 9.1)) * win * uDusk * (1.0 - 0.8 * step(mix(0.8, 0.93, curtain), wr) * 0.5);
  vec3 ctxGlow = mix(vec3(1.0, 0.7, 0.4), vec3(0.9, 0.86, 0.74), max(curtain, step(0.7, wr2))) * litW * (0.55 + 0.6 * wr2) * smoothstep(0.1, 0.5, fy);
  // a pale sill and lintel in the brick ones
  float sill = smoothstep(0.26, 0.275, fy) * (1.0 - smoothstep(0.3, 0.315, fy)) * smoothstep(0.5 - winHalf - 0.03, 0.5 - winHalf, fu) * (1.0 - smoothstep(0.5 + winHalf, 0.5 + winHalf + 0.03, fu));
  col = mix(col, vec3(0.62, 0.6, 0.55), sill * brickness * step(0.4, vWp.y) * 0.8);
  // flat roofs are grey felt, whatever the walls are
  col = mix(col, vec3(0.25, 0.26, 0.27) * (0.85 + 0.3 * sN3(vWp * 0.5)) * (0.9 + 0.2 * bk.r), vUp * step(6.0, vWp.y));
  return mat3(col, ctxGlow, vec3(win, brickness, 0.0));
}
