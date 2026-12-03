import { useEffect, useState } from "react";

export function GoogleSignIn() {
  const [enabled, setEnabled] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/auth/options", { cache: "no-store", signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((options) => setEnabled(options?.googleSignIn === true))
      .catch(() => {});
    const fragment = new URLSearchParams(window.location.hash.slice(1));
    const failure = fragment.get("googleSignInError");
    if (failure) {
      setError(failure.slice(0, 200));
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    return () => controller.abort();
  }, []);

  if (!enabled && !error) return null;
  return (
    <>
      {error && <p className="auth-error" role="alert">{error}</p>}
      {enabled && <a className="secondary-button" href="/api/auth/google/start">Continue with Google</a>}
    </>
  );
}
