import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import logo from "@/assets/logo.png.asset.json";
import banner from "@/assets/ebook-banner.png.asset.json";
import { articlesQuery } from "@/lib/articles.functions";
import { ArticleCard } from "@/components/ArticleCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Reds From Anfield — Liverpool Fan Media" },
      { name: "description", content: "Liverpool သတင်းများ၊ ထင်မြင်ချက်ဆောင်းပါးများ၊ Sports Technology နှင့် Gaming Store။" },
      { property: "og:title", content: "The Reds From Anfield — Liverpool Fan Media" },
      { property: "og:description", content: "Liverpool fan atmosphere, sports technology media and gaming store." },
    ],
  }),
  component: Index,
});

function Index() {
  const { data } = useQuery(articlesQuery);
  const latest = (data ?? []).slice(0, 3);
  return (
    <>
      <section className="hero-glow stripe text-primary-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-[1.3fr_1fr] md:py-28">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.35em] opacity-80">You'll Never Walk Alone</p>
            <h1 className="mt-4 text-5xl uppercase md:text-7xl">The Reds<br />From Anfield</h1>
            <p className="mt-5 text-lg opacity-90">Liverpool Fan Atmosphere · Sports Technology Media · Gaming Store</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/articles" className="rounded bg-primary-foreground px-6 py-3 font-bold text-primary transition-transform hover:-translate-y-0.5">ဆောင်းပါးများ ဖတ်ရန်</Link>
              <Link to="/products" className="rounded border border-primary-foreground/60 px-6 py-3 font-bold transition-colors hover:bg-primary-foreground/10">Products</Link>
            </div>
          </div>
          <img src={logo.url} alt="" className="mx-auto w-64 rounded-full bg-primary-foreground p-6 shadow-2xl md:w-80" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-3xl uppercase">Latest Articles</h2>
          <Link to="/articles" className="font-bold text-primary">All →</Link>
        </div>
        {latest.length ? (
          <div className="grid gap-6 md:grid-cols-3">{latest.map((a) => <ArticleCard key={a.id} a={a} />)}</div>
        ) : (
          <p className="rounded border border-dashed p-10 text-center text-muted-foreground">ဆောင်းပါးအသစ်များ မကြာမီ ရောက်လာပါမည်။</p>
        )}
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <Link to="/products" className="block overflow-hidden rounded border shadow-sm transition-shadow hover:shadow-xl">
          <img src={banner.url} alt="Game on the Wave ebook" className="w-full" />
        </Link>
      </section>
    </>
  );
}
