"use client";

import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  );
}

function Header() {
  return (
    <header
      className={cn(
        "sticky top-0 z-10 flex h-14 items-center justify-between border-b px-4",
        "border-border bg-card shadow-card transition-colors duration-normal"
      )}
    >
      <div className="flex items-center gap-4">
        <span className="text-lg font-semibold text-foreground">NexAgency</span>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
      </div>
    </header>
  );
}

function Sidebar() {
  const links = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "โปรเจค", href: "/projects" },
    { label: "ลูกค้า (CRM)", href: "/clients" },
    { label: "โซเชียล", href: "/social" },
    { label: "แคมเปญโฆษณา", href: "/campaigns" },
  ];

  return (
    <aside
      className={cn(
        "w-56 shrink-0 border-r border-border bg-card transition-colors duration-normal",
        "flex flex-col py-4"
      )}
    >
      <nav className="flex flex-col gap-1 px-3">
        {links.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={cn(
              "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground",
              "transition-colors duration-fast hover:bg-muted hover:text-foreground"
            )}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
