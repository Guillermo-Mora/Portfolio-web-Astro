export type AnalyticsEvent =
  | "cv_download"
  | "email_copy"
  | "outbound_click"
  | "language_switch";

export interface AnalyticsParams {
  locale?: string;
  file?: string;
  link_category?: string;
  project?: string;
  from?: string;
  to?: string;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(
  name: AnalyticsEvent,
  params: AnalyticsParams = {},
): void {
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", name, params);
    }
  } catch {
    /* Analytics is best-effort and must never block the interface. */
  }
}

function paramsFromElement(element: HTMLElement): AnalyticsParams {
  const params: AnalyticsParams = {};
  const { locale, file, linkCategory, project, from, to } = element.dataset;

  if (locale) params.locale = locale;
  if (file) params.file = file;
  if (linkCategory) params.link_category = linkCategory;
  if (project) params.project = project;
  if (from) params.from = from;
  if (to) params.to = to;

  return params;
}

async function copyEmail(button: HTMLElement): Promise<void> {
  const email = button.dataset.copyEmail;
  if (!email) return;

  const status = document.querySelector<HTMLElement>("[data-copy-status]");
  const successLabel = button.dataset.copiedLabel ?? "Copied";
  const errorLabel = button.dataset.errorLabel ?? "Could not copy";
  const locale = button.dataset.locale;

  try {
    await navigator.clipboard.writeText(email);
    if (status) {
      status.textContent = successLabel;
      status.dataset.state = "success";
    }
    trackEvent("email_copy", locale ? { locale } : {});
  } catch {
    if (status) {
      status.textContent = errorLabel;
      status.dataset.state = "error";
    }
  }

  window.setTimeout(() => {
    if (status) {
      status.textContent = "";
      delete status.dataset.state;
    }
  }, 2600);
}

export function initAnalytics(): void {
  document.addEventListener(
    "click",
    (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const copyButton = target.closest<HTMLElement>("[data-copy-email]");
      if (copyButton) {
        void copyEmail(copyButton);
        return;
      }

      const tracked = target.closest<HTMLElement>("[data-event]");
      if (!tracked) return;

      const name = tracked.dataset.event as AnalyticsEvent | undefined;
      if (!name) return;

      trackEvent(name, paramsFromElement(tracked));
    },
    { capture: true },
  );
}
