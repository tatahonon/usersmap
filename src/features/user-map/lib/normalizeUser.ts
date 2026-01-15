import type { User, RawUser } from "../types/user";

export function normalizeUser(u: RawUser): User | null {
  const lat = Number(u.lat ?? u.latitude);
  const lng = Number(u.lng ?? u.lon ?? u.long ?? u.longitude);

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

  const interestsArray =
    u.interests ??
    u.interest ??
    [];

  const name = typeof u.name === "string" ? u.name.trim() : "";

  return {
    id: String(u.id ?? crypto.randomUUID()),
    name: name || "No name",
    interest: interestsArray.join(", "),
    lat,
    lng,
  };
}
