"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/data/site";
import { useMotionPref } from "./MotionPreference";
import { SearchDialog } from "./SearchDialog";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false); // mobile menu
  const [drop, setDrop] = useState<string | null>(null); // desktop dropdown
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { reduced, toggle } = useMotionPref();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => { setOpen(false); setDrop(null); }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearchOpen(true); }
      if (e.key === "Escape") { setDrop(null); setOpen(false); }
    };
    const onClick = (e: MouseEvent) => { if (!navRef.current?.contains(e.target as Node)) setDrop(null); };
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("keydown", onKey); document.removeEventListener("click", onClick); };
  }, []);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <a href="#contenuto" className="btn btn-primary fixed left-4 top-3 z-[70] -translate-y-24 focus:translate-y-0">Vai al contenuto</a>
      <header
        ref={navRef}
        className={`fixed inset-x-0 top-0 z-50 h-[var(--nav-h)] transition-[background-color,border-color] duration-300 ${scrolled || open ? "border-b bg-ink-950/85 backdrop-blur-xl" : "border-b border-transparent"}`}
        style={scrolled || open ? { borderColor: "var(--line)" } : undefined}
      >
        <nav aria-label="Principale" className="wrap flex h-full !max-w-[92rem] items-center gap-4">
          <Link href="/" className="flex shrink-0 items-center gap-2.5 font-semibold tracking-tight" aria-label="Home: L'evoluzione dell'AI">
            <Logo />
            <span className="hidden sm:inline">Evoluzione<span className="text-fg-dim">.</span>AI</span>
          </Link>

          <ul className="ml-auto hidden items-center min-[1360px]:flex">
            {NAV.map((item) => (
              <li key={item.label} className="relative">
                {item.children ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={drop === item.label}
                      aria-haspopup="true"
                      onClick={() => setDrop(drop === item.label ? null : item.label)}
                      className={`flex min-h-11 items-center gap-1 whitespace-nowrap rounded-full px-2.5 text-sm transition-colors hover:text-fg ${isActive(item.href) ? "text-fg" : "text-fg-muted"}`}
                    >
                      {item.label}
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden className={`transition-transform duration-200 ${drop === item.label ? "rotate-180" : ""}`}><path d="m6 9 6 6 6-6" /></svg>
                    </button>
                    <div
                      className={`absolute left-1/2 top-full mt-2 w-72 -translate-x-1/2 origin-top rounded-2xl border bg-ink-900/95 p-2 shadow-2xl backdrop-blur-xl transition-[opacity,transform] duration-200 ${drop === item.label ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"}`}
                      style={{ borderColor: "var(--line-strong)" }}
                      hidden={drop !== item.label}
                    >
                      <Link href={item.href} className="block rounded-xl px-3 py-2 text-sm text-cyan hover:bg-ink-800">Panoramica: {item.label}</Link>
                      {item.children.map((c) => (
                        <Link key={c.href} href={c.href} className={`flex items-baseline justify-between gap-3 rounded-xl px-3 py-2 text-sm hover:bg-ink-800 ${pathname === c.href ? "text-fg" : "text-fg-muted"}`}>
                          <span>{c.label}</span>
                          {c.meta && <span className="font-mono text-[11px] text-fg-dim">{c.meta}</span>}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} className={`flex min-h-11 items-center whitespace-nowrap rounded-full px-2.5 text-sm transition-colors hover:text-fg ${isActive(item.href) ? "text-fg" : "text-fg-muted"}`}>
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="ml-auto flex items-center gap-1 min-[1360px]:ml-1">
            <IconBtn label="Cerca nel sito (Ctrl+K)" onClick={() => setSearchOpen(true)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            </IconBtn>
            <IconBtn label={reduced ? "Attiva le animazioni" : "Riduci le animazioni"} pressed={reduced} onClick={toggle}>
              {reduced ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M5 12h14" /></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M2 12c3-6 5-6 8 0s5 6 8 0 3-3 4-2" /></svg>
              )}
            </IconBtn>
            <button
              type="button"
              className="flex size-11 items-center justify-center rounded-full text-fg min-[1360px]:hidden"
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Chiudi il menu" : "Apri il menu"}
              onClick={() => setOpen(!open)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile full-screen menu */}
        <div id="menu-mobile" hidden={!open} className="fixed inset-x-0 bottom-0 top-[var(--nav-h)] overflow-y-auto bg-ink-950 min-[1360px]:hidden">
          <ul className="wrap space-y-1 py-6">
            {NAV.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className={`flex min-h-12 items-center text-xl font-medium ${isActive(item.href) ? "text-fg" : "text-fg-muted"}`}>{item.label}</Link>
                {item.children && (
                  <ul className="mb-3 grid grid-cols-1 gap-x-4 border-l pl-4 sm:grid-cols-2" style={{ borderColor: "var(--line)" }}>
                    {item.children.map((c) => (
                      <li key={c.href}><Link href={c.href} className="flex min-h-11 items-center justify-between gap-3 text-sm text-fg-muted"><span>{c.label}</span>{c.meta && <span className="font-mono text-[11px] text-fg-dim">{c.meta}</span>}</Link></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </header>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

function IconBtn({ label, onClick, pressed, children }: { label: string; onClick: () => void; pressed?: boolean; children: React.ReactNode }) {
  return (
    <button type="button" aria-label={label} title={label} aria-pressed={pressed} onClick={onClick} className="flex size-11 items-center justify-center rounded-full text-fg-muted transition-[color,background-color,transform] duration-150 hover:bg-ink-800 hover:text-fg active:scale-95">
      {children}
    </button>
  );
}

export function Logo() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden>
      <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4d7cff" /><stop offset=".6" stopColor="#9b6bff" /><stop offset="1" stopColor="#2fd6f0" /></linearGradient></defs>
      <g stroke="url(#lg)" strokeWidth="1.6" fill="none"><path d="M6 8 16 16 6 24M16 16h10M6 8l10-4 10 4M6 24l10 4 10-4" /></g>
      <g fill="url(#lg)"><circle cx="6" cy="8" r="2.4" /><circle cx="6" cy="24" r="2.4" /><circle cx="16" cy="16" r="3" /><circle cx="26" cy="16" r="2.4" /><circle cx="16" cy="4" r="1.8" /><circle cx="16" cy="28" r="1.8" /></g>
    </svg>
  );
}
