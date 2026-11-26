import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const SHEET_ID = "19APi5gvIb1LFsYP8teBA8m_3emNKf0RfXSo4yakwP90";
const TAB = "Contact Messages";
const GW = `https://connector-gateway.lovable.dev/google_sheets/v4/spreadsheets/${SHEET_ID}`;

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

export const sendContact = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const lovable = process.env["LOVABLE_API_KEY"];
    const sheets = process.env["GOOGLE_SHEETS_API_KEY"];
    if (!lovable || !sheets) throw new Error("Google Sheets connection is not configured");
    const headers = { Authorization: `Bearer ${lovable}`, "X-Connection-Api-Key": sheets, "Content-Type": "application/json" };
    const append = (values: string[][]) =>
      fetch(`${GW}/values/'${TAB}'!A1:D1:append?valueInputOption=RAW`, { method: "POST", headers, body: JSON.stringify({ values }) });
    const row = [[new Date().toISOString(), data.name, data.email, data.message]];
    let res = await append(row);
    if (res.status === 400) {
      const add = await fetch(`${GW}:batchUpdate`, { method: "POST", headers, body: JSON.stringify({ requests: [{ addSheet: { properties: { title: TAB } } }] }) });
      if (!add.ok) console.error(`Add tab failed [${add.status}]: ${await add.text()}`);
      await append([["Time", "Name", "Email", "Message"]]);
      res = await append(row);
    }
    if (!res.ok) {
      const body = await res.text();
      console.error(`Contact append failed [${res.status}]: ${body}`);
      throw new Error(`Could not send message [${res.status}]`);
    }
    return { ok: true };
  });
