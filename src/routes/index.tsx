import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import logo from "@/assets/logo.png.asset.json";
import banner from "@/assets/ebook-banner.png.asset.json";
import { articlesQuery } from "@/lib/articles.functions";
import { ArticleCard } from "@/components/ArticleCard";
import { ContactForm } from "@/components/ContactForm";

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

const channels = [
  { label: "Email", value: "themmanfield@gmail.com", href: "mailto:themmanfield@gmail.com" },
  { label: "Facebook", value: "facebook.com/mmanfields", href: "https://www.facebook.com/mmanfields/" },
  { label: "Telegram", value: "@theredsmm", href: "https://t.me/theredsmm" },
];

function Index() {
  const { data } = useQuery(articlesQuery);
  const latest = (data ?? []).slice(0, 3);
  return (
    <>
      <section className="hero-glow stripe text-primary">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-[1.3fr_1fr] md:py-28">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.35em] opacity-80">You'll Never Walk Alone</p>
            <h1 className="mt-4 text-5xl uppercase md:text-7xl">The Reds<br />From Anfield</h1>
            <p className="mt-5 text-lg font-semibold text-foreground">Liverpool Fan Atmosphere · Sports Technology Media · Gaming Store</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/articles" className="rounded bg-primary px-6 py-3 font-bold text-primary-foreground transition-transform hover:-translate-y-0.5">ဆောင်းပါးများ ဖတ်ရန်</Link>
              <Link to="/products" className="rounded border-2 border-primary px-6 py-3 font-bold text-primary transition-colors hover:bg-accent">Products</Link>
            </div>
          </div>
          <img src={logo.url} alt="" className="mx-auto w-64 rounded-full bg-card p-6 shadow-2xl md:w-80" />
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-primary">About</p>
          <h2 className="mt-3 text-3xl uppercase text-primary md:text-4xl">The Reds From Anfield</h2>
          <p className="mt-5 max-w-3xl text-lg">The Reds from Anfield ဟာဆိုရင်တော့ Liverpool အသင်းနဲ့ သက်ဆိုင်တဲ့ သတင်းတွေ ၊ ထင်မြင်ချက်ဆောင်းပါးတွေနဲ့ အခြားနိုင်ငံတကာ ဘောလုံးသတင်းတွေကို တင်ဆက်ပေးနေတဲ့ Media တစ်ခုပဲ ဖြစ်ပါတယ်။</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {["Liverpool Fan Atmosphere", "Sports Technology Media", "Gaming Store"].map((t, i) => (
              <div key={t} className="rounded border-t-4 border-primary bg-card p-8 shadow-sm">
                <p className="font-display text-4xl text-primary/30">0{i + 1}</p>
                <h3 className="mt-3 text-xl uppercase text-primary">{t}</h3>
              </div>
            ))}
          </div>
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

      <section id="contact" className="border-t bg-secondary">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 md:grid-cols-[1fr_1.1fr] md:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-primary">Contact</p>
            <h2 className="mt-3 text-3xl uppercase text-primary md:text-5xl">
              Got a Story,<br />a Tip, or a Question?
            </h2>
            <p className="mt-5 max-w-md text-lg">
              စာတစ်လွှား ရေးပို့နိုင်ပါတယ် — ဆောင်းပါးတောင်းဆိုချက်၊ မေးခွန်း၊ ပရိသတ်အမြင်၊
              သတင်း-tip တွေအထိ။
            </p>
            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              Tell us what you'd like to read next, report a news tip, or ask about our products.
              We read every message.
            </p>
            <ul className="mt-8 space-y-3">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noreferrer"
                    className="group flex items-center gap-4 rounded border bg-card px-5 py-4 transition-shadow hover:shadow-lg"
                  >
                    <span className="font-display text-sm uppercase tracking-widest text-primary">{c.label}</span>
                    <span className="break-all font-semibold group-hover:text-primary">{c.value}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-xl uppercase text-primary">Send us a message</h3>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
