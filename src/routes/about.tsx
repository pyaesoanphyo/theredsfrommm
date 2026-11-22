import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/SiteLayout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — The Reds From Anfield" },
      { name: "description", content: "Liverpool သတင်းများနှင့် နိုင်ငံတကာ ဘောလုံးသတင်းများ တင်ဆက်သော Media။" },
      { property: "og:title", content: "About — The Reds From Anfield" },
      { property: "og:description", content: "Liverpool fan media from Myanmar." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="Who we are" title="About Us" />
      <section className="mx-auto max-w-3xl px-4 py-16 text-lg">
        <p>
          The Reds from Anfield ဟာဆိုရင်တော့ Liverpool အသင်းနဲ့ သက်ဆိုင်တဲ့ သတင်းတွေ ၊ ထင်မြင်ချက်ဆောင်းပါးတွေနဲ့
          အခြားနိုင်ငံတကာ ဘောလုံးသတင်းတွေကို တင်ဆက်ပေးနေတဲ့ Media တစ်ခုပဲ ဖြစ်ပါတယ်။
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {["Liverpool Fan Atmosphere", "Sports Technology Media", "Gaming Store"].map((t) => (
            <div key={t} className="rounded border-l-4 border-primary bg-card p-5 font-bold">{t}</div>
          ))}
        </div>
      </section>
    </>
  );
}
