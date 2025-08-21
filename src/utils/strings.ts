export const normalize = (s: string) => s.trim().toLowerCase();
export const truncate = (s: string, n = 15) => (s.length > n ? s.slice(0, n) + "…" : s);
