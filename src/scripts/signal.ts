interface WaveState {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D | null;
  accent: string;
  width: number;
  height: number;
  visible: boolean;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function resolveColor(value: string): string {
  if (!value.startsWith("var(")) return value;

  const match = value.match(/var\((--[\w-]+)\)/);
  if (!match) return "#c6f24e";

  const resolved = getComputedStyle(document.documentElement)
    .getPropertyValue(match[1])
    .trim();

  return resolved || "#c6f24e";
}

function sizeCanvas(state: WaveState): void {
  const rect = state.canvas.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  state.width = rect.width;
  state.height = rect.height;
  state.canvas.width = Math.max(1, Math.round(rect.width * dpr));
  state.canvas.height = Math.max(1, Math.round(rect.height * dpr));
  state.ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function draw(state: WaveState, timestamp: number, staticFrame = false): void {
  const { ctx, width, height } = state;
  if (!ctx || width === 0 || height === 0) return;

  ctx.clearRect(0, 0, width, height);

  const maxScroll =
    document.documentElement.scrollHeight - window.innerHeight;
  const progress = staticFrame
    ? 0.16
    : clamp(window.scrollY / Math.max(1, maxScroll), 0, 1);

  const mid = height * 0.52;
  const phase = staticFrame ? 0.7 : timestamp * 0.0009;
  const baseFrequency = 0.012 + progress * 0.022;
  const amplitude = height * (0.17 + progress * 0.08);

  ctx.save();
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = state.accent;
  ctx.shadowColor = state.accent;
  ctx.shadowBlur = 14;
  ctx.globalAlpha = 0.9;

  ctx.beginPath();
  for (let x = 0; x <= width; x += 2) {
    const envelope = Math.sin((x / Math.max(1, width)) * Math.PI);
    const y =
      mid +
      Math.sin(x * baseFrequency + phase) * amplitude * envelope +
      Math.sin(x * baseFrequency * 2.7 + phase * 1.6) * amplitude * 0.18;
    if (x === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.stroke();

  ctx.globalAlpha = 0.22;
  ctx.shadowBlur = 0;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x <= width; x += 3) {
    const envelope = Math.sin((x / Math.max(1, width)) * Math.PI);
    const y =
      mid -
      Math.sin(x * baseFrequency * 0.72 - phase * 0.8) *
        amplitude *
        envelope *
        0.62;
    if (x === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.stroke();

  ctx.restore();
}

export function initSignalWave(): void {
  const canvases = Array.from(
    document.querySelectorAll<HTMLCanvasElement>("[data-signal-wave]"),
  );
  if (!canvases.length) return;

  const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const states: WaveState[] = canvases.map((canvas) => {
    const state: WaveState = {
      canvas,
      ctx: canvas.getContext("2d"),
      accent: resolveColor(canvas.dataset.accent || "#c6f24e"),
      width: 0,
      height: 0,
      visible: false,
    };
    sizeCanvas(state);
    return state;
  });

  let frame = 0;

  const anyVisible = () =>
    !document.hidden && !reduceQuery.matches && states.some((s) => s.visible);

  const tick = (timestamp: number) => {
    if (!anyVisible()) {
      frame = 0;
      return;
    }

    states.forEach((state) => {
      if (state.visible) draw(state, timestamp);
    });
    frame = window.requestAnimationFrame(tick);
  };

  const ensureLoop = () => {
    if (!frame && anyVisible()) {
      frame = window.requestAnimationFrame(tick);
    }
  };

  const stopLoop = () => {
    if (frame) {
      window.cancelAnimationFrame(frame);
      frame = 0;
    }
  };

  const drawStatic = () => {
    states.forEach((state) => draw(state, 0, true));
  };

  const resizeObserver = new ResizeObserver(() => {
    states.forEach((state) => sizeCanvas(state));
    if (reduceQuery.matches) {
      drawStatic();
    } else {
      ensureLoop();
    }
  });

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const state = states.find((item) => item.canvas === entry.target);
        if (!state) return;
        state.visible = entry.isIntersecting;
      });

      if (reduceQuery.matches) {
        drawStatic();
      } else if (states.some((state) => state.visible)) {
        ensureLoop();
      } else {
        stopLoop();
      }
    },
    { rootMargin: "120px 0px", threshold: 0 },
  );

  const onVisibilityChange = () => {
    if (document.hidden) {
      stopLoop();
    } else {
      ensureLoop();
    }
  };

  const onMotionPreferenceChange = () => {
    if (reduceQuery.matches) {
      stopLoop();
      drawStatic();
    } else {
      ensureLoop();
    }
  };

  states.forEach((state) => {
    intersectionObserver.observe(state.canvas);
    resizeObserver.observe(state.canvas);
  });

  if (reduceQuery.matches) {
    drawStatic();
  }

  document.addEventListener("visibilitychange", onVisibilityChange);
  reduceQuery.addEventListener("change", onMotionPreferenceChange);

  window.addEventListener(
    "pagehide",
    () => {
      stopLoop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reduceQuery.removeEventListener("change", onMotionPreferenceChange);
    },
    { once: true },
  );
}
