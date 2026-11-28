type Cleanup = () => void;

function splitHeading(heading: HTMLElement): void {
  if (heading.dataset.splitReady === "true") return;
  if (heading.querySelector("a, span, em, strong, code, br")) return;

  const text = heading.textContent?.replace(/\s+/g, " ").trim() ?? "";
  if (!text) return;

  heading.setAttribute("aria-label", text);
  heading.textContent = "";

  const fragment = document.createDocumentFragment();
  const words = text.split(" ");

  words.forEach((word, index) => {
    const outer = document.createElement("span");
    outer.className = "split-word";
    outer.setAttribute("aria-hidden", "true");

    const inner = document.createElement("span");
    inner.className = "split-word-inner";
    inner.textContent = word;
    outer.appendChild(inner);
    fragment.appendChild(outer);

    if (index < words.length - 1) {
      fragment.appendChild(document.createTextNode(" "));
    }
  });

  heading.appendChild(fragment);
  heading.dataset.splitReady = "true";
}

export async function initMotion(): Promise<void> {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let gsap: typeof import("gsap").gsap;
  let ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;

  try {
    const [gsapModule, scrollTriggerModule] = await Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger"),
    ]);
    gsap = gsapModule.gsap;
    ScrollTrigger = scrollTriggerModule.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);
  } catch {
    return;
  }

  const cleanups: Cleanup[] = [];

  document.querySelectorAll<HTMLElement>("[data-split]").forEach(splitHeading);

  const hero = document.querySelector<HTMLElement>("[data-hero]");

  if (hero) {
    const words = hero.querySelectorAll(".split-word-inner");
    const introItems = hero.querySelectorAll(
      ".hero__eyebrow, .hero__availability, .hero__intro, .hero__actions, .hero__system",
    );

    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

    if (words.length) {
      intro.from(words, {
        yPercent: 115,
        duration: 0.9,
        stagger: 0.055,
      });
    }

    if (introItems.length) {
      intro.from(
        introItems,
        {
          y: 18,
          opacity: 0,
          duration: 0.75,
          stagger: 0.07,
        },
        words.length ? "-=0.65" : 0,
      );
    }

    cleanups.push(() => intro.kill());
  }

  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
    const animation = gsap.from(element, {
      y: 28,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: "top 88%",
        once: true,
      },
    });
    cleanups.push(() => animation.kill());
  });

  document.querySelectorAll<HTMLElement>("[data-split]").forEach((heading) => {
    if (heading.closest("[data-hero]")) return;

    const words = heading.querySelectorAll(".split-word-inner");
    if (!words.length) return;

    const animation = gsap.from(words, {
      yPercent: 115,
      duration: 0.8,
      stagger: 0.04,
      ease: "power3.out",
      scrollTrigger: {
        trigger: heading,
        start: "top 88%",
        once: true,
      },
    });
    cleanups.push(() => animation.kill());
  });

  if (window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((button) => {
      const strength = 7;

      const move = (event: MouseEvent) => {
        const rect = button.getBoundingClientRect();
        const x = ((event.clientX - rect.left - rect.width / 2) / rect.width) * strength;
        const y = ((event.clientY - rect.top - rect.height / 2) / rect.height) * strength;
        gsap.to(button, { x, y, duration: 0.3, ease: "power2.out" });
      };

      const reset = () => {
        gsap.to(button, { x: 0, y: 0, duration: 0.45, ease: "power3.out" });
      };

      button.addEventListener("mousemove", move);
      button.addEventListener("mouseleave", reset);
      button.addEventListener("blur", reset);

      cleanups.push(() => {
        button.removeEventListener("mousemove", move);
        button.removeEventListener("mouseleave", reset);
        button.removeEventListener("blur", reset);
        gsap.set(button, { clearProps: "transform" });
      });
    });
  }

  const onVisibilityChange = () => {
    if (document.hidden) {
      gsap.globalTimeline.pause();
    } else {
      gsap.globalTimeline.resume();
    }
  };

  document.addEventListener("visibilitychange", onVisibilityChange);

  const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const onReduceChange = () => {
    if (!reduceQuery.matches) return;
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    gsap.set("[data-reveal], .split-word-inner", { clearProps: "all" });
  };
  reduceQuery.addEventListener("change", onReduceChange);

  const cleanup = () => {
    cleanups.forEach((fn) => fn());
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    gsap.globalTimeline.resume();
    document.removeEventListener("visibilitychange", onVisibilityChange);
    reduceQuery.removeEventListener("change", onReduceChange);
  };

  window.addEventListener("pagehide", cleanup, { once: true });
  document.addEventListener("astro:before-swap", cleanup, { once: true });
}
