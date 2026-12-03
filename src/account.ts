import { useEffect, useRef, useState } from "react";

export type Account = { id: string; name: string; email: string; emailVerified?: boolean; authMethod?: "google" | "password" };
export type Progress<T> = { state: T | null; revision: number };
type ProgressCache<T> = Progress<T> & { dirty?: boolean };
const markerKey = "lingora-last-account";

type Sync = "idle" | "saving" | "saved" | "offline" | "conflict";

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export async function api<T>(path: string, options: RequestInit = {}, accountId?: string): Promise<T> {
  const response = await fetch("/api" + path, {
    ...options,
    headers: { Accept: "application/json", ...(options.body ? { "Content-Type": "application/json" } : {}), ...(accountId ? { "X-Lingora-Account": accountId } : {}), ...options.headers },
    credentials: "same-origin",
  });
  if (response.status === 204 || response.status === 202) return undefined as T;
  const data = await response.json().catch(() => null);
  if (!response.ok || data === null) {
    throw new ApiError(response.status, data?.error?.message ?? (typeof data?.error === "string" ? data.error : data?.message) ?? "Lingora server is unavailable.");
  }
  return data as T;
}

export function readLocal<T>(key: string) {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null") as T | null;
  } catch {
    return null;
  }
}

function writeLocal<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Learning can continue when browser storage is unavailable.
  }
}

export function forgetLastAccount() {
  try { localStorage.removeItem(markerKey); } catch { /* Storage can be disabled. */ }
}

export function isUnreachable(error: unknown) {
  return error instanceof TypeError || (error instanceof DOMException && error.name === "AbortError") ||
    (error instanceof ApiError && error.status >= 500);
}

export function useAccountProgress<T>(state: T) {
  const [account, setAccount] = useState<Account | null>(null);
  const [sync, setSync] = useState<Sync>("idle");
  const revision = useRef(0);
  const lastSaved = useRef("");
  const latest = useRef(state);
  const current = useRef<Account | null>(null);
  const problem = useRef<"conflict" | "offline" | null>(null);
  const saving = useRef<Promise<void> | null>(null);
  latest.current = state;

  function accept(user: Account, remote: Progress<T>) {
    const local = readLocal<ProgressCache<T>>(accountKey(user));
    const conflict = !!(local?.state && local.dirty && local.revision !== remote.revision);
    const useLocal = local?.state && (conflict || local.revision === remote.revision);
    const next = useLocal ? local.state : remote.state;
    revision.current = conflict ? local.revision : remote.revision;
    lastSaved.current = JSON.stringify(remote.state);
    current.current = user;
    writeLocal(markerKey, user);
    problem.current = conflict ? "conflict" : null;
    setAccount(user);
    setSync(conflict ? "conflict" : "idle");
    return next;
  }

  function acceptOffline(expectedId?: string) {
    const user = readLocal<Account>(markerKey);
    if (!user || (expectedId && user.id !== expectedId)) return null;
    const local = readLocal<ProgressCache<T>>(accountKey(user));
    if (!local?.state) return null;
    current.current = user;
    revision.current = local.revision;
    lastSaved.current = local.dirty ? "" : JSON.stringify(local.state);
    problem.current = "offline";
    setAccount(user);
    setSync("offline");
    return { user, state: local.state };
  }

  function flush() {
    if (saving.current) return saving.current;
    const user = current.current;
    if (!user || problem.current) return Promise.resolve();

    saving.current = (async () => {
      let payload = latest.current;
      while (current.current === user && JSON.stringify(payload) !== lastSaved.current) {
        setSync("saving");
        try {
          const response = await api<Progress<T>>("/progress", {
            method: "PUT",
            body: JSON.stringify({ state: payload, revision: revision.current }),
          }, user.id);
          revision.current = response.revision;
          lastSaved.current = JSON.stringify(payload);
          writeLocal(accountKey(user), { state: latest.current, revision: revision.current, dirty: JSON.stringify(latest.current) !== lastSaved.current });
          setSync("saved");
        } catch (error) {
          problem.current = error instanceof ApiError && error.status === 409 ? "conflict" : "offline";
          setSync(problem.current);
          break;
        }
        payload = latest.current;
      }
    })().finally(() => { saving.current = null; });
    return saving.current;
  }

  useEffect(() => {
    if (!account) return;
    writeLocal(accountKey(account), { state, revision: revision.current, dirty: JSON.stringify(state) !== lastSaved.current });
    const timer = window.setTimeout(flush, 250);
    return () => window.clearTimeout(timer);
  }, [state, account]);

  async function reload() {
    const user = current.current;
    if (!user) return null;
    const remote = await api<Progress<T>>("/progress", {}, user.id);
    writeLocal(accountKey(user), remote);
    return accept(user, remote);
  }

  async function retry() {
    const user = current.current;
    if (!user) return false;
    if (problem.current !== "offline") return true;
    try {
      const restored = await api<{ user: Account | null }>("/auth/session");
      if (current.current !== user) return true;
      if (restored.user?.id !== user.id) {
        clearAccount();
        return false;
      }
      const remote = await api<Progress<T>>("/progress", {}, user.id);
      if (current.current !== user) return true;
      if (remote.revision !== revision.current) {
        problem.current = "conflict";
        setSync("conflict");
        return true;
      }
      problem.current = null;
      await flush();
      if (!problem.current) setSync("saved");
      return true;
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        clearAccount();
        return false;
      }
      return true;
    }
  }

  async function logout() {
    await flush();
    await api<void>("/auth/logout", { method: "POST" });
    clearAccount();
  }

  function clearAccount() {
    current.current = null;
    forgetLastAccount();
    setAccount(null);
    setSync("idle");
  }

  async function deleteAccount(password: string) {
    const user = current.current;
    if (!user) return;
    await flush();
    await api<void>("/account", { method: "DELETE", body: JSON.stringify({ password }) }, user.id);
    try { localStorage.removeItem(accountKey(user)); } catch { /* Storage can be disabled. */ }
    clearAccount();
  }

  return { account, sync, accept, acceptOffline, reload, retry, logout, deleteAccount, clearAccount };
}

function accountKey(user: Account) {
  return "lingora-account-" + user.id;
}

