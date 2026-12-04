import { describe, it, expect } from "vitest";
import { removeDuplicates, computeSums } from "./cleanData";

describe("removeDuplicates", () => {
  it("removes exact duplicate rows", () => {
    const rows = [
      { name: "Alice", score: 90 },
      { name: "Bob", score: 80 },
      { name: "Alice", score: 90 },
    ];
    const result = removeDuplicates(rows);
    expect(result).toEqual([
      { name: "Alice", score: 90 },
      { name: "Bob", score: 80 },
    ]);
  });

  it("returns empty array for empty input", () => {
    expect(removeDuplicates([])).toEqual([]);
  });

  it("keeps rows that differ in any field", () => {
    const rows = [
      { name: "Alice", score: 90 },
      { name: "Alice", score: 91 },
    ];
    expect(removeDuplicates(rows)).toHaveLength(2);
  });
});

describe("computeSums", () => {
  it("sums numeric columns", () => {
    const rows = [
      { name: "Alice", score: 90, age: 25 },
      { name: "Bob", score: 80, age: 30 },
    ];
    const sums = computeSums(rows);
    expect(sums).toEqual({ score: 170, age: 55 });
  });

  it("ignores non-numeric columns", () => {
    const rows = [
      { name: "Alice", score: 90 },
      { name: "Bob", score: 80 },
    ];
    const sums = computeSums(rows);
    expect(sums).toEqual({ score: 170 });
    expect(sums).not.toHaveProperty("name");
  });

  it("returns empty object for empty input", () => {
    expect(computeSums([])).toEqual({});
  });
});
