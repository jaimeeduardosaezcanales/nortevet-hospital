import Link from "next/link";
import { CLINIC } from "@/data/clinic";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-ghost bg-bg py-14">
      <div className="shell flex flex-col justify-between gap-8 md:flex-row md:items-center">
        <div>
          <p className="font-display text-base font-semibold text-on-surface">{SITE.name}</p>
          <p className="mt-1 max-w-md text-sm text-on-surface-variant">{SITE.tagline}</p>
          <p className="mt-3 text-xs text-outline">
            {CLINIC.address} · {SITE.phoneDisplay}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-outline">
          <Link href="/" className="hover:text-on-surface">
            Inicio
          </Link>
          <a href={SITE.whatsappHref()} target="_blank" rel="noreferrer" className="hover:text-on-surface">
            WhatsApp
          </a>
          <span>© {new Date().getFullYear()} {SITE.name}. Sitio de muestra de Studio Onyx.</span>
        </div>
      </div>
    </footer>
  );
}
