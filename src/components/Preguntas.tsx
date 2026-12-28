import { Plus } from "lucide-react";
import { FAQ } from "@/data/faq";

export function Preguntas({ items = FAQ }: { items?: readonly { q: string; a: string }[] }) {
  return (
    <div className="border-t border-border-strong">
      {items.map((p) => (
        <details key={p.q} className="group border-b border-border">
          <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {p.q}
            <Plus className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-45" aria-hidden="true" />
          </summary>
          <p className="max-w-2xl pb-6 text-on-surface-variant">{p.a}</p>
        </details>
      ))}
    </div>
  );
}
