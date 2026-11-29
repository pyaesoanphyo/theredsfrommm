import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/SiteLayout";
import { ContactForm } from "@/components/ContactForm";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — The Reds From Anfield" },
      { name: "description", content: "Email, Facebook, Telegram မှတဆင့် ဆက်သွယ်ပါ။" },
      { property: "og:title", content: "Contact — The Reds From Anfield" },
      { property: "og:description", content: "Reach The Reds From Anfield by email, Facebook or Telegram." },
    ],
  }),
  component: Contact,
});

const items = [
  { label: "Email", value: "themmanfield@gmail.com", href: "mailto:themmanfield@gmail.com" },
  { label: "Facebook", value: "facebook.com/mmanfields", href: "https://www.facebook.com/mmanfields/" },
  { label: "Telegram", value: "@theredsmm", href: "https://t.me/theredsmm" },
];

function Contact() {
  return (
    <>
      <PageHero eyebrow="Get in touch" title="Contact" />
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 md:grid-cols-3">
        {items.map((i) => (
          <a key={i.label} href={i.href} target="_blank" rel="noreferrer" className="group rounded border bg-card p-8 transition-shadow hover:shadow-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">{i.label}</p>
            <p className="mt-3 break-all text-lg font-bold group-hover:text-primary">{i.value}</p>
          </a>
        ))}
      </section>
      <section className="mx-auto max-w-3xl px-4 pb-20">
        <h2 className="mb-4 text-xl uppercase text-primary">Send us a message</h2>
        <ContactForm />
      </section>
    </>
  );
}
