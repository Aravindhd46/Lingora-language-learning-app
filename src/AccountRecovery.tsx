import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { api } from "./account";

type AccountAction = { kind: "reset" | "verify"; token: string };

export function readAccountAction(): AccountAction | null {
  if (typeof location === "undefined") return null;
  const parameters = new URLSearchParams(location.hash.slice(1));
  const kind = parameters.get("accountAction");
  const token = parameters.get("token");
  return (kind === "reset" || kind === "verify") && token ? { kind, token } : null;
}

export function AccountRecovery({ action, onBack }: { action: AccountAction | null; onBack: (success: boolean) => void }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [busy, setBusy] = useState(false);
  const [emailDelivery, setEmailDelivery] = useState<boolean | null>(action ? true : null);

  useEffect(() => {
    if (action) return;
    const controller = new AbortController();
    api<{ emailDelivery: boolean }>("/auth/options", { signal: controller.signal })
      .then((options) => setEmailDelivery(options.emailDelivery))
      .catch(() => { if (!controller.signal.aborted) setEmailDelivery(false); });
    return () => controller.abort();
  }, [action]);

  async function submit() {
    if (busy || !emailDelivery) return;
    setBusy(true);
    setError("");
    try {
      const path = action?.kind === "verify" ? "/auth/verify" : action ? "/auth/reset" : "/auth/request-reset";
      const body = action?.kind === "verify"
        ? { token: action.token }
        : action ? { token: action.token, password: value } : { email: value.trim() };
      await api(path, { method: "POST", body: JSON.stringify(body) });
      setSuccess(true);
      setValue("");
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : "The account request was unsuccessful.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="screen auth-screen">
      <button type="button" className="back-button" disabled={busy} onClick={() => onBack(success)} aria-label="Back to account access"><ArrowLeft /></button>
      <h1>{action?.kind === "verify" ? "Verify your email" : "Reset your password"}</h1>
      {success ? (
        <p role="status">{action?.kind === "verify"
          ? "Email verified."
          : action ? "Password updated. Sign in with your new password."
          : "If an account exists for that email, check your inbox for the reset link."}</p>
      ) : emailDelivery === null ? (
        <p role="status">Checking email availability.</p>
      ) : emailDelivery === false ? (
        <p role="status">Password reset email is unavailable on this server.</p>
      ) : (
        <form className="form-stack" onSubmit={(event) => { event.preventDefault(); void submit(); }}>
          {action?.kind !== "verify" && (
            <label>
              {action ? "New password" : "Account email address"}
              <input required type={action ? "password" : "email"} autoComplete={action ? "new-password" : "email"}
                minLength={action ? 12 : undefined} maxLength={action ? 128 : 254}
                value={value} onChange={(event) => setValue(event.target.value)} />
            </label>
          )}
          {error && <p role="alert" className="form-error">{error}</p>}
          <button className="primary-button" disabled={busy}>
            {busy ? "Please wait" : action?.kind === "verify" ? "Verify email" : action ? "Set new password" : "Send reset link"}
          </button>
        </form>
      )}
    </main>
  );
}
