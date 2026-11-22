import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.png.asset.json";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Product" },
  { to: "/articles", label: "Article" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo.url} alt="The Reds From Anfield logo" className="h-10 w-10 object-contain" />
          <span className="font-display text-lg uppercase tracking-tight text-primary">The Reds From Anfield</span>
        </Link>
        <nav className="flex flex-wrap gap-1 text-sm font-semibold">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="rounded px-3 py-1.5 text-muted-foreground transition-colors hover:text-primary"
              activeProps={{ className: "bg-primary text-primary-foreground hover:text-primary-foreground" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-ink text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-10 text-sm opacity-80 md:flex-row md:justify-between">
        <span className="font-display uppercase">The Reds From Anfield</span>
        <span>You'll Never Walk Alone · themmanfield@gmail.com</span>
      </div>
    </footer>
  );
}

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="hero-glow stripe text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.3em] opacity-80">{eyebrow}</p>
        <h1 className="mt-3 text-4xl uppercase md:text-6xl">{title}</h1>
        {children && <div className="mt-4 max-w-2xl opacity-90">{children}</div>}
      </div>
    </section>
  );
}
