import { HttpError } from "./security.mjs";

export function createMail(environment = process.env, fetchMail = fetch) {
  const { LINGORA_MAIL_WEBHOOK, LINGORA_MAIL_KEY, LINGORA_PUBLIC_ORIGIN } = environment;
  if (!LINGORA_MAIL_WEBHOOK) return null;
  const endpoint = new URL(LINGORA_MAIL_WEBHOOK);
  if (endpoint.protocol !== "https:" || endpoint.username || endpoint.password || !LINGORA_PUBLIC_ORIGIN) {
    throw new Error("Mail delivery requires an HTTPS webhook, with no embedded credentials, and LINGORA_PUBLIC_ORIGIN.");
  }
  const publicOrigin = new URL(LINGORA_PUBLIC_ORIGIN);
  return async function sendAccountMail(to, purpose, token) {
    const link = new URL("/", publicOrigin);
    link.hash = new URLSearchParams({ accountAction: purpose, token }).toString();
    try {
      const response = await fetchMail(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(LINGORA_MAIL_KEY ? { Authorization: "Bearer " + LINGORA_MAIL_KEY } : {}) },
        body: JSON.stringify({ to, purpose, link: link.href }),
        signal: AbortSignal.timeout(10000),
        redirect: "error",
      });
      await response.body?.cancel();
      if (!response.ok) throw new Error("Webhook returned an error.");
    } catch {
      throw new HttpError(503, "Account email delivery is temporarily unavailable.");
    }
  };
}
