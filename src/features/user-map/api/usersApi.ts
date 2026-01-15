import type { RawUser } from "../types/user";

export async function fetchUsers(signal?: AbortSignal): Promise<RawUser[]> {
  const res = await fetch("/mock/users.json", { signal });

  if (!res.ok) {
    throw new Error(`Failed to fetch users: ${res.status}`);
  }

  const raw = await res.json();

  const arr: RawUser[] = Array.isArray(raw)
    ? raw
    : Array.isArray(raw?.users)
      ? raw.users
      : [];

  return arr;
}
