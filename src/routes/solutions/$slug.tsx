import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { sections, slugify } from "@/lib/sections";
import { makeGmailComposeLink } from "@/lib/email";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute(`/solutions/$slug`)({
  component: SolutionPage,
});

function SolutionPage() {
  const { slug } = Route.useParams();
  const section = sections.find((s) => slugify(s.title) === slug) || null;

  if (!section) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-foreground">
        <div className="max-w-md text-center">
          <h2 className="text-2xl font-semibold">Section not found</h2>
          <p className="mt-2 text-mist">We couldn't find that section.</p>
          <a
            href="/"
            className="btn-electric mt-6 inline-flex items-center gap-2 rounded-xl px-4 py-2"
          >
            Go home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <a href="/" className="mb-6 inline-flex items-center gap-2 text-sm text-mist">
          ← Back
        </a>
        <div className="glass rounded-2xl p-5 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-4">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/30">
              <section.icon className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold sm:text-3xl">{section.title}</h1>
              <p className="mt-2 text-sm text-mist/80">{section.desc}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 text-sm text-mist/80 sm:text-base">
            <p>{section.detail}</p>
            <h3 className="mt-4 text-base font-medium">How we work</h3>
            <p>
              We typically start with discovery, then design, implementation and handoff. We provide
              project planning, milestones, and a dedicated engineering team as needed.
            </p>
            <h3 className="mt-4 text-base font-medium">Booking</h3>
            <p>
              To book, click the button below to schedule a discovery call. Include a short
              description of your project, timelines and budget range.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={makeGmailComposeLink(`Rovellix booking request: ${section.title}`)}
                target="_blank"
                rel="noreferrer"
                className="btn-electric inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium"
              >
                Book a Call <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/"
                className="glass inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm"
              >
                Back to home
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
