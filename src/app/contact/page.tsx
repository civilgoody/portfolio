import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StageDeck } from "@/components/stage-deck";
import { PointList } from "@/components/stage-visual";
import { EMAIL, LINKS } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Get in touch | Goodluck Lawani",
  description: "Email Goodluck Lawani or book a call. Open to full-stack and frontend roles.",
  alternates: { canonical: "/contact" },
};

const ROUTES = [
  { label: "Email", value: EMAIL, href: LINKS.email },
  { label: "Call", value: "cal.com/civilgoody", href: LINKS.call },
  { label: "GitHub", value: "github.com/civilgoody", href: LINKS.github },
  { label: "LinkedIn", value: "linkedin.com/in/goodydev", href: LINKS.linkedin },
];

export default function ContactPage() {
  return (
    <div className="shell" id="top">
      <SiteHeader current="contact" />
      <main>
        <StageDeck
          heading="Get in touch"
          intro="I’m open to full-stack and frontend roles. Tell me a little about your team and what you’re building."
          label="Contact"
          slides={[
            {
              key: "contact",
              bg: "/images/bg/get-in-touch.webp",
              name: "Contact",
              stage: "#0058b0",
              tint: "#4cb6ff",
              frame: "panel",
              copy: (
                <>
                  <small>Email / Call / GitHub / LinkedIn</small>
                  <div className="chapter-copy">
                    <h2>Say hello.</h2>
                    <div className="actions">
                      <a href={LINKS.email} className="pill">
                        Email me
                      </a>
                      <a href={LINKS.call} target="_blank" rel="noopener noreferrer">
                        Book a call <ArrowUpRight aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </>
              ),
              visual: (
                <PointList
                  points={ROUTES.map((r) => ({
                    key: r.label,
                    label: r.label,
                    value: (
                      <a
                        href={r.href}
                        className="row-link"
                        {...(r.href.startsWith("mailto") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                      >
                        {r.value} <ArrowUpRight aria-hidden="true" />
                      </a>
                    ),
                  }))}
                />
              ),
            },
          ]}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
