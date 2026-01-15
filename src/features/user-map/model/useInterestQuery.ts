import { useMemo, useState } from "react";
import type { User } from "../types/user";

export function useInterestQuery(users: User[]) {
  const [query, setQuery] = useState("");

  const visibleUsers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => (u.interest ?? "").toLowerCase().includes(q));
  }, [users, query]);

  return { query, setQuery, visibleUsers };
}

