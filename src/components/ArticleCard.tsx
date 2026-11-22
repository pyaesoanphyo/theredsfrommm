import { Link } from "@tanstack/react-router";
import type { Article } from "@/lib/articles";

export function ArticleCard({ a }: { a: Article }) {
  return (
    <Link
      to="/articles/$id"
      params={{ id: a.id }}
      className="group flex flex-col overflow-hidden rounded border bg-card transition-shadow hover:shadow-xl"
    >
      <div className="aspect-[16/10] overflow-hidden bg-muted">
        {a.banner ? (
          <img src={a.banner} alt={a.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="hero-glow stripe h-full w-full" />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex flex-wrap gap-1">
          {a.labels.map((l) => (
            <span key={l} className="rounded bg-accent px-2 py-0.5 text-xs font-bold text-accent-foreground">{l}</span>
          ))}
        </div>
        <h3 className="text-lg group-hover:text-primary">{a.title}</h3>
        <p className="line-clamp-3 text-sm text-muted-foreground">{a.paragraph1}</p>
      </div>
    </Link>
  );
}
