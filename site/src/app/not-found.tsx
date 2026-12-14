import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[70dvh] flex-col items-start justify-center pt-[var(--nav-h)]">
      <p className="eyebrow">Errore 404</p>
      <h1 className="h-display mt-3">Questa pagina non è nel dataset.</h1>
      <p className="lead mt-4 max-w-xl">L&apos;indirizzo non esiste o è stato spostato. Riparti dalla storia o usa la ricerca (Ctrl+K).</p>
      <div className="mt-8 flex flex-wrap gap-3"><Link href="/" className="btn btn-primary">Torna alla home</Link><Link href="/storia/" className="btn btn-ghost">Vai alla storia</Link></div>
    </section>
  );
}
