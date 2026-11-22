import { describe, expect, it } from "vitest";
import { driveImage, rowsToArticles } from "./articles";

describe("articles from sheet", () => {
  it("maps form columns and skips rows without a title", () => {
    const list = rowsToArticles([
      ["Timestamp", "Title", "Banner", "P1", "Img", "P2", "Labels"],
      ["1/1/2026", "Salah renews", "https://drive.google.com/open?id=abc", "a", "", "b", "News, Liverpool"],
      ["1/2/2026", "", "", "", "", "", ""],
    ]);
    expect(list).toHaveLength(1);
    expect(list[0]?.id).toBe("2");
    expect(list[0]?.labels).toEqual(["News", "Liverpool"]);
    expect(list[0]?.banner).toBe("https://drive.google.com/thumbnail?id=abc&sz=w1600");
  });
  it("returns null for empty image", () => {
    expect(driveImage("")).toBeNull();
  });
});
