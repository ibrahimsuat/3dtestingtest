uniform float uGlow;
uniform float uExposure;
uniform float uSaturation;
uniform float uContrast;
uniform float uNeutral;
uniform float uAgx;
uniform float uSplit;
uniform float uCine;
uniform float uVibrance;
uniform vec3 uLift;
uniform vec3 uTint;
vec3 tmNeutral(vec3 c){ return c; }
vec3 tmACES(vec3 c){ return c; }
vec3 tmAgX(vec3 c){ return c; }
float rand(vec2 p){ float dt = dot(p, vec2(12.9898, 78.233)); float sn = mod(dt, 3.141592653589793); return fract(sin(sn) * 43758.5453); }
// One sub-sample of the picture, from scene light to the graded colour shown: c is the scene's light there, gl the
// glow round bright things.
vec3 grade(vec3 c_in, vec3 gl){
  vec3 c = c_in;
  c += gl * uGlow * vec3(1.05, 1.0, 0.93);        // the glow round bright things runs a little warm, as it does on film
  c += gl * uGlow * uCine * vec3(0.3, 0.08, 0.03);  // and on film the brightest lights bleed red into what is next to them
  c *= uExposure;
  if (uNeutral > 0.5) {
    c = tmNeutral(c);
  } else {
    // two film curves: ACES for the warm, punchy highlights, AgX for a longer toe and truer colour in the shade
    c = mix(tmACES(c), tmAgX(c), uAgx);
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = mix(vec3(l), c, uSaturation) * uTint;
    // uContrast as an S curve in display space: it pivots on mid grey and keeps 0 and 1 where they are, so the
    // shade gets deeper without ever being cut to flat black
    vec3 v = pow(max(c, vec3(0.0)), vec3(1.0 / 2.2));
    v = mix(v, v * v * (3.0 - 2.0 * v), clamp((uContrast - 1.0) * 2.0, 0.0, 1.0));
    c = pow(v, vec3(2.2));
    // The cinema grade, as curves on each colour. Red gets a steeper curve and blue a flatter one, so the shade
    // drifts to teal and the lights to amber while mid grey stays grey; then a film toe and shoulder: blacks sit a
    // touch above zero and the lights roll off instead of cutting; and the strongest lights and deepest shade
    // lose a little colour, as they do on print stock.
    if (uCine > 0.0) {
      vec3 g = pow(max(c, vec3(0.0)), vec3(1.0 / 2.2));
      vec3 bend = (g - 0.5) * 4.0 * g * (1.0 - g);
      g += bend * vec3(0.045, 0.006, -0.03) * uCine;
      g = mix(g, 0.016 + 0.988 * g - 0.03 * g * g * g, uCine);
      float gl2 = dot(g, vec3(0.2126, 0.7152, 0.0722));
      g = mix(vec3(gl2), g, 1.0 + uCine * (0.1 - 0.2 * smoothstep(0.78, 1.0, gl2) - 0.14 * (1.0 - smoothstep(0.0, 0.12, gl2))));
      c = pow(clamp(g, vec3(0.0), vec3(1.0)), vec3(2.2));
    }
    // Vibrance: colour is pushed away from grey most where it is weak, and hardly at all where it is already
    // strong, so stone, lawns, sky and water come up without brick, flowers or car paint turning garish.
    if (uVibrance > 0.0) {
      vec3 g3 = pow(max(c, vec3(0.0)), vec3(1.0 / 2.2));
      float mx = max(g3.r, max(g3.g, g3.b)); float mn = min(g3.r, min(g3.g, g3.b));
      float gl3 = dot(g3, vec3(0.2126, 0.7152, 0.0722));
      // (what is all but grey, like stone and paving in shade, is left nearly alone, or it would turn pink)
      float weak = (1.0 - smoothstep(0.05, 0.62, mx - mn)) * (0.35 + 0.65 * smoothstep(0.04, 0.2, mx - mn));
      g3 = mix(vec3(gl3), g3, 1.0 + uVibrance * (0.25 + 0.75 * weak));
      c = pow(clamp(g3, vec3(0.0), vec3(1.0)), vec3(2.2));
    }
    // the shade leans to blue and the lights to gold
    c *= mix(vec3(1.0), mix(vec3(0.9, 1.0, 1.13), vec3(1.07, 1.0, 0.92), smoothstep(0.02, 0.55, l)), uSplit);
    // a little cool light left in the deepest blacks, the way a camera sees haze in front of everything
    c += uLift * (1.0 - smoothstep(0.0, 0.35, l)) * (1.0 - c);
    c = max(c, vec3(0.0));
  }
  return c;
}
// Rain: sheets of short streaks at four distances, falling past the lens. The near drops are longer, faster and
// few; the far ones are a fine dense drizzle. Every drop has its own length and brightness, brightest at its head.
// fc is the pixel (counted up from the bottom of the picture), rs the size of the drops for this screen.
float rainFall(vec2 fc, float rainT, float rs){
  float fall = 0.0;
  for (int i = 0; i < 4; i++) {
    float fi = float(i); float sc = (1.0 - fi * 0.2) * rs;
    vec2 p = fc; p.x += p.y * (0.07 + 0.015 * fi); p /= vec2(6.5, 58.0) * sc;
    p.y += rainT * (10.5 - fi * 1.2) + fi * 3.7;
    vec2 id = floor(p); vec2 f = fract(p);
    float hh = rand(id * 1.31 + fi * 17.0); float at = 0.2 + 0.6 * rand(id * 0.73 + fi * 5.0 + 3.0); float len = 0.4 + 0.55 * rand(id * 2.17 + 1.0);
    float body = (1.0 - smoothstep(0.0, 0.17, abs(f.x - at))) * smoothstep(0.0, 0.12, f.y) * (1.0 - smoothstep(len - 0.3, len, f.y));
    fall += step(0.56 - 0.07 * fi, hh) * body * (0.35 + 0.65 * rand(id + 9.0)) * mix(1.0, 0.45, f.y / len) * (0.5 - fi * 0.07);
  }
  return fall;
}
