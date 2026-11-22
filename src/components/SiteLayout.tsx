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
    <footer className="mt-24 border-t-4 border-primary bg-ink text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo.url} alt="" className="h-12 w-12 rounded-full bg-card object-contain p-1" />
            <span className="font-display text-lg uppercase text-primary">The Reds From Anfield</span>
          </div>
          <p className="mt-4 text-sm opacity-75">Liverpool Fan Atmosphere · Sports Technology Media · Gaming Store</p>
        </div>
        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">Pages</h4>
          <ul className="space-y-2 text-sm opacity-85">
            {nav.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-primary">{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">Products</h4>
          <ul className="space-y-2 text-sm opacity-85">
            <li><Link to="/products" className="hover:text-primary">Game on the Wave Ebook</Link></li>
            <li><Link to="/products" className="hover:text-primary">We Play Haramball</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">Contact</h4>
          <ul className="space-y-2 break-all text-sm opacity-85">
            <li><a href="mailto:themmanfield@gmail.com" className="hover:text-primary">themmanfield@gmail.com</a></li>
            <li><a href="https://www.facebook.com/mmanfields/" target="_blank" rel="noreferrer" className="hover:text-primary">Facebook</a></li>
            <li><a href="https://t.me/theredsmm" target="_blank" rel="noreferrer" className="hover:text-primary">Telegram @theredsmm</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs opacity-60">© {new Date().getFullYear()} The Reds From Anfield · You'll Never Walk Alone</p>
      </div>
    </footer>
  );
}

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="hero-glow stripe text-primary">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.3em] opacity-80">{eyebrow}</p>
        <h1 className="mt-3 text-4xl uppercase md:text-6xl">{title}</h1>
        {children && <div className="mt-4 max-w-2xl text-foreground">{children}</div>}
      </div>
    </section>
  );
}
