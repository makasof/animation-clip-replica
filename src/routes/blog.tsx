import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { LogoBadge } from "@/components/site/Logo";

const TITLE = "Blog — floo.design";
const DESC = "Notes on product design, design engineering and working with AI.";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Blog,
});

function Blog() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
      <div className="intro-pop">
        <LogoBadge size={56} />
      </div>
      <h1 className="intro-rise mt-6 text-[clamp(2rem,4vw,3.2rem)] tracking-[-0.035em] text-heading" style={{ animationDelay: "0.1s" }}>
        Blog <span className="text-soft">coming soon</span>
      </h1>
      <p className="intro-rise mt-3 max-w-sm text-[15px] text-soft" style={{ animationDelay: "0.2s" }}>
        {DESC}
      </p>
      <Link to="/" className="intro-rise mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-surface px-6 text-[14px] text-heading transition-colors hover:bg-panel" style={{ animationDelay: "0.3s" }}>
        <ArrowLeft className="h-4 w-4" strokeWidth={1.6} /> Back home
      </Link>
    </main>
  );
}
