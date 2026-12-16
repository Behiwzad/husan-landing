"use client";

import { useEffect, useRef, useState } from "react";
import { LinkedinIcon } from "@/components/ui/icons";
import type { Craft } from "@/content/team";
import { asset } from "@/lib/asset";
import { TeamArt } from "./TeamArt";

type Member = { id: string; craft: Craft; name: string; role: string; linkedin?: string; illustrativePortrait?: boolean };

/**
 * Minimal portrait card. On hover the studio backdrop fades away and the
 * craft's hand-drawn tools appear behind the cut-out portrait
 * (/images/team/cut/{id}.webp, transparent). Without a cutout the art is
 * layered over the photo instead.
 */
export function TeamCard({ m, sampleLabel }: { m: Member; sampleLabel: string }) {
  const cutRef = useRef<HTMLImageElement>(null);
  const [cut, setCut] = useState(true);
  useEffect(() => {
    const img = cutRef.current;
    if (img && img.complete && img.naturalWidth === 0) setCut(false);
  }, []);

  return (
    <figure className="tm group w-[clamp(9.5rem,15vw,12rem)] shrink-0 outline-none" tabIndex={0} data-cut={cut ? "1" : "0"}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-ink-100">
        <div className="tm-bg absolute inset-0" aria-hidden />
        <TeamArt craft={m.craft} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(`/images/team/${m.id}.webp`)} alt={m.illustrativePortrait ? "" : m.name} loading="lazy" decoding="async" className="tm-photo absolute inset-0 size-full object-cover" />
        {cut && (
          // eslint-disable-next-line @next/next/no-img-element
          <img ref={cutRef} src={asset(`/images/team/cut/${m.id}.webp`)} alt="" aria-hidden loading="lazy" decoding="async" onError={() => setCut(false)} className="tm-cut absolute inset-0 size-full object-cover" />
        )}
        {m.illustrativePortrait && (
          <span className="absolute start-2 top-2 rounded-full bg-paper/90 px-2 py-0.5 text-[0.62rem] font-semibold text-ink-700">{sampleLabel}</span>
        )}
      </div>
      <figcaption className="flex items-start justify-between gap-2 px-1 pt-3">
        <span className="min-w-0">
          <span className="block truncate text-[0.88rem] font-extrabold text-ink-950">{m.name}</span>
          <span className="mt-0.5 block text-[0.74rem] leading-5 text-ink-500">{m.role}</span>
        </span>
        {m.linkedin && (
          <a href={m.linkedin} target="_blank" rel="noreferrer" aria-label={`${m.name} — LinkedIn`} className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full text-ink-500 transition-colors hover:bg-brand-500 hover:text-snow">
            <LinkedinIcon className="size-3.5" />
          </a>
        )}
      </figcaption>
    </figure>
  );
}
