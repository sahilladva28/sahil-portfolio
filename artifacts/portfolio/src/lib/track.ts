const BASE = "/api";

export async function trackEvent(
  event: "page_view" | "resume_click" | "contact_submit",
  extra?: { name?: string; email?: string; message?: string }
) {
  try {
    const response = await fetch(`${BASE}/track`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event,
        referrer: document.referrer || "",
        ...extra,
      }),
      keepalive: true,
    });

    if (!response.ok) {
      throw new Error(`Track request failed: ${response.status}`);
    }

    return true;
  } catch {
    return false;
  }
}
