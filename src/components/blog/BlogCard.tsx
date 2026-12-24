import { Calendar, Clock, ChevronRight } from "lucide-react";
import type { BlogPost } from "@/lib/blog";

const fmtDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)] transition-colors hover:border-accent">
      <a href={post.path} className="block overflow-hidden">
        <img
          src={post.featuredImage}
          srcSet={post.featuredImageSrcSet}
          sizes="(min-width: 1152px) 360px, (min-width: 768px) 45vw, calc(100vw - 32px)"
          alt={post.featuredImageAlt}
          width={post.featuredImageWidth}
          height={post.featuredImageHeight}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
        />
      </a>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="demo-badge">{post.category}</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden />
            {post.readingTimeMinutes} min read
          </span>
        </div>
        <h3 className="mt-3 text-xl leading-snug">
          <a href={post.path} className="hover:text-accent">
            {post.title}
          </a>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
        <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" aria-hidden />
            <time dateTime={post.publishDate}>{fmtDate(post.publishDate)}</time>
          </span>
          <a
            href={post.path}
            className="inline-flex items-center gap-1 font-semibold text-primary hover:text-accent"
          >
            Read guide <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          </a>
        </div>
      </div>
    </article>
  );
}
