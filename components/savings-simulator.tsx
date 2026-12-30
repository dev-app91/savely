"use client";

import { useMemo, useState } from "react";
import { Calculator, PiggyBank, RotateCcw } from "lucide-react";

function euro(value: number) {
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
}

export function SavingsSimulator() {
  const [monthly, setMonthly] = useState(45);
  const [share, setShare] = useState(20);
  const { annual, avoidable } = useMemo(() => {
    const yearly = monthly * 12;
    return { annual: yearly, avoidable: (yearly * share) / 100 };
  }, [monthly, share]);

  return (
    <div className="card p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300"><Calculator className="h-3.5 w-3.5" /> Simulateur</span>
          <h3 className="mt-4 text-xl font-semibold tracking-tight text-white sm:text-2xl">Combien pourrais-tu récupérer cette année ?</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">Ajuste tes abonnements. Le calcul est instantané et reste dans ton navigateur : aucune donnée n&apos;est envoyée.</p>
        </div>
        <button type="button" onClick={() => { setMonthly(45); setShare(20); }} className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/10 px-3 py-2 text-xs font-medium text-slate-300 transition hover:bg-white/[0.06] hover:text-white" aria-label="Réinitialiser le simulateur"><RotateCcw className="h-3.5 w-3.5" /> Réinitialiser</button>
      </div>

      <div className="mt-7 space-y-6">
        <div>
          <div className="flex items-center justify-between text-sm"><label htmlFor="sim-monthly" className="font-medium text-slate-200">Budget abonnements par mois</label><span className="rounded-lg bg-emerald-400/10 px-2.5 py-1 font-semibold text-emerald-300">{euro(monthly)}</span></div>
          <input id="sim-monthly" type="range" min={5} max={200} step={5} value={monthly} onChange={(e) => setMonthly(Number(e.target.value))} className="mt-3 w-full accent-emerald-400" />
          <div className="mt-1 flex justify-between text-[11px] text-slate-600"><span>5 €</span><span>200 €</span></div>
        </div>
        <div>
          <div className="flex items-center justify-between text-sm"><label htmlFor="sim-share" className="font-medium text-slate-200">Part que tu pourrais revoir</label><span className="rounded-lg bg-emerald-400/10 px-2.5 py-1 font-semibold text-emerald-300">{share} %</span></div>
          <input id="sim-share" type="range" min={0} max={50} step={5} value={share} onChange={(e) => setShare(Number(e.target.value))} className="mt-3 w-full accent-emerald-400" />
          <div className="mt-1 flex justify-between text-[11px] text-slate-600"><span>0 %</span><span>50 %</span></div>
        </div>
      </div>

      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4">
          <p className="text-xs text-slate-400">Total annuel actuel</p>
          <p className="mt-1 text-2xl font-semibold tracking-tight text-white">{euro(annual)}</p>
        </div>
        <div className="rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-400/[0.14] to-transparent p-4">
          <p className="flex items-center gap-1.5 text-xs text-emerald-200/80"><PiggyBank className="h-3.5 w-3.5" /> Économie potentielle / an</p>
          <p className="mt-1 text-2xl font-semibold tracking-tight text-emerald-300">{euro(avoidable)}</p>
        </div>
      </div>
      <p className="mt-4 text-[11px] leading-relaxed text-slate-500">Estimation indicative calculée à partir de tes réglages. SAVELY ne promet aucun montant : l&apos;application repère les doublons et abonnements délaissés à partir de tes vraies données.</p>
    </div>
  );
}
