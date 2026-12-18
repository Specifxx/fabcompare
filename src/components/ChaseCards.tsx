"use client";
import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import { chaseRows, groupTopApi, type GroupTop } from "@/lib/chase-cards";

/**
 * "The cards worth pulling" (lib/chase-cards.ts): a set's most valuable single cards at TCGplayer's market price, from the
 * singles app's CDN-cached open route, asked by the browser. Draws nothing until it has a card, and nothing on an error.
 */
export function ChaseCards({ groupId, setName, page }: { groupId: number; setName: string; page: "card" | "set" }) {
  const [data, setData] = useState<ReturnType<typeof chaseRows>>(null);
  useEffect(() => {
    if (!Number.isInteger(groupId) || groupId <= 0) return;
    let live = true;
    fetch(groupTopApi(groupId), { credentials: "omit" })
      .then((r) => (r.ok ? (r.json() as Promise<GroupTop>) : null))
      .then((d) => live && setData(chaseRows(d, 8, `chase_${page}`)))
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [groupId, page]);
  if (!data) return null;
  return (
    <section data-chase-cards aria-labelledby="chase-h" className="flex flex-col gap-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 id="chase-h" className="text-lg font-bold">The cards worth pulling from {setName}</h2>
        <span className="text-sm text-muted">{data.cards ? `${data.cards.toLocaleString("en-US")} cards in the set` : ""}</span>
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {data.rows.map((r) => (
          <li key={r.href}>
            <a href={r.href} target="_blank" rel="sponsored noopener" onClick={() => track("chase_card", { page })} className="card-surface flex h-full flex-col gap-2 p-3 hover:bg-raised">
              <img src={r.img} alt={r.name} width={200} height={279} className="mx-auto aspect-[5/7] w-full max-w-[140px] rounded object-contain" loading="lazy" />
              <span className="line-clamp-2 text-sm font-medium text-ink">{r.name}</span>
              <span className="text-xs text-muted">
                {r.no}
                {r.printing ? ` · ${r.printing}` : ""}
              </span>
              <span className="tabular mt-auto text-sm font-semibold text-brand">{r.price}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="text-xs text-muted">Single cards at TCGplayer&apos;s market price (recent sales, US$), most valuable first. Each card opens on TCGplayer (paid link). What you pull from a box is down to luck.</p>
    </section>
  );
}
