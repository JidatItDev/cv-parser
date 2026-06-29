export const APP_NAME = "CV Sense";
export const APP_TAGLINE = "Intelligent Recruitment Platform";

export const BRAND_STORAGE_KEYS = {
  title: "cvsense_brand_title",
  subtitle: "cvsense_brand_subtitle",
  legacyTitle: "crm_brand_title",
  legacySubtitle: "crm_brand_subtitle",
} as const;

const LEGACY_TITLES = new Set([
  "Headhunter CRM",
  "Headhunter CRM Demo",
  "CV Parser",
  "cv-parser",
]);

const LEGACY_SUBTITLES = new Set([
  "Professional ATS",
  "Recruitment ATS",
  "Applicant Tracking System",
]);

function normalizeTitle(value: string | null | undefined): string {
  if (!value || LEGACY_TITLES.has(value)) return APP_NAME;
  return value;
}

function normalizeSubtitle(value: string | null | undefined): string {
  if (!value || LEGACY_SUBTITLES.has(value)) return APP_TAGLINE;
  return value;
}

/** Migrate old sidebar branding stored under legacy localStorage keys. */
export function migrateLegacyBranding(): void {
  try {
    const legacyTitle = localStorage.getItem(BRAND_STORAGE_KEYS.legacyTitle);
    const legacySubtitle = localStorage.getItem(BRAND_STORAGE_KEYS.legacySubtitle);
    const currentTitle = localStorage.getItem(BRAND_STORAGE_KEYS.title);
    const currentSubtitle = localStorage.getItem(BRAND_STORAGE_KEYS.subtitle);

    if (!currentTitle && legacyTitle) {
      localStorage.setItem(BRAND_STORAGE_KEYS.title, normalizeTitle(legacyTitle));
      localStorage.removeItem(BRAND_STORAGE_KEYS.legacyTitle);
    } else if (currentTitle) {
      localStorage.setItem(BRAND_STORAGE_KEYS.title, normalizeTitle(currentTitle));
    }

    if (!currentSubtitle && legacySubtitle) {
      localStorage.setItem(BRAND_STORAGE_KEYS.subtitle, normalizeSubtitle(legacySubtitle));
      localStorage.removeItem(BRAND_STORAGE_KEYS.legacySubtitle);
    } else if (currentSubtitle) {
      localStorage.setItem(BRAND_STORAGE_KEYS.subtitle, normalizeSubtitle(currentSubtitle));
    }
  } catch {
    /* ignore storage errors */
  }
}

export function getStoredBrandTitle(): string {
  const stored =
    localStorage.getItem(BRAND_STORAGE_KEYS.title) ||
    localStorage.getItem(BRAND_STORAGE_KEYS.legacyTitle);
  return normalizeTitle(stored);
}

export function getStoredBrandSubtitle(): string {
  const stored =
    localStorage.getItem(BRAND_STORAGE_KEYS.subtitle) ||
    localStorage.getItem(BRAND_STORAGE_KEYS.legacySubtitle);
  return normalizeSubtitle(stored);
}
