"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, FileText, LayoutDashboard, LogOut, Menu, Settings, ShieldCheck, ShoppingBag, Tag, Wallet, X, type LucideIcon } from "lucide-react";
import { Logo } from "@/components/logo";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

interface NavItem { href: string; label: string; icon: LucideIcon; }

const PRIMARY: NavItem[] = [
  { href: "/dashboard", label: "Accueil", icon: LayoutDashboard },
  { href: "/subscriptions", label: "Abonnements", icon: Wallet },
  { href: "/purchases", label: "Achats", icon: ShoppingBag },
  { href: "/documents", label: "Documents", icon: FileText }
];
const SECONDARY: NavItem[] = [
  { href: "/warranties", label: "Garanties & retours", icon: ShieldCheck },
  { href: "/promotions", label: "Promotions & économies", icon: Tag },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/settings", label: "Paramètres", icon: Settings }
];

export function AppShell({ children, userEmail, fullName, unreadCount }: { children: React.ReactNode; userEmail: string; fullName: string; unreadCount: number }) {
  const pathname = usePathname();
  const router = useRouter();
  const [moreOpen, setMoreOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const displayName = fullName.trim() || userEmail.split("@")[0] || "Mon compte";
  const initials = displayName.slice(0, 2).toUpperCase();

  const isActive = (href: string) => href === "/dashboard" ? pathname === "/dashboard" : pathname === href || pathname.startsWith(`${href}/`);

  async function signOut() {
    setSigningOut(true);
    try { await createClient().auth.signOut(); } catch { /* on redirige quand même */ }
    router.replace("/");
    router.refresh();
  }

  const NavLink = ({ item, onNavigate }: { item: NavItem; onNavigate?: () => void }) => (
    <Link href={item.href} onClick={onNavigate} className={cn("group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition", isActive(item.href) ? "bg-emerald-400/10 text-emerald-200 ring-1 ring-inset ring-emerald-400/15" : "text-slate-400 hover:bg-white/[0.05] hover:text-white")} aria-current={isActive(item.href) ? "page" : undefined}>
      <item.icon className={cn("h-[18px] w-[18px]", isActive(item.href) ? "text-emerald-300" : "text-slate-500 group-hover:text-slate-300")} />
      <span className="flex-1">{item.label}</span>
      {item.href === "/notifications" && unreadCount > 0 && <span className="grid min-w-[20px] place-items-center rounded-full bg-emerald-500 px-1.5 py-0.5 text-[10px] font-bold text-[#03130d]">{unreadCount > 99 ? "99+" : unreadCount}</span>}
    </Link>
  );

  return (
    <div className="min-h-[100dvh]">
      {/* Barre latérale desktop */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-white/[0.06] bg-[#070B0A]/85 px-4 py-5 backdrop-blur-xl lg:flex">
        <div className="px-2"><Logo href="/dashboard" /></div>
        <nav className="mt-8 flex-1 space-y-1 overflow-y-auto" aria-label="Navigation principale">
          {PRIMARY.map((i) => <NavLink key={i.href} item={i} />)}
          <div className="px-3 pb-2 pt-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-600">Organisation</div>
          {SECONDARY.map((i) => <NavLink key={i.href} item={i} />)}
        </nav>
        <div className="mt-4 rounded-2xl border border-white/[0.06] bg-white/[0.03] p-3">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-400/15 text-xs font-bold text-emerald-300">{initials}</span>
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-white">{displayName}</p><p className="truncate text-[11px] text-slate-500">{userEmail}</p></div>
          </div>
          <button type="button" onClick={signOut} disabled={signingOut} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.07] py-2 text-xs font-medium text-slate-300 transition hover:bg-white/[0.06] hover:text-white disabled:opacity-50">
            <LogOut className="h-3.5 w-3.5" /> {signingOut ? "Déconnexion…" : "Se déconnecter"}
          </button>
        </div>
      </aside>

      {/* Barre supérieure mobile */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-white/[0.06] glass-nav px-4 lg:hidden">
        <Logo href="/dashboard" />
        <Link href="/notifications" aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} non lues` : ""}`} className="relative grid h-10 w-10 place-items-center rounded-xl text-slate-300 transition hover:bg-white/[0.06] hover:text-white">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && <span className="absolute right-1.5 top-1.5 grid min-h-[16px] min-w-[16px] place-items-center rounded-full bg-emerald-500 px-1 text-[9px] font-bold text-[#03130d]">{unreadCount > 9 ? "9+" : unreadCount}</span>}
        </Link>
      </header>

      <main className="lg:pl-64">
        <div className="mx-auto w-full max-w-6xl px-4 pb-28 pt-6 sm:px-6 lg:px-10 lg:pb-14 lg:pt-10">{children}</div>
      </main>

      {/* Barre inférieure mobile */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.07] glass-nav safe-bottom lg:hidden" aria-label="Navigation mobile">
        <div className="grid grid-cols-5">
          {PRIMARY.map((i) => (
            <Link key={i.href} href={i.href} className={cn("flex flex-col items-center gap-1 pb-2 pt-2.5 text-[10px] font-medium transition", isActive(i.href) ? "text-emerald-300" : "text-slate-500")} aria-current={isActive(i.href) ? "page" : undefined}>
              <i.icon className="h-[21px] w-[21px]" /><span>{i.label}</span>
            </Link>
          ))}
          <button type="button" onClick={() => setMoreOpen(true)} className="flex flex-col items-center gap-1 pb-2 pt-2.5 text-[10px] font-medium text-slate-500" aria-haspopup="dialog">
            <span className="relative"><Menu className="h-[21px] w-[21px]" />{unreadCount > 0 && <span className="absolute -right-1.5 -top-1 h-2 w-2 rounded-full bg-emerald-400" />}</span><span>Plus</span>
          </button>
        </div>
      </nav>

      {/* Feuille « Plus » mobile */}
      {moreOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Plus de pages">
          <button type="button" aria-label="Fermer le menu" className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={() => setMoreOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 rounded-t-3xl border-t border-white/10 bg-[#0B1210] px-4 pb-8 pt-3 shadow-2xl animate-fade-up safe-bottom">
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/15" />
            <div className="mb-3 flex items-center justify-between px-1">
              <p className="text-sm font-semibold text-white">{displayName}</p>
              <button type="button" onClick={() => setMoreOpen(false)} aria-label="Fermer" className="grid h-9 w-9 place-items-center rounded-xl text-slate-400 hover:bg-white/[0.06]"><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-1">{SECONDARY.map((i) => <NavLink key={i.href} item={i} onNavigate={() => setMoreOpen(false)} />)}</div>
            <button type="button" onClick={signOut} disabled={signingOut} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.08] py-3 text-sm font-medium text-slate-300 transition hover:bg-white/[0.06] disabled:opacity-50"><LogOut className="h-4 w-4" /> {signingOut ? "Déconnexion…" : "Se déconnecter"}</button>
          </div>
        </div>
      )}
    </div>
  );
}
