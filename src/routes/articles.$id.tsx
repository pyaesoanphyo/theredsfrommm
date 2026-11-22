import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { articlesQuery } from "@/lib/articles.functions";

export const Route = createFileRoute("/articles/$id")({
  loader: async ({ context, params }) => {
    const all = await context.queryClient.ensureQueryData(articlesQuery);
    const a = all.find((x) => x.id === params.id);
    if (!a) throw notFound();
    return { title: a.title, excerpt: a.paragraph1.slice(0, 150) };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — The Reds From Anfield` },
          { name: "description", content: loaderData.excerpt },
          { property: "og:title", content: loaderData.title },
          { property: "og:description", content: loaderData.excerpt },
          { property: "og:type", content: "article" },
        ]
      : [{ title: "Article — The Reds From Anfield" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="text-3xl">ဆောင်းပါး မတွေ့ပါ</h1>
      <Link to="/articles" className="mt-6 inline-block font-bold text-primary">← Articles</Link>
    </div>
  ),
  component: ArticlePage,
});

function Paras({ text }: { text: string }) {
  return <>{text.split(/\n+/).filter(Boolean).map((p, i) => <p key={i} className="mt-5">{p}</p>)}</>;
}

function ArticlePage() {
  const { id } = Route.useParams();
  const { data } = useSuspenseQuery(articlesQuery);
  const a = data.find((x) => x.id === id)!;
  return (
    <article>
      <header className="hero-glow stripe text-primary">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <Link to="/articles" className="text-sm font-bold opacity-80">← Articles</Link>
          <div className="mt-4 flex flex-wrap gap-2">
            {a.labels.map((l) => <span key={l} className="rounded bg-primary px-2 py-0.5 text-xs font-bold text-primary-foreground">{l}</span>)}
          </div>
          <h1 className="mt-3 text-3xl md:text-5xl">{a.title}</h1>
          <p className="mt-3 text-sm text-muted-foreground">{a.date}</p>
        </div>
      </header>
      <div className="mx-auto max-w-3xl px-4 py-10 text-lg">
        {a.banner && <img src={a.banner} alt={a.title} className="-mt-20 w-full rounded shadow-2xl" />}
        <Paras text={a.paragraph1} />
        {a.supporting && <img src={a.supporting} alt="" className="mt-8 w-full rounded" />}
        <Paras text={a.paragraph2} />
      </div>
    </article>
  );
}
