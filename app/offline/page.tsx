import Link from "next/link";
import { WifiOff } from "lucide-react";
import { Logo } from "@/components/logo";

export const metadata = { title: "Hors ligne" };

export default function OfflinePage() {
  return (
    <main className="grid min-h-[100dvh] place-items-center px-6">
      <div className="card w-full max-w-md p-8 text-center">
        <div className="mx-auto mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-white/5 text-emerald-300"><WifiOff className="h-6 w-6" /></div>
        <Logo href="/dashboard" />
        <h1 className="mt-6 text-2xl font-semibold text-white">Tu es hors ligne</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">SAVELY a besoin d&apos;une connexion pour charger tes données à jour. Reviens dès que le réseau est rétabli.</p>
        <Link href="/dashboard" className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-emerald-500 px-5 text-sm font-semibold text-[#03130d]">Réessayer</Link>
      </div>
    </main>
  );
}
