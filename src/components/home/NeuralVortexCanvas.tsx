"use client";

import { useEffect, useRef } from "react";

const VERT = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;

varying vec2 v_uv;
uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_mouse; // 0..1
uniform float u_intensity;
uniform float u_mobile; // 0.0 desktop, 1.0 mobile

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                     -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
    + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m;
  m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.55;
  mat2 m = mat2(0.80, 0.60, -0.60, 0.80);
  int octaves = u_mobile > 0.5 ? 3 : 5;
  for (int i = 0; i < 5; i++) {
    if (i >= octaves) break;
    v += a * snoise(p);
    p = m * p * 2.0;
    a *= 0.55;
  }
  return v;
}

void main() {
  vec2 uv = v_uv;
  vec2 p = uv * 2.0 - 1.0;
  p.x *= u_resolution.x / u_resolution.y;

  // mouse / focal point in same space
  vec2 m = u_mouse * 2.0 - 1.0;
  m.x *= u_resolution.x / u_resolution.y;
  vec2 toMouse = p - m;
  float mouseDist = length(toMouse);

  float t = u_time * (u_mobile > 0.5 ? 0.13 : 0.18);

  // domain warping (Inigo Quilez style)
  vec2 q = vec2(0.0);
  q.x = fbm(p * 1.1 + vec2(0.0, t * 0.7) + m * 0.15);
  q.y = fbm(p * 1.1 + vec2(5.2, t * 0.6) - m * 0.1);

  vec2 r = vec2(0.0);
  r.x = fbm(p * 1.1 + 1.6 * q + vec2(1.7, 9.2) + 0.35 * t + toMouse * 0.08);
  r.y = fbm(p * 1.1 + 1.6 * q + vec2(8.3, 2.8) + 0.28 * t - toMouse * 0.06);

  float f = fbm(p * 1.2 + 2.2 * r + t * 0.15);

  // vortex swirl around focal point
  float angle = atan(toMouse.y, toMouse.x);
  float swirl = sin(angle * 3.0 + t * 1.2 - mouseDist * 3.0) * exp(-mouseDist * 0.9);
  f += swirl * 0.18 * (0.4 + u_intensity * 0.8);

  // energy ridges (slightly calmer on mobile for text legibility)
  float ridgeScale = u_mobile > 0.5 ? 0.68 : 1.0;
  float ridges = 1.0 - abs(sin(f * 3.2 + length(r) * 2.2 - t * 0.8));
  ridges = pow(ridges, 3.0) * ridgeScale;
  float glow = smoothstep(0.2, 1.2, f) * 0.55 + ridges * 0.9;

  // color palette (greens)
  vec3 bg = vec3(0.0196, 0.0196, 0.0392); // #05050A
  vec3 greenA = vec3(0.18, 0.80, 0.44);   // electric green
  vec3 greenB = vec3(0.06, 0.55, 0.30);   // deep emerald
  vec3 neon = vec3(0.55, 1.0, 0.72);      // mint glow
  vec3 cyan = vec3(0.75, 1.0, 0.92);      // white/cyan glint

  vec3 col = bg;
  col = mix(col, greenB, clamp(length(q) * 0.55, 0.0, 1.0) * 0.9);
  col = mix(col, greenA, clamp(glow * 0.55, 0.0, 1.0));
  col += greenA * ridges * 0.55;
  col += neon * pow(ridges, 2.0) * (u_mobile > 0.5 ? 0.2 : 0.35);
  col += cyan * pow(ridges, 5.0) * (u_mobile > 0.5 ? 0.12 : 0.25);

  // focal light near pointer
  float core = exp(-mouseDist * 2.2) * (0.18 + 0.22 * u_intensity);
  float halo = exp(-mouseDist * 0.9) * 0.12;
  col += greenA * halo + neon * core;

  // subtle vignette
  float vign = smoothstep(1.45, 0.25, length(p * vec2(0.85, 1.0)));
  col *= mix(u_mobile > 0.5 ? 0.45 : 0.55, 1.0, vign);

  // tone
  col = col / (col + vec3(0.85));
  col = pow(col, vec3(0.95));

  gl_FragColor = vec4(col, 1.0);
}
`;

function createShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function drawFallback(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  mx: number,
  my: number
) {
  ctx.clearRect(0, 0, w, h);
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#05050a");
  bg.addColorStop(1, "#0a1410");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 5; i++) {
    const x = w * (0.2 + 0.6 * mx) + Math.cos(t * 0.25 + i) * w * 0.18;
    const y = h * (0.25 + 0.5 * (1 - my)) + Math.sin(t * 0.2 + i * 1.3) * h * 0.16;
    const r = Math.min(w, h) * (0.28 + i * 0.08);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(
      0,
      `rgba(${40 + i * 15}, ${180 - i * 10}, ${100 + i * 10}, ${0.22 - i * 0.025})`
    );
    g.addColorStop(1, "rgba(5,5,10,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }
}

export default function NeuralVortexCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const start2DFallback = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return () => {};
      let raf = 0;
      let w = 0;
      let h = 0;
      let dpr = 1;
      const mx = 0.5;
      const my = 0.5;
      let curX = 0.5;
      let curY = 0.5;
      let tx = 0.5;
      let ty = 0.5;

      const resize2D = () => {
        const cw = canvas.clientWidth;
        const ch = canvas.clientHeight;
        dpr = Math.min(window.devicePixelRatio || 1, cw < 768 ? 1.5 : 2);
        w = cw;
        h = ch;
        const nw = Math.max(1, Math.floor(w * dpr));
        const nh = Math.max(1, Math.floor(h * dpr));
        if (canvas.width !== nw || canvas.height !== nh) {
          canvas.width = nw;
          canvas.height = nh;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
      };

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const r = canvas.getBoundingClientRect();
        tx = (e.clientX - r.left) / Math.max(r.width, 1);
        ty = (e.clientY - r.top) / Math.max(r.height, 1);
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      const ro = new ResizeObserver(resize2D);
      ro.observe(canvas);
      resize2D();

      const start = performance.now();
      let running = false;

      const draw2DFrame = (now: number) => {
        const t = (now - start) / 1000;
        const idleTx = w < 768 ? mx : tx;
        const idleTy = w < 768 ? my : ty;
        curX += (idleTx - curX) * 0.05;
        curY += (idleTy - curY) * 0.05;
        drawFallback(ctx, Math.max(1, w), Math.max(1, h), t, curX, curY);
      };

      const loop = (now: number) => {
        if (!running) return;
        draw2DFrame(now);
        raf = requestAnimationFrame(loop);
      };

      const stop = () => {
        running = false;
        cancelAnimationFrame(raf);
      };

      const startLoop = () => {
        if (running || prefersReduced.matches) return;
        running = true;
        raf = requestAnimationFrame(loop);
      };

      const onVisibility = () => {
        if (document.hidden) stop();
        else if (!prefersReduced.matches) startLoop();
      };

      const onMotion = () => {
        if (prefersReduced.matches) {
          stop();
          draw2DFrame(performance.now());
        } else if (!document.hidden) {
          startLoop();
        }
      };

      document.addEventListener("visibilitychange", onVisibility);
      prefersReduced.addEventListener("change", onMotion);

      if (prefersReduced.matches) draw2DFrame(performance.now());
      else startLoop();

      return () => {
        stop();
        document.removeEventListener("visibilitychange", onVisibility);
        prefersReduced.removeEventListener("change", onMotion);
        window.removeEventListener("pointermove", onMove);
        ro.disconnect();
      };
    };

    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      premultipliedAlpha: false,
    });
    if (!gl) {
      return start2DFallback();
    }

    const vs = createShader(gl, gl.VERTEX_SHADER, VERT);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, FRAG);
    const program = vs && fs ? gl.createProgram() : null;

    if (!vs || !fs || !program) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      return start2DFallback();
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return start2DFallback();
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPosition = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    const uResolution = gl.getUniformLocation(program, "u_resolution");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uIntensity = gl.getUniformLocation(program, "u_intensity");
    const uMobile = gl.getUniformLocation(program, "u_mobile");

    let width = 0;
    let height = 0;
    let isMobile = false;

    const resize = () => {
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;
      isMobile = cw < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      width = Math.max(1, cw);
      height = Math.max(1, ch);
      const w = Math.max(1, Math.floor(width * dpr));
      const h = Math.max(1, Math.floor(height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    let targetX = 0.5;
    let targetY = 0.5;
    let mouseX = 0.5;
    let mouseY = 0.5;
    let targetIntensity = 0.35;
    let intensity = 0.35;
    let lastMove = performance.now();

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      targetX = (e.clientX - rect.left) / Math.max(rect.width, 1);
      targetY = 1.0 - (e.clientY - rect.top) / Math.max(rect.height, 1);
      targetIntensity = 1.0;
      lastMove = performance.now();
    };

    const handlePointerLeave = () => {
      targetIntensity = 0.25;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    let raf = 0;
    const start = performance.now();
    let running = false;

    const drawFrame = (now: number) => {
      const t = (now - start) / 1000;

      if (isMobile) {
        // Keep focus calm and centered on mobile so text stays easy to read
        targetX = 0.5 + Math.cos(t * 0.14) * 0.06;
        targetY = 0.52 + Math.sin(t * 0.12) * 0.05;
        targetIntensity = 0.22;
      } else {
        const idle = (now - lastMove) / 1000;
        if (idle > 1.2) {
          targetX = 0.5 + Math.cos(t * 0.25) * 0.18 + Math.sin(t * 0.11) * 0.06;
          targetY = 0.5 + Math.sin(t * 0.22) * 0.14 + Math.cos(t * 0.09) * 0.05;
          targetIntensity = 0.45;
        }
      }

      mouseX += (targetX - mouseX) * 0.045;
      mouseY += (targetY - mouseY) * 0.045;
      intensity += (targetIntensity - intensity) * 0.04;

      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform1f(uTime, t);
      gl.uniform2f(uMouse, mouseX, mouseY);
      gl.uniform1f(uIntensity, intensity);
      gl.uniform1f(uMobile, isMobile ? 1.0 : 0.0);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const render = (now: number) => {
      if (!running) return;
      drawFrame(now);
      raf = requestAnimationFrame(render);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const startLoop = () => {
      if (running || prefersReduced.matches) return;
      running = true;
      raf = requestAnimationFrame(render);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stop();
      } else if (!prefersReduced.matches) {
        startLoop();
      }
    };

    const handleMotionChange = () => {
      if (prefersReduced.matches) {
        stop();
        drawFrame(performance.now());
      } else if (!document.hidden) {
        startLoop();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    prefersReduced.addEventListener("change", handleMotionChange);

    if (prefersReduced.matches) {
      drawFrame(performance.now());
    } else {
      startLoop();
    }

    return () => {
      stop();
      document.removeEventListener("visibilitychange", handleVisibility);
      prefersReduced.removeEventListener("change", handleMotionChange);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      ro.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}