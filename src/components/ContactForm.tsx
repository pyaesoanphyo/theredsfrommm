import { useState } from "react";
import { sendContact, contactSchema } from "@/lib/contact.functions";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState("");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const parsed = contactSchema.safeParse(Object.fromEntries(new FormData(form)));
    if (!parsed.success) { setErr(parsed.error.issues[0]?.message ?? "Invalid"); setState("error"); return; }
    setState("sending"); setErr("");
    try { await sendContact({ data: parsed.data }); form.reset(); setState("done"); }
    catch { setErr("ပို့၍မရပါ၊ ထပ်ကြိုးစားပါ။"); setState("error"); }
  }
  const field = "w-full rounded border bg-background px-4 py-3 outline-none focus:border-primary";
  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded border bg-card p-8 shadow-sm">
      <div className="grid gap-4 md:grid-cols-2">
        <input name="name" placeholder="Name" maxLength={100} className={field} />
        <input name="email" type="email" placeholder="Email" maxLength={255} className={field} />
      </div>
      <textarea name="message" placeholder="Message" rows={5} maxLength={1000} className={field} />
      <button disabled={state === "sending"} className="rounded bg-primary px-6 py-3 font-bold text-primary-foreground disabled:opacity-60">
        {state === "sending" ? "Sending..." : "Send Message"}
      </button>
      {state === "done" && <p className="font-semibold text-primary">ကျေးဇူးတင်ပါတယ်၊ သင့်စာ ရောက်ရှိပါပြီ။</p>}
      {state === "error" && <p className="text-destructive">{err}</p>}
    </form>
  );
}
