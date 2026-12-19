float sH3(vec3 p){ return 0.0; }
float sN3(vec3 p){ return 0.0; }
float netW(vec2 p, float t){
  float c = 0.0;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec2 q = p * (1.0 + fi * 0.55) + vec2(t * (0.3 + fi * 0.17), -t * 0.21) + fi * 7.3;
    float n = sN3(vec3(q, t * 0.25 + fi * 3.1));
    c += pow(1.0 - abs(n * 2.0 - 1.0), 7.0);
  }
  return c;
}
// rain on the water: a ring spreads from where each drop lands, and fades as it grows
float rhW(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
vec2 ringsW(vec2 p, float t){
  vec2 s = vec2(0.0);
  for (int k = 0; k < 2; k++) {
    float fk = float(k);
    vec2 q = p / (0.5 + 0.28 * fk) + fk * 13.7; vec2 id = floor(q);
    float h = rhW(id + fk * 5.0); float ph = fract(t * (0.9 + 0.5 * h) + h * 7.0);
    vec2 d = fract(q) - 0.5 - (vec2(rhW(id + 3.1), rhW(id + 7.7)) - 0.5) * 0.5; float r = length(d);
    s += d / max(r, 0.001) * (sin((r - ph * 0.45) * 58.0) * smoothstep(0.07, 0.0, abs(r - ph * 0.45)) * (1.0 - ph));
  }
  return s;
}
// Caustics: the bright web of light that the ripples focus onto the floor of the basin. Two layers of cells at
// different sizes, bent a little so no cell is straight; the light gathers along the edges between cells. It stands
// still (the ripples above it bend the view of it, which is enough to make it look alive).
vec2 cauH(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
float cauLayer(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p);
  float d1 = 8.0; float d2 = 8.0;
  for (int y = 0; y < 3; y++) {
    for (int x = 0; x < 3; x++) {
      vec2 g = vec2(float(x) - 1.0, float(y) - 1.0);
      vec2 r = g + cauH(i + g) - f;
      float d = dot(r, r);
      d2 = min(d2, max(d1, d)); d1 = min(d1, d);
    }
  }
  return exp(-(sqrt(d2) - sqrt(d1)) * 8.0);
}
float causticW(vec2 p){
  vec2 q = p + vec2(sN3(vec3(p * 0.35, 5.0)), sN3(vec3(p * 0.35, 9.0))) * 0.9;
  float a = cauLayer(q * 1.5);
  float b = cauLayer(q * 2.2 + vec2(3.7, 1.3));
  return pow(a * 0.62 + b * 0.5, 2.4);
}
// What is seen through the surface. The basin is over a metre deep. The bent line of sight (wR) is followed down
// through it: it either reaches the floor or, near an edge, meets the wall first, part of the way down. d0 and d1
// are how far inside the basin the surface point and the far end of that line are (negative outside it).
// It returns the colour, and in w how bright the caustics are there (the light added on top by the sun, see site.js).
vec4 waterUnder(vec3 vWp, vec3 wR, vec2 slW, float uStill, float d0, float d1){
  float DEEP = 1.7;
  vec2 run = wR.xz / max(-wR.y, 0.2);
  float hitT = d1 < 0.0 ? clamp(d0 / max(d0 - d1, 0.001), 0.0, 1.0) : 1.0;
  float depthW = DEEP * hitT;
  vec2 fl = vWp.xz + run * depthW;
  vec3 under = vec3(0.0);
  float caus = 0.0;
  if (d1 < 0.0) {
    // the wall: courses of dark stone, greener and dimmer the further down
    float course = smoothstep(0.42, 0.48, abs(fract(depthW / 0.3) - 0.5));
    float along = sH3(vec3(floor((fl.x + fl.y) / 0.6 + floor(depthW / 0.3) * 0.5), floor(depthW / 0.3), 2.0));
    under = mix(vec3(0.11, 0.112, 0.1), vec3(0.075, 0.085, 0.075), along) * (1.0 - 0.45 * course);
    under = mix(under, vec3(0.05, 0.09, 0.06), smoothstep(0.1, DEEP, depthW) * 0.7);
    caus = causticW(vec2((fl.x + fl.y) * 0.8, depthW * 2.6)) * 0.35 * (1.0 - smoothstep(0.0, DEEP, depthW) * 0.6);
  } else {
    // the floor: big slabs of dark stone under a thin drift of silt, lit by the net of light the ripples gather
    vec2 tl = fl / vec2(0.9, 0.6); vec2 tf = abs(fract(tl + vec2(0.5 * mod(floor(tl.y), 2.0), 0.0)) - 0.5);
    float joint = smoothstep(0.46, 0.49, max(tf.x, tf.y));
    float tv = sH3(vec3(floor(tl + vec2(0.5 * mod(floor(tl.y), 2.0), 0.0)), 3.0));
    under = mix(vec3(0.042, 0.052, 0.052), vec3(0.07, 0.078, 0.072), tv) * (1.0 - 0.4 * joint);
    under *= 0.8 + 0.4 * sN3(vec3(fl * 1.7, 1.0));
    float net = netW(fl * 3.4 + slW * 0.5, uStill * 0.6);
    under *= 0.82 + 0.26 * net + 0.06 * net * net;
    // the walls keep the light off the floor beside them
    under *= 0.45 + 0.55 * smoothstep(0.0, 0.7, d1);
    caus = causticW(fl) * smoothstep(0.1, 0.9, d1);
  }
  // water takes the light out on the way down and back: red first, so what is deep goes dark green-blue
  float pathW = depthW / max(-wR.y, 0.2) + depthW;
  vec3 through = exp(-pathW * vec3(1.25, 0.66, 0.6));
  vec3 body = vec3(0.008, 0.026, 0.034);
  vec3 col = mix(body, under, through);
  // a darker line where the water meets the stone
  col *= 0.75 + 0.25 * smoothstep(0.0, 0.06, d0);
  // the caustic light comes down through the water and back up, so it fades with depth like the floor does
  return vec4(col, caus * (0.2 + 0.8 * pow(through.g, 0.4)) * smoothstep(0.0, 0.08, d0));
}
// ---- wet ground --------------------------------------------------------------------------------------------
float wetH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float wetN(vec2 p){ vec2 i = floor(p); vec2 f0 = fract(p); vec2 f = f0 * f0 * (3.0 - 2.0 * f0);
  return mix(mix(wetH(i), wetH(i + vec2(1.0, 0.0)), f.x), mix(wetH(i + vec2(0.0, 1.0)), wetH(i + vec2(1.0, 1.0)), f.x), f.y); }
// The film of rain on hard ground at one point: xyz is which way its surface faces, w how deep the puddle is (0 to 1).
// In a puddle the surface is flat; on the film it follows the grain of the ground. Drops landing in the puddles
// spread a ring each, which fades.
vec4 wetFilm(vec3 wetP, vec3 wetNw, float uWetT){
  float pud = smoothstep(0.5, 0.68, 0.65 * wetN(wetP.xz * 0.13) + 0.35 * wetN(wetP.xz * 0.41 + 7.0));
  vec3 wetS = normalize(mix(wetNw, vec3(0.0, 1.0, 0.0), 0.55 + 0.45 * pud));
  vec2 wq = wetP.xz / 0.55; vec2 wid = floor(wq); vec2 wd = fract(wq) - 0.5 - (vec2(wetH(wid + 3.1), wetH(wid + 7.7)) - 0.5) * 0.5;
  float wh = wetH(wid); float wph = fract(uWetT * (0.8 + 0.5 * wh) + wh * 7.0); float wrad = length(wd);
  float wring = sin((wrad - wph * 0.42) * 55.0) * smoothstep(0.07, 0.0, abs(wrad - wph * 0.42)) * (1.0 - wph);
  wetS = normalize(wetS + vec3(wd.x, 0.0, wd.y) / max(wrad, 0.001) * (wring * 0.3 * pud));
  return vec4(wetS, pud);
}
