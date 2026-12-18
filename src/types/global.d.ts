// Global typings for client-side state shared between Astro components.
// Layout.astro exposes the merged translation dictionary here and
// ContactForm.astro reads it.

interface Window {
  __sabatechTranslations?: Record<string, Record<string, string>>;
}
