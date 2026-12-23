import Link from "next/link";
import { lp } from "@/lib/i18n";
import AutoRatioImage from "./AutoRatioImage";

export default function ProjectCard({
  p,
  sizes = "(min-width:1024px) 360px, (min-width:640px) 46vw, 92vw",
  lang,
  priority = false,
}) {
  return (
    <Link href={lp(lang, `/portfolio/${p.slug}`)} className="zoom group block">
      <AutoRatioImage
        src={p.image}
        alt={`${p.title}, ${p.type} in ${p.location}`}
        w={p.imageSize?.w}
        h={p.imageSize?.h}
        sizes={sizes}
        priority={priority}
        className="rounded-3xl"
      />
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl font-bold leading-tight group-hover:text-gold-700">
            {p.title}
          </h3>
          <p className="mt-1 text-xs text-ink/60">
            {p.type} · {p.location} · {p.area}
          </p>
        </div>
        <span className="mt-1 shrink-0 rounded-full border border-line px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-ink/60">
          {p.status}
        </span>
      </div>
    </Link>
  );
}
