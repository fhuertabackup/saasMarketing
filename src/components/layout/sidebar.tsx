import Link from "next/link";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/competitors", label: "Competidores" },
  { href: "/analysis", label: "Analysis" },
  { href: "/campaigns", label: "Campaigns" },
  { href: "/board", label: "Board" },
  { href: "/approvals", label: "Approvals" },
  { href: "/settings", label: "Settings" },
];

export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-border bg-slate-50 lg:block">
      <div className="p-6">
        <h2 className="text-lg font-semibold">AgentBoard</h2>
        <p className="mt-1 text-sm text-muted">SaaS marketing OS</p>
      </div>
      <nav className="space-y-1 px-3 pb-6">
        {navItems.map((item) => (
          <Link
            className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
            href={item.href}
            key={item.href}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
