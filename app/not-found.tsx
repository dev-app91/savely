import Link from "next/link";
import { Logo } from "@/components/logo";

export default function NotFound() {
  return (
    <main className="grid min-h-[100dvh] place-items-center px-6">
      <div className="text-center">
        <Logo />
        <p className="mt-10 text-6xl font-semibold tracking-tight text-emerald-400">404</p>
        <h1 className="mt-3 text-2xl font-semibold text-white">Cette page n&apos;existe pas</h1>
        <p className="mt-2 text-sm text-slate-400">Le lien est peut-être obsolète ou mal orthographié.</p>
        <Link href="/" className="mt-6 inline-flex h-11 items-center rounded-xl bg-emerald-500 px-5 text-sm font-semibold text-[#03130d]">Retour à l&apos;accueil</Link>
      </div>
    </main>
  );
}
