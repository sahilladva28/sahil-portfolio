const BASE = "/api";

export async function trackEvent(
  event: "page_view" | "resume_click" | "contact_submit",
  extra?: { name?: string; email?: string; message?: string }
) {
  try {
    await fetch(`${BASE}/track`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event,
        referrer: document.referrer || "",
        ...extra,
      }),
      keepalive: true,
    });
  } catch {
    // silently fail — never block UX for analytics
  }
}
