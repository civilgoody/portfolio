import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { LINKS } from "@/lib/projects";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} Goodluck Lawani</span>
      <div>
        <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
          GitHub <ArrowUpRight aria-hidden="true" />
        </a>
        <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn <ArrowUpRight aria-hidden="true" />
        </a>
        <a href={LINKS.email}>
          Email <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
