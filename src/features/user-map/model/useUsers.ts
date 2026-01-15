import { useEffect, useState } from "react";
import type { User } from "../types/user";
import { fetchUsers } from "../api/usersApi";
import { normalizeUser } from "../lib/normalizeUser";

function isAbortError(err: unknown): boolean {
  return (
    err instanceof DOMException && err.name === "AbortError"
  );
}

function getErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  return "Unknown error";
}

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      try {
        setLoading(true);
        setError(null);

        const raw = await fetchUsers(controller.signal);

        const normalized = raw
          .map(normalizeUser)
          .filter((u): u is User => !!u);

        setUsers(normalized);
      } catch (e: unknown) {
        if (isAbortError(e)) return;

        console.error("Failed to load users", e);
        setError(getErrorMessage(e) || "Failed to load users");
        setUsers([]);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })();

    return () => controller.abort();
  }, []);

  return { users, loading, error };
}
