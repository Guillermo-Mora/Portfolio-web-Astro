function formatTime(element: HTMLElement, now: Date): void {
  const timeZone = element.dataset.timezone || "Europe/Madrid";
  const locale = element.dataset.locale === "es" ? "es-ES" : "en-GB";

  try {
    element.textContent = new Intl.DateTimeFormat(locale, {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      hourCycle: "h23",
    }).format(now);
    element.setAttribute("datetime", now.toISOString());
  } catch {
    element.textContent = "--:--:--";
  }
}

export function initClocks(): void {
  const clocks = Array.from(
    document.querySelectorAll<HTMLElement>("[data-clock]"),
  );
  if (!clocks.length) return;

  let interval: number | undefined;

  const update = () => {
    const now = new Date();
    clocks.forEach((clock) => formatTime(clock, now));
  };

  const start = () => {
    update();
    if (interval === undefined) {
      interval = window.setInterval(update, 1000);
    }
  };

  const stop = () => {
    if (interval !== undefined) {
      window.clearInterval(interval);
      interval = undefined;
    }
  };

  const onVisibilityChange = () => {
    if (document.hidden) {
      stop();
    } else {
      start();
    }
  };

  start();
  document.addEventListener("visibilitychange", onVisibilityChange);

  window.addEventListener(
    "pagehide",
    () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    },
    { once: true },
  );
}
