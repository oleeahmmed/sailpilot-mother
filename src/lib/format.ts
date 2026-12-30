/** Taka amount with Indian digit grouping, as shops in Bangladesh write it. */
export const taka = (n: number) => "৳" + Math.round(n).toLocaleString("en-IN");
export const grouped = (n: number) => n.toLocaleString("en-IN");
/** Two decimals, for invoices. */
export const money = (n: number) =>
  "৳" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
