export type Article = {
  id: string;
  date: string;
  title: string;
  banner: string | null;
  paragraph1: string;
  supporting: string | null;
  paragraph2: string;
  labels: string[];
};

export function driveImage(raw: string | undefined): string | null {
  const v = (raw ?? "").trim().split(",")[0]?.trim() ?? "";
  if (!v) return null;
  const m = v.match(/[?&]id=([\w-]+)/) ?? v.match(/\/d\/([\w-]+)/);
  if (m?.[1]) return `https://drive.google.com/thumbnail?id=${m[1]}&sz=w1600`;
  return v.startsWith("http") ? v : null;
}

export function rowsToArticles(rows: string[][]): Article[] {
  return rows
    .slice(1)
    .map((r, i) => ({
      id: String(i + 2),
      date: r[0] ?? "",
      title: (r[1] ?? "").trim(),
      banner: driveImage(r[2]),
      paragraph1: r[3] ?? "",
      supporting: driveImage(r[4]),
      paragraph2: r[5] ?? "",
      labels: (r[6] ?? "").split(",").map((s) => s.trim()).filter(Boolean),
    }))
    .filter((a) => a.title)
    .reverse();
}
