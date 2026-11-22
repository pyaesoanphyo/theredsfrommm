import { createServerFn } from "@tanstack/react-start";
import { queryOptions } from "@tanstack/react-query";
import { rowsToArticles, type Article } from "./articles";

const SHEET_ID = "19APi5gvIb1LFsYP8teBA8m_3emNKf0RfXSo4yakwP90";
const RANGE = "'Form Responses 1'!A1:G1000";

export const getArticles = createServerFn({ method: "GET" }).handler(async (): Promise<Article[]> => {
  const lovable = process.env['LOVABLE_API_KEY'];
  const sheets = process.env['GOOGLE_SHEETS_API_KEY'];
  if (!lovable || !sheets) throw new Error("Google Sheets connection is not configured");
  const res = await fetch(
    `https://connector-gateway.lovable.dev/google_sheets/v4/spreadsheets/${SHEET_ID}/values/${RANGE}`,
    { headers: { Authorization: `Bearer ${lovable}`, "X-Connection-Api-Key": sheets } },
  );
  if (!res.ok) {
    const body = await res.text();
    console.error(`Sheets request failed [${res.status}]: ${body}`);
    throw new Error(`Could not load articles [${res.status}]`);
  }
  const data = (await res.json()) as { values?: string[][] };
  return rowsToArticles(data.values ?? []);
});

export const articlesQuery = queryOptions({
  queryKey: ["articles"],
  queryFn: () => getArticles(),
  staleTime: 5 * 60 * 1000,
});
