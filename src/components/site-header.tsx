import Link from "next/link";

type Page = "work" | "about" | "contact";

const NAV: { page: Page; href: string; label: string }[] = [
  { page: "work", href: "/", label: "Work" },
  { page: "about", href: "/about", label: "About" },
  { page: "contact", href: "/contact", label: "Get in touch" },
];

export function SiteHeader({ current }: { current?: Page }) {
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Goodluck Lawani, home">
        <span className="brand-mark" aria-hidden="true" />
        Goodluck Lawani
      </Link>
      <span className="site-role">Full-stack engineer</span>
      <nav aria-label="Main">
        {NAV.map((item) => (
          <Link key={item.page} href={item.href} aria-current={item.page === current ? "page" : undefined}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
