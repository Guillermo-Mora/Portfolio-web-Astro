const STORAGE_KEY = "gm-locale";

export function initLanguage(): void {
  const toggles = Array.from(
    document.querySelectorAll<HTMLElement>("[data-locale-toggle]"),
  );
  if (!toggles.length) return;

  const syncHash = () => {
    const hash = window.location.hash;
    toggles.forEach((toggle) => {
      toggle
        .querySelectorAll<HTMLAnchorElement>("a[data-locale-target]")
        .forEach((link) => {
          const base = link.dataset.basePath ?? "/";
          link.setAttribute("href", hash ? `${base}${hash}` : base);
        });
    });
  };

  const storeChoice = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const link = target.closest<HTMLAnchorElement>("a[data-locale-target]");
    if (!link) return;

    const locale = link.dataset.localeTarget;
    if (locale !== "en" && locale !== "es") return;

    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      /* Storage may be unavailable; navigation still works. */
    }
  };

  syncHash();
  window.addEventListener("hashchange", syncHash);
  document.addEventListener("click", storeChoice);

  window.addEventListener(
    "pagehide",
    () => {
      window.removeEventListener("hashchange", syncHash);
      document.removeEventListener("click", storeChoice);
    },
    { once: true },
  );
}
