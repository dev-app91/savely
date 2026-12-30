import Link from "next/link";

export function Logo({ href = "/", compact = false }: { href?: string; compact?: boolean }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2.5" aria-label="SAVELY — accueil">
      <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-emerald-300 via-emerald-500 to-teal-700 shadow-glow">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#03130d]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M17 7H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      </span>
      {!compact && (
        <span className="text-[19px] font-semibold tracking-tight text-white">
          savely<span className="text-emerald-400">.</span>
        </span>
      )}
    </Link>
  );
}
