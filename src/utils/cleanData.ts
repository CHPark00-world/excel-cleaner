export type Row = Record<string, unknown>;

/** Remove duplicate rows (by JSON equality) */
export function removeDuplicates(rows: Row[]): Row[] {
  const seen = new Set<string>();
  return rows.filter((row) => {
    const key = JSON.stringify(row);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** Compute sum for each numeric column */
export function computeSums(rows: Row[]): Record<string, number> {
  const sums: Record<string, number> = {};
  for (const row of rows) {
    for (const [col, val] of Object.entries(row)) {
      if (typeof val === "number") {
        sums[col] = (sums[col] ?? 0) + val;
      }
    }
  }
  return sums;
}
