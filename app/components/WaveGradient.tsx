import { useEffect, useRef, useState } from "react";
import styles from "./WaveGradient.module.css";

/**
 * Animated silky wave gradient (WebGL), recreating the Framer "Wave Gradient"
 * shader from the live site. Settings mirror Framer's panel.
 *
 * - Renders the `fallback` (a still frame) until WebGL is ready, and keeps it
 *   if WebGL is unavailable.
 * - Pauses when off-screen or in a background tab.
 * - Under prefers-reduced-motion it draws a single, static frame.
 */
export type WaveSettings = {
  colors: [string, string, string, string];
  /** Page background the left edge fades into. */
  background: string;
  seed: number;
  speed: number;
  freqX: number;
  freqY: number;
  angle: number;
  amplitude: number;
  softness: number;
  blend: number;
};

export const ABOUT_WAVE: WaveSettings = {
  colors: ["#FCFCFC", "#E0E0E0", "#E0E0E0", "#BDBDBD"],
  background: "#FCFCFC",
  seed: 34,
  speed: 0.33,
  freqX: 1,
  freqY: 6,
  angle: -30,
  amplitude: 3,
  softness: 2,
  blend: 1,
};

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uC0, uC1, uC2, uC3, uBg;
uniform float uSeed, uFx, uFy, uAngle, uAmp, uSoft, uBlend;

float height(vec2 p) {
  float a = radians(uAngle);
  float px = p.x * cos(a) - p.y * sin(a);
  float py = p.x * sin(a) + p.y * cos(a);
  float s = uSeed * 0.1;
  float t = uTime;
  float w = sin(px * uFx * 1.1 + t + s) * 0.6
          + sin(px * uFx * 0.7 - t * 0.8 + s * 1.7) * 0.3
          + sin(px * uFx * 1.9 + t * 0.5 + s * 2.3) * 0.1;
  return sin(py * uFy * 0.22 + w * uAmp * 0.45);
}

vec3 ramp(float v) {
  float w = 1.0 / 3.0;
  float k = w * 0.25 * uSoft;
  vec3 c = uC0;
  c = mix(c, uC1, smoothstep(w - k, w + k, v));
  c = mix(c, uC2, smoothstep(2.0 * w - k, 2.0 * w + k, v));
  c = mix(c, uC3, smoothstep(1.0 - k, 1.0 + k, v));
  return c;
}

void main() {
  // Aspect-correct coordinates in units of the canvas height, y down.
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uRes.y;
  float e = 1.5 / uRes.y;
  float h = height(p);
  float hx = (height(p + vec2(e, 0.0)) - h) / e;
  float hy = (height(p + vec2(0.0, e)) - h) / e;
  vec3 n = normalize(vec3(-hx * 1.6, -hy * 1.6, 1.0));
  vec3 L = normalize(vec3(-0.4, -0.6, 0.7));
  float diff = clamp(dot(n, L), 0.0, 1.0);
  float spec = pow(clamp(dot(reflect(-L, n), vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 24.0);
  float v = 0.5 + 0.5 * h;
  vec3 base = ramp(pow(1.0 - v, 12.0));
  float shade = 0.95 + 0.08 * diff;
  vec3 col = clamp(mix(base, base * shade + spec * 0.2, uBlend), 0.0, 1.0);
  // Fade into the page colour on the left, as the Framer version does.
  col = mix(uBg, col, smoothstep(0.05, 0.55, gl_FragCoord.x / uRes.x));
  gl_FragColor = vec4(col, 1.0);
}
`;

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

type Props = {
  settings?: WaveSettings;
  className?: string;
  /** Static stand-in shown until WebGL is ready (and if it never is). */
  fallback?: React.ReactNode;
};

export function WaveGradient({ settings = ABOUT_WAVE, className, fallback }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(prog, name);
    const [c0, c1, c2, c3] = settings.colors.map(hexToRgb);
    gl.uniform3fv(u("uC0"), c0);
    gl.uniform3fv(u("uC1"), c1);
    gl.uniform3fv(u("uC2"), c2);
    gl.uniform3fv(u("uC3"), c3);
    gl.uniform3fv(u("uBg"), hexToRgb(settings.background));
    gl.uniform1f(u("uSeed"), settings.seed);
    gl.uniform1f(u("uFx"), settings.freqX);
    gl.uniform1f(u("uFy"), settings.freqY);
    gl.uniform1f(u("uAngle"), settings.angle);
    gl.uniform1f(u("uAmp"), settings.amplitude);
    gl.uniform1f(u("uSoft"), settings.softness);
    gl.uniform1f(u("uBlend"), settings.blend);
    const uRes = u("uRes");
    const uTime = u("uTime");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    let elapsed = 0;
    let last = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(wrap.clientWidth * dpr));
      const h = Math.max(1, Math.round(wrap.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uRes, w, h);
    };

    const draw = () => {
      resize();
      gl.uniform1f(uTime, elapsed * settings.speed);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const loop = (now: number) => {
      elapsed += Math.min(now - last, 100) / 1000;
      last = now;
      draw();
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reduced || raf || !visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    draw();
    setReady(true);
    start();

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(wrap);
    const ro = new ResizeObserver(() => {
      if (!raf) draw();
    });
    ro.observe(wrap);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [settings]);

  return (
    <div ref={wrapRef} className={[styles.wrap, className].filter(Boolean).join(" ")} aria-hidden="true">
      {fallback && <div className={styles.fallback}>{fallback}</div>}
      <canvas ref={canvasRef} className={styles.canvas} data-ready={ready || undefined} />
    </div>
  );
}
