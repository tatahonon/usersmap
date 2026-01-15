import { describe, it, expect } from "vitest";
import { normalizeUser } from "./normalizeUser";
import type { RawUser } from "../types/user";

describe("normalizeUser", () => {
  it("normalizes a valid raw user (lat + lon + interests)", () => {
    const raw: RawUser = {
      id: 9512,
      name: "Anastasia",
      lat: 51.271544,
      lon: 34.42067,
      interests: ["photography", "music", "react", "cooking"],
    };

    const user = normalizeUser(raw);

    expect(user).not.toBeNull();
    expect(user!.name).toBe("Anastasia");
    expect(user!.lat).toBeCloseTo(51.271544);
    expect(user!.lng).toBeCloseTo(34.42067);
    expect(user!.interest).toBe("photography, music, react, cooking");

    // ID should exist and be stable type for your domain model
    expect(user!.id).toBeTruthy();
  });

  it("returns null when lat is missing/invalid", () => {
    const raw = {
      id: 1,
      name: "NoLat",
      lon: 10,
      interests: ["react"],
    } as unknown as RawUser;

    expect(normalizeUser(raw)).toBeNull();
  });

  it("returns null when lng/lon is missing/invalid", () => {
    const raw = {
      id: 1,
      name: "NoLng",
      lat: 10,
      interests: ["react"],
    } as unknown as RawUser;

    expect(normalizeUser(raw)).toBeNull();
  });

  it("accepts string numbers for coordinates", () => {
    const raw: RawUser = {
      id: "u1",
      name: "StringCoords",
      lat: "50.45",
      longitude: "30.523",
      interests: ["js"],
    };

    const user = normalizeUser(raw);

    expect(user).not.toBeNull();
    expect(user!.lat).toBeCloseTo(50.45);
    expect(user!.lng).toBeCloseTo(30.523);
  });

  it("falls back to 'No name' when name is missing/empty", () => {
    const raw: RawUser = {
      id: 1,
      name: "",
      lat: 1,
      lon: 2,
      interests: [],
    };

    const user = normalizeUser(raw);

    expect(user).not.toBeNull();
    expect(user!.name).toBe("No name");
  });

  it("handles missing interests by producing empty interest string", () => {
    const raw: RawUser = {
      id: 1,
      name: "NoInterests",
      lat: 1,
      lon: 2,
    };

    const user = normalizeUser(raw);

    expect(user).not.toBeNull();
    expect(user!.interest).toBe("");
  });
});
