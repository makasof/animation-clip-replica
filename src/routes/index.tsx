import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Work } from "@/components/site/Work";
import { Testimonial } from "@/components/site/Testimonial";
import { Process } from "@/components/site/Process";
import { Ideas } from "@/components/site/Ideas";
import { Experience } from "@/components/site/Experience";
import { Faq } from "@/components/site/Faq";
import { ProjectForm } from "@/components/site/ProjectForm";
import { Finale, FooterBar } from "@/components/site/Finale";
import { Dock } from "@/components/site/Dock";

const TITLE = "floo.design — Product designer & creative director";
const DESC = "Independent product designer: UX audits, landing pages, website redesigns, mobile apps, MVPs and design systems. Designing since 2018.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div id="top" className="bg-[oklch(0.08_0_0)]">
      <main>
        <Hero />
        <About />
        <Work />
        <Testimonial />
        <Process />
        <Ideas />
        <Experience />
        <Faq />
        <ProjectForm />
      </main>
      <FooterBar />
      <Finale />
      <Dock />
    </div>
  );
}
