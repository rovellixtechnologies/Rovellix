import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { academyCourses } from "@/lib/academy";
import { makeGmailComposeLink } from "@/lib/email";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute(`/academy/$slug`)({
  component: AcademyCoursePage,
});

function AcademyCoursePage() {
  const { slug } = Route.useParams();
  const course = academyCourses.find((item) => item.slug === slug) || null;

  if (!course) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-foreground px-4 sm:px-6">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-semibold sm:text-3xl">Course not found</h1>
          <p className="mt-3 text-sm text-mist/80 sm:text-base">
            We could not locate that Academy track.
          </p>
          <a
            href="/"
            className="btn-electric mt-6 inline-flex rounded-xl px-5 py-3 text-sm font-medium"
          >
            Go back home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <a
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-mist hover:text-primary"
        >
          ← Back to home
        </a>
        <div className="glass rounded-3xl p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_320px] lg:items-start">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary">Rovellix Academy</p>
              <h1 className="mt-4 text-3xl font-semibold text-soft sm:text-4xl md:text-5xl">
                {course.title}
              </h1>
              <p className="mt-4 text-sm text-mist/80 sm:mt-5 sm:text-base">{course.summary}</p>
              <div className="mt-6 space-y-6 text-sm text-mist/80 sm:text-base">
                <div>
                  <h2 className="text-base font-medium text-soft">What you will learn</h2>
                  <ul className="mt-4 space-y-3">
                    {course.outcomes.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className="text-base font-medium text-soft">Enrollment levels</h2>
                  <div className="mt-4 space-y-4">
                    {course.levels.map((level) => (
                      <div
                        key={level.level}
                        className="rounded-3xl border border-white/10 bg-white/[0.04] p-4 sm:p-5"
                      >
                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                          <div>
                            <div className="text-xs uppercase tracking-[0.25em] text-mist">
                              {level.level}
                            </div>
                            <div className="mt-2 text-sm text-foreground">{level.description}</div>
                          </div>
                          <a
                            href={makeGmailComposeLink(
                              `Rovellix enrollment: ${course.title} - ${level.level}`,
                            )}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-electric inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium"
                          >
                            Enroll <ArrowRight className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <aside className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:p-8">
              <div className="space-y-5 text-sm text-mist/80">
                <div>
                  <div className="text-xs uppercase tracking-[0.25em] text-mist">Duration</div>
                  <div className="mt-2 text-foreground">{course.weeks}</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.25em] text-mist">Enrollment</div>
                  <div className="mt-2 text-foreground">Gmail-only enrollment link</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.25em] text-mist">Next step</div>
                  <div className="mt-2 text-foreground">
                    Open a Gmail compose window with your preferred level.
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
