import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useInterestQuery } from "./useInterestQuery";
import type { User } from "../types/user";

const users: User[] = [
  { id: "1", name: "A", interest: "photography, music", lat: 1, lng: 1 },
  { id: "2", name: "B", interest: "react, cooking", lat: 2, lng: 2 },
  { id: "3", name: "C", interest: "", lat: 3, lng: 3 },
];

describe("useInterestQuery", () => {
  it("returns all users when query is empty", () => {
    const { result } = renderHook(() => useInterestQuery(users));

    expect(result.current.query).toBe("");
    expect(result.current.visibleUsers).toHaveLength(3);
  });

  it("filters case-insensitively by interest substring", () => {
    const { result } = renderHook(() => useInterestQuery(users));

    act(() => {
      result.current.setQuery("ReAcT");
    });

    expect(result.current.visibleUsers).toHaveLength(1);
    expect(result.current.visibleUsers[0].id).toBe("2");
  });

  it("trims query", () => {
    const { result } = renderHook(() => useInterestQuery(users));

    act(() => {
      result.current.setQuery("  music  ");
    });

    expect(result.current.visibleUsers).toHaveLength(1);
    expect(result.current.visibleUsers[0].id).toBe("1");
  });

  it("returns empty array when nothing matches", () => {
    const { result } = renderHook(() => useInterestQuery(users));

    act(() => {
      result.current.setQuery("java");
    });

    expect(result.current.visibleUsers).toHaveLength(0);
  });

  it("updates when users array changes", () => {
    const { result, rerender } = renderHook(
      ({ list }) => useInterestQuery(list),
      { initialProps: { list: users } }
    );

    act(() => {
      result.current.setQuery("react");
    });

    expect(result.current.visibleUsers).toHaveLength(1);

    const nextUsers: User[] = [
      ...users,
      { id: "4", name: "D", interest: "react native", lat: 4, lng: 4 },
    ];

    rerender({ list: nextUsers });

    expect(result.current.visibleUsers).toHaveLength(2);
  });
});
