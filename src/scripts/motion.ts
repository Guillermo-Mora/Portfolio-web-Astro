type Cleanup = () => void;

export function initMotion(): void {
  const cleanups: Cleanup[] = [];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  const appbar = document.querySelector<HTMLElement>("[data-appbar]");
  if (appbar) {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        appbar.classList.toggle("is-scrolled", window.scrollY > 6);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    });
  }

  if (!reduce && finePointer) {
    document
      .querySelectorAll<HTMLElement>("[data-magnetic]")
      .forEach((button) => {
        const strength = 5;
        let frame = 0;
        let targetX = 0;
        let targetY = 0;

        const render = () => {
          frame = 0;
          button.style.transform = `translate(${targetX}px, ${targetY}px)`;
        };

        const move = (event: PointerEvent) => {
          const rect = button.getBoundingClientRect();
          targetX =
            ((event.clientX - rect.left - rect.width / 2) / rect.width) *
            strength;
          targetY =
            ((event.clientY - rect.top - rect.height / 2) / rect.height) *
            strength;
          if (!frame) frame = window.requestAnimationFrame(render);
        };

        const reset = () => {
          targetX = 0;
          targetY = 0;
          if (!frame) frame = window.requestAnimationFrame(render);
        };

        button.addEventListener("pointermove", move);
        button.addEventListener("pointerleave", reset);
        button.addEventListener("blur", reset);

        cleanups.push(() => {
          window.cancelAnimationFrame(frame);
          button.removeEventListener("pointermove", move);
          button.removeEventListener("pointerleave", reset);
          button.removeEventListener("blur", reset);
          button.style.removeProperty("transform");
        });
      });
  }

  const cleanup = () => {
    cleanups.forEach((fn) => fn());
  };

  window.addEventListener("pagehide", cleanup, { once: true });
  document.addEventListener("astro:before-swap", cleanup, { once: true });
}
