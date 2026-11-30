const SEED_KEY = "gm-seed";
const THEME_KEY = "gm-theme";
const THEME_COLOR_SELECTOR = 'meta[name="theme-color"]';

type Theme = "light" | "dark";

const root = document.documentElement;

function readStored(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStored(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* Storage is optional; the interface still works for this visit. */
  }
}

function normalizeSeed(value: string | null | undefined): string | null {
  if (!value) return null;
  const seed = value.trim();
  return /^#[0-9a-f]{6}$/i.test(seed) ? seed : null;
}

function currentTheme(): Theme {
  return root.dataset.theme === "dark" ? "dark" : "light";
}

/* Resolve a CSS variable to a concrete rgb() string for the theme-color meta. */
let probe: HTMLElement | null = null;

function resolveColor(variable: string): string {
  if (!probe) {
    probe = document.createElement("span");
    probe.setAttribute("aria-hidden", "true");
    probe.style.cssText =
      "position:absolute;width:0;height:0;pointer-events:none;visibility:hidden;";
    document.body.appendChild(probe);
  }

  probe.style.backgroundColor = `var(${variable})`;
  const resolved = window.getComputedStyle(probe).backgroundColor;
  return resolved && resolved !== "rgba(0, 0, 0, 0)" ? resolved : "";
}

function syncThemeColor(): void {
  const meta = document.querySelector<HTMLMetaElement>(THEME_COLOR_SELECTOR);
  if (!meta) return;
  const surface = resolveColor("--surface");
  if (surface) meta.setAttribute("content", surface);
}

function syncThemeControls(theme: Theme): void {
  document
    .querySelectorAll<HTMLElement>("[data-theme-toggle]")
    .forEach((button) => {
      const label =
        theme === "dark" ? button.dataset.labelLight : button.dataset.labelDark;
      if (label) button.setAttribute("aria-label", label);
      button.setAttribute("aria-pressed", String(theme === "dark"));
    });
}

function applyTheme(theme: Theme, persist: boolean): void {
  root.dataset.theme = theme;
  if (persist) writeStored(THEME_KEY, theme);
  syncThemeControls(theme);
  syncThemeColor();
}

function applySeed(seed: string, label: string | undefined, persist: boolean): void {
  root.style.setProperty("--seed", seed);
  if (persist) writeStored(SEED_KEY, seed);

  document
    .querySelectorAll<HTMLElement>("[data-seed-option]")
    .forEach((button) => {
      const optionSeed = normalizeSeed(button.dataset.seed);
      const active =
        optionSeed?.toLowerCase() === seed.toLowerCase() ? "true" : "false";
      button.setAttribute("aria-pressed", active);
      button.classList.toggle("is-active", active === "true");
    });

  const status = document.querySelector<HTMLElement>("[data-palette-status]");
  if (status && label) {
    const suffix = status.dataset.applied ?? "palette applied";
    status.textContent = `${label} — ${suffix}`;
  }

  syncThemeColor();
}

function closePaletteMenus(): void {
  document.querySelectorAll<HTMLDetailsElement>("[data-palette]").forEach((menu) => {
    menu.open = false;
  });
}

export function initTheme(): void {
  /* The head script already set data-theme and a stored seed before paint. */
  applyTheme(currentTheme(), false);

  const storedSeed = normalizeSeed(readStored(SEED_KEY));
  if (storedSeed) {
    const matching = document.querySelector<HTMLElement>(
      `[data-seed-option][data-seed="${storedSeed.toLowerCase()}"]`,
    );
    applySeed(storedSeed, matching?.dataset.seedLabel, false);
  } else {
    const initial = document.querySelector<HTMLElement>(
      '[data-seed-option][aria-pressed="true"]',
    );
    if (initial) {
      syncThemeColor();
    }
  }

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const themeButton = target.closest<HTMLElement>("[data-theme-toggle]");
    if (themeButton) {
      const next: Theme = currentTheme() === "dark" ? "light" : "dark";
      applyTheme(next, true);
      return;
    }

    const seedButton = target.closest<HTMLElement>("[data-seed-option]");
    if (seedButton) {
      const seed = normalizeSeed(seedButton.dataset.seed);
      if (seed) {
        applySeed(seed, seedButton.dataset.seedLabel, true);
        closePaletteMenus();
      }
      return;
    }

    if (!target.closest("[data-palette]")) {
      closePaletteMenus();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closePaletteMenus();
  });

  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const onSystemChange = (event: MediaQueryListEvent) => {
    if (readStored(THEME_KEY)) return;
    applyTheme(event.matches ? "dark" : "light", false);
  };

  if (typeof system.addEventListener === "function") {
    system.addEventListener("change", onSystemChange);
  }
}
