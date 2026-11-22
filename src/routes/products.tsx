import { createFileRoute } from "@tanstack/react-router";
import banner from "@/assets/ebook-banner.png.asset.json";
import logo from "@/assets/logo.png.asset.json";
import { PageHero } from "@/components/SiteLayout";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — The Reds From Anfield" },
      { name: "description", content: "Game on the Wave Ebook နှင့် We Play Haramball Game။" },
      { property: "og:title", content: "Products — The Reds From Anfield" },
      { property: "og:description", content: "Game on the Wave ebook and the We Play Haramball football universe game." },
    ],
  }),
  component: Products,
});

function Products() {
  return (
    <>
      <PageHero eyebrow="Store" title="Products" />
      <section className="mx-auto max-w-6xl space-y-16 px-4 py-16">
        <article className="grid items-center gap-8 md:grid-cols-2">
          <img src={banner.url} alt="Game on the Wave ebook" className="rounded border shadow" />
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Ebook · 12 chapters · 162 pages</span>
            <h2 className="mt-2 text-3xl">“Game on the Wave” Ebook</h2>
            <p className="mt-4">
              ဒီစာအုပ်မှာတော့ ဘောလုံးအားကစားစတင်လာရာကနေ နည်းပညာတွေ တစ်ခုပြီး တစ်ခု ပေါ်ပေါက်လာပုံ ၊ နည်းပညာတွေ ပေါ်ပေါက်လာတာနဲ့ အမျှဘောလုံးအားကစား ဆိုင်ရာ ကစားပွဲ စီစဥ်မှု ၊ ပရိတ်သတ်တွေရဲ့ အပြန်အလှန် သတင်းမျှ၀ေမှု ဆိုင်ရာ ယဥ်ကျေးမှူ အစဥ်အလာတွေပြောင်းလဲလာပုံတွေကို ဖော်ပြထားပြီး Social Media တွေနဲ Website တွေ ၊ Data Science နဲ့ AI နည်းပညာတွေ ၊ Fantasy Premier League ၊ Esports လောကနဲ့ ဘောလုံး Game တွေ ၊ Gambling Website တွေ ၊ လူငယ်အကယ်ဒမီတွေက နည်းပညာတွေအကြောင်းကို ထည့်သွင်းရေးသားထားပါတယ်။
            </p>
            <p className="mt-4 text-muted-foreground">
              ဘောလုံးအားကစားကို ချစ်မြတ်နိုးတဲ့သူတွေ နည်းပညာကို စိတ်ဝင်စားသူတွေနဲ့ Programming နဲ့ Football Analytics ကို စတင်လေ့လာချင်သူတွေအတွက် ဖတ်ရှုသင့်တဲ့ မြန်မာဘာသာ စာအုပ်တစ်အုပ်ဖြစ်လာအောင် ရည်ရွယ်ရေးသားထားပါတယ်။
            </p>
          </div>
        </article>
        <article className="grid items-center gap-8 md:grid-cols-2">
          <div className="hero-glow stripe flex aspect-video flex-col items-center justify-center rounded border shadow">
            <img src={logo.url} alt="" className="h-28 w-28 object-contain" />
            <p className="mt-3 font-display text-3xl uppercase text-primary">We Play Haramball</p>
            <p className="text-sm font-semibold text-foreground">Football Universe Game</p>
          </div>
          <div>
          <span className="text-xs font-bold uppercase tracking-widest text-primary">Fictional Football Universe Game</span>
          <h2 className="mt-2 text-3xl">We Play Haramball Game</h2>
          <div className="mt-4 space-y-4">
            <p>We Play Haramball ကတော့ The Reds from Anfield က ဖန်တီးထားတဲ့ Fictional Football Universe Game တစ်ခုဖြစ်ပါတယ်။ ဒီဂိမ်းမှာ မြန်မာဘောလုံးလောကက ပရိသတ်တွေအကြား ရင်းနှီးတဲ့ အသုံးအနှုန်းတွေနဲ့ fictional ဘောလုံးအသင်း တွေ၊ ကစားသမားတွေ၊ နည်းပြတွေ၊ လိဂ်တွေ၊ ပြိုင်ပွဲတွေနဲ့ ဘောလုံးကွင်းတွေ ပါဝင်ပါတယ်။ အသင်းတစ်သင်းချင်းစီမှာ ကိုယ်ပိုင်သမိုင်းကြောင်းနဲ့ Identity ရှိသလို ကစားသမားတိုင်းမှာလည်း ကိုယ်ပိုင် Background Story၊ Personality နဲ့ Career Journey တွေ ရှိပါတယ်။</p>
            <p>ဘောလုံးပွဲတွေ ကစားရုံတင်မကဘဲ Club Management၊ Player Transfers၊ Team Rivalries၊ Player Development နဲ့ Character Storylines တွေကိုပါ ထည့်သွင်းထားပါတယ်။ ဒါကြောင့် We Play Haramball ရဲ့ ကမ္ဘာမှာ အသင်းတွေနဲ့ ကစားသမားတွေရဲ့ ဇာတ်လမ်းတွေဟာ တစ်ခုနဲ့တစ်ခု ဆက်စပ်နေပါတယ်။</p>
            <p>အတိုချုပ်ပြောရရင် We Play Haramball က ဘောလုံးအားကစားနဲ့ စိတ်ကူးယဉ်ဇာတ်လမ်းတွေကို ပေါင်းစပ်ထားတဲ့ ကိုယ်ပိုင် Football Universe Game တစ်ခုပါ။</p>
          </div>
          </div>
        </article>
      </section>
    </>
  );
}
