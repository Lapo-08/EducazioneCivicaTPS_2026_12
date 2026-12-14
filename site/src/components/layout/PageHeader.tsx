import { Breadcrumb } from "./Breadcrumb";

/** Standard header for inner pages: breadcrumb, eyebrow, title, lead. */
export function PageHeader({
  crumbs, eyebrow, title, lead, children,
}: { crumbs: { label: string; href?: string }[]; eyebrow?: string; title: React.ReactNode; lead?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="relative overflow-hidden border-b pt-[calc(var(--nav-h)+2.5rem)] pb-14 sm:pb-20" style={{ borderColor: "var(--line)" }}>
      <div aria-hidden className="bg-circuit absolute inset-0 opacity-60" />
      <div aria-hidden className="absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-electric/15 blur-3xl" />
      <div className="wrap relative">
        <Breadcrumb items={crumbs} />
        {eyebrow && <p className="eyebrow mt-8">{eyebrow}</p>}
        <h1 className="h-display mt-3 max-w-4xl">{title}</h1>
        {lead && <p className="lead mt-6 max-w-2xl">{lead}</p>}
        {children}
      </div>
    </header>
  );
}
