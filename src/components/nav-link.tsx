"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(href);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`rounded-md px-2 py-1.5 transition-colors sm:px-3 ${
        active ? "text-fg" : "text-muted hover:text-fg"
      }`}
    >
      {children}
    </Link>
  );
}
