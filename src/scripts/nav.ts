export function initNav(): void {
  const links = Array.from(
    document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]"),
  );
  if (!links.length) return;

  const ids = Array.from(
    new Set(
      links
        .map((link) => link.getAttribute("href"))
        .filter((href): href is string => Boolean(href?.startsWith("#")))
        .map((href) => href.slice(1)),
    ),
  );

  const sections = ids
    .map((id) => ({ id, element: document.getElementById(id) }))
    .filter(
      (section): section is { id: string; element: HTMLElement } =>
        section.element !== null,
    );

  if (!sections.length) return;

  let frame = 0;

  const update = () => {
    const probe = window.scrollY + window.innerHeight * 0.35;
    let activeId = "";

    sections.forEach(({ id, element }) => {
      const top = element.getBoundingClientRect().top + window.scrollY;
      if (probe >= top) activeId = id;
    });

    const atBottom =
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 8;
    if (atBottom) activeId = sections[sections.length - 1]?.id ?? activeId;

    links.forEach((link) => {
      if (activeId && link.getAttribute("href") === `#${activeId}`) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const onScroll = () => {
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  };

  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  window.addEventListener(
    "pagehide",
    () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    },
    { once: true },
  );
}
