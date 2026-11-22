import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { articlesQuery } from "@/lib/articles.functions";
import { ArticleCard } from "@/components/ArticleCard";
import { PageHero } from "@/components/SiteLayout";

export const Route = createFileRoute("/articles/")({
  head: () => ({
    meta: [
      { title: "Articles — The Reds From Anfield" },
      { name: "description", content: "Liverpool သတင်းနှင့် ထင်မြင်ချက် ဆောင်းပါးများ။" },
      { property: "og:title", content: "Articles — The Reds From Anfield" },
      { property: "og:description", content: "Liverpool news and opinion articles." },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(articlesQuery),
  component: Articles,
});

function Articles() {
  const { data } = useSuspenseQuery(articlesQuery);
  const labels = Array.from(new Set(data.flatMap((a) => a.labels)));
  const [label, setLabel] = useState<string | null>(null);
  const list = label ? data.filter((a) => a.labels.includes(label)) : data;
  return (
    <>
      <PageHero eyebrow="Read" title="Articles" />
      <section className="mx-auto max-w-6xl px-4 py-12">
        {labels.length > 0 && (
          <div className="mb-8 flex flex-wrap gap-2">
            {[null, ...labels].map((l) => (
              <button key={l ?? "all"} onClick={() => setLabel(l)}
                className={`rounded px-3 py-1 text-sm font-bold ${label === l ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>
                {l ?? "All"}
              </button>
            ))}
          </div>
        )}
        {list.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((a) => <ArticleCard key={a.id} a={a} />)}</div>
        ) : (
          <p className="rounded border border-dashed p-12 text-center text-muted-foreground">Sheet ထဲမှာ ဆောင်းပါး မရှိသေးပါ။ Form ကနေ ထည့်လိုက်တာနဲ့ ဒီမှာ ပေါ်လာပါမယ်။</p>
        )}
      </section>
    </>
  );
}
