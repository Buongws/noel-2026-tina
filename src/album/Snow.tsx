import { memo, useEffect, useRef } from 'react';

/**
 * Mỗi bông tuyết là một điểm, đường rơi tính hẳn trong shader. Mỗi khung hình JS chỉ gửi
 * thời gian và gió rồi vẽ một lệnh, nên vài trăm bông vẫn không đụng tới việc lướt trang.
 */
const VERTEX = `
attribute vec4 seed;
uniform float time, wind, dpr, fade;
uniform vec2 size;
varying float alpha, soft;
void main() {
  float near = seed.z * seed.z * seed.z;
  float fall = seed.y + time * mix(24.0, 105.0, near) / size.y;
  // Mỗi vòng rơi đổi sang cột khác để mắt không thấy lặp.
  float x = fract(seed.x + floor(fall) * 0.618 + wind * mix(0.35, 1.0, near) / size.x);
  x = x * 1.2 - 0.1 + sin(time * mix(0.4, 1.0, seed.w) + seed.w * 40.0) * mix(5.0, 22.0, near) / size.x;
  float y = fract(fall) * 1.14 - 0.07;
  gl_Position = vec4(x * 2.0 - 1.0, 1.0 - y * 2.0, 0.0, 1.0);
  // Vài bông sát ống kính: to, nhoè và trong.
  float close = step(0.975, seed.z);
  gl_PointSize = mix(mix(2.4, 9.0, near), 26.0, close) * dpr;
  alpha = mix(mix(0.5, 0.95, near), 0.3, close);
  alpha *= fade;
  soft = mix(0.22, 0.02, close);
}`;

const FRAGMENT = `
precision mediump float;
varying float alpha, soft;
void main() {
  gl_FragColor = vec4(alpha * smoothstep(0.5, soft, length(gl_PointCoord - 0.5)));
}`;

const LIGHT = 0.4;

function build(gl: WebGLRenderingContext, count: number) {
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, 'seed');
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, Float32Array.from({ length: count * 4 }, Math.random), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const at = (name: string) => gl.getUniformLocation(program, name);
  return { time: at('time'), wind: at('wind'), dpr: at('dpr'), size: at('size'), fade: at('fade') };
}

type Props = {
  /** Trang có ảnh: tuyết thưa và mờ hơn để không che mặt người. */
  light: boolean;
  /** Đang mở bảng che kín màn hình thì ngừng vẽ. */
  paused: boolean;
};

/** Tuyết rơi trên mọi trang, một lớp chung cho cả album. Đưa chuột ngang qua thì tuyết bay theo. */
export const Snow = memo(function Snow({ light, paused }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const want = useRef({ light, paused });
  const wake = useRef<() => void>(undefined);

  useEffect(() => {
    want.current = { light, paused };
    wake.current?.();
  }, [light, paused]);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext('webgl', { antialias: false, depth: false, powerPreference: 'low-power' });
    if (!gl) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const count = Math.round(Math.min(420, Math.max(150, (innerWidth * innerHeight) / 2600)));
    let uniforms = build(gl, count);
    let frame = 0;
    let last = 0;
    let time = 20;
    let wind = 0;
    let gust = 0;
    // 1 là đầy tuyết, về dần LIGHT ở trang có ảnh.
    let much = want.current.light ? LIGHT : 1;

    const draw = () => {
      gl.uniform1f(uniforms.time, time);
      gl.uniform1f(uniforms.wind, wind);
      gl.uniform1f(uniforms.fade, 0.55 + 0.45 * much);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, Math.round(count * much));
    };
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      time += dt;
      much += ((want.current.light ? LIGHT : 1) - much) * Math.min(1, dt * 2.5);
      gust *= Math.exp(-dt * 1.6);
      wind += (9 + 7 * Math.sin(time * 0.23) + gust) * dt;
      draw();
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const start = () => {
      if (frame || calm || want.current.paused) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const fit = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      // Tuyết vốn mềm nên 1,5 điểm ảnh là đủ nét, đỡ hơn nửa công vẽ trên màn hình 3x.
      const dpr = Math.min(1.5, devicePixelRatio);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uniforms.size, w, h);
      gl.uniform1f(uniforms.dpr, dpr);
      draw();
    };

    const resize = new ResizeObserver(fit);
    resize.observe(canvas);
    wake.current = () => {
      if (want.current.paused) return stop();
      if (calm) {
        much = want.current.light ? LIGHT : 1;
        draw();
      }
      start();
    };
    start();

    const onMove = (e: PointerEvent) => {
      gust = Math.max(-260, Math.min(260, gust + e.movementX * 1.4));
    };
    // iPhone hay thu lại WebGL khi app nằm dưới nền: dựng lại khi được trả.
    const onLost = (e: Event) => {
      e.preventDefault();
      stop();
    };
    const onRestored = () => {
      uniforms = build(gl, count);
      fit();
      start();
    };
    addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);
    return () => {
      stop();
      resize.disconnect();
      wake.current = undefined;
      removeEventListener('pointermove', onMove);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
    };
  }, []);

  return <canvas className="snow" ref={ref} aria-hidden="true" />;
});
