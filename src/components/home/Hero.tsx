"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useI18n } from "@/i18n/LocaleProvider";
import { localizedHref } from "@/i18n/config";

// Datos del estudio.
// `word` tiene 8 letras ("CAMALEON"), justo el máximo por defecto del shader.
const venue = {
  name: "Camaleón",
  where: "Diseño & Desarrollo Web",
  word: "CAMALEÓN",
  headline: ["Ideas que se adaptan.", "Y cobran vida."],
  line: "Creamos experiencias web interactivas, visuales y rápidas que responden al movimiento de quien las explora.",
  cta: "Ver proyectos",
  second: "Contacto",
  hours: "Disponible para nuevos proyectos",
};

// Colores en espacio lineal (0 a 1). Uno por letra en "CAMALEON".
const COLOURS = [
  [0.05, 0.72, 0.32], // C - verde esmeralda
  [0.10, 0.62, 0.24], // A - verde bosque
  [0.16, 0.80, 0.40], // M - verde brillante
  [0.08, 0.55, 0.20], // A - verde profundo
  [0.30, 0.86, 0.42], // L - verde lima
  [0.12, 0.70, 0.28], // E - verde camaleón
  [0.20, 0.65, 0.22], // O - verde oliva
  [0.06, 0.48, 0.18], // N - verde oscuro
];

const PAPER = [0.004, 0.0052, 0.006];
const INFLATE = 1.25;
const FONT = '"Inter Tight", "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';
const BALLOON_FONT = '"Arial Rounded MT Bold", "Nunito", "Varela Round", "Inter Tight", ui-sans-serif, system-ui, sans-serif';
const MAXL = 8;
const CAPW = 1.7;
const v3 = (c: number[]) => `vec3(${c.map((n) => n.toFixed(4)).join(", ")})`;
const css = (c: number[]) => `rgb(${c.map((n) => Math.round(255 * Math.pow(Math.min(1, n), 1 / 2.2))).join(",")})`;

const VERT = `#version 300 es
in vec2 aPos; void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }`;

const TONE = `
vec3 tone(vec3 x){
  vec3 c = 1.0 - exp(-max(x, 0.0) * 0.85);
  c = mix(c, c * c * (3.0 - 2.0 * c), 0.38);
  c = pow(c, vec3(1.0 / 2.2));
  c = max(c - 0.03, 0.0) / 0.97;
  return c;
}
`;

const SCENE = `#version 300 es
precision highp float;
out vec4 outC;
uniform vec2 uRes; uniform vec4 uJit; uniform float uSeed; uniform float uDirect;
uniform vec3 uCam; uniform vec3 uTgt; uniform float uFoc; uniform vec2 uShift; uniform float uFocus;
uniform vec3 uSun; uniform sampler2D uF; uniform vec4 uFS; uniform int uN;
uniform vec4 uL[${MAXL}]; uniform vec4 uD[${MAXL}]; uniform float uSplit[${MAXL}]; uniform vec3 uC[${MAXL}];
uniform vec3 uBox0; uniform vec3 uBox1;
const float ZW = 3.4; const float RC = 1.5; const float TOP = 9.0;
const float K = ${INFLATE.toFixed(3)};
const vec3 PAPER = ${v3(PAPER)};
const vec3 SUNC = vec3(1.0, 0.93, 0.8);
const vec3 SKY = vec3(0.035, 0.04, 0.045);
${TONE}
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float n2(vec2 x){ vec2 i = floor(x); vec2 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y); }

vec4 fieldB(vec2 xy){
  vec2 uv = (xy - uFS.xy) / uFS.zw;
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return vec4(-0.2, 0.0, 0.0, 0.0);
  return texture(uF, uv);
}
vec4 fieldS(vec2 xy){
  ivec2 ts = textureSize(uF, 0);
  vec2 uv = (xy - uFS.xy) / uFS.zw;
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return vec4(-0.2, 0.0, 0.0, 0.0);
  vec2 x = uv * vec2(ts) - 0.5; vec2 f = fract(x); ivec2 i0 = ivec2(floor(x));
  vec2 f2 = f * f; vec2 f3 = f2 * f;
  vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0; vec2 w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0; vec2 w3 = f3 / 6.0; vec2 w2 = 1.0 - w0 - w1 - w3;
  float wx[4] = float[4](w0.x, w1.x, w2.x, w3.x); float wy[4] = float[4](w0.y, w1.y, w2.y, w3.y);
  vec4 acc = vec4(0.0);
  for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) {
    ivec2 c = clamp(i0 + ivec2(i - 1, j - 1), ivec2(0), ts - 1);
    acc += texelFetch(uF, c, 0) * wx[i] * wy[j];
  }
  return acc;
}
int letterOf(float x){ int k = 0; for (int i = 0; i < ${MAXL - 1}; i++) { if (i < uN - 1 && x > uSplit[i]) k = i + 1; } return k; }

struct Loc { vec3 q; vec2 xy; float sx; float sy; int id; };
Loc localTo(vec3 p, int id){
  Loc l; l.id = id;
  vec4 L = uL[l.id];
  vec3 q = p - vec3(L.x, uD[id].w, 0.0);
  float c = cos(L.y); float s = sin(L.y); q.xz = vec2(c * q.x - s * q.z, s * q.x + c * q.z);
  c = cos(L.z); s = sin(L.z); q.xy = vec2(c * q.x + s * q.y, -s * q.x + c * q.y);
  l.sy = 1.0 - L.w; l.sx = inversesqrt(l.sy);
  q /= vec3(l.sx, l.sy, l.sx);
  l.q = q; l.xy = vec2(q.x + L.x, q.y);
  return l;
}
float dent(Loc l, out vec2 g){
  vec4 D = uD[l.id]; vec2 d = l.xy - D.xy;
  float e = D.z * exp(-dot(d, d) * 8.0);
  g = -16.0 * d * e;
  return e;
}
int otherOf(vec3 p, int id){ int o = p.x > uL[id].x ? id + 1 : id - 1; return clamp(o, 0, uN - 1); }
float bodyOf(vec3 p, int id){
  Loc l = localTo(p, id);
  vec4 f = fieldB(l.xy);
  vec2 dg; float e = dent(l, dg);
  float z = l.q.z - e;
  float G = z * z - 2.0 * K * f.x;
  vec3 gr = vec3(2.0 * z * -dg - 2.0 * K * f.yz, 2.0 * z);
  float d = 0.5 * G / max(length(gr), 1e-3);
  float lo = id > 0 ? uSplit[id - 1] : -1e3; float hi = id < uN - 1 ? uSplit[id] : 1e3;
  float past = max(lo - l.xy.x, l.xy.x - hi);
  if (past > 0.0) d = max(d, length(vec2(past, max(abs(l.q.z) - 0.6, 0.0))) * 0.9);
  return d * min(l.sx, l.sy);
}
float body(vec3 p){ int id = letterOf(p.x); int o = otherOf(p, id); float d = bodyOf(p, id); return o == id ? d : min(d, bodyOf(p, o)); }
int nearest(vec3 p){ int id = letterOf(p.x); int o = otherOf(p, id); return o != id && bodyOf(p, o) < bodyOf(p, id) ? o : id; }
vec3 normalAt(vec3 p, out Loc l, out float hh){
  l = localTo(p, nearest(p));
  vec4 f = fieldS(l.xy); hh = f.x;
  vec2 dg; float e = dent(l, dg);
  float z = l.q.z - e; z = sign(z) * sqrt(max(2.0 * K * f.x, 0.0));
  vec3 g = vec3(-2.0 * z * dg - 2.0 * K * f.yz, 2.0 * z);
  g /= vec3(l.sx, l.sy, l.sx);
  vec4 L = uL[l.id];
  float c = cos(L.z); float s = sin(L.z); g.xy = vec2(c * g.x - s * g.y, s * g.x + c * g.y);
  c = cos(L.y); s = sin(L.y); g.xz = vec2(c * g.x + s * g.z, -s * g.x + c * g.z);
  return normalize(g);
}
vec2 boxHit(vec3 ro, vec3 rd){
  vec3 inv = 1.0 / rd; vec3 a = (uBox0 - ro) * inv; vec3 b = (uBox1 - ro) * inv;
  vec3 lo = min(a, b); vec3 hi = max(a, b);
  return vec2(max(max(lo.x, lo.y), max(lo.z, 0.0)), min(min(hi.x, hi.y), hi.z));
}
float march(vec3 ro, vec3 rd){
  vec2 tb = boxHit(ro, rd); if (tb.x > tb.y) return -1.0;
  float t = tb.x;
  for (int i = 0; i < 110; i++) { float d = body(ro + rd * t); if (d < 0.00025 * t) return t; t += clamp(d * 0.9, 0.001, 0.3); if (t > tb.y) break; }
  return -1.0;
}
float shadowFrom(vec3 p, vec3 l, int id){
  vec2 tb = boxHit(p, l); if (tb.x > tb.y) return 1.0;
  int a = max(id - 1, 0); int b = min(id + 1, uN - 1);
  float res = 1.0; float t = max(tb.x, 0.02);
  for (int i = 0; i < 32; i++) {
    vec3 q = p + l * t; float h = 1e3;
    if (a != id) h = min(h, bodyOf(q, a)); if (b != id) h = min(h, bodyOf(q, b));
    res = min(res, 9.0 * h / t); t += clamp(h, 0.02, 0.25); if (res < 0.003 || t > tb.y) break;
  }
  res = clamp(res, 0.0, 1.0); return res * res * (3.0 - 2.0 * res);
}
float shadow(vec3 p, vec3 l, float t0){
  vec2 tb = boxHit(p, l); if (tb.x > tb.y) return 1.0;
  float res = 1.0; float t = max(tb.x, t0);
  for (int i = 0; i < 40; i++) { float h = body(p + l * t); if (h < 0.0005) { res = 0.0; break; } if (t > 3.0 * t0) res = min(res, 9.0 * h / t); t += clamp(h, 0.02, 0.25); if (res < 0.003 || t > tb.y) break; }
  res = clamp(res, 0.0, 1.0); return res * res * (3.0 - 2.0 * res);
}
vec3 env(vec3 rd){
  float el = asin(clamp(rd.y, -1.0, 1.0)); float az = atan(rd.x, -rd.z);
  vec3 c = mix(PAPER * 0.9, SKY * 1.1, smoothstep(-0.1, 0.6, rd.y));
  vec2 w = abs(vec2(az + 0.75, el - 0.42)) - vec2(0.42, 0.3);
  float bars = 0.25 + 0.75 * smoothstep(0.01, 0.022, abs(az + 0.75)) * smoothstep(0.01, 0.022, abs(el - 0.42));
  c += vec3(1.0, 0.98, 0.94) * 9.0 * smoothstep(0.03, -0.03, max(w.x, w.y)) * bars;
  vec2 w2 = abs(vec2(az - 0.95, el - 0.25)) - vec2(0.16, 0.5);
  c += vec3(1.0) * 3.2 * smoothstep(0.05, -0.05, max(w2.x, w2.y));
  c += vec3(1.0, 0.99, 0.97) * 2.4 * smoothstep(0.85, 1.25, el);
  c += SUNC * 40.0 * smoothstep(0.9965, 0.9992, dot(rd, uSun));
  return c;
}
float gobo(vec3 p){
  vec3 a = normalize(cross(uSun, vec3(0.0, 1.0, 0.0))); vec3 b = cross(a, uSun);
  vec2 w = vec2(dot(p, a), dot(p, b)) - vec2(-1.2, 1.4);
  vec2 o = abs(w) - vec2(6.5, 3.6);
  float open = smoothstep(0.9, -0.9, max(o.x, o.y));
  float bars = smoothstep(0.06, 0.3, abs(w.x - 0.9)) * smoothstep(0.05, 0.28, abs(w.y + 0.6));
  return mix(0.5, 1.0, open * bars);
}
vec3 stage(vec3 ro, vec3 rd, float full, float jit){
  float t = 1e9; vec3 n = vec3(0.0, 1.0, 0.0);
  if (rd.y < 0.0) { float tf = -ro.y / rd.y; float z = ro.z + rd.z * tf; if (z < ZW - RC) t = tf; }
  if (t > 1e8 && rd.z > 0.0) { float tw = (ZW - ro.z) / rd.z; float y = ro.y + rd.y * tw; if (y > TOP) return env(rd); if (y > RC) { t = tw; n = vec3(0.0, 0.0, -1.0); } }
  if (t > 1e8) {
    vec2 o = ro.yz - vec2(RC, ZW - RC); float a = dot(rd.yz, rd.yz); float b = dot(o, rd.yz); float h = b * b - a * (dot(o, o) - RC * RC);
    if (h > 0.0 && a > 1e-7) { float tc = (-b + sqrt(h)) / a; vec2 pc = ro.yz + rd.yz * tc; if (tc > 0.0 && pc.x < RC + 0.02 && pc.y > ZW - RC - 0.02) { t = tc; vec2 nn = (vec2(RC, ZW - RC) - pc) / RC; n = vec3(0.0, nn.x, nn.y); } }
  }
  if (t > 1e8) return env(rd);
  vec3 p = ro + rd * t;
  vec2 pq = p.xz * (1.0 - n.z * n.z) + p.xy * n.z * n.z + vec2(p.y * 0.37, 0.0);
  float tooth = 0.45 * (n2(pq * 140.0) - 0.5) + 0.3 * (n2(pq * 55.0 + 7.0) - 0.5); float mott = n2(pq * 1.3) - 0.5;
  vec3 alb = PAPER * (1.0 + 0.06 * tooth + 0.05 * mott);
  float ndl = max(dot(n, uSun), 0.0);
  float dB = body(p + n * 0.02);
  float vis = full > 0.5 && ndl > 0.0 ? shadow(p + n * 0.004, uSun, 0.015) : 0.4 + 0.6 * smoothstep(0.0, 0.6, dB);
  float occ = 0.38 + 0.62 * smoothstep(0.0, 0.5, dB);
  occ *= 1.0 - 0.45 * exp(-max(dB, 0.0) * 9.0);
  int id = letterOf(p.x);
  vec3 bleed = uC[id] * exp(-max(dB, 0.0) * 5.5) * 0.55 * smoothstep(1.6, 0.0, p.y);
  float wash = exp(-dot(p.xy - vec2(-0.6, 1.4), p.xy - vec2(-0.6, 1.4)) / 30.0);
  vec3 fill = mix(PAPER * 1.5 + 0.06, SKY, 0.4 + 0.4 * n.y) * (0.75 + 0.5 * wash) * (1.0 - 0.35 * smoothstep(1.5, 6.0, p.y));
  return alb * (SUNC * 4.5 * ndl * vis + fill * occ * 0.5 + bleed);
}
vec3 shadeLetter(vec3 p, vec3 rd, vec2 rnd, float jit){
  Loc l; float hh; vec3 n = normalAt(p, l, hh);
  vec3 C = uC[l.id];
  float edge = exp(-max(hh, 0.0) * 260.0);
  vec3 r = reflect(rd, n);
  float nv = clamp(dot(-rd, n), 0.0, 1.0);
  float ndl = dot(n, uSun);
  float sh = ndl > 0.0 ? shadowFrom(p + n * 0.02, uSun, l.id) : 0.0;
  float wrap = clamp((ndl + 0.35) / 1.35, 0.0, 1.0);
  float ao = 0.45 + 0.55 * smoothstep(-0.05, 0.55, p.y);
  vec3 sky = mix(PAPER * 1.6 + 0.08, SKY * 1.15, 0.5 + 0.5 * n.y);
  vec3 alb = C;
  vec3 col = alb * (SUNC * 3.3 * wrap * sh + sky * ao * 0.3 + alb * sky * ao * 0.35);
  col += C * 0.7 * SUNC * clamp(-ndl, 0.0, 1.0) * edge * 0.6;
  float rough = 0.02;
  vec3 rr = normalize(r + vec3(rnd.x, rnd.y, rnd.x * 0.5) * rough);
  float f = min(0.04 + 0.6 * pow(1.0 - nv, 5.0), 0.45);
  vec3 refl = rr.y < -0.02 ? stage(p + n * 0.01, rr, 0.0, 0.0) : env(rr);
  col = col * (1.0 - f) + refl * f * ao;
  col += SUNC * 26.0 * pow(max(dot(r, uSun), 0.0), 900.0) * sh;
  return col;
}
void main(){
  vec2 fc = gl_FragCoord.xy + uJit.xy;
  vec2 uv = (fc - 0.5 * uRes) / uRes.y - uShift;
  vec3 fw = normalize(uTgt - uCam); vec3 rt = normalize(cross(vec3(0.0, 1.0, 0.0), fw)); vec3 up = cross(fw, rt);
  vec3 rd = normalize(fw * uFoc + rt * uv.x + up * uv.y);
  vec3 ro = uCam;
  vec3 fp = ro + rd * (uFocus / dot(rd, fw));
  ro += rt * uJit.z + up * uJit.w; rd = normalize(fp - ro);
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))) + uSeed);
  float ang = ign * 6.2831853; float rr = sqrt(fract(ign * 7.13 + uSeed * 3.7));
  vec2 rnd = vec2(cos(ang), sin(ang)) * rr * step(0.001, uSeed);
  float jit = uSeed > 0.001 ? ign : 0.5;
  float t = march(ro, rd);
  vec3 col = t > 0.0 ? shadeLetter(ro + rd * t, rd, rnd, jit) : stage(ro, rd, 1.0, jit);
  col = min(col, vec3(16.0));
  if (uDirect > 0.5) col = tone(col);
  outC = vec4(col, 1.0);
}
`;

const POST = `#version 300 es
precision highp float;
out vec4 outC;
uniform sampler2D uAcc; uniform vec2 uRes; uniform float uGrain;
${TONE}
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  vec3 c = texture(uAcc, uv).rgb;
  vec2 px = 1.0 / uRes;
  vec3 nb = texture(uAcc, uv + vec2(px.x, 0.0)).rgb + texture(uAcc, uv - vec2(px.x, 0.0)).rgb + texture(uAcc, uv + vec2(0.0, px.y)).rgb + texture(uAcc, uv - vec2(0.0, px.y)).rgb;
  c = max(c + (c - nb * 0.25) * 0.35, 0.0);
  vec3 b = vec3(0.0);
  for (int i = 0; i < 20; i++) {
    float a = float(i) * 2.39996; float r = sqrt((float(i) + 0.5) / 20.0);
    vec3 s = texture(uAcc, uv + vec2(cos(a), sin(a)) * r * 0.02 * vec2(uRes.y / uRes.x, 1.0)).rgb;
    b += min(max(s - 3.0, 0.0), vec3(8.0)) * (1.0 - 0.6 * r);
  }
  c += b * 0.015;
  vec2 q = (uv - vec2(0.5, 0.55)) * vec2(uRes.x / uRes.y, 1.0);
  c *= 1.0 - 0.16 * smoothstep(0.4, 1.3, length(q));
  c = tone(c);
  float g = h21(gl_FragCoord.xy + uGrain * 91.7) - 0.5;
  c += g * 0.018 * (1.0 - 0.4 * c.g);
  outC = vec4(c, 1.0);
}
`;

type Baked = { data: Float32Array; tw: number; th: number; fs: [number, number, number, number]; mids: number[]; splits: number[]; halfW: number; capH: number };

function chamfer(ink: Uint8Array, w: number, h: number) {
  const d = new Float32Array(w * h);
  for (let i = 0; i < d.length; i++) d[i] = ink[i] ? 0 : 1e9;
  const a = 1, b = Math.SQRT2;
  for (let y = 1; y < h - 1; y++)
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x; if (!d[i]) continue;
      d[i] = Math.min(d[i], d[i - 1] + a, d[i - w] + a, d[i - w - 1] + b, d[i - w + 1] + b);
    }
  for (let y = h - 2; y > 0; y--)
    for (let x = w - 2; x > 0; x--) {
      const i = y * w + x; if (!d[i]) continue;
      d[i] = Math.min(d[i], d[i + 1] + a, d[i + w] + a, d[i + w + 1] + b, d[i + w - 1] + b);
    }
  return d;
}
function relax(hf: Float32Array, ink: Uint8Array, w: number, h: number, c2: number, omega: number, rounds: number) {
  for (let it = 0; it < rounds; it++)
    for (let y = 1; y < h - 1; y++)
      for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        if (ink[i]) hf[i] += omega * ((hf[i - 1] + hf[i + 1] + hf[i - w] + hf[i + w] + c2) * 0.25 - hf[i]);
      }
}
function down(ink: Uint8Array, w: number, h: number) {
  const W = w >> 1, H = h >> 1, o = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = 2 * y * w + 2 * x; o[y * W + x] = ink[i] + ink[i + 1] + ink[i + w] + ink[i + w + 1] >= 2 ? 1 : 0; }
  return o;
}
function up(src: Float32Array, W: number, H: number, ink: Uint8Array) {
  const w = W * 2, h = H * 2, o = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    const fy = Math.min(H - 1.001, Math.max(0, (y - 0.5) / 2)), y0 = fy | 0, ty = fy - y0;
    for (let x = 0; x < w; x++) {
      const i = y * w + x; if (!ink[i]) continue;
      const fx = Math.min(W - 1.001, Math.max(0, (x - 0.5) / 2)), x0 = fx | 0, tx = fx - x0, a = y0 * W + x0;
      o[i] = (src[a] * (1 - tx) + src[a + 1] * tx) * (1 - ty) + (src[a + W] * (1 - tx) + src[a + W + 1] * tx) * ty;
    }
  }
  return o;
}

function bake(word: string): Baked {
  const TW = 1024, TH = 256;
  const cv = document.createElement("canvas");
  cv.width = TW; cv.height = TH;
  const g = cv.getContext("2d", { willReadFrequently: true })!;
  const chars = [...word.slice(0, MAXL)];
  const px = 300;
  g.font = `900 ${px}px ${BALLOON_FONT}`;
  const m = g.measureText("H");
  const cap = m.actualBoundingBoxAscent || px * 0.72;
  const gap = px * 0.13, fat = px * 0.006;
  const ws = chars.map((c) => g.measureText(c).width);
  const total = ws.reduce((a, b) => a + b, 0) + gap * (chars.length - 1) + fat * 2;
  const k = Math.min((TH * 0.7) / cap, (TW * 0.92) / total);
  const size = px * k, capPx = cap * k, gp = gap * k, ft = fat * k;
  g.fillStyle = "#000"; g.fillRect(0, 0, TW, TH);
  g.font = `900 ${size}px ${BALLOON_FONT}`;
  g.fillStyle = "#fff"; g.strokeStyle = "#fff"; g.lineJoin = "round"; g.lineWidth = ft * 2; g.textBaseline = "alphabetic";
  const baseY = TH * 0.86;
  let x = (TW - (total * k - ft * 2)) / 2;
  const midsPx: number[] = [];
  chars.forEach((c, i) => {
    g.fillText(c, x, baseY); g.strokeText(c, x, baseY);
    midsPx.push(x + (ws[i] * k) / 2);
    x += ws[i] * k + gp;
  });
  const px2 = g.getImageData(0, 0, TW, TH).data;
  const ink = new Uint8Array(TW * TH);
  for (let y = 0; y < TH; y++) { const src = (TH - 1 - y) * TW * 4; for (let xx = 0; xx < TW; xx++) ink[y * TW + xx] = px2[src + xx * 4] > 127 ? 1 : 0; }
  for (let xx = 0; xx < TW; xx++) ink[xx] = ink[(TH - 1) * TW + xx] = 0;
  for (let y = 0; y < TH; y++) ink[y * TW] = ink[y * TW + TW - 1] = 0;
  const cell = CAPW / capPx;
  const ink1 = down(ink, TW, TH), ink2 = down(ink1, TW >> 1, TH >> 1);
  const h2 = new Float32Array((TW >> 2) * (TH >> 2));
  relax(h2, ink2, TW >> 2, TH >> 2, (cell * 4) ** 2, 1.88, 80);
  const h1 = up(h2, TW >> 2, TH >> 2, ink1);
  relax(h1, ink1, TW >> 1, TH >> 1, (cell * 2) ** 2, 1.6, 16);
  const h0 = up(h1, TW >> 1, TH >> 1, ink);
  relax(h0, ink, TW, TH, cell * cell, 1.3, 4);
  const dist = chamfer(ink, TW, TH);
  const HC = 0.05;
  let field = new Float32Array(TW * TH);
  for (let i = 0; i < field.length; i++) {
    if (ink[i]) field[i] = HC * (1 - Math.exp(-h0[i] / HC));
    else { const d = Math.min(dist[i] * cell, 0.4); field[i] = -(0.06 * d + d * d * 0.5); }
  }
  const tmp = new Float32Array(TW * TH);
  for (let pass = 0; pass < 2; pass++) {
    for (let y = 0; y < TH; y++) { const r = y * TW; tmp[r] = field[r]; tmp[r + TW - 1] = field[r + TW - 1]; for (let xx = 1; xx < TW - 1; xx++) tmp[r + xx] = (field[r + xx - 1] + field[r + xx] * 2 + field[r + xx + 1]) * 0.25; }
    for (let y = 1; y < TH - 1; y++) { const r = y * TW; for (let xx = 0; xx < TW; xx++) field[r + xx] = (tmp[r + xx - TW] + tmp[r + xx] * 2 + tmp[r + xx + TW]) * 0.25; }
  }
  const data = new Float32Array(TW * TH * 4);
  const inv = 0.5 / cell;
  for (let y = 1; y < TH - 1; y++)
    for (let xx = 1; xx < TW - 1; xx++) {
      const i = y * TW + xx, o = i * 4;
      data[o] = field[i]; data[o + 1] = (field[i + 1] - field[i - 1]) * inv; data[o + 2] = (field[i + TW] - field[i - TW]) * inv;
    }
  for (let xx = 0; xx < TW; xx++) { data[xx * 4] = -0.2; data[((TH - 1) * TW + xx) * 4] = -0.2; }
  for (let y = 0; y < TH; y++) { data[y * TW * 4] = -0.2; data[(y * TW + TW - 1) * 4] = -0.2; }
  field = new Float32Array(0);
  let lowest = TH;
  for (let y = 0; y < TH && lowest === TH; y++) for (let xx = 0; xx < TW; xx++) if (ink[y * TW + xx]) { lowest = y; break; }
  const x0 = -(TW / 2) * cell, y0 = -lowest * cell + 0.01;
  const mids = midsPx.map((m2) => x0 + m2 * cell);
  const splits = mids.slice(1).map((m2, i) => (m2 + mids[i]) / 2);
  return { data, tw: TW, th: TH, fs: [x0, y0, TW * cell, TH * cell], mids, splits, halfW: (total * k * cell) / 2, capH: CAPW };
}

function Still() {
  const tilt = [-4, 3, -2, 4, -3, 2, -3, 3];
  return (
    <div aria-hidden="true" className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center md:top-[190px] md:translate-y-0 lg:top-[200px]">
      <div className="relative flex items-end gap-[0.05em] text-[17vw] leading-[0.9] md:text-[18vw] lg:text-[min(12.5vw,180px)]" style={{ fontFamily: BALLOON_FONT, fontWeight: 900 }}>
        {[...venue.word.slice(0, MAXL)].map((c, i) => {
          const col = css(COLOURS[i % COLOURS.length]);
          return (
            <span key={i} className="relative inline-block" style={{ transform: `rotate(${tilt[i]}deg)` }}>
              <span className="relative block" style={{ color: col, textShadow: "0 0.04em 0.08em rgba(0,0,0,0.35)" }}>{c}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default function HeroCamaleon() {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [shown, setShown] = useState<"wait" | "gl" | "still">("wait");
  const { locale, dict } = useI18n();

  useEffect(() => {
    const box = stage.current, cv = canvas.current;
    if (!box || !cv) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = cv.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" }) as WebGL2RenderingContext | null;
    if (!gl) { setShown("still"); return; }
    const canAcc = !!gl.getExtension("EXT_color_buffer_float") || !!gl.getExtension("EXT_color_buffer_half_float");
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = info
      ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))
      : String(gl.getParameter(gl.RENDERER) ?? "");
    const software = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer);
    const still = reduce || software;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type); if (!sh) return null;
      gl.shaderSource(sh, src); gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };
    const link = (frag: string) => {
      const v = compile(gl.VERTEX_SHADER, VERT), f = compile(gl.FRAGMENT_SHADER, frag), p = gl.createProgram();
      if (!v || !f || !p) return null;
      gl.attachShader(p, v); gl.attachShader(p, f); gl.bindAttribLocation(p, 0, "aPos"); gl.linkProgram(p);
      return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
    };
    const scene = link(SCENE), post = canAcc ? link(POST) : null;
    if (!scene || (canAcc && !post)) { setShown("still"); return; }
    const U = (p: WebGLProgram, n: string) => gl.getUniformLocation(p, n);
    const su = Object.fromEntries(["uRes", "uJit", "uSeed", "uDirect", "uCam", "uTgt", "uFoc", "uShift", "uFocus", "uSun", "uF", "uFS", "uN", "uL", "uD", "uSplit", "uC", "uBox0", "uBox1"].map((n) => [n, U(scene, n)]));
    const pu = post ? Object.fromEntries(["uAcc", "uRes", "uGrain"].map((n) => [n, U(post, n)])) : {};

    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const f32 = !!gl.getExtension("OES_texture_float_linear");
    let field = bake(venue.word);
    const ftex = gl.createTexture();
    const upload = () => {
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, ftex);
      gl.texImage2D(gl.TEXTURE_2D, 0, f32 ? gl.RGBA32F : gl.RGBA16F, field.tw, field.th, 0, gl.RGBA, gl.FLOAT, field.data);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    };
    upload();
    const n = field.mids.length;
    const restYaw = [0.16, -0.1, 0.12, -0.14, 0.08, -0.12, 0.1, -0.08];
    const restLean = [0.035, -0.03, 0.02, -0.04, 0.03, -0.02, 0.03, -0.03];
    const L = Array.from({ length: n }, (_, i) => ({ sq: 0, sv: 0, yaw: 0, yv: 0, held: 0, dx: field.mids[i], dy: 0.9, dent: 0, dentT: 0 }));

    const acc = canAcc ? gl.createTexture() : null;
    const fbo = canAcc ? gl.createFramebuffer() : null;
    let W = 0, H = 0, scale = 1, cssW = 1, cssH = 1;
    const MAX_SAMPLES = 12;
    const PIXEL_BUDGET = 5.2e5;
    let degraded = false;
    const s = { px: 0, py: 0, sx: 0, sy: 0, scroll: 0, scrollT: 0, count: 0, fresh: true, frame: 0, slow: 0, visible: true, raf: 0, last: 0, t0: 0, touched: false, alive: true, first: true, demo: 0 as number };
    const size = () => {
      const r = box.getBoundingClientRect();
      cssW = Math.max(1, r.width); cssH = Math.max(1, r.height);
      const dpr = Math.min(software ? 1 : 1.5, window.devicePixelRatio || 1);
      const budget = PIXEL_BUDGET * scale * scale;
      const k = Math.min(1, Math.sqrt(budget / (cssW * cssH * dpr * dpr)));
      const w = Math.max(2, Math.round(cssW * dpr * k)), h = Math.max(2, Math.round(cssH * dpr * k));
      if (w === W && h === H) return;
      W = w; H = h; cv.width = W; cv.height = H;
      if (acc && fbo) {
        gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, acc);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, W, H, 0, gl.RGBA, gl.HALF_FLOAT, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, acc, 0);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      }
      s.count = 0; s.fresh = true;
    };
    const halton = (i: number, b: number) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };

    const lens = () => {
      const wide = cssW >= 1024, mobile = cssW < 768, aspect = cssW / cssH;
      const dist = 9.5;
      const span = field.halfW * 2 + 0.6;
      const tgt = [0, 0.95, 0];
      if (mobile) {
        // Escena móvil: más presencia, respuesta suave al scroll y al tacto.
        const el = 0.24 + (s.scroll - 0.5) * 0.045 - s.sy * 0.03;
        const az = s.sx * 0.085 + (s.scroll - 0.5) * 0.14;
        const foc = (dist * aspect) / (span / 0.965);
        const cam = [dist * Math.sin(az) * Math.cos(el), tgt[1] + dist * Math.sin(el), -dist * Math.cos(az) * Math.cos(el)];
        const shift = 0.014 + (0.5 - s.scroll) * 0.018;
        return { cam, tgt, foc, shift, dist };
      }
      const el = (wide ? 0.2 : 0.24) - s.sy * 0.025, az = s.sx * 0.06;
      const foc = wide ? Math.min(3.0, (dist * aspect) / (span / 0.84)) : (dist * aspect) / (span / 0.94);
      const cam = [dist * Math.sin(az) * Math.cos(el), tgt[1] + dist * Math.sin(el), -dist * Math.cos(az) * Math.cos(el)];
      const shift = wide ? 0.1 : 0.17 * Math.min(1, cssH / cssW / 1.6);
      return { cam, tgt, foc, shift, dist };
    };
    const ray = (cx: number, cy: number) => {
      const { cam, tgt, foc, shift } = lens();
      const ux = (cx - 0.5 * cssW) / cssH, uy = (0.5 * cssH - cy) / cssH - shift;
      const fw = [tgt[0] - cam[0], tgt[1] - cam[1], tgt[2] - cam[2]], fl = Math.hypot(...fw); fw.forEach((_, i) => (fw[i] /= fl));
      const rt = [fw[2], 0, -fw[0]], rl = Math.hypot(...rt); rt.forEach((_, i) => (rt[i] /= rl));
      const upv = [rt[1] * fw[2] - rt[2] * fw[1], rt[2] * fw[0] - rt[0] * fw[2], rt[0] * fw[1] - rt[1] * fw[0]];
      const d = [0, 1, 2].map((i) => fw[i] * foc + rt[i] * ux + upv[i] * uy);
      const t = -cam[2] / d[2];
      return { x: cam[0] + d[0] * t, y: cam[1] + d[1] * t };
    };
    const pick = (cx: number, cy: number) => {
      const p = ray(cx, cy);
      if (p.y < -0.1 || p.y > CAPW * 1.15 || Math.abs(p.x) > field.halfW + 0.15) return null;
      let id = 0; field.splits.forEach((sp, i) => { if (p.x > sp) id = i + 1; });
      return { id, x: p.x, y: p.y };
    };

    const draw = (alpha: number, sample: number, focusBlur = true) => {
      const { cam, tgt, foc, shift, dist } = lens();
      const jx = sample ? halton(sample, 2) - 0.5 : 0, jy = sample ? halton(sample, 3) - 0.5 : 0;
      const la = halton(sample, 5) * Math.PI * 2, lr = sample && focusBlur ? Math.sqrt(halton(sample, 7)) * 0.07 : 0;
      gl.useProgram(scene);
      gl.bindFramebuffer(gl.FRAMEBUFFER, canAcc ? fbo : null);
      gl.viewport(0, 0, W, H);
      if (canAcc && alpha < 1) { gl.enable(gl.BLEND); gl.blendColor(0, 0, 0, alpha); gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA); } else gl.disable(gl.BLEND);
      gl.uniform2f(su.uRes, W, H);
      gl.uniform4f(su.uJit, canAcc ? jx : 0, canAcc ? jy : 0, canAcc ? Math.cos(la) * lr : 0, canAcc ? Math.sin(la) * lr : 0);
      gl.uniform1f(su.uSeed, canAcc && sample ? (sample * 0.61803) % 1 || 0.5 : 0);
      gl.uniform1f(su.uDirect, canAcc ? 0 : 1);
      gl.uniform3f(su.uCam, cam[0], cam[1], cam[2]); gl.uniform3f(su.uTgt, tgt[0], tgt[1], tgt[2]);
      gl.uniform1f(su.uFoc, foc); gl.uniform2f(su.uShift, 0, shift);
      gl.uniform1f(su.uFocus, dist);
      const sa = -0.62 + s.sx * 0.05, se = 0.78;
      const sun = [Math.sin(sa) * Math.cos(se), Math.sin(se), -Math.cos(sa) * Math.cos(se) * 0.75], sl = Math.hypot(...sun);
      gl.uniform3f(su.uSun, sun[0] / sl, sun[1] / sl, sun[2] / sl);
      gl.uniform1i(su.uF, 0);
      gl.uniform4f(su.uFS, ...field.fs);
      gl.uniform1i(su.uN, n);
      const Lv = new Float32Array(MAXL * 4), Dv = new Float32Array(MAXL * 4), Cv = new Float32Array(MAXL * 3), Sp = new Float32Array(MAXL);
      L.forEach((l, i) => {
        Lv.set([field.mids[i], restYaw[i % 8] + l.yaw, restLean[i % 8], Math.max(-0.2, Math.min(0.4, l.sq))], i * 4);
        Dv.set([l.dx, l.dy, l.dent, Math.max(0, -l.sq) * 0.7], i * 4);
        Cv.set(COLOURS[i % COLOURS.length], i * 3);
      });
      field.splits.forEach((v, i) => (Sp[i] = v));
      gl.uniform4fv(su.uL, Lv); gl.uniform4fv(su.uD, Dv); gl.uniform3fv(su.uC, Cv); gl.uniform1fv(su.uSplit, Sp);
      const z = Math.sqrt(2 * INFLATE * 0.05) + 0.5;
      gl.uniform3f(su.uBox0, -field.halfW - 1.2, -0.05, -z); gl.uniform3f(su.uBox1, field.halfW + 1.2, CAPW * 1.7, z);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (canAcc && post) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.disable(gl.BLEND);
        gl.useProgram(post);
        gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, acc);
        gl.uniform1i(pu.uAcc, 1); gl.uniform2f(pu.uRes, W, H);
        gl.uniform1f(pu.uGrain, still ? 1 : s.frame % 64);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    };

    const press = (i: number, x?: number, y?: number) => {
      const l = L[i]; if (!l) return;
      l.held = 1; l.dx = x ?? field.mids[i]; l.dy = y ?? CAPW * 0.55; l.dentT = 0.22;
      wake();
    };
    const release = (i: number) => {
      const l = L[i]; if (!l || !l.held) return;
      l.held = 0; l.dentT = 0; l.yv += (i % 2 ? -1 : 1) * 2.4; wake();
    };
    const squeeze = (i: number, ms = 280) => { if (reduce) return; press(i); window.setTimeout(() => release(i), ms); };
    const wave = () => { if (reduce) return; L.forEach((_, i) => window.setTimeout(() => squeeze(i, 240), i * 120)); };

    const failToStill = () => {
      if (!s.alive) return;
      s.alive = false;
      cancelAnimationFrame(s.raf);
      window.clearTimeout(s.demo);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      setShown("still");
    };

    const frame = (now: number) => {
      s.raf = 0;
      if (!s.visible || !s.alive) return;
      const dtRaw = s.last ? (now - s.last) / 1000 : 0.016;
      const dt = Math.min(0.033, dtRaw);
      s.last = now; s.frame++;
      if (!s.t0) s.t0 = now;
      // Si el GPU no sigue el ritmo, bajamos resolucion y, en ultimo caso,
      // caemos al hero estatico para no bloquear la pagina.
      if (s.frame > 1 && !still) {
        if (dtRaw > 0.04) s.slow += Math.min(4, Math.ceil(dtRaw * 40));
        else if (dtRaw < 0.022) s.slow = Math.max(0, s.slow - 1);
        if (s.slow >= 4) {
          s.slow = 0;
          degraded = true;
          if (scale > 0.5) {
            scale = Math.max(0.5, scale * 0.65);
            size();
            wake();
            return;
          }
          failToStill();
          return;
        }
      }
      let moving = false;
      if (!reduce) {
        for (const l of L) {
          const want = l.held ? 0.24 : 0;
          for (let k = 0; k < 4; k++) {
            const h = dt / 4;
            l.sv += ((l.held ? 260 : 210) * (want - l.sq) - (l.held ? 26 : 7.5) * l.sv) * h; l.sq += l.sv * h;
            l.yv += (-120 * l.yaw - 6 * l.yv) * h; l.yaw += l.yv * h;
          }
          l.dent += (l.dentT - l.dent) * (1 - Math.exp(-dt * (l.dentT > l.dent ? 22 : 9)));
          if (l.held || Math.abs(l.sq) + Math.abs(l.sv) * 0.05 + Math.abs(l.yaw) + Math.abs(l.yv) * 0.05 + Math.abs(l.dent - l.dentT) > 0.0006) moving = true;
          else { l.sq = l.sv = l.yaw = l.yv = 0; l.dent = l.dentT; }
        }
        const ex = s.px - s.sx, ey = s.py - s.sy;
        s.sx += ex * (1 - Math.exp(-dt * 3)); s.sy += ey * (1 - Math.exp(-dt * 3));
        if (Math.abs(ex) + Math.abs(ey) > 0.003) moving = true;
        if (cssW < 768) {
          const se = s.scrollT - s.scroll;
          if (Math.abs(se) > 0.001) {
            s.scroll += se * (1 - Math.exp(-dt * 5));
            moving = true;
          } else if (se !== 0) {
            s.scroll = s.scrollT;
          }
        } else if (s.scroll !== 0) {
          s.scroll = 0;
          moving = true;
        }
      }
      const fast = L.some((l) => Math.abs(l.sv) > 0.4 || Math.abs(l.yv) > 0.4);
      if (s.fresh || !canAcc) { draw(1, 0); s.fresh = false; s.count = 1; }
      else if (moving) { draw(fast ? 0.6 : 0.4, 1 + (s.frame % 64), false); s.count = 4; }
      else if (s.count < MAX_SAMPLES) { s.count++; draw(1 / s.count, s.count); }
      if (s.first) { s.first = false; setShown("gl"); }
      if (moving || s.count < MAX_SAMPLES) s.raf = requestAnimationFrame(frame);
    };
    const wake = () => { if (!s.raf && s.visible && s.alive) { s.last = 0; s.raf = requestAnimationFrame(frame); } };

    const demo = () => {
      if (!s.alive || degraded) return;
      if (!s.touched && s.visible && !still) wave();
      s.demo = window.setTimeout(demo, 7600);
    };
    if (!still) s.demo = window.setTimeout(demo, 3600);

    size();
    const ro = new ResizeObserver(() => { size(); wake(); });
    ro.observe(box);
    const io = new IntersectionObserver(([e]) => { s.visible = e.isIntersecting && !document.hidden; if (s.visible) wake(); }, { threshold: 0.05 });
    io.observe(box);
    const vis = () => { s.visible = !document.hidden; if (s.visible) wake(); };
    document.addEventListener("visibilitychange", vis);
    const updateScroll = () => {
      if (cssW >= 768) { s.scrollT = 0; return; }
      const r = box.getBoundingClientRect();
      s.scrollT = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
      if (s.visible && !still && !degraded) wake();
    };
    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();
    const fontIn = () => !!document.fonts?.check(`900 40px ${BALLOON_FONT.split(",")[0]}`);
    const hadFont = fontIn();
    document.fonts?.ready.then(() => {
      if (!s.alive || fontIn() === hadFont) return;
      field = bake(venue.word); upload(); s.count = 0; s.fresh = true; wake();
    });

    let held = -1, pid = -1, lastHover = -1;
    const local = (e: PointerEvent) => { const r = box.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const down = (e: PointerEvent) => {
      const [x, y] = local(e); const hitL = pick(x, y);
      if (!hitL || reduce) return;
      s.touched = true; held = hitL.id; pid = e.pointerId;
      try { box.setPointerCapture(pid); } catch { /* pointer already gone */ }
      press(hitL.id, hitL.x, hitL.y);
    };
    const move = (e: PointerEvent) => {
      const [x, y] = local(e);
      s.px = (x / cssW) * 2 - 1; s.py = (y / cssH) * 2 - 1;
      const hitL = pick(x, y);
      box.style.cursor = hitL ? "pointer" : "";
      if (!reduce) {
        const currentId = hitL ? hitL.id : -1;
        if (currentId !== -1 && currentId !== lastHover) {
          s.touched = true;
          L[currentId].yv += (currentId % 2 ? -1 : 1) * 3.2;
          L[currentId].sv += 1.4;
        }
        lastHover = currentId;

        L.forEach((l, i) => {
          if (!l.held) {
            if (hitL && hitL.id === i) {
              l.dentT = 0.16;
              l.sq += (0.12 - l.sq) * 0.15;
            } else {
              l.dentT = 0;
            }
          }
        });
        if (hitL && !L[hitL.id].held) { L[hitL.id].dx = hitL.x; L[hitL.id].dy = hitL.y; }
        if (held >= 0 && hitL && hitL.id === held) { L[held].dx = hitL.x; L[held].dy = hitL.y; }
      }
      if (!still && !degraded) wake();
    };
    const upFn = (e: PointerEvent) => {
      if (e.pointerId === pid && held >= 0) { release(held); held = -1; pid = -1; }
      // En táctil/lápiz soltamos la inclinación para que la escena vuelva a reposo.
      if (e.pointerType !== "mouse") {
        s.px = 0; s.py = 0; lastHover = -1;
        L.forEach((l) => { if (!l.held) l.dentT = 0; });
        if (!still && !degraded) wake();
      }
    };
    const leave = () => {
      s.px = 0; s.py = 0; lastHover = -1;
      L.forEach((l) => { if (!l.held) l.dentT = 0; });
      wake();
    };
    box.addEventListener("pointerdown", down);
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerup", upFn);
    box.addEventListener("pointercancel", upFn);
    box.addEventListener("pointerleave", leave);
    const lost = (e: Event) => { e.preventDefault(); failToStill(); };
    cv.addEventListener("webglcontextlost", lost);
    wake();

    return () => {
      s.alive = false;
      cancelAnimationFrame(s.raf); window.clearTimeout(s.demo); ro.disconnect(); io.disconnect();
      document.removeEventListener("visibilitychange", vis);
      window.removeEventListener("scroll", updateScroll);
      box.removeEventListener("pointerdown", down); box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerup", upFn); box.removeEventListener("pointercancel", upFn);
      box.removeEventListener("pointerleave", leave); cv.removeEventListener("webglcontextlost", lost);
    };
  }, []);

  return (
    <section
      className="relative isolate flex min-h-[100dvh] flex-col overflow-hidden bg-[#020303] pt-[76px] text-white md:block md:min-h-0 md:bg-black md:pt-0"
      style={{ fontFamily: FONT }}
    >
      <style>{`
        @keyframes balloon-hero-rise { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
        .balloon-hero-rise { animation: balloon-hero-rise 760ms cubic-bezier(0.2, 0.9, 0.2, 1) both; }
        @media (prefers-reduced-motion: reduce) { .balloon-hero-rise { animation: none; } }
      `}</style>

      <div
        ref={stage}
        className="relative min-h-[140px] w-full flex-1 md:h-[780px] md:min-h-0 md:flex-none"
        style={{
          background: "linear-gradient(180deg, #020303 0%, #050607 50%, #020303 100%)",
          touchAction: "pan-y",
        }}
      >
        {shown === "still" && <Still />}
        <canvas
          ref={canvas}
          aria-hidden="true"
          className={`hero-canvas absolute inset-0 h-full w-full transition-opacity duration-700 motion-reduce:transition-none ${shown === "gl" ? "opacity-100" : "opacity-0"}`}
        />

        <div aria-hidden="true" className="hero-ambient-glow pointer-events-none absolute inset-0 md:hidden" />
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      </div>

      <div className="relative z-10 w-full px-5 pb-[calc(5.25rem_+_env(safe-area-inset-bottom,0px))] pt-1 text-center sm:px-10 md:pointer-events-none md:absolute md:inset-0 md:z-auto md:flex md:flex-col md:justify-end md:px-10 md:pb-7 md:pt-6 md:text-left lg:px-16 lg:pb-12 lg:pt-9">
        <div className="balloon-hero-rise mx-auto flex w-full max-w-[22rem] flex-col items-center gap-3 text-center md:mx-0 md:max-w-none md:items-start md:gap-6 md:text-left lg:grid lg:grid-cols-[1.45fr_1fr] lg:items-end lg:gap-14">
          <div className="flex w-full flex-col items-center gap-2.5 md:items-start md:gap-0">
            <p className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-2.5 py-1.5 text-[10px] font-semibold uppercase leading-none tracking-[0.1em] text-emerald-200/90 md:sr-only">
              <span aria-hidden="true" className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              {dict.hero.stageHours}
            </p>
            <h1 className="text-balance text-[clamp(1.9rem,8.4vw,2.35rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-white md:text-[58px] md:leading-[0.95] md:text-left lg:text-[clamp(56px,5.6vw,80px)]">
              {dict.hero.stageHeadline[0]}
              <br />
              <span className="text-[#34d399]">{dict.hero.stageHeadline[1]}</span>
            </h1>
          </div>

          <div className="flex w-full flex-col items-center gap-3.5 md:items-start md:gap-5">
            <p className="max-w-[30rem] text-[15px] font-medium leading-[1.5] text-white/75 md:max-w-[26rem] md:text-[16px] md:leading-[1.45] md:text-left lg:text-[18px]">
              {dict.hero.stageLine}
            </p>
            <div className="grid w-full grid-cols-2 items-center gap-3 md:flex md:w-auto md:flex-wrap md:gap-3">
              <a
                href="#portfolio"
                className="pointer-events-auto inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#10b981] px-4 text-[14px] font-semibold tracking-[-0.01em] text-[#04120c] shadow-[0_1px_0_rgba(255,255,255,0.25)_inset,0_16px_30px_-14px_rgba(16,185,129,0.8)] outline-none transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#10b981] focus-visible:ring-offset-2 focus-visible:ring-offset-black active:translate-y-0 motion-reduce:transition-none md:h-[52px] md:w-auto md:gap-3 md:pl-7 md:pr-6 md:text-[15px]"
              >
                {dict.hero.stageCta}
              </a>
              <Link
                href={localizedHref(locale, "/contact")}
                className="pointer-events-auto inline-flex h-12 w-full items-center justify-center whitespace-nowrap rounded-full border border-white/15 bg-white/[0.06] px-4 text-[14px] font-semibold text-white backdrop-blur-sm outline-none transition-[background-color,border-color,transform] duration-200 hover:border-white/30 hover:bg-white/[0.1] focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-black active:scale-[0.99] motion-reduce:transition-none md:h-[52px] md:w-auto md:border-0 md:bg-transparent md:px-5 md:text-[15px] md:underline md:decoration-white/30 md:underline-offset-[6px] md:backdrop-blur-none md:focus-visible:ring-white md:focus-visible:ring-offset-0 md:hover:border-0 md:hover:bg-transparent md:hover:decoration-white md:active:scale-100"
              >
                {dict.hero.stageSecondary}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
