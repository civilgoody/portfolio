import { Showcase } from "@/components/showcase";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PROJECTS } from "@/lib/projects";

export default function HomePage() {
  return (
    <div className="shell" id="top">
      <SiteHeader current="work" />
      <main>
        <Showcase projects={PROJECTS} />
      </main>
      <SiteFooter />
    </div>
  );
}
